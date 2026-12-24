import type { Dir, RoadMap } from '../m1-data/graph';
import { toLocal } from '../config/geo';
import { build, findRoute, type Route } from './router';
/** A point is a road name plus a rough position; the map data supplies the exact road. */
export interface Stop { road: string; at: [lon: number, lat: number] }
export interface Ready { id: string; en: string; zh: string; whyEn: string; whyZh: string; from: Stop; via?: Stop[]; to: Stop }
export const READY: Ready[] = [
  { id: 'central-cwb', en: 'Central to Causeway Bay', zh: '中環至銅鑼灣', whyEn: 'The main run along the north shore.', whyZh: '北岸最常用的路線。', from: { road: 'Connaught Road Central', at: [114.1585, 22.2832] }, to: { road: 'Hennessy Road', at: [114.1825, 22.2797] } },
  { id: 'wanchai-abt', en: 'Wan Chai to Aberdeen Tunnel', zh: '灣仔至香港仔隧道', whyEn: 'Finding the Canal Road Flyover in time.', whyZh: '及早駛上堅拿道天橋。', from: { road: 'Gloucester Road', at: [114.1705, 22.2793] }, via: [{ road: 'Canal Road Flyover', at: [114.1808, 22.2785] }], to: { road: 'Aberdeen Tunnel', at: [114.1795, 22.2560] } },
  { id: 'central-cht', en: 'Central to the Cross-Harbour Tunnel', zh: '中環至海底隧道', whyEn: 'Choosing the tunnel approach, not the road beside it.', whyZh: '分清隧道入口與旁邊的道路。', from: { road: 'Connaught Road Central', at: [114.1585, 22.2832] }, to: { road: 'Cross Harbour Tunnel', at: [114.1815, 22.2855] } },
  { id: 'central-peak', en: 'Central to the Peak', zh: '中環至山頂', whyEn: 'Steep, winding two-way roads.', whyZh: '又斜又彎的雙程路。', from: { road: 'Garden Road', at: [114.1605, 22.2785] }, to: { road: 'Peak Road', at: [114.1500, 22.2700] } },
  { id: 'np-central', en: 'North Point to Central by the Bypass', zh: '北角經繞道至中環', whyEn: 'Joining the expressway and the bypass tunnel.', whyZh: '駛入快速公路及繞道隧道。', from: { road: "King's Road", at: [114.1995, 22.2905] }, via: [{ road: 'Central-Wan Chai Bypass Tunnel', at: [114.1750, 22.2840] }], to: { road: 'Connaught Road Central', at: [114.1560, 22.2850] } },
  { id: 'aberdeen-central', en: 'Aberdeen to Central by Pok Fu Lam', zh: '香港仔經薄扶林至中環', whyEn: 'The way round without the tunnel.', whyZh: '不經隧道的路線。', from: { road: 'Aberdeen Praya Road', at: [114.1535, 22.2482] }, via: [{ road: 'Pok Fu Lam Road', at: [114.1310, 22.2700] }], to: { road: "Queen's Road Central", at: [114.1540, 22.2838] } },
  { id: 'wanchai-stanley', en: 'Wan Chai to Stanley', zh: '灣仔至赤柱', whyEn: 'Over the hills on narrow roads.', whyZh: '翻山的窄路。', from: { road: "Queen's Road East", at: [114.1745, 22.2745] }, via: [{ road: 'Wong Nai Chung Gap Road', at: [114.1885, 22.2610] }, { road: 'Repulse Bay Road', at: [114.1945, 22.2480] }], to: { road: 'Stanley Village Road', at: [114.2120, 22.2195] } },
  { id: 'cwb-alc', en: 'Causeway Bay to Ap Lei Chau', zh: '銅鑼灣至鴨脷洲', whyEn: 'Through the tunnel and over the bridge.', whyZh: '穿過隧道再過橋。', from: { road: 'Leighton Road', at: [114.1840, 22.2775] }, to: { road: 'Ap Lei Chau Bridge Road', at: [114.1560, 22.2430] } },
  { id: 'central-tst', en: 'Central to Tsim Sha Tsui', zh: '中環至尖沙咀', whyEn: 'Under the harbour, then finding the way out at Hung Hom.', whyZh: '過海底隧道，再於紅磡找對出口。', from: { road: 'Connaught Road Central', at: [114.1585, 22.2832] }, via: [{ road: 'Cross Harbour Tunnel', at: [114.1815, 22.2855] }], to: { road: 'Salisbury Road', at: [114.1725, 22.2945] } },
  { id: 'tst-mk', en: 'Tsim Sha Tsui to Mong Kok', zh: '尖沙咀至旺角', whyEn: 'Busy one-way streets around Nathan Road.', whyZh: '彌敦道一帶的繁忙單程街。', from: { road: 'Nathan Road', at: [114.1722, 22.2985] }, to: { road: 'Argyle Street', at: [114.1715, 22.3190] } },
  { id: 'kt-hh', en: 'Kwun Tong to Hung Hom', zh: '觀塘至紅磡', whyEn: 'Choosing the right flyover through Kowloon Bay.', whyZh: '在九龍灣選對天橋。', from: { road: 'Kwun Tong Road', at: [114.2235, 22.3135] }, to: { road: 'Hung Hom Road', at: [114.1902, 22.3077] } },
  { id: 'lck-kb', en: 'Lai Chi Kok to Kowloon Bay', zh: '荔枝角至九龍灣', whyEn: 'Right across Kowloon from west to east.', whyZh: '由西至東橫越九龍。', from: { road: 'Lai Chi Kok Road', at: [114.1450, 22.3365] }, to: { road: 'Wang Chiu Road', at: [114.2088, 22.3231] } },
];
export interface Spot { e: number; s: number; dirs: Dir[]; far: number }
/** Every carriageway with that name close to the point, nearest first. */
export function resolve(map: RoadMap, s: Stop): Spot[] { const [x, z] = toLocal(...s.at), want = s.road.toLowerCase(); for (const r of [90, 250, 500]) { const h = map.near(x, z, r).filter(q => map.name(q.e).en.toLowerCase() === want && map.edges[q.e].len > 8 && (map.open(q.e * 2) || map.open(q.e * 2 + 1))); if (h.length) return h.slice(0, 6).map(q => ({ e: q.e, s: q.s, dirs: [q.e * 2, q.e * 2 + 1].filter(d => map.open(d)), far: q.d })); } return []; }
export function plan(map: RoadMap, r: Pick<Ready, 'from' | 'to' | 'via'>): Route | null {
  let legs: Route[] = resolve(map, r.from).flatMap(a => a.dirs.map(d => ({ d, s: d & 1 ? map.edges[a.e].len - a.s : a.s }))).map(o => ({ dirs: [o.d], startS: o.s, endS: o.s, len: 0, cum: [0, 0], steps: [], goal: { e: o.d >> 1 } }));
  for (const stop of [...(r.via ?? []), r.to]) { const goals = resolve(map, stop); const next: Route[] = []; for (const l of legs) for (const g of goals) { const last = l.dirs[l.dirs.length - 1], n = findRoute(map, last, l.dirs.length === 1 && l.len === 0 ? l.startS : l.endS, { e: g.e, s: g.s }); if (n) next.push(build(map, [...l.dirs, ...n.dirs.slice(1)], l.startS, n.endS, n.goal)); } legs = next.sort((a, b) => a.len - b.len).slice(0, 4); }
  return legs[0] ?? null;
}
export function planFrom(map: RoadMap, dirs: Dir[], e: number, s: number, goal: { e: number; s?: number }): Route | null { const L = map.edges[e].len; return dirs.map(d => findRoute(map, d, d & 1 ? L - s : s, goal)).filter(r => r !== null).sort((p, q) => p.len - q.len)[0] ?? null; }
