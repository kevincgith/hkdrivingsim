/** The bodies of the people: nine adults from the MakeHuman model (CC0), each with fifteen joints and three levels of detail, all drawn in one go. */
import * as THREE from 'three';
/** Joints, as the builder numbers them. */
export const enum J { root, chest, head, armL, armR, foreL, foreR, handL, handR, thighL, thighR, shinL, shinR, footL, footR }
export const JOINTS = 15; const WIDE = JOINTS * 3 + 6;
export interface Cast { sex: 'male' | 'female'; old: number; plain: boolean; joints: [number, number, number][]; lod: [start: number, count: number, first: number, corners: number][] }
/** A 3x4 matrix, row by row, for each joint. */
export type Pose = Float32Array; export const pose = (): Pose => new Float32Array(JOINTS * 12);
interface Head { parents: number[]; cast: Cast[]; corners: number; indices: number }
export class Figures {
  mesh: THREE.BatchedMesh | null = null; cast: Cast[] = []; parents: number[] = []; private data: Float32Array; private tex: THREE.DataTexture; private geo: number[][] = []; private shown: Int16Array;
  constructor(private most: number) { this.data = new Float32Array(WIDE * most * 4); this.tex = new THREE.DataTexture(this.data, WIDE, most, THREE.RGBAFormat, THREE.FloatType); this.shown = new Int16Array(most).fill(-1); }
  async load(base: string) {
    const got = await fetch(base + 'people.bin'); if (!got.ok) return; const b = await new Response(got.body!.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), v = new DataView(b), n = v.getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))) as Head, o = 4 + n, I = new Uint16Array(b, o + head.corners * 24, head.indices);
    const map = await new THREE.TextureLoader().loadAsync(base + 'people.webp'); map.flipY = false; map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    /* each level keeps only the corners it uses */
    const parts: THREE.BufferGeometry[][] = head.cast.map(c => c.lod.map(([start, count, first]) => { const seen = new Map<number, number>(), idx = new Uint16Array(count), l: number[] = []; for (let i = 0; i < count; i++) { const k = I[start + i]; let e = seen.get(k); if (e === undefined) { e = l.length; seen.set(k, e); l.push(first + k); } idx[i] = e; }
      const P = new Float32Array(l.length * 3), N = new Int8Array(l.length * 3), U = new Uint16Array(l.length * 2), B = new Uint8Array(l.length * 4), W = new Uint8Array(l.length * 4), K = new Uint8Array(l.length); l.forEach((k, i) => { const q = o + k * 24; for (let a = 0; a < 3; a++) { P[i * 3 + a] = v.getInt16(q + a * 2, true) / 30000; N[i * 3 + a] = v.getInt8(q + 8 + a); } K[i] = v.getUint8(q + 6); for (let a = 0; a < 2; a++) U[i * 2 + a] = v.getUint16(q + 12 + a * 2, true); for (let a = 0; a < 4; a++) { B[i * 4 + a] = v.getUint8(q + 16 + a); W[i * 4 + a] = v.getUint8(q + 20 + a); } });
      const g = new THREE.BufferGeometry(); for (const [name, a, s, norm] of [['position', P, 3, false], ['normal', N, 3, true], ['uv', U, 2, true], ['joint', B, 4, false], ['pull', W, 4, true], ['part', K, 1, false]] as const) g.setAttribute(name, new THREE.BufferAttribute(a, s, norm)); g.setIndex(new THREE.BufferAttribute(idx, 1)); return g; }));
    const all = parts.flat(), m = new THREE.MeshLambertMaterial({ map, alphaTest: .42, side: THREE.DoubleSide }), poses = { value: this.tex };
    m.onBeforeCompile = s => { s.uniforms.poses = poses;
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
uniform highp sampler2D poses; attribute vec4 joint; attribute vec4 pull; attribute float part; varying vec4 vTint; varying vec3 vRest;
mat4 poseOf( const in int who, const in int j ) { vec4 a = texelFetch( poses, ivec2( j * 3, who ), 0 ), b = texelFetch( poses, ivec2( j * 3 + 1, who ), 0 ), c = texelFetch( poses, ivec2( j * 3 + 2, who ), 0 ); return mat4( a.x, b.x, c.x, 0., a.y, b.y, c.y, 0., a.z, b.z, c.z, 0., a.w, b.w, c.w, 1. ); }`)
        .replace('#include <batching_vertex>', `int who = int( getIndirectIndex( gl_DrawID ) ); mat4 batchingMatrix = poseOf( who, int( joint.x ) ) * pull.x + poseOf( who, int( joint.y ) ) * pull.y; if ( pull.z > 0. ) batchingMatrix += poseOf( who, int( joint.z ) ) * pull.z; if ( pull.w > 0. ) batchingMatrix += poseOf( who, int( joint.w ) ) * pull.w; vTint = texelFetch( poses, ivec2( ${JOINTS * 3} + int( part ), who ), 0 ); vRest = position;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vTint; varying vec3 vRest; float grain( vec3 p ) { vec3 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f ); vec4 h = vec4( 0., 57., 113., 170. ); float n = dot( i, vec3( 1., 57., 113. ) ); vec4 a = fract( sin( n + h ) * 43758.5453 ), b = fract( sin( n + h + 1. ) * 43758.5453 ); vec4 c = mix( a, b, f.x ); return mix( mix( c.x, c.y, f.y ), mix( c.z, c.w, f.y ), f.z ); }`)
        .replace('#include <map_fragment>', `#include <map_fragment>
