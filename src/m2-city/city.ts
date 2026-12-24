import * as THREE from 'three';
import { TILE } from '../config/areas';
import type { Mesh as Raw } from './tile.worker';

interface Square { group: THREE.Group; near: THREE.Mesh; far: THREE.Mesh; marks: THREE.Mesh; bld: THREE.Mesh; hs: Int16Array; cx: number; cz: number }
/** Streams map squares around a moving point and drops the ones left behind. */
export class City {
  group = new THREE.Group(); squares = new Map<string, Square>(); private wait = new Set<string>(); private missing = new Set<string>();
  private worker = new Worker(new URL('./tile.worker.ts', import.meta.url), { type: 'module' }); private mats; private sea: THREE.Mesh; private ready: Promise<void>;
  radius = 1000; private bldOn = true; set showBuildings(v: boolean) { if (v === this.bldOn) return; this.bldOn = v; for (const s of this.squares.values()) s.bld.visible = v; } get showBuildings() { return this.bldOn; } private lx = 1e9; private lz = 1e9; private queue: string[] = [];
  constructor(base: string, private tiles: Set<string>, aniso: number) {
    const L = (o: THREE.MeshLambertMaterialParameters) => new THREE.MeshLambertMaterial({ vertexColors: true, ...o });
    this.mats = { t: L({}), b: L({ map: windows(aniso) }), r: L({ side: THREE.DoubleSide }), m: new THREE.MeshBasicMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, side: THREE.DoubleSide }) };
    this.sea = new THREE.Mesh(new THREE.CircleGeometry(6000, 40).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x4d7f97 })); this.sea.position.y = 1.1; this.group.add(this.sea);
    let ok!: () => void; this.ready = new Promise(r => { ok = r; });
    this.worker.onmessage = ev => { const d = ev.data; if (d.ready) return ok(); this.wait.delete(d.key); if (d.error) { this.missing.add(d.key); return; } this.add(d); this.pump(); };
    this.worker.postMessage({ init: new URL(base, location.href).href });
  }
  private geo(r: Raw, uv = false) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(r.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(r.n, 3, true)); g.setAttribute('color', new THREE.BufferAttribute(r.c, 3, true)); if (uv) g.setAttribute('uv', new THREE.BufferAttribute(r.u, 2)); g.setIndex(new THREE.BufferAttribute(r.p.length / 3 < 65536 ? new Uint16Array(r.i) : r.i, 1)); g.computeBoundingSphere(); return g; }
  private add(d: any) {
    const [x, z] = d.key.split('_').map(Number), group = new THREE.Group(), mk = (r: Raw, m: THREE.Material, uv = false) => { const o = new THREE.Mesh(this.geo(r, uv), m); o.matrixAutoUpdate = false; group.add(o); return o; };
    const s: Square = { group, near: mk(d.t, this.mats.t), far: mk(d.t2, this.mats.t), marks: mk(d.m, this.mats.m), bld: mk(d.b, this.mats.b, true), hs: d.hs, cx: (x + .5) * TILE, cz: (z + .5) * TILE }; mk(d.r, this.mats.r);
    this.squares.set(d.key, s); this.group.add(group); this.lod(s, this.lx, this.lz);
  }
  private lod(s: Square, x: number, z: number) { const d = Math.max(Math.abs(s.cx - x), Math.abs(s.cz - z)); s.near.visible = d < 760; s.far.visible = !s.near.visible; s.marks.visible = d < 620; s.bld.visible = this.bldOn; }
  private pump() { while (this.wait.size < 3 && this.queue.length) { const k = this.queue.shift()!; if (this.squares.has(k) || this.wait.has(k)) continue; this.wait.add(k); this.worker.postMessage({ key: k }); } }
  update(x: number, z: number, force = false) {
    this.sea.position.x = x; this.sea.position.z = z; if (!force && Math.hypot(x - this.lx, z - this.lz) < 40) return; this.lx = x; this.lz = z;
    const R = this.radius, want: [number, string][] = []; for (let i = Math.floor((x - R) / TILE); i <= Math.floor((x + R) / TILE); i++) for (let j = Math.floor((z - R) / TILE); j <= Math.floor((z + R) / TILE); j++) { const k = `${i}_${j}`, d = Math.hypot((i + .5) * TILE - x, (j + .5) * TILE - z); if (d < R + 250 && this.tiles.has(k) && !this.missing.has(k)) want.push([d, k]); }
    this.queue = want.sort((a, b) => a[0] - b[0]).map(w => w[1]).filter(k => !this.squares.has(k) && !this.wait.has(k));
    for (const [k, s] of this.squares) { if (Math.hypot(s.cx - x, s.cz - z) > R + 700) { s.group.children.forEach(c => (c as THREE.Mesh).geometry.dispose()); this.group.remove(s.group); this.squares.delete(k); } else this.lod(s, x, z); }
    void this.ready.then(() => this.pump());
  }
  get busy() { return this.queue.length + this.wait.size; }
  groundAt(x: number, z: number): number | null { const s = this.squares.get(`${Math.floor(x / TILE)}_${Math.floor(z / TILE)}`); if (!s) return null; const N = Math.sqrt(s.hs.length), v = s.hs[Math.round((z - s.cz + TILE / 2) / 5) * N + Math.round((x - s.cx + TILE / 2) / 5)]; return v === -32768 ? null : v / 20; }
}
function windows(aniso: number) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#7d8d99'; g.fillRect(12, 16, 40, 30); g.fillStyle = '#93a3ae'; g.fillRect(12, 16, 40, 10); g.fillStyle = '#fff'; g.fillRect(31, 16, 2, 30);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
}
