import type { RoadMap } from '../m1-data/graph';
import landUrl from './land.webp';
import { getLang } from '../m8-app/i18n';
const SEA = '#14212d', EDGE = '#161d23', B = 500; type Cls = 0 | 1 | 2; // small, main, tunnel
/** Draws the road network on a flat canvas. Paths are built once per block, so panning and the minimap stay cheap. */
export class FlatMap {
  private blocks = new Map<string, Path2D[]>(); private cls: Cls[]; private labels: { x: number; z: number; a: number; en: string; zh: string; len: number }[] = []; private mark: { driven: Path2D; known: Path2D } | null = null; box = [1e9, 1e9, -1e9, -1e9];
  constructor(private map: RoadMap) {
    const total = new Map<string, number>(); for (const e of map.edges) { const n = map.name(e.i).en; if (n) total.set(n, (total.get(n) ?? 0) + e.len); }
    this.cls = map.edges.map(e => (e.st === 2 ? 2 : e.rt || /^(motorway|trunk|primary|secondary)$/.test(e.cl ?? '') ? 1 : 0));
    const best = new Map<string, number>(); for (const e of map.edges) { const p = map.pose(e.i * 2, e.len / 2), k = `${Math.floor(p.x / B)}_${Math.floor(p.z / B)}`; let b = this.blocks.get(k); if (!b) this.blocks.set(k, b = [new Path2D(), new Path2D(), new Path2D()]); this.trace(b[this.cls[e.i]], e.i); for (let i = 0; i < e.pts.length; i += 3) { this.box[0] = Math.min(this.box[0], e.pts[i]); this.box[1] = Math.min(this.box[1], e.pts[i + 2]); this.box[2] = Math.max(this.box[2], e.pts[i]); this.box[3] = Math.max(this.box[3], e.pts[i + 2]); } const n = map.name(e.i); if (n.en && e.len > 30) { const k2 = `${n.en}|${Math.floor(p.x / 700)}|${Math.floor(p.z / 700)}`; if ((best.get(k2) ?? 0) < e.len) { best.set(k2, e.len); let a = Math.atan2(p.fz, p.fx); if (Math.abs(a) > Math.PI / 2) a += Math.PI; const i = this.labels.findIndex(l => (l as any).k === k2), o: any = { k: k2, x: p.x, z: p.z, a, en: n.en, zh: n.zh, len: total.get(n.en)! }; if (i >= 0) this.labels[i] = o; else this.labels.push(o); } } }
    this.labels.sort((a, b) => b.len - a.len);
  }
  private trace(p: Path2D, e: number) { const q = this.map.edges[e].pts; p.moveTo(q[0], q[2]); for (let i = 3; i < q.length; i += 3) p.lineTo(q[i], q[i + 2]); }
  progress(driven: (e: number) => boolean, known: (road: string) => boolean) { const d = new Path2D(), k = new Path2D(); for (const e of this.map.edges) { const n = this.map.name(e.i).en; if (n && known(n)) this.trace(k, e.i); else if (driven(e.i)) this.trace(d, e.i); } this.mark = { driven: d, known: k }; }
  path(dirs: number[]) { const p = new Path2D(); for (const d of dirs) this.trace(p, d >> 1); return p; }
  /** Land, sea and green, about 10 m to a pixel. The corner matches make-land.mjs. */
  private land = Object.assign(new Image(), { src: landUrl }); set onLand(f: () => void) { if (this.land.complete) return; this.land.addEventListener('load', f, { once: true }); }
  draw(c: CanvasRenderingContext2D, o: { w: number; h: number; dpr: number; x: number; z: number; scale: number; route?: Path2D | null; pick?: Path2D | null; labels?: boolean; marks?: boolean; sea?: string | null }) {
    const { w, h, dpr, x, z, scale: k } = o; c.setTransform(dpr, 0, 0, dpr, 0, 0); if (o.sea === null) c.clearRect(0, 0, w, h); else { c.fillStyle = o.sea ?? SEA; c.fillRect(0, 0, w, h); } c.translate(w / 2, h / 2); c.scale(k, k); c.translate(-x, -z); c.lineCap = c.lineJoin = 'round'; c.imageSmoothingQuality = 'high'; if (this.land.complete && this.land.naturalWidth) c.drawImage(this.land, -12500, -20000, 29000, 29000);
    const R = Math.hypot(w, h) / 2 / k + 400, see: Path2D[][] = []; for (const [key, b] of this.blocks) { const i = key.indexOf('_'), bx = (+key.slice(0, i) + .5) * B, bz = (+key.slice(i + 1) + .5) * B; if (Math.abs(bx - x) < R && Math.abs(bz - z) < R) see.push(b); }
    const px = 1 / k, st = (i: Cls, s: string, l: number) => { c.strokeStyle = s; c.lineWidth = l; for (const b of see) c.stroke(b[i]); }, close = k > .2, W0 = close ? Math.max(6, 1.6 * px) : .8 * px, W1 = close ? Math.max(9, 3.2 * px) : 1.8 * px;
    c.setLineDash([6 * px, 5 * px]); st(2, close ? '#7f8c97' : '#66727c', close ? Math.max(6, 2 * px) : 1.2 * px); c.setLineDash([]); if (close) { st(0, EDGE, W0 + 2.4 * px); st(1, EDGE, W1 + 2.4 * px); } st(0, close ? '#73808b' : '#55616b', W0); st(1, close ? '#ccd4da' : '#aab5bf', W1);
    if (this.mark && o.marks) { c.lineWidth = Math.max(5, 2.6 * px); c.strokeStyle = '#ffc933'; c.stroke(this.mark.driven); c.strokeStyle = '#45c48b'; c.stroke(this.mark.known); } if (o.route) { c.strokeStyle = EDGE; c.lineWidth = Math.max(15, 8.5 * px); c.stroke(o.route); c.strokeStyle = '#4d9bff'; c.lineWidth = Math.max(11, 5.5 * px); c.stroke(o.route); } if (o.pick) { c.strokeStyle = EDGE; c.lineWidth = Math.max(15, 9 * px); c.stroke(o.pick); c.strokeStyle = '#ff9f43'; c.lineWidth = Math.max(11, 6 * px); c.stroke(o.pick); }
    if (o.labels && k > .06) { c.setTransform(dpr, 0, 0, dpr, 0, 0); const zh = getLang() === 'zh', used: number[][] = []; c.font = `600 ${k > .5 ? 13 : 12}px "PingFang HK","Noto Sans HK",system-ui,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 4; c.strokeStyle = 'rgba(14,20,26,.92)'; c.fillStyle = '#fff'; let n = 0; for (const l of this.labels) { if (l.len < (k > .5 ? 60 : k > .2 ? 350 : 1400)) break; const X = (l.x - x) * k + w / 2, Y = (l.z - z) * k + h / 2; if (X < 0 || Y < 0 || X > w || Y > h) continue; const s = zh ? l.zh : l.en, L = zh ? s.length * 13 : s.length * 6.8, ex = Math.abs(Math.cos(l.a)) * L / 2 + 10, ey = Math.abs(Math.sin(l.a)) * L / 2 + 10; if (used.some(u => Math.abs(u[0] - X) < u[2] + ex && Math.abs(u[1] - Y) < u[3] + ey)) continue; used.push([X, Y, ex, ey]); c.save(); c.translate(X, Y); c.rotate(l.a); c.strokeText(s, 0, 0); c.fillText(s, 0, 0); c.restore(); if (++n > 70) break; } }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
}
/** The round map of the driving view. A north-up picture somewhat larger than the circle is kept, and only turned and moved each time; it is drawn again after 90 m. */
export class Radar {
  private pic = document.createElement('canvas'); private x = 1e9; private z = 1e9; private key: unknown[] = [];
  constructor(private flat: FlatMap) { flat.onLand = () => { this.x = 1e9; }; }
  /** `v` is the share of full speed, shown as an arc around the rim. */
  draw(cv: HTMLCanvasElement, p: { x: number; z: number; h: number; v: number; route: Path2D | null; end: { x: number; z: number } | null }) {
    const D = cv.clientWidth; if (!D) return; const dpr = Math.min(2, devicePixelRatio), W = Math.round(D * dpr), c = cv.getContext('2d')!; if (cv.width !== W) cv.width = cv.height = W;
    const k = D / 360, r = D / 2 - 7, ahead = r * .42, fx = Math.sin(p.h), fz = -Math.cos(p.h), S = Math.ceil(2 * (r + ahead + 90 * k)); if (Math.hypot(p.x - this.x, p.z - this.z) > 90 || this.key[0] !== p.route || this.key[1] !== W) { this.x = p.x; this.z = p.z; this.key = [p.route, W]; if (this.pic.width !== S * dpr) this.pic.width = this.pic.height = S * dpr; this.flat.draw(this.pic.getContext('2d')!, { w: S, h: S, dpr, x: p.x, z: p.z, scale: k, route: p.route }); }
    const C = D / 2, cy = C + ahead; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, D, D); c.save(); c.beginPath(); c.arc(C, C, r, 0, 7); c.fillStyle = SEA; c.fill(); c.clip(); c.translate(C, cy); c.rotate(-p.h); c.drawImage(this.pic, (this.x - p.x) * k - S / 2, (this.z - p.z) * k - S / 2, S, S); c.restore();
    // Anything outside the circle is shown on its rim, in the right direction.
    const spot = (dx: number, dz: number, far: number): [number, number] => { let X = dx * -fz + dz * fx, Y = -(dx * fx + dz * fz) + ahead; const l = Math.hypot(X, Y); if (l > far) { X *= far / l; Y *= far / l; } return [C + X, C + Y]; };
    if (p.end) { const [X, Y] = spot((p.end.x - p.x) * k, (p.end.z - p.z) * k, r - 7); c.beginPath(); c.arc(X, Y, 6, 0, 7); c.fillStyle = '#4d9bff'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#fff'; c.stroke(); }
    c.lineWidth = 5; c.strokeStyle = 'rgba(12,17,22,.82)'; c.beginPath(); c.arc(C, C, r + 2.5, 0, 7); c.stroke(); const a0 = Math.PI * .75, a1 = Math.PI * 1.5; if (p.v > .004) { c.lineWidth = 3.4; c.lineCap = 'round'; c.strokeStyle = '#ffc933'; c.beginPath(); c.arc(C, C, r + 2.5, a0, a0 + a1 * Math.min(1, p.v)); c.stroke(); }
    const [nx, ny] = [C - fx * (r - 1), C + fz * (r - 1)]; c.beginPath(); c.arc(nx, ny, 9, 0, 7); c.fillStyle = '#10161b'; c.fill(); c.fillStyle = '#fff'; c.font = '700 11px "Helvetica Neue",Arial,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('N', nx, ny + .5); arrow(c, C, cy, 0, Math.max(8, D * .05));
  }
}
export function arrow(c: CanvasRenderingContext2D, x: number, y: number, a: number, r = 9, fill = '#fff') { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, -r); c.lineTo(r * .75, r * .8); c.lineTo(0, r * .4); c.lineTo(-r * .75, r * .8); c.closePath(); c.lineJoin = 'round'; c.lineWidth = 4; c.strokeStyle = '#10161b'; c.stroke(); c.fillStyle = fill; c.fill(); c.restore(); }
/** Bilingual road search. Exact and leading matches come first. */
export class RoadSearch {
  private l: { en: string; zh: string; e: number; low: string; place: number }[] = [];
  constructor(map: RoadMap) { const m = new Map<string, { len: number; o: RoadSearch['l'][0] }>(); for (const e of map.edges) { const n = map.name(e.i); if (!n.en || !(map.open(e.i * 2) || map.open(e.i * 2 + 1))) continue; const c = m.get(n.en); if (!c) m.set(n.en, { len: e.len, o: { ...n, e: e.i, low: n.en.toLowerCase(), place: e.di } }); else if (e.len > c.len && e.st !== 2) { c.len = e.len; c.o.e = e.i; c.o.place = e.di; } } this.l = [...m.values()].map(v => v.o); }
  find(q: string, max = 12) { const s = q.trim().toLowerCase().replace(/[’`]/g, "'"); if (!s) return []; const sc = (o: (typeof this.l)[0]) => (o.low === s || o.zh === s ? 0 : o.low.startsWith(s) || o.zh.startsWith(s) ? 1 : o.low.includes(' ' + s) ? 2 : o.low.includes(s) || o.zh.includes(s) || o.low.replace(/'/g, '').includes(s) ? 3 : 9); return this.l.map(o => ({ o, k: sc(o) })).filter(x => x.k < 9).sort((a, b) => a.k - b.k || a.o.en.length - b.o.en.length).slice(0, max).map(x => x.o); }
}
