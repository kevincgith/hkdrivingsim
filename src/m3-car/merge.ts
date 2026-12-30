/** Room a lane needs, in metres, and how long the road must stay too narrow, or wide again, before traffic takes notice. */
const LANE = 2.6, SHORT = 18, REST = 90, TAPER = 30;
export interface Merge { step: number; /** By section, then lane: metres right of the road's line. */ at: number[][] }
/** Where a road has less room than its lanes need, neighbouring lanes run together, easing over 30 metres before it and out again after it. Null where the lanes fit all along. */
export function merge(span: (s: number) => [number, number], len: number, n: number): Merge | null {
  const k = Math.max(2, Math.round(len / 6)), step = len / k, w = Array.from({ length: k + 1 }, (_, i) => span(i * step)), c = w.map(([a, b]) => Math.max(1, Math.min(n, Math.floor((b - a) / LANE + .02)))); if (n < 2 || c.every(v => v === n)) return null;
  const runs = (low: boolean, max: number, f: (i: number, j: number) => void) => { for (let i = 0; i <= k; i++) { if (c[i] < n !== low) continue; let j = i; while (j < k && c[j + 1] < n === low) j++; if ((j - i + 1) * step < max && (low || (i > 0 && j < k))) f(i, j); i = j; } };
  runs(true, SHORT, (i, j) => c.fill(n, i, j + 1)); runs(false, REST, (i, j) => c.fill(Math.max(c[i - 1], c[j + 1]), i, j + 1)); if (c.every(v => v === n)) return null;
  // Within a narrow stretch the count changes only for good, not section by section.
  for (let i = 1; i < k; i++) if (c[i] > c[i - 1] && c[i] < n) { let j = i; while (j < k && c[j + 1] >= c[i]) j++; if ((j - i + 1) * step < REST) c[i] = c[i - 1]; }
  const full = (i: number) => Array.from({ length: n }, (_, l) => w[i][0] + (l + .5) * (w[i][1] - w[i][0]) / n), few = (i: number, m: number) => Array.from({ length: m }, (_, l) => w[i][0] + (l + .5) * (w[i][1] - w[i][0]) / m), close = (o: number[], v: number) => o.reduce((b, q, j) => Math.abs(q - v) < Math.abs(o[b] - v) - .01 ? j : b, 0);
  // Each lane joins the one nearest to it where the narrow stretch begins or ends, whichever is wider.
  const at = w.map((_, i) => full(i)); for (let i = 0; i <= k; i++) { if (c[i] === n) continue; let j = i; while (j < k && c[j + 1] < n) j++; const m = Math.min(...c.slice(i, j + 1)), g = w[i][1] - w[i][0] > w[j][1] - w[j][0] || j === k ? i : j, to = full(g).map(v => close(few(g, m), v)); for (let q = i; q <= j; q++) at[q] = to.map(t => few(q, m)[t]);
    for (const [e, d] of [[i, -1], [j, 1]]) { const host = few(e, m).map(v => close(full(e), v)); for (let q = e + d; q >= 0 && q <= k && c[q] === n && Math.abs(q - e) * step < TAPER; q += d) { const t = Math.abs(q - e) * step / TAPER, u = t * t * (3 - 2 * t), f = full(q); at[q] = at[q].map((v, l) => { const x = f[host[to[l]]]; return x + (v - x) * u; }); } } i = j; }
  return { step, at };
}
export function laneAt(m: Merge, lane: number, s: number) { const f = Math.max(0, Math.min(m.at.length - 1.001, s / m.step)), i = Math.floor(f), a = m.at[i][lane]; return a + (m.at[i + 1][lane] - a) * (f - i); }
