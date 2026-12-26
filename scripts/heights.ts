/** Road heights: a smooth surface fitted through surveyed spot heights, with the terrain grid filling in between. */
import fs from 'node:fs'; import AdmZip from 'adm-zip'; import { ORIGIN } from '../src/config/areas';
/** The map sheets of the area being built, or every sheet on disk. */
const zips = (dir: string, all = false) => { const f = fs.readdirSync(dir).filter(f => f.endsWith('.zip')).sort(), ix = `${dir}/sheets.json`; if (all || !fs.existsSync(ix)) return f; const want = new Set((JSON.parse(fs.readFileSync(ix, 'utf8')) as { no: string }[]).map(s => s.no + '.zip')); return f.filter(n => want.has(n)); };
export interface Spot { x: number; z: number; h: number; up: boolean }
/** Surveyed heights from the 1:1000 maps. `up` marks those taken on a raised structure (type SHE) rather than the ground (SHG). */
export function readSpots(dir = 'data/raw/ib1000'): Spot[] {
  const o = new Map<string, Spot>(); if (!fs.existsSync(dir)) return [];
  for (const f of zips(dir)) { const e = new AdmZip(`${dir}/${f}`).getEntries().find(e => e.entryName.endsWith('/SpotHeight.gml')); if (!e) continue;
    for (const m of e.getData().toString('utf8').split(/<(?:\w+:)?(?:featureMember|member)>/).slice(1)) { const g = (k: string) => new RegExp(`<(?:\\w+:)?${k}>([^<]*)`).exec(m)?.[1] ?? '', p = /<gml:pos>([\d.]+) ([\d.]+)/.exec(m), h = parseFloat(g('HEIGHTVALUE')); if (!p || isNaN(h) || g('SPOTHEIGHTSTATUS') !== 'E') continue; o.set(g('SPOTHEIGHTID'), { x: +p[2] - ORIGIN.e, z: ORIGIN.n - +p[1], h, up: g('FEATURETYPE') === 'SHE' }); } }
  return [...o.values()];
}
/** Surveyed shore lines: high water, sea walls and coastal walls. */
export function readShore(types = 'HW|SW|CW', dir = 'data/raw/ib1000'): [number, number][][] {
  const o: [number, number][][] = []; if (!fs.existsSync(dir)) return o;
  for (const f of zips(dir)) { const e = new AdmZip(`${dir}/${f}`).getEntries().find(e => e.entryName.endsWith('/CartoHydroLine.gml')); if (!e) continue;
    for (const m of e.getData().toString('utf8').split(/<(?:\w+:)?(?:featureMember|member)>/).slice(1)) if (types.split('|').includes(/<fme:CARTOHYDROLINETYPE>([^<]*)</.exec(m)?.[1] ?? '')) for (const g of m.matchAll(/<gml:posList[^>]*>([^<]*)</g)) { const v = g[1].trim().split(/\s+/).map(Number), l: [number, number][] = []; for (let i = 0; i + 2 < v.length; i += 3) l.push([v[i + 1] - ORIGIN.e, ORIGIN.n - v[i]]); if (l.length > 1) o.push(l); } }
  return o;
}
/** Surveyed water: rivers, channels, ponds, reservoirs and pools, each with its outline and islands. Covered culverts are left out. */
export interface Water { kind: string; r: [number, number][][] }
export function readWater(dir = 'data/raw/ib1000'): Water[] {
  const o: Water[] = []; if (!fs.existsSync(dir)) return o;
  for (const f of zips(dir)) { const e = new AdmZip(`${dir}/${f}`).getEntries().find(e => e.entryName.endsWith('/HydroPolygon.gml')); if (!e) continue;
    for (const m of e.getData().toString('utf8').split(/<(?:\w+:)?(?:featureMember|member)>/).slice(1)) { const kind = /<fme:HYDROPOLYGONTYPE>([^<]*)</.exec(m)?.[1].trim() ?? ''; if (kind === 'CUL') continue;
      for (const patch of m.split('<gml:PolygonPatch').slice(1)) { const r = patch.split(/<gml:(?:exterior|interior)>/).slice(1).map(q => { const l: [number, number][] = []; for (const x of q.matchAll(/<gml:posList[^>]*>([^<]*)</g)) { const v = x[1].trim().split(/\s+/).map(Number); for (let i = 0; i + 2 < v.length; i += 3) l.push([v[i + 1] - ORIGIN.e, ORIGIN.n - v[i]]); } return l; }).filter(l => l.length > 3); if (r.length) o.push({ kind, r }); } } }
  return o;
}
/** Slopes registered with the government and drawn on the 1:1000 maps. */
export function readSlopes(dir = 'data/raw/ib1000'): [number, number][][] {
  const o: [number, number][][] = []; if (!fs.existsSync(dir)) return o;
  for (const f of zips(dir)) { const e = new AdmZip(`${dir}/${f}`).getEntries().find(e => e.entryName.endsWith('/BMSslope.gml')); if (!e) continue;
    for (const m of e.getData().toString('utf8').split(/<(?:\w+:)?(?:featureMember|member)>/).slice(1)) { const l: [number, number][] = [], ring = m.split('</gml:exterior>')[0]; for (const g of ring.matchAll(/<gml:posList[^>]*>([^<]*)</g)) { const v = g[1].trim().split(/\s+/).map(Number); for (let i = 0; i + 2 < v.length; i += 3) l.push([v[i + 1] - ORIGIN.e, ORIGIN.n - v[i]]); } if (l.length > 2) o.push(l); } }
  return o;
}
/** Official building outlines with surveyed base and roof levels. Kinds: T tower, P podium, TS temporary. Open-sided shelters (OS) are left out, as a solid block would be wrong. */
export interface Block { kind: string; base: number; roof: number; r: [number, number][][] }
export function readBlocks(all = false, dir = 'data/raw/ib1000'): Block[] {
  const o: Block[] = [], seen = new Set<string>(); if (!fs.existsSync(dir)) return o;
  for (const f of zips(dir, all)) { const e = new AdmZip(`${dir}/${f}`).getEntries().find(e => e.entryName.endsWith('/Building.gml')); if (!e) continue;
    for (const m of e.getData().toString('utf8').split(/<(?:\w+:)?(?:featureMember|member)>/).slice(1)) { const g = (k: string) => m.match(new RegExp(`<fme:${k}>([^<]*)<`))?.[1].trim() ?? '', kind = g('TYPEOFBUILDINGBLOCK'); if (kind === 'OS') continue;
      // A building can have several separate parts, and a ring can be written as several joined pieces, straight and curved.
      for (const patch of m.split('<gml:PolygonPatch').slice(1)) { const r = patch.split(/<gml:(?:exterior|interior)>/).slice(1).map(q => { const l: [number, number][] = []; for (const x of q.matchAll(/<gml:posList[^>]*>([^<]*)</g)) { const v = x[1].trim().split(/\s+/).map(Number); for (let i = 0; i + 2 < v.length; i += 3) { const e = v[i + 1] - ORIGIN.e, n = ORIGIN.n - v[i], w = l[l.length - 1]; if (!w || Math.hypot(w[0] - e, w[1] - n) > .01) l.push([e, n]); } } return l; }).filter(l => l.length > 3); if (!r.length) continue;
      // Buildings on a sheet edge appear on both sheets.
      const id = `${g('BUILDINGID')}/${r[0].length}/${Math.min(...r[0].map(q => q[0])).toFixed(1)}/${Math.min(...r[0].map(q => q[1])).toFixed(1)}`; if (seen.has(id)) continue; seen.add(id);
      o.push({ kind, base: g('BASELEVEL') ? Number(g('BASELEVEL')) : NaN, roof: g('ROOFLEVEL') ? Number(g('ROOFLEVEL')) : NaN, r }); } } }
  return o;
}
export interface Vert { h: number; d: number; w: number; /** Highest allowed, for tunnels under the ground. */ top?: number; nb: number[]; nl: number[] }
type At = [a: number, b: number, t: number];
export interface Problem {
  /** Whether surveyed tarmac runs unbroken between two places. */ unbroken?: (ax: number, az: number, bx: number, bz: number) => boolean;
  V: Vert[]; pos: [number, number][]; lines: number[][]; roads: { st: number; lv: number; lay: number; w: number }[]; spots: Spot[];
  /** Upper and lower road at every crossing that needs headroom. */
  over: { u: At; l: At }[]; clear: number; grade: number; hold?: boolean; /** Heights of the level faces in the 3D models at a point. */ deck?: (x: number, z: number) => number[]; name?: (e: number) => string; log: (s: string) => void;
}
/** Chosen by holding back every fifth surveyed height and comparing: a stiff curve that trusts the coarse terrain grid very little. */
const STIFF = 15000;
interface Row { i: number[]; c: number[]; b: number; w: number }
export function solve(P: Problem): void {
  const { V, pos, lines, roads, log } = P, n = V.length, h = Float64Array.from(V.map(v => v.h)), segs: { e: number; a: number; b: number }[] = []; lines.forEach((l, e) => { for (let i = 1; i < l.length; i++) if (l[i] !== l[i - 1]) segs.push({ e, a: l[i - 1], b: l[i] }); });
  const C = 20, grid = new Map<string, number[]>(); segs.forEach((s, k) => { const [ax, az] = pos[s.a], [bx, bz] = pos[s.b]; for (let i = Math.floor(Math.min(ax, bx) / C); i <= Math.floor(Math.max(ax, bx) / C); i++) for (let j = Math.floor(Math.min(az, bz) / C); j <= Math.floor(Math.max(az, bz) / C); j++) { const q = `${i},${j}`, l = grid.get(q); if (l) l.push(k); else grid.set(q, [k]); } });
  const near = (x: number, z: number, r: number) => { const best = new Map<number, { e: number; at: At; d: number; k: number }>(); for (let i = Math.floor((x - r) / C); i <= Math.floor((x + r) / C); i++) for (let j = Math.floor((z - r) / C); j <= Math.floor((z + r) / C); j++) for (const k of grid.get(`${i},${j}`) ?? []) { const s = segs[k], [ax, az] = pos[s.a], [bx, bz] = pos[s.b], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(ax + dx * t - x, az + dz * t - z); if (d <= r && d < (best.get(s.e)?.d ?? 1e9)) best.set(s.e, { e: s.e, at: [s.a, s.b, t], d, k }); } return [...best.values()]; };
  const val = (a: At) => h[a[0]] * (1 - a[2]) + h[a[1]] * a[2], row = (a: At, b: number, w: number): Row => ({ i: [a[0], a[1]], c: [1 - a[2], a[2]], b, w }), diff = (u: At, l: At, b: number, w: number): Row => ({ i: [u[0], u[1], l[0], l[1]], c: [1 - u[2], u[2], l[2] - 1, -l[2]], b, w });
  const D = (a: number, b: number) => Math.max(1, Math.hypot(pos[a][0] - pos[b][0], pos[a][1] - pos[b][1]));
  // Smooth vertical curves along each road, and straight on through junctions.
  const fixed: Row[] = [], bend = (a: number, b: number, c: number, k: number) => { const p = D(a, b), q = D(b, c), m = (p + q) / 2; if (a !== c) fixed.push({ i: [a, b, c], c: [1 / p, -1 / p - 1 / q, 1 / q], b: 0, w: k / m }); };
  const ends = new Map<number, { v: number; e: number }[]>(); lines.forEach((l, e) => { for (let i = 1; i < l.length - 1; i++) bend(l[i - 1], l[i], l[i + 1], STIFF); for (const [v, u] of [[l[0], l[1]], [l[l.length - 1], l[l.length - 2]]]) { const q = ends.get(v); if (q) q.push({ v: u, e }); else ends.set(v, [{ v: u, e }]); } });
  for (const [v, l] of ends) for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const a = pos[l[i].v], b = pos[l[j].v], p = pos[v], c = -((a[0] - p[0]) * (b[0] - p[0]) + (a[1] - p[1]) * (b[1] - p[1])) / D(l[i].v, v) / D(l[j].v, v); if (c > .7) bend(l[i].v, v, l[j].v, STIFF * c); }
  for (const s of segs) fixed.push({ i: [s.a, s.b], c: [1, -1], b: 0, w: .02 / D(s.a, s.b) });
  // Roads joined within a short drive of each other share one surface for as long as they overlap. So do roads of one level drawn side by side.
  const adj: [number, number][][] = V.map(() => []); for (const s of segs) { const d = D(s.a, s.b); adj[s.a].push([s.b, d]); adj[s.b].push([s.a, d]); }
  const reach = (v: number, m: number) => { const o = new Map([[v, 0]]), q = [v]; while (q.length) { const a = q.shift()!, d = o.get(a)!; for (const [b, l] of adj[a]) if (d + l < m && d + l < (o.get(b) ?? 1e9)) { o.set(b, d + l); q.push(b); } } return o; };
  // A tie gives way where the survey shows two separate levels, as with a slip road climbing beside a flyover.
  const edgeOf = new Map<string, number>(); for (const q of segs) { edgeOf.set(`${q.a},${q.b}`, q.e); edgeOf.set(`${q.b},${q.a}`, q.e); } const above = new Set<string>(); for (const c of P.over) { const u = edgeOf.get(`${c.u[0]},${c.u[1]}`), l = edgeOf.get(`${c.l[0]},${c.l[1]}`); above.add(`${u},${l}`).add(`${l},${u}`); }
  let tied = 0, joint = 0; const ties: { u: At; l: At; w: number; one?: boolean }[] = []; lines.forEach((l, e) => { for (const v of l) { let R: Map<number, number> | null = null; for (const q of near(pos[v][0], pos[v][1], 16)) { if (q.e === e || q.at[0] === v || q.at[1] === v) continue; const A = roads[e], B = roads[q.e], lap = (A.w + B.w) / 2 - q.d; if (above.has(`${e},${q.e}`)) continue;
    // Two carriageways on one unbroken stretch of surveyed tarmac are one surface, however narrow their recorded widths.
    if (A.st === 0 && B.st === 0 && A.lv === B.lv && P.unbroken) { const s = segs[q.k], t = q.at[2]; const i = l.indexOf(v), a = pos[l[Math.max(0, i - 1)]], b = pos[l[Math.min(l.length - 1, i + 1)]], fx = b[0] - a[0], fz = b[1] - a[1], F = Math.hypot(fx, fz) || 1, gx = pos[s.b][0] - pos[s.a][0], gz = pos[s.b][1] - pos[s.a][1], G = Math.hypot(gx, gz) || 1, ox = pos[s.a][0] * (1 - t) + pos[s.b][0] * t - pos[v][0], oz = pos[s.a][1] * (1 - t) + pos[s.b][1] * t - pos[v][1];
      // Only side by side: the next stretch of the same road, or a side street, may well lie higher.
      if (q.d > 1 && Math.abs(fx * gx + fz * gz) > .94 * F * G && Math.abs(ox * fx + oz * fz) < .2 * F * q.d && P.unbroken(pos[v][0], pos[v][1], pos[v][0] + ox, pos[v][1] + oz)) { ties.push({ u: [v, v, 0], l: q.at, w: 12, one: true }); joint++; continue; } }
    if (lap < .6) continue; R ??= reach(v, 70); const joined = R.has(q.at[0]) || R.has(q.at[1]), s = segs[q.k], i = l.indexOf(v), a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], cos = Math.abs((pos[b][0] - pos[a][0]) * (pos[s.b][0] - pos[s.a][0]) + (pos[b][1] - pos[a][1]) * (pos[s.b][1] - pos[s.a][1])) / D(a, b) / D(s.a, s.b);
    if (!joined && !(A.st === B.st && A.lv === B.lv && A.lay === B.lay && cos > .8)) continue; ties.push({ u: [v, v, 0], l: q.at, w: 12 * Math.min(1, lap / 2.5) }); tied++; } } });
  // Each surveyed point goes to the road it lies on.
  const pts = P.spots.map((s, k) => ({ s, k, c: near(s.x, s.z, 14).filter(q => roads[q.e].st < 2 && q.d < roads[q.e].w / 2 + .3) })).filter(p => p.c.length), test: typeof pts = [], use = pts.filter(p => !P.hold || p.k % 5 || (test.push(p), false));
  const pick = (p: typeof pts[0], first: boolean) => { const both = !p.s.up && p.c.some(q => roads[q.e].st === 1) && p.c.some(q => roads[q.e].st === 0); if (first && both) return null; let c = both ? p.c : p.c.filter(q => roads[q.e].st === (p.s.up ? 1 : 0)); if (!c.length) c = p.s.up ? p.c.filter(q => q.d < roads[q.e].w / 2 - .5) : []; if (first && c.length > 1 && Math.max(...c.map(q => val(q.at))) - Math.min(...c.map(q => val(q.at))) > 3) return null; return c.sort((a, b) => Math.abs(val(a.at) - p.s.h) - Math.abs(val(b.at) - p.s.h))[0] ?? null; };
  const J = new Float64Array(n), soft = (r: number, s: number) => 1 / (1 + (r / s) ** 2);
  const cg = (rows: Row[], its: number) => { J.fill(1e-6); const r = new Float64Array(n); for (const q of rows) { let e = q.b; for (let k = 0; k < q.i.length; k++) e -= q.c[k] * h[q.i[k]]; for (let k = 0; k < q.i.length; k++) { r[q.i[k]] += q.w * q.c[k] * e; J[q.i[k]] += q.w * q.c[k] ** 2; } } const p = new Float64Array(n), A = new Float64Array(n); let rz = 0; for (let i = 0; i < n; i++) { p[i] = r[i] / J[i]; rz += r[i] * p[i]; }
    for (let it = 0; it < its && rz > 1e-9; it++) { A.fill(0); for (const q of rows) { let e = 0; for (let k = 0; k < q.i.length; k++) e += q.c[k] * p[q.i[k]]; e *= q.w; for (let k = 0; k < q.i.length; k++) A[q.i[k]] += q.c[k] * e; } let pa = 0; for (let i = 0; i < n; i++) pa += p[i] * A[i]; const a = rz / pa; let z = 0; for (let i = 0; i < n; i++) { h[i] += a * p[i]; r[i] -= a * A[i]; z += r[i] * r[i] / J[i]; } const b = z / rz; rz = z; for (let i = 0; i < n; i++) p[i] = r[i] / J[i] + b * p[i]; } };
  const OUT = 24, floor = use.filter(p => !p.s.up && p.c.every(q => roads[q.e].st === 1)); let kept = 0, dropped = 0;
  const sOf = new Int8Array(n); lines.forEach((l, e) => l.forEach(v => { sOf[v] = Math.max(sOf[v], roads[e].st === 1 ? 1 : 0); }));
  const decks: [number, number[]][] = []; if (P.deck) { const up = new Uint8Array(n).fill(1); lines.forEach((l, e) => l.forEach(v => { if (roads[e].st !== 1) up[v] = 0; })); for (let v = 0; v < n; v++) if (up[v] && adj[v].length) { const l = P.deck(pos[v][0], pos[v][1]); if (l.length) decks.push([v, l]); } log(`points on flyovers with a level from the 3D models ${decks.length}`); }
  for (let o = 0; o < OUT; o++) {
    const rows = fixed.slice(), scale = o < 6 ? 6 : o < 12 ? 3 : 1.5; kept = dropped = 0;
    V.forEach((v, i) => { if (v.w) rows.push({ i: [i], c: [1], b: v.d, w: v.w * (sOf[i] ? .003 : .01) * soft(h[i] - v.d, scale) }); });
    for (const p of use) { const q = pick(p, o < 5); if (!q) continue; const r = p.s.h - val(q.at), w = p.s.up && roads[q.e].st === 0 ? (o < 5 ? 0 : soft(r, .8)) : o < 3 ? 1 : soft(r, scale); if (w < .2) dropped++; else kept++; rows.push(row(q.at, p.s.h, 25 * w * w)); }
    // The 3D models show the deck between surveyed points. Where several lie one above the other, the one nearest to the road so far counts. They lie about 15 cm low.
    if (o > 4) for (const [v, l] of decks) { let r = 9; for (const y of l) if (Math.abs(y + .15 - h[v]) < Math.abs(r)) r = y + .15 - h[v]; if (Math.abs(r) < 4) rows.push({ i: [v], c: [1], b: h[v] + r, w: .8 * soft(r, scale) }); }
    for (const p of floor) for (const q of p.c) if (val(q.at) < p.s.h - .2) rows.push(row(q.at, p.s.h, 3));
    V.forEach((v, i) => { if (v.top !== undefined && h[i] > v.top - .05) rows.push({ i: [i], c: [1], b: v.top - .1, w: 1.5 }); });
    for (const t of ties) { const f = o < 4 ? .05 : t.one ? 1 : soft(val(t.u) - val(t.l), o < 10 ? 1.2 : .6); rows.push(diff(t.u, t.l, 0, t.w * f * f)); }
    if (o > 1) for (const c of P.over) { const g = val(c.u) - val(c.l); if (g < P.clear + .05) rows.push(diff(c.u, c.l, P.clear + .1, 6)); }
    for (const s of segs) { const d = D(s.a, s.b), g = (h[s.b] - h[s.a]) / d; if (Math.abs(g) > P.grade * .95) rows.push({ i: [s.b, s.a], c: [1 / d, -1 / d], b: Math.sign(g) * P.grade * .93, w: 4000 }); }
    cg(rows, o < OUT - 1 ? 250 : 900);
  }
  // Last, slope and headroom are enforced outright. Points held by the survey move least.
  const firm = new Float64Array(n).fill(1); for (const p of use) { const q = pick(p, false); if (q && Math.abs(val(q.at) - p.s.h) < .5) { firm[q.at[0]] = Math.min(firm[q.at[0]], .15); firm[q.at[1]] = Math.min(firm[q.at[1]], .15); } }
  for (let k = 0; k < 3000; k++) {
    for (const s of segs) { const m = P.grade * D(s.a, s.b), d = h[s.b] - h[s.a]; if (Math.abs(d) <= m) continue; const c = (Math.abs(d) - m) * Math.sign(d), q = firm[s.a] / (firm[s.a] + firm[s.b]); h[s.a] += c * q; h[s.b] -= c * (1 - q); }
    for (const c of P.over) { const g = P.clear - .3 - val(c.u) + val(c.l); if (g <= 0) continue; const f = (a: At) => Math.min(firm[a[0]], firm[a[1]]), q = f(c.u) / (f(c.u) + f(c.l)); for (const i of [c.u[0], c.u[1]]) h[i] += g * q; for (const i of [c.l[0], c.l[1]]) h[i] -= g * (1 - q); }
  }
  V.forEach((v, i) => { v.h = h[i]; });
  const say = (name: string, L: typeof pts) => { for (const up of [false, true]) { const e = L.filter(p => p.s.up === up).map(p => { const q = pick(p, false); return q ? Math.abs(val(q.at) - p.s.h) : -1; }).filter(x => x >= 0).sort((a, b) => a - b); if (e.length) log(`${name}, ${up ? 'raised' : 'ground'}: ${e.length} points, typical error ${e[e.length >> 1].toFixed(2)} m, 9 in 10 within ${e[Math.floor(e.length * .9)].toFixed(2)} m, over 2 m ${e.filter(x => x > 2).length}`); } };
  log(`height fit: ${n} points, ${tied} ties between touching roads, ${joint} across unbroken tarmac, ${kept} surveyed heights used, ${dropped} set aside as not on the road`); say('surveyed', use); say('HELD BACK', test);
  let steep = 0; for (const s of segs) if (Math.abs(h[s.a] - h[s.b]) / D(s.a, s.b) > P.grade + .01) steep++; const tight = P.over.filter(c => val(c.u) - val(c.l) < P.clear - .3); log(`steeper than ${P.grade * 100}%: ${steep} of ${segs.length} pieces; headroom under ${(P.clear - .3).toFixed(1)} m at ${tight.length} of ${P.over.length} crossings`);
  if (process.env.DEBUG) {
    const own = (a: number, b: number) => segs.find(s => (s.a === a && s.b === b) || (s.b === a && s.a === b))!.e, R = (e: number) => `e${e} ${P.name?.(e)} lv${roads[e].lv} lay${roads[e].lay} st${roads[e].st}`, at = (a: At) => `${pos[a[0]].map(Math.round)}`;
    for (const c of tight) log(`  tight ${(val(c.u) - val(c.l)).toFixed(1)} at ${at(c.u)}: ${R(own(c.u[0], c.u[1]))} ${val(c.u).toFixed(1)} over ${R(own(c.l[0], c.l[1]))} ${val(c.l).toFixed(1)}`);
    for (const p of use) { const q = pick(p, false); if (q && Math.abs(val(q.at) - p.s.h) > 2) log(`  off ${(val(q.at) - p.s.h).toFixed(1)} ${p.s.up ? 'raised' : 'ground'} ${p.s.h} at ${Math.round(p.s.x)},${Math.round(p.s.z)}: ${p.c.map(q => R(q.e) + ' ' + val(q.at).toFixed(1)).join(' | ')}`); }
  }
}