diffuseColor.rgb *= vTint.rgb; if ( vTint.a > 0. ) { float g = grain( vRest * 14. ) * .65 + grain( vRest * 37. ) * .35; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .13, .004, .004 ), smoothstep( 1. - vTint.a, 1.12 - vTint.a, g ) * .94 ); }`); };
    const mesh = new THREE.BatchedMesh(this.most, all.reduce((s, g) => s + g.attributes.position.count, 0), all.reduce((s, g) => s + g.index!.count, 0), m); mesh.frustumCulled = false; mesh.perObjectFrustumCulled = false; mesh.sortObjects = false; this.geo = parts.map(l => l.map(g => mesh.addGeometry(g))); for (let i = 0; i < this.most; i++) { mesh.addInstance(this.geo[0][0]); mesh.setVisibleAt(i, false); } this.cast = head.cast; this.parents = head.parents; this.mesh = mesh; }
  /** Colours of one person: skin, top, legs, hair, shoes, eyes. The fourth number is blood. */
  tint(i: number, c: THREE.Color[], blood: number) { const o = (i * WIDE + JOINTS * 3) * 4; for (let k = 0; k < 6; k++) { c[k].toArray(this.data, o + k * 4); this.data[o + k * 4 + 3] = k === 5 ? blood * .3 : blood; } }
  show(i: number, cast: number, lod: number, p: Pose) { const m = this.mesh!, g = this.geo[cast][lod]; if (this.shown[i] !== g) { if (this.shown[i] < 0) m.setVisibleAt(i, true); m.setGeometryIdAt(i, g); this.shown[i] = g; } this.data.set(p, i * WIDE * 4); }
  hide(i: number) { if (this.shown[i] < 0) return; this.mesh!.setVisibleAt(i, false); this.shown[i] = -1; }
  sent() { this.tex.needsUpdate = true; }
}
/** Turns joint angles into matrices. `a` holds three angles per joint: forward and back, turn, and sideways lean. */
const L = new Float32Array(12);
export function bend(out: Pose, c: Cast, parents: number[], a: Float32Array, x: number, y: number, z: number, h: number, tall: number, wide: number) {
  for (let b = 0; b < JOINTS; b++) {
    const [jx, jy, jz] = c.joints[b], p = parents[b], ax = a[b * 3], ay = a[b * 3 + 1] - (b ? 0 : h), az = a[b * 3 + 2], cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay), cz = Math.cos(az), sz = Math.sin(az);
    /* turn, then forward and back, then sideways */
    const r0 = cy * cz + sy * sx * sz, r1 = -cy * sz + sy * sx * cz, r2 = sy * cx, r3 = cx * sz, r4 = cx * cz, r5 = -sx, r6 = -sy * cz + cy * sx * sz, r7 = sy * sz + cy * sx * cz, r8 = cy * cx, o = b * 12;
    if (p < 0) { const W = tall * wide; for (const [i, q, s0, t] of [[0, 0, 1, x], [4, 1, 1, y + jy * tall], [8, 2, 1, z]] as const) { const u = q === 0 ? [r0, r1, r2] : q === 1 ? [r3, r4, r5] : [r6, r7, r8]; void s0; out[o + i] = u[0] * W; out[o + i + 1] = u[1] * tall; out[o + i + 2] = u[2] * W; out[o + i + 3] = t - (out[o + i] * jx + out[o + i + 1] * jy + out[o + i + 2] * jz); } continue; }
    L[0] = r0; L[1] = r1; L[2] = r2; L[3] = jx - (r0 * jx + r1 * jy + r2 * jz); L[4] = r3; L[5] = r4; L[6] = r5; L[7] = jy - (r3 * jx + r4 * jy + r5 * jz); L[8] = r6; L[9] = r7; L[10] = r8; L[11] = jz - (r6 * jx + r7 * jy + r8 * jz);
    const q = p * 12; for (let i = 0; i < 12; i += 4) { const m0 = out[q + i], m1 = out[q + i + 1], m2 = out[q + i + 2]; for (let k = 0; k < 4; k++) out[o + i + k] = m0 * L[k] + m1 * L[4 + k] + m2 * L[8 + k] + (k === 3 ? out[q + i + 3] : 0); }
  } return out;
}
/** Where a point of the resting body is in this pose, carried by joint b. */
export const point = (m: Pose, b: number, p: readonly number[], to: number[] | Float32Array, at = 0) => { const o = b * 12; for (let i = 0; i < 3; i++) to[at + i] = m[o + i * 4] * p[0] + m[o + i * 4 + 1] * p[1] + m[o + i * 4 + 2] * p[2] + m[o + i * 4 + 3]; };
/** Length of a full stride, two steps, as a share of body height, at `v` metres a second. People take longer steps as they go faster. */
export const stride = (v: number) => Math.min(1.35, .42 + .3 * v);
const ease = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, HEEL = .045, TOE = -.1;
/** Angles of a walk or a run at this point of the stride (0 to 2 pi) for a stride of `long` body heights. `run` goes to 1 for a run.
 *  The legs are worked out from the ground up: while a foot is down it moves back exactly as fast as the body moves on, so it stays where it was put. Hip and knee follow from that. */
export function gait(a: Float32Array, c: Cast, step: number, long: number, run: number) {
  const pace = Math.min(1.1, long / .8), cs = Math.cos(step), s2 = Math.sin(step); a.fill(0); a[J.root * 3 + 1] = -.07 * pace * cs; a[J.chest * 3 + 1] = .15 * pace * cs; a[J.chest * 3] = -.03 - run * .16; a[J.root * 3 + 2] = .025 * pace * s2; a[J.chest * 3 + 2] = -.03 * pace * s2; a[J.head * 3] = .02 + run * .12; a[J.head * 3 + 1] = -.08 * pace * cs;
  const down = .62 - .27 * run, front = long * down * (.42 - .02 * run), dip = .003 + long * (.02 + run * .02) + long * .017 * Math.cos(step * 2);
  for (const s of [0, 1]) { const t = (((step / (Math.PI * 2) + s * .5) % 1) + 1) % 1, hip = c.joints[J.thighL + s], knee = c.joints[J.shinL + s], foot = c.joints[J.footL + s], A = Math.hypot(hip[1] - knee[1], hip[2] - knee[2]), B = Math.hypot(knee[1] - foot[1], knee[2] - foot[2]);
    /* tilt of the foot: heel first, then flat, then up on the toes; in the air it comes level again */
    const land = .24 * (1 - run * .7), off = -.85 - run * .2, u = (t - down) / (1 - down), tilt = t < down ? land * (1 - ease(t / (down * .2))) + off * ease((t - down * .62) / (down * .38)) ** 1.4 : off * (1 - ease((u - .08) / .66)) + land * ease((u - .5) / .5);
    /* the point of the sole the foot turns on: the heel while the toes are up, the toes while the heel is */
    const at = (q: number, z: number, y: number): [number, number] => { const pz = q > 0 ? HEEL : TOE, C = Math.cos(q), S = Math.sin(q), dy = foot[1], dz = foot[2] - pz; return [z + pz + S * dy + C * dz, y + C * dy - S * dz]; };
    let z: number, y: number; if (t < down) [z, y] = at(tilt, -front + long * t, 0); else { /* through the air from where it left the ground to where it lands, starting and ending at the speed of the ground */
      const z0 = -front + long * down, z1 = -front, k = long * (1 - down), h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = 1 - h00, h11 = u ** 3 - u * u; [z, y] = at(tilt, h00 * z0 + h10 * k + h01 * z1 + h11 * k, (.035 + run * .09) * Math.sin(Math.PI * u ** .75) ** 2); }
    /* two straight bones from hip to ankle, knee forward */
    const hy = hip[1] - dip - y, hz = z - hip[2], D = Math.min(Math.hypot(hy, hz), (A + B) * .9995), aim = Math.atan2(-hz, hy), k1 = Math.acos(Math.max(-1, Math.min(1, (A * A + D * D - B * B) / (2 * A * D)))), k2 = Math.acos(Math.max(-1, Math.min(1, (A * A + B * B - D * D) / (2 * A * B)))), rest = Math.atan2(hip[2] - knee[2], hip[1] - knee[1]), shin = Math.atan2(knee[2] - foot[2], knee[1] - foot[1]), th = aim + k1, sh = th - (Math.PI - k2);
    a[(J.thighL + s) * 3] = th - rest; a[(J.shinL + s) * 3] = sh - shin - (th - rest); a[(J.footL + s) * 3] = tilt - (sh - shin);
    const w = Math.cos(t * Math.PI * 2); a[(J.armL + s) * 3] = -(.36 + run * .35) * pace * w + run * .1; a[(J.foreL + s) * 3] = .22 + .16 * pace * Math.max(0, -w) + run * 1.25; a[(J.armL + s) * 3 + 2] = (s ? 1 : -1) * run * .1; }
}
/** Someone standing: weight on one leg, breathing, now and then a phone in the hand. */
export function stand(a: Float32Array, step: number, phone: boolean, left: boolean) { a.fill(0); const k = left ? 1 : -1, b = Math.sin(step * .9) * .012, w = Math.sin(step * .23) * .5 + .5; a[J.root * 3 + 2] = .035 * k * w; a[J.chest * 3 + 2] = -.05 * k * w; a[J.chest * 3] = b; for (const s of [0, 1]) { const off = (s === 1) === left; a[(J.thighL + s) * 3 + 2] = -.035 * k * w; a[(J.thighL + s) * 3] = off ? .1 * w : 0; a[(J.shinL + s) * 3] = off ? -.2 * w : -.02; a[(J.footL + s) * 3] = off ? .1 * w : .02; a[(J.armL + s) * 3] = .03 + b; a[(J.foreL + s) * 3] = .2; } if (phone) { a[J.armR * 3] = .3; a[J.foreR * 3] = 1.75; a[J.foreR * 3 + 1] = .35; a[J.head * 3] = -.34; a[J.head * 3 + 1] = -.12; } else a[J.head * 3 + 1] = Math.sin(step * .31) * .45; }
/** How far the lower foot is from the ground, so that nobody floats or sinks. */
const F = [0, 0, 0]; export function sole(m: Pose, c: Cast): number { let low = 1e9; for (const s of [0, 1]) { const j = c.joints[J.footL + s]; for (const dz of [.045, -.115]) { point(m, J.footL + s, [j[0], 0, dz], F); low = Math.min(low, F[1]); } } return low; }
