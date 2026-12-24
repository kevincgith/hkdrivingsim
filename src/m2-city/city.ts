import * as THREE from 'three';
import { TILE } from '../config/areas';
import { asphalt, glass, homes, offices, paving, shops, soil } from './textures';
import type { Mesh as Raw } from './tile.worker';

interface Square { group: THREE.Group; near: THREE.Mesh; far: THREE.Mesh; marks: THREE.Mesh; bld: THREE.Group; trees: THREE.Group; walk: THREE.Mesh; hs: Int16Array; cx: number; cz: number }
/** Streams map squares around a moving point and drops the ones left behind. */
export class City {
  group = new THREE.Group(); squares = new Map<string, Square>(); private wait = new Set<string>(); private missing = new Set<string>();
  private worker = new Worker(new URL('./tile.worker.ts', import.meta.url), { type: 'module' }); private mats; private sea: THREE.Mesh; private ready: Promise<void>;
  radius = 1000; private bldOn = true; set showBuildings(v: boolean) { if (v === this.bldOn) return; this.bldOn = v; for (const s of this.squares.values()) s.bld.visible = v; } get showBuildings() { return this.bldOn; } private lx = 1e9; private lz = 1e9; private queue: string[] = [];
  constructor(base: string, private tiles: Set<string>, aniso: number) {
    const L = (o: THREE.MeshLambertMaterialParameters) => new THREE.MeshLambertMaterial({ vertexColors: true, ...o });
    this.mats = { t: L({ map: soil(aniso) }), b: [homes, glass, offices, shops].map(f => L({ map: f(aniso) })), r: L({ side: THREE.DoubleSide, map: asphalt(aniso) }), w: L({ side: THREE.DoubleSide, map: paving(aniso) }), m: L({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, side: THREE.DoubleSide }) };
    this.sea = new THREE.Mesh(new THREE.CircleGeometry(6000, 40).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x4d7f97 })); this.sea.position.y = 1.1; this.group.add(this.sea);
    let ok!: () => void; this.ready = new Promise(r => { ok = r; });
    this.worker.onmessage = ev => { const d = ev.data; if (d.ready) return ok(); this.wait.delete(d.key); if (d.error) { this.missing.add(d.key); console.error(`Map square ${d.key} failed: ${d.error}`); this.pump(); return; } this.add(d); this.pump(); };
    this.worker.postMessage({ init: new URL(base, location.href).href });
  }
  private geo(r: Raw, uv = false) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(r.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(r.n, 3, true)); g.setAttribute('color', new THREE.BufferAttribute(r.c, 3, true)); if (uv) g.setAttribute('uv', new THREE.BufferAttribute(r.u, 2)); g.setIndex(new THREE.BufferAttribute(r.p.length / 3 < 65536 ? new Uint16Array(r.i) : r.i, 1)); g.computeBoundingSphere(); return g; }
  private leaf = new THREE.IcosahedronGeometry(2.5, 1).translate(0, 4.4, 0); private trunk = new THREE.CylinderGeometry(.16, .24, 3, 5).translate(0, 1.4, 0);
  private wood = [new THREE.MeshLambertMaterial({ color: 0x55773f, flatShading: true }), new THREE.MeshLambertMaterial({ color: 0x6b5a48 })];
  /** Goes up by one whenever a square arrives, so the shadows can be redrawn. */
  version = 0;
  private add(d: any) {
    const [x, z] = d.key.split('_').map(Number), group = new THREE.Group(), mk = (r: Raw, m: THREE.Material, cast = false, into: THREE.Group = group) => { const o = new THREE.Mesh(this.geo(r, true), m); o.matrixAutoUpdate = false; o.receiveShadow = true; o.castShadow = cast; into.add(o); return o; };
    const bld = new THREE.Group(), trees = new THREE.Group(), n = d.tr.length / 4; for (let i = 0; i < 4; i++) if (d['b' + i].i.length) mk(d['b' + i], this.mats.b[i], true, bld);
    if (n) for (const [k, g] of [this.leaf, this.trunk].entries()) { const o = new THREE.InstancedMesh(g, this.wood[k], n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0); for (let i = 0; i < n; i++) { const S = d.tr[i * 4 + 3]; o.setMatrixAt(i, M.compose(new THREE.Vector3(d.tr[i * 4], d.tr[i * 4 + 1], d.tr[i * 4 + 2]), q.setFromAxisAngle(Y, i * 2.4), new THREE.Vector3(S, S * (.85 + (i % 5) * .08), S))); if (!k) o.setColorAt(i, new THREE.Color().setHSL(.27 + (i % 7) * .008, .1 + (i % 3) * .05, .72 + (i % 5) * .06)); } o.computeBoundingSphere(); o.castShadow = !k; trees.add(o); }
    group.add(bld, trees);
    const s: Square = { group, near: mk(d.t, this.mats.t), far: mk(d.t2, this.mats.t), marks: mk(d.m, this.mats.m), walk: mk(d.w, this.mats.w), bld, trees, hs: d.hs, cx: (x + .5) * TILE, cz: (z + .5) * TILE }; mk(d.r, this.mats.r, true);
    this.squares.set(d.key, s); this.group.add(group); this.lod(s, this.lx, this.lz); this.version++;
  }
  private lod(s: Square, x: number, z: number) { const d = Math.max(Math.abs(s.cx - x), Math.abs(s.cz - z)); s.near.visible = d < 760; s.far.visible = !s.near.visible; s.marks.visible = s.walk.visible = s.trees.visible = d < 620; s.bld.visible = this.bldOn; }
  private pump() { while (this.wait.size < 3 && this.queue.length) { const k = this.queue.shift()!; if (this.squares.has(k) || this.wait.has(k)) continue; this.wait.add(k); this.worker.postMessage({ key: k }); } }
  update(x: number, z: number, force = false) {
    this.sea.position.x = x; this.sea.position.z = z; if (!force && Math.hypot(x - this.lx, z - this.lz) < 40) return; this.lx = x; this.lz = z;
    const R = this.radius, want: [number, string][] = []; for (let i = Math.floor((x - R) / TILE); i <= Math.floor((x + R) / TILE); i++) for (let j = Math.floor((z - R) / TILE); j <= Math.floor((z + R) / TILE); j++) { const k = `${i}_${j}`, d = Math.hypot((i + .5) * TILE - x, (j + .5) * TILE - z); if (d < R + 250 && this.tiles.has(k) && !this.missing.has(k)) want.push([d, k]); }
    this.queue = want.sort((a, b) => a[0] - b[0]).map(w => w[1]).filter(k => !this.squares.has(k) && !this.wait.has(k));
    for (const [k, s] of this.squares) { if (Math.hypot(s.cx - x, s.cz - z) > R + 700) { s.group.traverse(c => { if (c instanceof THREE.InstancedMesh) c.dispose(); else if (c instanceof THREE.Mesh) c.geometry.dispose(); }); this.group.remove(s.group); this.squares.delete(k); } else this.lod(s, x, z); }
    void this.ready.then(() => this.pump());
  }
  get busy() { return this.queue.length + this.wait.size; }
  groundAt(x: number, z: number): number | null { const s = this.squares.get(`${Math.floor(x / TILE)}_${Math.floor(z / TILE)}`); if (!s) return null; const N = Math.sqrt(s.hs.length), v = s.hs[Math.round((z - s.cz + TILE / 2) / 5) * N + Math.round((x - s.cx + TILE / 2) / 5)]; return v === -32768 ? null : v / 20; }
}
