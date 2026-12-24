import * as THREE from 'three';
import { TILE } from '../config/areas';
import { asphalt, foliage, glass, homes, lamps, leaves, offices, paving, railing, shops, soil } from './textures';
import type { RoadMap } from '../m1-data/graph';
import { Real } from './real';
import type { Mesh as Raw } from './tile.worker';

interface Square { group: THREE.Group; near: THREE.Mesh; far: THREE.Mesh; marks: THREE.Mesh; bld: THREE.Group; plain: THREE.Group; trees: THREE.Group; walk: THREE.Mesh; kit: THREE.Group; sig: Float32Array; bays: Float32Array; foot: Float32Array[]; hs: Int16Array; cx: number; cz: number }
/** Streams map squares around a moving point and drops the ones left behind. */
export class City {
  group = new THREE.Group(); squares = new Map<string, Square>(); private wait = new Set<string>(); private missing = new Set<string>();
  private worker = new Worker(new URL('./tile.worker.ts', import.meta.url), { type: 'module' }); private mats; private sea: THREE.Mesh; real: Real; private ready: Promise<void>;
  radius = 1000; private bldOn = true; set showBuildings(v: boolean) { if (v === this.bldOn) return; this.bldOn = v; this.real.group.visible = v; for (const [k, s] of this.squares) { s.bld.visible = v; s.plain.visible = v && !this.real.loaded.has(k); } } get showBuildings() { return this.bldOn; } private lx = 1e9; private lz = 1e9; private queue: string[] = [];
  constructor(base: string, private tiles: Set<string>, aniso: number, bc = false) {
    const L = (o: THREE.MeshLambertMaterialParameters) => new THREE.MeshLambertMaterial({ vertexColors: true, ...o });
    this.mats = { t: L({ map: soil(aniso) }), b: [homes, glass, offices, shops].map(f => L({ map: f(aniso) })), r: L({ side: THREE.DoubleSide, map: asphalt(aniso) }), w: L({ side: THREE.DoubleSide, map: paving(aniso) }), f: L({ map: railing(aniso), alphaTest: .4, side: THREE.DoubleSide }), g: L({ side: THREE.DoubleSide }), q: L({ map: this.signs(base, aniso), alphaTest: .5, emissive: 0x3a3a3a }), l: [lamps(true), lamps(false)].map(map => new THREE.MeshBasicMaterial({ map })), m: L({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, side: THREE.DoubleSide }) };
    this.sea = new THREE.Mesh(new THREE.CircleGeometry(6000, 40).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x4d7f97 })); this.sea.position.y = 1.1; this.group.add(this.sea);
    this.real = new Real(new URL(base, location.href).href, aniso, bc, k => { const s = this.squares.get(k); if (s) s.plain.visible = this.bldOn && !this.real.loaded.has(k); this.version++; }, () => !this.queue.length && !this.wait.size); this.group.add(this.real.group);
    // Large soft patches over the fine grain, so that long roads do not look freshly laid.
    this.mats.r.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      float worn = texture2D( map, vMapUv * .037 ).g * .6 + texture2D( map, vMapUv * .011 + .31 ).g * .4; diffuseColor.rgb *= clamp( 1. + ( worn - .74 ) * 2.2, .8, 1.16 );`); };
    let ok!: () => void; this.ready = new Promise(r => { ok = r; });
    this.worker.onmessage = ev => { const d = ev.data; if (d.ready) return ok(); this.wait.delete(d.key); if (d.error) { this.missing.add(d.key); console.error(`Map square ${d.key} failed: ${d.error}`); this.pump(); return; } this.add(d); this.pump(); if (!this.queue.length && !this.wait.size) this.real.update(this.lx, this.lz); };
    this.worker.postMessage({ init: new URL(base, location.href).href });
  }
  private signs(base: string, aniso: number) { const t = new THREE.TextureLoader().load(`${base}s/signs.webp`, undefined, undefined, () => {}); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; }
  /** Traffic lights change every 18 seconds, one direction at a time. */
  private phase = 0; tick(t: number) { const p = Math.floor(t / 18) % 2; if (p === this.phase) return; this.phase = p; for (const s of this.squares.values()) this.lights(s); }
  private heads = new Map<number, number>();
  /** Whether the signal at the end of this road is red now. Roads without a signal are never red. */
  red(map: RoadMap, d: number) { const p = map.pose(d, map.edges[d >> 1].len), k = this.signal(map.endOf(d), p.x, p.z); return k && (Math.abs(p.fx) > Math.abs(p.fz) ? 0 : 1) !== this.phase; }
  private signal(node: number, x: number, z: number) { const m = this.heads.get(node); if (m !== undefined && m >> 1 === this.version) return !!(m & 1); let on = false; for (const s of this.squares.values()) { if (Math.abs(s.cx - x) > TILE || Math.abs(s.cz - z) > TILE) continue; for (let i = 0; i < s.sig.length && !on; i += 2) on = Math.hypot(s.sig[i] - x, s.sig[i + 1] - z) < 20; } this.heads.set(node, this.version * 2 + (on ? 1 : 0)); return on; }
  private lights(s: Square) { s.kit.children.forEach(c => { const k = c.userData.light; if (k !== undefined) (c as THREE.Mesh).material = this.mats.l[(k + this.phase) % 2]; }); }
  private geo(r: Raw, uv = false) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(r.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(r.n, 3, true)); g.setAttribute('color', new THREE.BufferAttribute(r.c, 3, true)); if (uv) g.setAttribute('uv', new THREE.BufferAttribute(r.u, 2)); g.setIndex(new THREE.BufferAttribute(r.p.length / 3 < 65536 ? new Uint16Array(r.i) : r.i, 1)); g.computeBoundingSphere(); return g; }
  private leaf = foliage(); private trunk = new THREE.CylinderGeometry(.16, .24, 3, 5).translate(0, 1.4, 0);
  private wood = [new THREE.MeshLambertMaterial({ map: leaves(), alphaTest: .45, side: THREE.DoubleSide }), new THREE.MeshLambertMaterial({ color: 0x6b5a48 })];
  /** Goes up by one whenever a square arrives, so the shadows can be redrawn. */
  private sx = 1e9; private sz = 1e9; version = 0; onBays: ((b: Float32Array[], foot: Float32Array[]) => void) | null = null;
  /** Whether the ground here has been drawn yet. */
  has(x: number, z: number) { return this.squares.has(`${Math.floor(x / TILE)}_${Math.floor(z / TILE)}`); }
  private share() { const l = [...this.squares.values()].filter(q => Math.abs(q.cx - this.lx) < TILE * 1.1 && Math.abs(q.cz - this.lz) < TILE * 1.1); this.onBays?.(l.map(q => q.bays), l.flatMap(q => q.foot)); }
  private add(d: any) {
    const [x, z] = d.key.split('_').map(Number), group = new THREE.Group(), mk = (r: Raw, m: THREE.Material, cast = false, into: THREE.Group = group) => { const o = new THREE.Mesh(this.geo(r, true), m); o.matrixAutoUpdate = false; o.receiveShadow = true; o.castShadow = cast; into.add(o); return o; };
    const bld = new THREE.Group(), plain = new THREE.Group(), trees = new THREE.Group(), kit = new THREE.Group(), n = d.tr.length / 4; for (let i = 0; i < 4; i++) if (d['b' + i].i.length) mk(d['b' + i], this.mats.b[i], true, bld); for (let i = 0; i < 4; i++) if (d['b' + (i + 4)].i.length) mk(d['b' + (i + 4)], this.mats.b[i], true, plain); plain.visible = this.bldOn && !this.real.loaded.has(d.key);
    if (n) for (const [k, g] of [this.leaf, this.trunk].entries()) { const o = new THREE.InstancedMesh(g, this.wood[k], n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0); for (let i = 0; i < n; i++) { const S = d.tr[i * 4 + 3]; o.setMatrixAt(i, M.compose(new THREE.Vector3(d.tr[i * 4], d.tr[i * 4 + 1], d.tr[i * 4 + 2]), q.setFromAxisAngle(Y, i * 2.4), new THREE.Vector3(S, S * (.85 + (i % 5) * .08), S))); if (!k) o.setColorAt(i, new THREE.Color().setHSL(.24 + (i % 7) * .008, .16 + (i % 3) * .05, .74 + (i % 5) * .05)); } o.computeBoundingSphere(); o.castShadow = !k; trees.add(o); }
    group.add(bld, plain, trees, kit); if (d.f.i.length) mk(d.f, this.mats.f, true, kit); if (d.g.i.length) mk(d.g, this.mats.g, true, kit); if (d.q.i.length) mk(d.q, this.mats.q, false, kit); for (const k of [0, 1]) if (d['l' + k].i.length) mk(d['l' + k], this.mats.l[k], false, kit).userData.light = k;
    const s: Square = { group, near: mk(d.t, this.mats.t), far: mk(d.t2, this.mats.t), marks: mk(d.m, this.mats.m), walk: mk(d.w, this.mats.w), bld, plain, trees, kit, sig: d.sig, bays: d.bays, foot: ((f: Float32Array) => { const o: Float32Array[] = []; for (let i = 0; i < f.length; i += f[i] + 1) o.push(f.subarray(i + 1, i + 1 + f[i])); return o; })(d.foot), hs: d.hs, cx: (x + .5) * TILE, cz: (z + .5) * TILE }; mk(d.r, this.mats.r, true);
    this.squares.set(d.key, s); this.lights(s); this.group.add(group); this.lod(s, this.lx, this.lz); this.version++; this.share();
  }
  private lod(s: Square, x: number, z: number) { const d = Math.max(Math.abs(s.cx - x), Math.abs(s.cz - z)); s.near.visible = d < 760; s.far.visible = !s.near.visible; s.marks.visible = s.walk.visible = s.trees.visible = d < 620; s.kit.visible = d < 520; s.bld.visible = this.bldOn; }
  private pump() { while (this.wait.size < 3 && this.queue.length) { const k = this.queue.shift()!; if (this.squares.has(k) || this.wait.has(k)) continue; this.wait.add(k); this.worker.postMessage({ key: k }); } }
  update(x: number, z: number, force = false) {
    this.sea.position.x = x; this.sea.position.z = z; if (!force && Math.hypot(x - this.lx, z - this.lz) < 40) return; this.lx = x; this.lz = z; this.real.update(x, z); if (Math.hypot(x - this.sx, z - this.sz) > 200) { this.sx = x; this.sz = z; this.share(); }
    const R = this.radius, want: [number, string][] = []; for (let i = Math.floor((x - R) / TILE); i <= Math.floor((x + R) / TILE); i++) for (let j = Math.floor((z - R) / TILE); j <= Math.floor((z + R) / TILE); j++) { const k = `${i}_${j}`, d = Math.hypot((i + .5) * TILE - x, (j + .5) * TILE - z); if (d < R + 250 && this.tiles.has(k) && !this.missing.has(k)) want.push([d, k]); }
    this.queue = want.sort((a, b) => a[0] - b[0]).map(w => w[1]).filter(k => !this.squares.has(k) && !this.wait.has(k));
    for (const [k, s] of this.squares) { if (Math.hypot(s.cx - x, s.cz - z) > R + 700) { s.group.traverse(c => { if (c instanceof THREE.InstancedMesh) c.dispose(); else if (c instanceof THREE.Mesh) c.geometry.dispose(); }); this.group.remove(s.group); this.squares.delete(k); } else this.lod(s, x, z); }
    void this.ready.then(() => this.pump());
  }
  get busy() { return this.queue.length + this.wait.size + this.real.busy; }
  groundAt(x: number, z: number): number | null { const s = this.squares.get(`${Math.floor(x / TILE)}_${Math.floor(z / TILE)}`); if (!s) return null; const N = Math.sqrt(s.hs.length), v = s.hs[Math.round((z - s.cz + TILE / 2) / 5) * N + Math.round((x - s.cx + TILE / 2) / 5)]; return v === -32768 ? null : v / 20; }
}
