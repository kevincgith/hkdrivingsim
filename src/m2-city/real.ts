/** Lands Department buildings with photo textures, streamed one 250 m block at a time. Where none are loaded, the plain shapes stay. */
import { unpack } from './pack';
import * as THREE from 'three'; import { TILE } from '../config/areas'; import { get } from './store';
/** Side of a block of photo buildings. */
export const BLOCK = TILE / 2;
export interface Index { unit: number; cover: number[][]; /** Places inside the cover where a photo building is missing, so the plain one stays. */ gaps?: number[][]; tiles: Record<string, number> }
/** Close up, a photo of about 24 dots a metre is stretched over the screen and looks smeared. Its own edges are drawn firmer there, never past the tones beside them, and a fine grain like that of paint or stone covers the rest. Nothing is added that could be read as a sign or a window. */
const CRISP = `vec3 pic = sampledDiffuseColor.rgb; {
	vec2 dots = vec2( textureSize( map, 0 ) ), step1 = fwidth( vMapUv ) * dots; float close = smoothstep( .8, .25, max( step1.x, step1.y ) );
	if ( close > 0. ) { vec2 d = .9 / dots; vec3 a = textureLod( map, vMapUv + vec2( d.x, 0. ), 0. ).rgb, b = textureLod( map, vMapUv - vec2( d.x, 0. ), 0. ).rgb, c = textureLod( map, vMapUv + vec2( 0., d.y ), 0. ).rgb, e = textureLod( map, vMapUv - vec2( 0., d.y ), 0. ).rgb;
		vec3 lo = min( pic, min( min( a, b ), min( c, e ) ) ), hi = max( pic, max( max( a, b ), max( c, e ) ) ); pic = mix( pic, clamp( pic + ( pic - ( a + b + c + e ) * .25 ) * 1.1, lo, hi ), close );
		vec2 g = vMapUv * dots; float n = airRoll( floor( g * 3. ) ) * .6 + airRoll( floor( g * 1.3 ) + 9. ) * .4 - .5; pic *= 1. + n * .12 * close; } }`;
/** Shops under a canopy were photographed much darker than the wall above. Near the street each patch of a metre or two is brought to a like exposure, as an eye does, with its contrast and colours kept. Nothing is painted over: signs and goods are those of the photo. */
const EVEN = `{ float low = smoothstep( 7.5, 5., airHigh( cameraPosition + ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz ) ) * ( 1. - airSky.x );
	if ( low > 0. ) { const vec3 grey = vec3( .3, .59, .11 ); float wide = max( .004, dot( textureLod( map, vMapUv, 5. ).rgb + textureLod( map, vMapUv, 6. ).rgb, grey ) * .5 ), t = max( .0005, dot( pic, grey ) ), goal = clamp( pow( wide, .45 ) * .26, wide, .3 ), tone = goal * pow( t / wide, 1.45 );
		tone = tone < .5 ? tone : 1. - .5 * exp( 1. - tone * 2. ); vec3 hue = pic / t; pic = mix( pic, clamp( mix( vec3( 1. ), hue, mix( .8, 1.12, smoothstep( .004, .03, t ) ) ) * tone, 0., 1. ), low ); } }`;
