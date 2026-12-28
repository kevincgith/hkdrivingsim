/** Turns data/raw into the files the browser loads. Run: npm run data:build */
import { unbroken } from './tarmac'; import { deckModels } from './deck-models'; import { readBlocks, readShore, readSlopes, readSpots, readWater, solve } from './heights';
import fs from 'node:fs';
import { gzipSync } from 'node:zlib';
import { unzipSync } from 'fflate';
import pc from 'polygon-clipping';
import { toGeoJSON, type Feature } from './gis';
import { AREAS, limits, ORIGIN, TILE, TERRAIN_STEP as S } from '../src/config/areas';
import { inRing, toLocal } from '../src/config/geo';
import { writeGround } from './ground';
import type { RawEdge, RawNsr, RawTurn, RoadFile } from '../src/m1-data/types';

type P2 = [number, number];
const only = process.env.AREA;
const areas = AREAS.filter(a => (only ? a.id === only : a.enabled));
const rings = areas.map(a => a.ring.map(([lo, la]) => toLocal(lo, la)));
const inside = (x: number, z: number) => rings.some(r => inRing(x, z, r));
const xs = rings.flat().map(p => p[0]), zs = rings.flat().map(p => p[1]);
const box = [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
const T0 = [Math.floor(box[0] / TILE), Math.floor(box[1] / TILE)], T1 = [Math.ceil(box[2] / TILE), Math.ceil(box[3] / TILE)];
const spat = ['-spat', box[0] + ORIGIN.e - 200, ORIGIN.n - box[3] - 200, box[2] + ORIGIN.e + 200, ORIGIN.n - box[1] + 200].map(String);
const log = (...a: any[]) => console.log(`[${(performance.now() / 1000).toFixed(0)}s]`, ...a);
const gdb = (l: string) => toGeoJSON('data/raw/RdNet_IRNP.gdb.zip', ['vsizip'], l, [...spat, '-preserve_fid', '-dim', 'XY', '-lco', 'RFC7946=NO', '-lco', 'COORDINATE_PRECISION=3', '-t_srs', 'EPSG:2326']);
const loc = (c: number[]): P2 => [c[0] - ORIGIN.e, ORIGIN.n - c[1]];
const lines = (g: any): P2[][] => (!g ? [] : g.type === 'LineString' ? [g.coordinates.map(loc)] : g.type === 'MultiLineString' ? g.coordinates.map((l: any) => l.map(loc)) : []);
const len = (p: P2[]) => { let s = 0; for (let i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; };
const clean = (s: any) => { const t = String(s ?? '').trim(); return !t || /^[-－–—−]?[9９]{2}$/.test(t) || t === '<Null>' ? '' : t; };
const title = (s: string) => s.toLowerCase().replace(/(^|[\s(\/-])([a-z])/g, (_, a, b) => a + b.toUpperCase()).replace(/\b(Of|And|The)\b/g, (m, _g, i) => (i ? m.toLowerCase() : m)).replace(/\bO'([a-z])/g, (_, a) => `O'${a.toUpperCase()}`);
function rdp(p: number[][], tol: number, vtol: number): number[][] {
  if (p.length < 3) return p;
  const keep = new Uint8Array(p.length); keep[0] = keep[p.length - 1] = 1;
  const st = [[0, p.length - 1]];
  while (st.length) {
    const [i, j] = st.pop()!; let m = 0, k = -1; const A = p[i], B = p[j], dx = B[0] - A[0], dz = B[1] - A[1], L = dx * dx + dz * dz;
    for (let q = i + 1; q < j; q++) {
      const t = L ? Math.max(0, Math.min(1, ((p[q][0] - A[0]) * dx + (p[q][1] - A[1]) * dz) / L)) : 0;
      let d = Math.hypot(p[q][0] - A[0] - t * dx, p[q][1] - A[1] - t * dz) / tol;
      if (vtol) d = Math.max(d, Math.abs(p[q][2] - A[2] - t * (B[2] - A[2])) / vtol);
      if (d > m) { m = d; k = q; }
    }
    if (m > 1) { keep[k] = 1; st.push([i, k], [k, j]); }
  }
  return p.filter((_, i) => keep[i]);
}
class Grid<T> { m = new Map<number, T[]>(); constructor(public c: number) {}
  k(x: number, z: number) { return (Math.floor(x / this.c) + 5000) * 10000 + Math.floor(z / this.c) + 5000; }
  addSeg(a: ArrayLike<number>, b: ArrayLike<number>, v: T) { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (this.c / 2)) + 1; let last = NaN; for (let i = 0; i <= n; i++) { const k = this.k(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n); if (k !== last) { const l = this.m.get(k); l ? l.push(v) : this.m.set(k, [v]); last = k; } } }
  near(x: number, z: number, r: number) { const o = new Set<T>(); for (let i = Math.floor((x - r) / this.c); i <= Math.floor((x + r) / this.c); i++) for (let j = Math.floor((z - r) / this.c); j <= Math.floor((z + r) / this.c); j++) for (const v of this.m.get((i + 5000) * 10000 + j + 5000) ?? []) o.add(v); return o; } }
const segD = (x: number, z: number, a: ArrayLike<number>, b: ArrayLike<number>) => { const dx = b[0] - a[0], dz = b[1] - a[1], L = dx * dx + dz * dz, t = L ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / L)) : 0; return { d: Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz), t, side: dx * (z - a[1]) - dz * (x - a[0]) }; };

// ---------------------------------------------------------------- 1. roads
const cl = await gdb('CENTERLINE');
if (!('id' in cl[0])) throw new Error('feature IDs missing');
const names: [string, string][] = [], nameIx = new Map<string, number>();
const nameId = (en: string, zh: string) => { if (!en && !zh) return -1; const k = en + '|' + zh; if (!nameIx.has(k)) { nameIx.set(k, names.length); names.push([en, zh]); } return nameIx.get(k)!; };
const nodes: P2[] = [], nodeIx = new Map<string, number>();
const nodeId = (p: P2) => { const X = Math.round(p[0] * 5), Z = Math.round(p[1] * 5); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const v = nodeIx.get(`${X + i},${Z + j}`); if (v !== undefined && Math.hypot(nodes[v][0] - p[0], nodes[v][1] - p[1]) < 0.2) return v; } nodeIx.set(`${X},${Z}`, nodes.length); return nodes.push(p) - 1; };
type E = RawEdge & { pts: P2[]; h: number[]; stc: number; L: number; lay: number };
const edges: E[] = [], byFid = new Map<number, number>(), byRid = new Map<number, number>();
for (const f of cl) {
  const ls = lines(f.geometry); if (!ls.length) continue;
  if (ls.length > 1) for (let i = 1; i < ls.length; i++) ls[0].push(...ls[i]);
  const pts = ls[0]; const L = len(pts); if (L < 0.3) continue;
  const mid = pts[Math.floor(pts.length / 2)]; if (!inside(...mid) || (!inside(...pts[0]) && !inside(...pts[pts.length - 1]))) continue;
  const q = f.properties, p = rdp(pts, 0.2, 0) as P2[], lv = q.ELEVATION ?? 0;
  const en = clean(q.STREET_ENAME), rt = parseInt(clean(q.ROUTE_NUM)), ex = clean(q.EXIT_NUM);
  const e: E = { id: f.id!, rid: q.ROUTE_ID, a: nodeId(p[0]), b: nodeId(p[p.length - 1]), n: nameId(title(en), clean(q.STREET_CNAME)), al: nameId(title(clean(q.ALIAS_ENAME)), clean(q.ALIAS_CNAME)), lv, st: lv > 0 ? 1 : lv < 0 ? 2 : 0, ow: q.TRAVEL_DIRECTION === 3 ? 1 : 0, w: 0, di: 0, p: [], pts: p, h: [], stc: q.ST_CODE, L, lay: lv };
  if (rt > 0) e.rt = rt; if (ex) e.ex = ex;
  byFid.set(e.id, edges.length); byRid.set(e.rid, edges.length); edges.push(e);
}
log(`roads ${edges.length} of ${cl.length}, nodes ${nodes.length}`);

// ---------------------------------------------------------------- 2. OpenStreetMap
const osmSpat = ['-spat', ...limits().map(String), '-lco', 'RFC7946=NO', '-lco', 'COORDINATE_PRECISION=3', '-t_srs', 'EPSG:2326'];
const tags = (f: Feature) => { const o: Record<string, string> = {}; for (const [k, v] of Object.entries(f.properties)) if (v != null && k !== 'other_tags') o[k] = String(v); for (const m of String(f.properties.other_tags ?? '').matchAll(/"([^"]+)"=>"((?:[^"\\]|\\.)*)"/g)) o[m[1]] = m[2]; return o; };
const pbf = 'data/raw/hk.osm.pbf';
const osmL = await toGeoJSON(pbf, [], 'lines', [...osmSpat, '-where', 'highway is not null']);
const osmP = await toGeoJSON(pbf, [], 'multipolygons', osmSpat);
const osmN = await toGeoJSON(pbf, [], 'points', [...osmSpat, '-where', 'place is not null']);
log(`osm lines ${osmL.length}, polygons ${osmP.length}, places ${osmN.length}`);
const CAR = /^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|service)(_link)?$/;
const og = new Grid<number>(25); const ow: { t: Record<string, string>; a: P2; b: P2 }[] = [];
for (const f of osmL) { const t = tags(f); if (!CAR.test(t.highway)) continue; for (const l of lines(f.geometry)) for (let i = 1; i < l.length; i++) { og.addSeg(l[i - 1], l[i], ow.length); ow.push({ t, a: l[i - 1], b: l[i] }); } }
const DEFW: Record<string, number> = { motorway: 7.3, trunk: 7.3, primary: 7.3, secondary: 7.3, tertiary: 7, unclassified: 6.5, residential: 6.5, living_street: 5, service: 4.5 };
let named = 0, matched = 0;
for (const e of edges) {
  const votes = new Map<Record<string, string>, number>(); let N = 0;
  for (let i = 1; i < e.pts.length; i++) { const a = e.pts[i - 1], b = e.pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 10));
    for (let k = 0; k < n; k++) { N++; const t = (k + .5) / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; let best = 9, bt: Record<string, string> | null = null;
      for (const j of og.near(x, z, 9)) { const o = ow[j], dx = o.b[0] - o.a[0], dz = o.b[1] - o.a[1], cos = (dx * (b[0] - a[0]) + dz * (b[1] - a[1])) / (Math.hypot(dx, dz) * l || 1); if (Math.abs(cos) < .9 || (e.ow && o.t.oneway === 'yes' && cos < 0)) continue; const ol = parseInt(o.t.layer ?? '0') || 0; let d = segD(x, z, o.a, o.b).d; if (Math.sign(ol) !== Math.sign(e.lv)) d += 2.5; if (d < best) { best = d; bt = o.t; } }
      if (bt) votes.set(bt, (votes.get(bt) ?? 0) + 1); } }
  const v = [...votes].sort((x, y) => y[1] - x[1]); const tot = v.reduce((s, x) => s + x[1], 0);
  const vote = (k: string) => { const m = new Map<string, number>(); for (const [t, c] of v) m.set(t[k] ?? '', (m.get(t[k] ?? '') ?? 0) + c); const [x, c] = [...m].sort((p, q) => q[1] - p[1])[0] ?? ['', 0]; return c >= N * .5 ? x : ''; };
  if (tot >= N * .5 && v.length) {
    matched++; const c = vote('highway').replace('_link', ''); if (c) e.cl = c;
    const ln = parseInt(vote('lanes')); if (ln > 0 && ln < 8) { const oneO = vote('oneway') === 'yes'; if (oneO === !!e.ow) e.ln = ln; }
    if (e.n < 0) { const en = vote('name:en'), zh = vote('name:zh'); if (en && zh) { e.n = nameId(en, zh); e.ns = 1; named++; } }
    if (e.st === 0) { const br = vote('bridge'), tu = vote('tunnel'); if (br && br !== 'no') { e.st = 1; e.ss = 1; } else if (tu === 'yes') { e.st = 2; e.ss = 1; } if (e.ss) e.lay = parseInt(vote('layer')) || (e.st === 1 ? 1 : -1); }
  }
  e.w = e.ln ? Math.max(e.ow ? 3.6 : 5.5, e.ln * 3.3 + .6) : e.ow ? 5 : DEFW[e.cl ?? 'service'] ?? 5.5;
}
log(`matched to OSM ${matched}, names filled ${named}`);

// ---------------------------------------------------------------- 3. rules
const isPC = (q: any) => { const inc = String(q.INC_VEH_TYPE ?? '').split(','), exc = String(q.EXC_VEH_TYPE ?? '').split(','); return (inc.includes('ALL') || inc.includes('PC')) && !exc.includes('PC') && !exc.includes('ALL'); };
const turns: RawTurn[] = []; let tskip = 0, tflag = 0, tapart = 0;
for (const f of await gdb('TURN')) {
  const q = f.properties; if (!isPC(q) || !/^NA$/.test(q.OTHER_REST_TYPE ?? 'NA') || !(q.NO_TURN < 0)) continue;
  const ids: number[] = []; for (let i = 1; i <= 8; i++) if (q[`EDGE${i}FID`] > 0) ids.push(q[`EDGE${i}FID`]);
  const ix = ids.map(i => byFid.get(i)); if (ids.length < 2 || ix.some(i => i === undefined)) { tskip++; continue; }
  const t: RawTurn = { id: q.TURN_ID, e: ix as number[], end: q.EDGE1END === 'Y' ? 1 : 0 };
  { const A = edges[ix[0]!], B = edges[ix[1]!], at = (v: number) => B.a === v || B.b === v, ea = at(A.a), eb = at(A.b); if (!ea && !eb) { tapart++; continue; } if (ix[0] !== ix[1] && ea !== eb && !!t.end !== eb) { t.end = eb ? 1 : 0; tflag++; } } if (q.PART_TIME_REST === 'Y' || q.EFF_ALL_DAYS === 'N') t.pt = 1; if (clean(q.REMARKS)) t.rm = clean(q.REMARKS); turns.push(t);
}
for (const f of await gdb('SPEED_LIMIT')) { const i = byRid.get(f.properties.ROAD_ROUTE_ID), v = parseInt(f.properties.SPEED_LIMIT); if (i !== undefined && v && lines(f.geometry).reduce((s, l) => s + len(l), 0) >= edges[i].L * .5) edges[i].sp = v; }
let proh = 0;
for (const f of await gdb('PROHIBITION')) { const q = f.properties, i = byRid.get(q.ROAD_ROUTE_ID); if (i === undefined || !isPC(q) || !/^NA$/.test(q.OTHER_REST_TYPE_GV ?? 'NA')) continue; const e = edges[i];
  if (q.PART_TIME_PROHIBITION === 'Y' || q.EFF_ALL_DAYS === 'N') { e.pt = clean(q.REMARKS) || 'Part-time prohibition'; continue; }
  proh++; if (q.BOUND >= 0) e.pf = 1; if (q.BOUND <= 0) e.pb = 1; e.pn = clean(q.REMARKS) || 'Prohibited'; }
for (const f of await gdb('PEDESTRIAN_ZONE')) { const q = f.properties, i = byRid.get(q.ROAD_ROUTE_ID); if (i === undefined) continue; const e = edges[i]; if (q.TIME_ZONE === '0000-2400' && q.EFFECTIVE_DAY === 'YYYYYYYY') { e.pf = e.pb = 1; e.pn = 'Pedestrian zone, all day'; } else e.pt = `Pedestrian zone ${q.TIME_ZONE}`; }
log(`turn bans ${turns.length} (outside area ${tskip}, end flag corrected from geometry ${tflag}, roads not touching ${tapart}), private-car prohibitions ${proh}`);

const eg = new Grid<number>(25); const segs: { e: number; i: number; a: P2; b: P2; s: number }[] = [];
edges.forEach((e, k) => { let s = 0; for (let i = 1; i < e.pts.length; i++) { const a = e.pts[i - 1], b = e.pts[i]; eg.addSeg(a, b, segs.length); segs.push({ e: k, i, a, b, s }); s += Math.hypot(b[0] - a[0], b[1] - a[1]); } });
const nsr: RawNsr[] = []; let nskip = 0;
for (const f of await gdb('NSR')) {
  const q = f.properties; if (q.VEHICLE_TYPE !== 1) continue;
  const codes = [1, 2, 3, 4, 5, 6].map(i => q[`ST_CODE_${i}`]).filter(Boolean); const acc = new Map<string, number[]>(); let miss = 0;
  for (const l of lines(f.geometry)) for (let i = 1; i < l.length; i++) { const n = Math.max(1, Math.round(Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]) / 3)); for (let k = 0; k <= n; k++) { const x = l[i - 1][0] + (l[i][0] - l[i - 1][0]) * k / n, z = l[i - 1][1] + (l[i][1] - l[i - 1][1]) * k / n; let b = 16, bs = -1, bt = 0, sd = 0; for (const j of eg.near(x, z, 16)) { const s = segs[j]; if (codes.length && !codes.includes(edges[s.e].stc)) continue; const r = segD(x, z, s.a, s.b); if (r.d < b) { b = r.d; bs = j; bt = r.t; sd = r.side; } } if (bs < 0) { miss++; continue; } const s = segs[bs]; const key = `${s.e},${sd < 0 ? -1 : 1}`; const at = s.s + bt * Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]); acc.get(key)?.push(at) ?? acc.set(key, [at]); } }
  if (!acc.size) { nskip++; continue; }
  for (const [k, v] of acc) { const [e, s] = k.split(',').map(Number), lo = Math.min(...v), hi = Math.max(...v); if (hi - lo < 3) continue; const o: RawNsr = { e, s: s as 1 | -1, f: Math.round(lo), t: Math.round(hi), tz: q.TIME_ZONE, d: q.EFFECTIVE_DAY }; if (clean(q.REMARKS)) o.r = clean(q.REMARKS); nsr.push(o); }
}
log(`no-stopping stretches ${nsr.length}, unplaced ${nskip}`);

// ---------------------------------------------------------------- 4. places
const poly = (g: any): P2[][][] => (!g ? [] : (g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []).map((p: any) => p.map((r: any) => r.map(loc))));
const dist18: { en: string; zh: string; ps: P2[][][] }[] = [];
for (const f of osmP) { const t = tags(f); if (t.boundary === 'administrative' && /District$/.test(t['name:en'] ?? '')) dist18.push({ en: t['name:en'], zh: t['name:zh'] ?? t.name, ps: poly(f.geometry) }); }
const spots = osmN.map(f => ({ t: tags(f), p: loc(f.geometry.coordinates) })).filter(o => /^(suburb|quarter|neighbourhood|town|village)$/.test(o.t.place) && o.t['name:en'] && (o.t['name:zh'] || o.t.name) && inside(...o.p)).map(o => ({ en: o.t['name:en'], zh: o.t['name:zh'] ?? o.t.name, p: o.p, w: /suburb|town/.test(o.t.place) ? .7 : 1 }));
const places: RoadFile['places'] = [], plIx = new Map<string, number>();
for (const e of edges) { const m = e.pts[e.pts.length >> 1]; const d = dist18.find(d => d.ps.some(p => inRing(m[0], m[1], p[0]))) ?? { en: '', zh: '' }; let b = 1e9, bp = { en: '', zh: '' }; for (const s of spots) { const r = Math.hypot(s.p[0] - m[0], s.p[1] - m[1]) * s.w; if (r < b) { b = r; bp = s; } } const k = bp.en + '|' + d.en; if (!plIx.has(k)) { plIx.set(k, places.length); places.push({ en: bp.en, zh: bp.zh, den: d.en, dzh: d.zh }); } e.di = plIx.get(k)!; }
log(`districts ${dist18.map(d => d.en).join(', ')}; places ${spots.length}`);

// ---------------------------------------------------------------- 5. ground heights
const asc = Buffer.from(Object.values(unzipSync(new Uint8Array(fs.readFileSync('data/raw/dtm.zip'))))[0]);
let pos = 0; const line = () => { const j = asc.indexOf(10, pos); const s = asc.toString('latin1', pos, j < 0 ? asc.length : j); pos = j + 1; return s; };
const hd = Object.fromEntries(Array.from({ length: 6 }, () => line().trim().split(/\s+/)).map(([k, v]) => [k.toLowerCase(), +v]));
const X0 = T0[0] * TILE, Z0 = T0[1] * TILE, W = (T1[0] - T0[0]) * TILE / S + 1, H = (T1[1] - T0[1]) * TILE / S + 1;
const dtm = new Float32Array(W * H);
const firstRow = Math.round((hd.yllcorner + (hd.nrows - .5) * S - (ORIGIN.n - Z0)) / S), firstCol = Math.round((X0 + ORIGIN.e - hd.xllcorner - S / 2) / S);
for (let r = 0; r < firstRow + H; r++) { if (r < firstRow) { pos = asc.indexOf(10, pos) + 1; continue; } const v = line().trim().split(' '); for (let c = 0; c < W; c++) dtm[(r - firstRow) * W + c] = Math.max(0, +v[firstCol + c]); }
const gx = (x: number) => (x - X0) / S, gz = (z: number) => (z - Z0) / S;
const samp = (A: Float32Array, x: number, z: number) => { const u = Math.max(0, Math.min(W - 1.001, gx(x))), v = Math.max(0, Math.min(H - 1.001, gz(z))), i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * W + i; return (A[k] * (1 - f) + A[k + 1] * f) * (1 - g) + (A[k + W] * (1 - f) + A[k + W + 1] * f) * g; };
const around = (x: number, z: number, r: number) => { const o: number[] = [], i0 = Math.round(gx(x)), j0 = Math.round(gz(z)); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const I = i0 + i, J = j0 + j; if (I >= 0 && J >= 0 && I < W && J < H) o.push(dtm[J * W + I]); } return o.sort((a, b) => a - b); };
log(`terrain ${W}x${H}`);
// The sea is the open water reached from the harbour without crossing a surveyed shore line. Other cells that read 0 are land with no reading.
/** Bridge heights found over water, kept for the roads on them. */ const span = new Map<number, number>();
const blocks = readBlocks(), spotAll = readSpots(), wet = new Uint8Array(W * H), pool = new Uint8Array(W * H);
{ const wall = new Uint8Array(W * H), far = new Uint8Array(W * H), R = 30; for (const l of readShore()) for (let i = 1; i < l.length; i++) { const n = Math.ceil(Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]) / 1.5) + 1; for (let k = 0; k <= n; k++) { const I = Math.round(gx(l[i - 1][0] + (l[i][0] - l[i - 1][0]) * k / n)), J = Math.round(gz(l[i - 1][1] + (l[i][1] - l[i - 1][1]) * k / n)); if (I >= 0 && J >= 0 && I < W && J < H) wall[J * W + I] = 1; } }
  for (let j = 0; j < H; j += 6) for (let i = 0; i < W; i += 6) if (dtm[j * W + i] > 0) for (let b = Math.max(0, j - R); b < Math.min(H, j + R); b++) far.fill(1, b * W + Math.max(0, i - R), b * W + Math.min(W, i + R));
  const q: number[] = []; for (let k = 0; k < far.length; k++) if (!far[k] && !dtm[k]) { wet[k] = 1; q.push(k); }
  while (q.length) { const k = q.pop()!, i = k % W; for (const [o, ok] of [[1, i < W - 1], [-1, i > 0], [W, k + W < wet.length], [-W, k >= W]] as const) { const j = k + o; if (ok && !wet[j] && !dtm[j]) { wet[j] = 1; if (!wall[j]) q.push(j); } } }
  // The ground reading under a long bridge is the bridge itself. A slice across it is water where the open sea lies on both sides within 110 m and no surveyed shore comes between.
  { const was = new Uint8Array(W * H); let n = 0; for (const e of edges) if (e.st === 1) for (let i = 1; i < e.pts.length; i++) { const a = e.pts[i - 1], b = e.pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L; for (let t = 0; t <= L; t += 2.5) { const x = a[0] + (b[0] - a[0]) * t / L, z = a[1] + (b[1] - a[1]) * t / L, seen: number[] = []; let both = 0; for (const g of [1, -1]) for (let d = 0; d <= 110; d += 2.5) { const I = Math.round(gx(x + nx * d * g)), J = Math.round(gz(z + nz * d * g)); if (I < 0 || J < 0 || I >= W || J >= H) break; const k = J * W + I; if (wet[k]) { both++; break; } if (wall[k]) break; seen.push(k); } if (both === 2) for (const k of seen) was[k] = 1; } }
    for (let k = 0; k < was.length; k++) if (was[k] && !wet[k]) { wet[k] = 1; span.set(k, dtm[k]); dtm[k] = 0; n++; } const wrong = spotAll.filter(q => !q.up && was[Math.round(gz(q.z)) * W + Math.round(gx(q.x))]).length; log(`cells of water found under bridges ${n}, of which ${wrong} hold a surveyed ground height`); }
  // Surveyed rivers, channels, ponds and reservoirs. Low ones are open to the tide and join the sea; the others keep their own level. The 3.5 m between them is a guess.
  { let tide = 0, own = 0; for (const w of readWater()) { if (!/^(RIV|CHA|RES|PON)$/.test(w.kind)) continue; const cells: number[] = [], r = w.r[0]; let A = 0, P = 0; r.forEach((p, i) => { const q = r[(i + 1) % r.length]; A += p[0] * q[1] - q[0] * p[1]; P += Math.hypot(q[0] - p[0], q[1] - p[1]); }); A = Math.abs(A) / 2; if (A < 150 || (/RIV|CHA/.test(w.kind) && 2 * A / P < 4)) continue;
      const z0 = Math.min(...r.map(p => p[1])), z1 = Math.max(...r.map(p => p[1])); for (let J = Math.max(0, Math.ceil(gz(z0))); J <= Math.min(H - 1, gz(z1)); J++) { const z = Z0 + J * S, c: number[] = []; for (const g of w.r) for (let i = 0, j = g.length - 1; i < g.length; j = i++) if (g[i][1] > z !== g[j][1] > z) c.push((g[j][0] - g[i][0]) * (z - g[i][1]) / (g[j][1] - g[i][1]) + g[i][0]); c.sort((a, b) => a - b); for (let q = 0; q + 1 < c.length; q += 2) for (let I = Math.max(0, Math.ceil(gx(c[q]))); I <= Math.min(W - 1, gx(c[q + 1])); I++) cells.push(J * W + I); }
      if (!cells.length) continue; const h = cells.map(k => dtm[k]).sort((a, b) => a - b), mid = h[h.length >> 1]; if (/RIV|CHA/.test(w.kind) && mid <= 3.5) { for (const k of cells) wet[k] = 1; tide += cells.length; } else { const lie = h[Math.floor(h.length * .15)]; for (const k of cells) { if (wet[k]) continue; pool[k] = 1; if (/RES|PON/.test(w.kind)) dtm[k] = lie; own++; } } } log(`surveyed water: ${(tide * S * S / 1e4).toFixed(0)} ha open to the tide, ${(own * S * S / 1e4).toFixed(0)} ha with its own level`); }
  // Land cells with no reading take the average of their neighbours, working inwards.
  let land: number[] = []; for (let k = 0; k < wet.length; k++) if (!wet[k] && !dtm[k]) land.push(k); const total = land.length, open = new Uint8Array(W * H); for (const k of land) open[k] = 1;
  while (land.length) { const next: number[] = [], done: [number, number][] = []; for (const k of land) { let s = 0, n = 0; for (const o of [1, -1, W, -W]) { const j = k + o; if (j >= 0 && j < wet.length && !open[j] && !wet[j]) { s += dtm[j]; n++; } } if (n) done.push([k, Math.max(2, s / n)]); else next.push(k); } if (!done.length) { for (const k of next) dtm[k] = 3; break; } for (const [k, h] of done) { dtm[k] = h; open[k] = 0; } land = next; }
  log(`land cells that read as sea ${total}`); }
// Sea walls are surveyed. The ground reading beside them is spoilt by piers, ships and sheds, so land near a wall is held to quay height, rising slowly away from it. The 5.2 m is a guess.
const quayD = new Float32Array(W * H).fill(1e9); for (const l of readShore('SW')) for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i]; for (let J = Math.max(0, Math.ceil(gz(Math.min(a[1], b[1]) - 45))); J <= Math.min(H - 1, gz(Math.max(a[1], b[1]) + 45)); J++) for (let I = Math.max(0, Math.ceil(gx(Math.min(a[0], b[0]) - 45))); I <= Math.min(W - 1, gx(Math.max(a[0], b[0]) + 45)); I++) { const d = segD(X0 + I * S, Z0 + J * S, a, b).d, k = J * W + I; if (d < quayD[k]) quayD[k] = d; } }
{ let n = 0; for (let k = 0; k < dtm.length; k++) if (!wet[k] && quayD[k] < 45) { const m = 5.2 + Math.max(0, quayD[k] - 25) * .3; if (dtm[k] > m) { dtm[k] = m; n++; } } log(`cells beside a sea wall brought down to quay height ${n}`); }
// Whole metres make terraces on every hillside, so the grid is eased a little first.
for (let r = 0; r < 2; r++) { const q = Float32Array.from(dtm); for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { const k = j * W + i; if (wet[k]) continue; let s = q[k] * 4, w = 4; for (const [o, g] of [[1, 2], [-1, 2], [W, 2], [-W, 2], [W + 1, 1], [W - 1, 1], [-W + 1, 1], [-W - 1, 1]]) if (!wet[k + o]) { s += q[k + o] * g; w += g; } dtm[k] = Math.max(.5, s / w); } }
// The grid is in whole metres and rough in the city, so it is shifted to pass through the surveyed ground heights.
{ const add = new Float32Array(W * H), sum = new Float32Array(W * H), R = 14, use = spotAll.filter(s => !s.up), before: number[] = [], after: number[] = []; const kept = process.env.HOLD ? use.filter((_, i) => i % 5) : use;
  for (const s of kept) { const r = s.h - samp(dtm, s.x, s.z); if (Math.abs(r) > 12) continue; const I = Math.round(gx(s.x)), J = Math.round(gz(s.z)); for (let b = Math.max(0, J - R); b <= Math.min(H - 1, J + R); b++) for (let a = Math.max(0, I - R); a <= Math.min(W - 1, I + R); a++) { const d = Math.hypot(a - gx(s.x), b - gz(s.z)); if (d > R) continue; const w = (1 - d / R) ** 2 / (d * d + .3); add[b * W + a] += w * r; sum[b * W + a] += w; } }
  // Official base levels show the ground beside a building, unless it stands on a podium or a slope, where the difference is large.
  let based = 0; if (!process.env.NOBASE) for (const b of blocks) { const l = b.r[0]; if (isNaN(b.base) || b.kind === 'TS') continue; for (let i = 0; i < l.length; i++) { const p = l[i], q = l[(i + 1) % l.length], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 8); for (let m = 0; m < n; m++) { const x = p[0] + (q[0] - p[0]) * m / n, z = p[1] + (q[1] - p[1]) * m / n, u = gx(x), v = gz(z), r = b.base - samp(dtm, x, z); if (u < 0 || v < 0 || u > W - 1 || v > H - 1 || Math.abs(r) > 2.5) continue; based++; const Q = 4, I = Math.round(u), J = Math.round(v); for (let c = Math.max(0, J - Q); c <= Math.min(H - 1, J + Q); c++) for (let a = Math.max(0, I - Q); a <= Math.min(W - 1, I + Q); a++) { const d = Math.hypot(a - u, c - v); if (d > Q) continue; const w = .12 * (1 - d / Q) ** 2 / (d * d + .3); add[c * W + a] += w * r; sum[c * W + a] += w; } } } }
  log(`ground levels taken from building walls ${based}`);
  const was = Float32Array.from(dtm); for (let k = 0; k < dtm.length; k++) if (!wet[k] && sum[k]) dtm[k] = Math.max(.5, dtm[k] + add[k] / (sum[k] + .004));
  for (const s of process.env.HOLD ? use.filter((_, i) => i % 5 === 0) : use) { before.push(Math.abs(samp(was, s.x, s.z) - s.h)); after.push(Math.abs(samp(dtm, s.x, s.z) - s.h)); } const p = (a: number[], f: number) => { a.sort((x, y) => x - y); return a[Math.floor(a.length * f)].toFixed(2); };
  if (before.length) log(`ground against ${before.length} surveyed heights${process.env.HOLD ? ' HELD BACK' : ''}: typical error ${p(before, .5)} m to ${p(after, .5)} m, 9 in 10 within ${p(before, .9)} m to ${p(after, .9)} m`); }

if (process.env.GROUND) process.exit(0);
// An OpenStreetMap bridge tag is dropped when the Transport Department puts another road above this one.
let undo = 0; const hit = (s: typeof segs[0], o: typeof segs[0]) => { const rx = s.b[0] - s.a[0], rz = s.b[1] - s.a[1], sx = o.b[0] - o.a[0], sz = o.b[1] - o.a[1], den = rx * sz - rz * sx; if (Math.abs(den) < 1e-6) return false; const qx = o.a[0] - s.a[0], qz = o.a[1] - s.a[1], t = (qx * sz - qz * sx) / den, u = (qx * rz - qz * rx) / den; return t > .001 && t < .999 && u > .001 && u < .999; };
segs.forEach(s => { const e = edges[s.e]; if (!e.ss || e.st !== 1) return; for (const j of eg.near(s.a[0], s.a[1], Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]))) { const o = segs[j]; if (edges[o.e].lv > e.lv && hit(s, o)) { e.st = 0; delete e.ss; e.lay = e.lv; undo++; return; } } });
log(`OpenStreetMap bridge tags dropped as contradictory ${undo}`);

// Road heights: smooth every road through the terrain readings that can be trusted.
const V: { h: number; d: number; w: number; top?: number; nb: number[]; nl: number[] }[] = nodes.map(() => ({ h: 0, d: 0, w: 0, nb: [], nl: [] }));
const ev: { p: P2; v: number }[][] = [];
const elev = new Grid<number>(25); segs.forEach((s, i) => { if (edges[s.e].st === 1) elev.addSeg(s.a, s.b, i); });
const nearDeck = (x: number, z: number, pad: number, skip = -1) => { for (const j of elev.near(x, z, 12 + pad)) { const s = segs[j]; if (s.e !== skip && segD(x, z, s.a, s.b).d < edges[s.e].w / 2 + pad) return true; } return false; };
const aloft = dtm.slice(); for (const [k, h] of span) aloft[k] = h;
// The terrain model leaves out some bridge decks over water. There the deck keeps the height of the nearest measured part of the same road.
const measured = new Map<number, [number, number, number][]>(), lent = new Map<number, number>(); const held = (n: number, x: number, z: number) => { let l = measured.get(n); if (!l) { l = []; for (const e of edges) if (e.n === n && e.st === 1) for (let i = 1; i < e.pts.length; i++) { const p = e.pts[i - 1], q = e.pts[i], m = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 8)); for (let k = 0; k <= m; k++) { const u = p[0] + (q[0] - p[0]) * k / m, v = p[1] + (q[1] - p[1]) * k / m, h = samp(aloft, u, v); if (h > 3) l.push([u, v, h]); } } measured.set(n, l); } const c = l.map(q => [Math.hypot(q[0] - x, q[1] - z), q[2]]).sort((p, q) => p[0] - q[0]).slice(0, 15).map(q => q[1]).sort((p, q) => p - q); return c[Math.floor(c.length * .7)] ?? 0; };
const reading = (e: E, x: number, z: number): [number, number] => {
  if (e.st === 2) return [0, 0];
  if (e.st === 1) { const a = [samp(aloft, x, z), samp(aloft, x + 2, z), samp(aloft, x - 2, z), samp(aloft, x, z + 2), samp(aloft, x, z - 2)].sort((p, q) => q - p);
    if (!a[0] && e.n >= 0 && wet[Math.round(gz(z)) * W + Math.round(gx(x))]) { const h = held(e.n, x, z); if (h > 12) { lent.set(e.n, (lent.get(e.n) ?? 0) + 1); return [h, .05]; } }
    return [a[1], .5]; }
  if (nearDeck(x, z, 5)) { const a = around(x, z, 2); return [a[Math.floor(a.length * .15)], .03]; }
  return [samp(dtm, x, z), 1];
};
edges.forEach((e, k) => {
  const L: { p: P2; v: number }[] = [{ p: e.pts[0], v: e.a }];
  for (let i = 1; i < e.pts.length; i++) { const a = e.pts[i - 1], b = e.pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(l / 8));
    for (let q = 1; q <= n; q++) { const end = i === e.pts.length - 1 && q === n, p: P2 = [a[0] + (b[0] - a[0]) * q / n, a[1] + (b[1] - a[1]) * q / n]; let v = e.b; if (!end) { const [d, w] = reading(e, ...p); v = V.push({ h: d, d, w: w * Math.min(1, l / n / 8), nb: [], nl: [] }) - 1; } const pr = L[L.length - 1], dl = Math.max(1, Math.hypot(p[0] - pr.p[0], p[1] - pr.p[1])); V[v].nb.push(pr.v); V[v].nl.push(1 / dl); V[pr.v].nb.push(v); V[pr.v].nl.push(1 / dl); L.push({ p, v }); } }
  ev[k] = L;
});
{ const at = nodes.map(() => [] as E[]); for (const e of edges) { at[e.a].push(e); at[e.b].push(e); }
  nodes.forEach((p, i) => { const g = at[i].find(e => e.st === 0) ?? at[i].find(e => e.st === 1); if (g) { const [d, w] = reading(g, ...p); V[i].d = V[i].h = d; V[i].w = w; } else { V[i].h = samp(dtm, ...p) - 6; } }); }
log(`decks over water with no reading, held at the nearest measured height: ${[...lent].map(([n, c]) => `${names[n]?.[0]} ${c}`).join(', ') || 'none'}`);
// Places where one road passes over another
type Cross = { u: [number, number, number]; l: [number, number, number] }; const crosses: Cross[] = []; let stacked = 0;
{ const vg = new Grid<number>(20), vs: { e: number; a: { p: P2; v: number }; b: { p: P2; v: number } }[] = []; ev.forEach((L, e) => { for (let i = 1; i < L.length; i++) { vg.addSeg(L[i - 1].p, L[i].p, vs.length); vs.push({ e, a: L[i - 1], b: L[i] }); } });
  const seen = new Set<string>(); for (const c of vg.m.values()) for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) { const A = vs[c[i]], B = vs[c[j]]; if (A.e === B.e) continue; const ea = edges[A.e], eb = edges[B.e], ord = ea.lv - eb.lv || ea.lay - eb.lay; if (!ord) continue; const k = c[i] < c[j] ? `${c[i]},${c[j]}` : `${c[j]},${c[i]}`; if (seen.has(k)) continue; seen.add(k);
    const rx = A.b.p[0] - A.a.p[0], rz = A.b.p[1] - A.a.p[1], sx = B.b.p[0] - B.a.p[0], sz = B.b.p[1] - B.a.p[1], den = rx * sz - rz * sx, la = Math.hypot(rx, rz), lb = Math.hypot(sx, sz), own = [A.a.v, A.b.v].some(v => v === B.a.v || v === B.b.v);
    // Decks that run one above the other hardly ever cross. Halfway along each piece of the one, the other counts as a crossing if it lies within a metre.
    if (!own && la > 1 && lb > 1 && Math.abs(den) < .1 * la * lb) { const mx = (A.a.p[0] + A.b.p[0]) / 2, mz = (A.a.p[1] + A.b.p[1]) / 2, w = ((mx - B.a.p[0]) * sx + (mz - B.a.p[1]) * sz) / lb / lb; if (w >= 0 && w <= 1 && Math.hypot(B.a.p[0] + sx * w - mx, B.a.p[1] + sz * w - mz) < 1) { const pa: [number, number, number] = [A.a.v, A.b.v, .5], pb: [number, number, number] = [B.a.v, B.b.v, w]; crosses.push(ord > 0 ? { u: pa, l: pb } : { u: pb, l: pa }); stacked++; } continue; }
    if (Math.abs(den) < 1e-6) continue; const qx = B.a.p[0] - A.a.p[0], qz = B.a.p[1] - A.a.p[1], t = (qx * sz - qz * sx) / den, u = (qx * rz - qz * rx) / den; if (t < -.01 || t > 1.01 || u < -.01 || u > 1.01 || [A.a.v, A.b.v].some(v => v === B.a.v || v === B.b.v)) continue;
    const pa: [number, number, number] = [A.a.v, A.b.v, t], pb: [number, number, number] = [B.a.v, B.b.v, u]; crosses.push(ord > 0 ? { u: pa, l: pb } : { u: pb, l: pa }); } }
// Roads that split from one junction cannot be 5 m apart straight away, so crossings close to a shared junction are left out.
const vEdge = new Map<number, number>(); ev.forEach((L, e) => L.forEach(q => { if (q.v >= nodes.length) vEdge.set(q.v, e); }));
const nearShared = (c: Cross) => { const reach = (s: number[]) => { const seen = new Map<number, number>(s.map(v => [v, 0])), q = [...s]; while (q.length) { const v = q.shift()!, d = seen.get(v)!; for (let j = 0; j < V[v].nb.length; j++) { const n = V[v].nb[j], nd = d + 1 / V[v].nl[j]; if (nd < 36 && nd < (seen.get(n) ?? 1e9)) { seen.set(n, nd); q.push(n); } } } return seen; }; const A = reach(c.u.slice(0, 2)), B = reach(c.l.slice(0, 2)); for (const v of A.keys()) if (B.has(v)) return true; return false; };
const hard = crosses.filter(c => !nearShared(c)), CLEAR = +(process.env.CLEAR ?? 6.1), GRADE = .2;
const vpos: P2[] = []; ev.forEach(L => L.forEach(q => { vpos[q.v] = q.p; })); nodes.forEach((p, i) => { vpos[i] ??= p; });
// Tunnels keep their roof, 5.4 m above the road, under the ground. Near each mouth the slope limit wins and the road comes up in an open cutting.
{ const deep = new Set<number>(), open = new Set<number>(); edges.forEach((e, k) => { for (const q of ev[k]) (e.st === 2 ? deep : open).add(q.v); }); for (const v of deep) if (!open.has(v)) V[v].top = samp(dtm, ...vpos[v]) - 6.6; }
solve({ V, pos: vpos, lines: ev.map(L => L.map(q => q.v)), roads: edges, spots: spotAll, over: hard, deck: process.env.NODECK ? undefined : deckModels().at, clear: CLEAR, grade: GRADE, hold: !!process.env.HOLD, unbroken, name: e => `${edges[e].id} ${names[edges[e].n]?.[0] ?? '-'}${edges[e].ss ? ' osm' : ''}`, log });
if (process.env.HOLD) process.exit(0);
log(`crossings ${crosses.length} (${stacked} from decks one above the other), away from a shared junction ${hard.length}`);
edges.forEach((e, k) => { const full = ev[k].map(q => [q.p[0], q.p[1], V[q.v].h]); e.pts = full as any; const r = rdp(full, .2, .03); let px = 0, pz = 0, py = 0; e.p = []; for (const q of r) { const X = Math.round(q[0] * 10), Z = Math.round(q[1] * 10), Y = Math.round(q[2] * 100); e.p.push(X - px, Z - pz, Y - py); px = X; pz = Z; py = Y; } });

// ---------------------------------------------------------------- 6. ground surface: remove decks, seat roads, open tunnel mouths
const HOLE = -32768, ter = Float32Array.from(dtm), fixed = new Uint8Array(W * H), sea = new Uint8Array(W * H);
for (let i = 0; i < ter.length; i++) if (wet[i]) sea[i] = 1;
const paint = (st: number, pad: number, fn: (k: number, d: number, h: number, e: E) => void) => { for (const e of edges) { if (e.st !== st) continue; const p = e.pts as any as number[][], R = e.w / 2 + pad; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; for (let J = Math.max(0, Math.ceil(gz(Math.min(a[1], b[1]) - R))); J <= Math.min(H - 1, gz(Math.max(a[1], b[1]) + R)); J++) for (let I = Math.max(0, Math.ceil(gx(Math.min(a[0], b[0]) - R))); I <= Math.min(W - 1, gx(Math.max(a[0], b[0]) + R)); I++) { const r = segD(X0 + I * S, Z0 + J * S, a, b); if (r.d <= R) fn(J * W + I, r.d - e.w / 2, a[2] + (b[2] - a[2]) * r.t, e); } } } };
const deck = new Uint8Array(W * H); paint(1, 9, k => { deck[k] = 1; });
// High bridges leave a far wider mark in the ground reading than the road itself. Across a slice, the reading there keeps near the road's height and then drops steeply on both sides; the sloping rim goes too. A real hillside drops on one side only and stays. Beside a road more than 40 m up with land near sea level on both sides, any bump left in between is the bridge too.
{ let n = 0; const get = (x: number, z: number) => { const I = Math.round(gx(x)), J = Math.round(gz(z)); return I < 0 || J < 0 || I >= W || J >= H ? -1 : J * W + I; }; for (const e of edges) if (e.st === 1) { const P = e.pts as any as number[][]; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L; for (let t = 0; t <= L; t += 2.5) { const x = a[0] + (b[0] - a[0]) * t / L, z = a[1] + (b[1] - a[1]) * t / L, h = a[2] + (b[2] - a[2]) * t / L, seen: number[] = []; let both = 0; for (const g of [1, -1]) for (let d = 0, was = h, down = false; d <= 110; d += 5) { const k = get(x + nx * d * g, z + nz * d * g); if (k < 0) break; const v = dtm[k]; if (down) { if (was - v < 2.5) break; seen.push(k); was = v; continue; } if (v < h - 12) { if (was - v <= 7) break; both++; down = true; } if (v > h + 9) break; seen.push(k); was = v; } if (both === 2) for (const k of seen) if (!deck[k]) { deck[k] = 1; n++; } if (h > 40) { const mid: number[] = []; let flat = 0; for (const g of [1, -1]) for (let d = 0, high = 0; d <= 110; d += 5) { const k = get(x + nx * d * g, z + nz * d * g); if (k < 0) break; if (dtm[k] < 6.5 && d > 10) { if (++high > 1) { flat++; break; } } else high = 0; if (dtm[k] > 8) mid.push(k); } if (flat === 2) for (const k of mid) if (!deck[k]) { deck[k] = 1; n++; } } } } } log(`cells beside high bridges that read as the bridge ${n}`); }
const rd = new Float32Array(W * H).fill(1e9), rh = new Float32Array(W * H).fill(1e9), lowH = new Float32Array(W * H).fill(1e9);
paint(0, 14, (k, d, h) => { if (d < rd[k]) { rd[k] = d; rh[k] = h; } if (d < 4) lowH[k] = Math.min(lowH[k], h); });
for (let k = 0; k < ter.length; k++) { if (rd[k] < 7.5) { ter[k] = Math.min(rh[k], lowH[k]) - .18; fixed[k] = 1; sea[k] = 0; } else if (rd[k] < 14 && !deck[k]) { const t = (rd[k] - 7.5) / 6.5; ter[k] = rh[k] * (1 - t) + dtm[k] * t; } }
{ const q = new Uint8Array(W * H); let todo: number[] = []; for (let k = 0; k < ter.length; k++) if (deck[k] && !fixed[k]) { q[k] = 1; todo.push(k); }
  const seaDeck: number[] = [];
  while (todo.length) { const next: number[] = [], done: [number, number, number][] = []; for (const k of todo) { let s = 0, n = 0, w = 0; for (const o of [1, -1, W, -W]) { const j = k + o; if (j >= 0 && j < ter.length && !q[j] && ter[j] !== HOLE) { s += ter[j]; n++; w += sea[j]; } } if (n) done.push([k, s / n, w / n]); else next.push(k); } if (!done.length) break; for (const [k, h, w] of done) { ter[k] = Math.min(h, dtm[k] || h); q[k] = 0; if (w > .6) { sea[k] = 1; seaDeck.push(k); } } todo = next; } }
for (let k = 0; k < ter.length; k++) if (sea[k]) ter[k] = -3;
paint(1, 6, (k, _d, h) => { if (ter[k] > h - .3) ter[k] = h - .3; });
// Over a tunnel road: ground above the roof stays, ground lower than that is dug out to the road, and a gap is left only where one meets the other.
{ const cut = new Uint8Array(W * H); paint(2, 1.5, (k, _d, h) => { if (fixed[k] || sea[k]) return; if (ter[k] > h + 5.9) cut[k] = Math.max(cut[k], 1); else { cut[k] = 2; ter[k] = Math.min(ter[k], h - .3); } });
  for (let k = 0; k < cut.length; k++) if (cut[k] === 1) { let by = false; for (const o of [1, -1, W, -W, W + 1, W - 1, -W + 1, -W - 1]) if (cut[k + o] === 2) by = true; if (by) ter[k] = HOLE; } }

if (process.env.DEBUG) { const show = (n: string, f: (k: number) => boolean) => { const seen = new Uint8Array(W * H), o: [number, number, number][] = []; for (let k = 0; k < seen.length; k++) if (!seen[k] && f(k)) { const q = [k]; seen[k] = 1; let c = 0; while (q.length) { const a = q.pop()!; c++; for (const d of [1, -1, W, -W]) { const b = a + d; if (b >= 0 && b < seen.length && !seen[b] && f(b)) { seen[b] = 1; q.push(b); } } } o.push([c, X0 + k % W * S, Z0 + Math.floor(k / W) * S]); } o.sort((a, b) => b[0] - a[0]); log(n, o.length, 'patches', o.slice(0, 14).map(p => p.join('/')).join('  ')); }; show('sea', k => !!sea[k]); show('sea far from dtm 0', k => !!sea[k] && !wet[k]); show('hole', k => ter[k] === HOLE); }
// ---------------------------------------------------------------- 7. land cover and buildings
const cover = new Uint8Array(W * H); // 0 paved, 1 green, 2 pitch, 5 bare breakwater, 6 lawn; 3 sea, 7 sea beside a sea wall, 8 fresh water and 4 yard (paved, away from any road) are added when written
const raster = (ps: P2[][][], v: number) => { for (const p of ps) { const r = p[0]; let z0 = 1e9, z1 = -1e9; for (const q of r) { z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); } for (let J = Math.max(0, Math.ceil(gz(z0))); J <= Math.min(H - 1, gz(z1)); J++) { const z = Z0 + J * S, c: number[] = []; for (const g of p) for (let i = 0, j = g.length - 1; i < g.length; j = i++) if (g[i][1] > z !== g[j][1] > z) c.push((g[j][0] - g[i][0]) * (z - g[i][1]) / (g[j][1] - g[i][1]) + g[i][0]); c.sort((a, b) => a - b); for (let i = 0; i + 1 < c.length; i += 2) for (let I = Math.max(0, Math.ceil(gx(c[i]))); I <= Math.min(W - 1, gx(c[i + 1])); I++) cover[J * W + I] = v; } } };
const PLANTED = (t: Record<string, string>) => /^(grassland|heath)$/.test(t.natural ?? '') || /^(park|garden|nature_reserve|golf_course)$/.test(t.leisure ?? '') || (t.boundary === 'protected_area' && t.harbour !== 'yes' /* Victoria Harbour is protected by law, but its quays and breakwaters are not planted */) || t.boundary === 'national_park';
// Open grass, where no trees are guessed.
const LAWN = (t: Record<string, string>) => t.landcover === 'grass' || /^(grass|artificial_turf)$/.test(t.surface ?? '') || /^(grass|recreation_ground|cemetery|meadow)$/.test(t.landuse ?? '') || t.leisure === 'track' || t.sport === 'horse_racing';
const WOOD = (t: Record<string, string>) => /^(wood|scrub)$/.test(t.natural ?? '') || /^(trees|scrub)$/.test(t.landcover ?? '') || /^(forest|scrub)$/.test(t.landuse ?? '');
type B = { r: P2[][]; h: number; m: number; est: boolean; c: number; base?: number; roof?: number; pod?: boolean }; const blds: B[] = []; const parts: B[] = []; let est = 0;
const num = (s?: string) => { const v = parseFloat(s ?? ''); return isFinite(v) ? v : 0; };
for (const l of readSlopes()) raster([[l]], 1);
for (const [is, v] of [[PLANTED, 1], [LAWN, 6], [WOOD, 1], [(t: Record<string, string>) => t.leisure === 'pitch', 2], [/* registered as slopes, but bare stone or concrete */ (t: Record<string, string>) => t.man_made === 'pier', 0], [(t: Record<string, string>) => /^(breakwater|groyne)$/.test(t.man_made ?? ''), 5]] as const) for (const f of osmP) { const t = tags(f); if (is(t) && !t.building) raster(poly(f.geometry), v); }
for (const f of osmP) { const t = tags(f), ps = poly(f.geometry); 
  const isB = t.building && t.building !== 'no', isP = t['building:part'] && t['building:part'] !== 'no'; if (!isB && !isP) continue; if (/^(roof|bridge|canopy)$/.test(t.building ?? '') || (parseInt(t.layer ?? '0') || 0) < 0 || t.location === 'underground') continue;
  let h = num(t.height) || num(t['building:levels']) * 3.1; const e0 = !h; if (e0) { h = /^(house|detached|bungalow|villa)$/.test(t.building) ? 9 : /^(hut|shed|garage|service|kiosk|toilets|transformer_tower|ruins|construction)$/.test(t.building) ? 4 : 0; }
  const m = num(t.min_height) || num(t['building:min_level']) * 3.1; const c = /^(commercial|office|retail|hotel)$/.test(t.building ?? '') ? 1 : /^(apartments|residential|house|detached|dormitory)$/.test(t.building ?? '') ? 2 : /^(school|hospital|church|temple|government|public|civic|university)$/.test(t.building ?? '') ? 3 : 0;
  for (const r of ps) { const mid = r[0][0]; if (!inside(...mid)) continue; if (m && h && h - m < .8) continue; (isB ? blds : parts).push({ r, h, m, est: e0, c }); } }
// Unknown heights: use the median of measured neighbours of similar size, and count them.
const area = (r: P2[]) => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return s / 2; };
{ const g = new Grid<B>(100); for (const b of blds) if (!b.est) g.addSeg(b.r[0][0], b.r[0][0], b); for (const b of blds) if (b.est) { est++; if (b.h) continue; const a = Math.abs(area(b.r[0])), n = [...g.near(...b.r[0][0], 200)].filter(o => { const q = Math.abs(area(o.r[0])) / a; return q > .4 && q < 2.5; }).map(o => o.h).sort((p, q) => p - q); b.h = a < 40 ? 4 : n.length > 2 ? n[n.length >> 1] : a < 150 ? 9 : 14; } }
// Building outlines that have detailed parts inside are replaced by the parts.
{ const g = new Grid<B>(50); for (const p of parts) { let x = 0, z = 0; for (const q of p.r[0]) { x += q[0]; z += q[1]; } g.addSeg([x / p.r[0].length, z / p.r[0].length], [x / p.r[0].length, z / p.r[0].length], p); (p as any).c0 = [x / p.r[0].length, z / p.r[0].length]; }
  for (const b of blds) { const xs = b.r[0].map(q => q[0]), zs = b.r[0].map(q => q[1]); let s = 0; const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2, R = Math.max(Math.max(...xs) - cx, Math.max(...zs) - cz); for (const p of g.near(cx, cz, R)) if (!p.m && inRing((p as any).c0[0], (p as any).c0[1], b.r[0])) s += Math.abs(area(p.r[0])); if (s > Math.abs(area(b.r[0])) * .7) (b as any).drop = 1; } }
let all = [...blds.filter(b => !(b as any).drop), ...parts.filter(p => !p.est || p.h)];
// The government's own outlines and levels replace the OpenStreetMap ones wherever its map sheets reach. Only the kind of use still comes from OpenStreetMap.
{ const og = new Grid<B>(50), pg = new Grid<number>(50), near = new Grid<number>(150), box = (r: P2[]) => { const xs = r.map(q => q[0]), zs = r.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs); return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: Math.max(x1 - x0, z1 - z0) / 2, x0, x1, z0, z1 }; };
  const spread = <T>(g: Grid<T>, r: P2[], v: T, d: number) => { const b = box(r); for (let x = b.x0; x < b.x1 + d; x += d) for (let z = b.z0; z < b.z1 + d; z += d) { const p: P2 = [Math.min(x, b.x1), Math.min(z, b.z1)]; g.addSeg(p, p, v); } };
  for (const b of all) spread(og, b.r[0], b, 25); blocks.forEach((b, i) => { near.addSeg(b.r[0][0], b.r[0][0], i); if (b.kind === 'P') spread(pg, b.r[0], i, 25); });
  const inIt = (r: P2[]): P2 => { const b = box(r); if (inRing(b.x, b.z, r)) return [b.x, b.z]; for (let i = 1; i < 12; i++) for (let j = 1; j < 12; j++) { const x = b.x0 + (b.x1 - b.x0) * i / 12, z = b.z0 + (b.z1 - b.z0) * j / 12; if (inRing(x, z, r)) return [x, z]; } return r[0]; };
  let guess = 0; const real: B[] = blocks.map(b => { const [x, z] = inIt(b.r[0]), use = [...og.near(x, z, 30)].find(o => inRing(x, z, o.r[0])), known = !isNaN(b.base) && !isNaN(b.roof); if (!known) guess++; const up = known && b.kind !== 'P' && [...pg.near(x, z, 30)].some(i => blocks[i].roof > blocks[i].base && Math.abs(blocks[i].roof - b.base) < 1.5 && inRing(x, z, blocks[i].r[0])); return { r: b.r, h: known ? b.roof - b.base : 3.2, m: up ? .01 : 0, est: !known, c: use?.c ?? 0, base: known ? b.base : undefined, roof: known ? b.roof : undefined, pod: b.kind === 'P' }; });
  if (real.length) { const was = all.length; all = all.filter(b => { const q = box(b.r[0]); return ![...near.near(q.x, q.z, 150)].length; }).concat(real); log(`official buildings ${real.length} (no recorded height ${guess}, standing on a podium ${real.filter(b => b.m).length}), replacing ${was + real.length - all.length} from OpenStreetMap, which stays for ${all.length - real.length} off the map sheets`); } }
log(`buildings ${blds.length} (height estimated for ${est}), parts ${parts.length}, drawn ${all.length}`);
// Keep road corridors open: cut the road out of any building it passes through.
let cut = 0; const gone = new Set<B>(), extra: B[] = [];
const groundAt = (x: number, z: number) => { const i = Math.round(gx(x)), j = Math.round(gz(z)), v = ter[Math.max(0, Math.min(H - 1, j)) * W + Math.max(0, Math.min(W - 1, i))]; return v === HOLE ? samp(dtm, x, z) : v; };
// Lowest of the terrain points around each corner, so walls always reach the ground on slopes.
const baseOf = (b: B) => { let lo = 1e9, hi = -1e9, wet = false; for (const q of b.r[0]) for (const [dx, dz] of [[0, 0], [S, 0], [0, S], [S, S]]) { const v = groundAt((Math.floor(gx(q[0])) * S + X0) + dx, (Math.floor(gz(q[1])) * S + Z0) + dz); if (v < -2) { wet = true; continue; } lo = Math.min(lo, v); hi = Math.max(hi, v); } if (lo > 1e8) { lo = hi = 2; } return [lo, hi, wet ? 1 : 0]; };
const segH = segs; void segH; const sg = new Grid<number>(25), ss: { e: E; a: number[]; b: number[] }[] = []; for (const e of edges) { const p = e.pts as any as number[][]; for (let i = 1; i < p.length; i++) { sg.addSeg(p[i - 1], p[i], ss.length); ss.push({ e, a: p[i - 1], b: p[i] }); } }
for (const b of all) { const r = b.r[0], xs = r.map(q => q[0]), zs = r.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), [lo] = baseOf(b), top = b.roof ?? lo + b.h, bot = b.m && b.base !== undefined ? b.base : lo + b.m;
  const quads: any[] = []; for (const j of sg.near((x0 + x1) / 2, (z0 + z1) / 2, Math.max(x1 - x0, z1 - z0) / 2 + 8)) { const { e, a, b: c } = ss[j]; const y = Math.min(a[2], c[2]); if (y > top + 1 || Math.max(a[2], c[2]) + 5 < bot || (e.st === 2 && Math.max(a[2], c[2]) + 5.5 < lo)) continue; const w = e.w / 2 + .6; if (Math.max(a[0], c[0]) + w < x0 || Math.min(a[0], c[0]) - w > x1 || Math.max(a[1], c[1]) + w < z0 || Math.min(a[1], c[1]) - w > z1) continue; const l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, ux = (c[0] - a[0]) / l, uz = (c[1] - a[1]) / l, nx = -uz * w, nz = ux * w, A = [a[0] - ux * .5, a[1] - uz * .5], C = [c[0] + ux * .5, c[1] + uz * .5]; quads.push([[[A[0] + nx, A[1] + nz], [C[0] + nx, C[1] + nz], [C[0] - nx, C[1] - nz], [A[0] - nx, A[1] - nz]]]); }
  if (!quads.length) continue; try { const out = pc.difference(b.r as any, ...quads); const sum = out.reduce((s, p) => s + Math.abs(area(p[0] as any)), 0); if (Math.abs(sum - Math.abs(area(r))) < .5) continue; cut++; gone.add(b); for (const p of out) if (Math.abs(area(p[0] as any)) > 12) extra.push({ ...b, r: p as any }); } catch { gone.add(b); } }
all = all.filter(b => !gone.has(b)).concat(extra);
log(`buildings trimmed for roads ${cut}`);

// Unmapped open ground on the hills is nearly always planted or wild, not paved. Ground above 20 m with few buildings around and none beside it becomes grass.
{ const real = cover.slice(); cover.fill(0); for (const b of all) raster([b.r], 9); const on = cover.slice(); cover.set(real); const sum = new Float64Array((W + 1) * (H + 1)); for (let j = 0; j < H; j++) { let r = 0; for (let i = 0; i < W; i++) { r += on[j * W + i] ? 1 : 0; sum[(j + 1) * (W + 1) + i + 1] = sum[j * (W + 1) + i + 1] + r; } }
  const part = (i: number, j: number, n: number) => { const a = Math.max(0, i - n), b = Math.min(W, i + n + 1), c = Math.max(0, j - n), d = Math.min(H, j + n + 1); return (sum[d * (W + 1) + b] - sum[c * (W + 1) + b] - sum[d * (W + 1) + a] + sum[c * (W + 1) + a]) / ((b - a) * (d - c)); };
  let n = 0; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = j * W + i; if (cover[k] || sea[k] || ter[k] === HOLE || ter[k] < 20 || part(i, j, 1) > 0 || part(i, j, 10) > .12) continue; cover[k] = 6; n++; } log(`open hill ground turned from paving to grass ${(n * S * S / 1e6).toFixed(2)} km2`); }

// ---------------------------------------------------------------- 8. write
const OUT = 'public/data'; fs.rmSync(`${OUT}/t`, { recursive: true, force: true }); /* streets and buildings live beside it and stay */ fs.mkdirSync(`${OUT}/t`, { recursive: true });
const N = TILE / S + 1, tb = new Map<string, B[]>(); for (const b of all) { let x = 0, z = 0; for (const q of b.r[0]) { x += q[0]; z += q[1]; } const k = `${Math.floor(x / b.r[0].length / TILE)}_${Math.floor(z / b.r[0].length / TILE)}`; tb.get(k)?.push(b) ?? tb.set(k, [b]); }
// The towers of the great bridges are in the survey as buildings: slim, over 130 m tall, standing close to sea level right beside a road more than 40 m up. They are drawn as bare concrete.
const pylon = (b: B, bot: number, top: number) => { const r = b.r[0]; if (top - bot < 130 || bot > 15) return false; let A = 0, x = 0, z = 0; r.forEach((p, i) => { const q = r[(i + 1) % r.length]; A += p[0] * q[1] - q[0] * p[1]; x += p[0] / r.length; z += p[1] / r.length; }); const yes = Math.abs(A) / 2 < 170 && [...elev.near(x, z, 42)].some(j => { const s = segs[j], q = segD(x, z, s.a, s.b), P = edges[s.e].pts as any as number[][]; return q.d < edges[s.e].w / 2 + 30 && P[s.i][2] > (wet[Math.round(gz(z)) * W + Math.round(gx(x))] ? 25 : 40); }); /* lower decks count only where the tower stands in water */ if (yes) pylons++; return yes; }; let pylons = 0;
const bridged = new Set(edges.filter(e => e.st === 1).flatMap(e => e.pts.map(p => `${Math.floor(p[0] / TILE)}_${Math.floor(p[1] / TILE)}`))), tiles: string[] = []; let bytes = 0;
for (let tz = T0[1]; tz < T1[1]; tz++) for (let tx = T0[0]; tx < T1[0]; tx++) {
  const k = `${tx}_${tz}`, ox = (tx - T0[0]) * TILE / S, oz = (tz - T0[1]) * TILE / S; let land = false; const hs = new Int16Array(N * N), cv = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = (oz + j) * W + ox + i, v = ter[q]; hs[j * N + i] = v === HOLE ? HOLE : Math.round(v * 20); cv[j * N + i] = sea[q] ? (quayD[q] < 16 ? 7 : 3) : pool[q] && rd[q] > 7 ? 8 : cover[q] === 5 && rd[q] > 7 ? 5 : rd[q] < 2 || quayD[q] < 14 ? 0 : cover[q] || (rd[q] > 9 ? 4 : 0); if (!sea[q] && inside(X0 + (ox + i) * S, Z0 + (oz + j) * S)) land = true; }
  const bs = tb.get(k) ?? []; if (!land && !bs.length && !bridged.has(k)) continue;
  const o: number[] = []; for (const b of bs) { const rs = b.r.map(r => { const q = rdp(r.map(p => [p[0], p[1]]), .25, 0) as P2[]; if (q.length > 1 && Math.hypot(q[0][0] - q[q.length - 1][0], q[0][1] - q[q.length - 1][1]) < .05) q.pop(); return q; }).filter(r => r.length > 2); if (!rs.length) continue; const [lo, hi, wet] = baseOf(b); const L = b.base !== undefined ? Math.min(lo, b.base) : lo, bot = b.m > 0 ? (b.base !== undefined ? b.base - .3 : lo + b.m) : wet ? Math.min(L - 1.5, -3) : L - 1.5, top = b.roof !== undefined ? Math.max(b.roof, bot + 1) : Math.max(lo + b.h, hi + 2.5, bot + 1); o.push(Math.round(bot * 10), Math.round(top * 10), b.c | (b.est ? 8 : 0) | (b.m > 0 ? 16 : 0) | (b.pod ? 32 : 0) | (pylon(b, bot, top) ? 64 : 0), rs.length); for (const r of rs) { o.push(r.length); for (const p of r) o.push(Math.round((p[0] - tx * TILE) * 10), Math.round((p[1] - tz * TILE) * 10)); } }
  const bi = new Int16Array(o.map(v => Math.max(-32767, Math.min(32767, v)))), head = new Int32Array([N, bi.length]);
  const buf = Buffer.concat([Buffer.from(head.buffer), Buffer.from(hs.buffer), Buffer.from(bi.buffer), Buffer.from(cv.buffer)]); bytes += writeGround(`${OUT}/t/${k}.bin`, buf); tiles.push(k);
}
const rfile: RoadFile = { meta: { built: new Date().toISOString().slice(0, 10), roadData: fs.readFileSync('data/raw/rdnet-updated.csv', 'utf8').match(/\d{4}-\d\d-\d\d/)?.[0] ?? '', osm: fs.statSync(pbf).mtime.toISOString().slice(0, 10), area: areas.map(a => a.id), origin: [ORIGIN.e, ORIGIN.n] }, names, places, nodes: nodes.map(p => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]), edges: edges.map(({ pts, h, stc, L, lay, ...e }) => e), turns, nsr, tiles };
const js = JSON.stringify(rfile); fs.writeFileSync(`${OUT}/roads.bin`, gzipSync(js, { level: 9 }));
log(`bridge towers ${pylons}`); log(`wrote ${tiles.length} squares (${(bytes / 1e6).toFixed(1)} MB) and roads (${(js.length / 1e6).toFixed(1)} MB, ${(gzipSync(js).length / 1e6).toFixed(2)} MB compressed)`);
