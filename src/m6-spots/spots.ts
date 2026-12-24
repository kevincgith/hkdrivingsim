import type { Dir, RoadMap } from '../m1-data/graph';
import { exitsAt, turnAngle, type Exit } from '../m4-guide/guide';
/** `road` is the Transport Department feature ID of the road that arrives at the junction. All facts shown are looked up from it. */
export interface Spot { id: string; road: number; kind: 'split' | 'flyover' | 'tunnel' | 'merge'; en: string; zh: string; tipEn: string; tipZh: string }
export const SPOTS: Spot[] = [
  { id: 'cht', road: 0, kind: 'tunnel', en: 'Cross-Harbour Tunnel entrance', zh: '海底隧道入口', tipEn: 'If you do not want Kowloon, leave before this point. Past it, the only way back to the island is through Kowloon.', tipZh: '如不去九龍，必須在此之前離開。過了這裏，必須先到九龍才能折返港島。' },
  { id: 'gloucester', road: 15615, kind: 'split', en: 'Gloucester Road at Fleming Road', zh: '告士打道近菲林明道', tipEn: 'Three roads with the same name run side by side. Decide which one you need before they separate.', tipZh: '三條同名道路並排而行。分開之前先決定要走哪一條。' },
  { id: 'canal', road: 0, kind: 'flyover', en: 'Canal Road Flyover split', zh: '堅拿道天橋分岔', tipEn: 'One side comes down to street level. The other stays up and runs to the Aberdeen Tunnel.', tipZh: '一邊落回地面，另一邊繼續在高架上通往香港仔隧道。' },
  { id: 'happy-valley', road: 17938, kind: 'flyover', en: 'Wong Nai Chung Road to the Aberdeen Tunnel', zh: '黃泥涌道往香港仔隧道', tipEn: 'The way to the tunnel is a flyover in the middle, not the road on either side.', tipZh: '往隧道要駛上中間的天橋，不是兩旁的道路。' },
  { id: 'abt-exit', road: 35620, kind: 'split', en: 'Aberdeen Tunnel, southern exit', zh: '香港仔隧道南面出口', tipEn: 'The road divides in two. Both sides reach Wong Chuk Hang Road, one by a flyover and one from below.', tipZh: '道路一分為二，兩邊都通往黃竹坑道，一邊經天橋，另一邊由下層通過。' },
  { id: 'bypass', road: 17765, kind: 'tunnel', en: 'Bypass tunnel or Victoria Park Road', zh: '繞道隧道或維園道', tipEn: 'One side goes underground to Central. The other stays on the surface through Causeway Bay.', tipZh: '一邊入地下隧道往中環，另一邊留在地面經銅鑼灣。' },
  { id: 'rumsey', road: 12949, kind: 'flyover', en: 'Rumsey Street Flyover entrance', zh: '林士街天橋入口', tipEn: 'The flyover and the street below begin side by side. Look for the ramp.', tipZh: '天橋與地面道路並排開始，留意上橋斜路。' },
  { id: 'tai-hang', road: 1178, kind: 'flyover', en: 'Gloucester Road to Tai Hang Road Flyover', zh: '告士打道往大坑道天橋', tipEn: 'Staying on the street and climbing the flyover look alike until the last moment.', tipZh: '留在地面與駛上天橋，到最後一刻看來仍很相似。' },
  { id: 'iec', road: 12976, kind: 'split', en: 'Island Eastern Corridor or the Eastern Harbour Crossing', zh: '東區走廊或東區海底隧道', tipEn: 'One side stays on the island. The other takes you to the tunnel to Kowloon.', tipZh: '一邊留在港島，另一邊通往九龍的海底隧道。' },
  { id: 'gap', road: 1762, kind: 'flyover', en: 'Wong Nai Chung Gap Road at Stubbs Road', zh: '黃泥涌峽道近司徒拔道', tipEn: 'Both sides reach Stubbs Road, but by different ways, one of them over a flyover.', tipZh: '兩邊都可到司徒拔道，但走法不同，其中一邊是天橋。' },
];
/** The longest road that passes the test and ends inside the box: west, north, east, south, in metres on the map. */
const find = (map: RoadMap, [w, n, e0, s]: number[], test: (d: Dir, x: Exit[]) => boolean): Dir => { let b = -1, l = 0; for (const e of map.edges) for (const d of [e.i * 2, e.i * 2 + 1]) if (map.open(d) && e.len > l) { const p = map.nodes[map.endOf(d)]; if (p[0] < w || p[0] > e0 || p[1] < n || p[1] > s) continue; const x = exitsAt(map, d).filter(q => q.status === 'ok'); if (x.length > 1 && test(d, x)) { b = d; l = e.len; } } return b; };
export interface Detail { spot: Spot; dir: Dir; node: number; exits: Exit[]; spread: number; lanes?: number; sources: string[] }
export function detail(map: RoadMap, s: Spot): Detail | null {
  const goes = (x: Exit, n: string) => x.name.en === n || x.to.en === n;
  let dir = -1; if (s.road) { const e = map.edges.find(q => q.id === s.road); if (e) dir = e.i * 2; }
  else if (s.id === 'cht') dir = find(map, [1400, -1500, 2600, 200], (d, x) => x.some(q => goes(q, 'Cross Harbour Tunnel')) && x.some(q => !goes(q, 'Cross Harbour Tunnel')) && map.name(d >> 1).en !== 'Cross Harbour Tunnel');
  else dir = find(map, [1200, -1200, 2400, 1200], (d, x) => map.name(d >> 1).en === 'Canal Road Flyover' && x.some(q => goes(q, 'Wong Nai Chung Gap Flyover')) && x.some(q => goes(q, 'Canal Road East')));
  if (dir < 0 || !map.open(dir)) return null; const exits = exitsAt(map, dir), ok = exits.filter(x => x.status !== 'no-entry'); if (ok.length < 2) return null; const e = map.edges[dir >> 1];
  let spread = 180; for (let i = 1; i < ok.length; i++) spread = Math.min(spread, Math.abs(ok[i].angle - ok[i - 1].angle));
  const sources = [`Transport Department, Road Network (2nd Generation), revision ${map.meta.roadData}: road features ${[e.id, ...ok.map(x => map.edges[x.dir >> 1].id)].join(', ')}`]; const bans = ok.filter(x => x.ban).map(x => x.ban!.id); if (bans.length) sources.push(`Turn restrictions ${bans.join(', ')}, same dataset`); if (e.ln || e.ss || ok.some(x => map.edges[x.dir >> 1].ss)) sources.push(`OpenStreetMap contributors, extract of ${map.meta.osm}: ${[e.ln ? 'lane count' : '', e.ss || ok.some(x => map.edges[x.dir >> 1].ss) ? 'bridge or tunnel tag' : ''].filter(Boolean).join(', ')}`);
  return { spot: s, dir, node: map.endOf(dir), exits, spread: Math.round(spread), lanes: e.ln, sources };
}
/** A legal starting point up to `want` metres before the junction. */
export function approach(map: RoadMap, dir: Dir, want = 220): { dir: Dir; s: number; path: Dir[] } { let left = want, d = dir; const path = [d]; while (left > map.edges[d >> 1].len) { left -= map.edges[d >> 1].len; const v = map.startOf(d), c = map.at[v].flatMap(i => [i * 2, i * 2 + 1]).filter(q => map.endOf(q) === v && q !== (d ^ 1) && map.open(q) && map.next(q).includes(d) && !path.includes(q)).sort((a, b) => Math.abs(turnAngle(map, a, d)) - Math.abs(turnAngle(map, b, d))); if (!c.length) return { dir: d, s: Math.min(3, map.edges[d >> 1].len / 2), path }; d = c[0]; path.unshift(d); } return { dir: d, s: map.edges[d >> 1].len - left, path }; }