/** The photos already hold real shade, so their dark parts are lifted; bright parts stay as they are. */
const LIFT = (m: THREE.MeshLambertMaterial) => { m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>\n${CRISP}\n${EVEN}\n\t// Shops under a canopy were photographed in its shade. The game's own shadow falls on them too, so they are lifted further.\n\tfloat lift = mix( .74, .54, ( 1. - airSky.x ) * smoothstep( 6., 4., airHigh( cameraPosition + ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz ) ) );\ndiffuseColor.rgb = pow( diffuse * pic, vec3( lift ) );`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance = emissive * pow( pic, vec3( lift ) );
	if ( airSky.x > 0. ) { // After dark some rooms are lit, where the photo shows dark glass, and so are the shops at street level.
		vec3 shot = totalEmissiveRadiance / max( emissive, vec3( .001 ) ), at = cameraPosition + ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz, face = inverseTransformDirection( normal, viewMatrix ); totalEmissiveRadiance *= 1. - .95 * airSky.x;
		if ( abs( face.y ) < .5 ) { float tone = dot( shot, vec3( .3, .59, .11 ) ), high = airHigh( at ); vec2 cell = vec2( dot( at.xz, normalize( vec2( - face.z, face.x ) + 1e-5 ) ) / 2.9, at.y / 3.05 ); float blur = smoothstep( .3, 1., max( fwidth( cell.x ), fwidth( cell.y ) ) );
			vec2 in2 = abs( fract( cell ) - vec2( .5, .54 ) ), soft = fwidth( cell ) + .015; float frame = ( 1. - smoothstep( .36 - soft.x, .36 + soft.x, in2.x ) ) * ( 1. - smoothstep( .27 - soft.y, .27 + soft.y, in2.y ) );
			vec3 room = mix( frame * airRoom( floor( cell ) + floor( face.xz * 5. + .5 ) * 17. ), vec3( .07, .055, .042 ), blur ); totalEmissiveRadiance += airSky.x * room * smoothstep( .42, .16, tone ) * ( .35 + 1.6 * tone ) * ( .7 + .5 * fract( cell.y ) ) * smoothstep( 4.4, 6., high );
			totalEmissiveRadiance += airSky.x * shot * vec3( 1., .93, .8 ) * mix( .1, .75, smoothstep( .12, .4, 1. - min( shot.r, min( shot.g, shot.b ) ) / max( .02, max( shot.r, max( shot.g, shot.b ) ) ) ) ) * smoothstep( 5.2, 4.2, high ) * smoothstep( -2., -.5, high ); } }`); }; return m; };
/** Blocks closer than this are loaded. */
const FAR = 380;
const NONE = new Uint8Array(0);
/** Shapes are kept only by the graphics card: once it has them, the page's own copy is let go. */
/** Shapes are dropped from memory once the graphics chip has them. A check that measures them sets `keepShapes` first. */
function gone(this: THREE.BufferAttribute) { if (!(globalThis as { keepShapes?: boolean }).keepShapes) (this as { array: unknown }).array = new (this.array.constructor as new (n: number) => THREE.TypedArray)(0); }
export function slim(g: THREE.BufferGeometry) { for (const k in g.attributes) (g.attributes[k] as THREE.BufferAttribute).onUpload(gone); g.index?.onUpload(gone); }
/** Blocks closer than this get full-size photos. */
const NEAR = 150;
export class Real {
  group = new THREE.Group(); index: Index | null = null; loaded = new Map<string, THREE.Group>(); private wait = new Set<string>(); private failed = new Set<string>(); private ax = 0; private az = 0; private x = 1e9; private z = 1e9;
  private workers: Worker[] = []; private asks = new Map<number, [(t: THREE.Texture) => void, (e: Error) => void]>(); private n = 0;
  /** `bc` says whether the graphics card reads BC1 pictures. Without it, sheets are loaded at half size to save memory. */
  constructor(private base: string, private aniso: number, private bc: boolean, private changed: (key: string) => void, private go: () => boolean = () => true, private upload: (t: THREE.Texture) => void = () => {}) { get(`${base}b/index.json`).then(r => (r.ok ? r.json() : null)).then(i => { this.index = i; this.update(this.x, this.z); }).catch(() => {}); }
  /** Devices without compressed pictures (iPhones) get smaller ones, and smaller still in squares with many, to stay near 120 MB. */
  private picture(url: string, many: boolean, half = true): Promise<THREE.Texture> { const S = many ? 512 : 1024;
    if (!this.bc) return get(url).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.blob(); }).then(b => createImageBitmap(b, { colorSpaceConversion: 'none', resizeWidth: S, resizeQuality: 'medium' })).then(b => { const t = new THREE.Texture(b); t.onUpdate = () => b.close(); return t; });
    if (!this.workers.length) for (let k = 0; k < Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 4) - 2)); k++) { const w = new Worker(new URL('./pictures.worker.ts', import.meta.url), { type: 'module' }); this.workers.push(w); w.onmessage = e => { const a = this.asks.get(e.data.id)!; this.asks.delete(e.data.id); this.rest(); if (e.data.error) return a[1](new Error(e.data.error)); const m = e.data.mips, t = new THREE.CompressedTexture(m, m[0].width, m[0].height, THREE.RGB_S3TC_DXT1_Format); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.onUpdate = () => { for (const l of t.mipmaps as { data: Uint8Array }[]) l.data = NONE; t.onUpdate = null; }; a[0](t); }; }
    return new Promise((ok, no) => { this.asks.set(++this.n, [ok, no]); this.workers[this.n % this.workers.length].postMessage({ id: this.n, url, half }); });
  }
  /** Helpers with nothing to do for a while are closed, which gives back their memory. */
  private nap = 0; private rest() { clearTimeout(this.nap); this.nap = window.setTimeout(() => { if (this.asks.size) return this.rest(); for (const w of this.workers) w.terminate(); this.workers = []; }, 12000); }
  /** Squares being fetched, plus those still to come. */
  get busy() { return this.wait.size + (this.index ? Object.keys(this.index.tiles).filter(k => !this.loaded.has(k) && !this.failed.has(k) && !this.wait.has(k) && this.dist(k) < FAR).length : 0); }
  private dist(k: string, x = this.x, z = this.z) { const [a, b] = k.split('_').map(Number); return Math.hypot(Math.max(a * BLOCK - x, 0, x - (a + 1) * BLOCK), Math.max(b * BLOCK - z, 0, z - (b + 1) * BLOCK)); }
  update(x: number, z: number) {
    const m = Math.hypot(x - this.x, z - this.z); if (m > 5) { const near = m < 200 ? 110 / m : 0; this.ax = (x - this.x) * near; this.az = (z - this.z) * near; } this.x = x; this.z = z; if (!this.index) return;
    for (const [k, g] of this.loaded) if (this.dist(k) > FAR + 180) { this.loaded.delete(k); this.group.remove(g); g.traverse(o => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } }); this.changed(k); }
    if (this.wait.size >= 2 || !this.go()) return; const X = x + this.ax, Z = z + this.az, k = Object.keys(this.index.tiles).filter(k => !this.loaded.has(k) && !this.failed.has(k) && !this.wait.has(k) && this.dist(k) < FAR).sort((a, b) => this.dist(a, X, Z) - this.dist(b, X, Z))[0]; if (!k) { void this.hone(); return; }
    this.wait.add(k); this.load(k).catch(e => { this.failed.add(k); console.error(`Buildings ${k}: ${e}`); }).finally(() => { this.wait.delete(k); this.update(this.x, this.z); }); if (this.wait.size < 2) this.update(x, z);
  }
  private async load(k: string) {
    const n = this.index!.tiles[k], ok = (r: Response) => { if (!r.ok) throw new Error(String(r.status)); return r; }, [b, ...pics] = await Promise.all([get(`${this.base}b/${k}.bin`).then(r => new Response(ok(r).body!.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()).then(unpack), ...Array.from({ length: n }, (_, i) => this.picture(`${this.base}b/${k}_${i}.avif`, n > 3))]) as [ArrayBuffer, ...THREE.Texture[]];
    const head = new Int32Array(b, 0, 1 + n * 2), g = new THREE.Group(), [tx, tz] = k.split('_').map(Number); let o = head.byteLength;
    for (let i = 0; i < n; i++) {
      const nv = head[1 + i * 2], ni = head[2 + i * 2], t = this.dress(pics[i]);
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(new Int16Array(b, o, nv * 4), 4)); o += nv * 8; G.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(b, o, nv * 2), 2, true)); o += nv * 4; G.setIndex(new THREE.BufferAttribute(new Uint32Array(b, o, ni), 1)); o += ni * 4; G.computeBoundingSphere(); slim(G);
      // The photos already hold daylight and shade, so they are lit more evenly than the drawn city.
      const m = new THREE.Mesh(G, LIFT(new THREE.MeshLambertMaterial({ flatShading: true, map: t, side: THREE.DoubleSide, emissiveMap: t, emissive: 0x6a6a6a }))); m.castShadow = m.receiveShadow = true; g.add(m);
      // One picture a frame goes to the graphics card, so new blocks do not cause a jerk.
      await new Promise(r => requestAnimationFrame(r)); this.upload(t);
    }
    g.position.set(tx * BLOCK, 0, tz * BLOCK); g.scale.setScalar(this.index!.unit); g.updateMatrixWorld(true); this.group.add(g); this.loaded.set(k, g); this.changed(k);
  }
  private dress(t: THREE.Texture) { t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = this.aniso; t.needsUpdate = true; return t; }
  /** Blocks arrive with half-size photos. Once nothing else is waiting, those near the car get the full ones, one sheet at a time. */
  private honing = false;
  private async hone() {
    if (this.honing || !this.bc) return; this.honing = true; const next = () => { if (this.wait.size) return; let best: THREE.Mesh | null = null, at = '', d = NEAR; for (const [k, g] of this.loaded) { const e = this.dist(k); if (e >= d) continue; const m = g.children.find(c => !c.userData.full); if (m) { best = m as THREE.Mesh; at = k; d = e; } } return best && { m: best as THREE.Mesh, k: at }; };
    try { for (let q = next(); q; q = next()) { const { m, k } = q, g = this.loaded.get(k)!; m.userData.full = true; const t = this.dress(await this.picture(`${this.base}b/${k}_${g.children.indexOf(m)}.avif`, false, false)); if (this.loaded.get(k) !== g) { t.dispose(); continue; } await new Promise(r => requestAnimationFrame(r)); this.upload(t); const a = m.material as THREE.MeshLambertMaterial, old = a.map; a.map = a.emissiveMap = t; old?.dispose(); } } catch (e) { console.error(`Photo: ${e}`); } finally { this.honing = false; }
  }
}
