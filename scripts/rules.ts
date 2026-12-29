/** Shapes and line styles that the Transport Department stores inside the Traffic Aids Drawings database (metres, tip or centre at 0,0). */
import fs from 'node:fs'; import { ShapeUtils, Vector2 } from 'three';
const PT = .352778; // one map point at 1:1000, in metres
export interface Sym { size: number; p: number[]; i: number[] }
export interface Line { w: number; dash?: [number, number]; off: number }
const corners = (s: string) => [...s.matchAll(/<X>([^<]*)<\/X><Y>([^<]*)<\/Y>/g)].map(q => new Vector2(Number(q[1]) * PT, Number(q[2]) * PT));
/** The corners of a ring. A curve lists its start, its end and then two control points, which are not on the line. */
const outline = (s: string) => { const g = [...s.matchAll(/<Segment xsi:type='typens:(\w+)'>([\s\S]*?)<\/Segment>/g)]; if (!g.length) return corners(s); const o: Vector2[] = [];
  for (const [, kind, body] of g) { const c = corners(body); if (!o.length) o.push(c[0]); if (kind === 'BezierCurve' && c.length === 4) { const [a, d, b, e] = c, n = Math.max(2, Math.min(10, Math.ceil(Math.sqrt(a.distanceTo(b) + b.distanceTo(e) + e.distanceTo(d)) * 6))); for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t; o.push(new Vector2(u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * e.x + t * t * t * d.x, u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * e.y + t * t * t * d.y)); } } else o.push(c[1]); } return o; };
