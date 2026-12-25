import { glazed } from './light'; import { outlines, type Print } from './prints'; import { Solids } from '../m3-car/solid'; import type { Heights } from '../m1-data/height'; import * as THREE from 'three';
import { TILE } from '../config/areas';
import { estate, tenement, asphalt, concrete, fronds, palms, foliage, glass, homes, lamps, leaves, lining, offices, paving, railing, shops, soil } from './textures';
import type { RoadMap } from '../m1-data/graph';
import { BLOCK, Real } from './real'; import { water } from './water'; import { Far } from './far';
import { get } from './store'; import type { Mesh as Raw } from './tile.worker';

interface Square { group: THREE.Group; near: THREE.Object3D; far: THREE.Object3D; marks: THREE.Object3D; bld: THREE.Group; plain: THREE.Group[]; trees: THREE.Group; walk: THREE.Object3D; kit: THREE.Group; sig: Float32Array; bays: Float32Array; foot: Float32Array[]; hs: Int16Array; prints: Print[]; pave: Uint8Array; cx: number; cz: number; board?: { mesh: THREE.Mesh; key: string; on: boolean } }
/** Streams map squares around a moving point and drops the ones left behind. */
export class City {
  group = new THREE.Group(); squares = new Map<string, Square>(); private wait = new Set<string>(); private missing = new Set<string>();
  private workers = [0, 1].map(() => new Worker(new URL('./tile.worker.ts', import.meta.url), { type: 'module' })); private turn = 0; private mats; private sea: THREE.Mesh; real: Real; private ready: Promise<void>;
  /** How far ahead of the camera street furniture is faded, in metres. 0 turns it off. */ clear = { value: 0 };
  private wave = { value: 0 }; far: Far;
  radius = 1000; private bldOn = true; set showBuildings(v: boolean) { if (v === this.bldOn) return; this.bldOn = v; this.real.group.visible = v; for (const s of this.squares.values()) { s.bld.visible = v; this.plains(s); } } get showBuildings() { return this.bldOn; } private lx = 1e9; private lz = 1e9; private queue: string[] = [];
  constructor(private base: string, private tiles: Set<string>, private aniso: number, bc = false, private upload: (t: THREE.Texture) => void = () => {}) {
    const L = (o: THREE.MeshLambertMaterialParameters) => new THREE.MeshLambertMaterial({ vertexColors: true, ...o });
    this.mats = { x: new THREE.MeshBasicMaterial({ vertexColors: true, map: lining(aniso), side: THREE.DoubleSide, color: new THREE.Color(1.5, 1.5, 1.5) }), t: L({ map: soil(aniso) }), b: ([[homes, .1, 8, .18], [glass, .34, 16, .06], [offices, .14, 16, .22], [shops, .07, 8, .4], [tenement, .08, 8, .16], [estate, .09, 16, .18]] as const).map(([f, k, n, d]) => glazed(L({ map: f(aniso) }), k, n, d)), r: L({ side: THREE.DoubleSide, map: asphalt(aniso) }), w: L({ side: THREE.DoubleSide, map: paving(aniso) }), c: L({ side: THREE.DoubleSide, map: concrete(aniso) }), f: L({ map: railing(aniso), alphaTest: .3, alphaToCoverage: true, side: THREE.DoubleSide }), g: L({ side: THREE.DoubleSide }), q: L({ map: this.signs(base, aniso), alphaTest: .45, alphaToCoverage: true, emissive: 0x3a3a3a, side: THREE.DoubleSide }), l: [lamps(true), lamps(false)].map(map => new THREE.MeshBasicMaterial({ map })), m: L({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, side: THREE.DoubleSide }) };
    this.sea = new THREE.Mesh(new THREE.CircleGeometry(16000, 48).rotateX(-Math.PI / 2), water(this.wave)); this.sea.position.y = 1.1; this.sea.renderOrder = -5; /* drawn first and always behind land, so underpasses below sea level stay dry */ this.blank.frustumCulled = false; this.blank.count = 0; this.far = new Far(base); this.group.add(this.sea, this.blank, this.far.group);
    // Below sea level the sea no longer hides the sky, so any gap beside a tunnel mouth shows dark concrete instead.
    this.pit = new THREE.Mesh(new THREE.CylinderGeometry(400, 1, 60, 24, 1, true).translate(0, -30, 0), new THREE.MeshBasicMaterial({ color: 0x4a4b49, side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false })); this.pit.renderOrder = -4; this.pit.visible = false; this.pit.frustumCulled = false; this.group.add(this.pit);
    this.real = new Real(new URL(base, location.href).href, aniso, bc, k => { const [i, j] = k.split('_').map(v => Math.floor(Number(v) * BLOCK / TILE)), s = this.squares.get(`${i}_${j}`); if (s) this.plains(s); this.version++; }, () => ![...this.wait, ...this.queue].some(k => this.away(k) < 450), upload); this.group.add(this.real.group);
    // A faint change of tone over long roads.
    this.mats.r.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      float worn = texture2D( map, vMapUv * .037 ).g * .6 + texture2D( map, vMapUv * .011 + .31 ).g * .4; diffuseColor.rgb *= clamp( 1. + ( worn - .85 ) * .7, .94, 1.05 );`); };
    // Built-up ground no source describes is paved like the pavements beside it. Green land keeps its soil texture.
    // Green slopes are covered in scrub: leaves in clumps of several sizes, denser and darker where it is steep. Flat green stays grass, a little uneven.
    const scrub = this.wood[0].map!; scrub.wrapS = scrub.wrapT = THREE.RepeatWrapping;
    this.mats.t.onBeforeCompile = s => { s.uniforms.pave = { value: this.mats.w.map }; s.uniforms.scrub = { value: scrub };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLand; varying vec3 vRise;').replace('#include <project_vertex>', '#include <project_vertex>\nvLand = ( modelMatrix * vec4( transformed, 1. ) ).xyz; vRise = normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D pave; uniform sampler2D scrub; varying vec3 vLand; varying vec3 vRise;').replace('#include <map_fragment>', `#include <map_fragment>
      vec4 slab = texture2D( pave, vMapUv * 4.5 ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuse * slab.rgb, smoothstep( .0, .02, vColor.r - vColor.g ) );`).replace('#include <color_fragment>', `#include <color_fragment>
      float green = smoothstep( .012, .06, vColor.g - vColor.r ); if ( green > 0. ) {
        vec3 up = normalize( vRise ), side = abs( up ); float steep = smoothstep( .025, .13, 1. - up.y ); vec2 q = side.y > .72 ? vLand.xz : side.x > side.z ? vLand.zy : vLand.xy;
        float big = texture2D( map, vLand.xz * .013 ).g + texture2D( map, vLand.xz * .031 + .4 ).g, patchy = clamp( ( big - 1.7 ) * 3., -1., 1. );
        diffuseColor.rgb *= 1. + .16 * patchy * green;
        vec4 a = texture2D( scrub, q * .31 ), b = texture2D( scrub, q.yx * .113 + .37 ), c = texture2D( scrub, q * .043 + .7 ); float clump = b.a * .5 + c.a * .5;
        vec3 dark = vec3( .022, .044, .012 ), leafy = mix( dark, mix( b.rgb, a.rgb, a.a ), max( a.a, b.a ) * .85 ) * ( .62 + .5 * clump ) * ( 1. + .25 * patchy );
        diffuseColor.rgb = mix( diffuseColor.rgb, leafy, green * steep * ( .72 + .28 * clump ) ); }`); };
    // Pavers give way to soil on planted ground, and to plain concrete on grey strips.
    this.mats.w.onBeforeCompile = s => { s.uniforms.grass = { value: this.mats.t.map }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D grass;').replace('#include <map_fragment>', `#include <map_fragment>
      vec4 turf = texture2D( grass, vMapUv * .222 ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuse * turf.rgb, smoothstep( .025, .0, vColor.r - vColor.g ) );`); };
    // Posts, signals, signs and railings right between the following camera and the car fade out, so none blocks the view.
    for (const m of [this.mats.g, this.mats.f, ...this.mats.l]) this.near(m); this.near(this.mats.q, true);
    let left = this.workers.length, ok!: () => void; this.ready = new Promise(r => { ok = r; });
    for (const w of this.workers) w.onmessage = ev => { const d = ev.data; if (d.ready) return --left ? undefined : ok(); this.wait.delete(d.key); if (d.error) { this.missing.add(d.key); console.error(`Map square ${d.key} failed: ${d.error}`); this.pump(); return; } this.add(d); this.pump(); this.real.update(this.lx, this.lz); };
    for (const w of this.workers) w.postMessage({ init: new URL(base, location.href).href });
  }
  private near(m: THREE.Material, back = false) { m.customProgramCacheKey = () => 'near' + back; m.onBeforeCompile = s => { s.uniforms.clear = this.clear; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vNear;').replace('#include <project_vertex>', '#include <project_vertex>\nvNear = mvPosition.xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vNear; uniform float clear;').replace('#include <map_fragment>', `#include <map_fragment>
      if ( clear > 0. ) { float show = max( smoothstep( clear - 1., clear + .6, - vNear.z ), smoothstep( 1.1, 1.45, abs( vNear.x ) ) ); if ( show < 1. && fract( 52.9829189 * fract( dot( floor( gl_FragCoord.xy ), vec2( .06711056, .00583715 ) ) ) ) >= show ) discard; }`); if (back) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      if ( ! gl_FrontFacing ) diffuseColor.rgb = vec3( .3, .31, .32 );`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      if ( ! gl_FrontFacing ) totalEmissiveRadiance = vec3( 0. );`); }; }
  /** The picture with a square's direction signs and name plates is loaded when the square comes near. */
  private board(s: Square) { const b = s.board; if (!b || b.on) return; b.on = true; void get(`${this.base}s/board/${b.key}.webp`).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.blob(); }).then(v => createImageBitmap(v)).then(v => { if (!s.board) return v.close(); const t = new THREE.Texture(v); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = this.aniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; this.upload(t); v.close(); const m = new THREE.MeshLambertMaterial({ map: t, emissive: 0x5a5a5a, emissiveMap: t, side: THREE.DoubleSide }); this.near(m, true); b.mesh.material = m; b.mesh.visible = true; }).catch(() => { b.on = false; }); }
  private shut(s: Square) { const m = s.board?.mesh.material as THREE.MeshLambertMaterial | undefined; if (m?.map) { m.map.dispose(); m.dispose(); } s.board = undefined; }
  private cave = 0; private lamps: { l: THREE.Light; v: number }[] = [];
  /** Takes the daylight off cars and road users inside a tunnel. Call once a frame with whether the car is on a tunnel road; returns how far inside it is, from 0 to 1. */
  dim(on: boolean, x: number, y: number, z: number, dt: number) {
    this.pit.visible = y < .2; this.pit.position.set(x, 0, z);
    if (!this.lamps.length) this.group.parent?.children.forEach(l => { if (l instanceof THREE.HemisphereLight || l instanceof THREE.DirectionalLight) this.lamps.push({ l, v: l.intensity }); }); const g = this.groundAt(x, z), want = on && this.has(x, z) && (g === null || g > y + 1.5) ? 1 : 0; this.cave += (want - this.cave) * Math.min(1, dt * 2.2); if (Math.abs(want - this.cave) < .004) this.cave = want;
    for (const { l, v } of this.lamps) l.intensity = v * (1 - this.cave * (l instanceof THREE.DirectionalLight ? .92 : .22)); return this.cave; }
  private pit!: THREE.Mesh;
  /** Plain shapes give way to photo buildings block by block. */
  private plains(s: Square) { s.plain.forEach((g, q) => { g.visible = this.bldOn && !this.real.loaded.has(`${Math.round((s.cx - TILE / 2) / BLOCK) + (q & 1)}_${Math.round((s.cz - TILE / 2) / BLOCK) + (q >> 1)}`); }); }
  private away(k: string) { const [i, j] = k.split('_').map(Number); return Math.hypot((i + .5) * TILE - this.lx, (j + .5) * TILE - this.lz); }
  /** Plain ground at the car's height for squares still on their way, so the sea never shows where there is land. */
  private blank = new THREE.InstancedMesh(new THREE.PlaneGeometry(TILE, TILE).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x85817b }), 60); private ly = 0;
  private blanks() { const M = new THREE.Matrix4(); let n = 0; for (const k of [...this.wait, ...this.queue]) if (n < 60 && !this.squares.has(k)) { const [i, j] = k.split('_').map(Number); this.blank.setMatrixAt(n++, M.makeTranslation((i + .5) * TILE, this.ly - .06, (j + .5) * TILE)); } this.blank.count = n; this.blank.instanceMatrix.needsUpdate = true; this.blank.visible = n > 0 && this.bldOn; }
  private signs(base: string, aniso: number) { const t = new THREE.TextureLoader().load(`${base}s/signs.webp`, undefined, undefined, () => {}); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; }
  /** Traffic lights change every 18 seconds, one direction at a time. */
  private phase = 0; tick(t: number) { this.wave.value = t; const p = Math.floor(t / 18) % 2; if (p === this.phase) return; this.phase = p; for (const s of this.squares.values()) this.lights(s); }
  private heads = new Map<number, number>();
  /** Whether the signal at the end of this road is red now. Roads without a signal are never red. */
  red(map: RoadMap, d: number) { const p = map.pose(d, map.edges[d >> 1].len), k = this.signal(map.endOf(d), p.x, p.z); return k && (Math.abs(p.fx) > Math.abs(p.fz) ? 0 : 1) !== this.phase; }
  private signal(node: number, x: number, z: number) { const m = this.heads.get(node); if (m !== undefined && m >> 1 === this.version) return !!(m & 1); let on = false; for (const s of this.squares.values()) { if (Math.abs(s.cx - x) > TILE || Math.abs(s.cz - z) > TILE) continue; for (let i = 0; i < s.sig.length && !on; i += 2) on = Math.hypot(s.sig[i] - x, s.sig[i + 1] - z) < 20; } this.heads.set(node, this.version * 2 + (on ? 1 : 0)); return on; }
  private lights(s: Square) { s.kit.children.forEach(c => { const k = c.userData.light; if (k !== undefined) (c as THREE.Mesh).material = this.mats.l[(k + this.phase) % 2]; }); }
  private geo(r: Raw, uv = false) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(r.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(r.n, 3, true)); g.setAttribute('color', new THREE.BufferAttribute(r.c, 3, true)); if (uv) g.setAttribute('uv', new THREE.BufferAttribute(r.u, 2)); g.setIndex(new THREE.BufferAttribute(r.p.length / 3 < 65536 ? new Uint16Array(r.i) : r.i, 1)); g.computeBoundingSphere(); return g; }
  private leaf = foliage(); private leafFar = foliage(true); private trunk = new THREE.CylinderGeometry(.17, .3, 4, 5, 1, true).translate(0, 1.7, 0);
  private palm = palms(); private frond = new THREE.MeshLambertMaterial({ map: fronds(), alphaTest: .4, side: THREE.DoubleSide });
  private wood = [new THREE.MeshLambertMaterial({ map: leaves(), alphaTest: .45, side: THREE.DoubleSide, onBeforeCompile: (s: { fragmentShader: string }) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace(/float faceDirection = .*;/, 'float faceDirection = 1.;')).replace('#include <opaque_fragment>', 'outgoingLight += diffuseColor.rgb * vec3( .1, .12, .03 );\n#include <opaque_fragment>'); } } as THREE.MeshLambertMaterialParameters), new THREE.MeshLambertMaterial({ color: 0x6b5a48 })];
  /** Goes up by one whenever a square arrives, so the shadows can be redrawn. */
  private sx = 1e9; private sz = 1e9; version = 0; onBays: ((b: Float32Array[], foot: Float32Array[]) => void) | null = null;
  /** Whether the ground here has been drawn yet. */
  has(x: number, z: number) { return this.squares.has(`${Math.floor(x / TILE)}_${Math.floor(z / TILE)}`); }
  private share() { const l = [...this.squares.values()].filter(q => Math.abs(q.cx - this.lx) < TILE * 1.1 && Math.abs(q.cz - this.lz) < TILE * 1.1); this.onBays?.(l.map(q => q.bays), l.flatMap(q => q.foot)); }
  private add(d: any) {
    const [x, z] = d.key.split('_').map(Number), group = new THREE.Group(), mk = (r: Raw, m: THREE.Material, cast = false, into: THREE.Group = group) => { const o = new THREE.Mesh(this.geo(r, true), m); o.matrixAutoUpdate = false; o.receiveShadow = true; o.castShadow = cast; into.add(o); return o; };
    // Ground, roads and paint come sorted into blocks that share one set of corners; each block is skipped when out of sight.
    const split = (r: Raw & { s: Float32Array }, m: THREE.Material, cast = false, into: THREE.Group = group) => { const G = this.geo(r, true), all = new THREE.Group(), I = G.index!.array as Uint16Array | Uint32Array; for (let k = 0; k < r.s.length; k += 6) { const g = new THREE.BufferGeometry(); for (const a in G.attributes) g.setAttribute(a, G.attributes[a]); g.setIndex(new THREE.BufferAttribute(I.subarray(r.s[k], r.s[k] + r.s[k + 1]), 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(r.s[k + 2], r.s[k + 3], r.s[k + 4]), r.s[k + 5]); const o = new THREE.Mesh(g, m); o.matrixAutoUpdate = false; o.receiveShadow = true; o.castShadow = cast; all.add(o); } into.add(all); return all; };
    const bld = new THREE.Group(), plain = [0, 1, 2, 3].map(() => new THREE.Group()), trees = new THREE.Group(), kit = new THREE.Group(), n = d.tr.length / 6; const K = this.mats.b.length; for (let i = 0; i < K; i++) if (d['b' + i].i.length) mk(d['b' + i], this.mats.b[i], true, bld); for (let i = K; i < K * 5; i++) if (d['b' + i].i.length) mk(d['b' + i], this.mats.b[i % K], true, plain[Math.floor(i / K) - 1]);
    const parts: number[][] = Array.from({ length: 8 }, () => []), half = (v: number) => (v < TILE / 2 ? 0 : 1); for (let i = 0; i < n; i++) parts[half(d.tr[i * 6] - x * TILE) + 2 * half(d.tr[i * 6 + 2] - z * TILE) + 4 * d.tr[i * 6 + 5]].push(i);
    parts.forEach((L, w) => { if (!L.length) return; const palm = w > 3; for (const [k, g] of (palm ? this.palm : [this.leaf, this.trunk]).entries()) { const o = new THREE.InstancedMesh(g, palm && !k ? this.frond : this.wood[k], L.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0); // Crowns are drawn 5.8 m wide and 7.2 m high, palms 4.6 m by 8 m, then stretched to each tree's own size.
      L.forEach((i, j) => { const W = d.tr[i * 6 + 3] / (palm ? 4.6 : 5.8), H = d.tr[i * 6 + 4] / (palm ? 8 : 7.2), T = palm ? Math.max(.7, H * .8) : Math.sqrt(W * H); o.setMatrixAt(j, M.compose(new THREE.Vector3(d.tr[i * 6], d.tr[i * 6 + 1], d.tr[i * 6 + 2]), q.setFromAxisAngle(Y, i * 2.4), k ? new THREE.Vector3(T, H, T) : new THREE.Vector3(W, H, W))); if (!k) o.setColorAt(j, new THREE.Color().setHSL(.24 + (i % 7) * .01, .2 + (i % 3) * .06, .52 + (i % 5) * .05)); });
      o.computeBoundingSphere(); o.castShadow = !k; o.userData.trunk = !!k && !palm; o.userData.palm = palm; trees.add(o); } });
    group.add(bld, ...plain, trees, kit); if (d.f.i.length) split(d.f, this.mats.f, true, kit); if (d.g.i.length) split(d.g, this.mats.g, true, kit); if (d.q.i.length) mk(d.q, this.mats.q, false, kit); for (const k of [0, 1]) if (d['l' + k].i.length) mk(d['l' + k], this.mats.l[k], false, kit).userData.light = k;
    const s: Square = { group, near: split(d.t, this.mats.t), far: mk(d.t2, this.mats.t), marks: split(d.m, this.mats.m), walk: split(d.w, this.mats.w), bld, plain, trees, kit, sig: d.sig, bays: d.bays, foot: ((f: Float32Array) => { const o: Float32Array[] = []; for (let i = 0; i < f.length; i += f[i] + 1) o.push(f.subarray(i + 1, i + 1 + f[i])); return o; })(d.foot), hs: d.hs, prints: outlines(d.fp), pave: d.pave, cx: (x + .5) * TILE, cz: (z + .5) * TILE }; split(d.r, this.mats.r, true); if (d.c.i.length) split(d.c, this.mats.c, true);
    if (d.x.i.length) split(d.x, this.mats.x, true); if (d.n.i.length) { const mesh = mk(d.n, this.mats.g, false, kit); mesh.visible = false; s.board = { mesh, key: d.key, on: false }; }
    // Tree trunks are solid too.
    const trunks: number[] = [...d.solid]; for (let i = 0; i < n; i++) { const [u, y, v] = [d.tr[i * 6], d.tr[i * 6 + 1], d.tr[i * 6 + 2]]; if (this.paved(d.pave, u - x * TILE, v - z * TILE) !== 1) trunks.push(u, v, u, v, y - 1, y + 3); } this.solids.add(d.key, new Float32Array(trunks));
    this.squares.set(d.key, s); this.far.cut(this.squares.keys()); this.plains(s); this.lights(s); this.group.add(group); this.lod(s, this.lx, this.lz); this.version++; this.share();
  }
  private lod(s: Square, x: number, z: number) { const d = Math.max(Math.abs(s.cx - x), Math.abs(s.cz - z)); s.near.visible = d < 760; s.far.visible = !s.near.visible; s.marks.visible = s.walk.visible = s.trees.visible = d < 620; s.kit.visible = d < 520; if (d < 560) this.board(s); for (const o of s.trees.children) { const m = o as THREE.InstancedMesh, c = m.boundingSphere!.center, close = Math.hypot(c.x - x, c.z - z) < 300; if (o.userData.trunk) o.visible = close; else if (!o.userData.palm) m.geometry = close ? this.leaf : this.leafFar; } s.bld.visible = this.bldOn; }
  private pump() { while (this.wait.size < 4 && this.queue.length) { const k = this.queue.shift()!; if (this.squares.has(k) || this.wait.has(k)) continue; this.wait.add(k); this.workers[this.turn++ % this.workers.length].postMessage({ key: k }); } this.blanks(); }
  update(x: number, z: number, force = false, y = this.ly) {
    this.sea.position.x = x; this.sea.position.z = z; this.far.update(x, z); if (!force && Math.hypot(x - this.lx, z - this.lz) < 40) return; this.lx = x; this.lz = z; this.ly = y; this.real.update(x, z); if (Math.hypot(x - this.sx, z - this.sz) > 200) { this.sx = x; this.sz = z; this.share(); }
    const R = this.radius, want: [number, string][] = []; for (let i = Math.floor((x - R) / TILE); i <= Math.floor((x + R) / TILE); i++) for (let j = Math.floor((z - R) / TILE); j <= Math.floor((z + R) / TILE); j++) { const k = `${i}_${j}`, d = Math.hypot((i + .5) * TILE - x, (j + .5) * TILE - z); if (d < R + 250 && this.tiles.has(k) && !this.missing.has(k)) want.push([Math.hypot(Math.max(i * TILE - x, 0, x - (i + 1) * TILE), Math.max(j * TILE - z, 0, z - (j + 1) * TILE)) + d / 1e4, k]); }
    this.queue = want.sort((a, b) => a[0] - b[0]).map(w => w[1]).filter(k => !this.squares.has(k) && !this.wait.has(k));
    for (const [k, s] of this.squares) { if (Math.hypot(s.cx - x, s.cz - z) > R + 700) { this.shut(s); s.group.traverse(c => { if (c instanceof THREE.InstancedMesh) c.dispose(); else if (c instanceof THREE.Mesh) c.geometry.dispose(); }); this.group.remove(s.group); this.squares.delete(k); this.solids.remove(k); } else this.lod(s, x, z); } this.far.cut(this.squares.keys());
    void this.ready.then(() => this.pump());
  }
  /** Building outlines of the loaded squares around a point. */
  *prints(x: number, z: number, r: number) { for (const s of this.squares.values()) if (Math.abs(s.cx - x) < r + TILE / 2 && Math.abs(s.cz - z) < r + TILE / 2) yield s.prints; }
  /** Walls, railings, posts and trunks of the squares loaded now. */ solids = new Solids();
  private paved(m: Uint8Array, u: number, v: number) { const n = Math.sqrt(m.length); return m[Math.max(0, Math.min(n - 1, Math.floor(v / TILE * n))) * n + Math.max(0, Math.min(n - 1, Math.floor(u / TILE * n)))]; }
  /** Height of whatever is drawn at street level here: the road, the raised pavement, or the land. Null over water. */
  surface(x: number, z: number, like: number, road: Heights): number | null {
    const s = this.squares.get(`${Math.floor(x / TILE)}_${Math.floor(z / TILE)}`); if (!s) { const y = road.at(x, z, like); return isNaN(y) ? like : y; } /* not loaded yet: never a wall */ const u = x - s.cx + TILE / 2, v = z - s.cz + TILE / 2, k = this.paved(s.pave, u, v); if (k) { const y = road.at(x, z, like); if (!isNaN(y)) return y + (k === 2 ? .13 : 0); }
    const N = Math.sqrt(s.hs.length), i = Math.min(N - 2, Math.floor(u / 5)), j = Math.min(N - 2, Math.floor(v / 5)), a = u / 5 - i, b = v / 5 - j; let y = 0, w = 0; for (const [p, q, f] of [[0, 0, (1 - a) * (1 - b)], [1, 0, a * (1 - b)], [0, 1, (1 - a) * b], [1, 1, a * b]]) { const h = s.hs[(j + q) * N + i + p]; if (h === -32768 || h <= -60) { if (f > .3) return null; continue; } y += h / 20 * f; w += f; } return w ? y / w : null;
  }
  get busy() { return this.queue.length + this.wait.size + this.real.busy; }
  groundAt(x: number, z: number): number | null { const s = this.squares.get(`${Math.floor(x / TILE)}_${Math.floor(z / TILE)}`); if (!s) return null; const N = Math.sqrt(s.hs.length), v = s.hs[Math.round((z - s.cz + TILE / 2) / 5) * N + Math.round((x - s.cx + TILE / 2) / 5)]; return v === -32768 ? null : v / 20; }
}