/** Words on the road. The drawings give them hairline strokes of about 5 cm, some with gaps; on the street the paint is 12 to 15 cm wide on the large ones (judged by eye). The number is the stroke for each metre of the symbol's short side: more for simple words, less for crowded ones. */
const WORDS: [RegExp, number][] = [[/^(1033|1034|1047|1138|1139|1140|1144|1149)/, .055], [/^(1046|1153|1175|1176)/, .034], [/^(1032|1050|1069|1137|1141|1142|1154|1155|1156|1157|1158|1159|1160|1173|1174|1177)/, .042]];
export function readRules(zipDir: string) {
  const f = fs.readdirSync(zipDir).filter(f => f.endsWith('.gdbtable')).map(f => `${zipDir}/${f}`).find(f => fs.statSync(f).size > 1e6 && fs.readFileSync(f).includes('RepresentationRuleInfo')); if (!f) throw new Error('no drawing rules found');
  const t = fs.readFileSync(f).toString('utf8'), syms: Record<string, Sym> = {}, ids: Record<number, string> = {}, lines: Record<string, Line[]> = {}, off: string[] = [], seen = new Set<string>();
  for (const m of t.matchAll(/<RepresentationRuleInfo\b[\s\S]*?<\/RepresentationRuleInfo>/g)) {
    const x = m[0], name = /<RuleName>([^<]*)/.exec(x)![1], id = Number(/<RuleID>(\d+)/.exec(x)![1]); if (seen.has(name)) continue; seen.add(name); const val = (s: string, n: string) => new RegExp(`<Name>${n}</Name><Value[^>]*>([^<]*)`).exec(s)?.[1];
    if (/^RM1/.test(name)) { lines[name] = x.split('<BasicSymbol ').slice(1).filter(b => b.includes('BasicLineSymbol')).map(b => { const d = val(b, 'Pattern')?.split(' ').map(v => Number(v) * PT); return { w: Number(val(b, 'Width') ?? .283) * PT, dash: d?.length === 2 ? [d[0], d[1]] : undefined, /* the drawings count to the left of a line, we to the right */ off: -Number(val(b, 'Offset') ?? 0) * PT || 0 }; }); continue; }
    if (!/^(1\d{3}|AUTOLA)/.test(name)) continue; ids[id] = name; const S: Sym = { size: Number(val(x, 'Size') ?? 1), p: [], i: [] };
    const tri = (rings: Vector2[][]) => { const o = S.p.length / 2; for (const r of rings) for (const p of r) S.p.push(p.x, p.y); let A = 0; const P = rings.flat(), T = ShapeUtils.triangulateShape(rings[0], rings.slice(1)); for (const [a, b, c] of T) { S.i.push(o + a, o + b, o + c); A += Math.abs(ShapeUtils.area([P[a], P[b], P[c]])); } const want = rings.reduce((q, r, k) => q + (k ? -1 : 1) * Math.abs(ShapeUtils.area(r)), 0); if (Math.abs(A - want) > .02 * want + .002) off.push(`${name} ${rings.length} rings, ${rings[0].length} corners, filled ${A.toFixed(3)} of ${want.toFixed(3)} m2 ${process.env.RINGS ? JSON.stringify(rings.map(r => r.map(p => [+p.x.toFixed(3), +p.y.toFixed(3)]))) : ''}`); };
    const stroke = (l: Vector2[], w: number) => { for (let k = 1; k < l.length; k++) { const a = l[k - 1], b = l[k], d = b.clone().sub(a), L = d.length(); if (L < .01) continue; d.multiplyScalar(w / 2 / L); const o = S.p.length / 2; S.p.push(a.x - d.y - d.x, a.y + d.x - d.y, a.x + d.y - d.x, a.y - d.x - d.y, b.x + d.y + d.x, b.y - d.x + d.y, b.x - d.y + d.x, b.y + d.x + d.y); S.i.push(o, o + 1, o + 2, o, o + 2, o + 3); } };
    const done = new Set<string>(), edge: Vector2[][] = [], word = WORDS.find(([q]) => q.test(name))?.[1];
    for (const c of x.split('<MarkerComponent ').slice(1)) {
      const g = /<Geometry xsi:type='typens:(\w+)'>([\s\S]*?)<\/Geometry>/.exec(c); if (!g) continue; const rings = [...g[2].matchAll(/<(?:Ring|Path) xsi[\s\S]*?<\/(?:Ring|Path)>/g)].map(r => outline(r[0])).filter(r => r.length > 1); if (!rings.length) continue;
      const k = rings[0].slice(0, 3).map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ') + rings.length, solid = g[1] === 'PolygonN' && c.includes('SolidColorPattern'); if (done.has(k)) continue; if (solid) done.add(k);
      if (!solid) { const w = Number(val(c, 'Width') ?? .283) * PT; if (w > .001) for (const r of rings) stroke(r, w); continue; }
      const R = rings.map(r => { const q = r.filter((p, i) => !i || p.distanceTo(r[i - 1]) > .012); if (q[0].distanceTo(q[q.length - 1]) < .012) q.pop(); return q; }).filter(r => r.length > 2 && Math.abs(ShapeUtils.area(r)) > .0004); const inside = (p: Vector2, r: Vector2[]) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i].y > p.y !== r[j].y > p.y && p.x < (r[j].x - r[i].x) * (p.y - r[i].y) / (r[j].y - r[i].y) + r[i].x) c = !c; return c; };
      if (/^(10(1[7-9]|2\d|30)|11(1[6-9]|2[2-6]|4[78]|6[7-9]))$/.test(name)) { R.forEach((r, i) => { if (!R.some((q, j) => j !== i && inside(r[0], q))) tri([r]); }); continue; } // arrows are solid; the inner ring is only their outline
      if (word) edge.push(...R);
      // Some lettering is drawn as strokes laid over one another. Those overlap, so a hole must lie wholly inside its letter and run the other way round.
      const turn = R.map(r => Math.sign(ShapeUtils.area(r))), hole = (j: number, i: number) => j !== i && turn[j] !== turn[i] && Math.abs(ShapeUtils.area(R[j])) < Math.abs(ShapeUtils.area(R[i])) && R[j].every(p => inside(p, R[i])), own = R.map((_, j) => { let o = -1; R.forEach((_, i) => { if (hole(j, i) && (o < 0 || Math.abs(ShapeUtils.area(R[i])) < Math.abs(ShapeUtils.area(R[o])))) o = i; }); return o; });
      R.forEach((r, i) => { if (own[i] < 0) tri([r, ...R.filter((_, j) => own[j] === i)]); });
    }
    if (word && edge.length) {
      const X = edge.flat().map(p => p.x), Y = edge.flat().map(p => p.y), side = Math.min(Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)); let A = 0, P = 0; for (let t = 0; t < S.i.length; t += 3) { const [a, b, c] = [0, 1, 2].map(k => new Vector2(S.p[S.i[t + k] * 2], S.p[S.i[t + k] * 2 + 1])); A += Math.abs(ShapeUtils.area([a, b, c])); } for (const r of edge) r.forEach((p, i) => { P += p.distanceTo(r[(i + 1) % r.length]); });
      const grow = Math.min(.13, word * side) - 2 * A / P; if (grow > .008) for (const r of edge) { const l: Vector2[] = []; for (const p of r) if (!l.length || p.distanceTo(l[l.length - 1]) > .03) l.push(p); stroke([...l, l[0]], grow); }
    }
    if (S.i.length) syms[name] = { size: S.size, p: S.p.map(v => (word ? Math.round(v * 200) / 200 : Math.round(v * 1000) / 1000)), i: S.i };
  }
  return { syms, ids, lines, off };
}
