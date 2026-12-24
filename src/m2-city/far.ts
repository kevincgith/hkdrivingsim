import * as THREE from 'three'; import { TILE } from '../config/areas'; import { get } from './store';
/** Haze thickens evenly with distance, so hills and towers fade slowly into the sky and do not end at a white wall. `far` on the scene's fog is the distance at which about two thirds of a colour is gone. */
THREE.ShaderChunk.fog_fragment = '#ifdef USE_FOG\n\tfloat fogFactor = 1. - exp( - max( 0., vFogDepth - fogNear ) / fogFar );\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif';
const M = 128, CH = 30, SEE = 9500;
/** The city and hills beyond the squares that are loaded: one box for each tall building and a coarse ground. Any square that has loaded cuts itself out of this picture. */
export class Far {
  group = new THREE.Group(); private mask = new THREE.DataTexture(new Uint8Array(M * M), M, M, THREE.RedFormat); private parts = new Map<string, THREE.Group>(); private boxes = new Map<string, number[]>();
  private d: { X0: number; Z0: number; C: number; W: number; H: number; hs: Int16Array; b: Int16Array; kind: Uint8Array } | null = null; private ground: THREE.Material; private tower: THREE.Material; private cube: THREE.BufferGeometry; private lx = 1e9; private lz = 1e9;
  constructor(base: string) {
    this.mask.magFilter = this.mask.minFilter = THREE.NearestFilter; this.mask.needsUpdate = true;
    const cut = (m: THREE.Material, vert: string, frag: string) => { m.onBeforeCompile = s => { s.uniforms.near = { value: this.mask }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying vec3 vWall;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvec4 at4 = vec4( position, 1. );\n#ifdef USE_INSTANCING\nat4 = instanceMatrix * at4;\n#endif\nvAt = ( modelMatrix * at4 ).xyz; vWall = vec3( 0. ); ${vert}`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying vec3 vWall; uniform sampler2D near;').replace('#include <color_fragment>', `if ( texelFetch( near, ivec2( floor( vAt.xz / ${TILE}. ) ) + ${M / 2}, 0 ).r > .5 ) discard;\n#include <color_fragment>\n${frag}`); }; return m; };
    this.ground = cut(new THREE.MeshLambertMaterial({ vertexColors: true }), '', 'float patchy = sin( vAt.x * .021 + sin( vAt.z * .017 ) * 2. ) * sin( vAt.z * .026 + sin( vAt.x * .013 ) * 2. ); diffuseColor.rgb *= 1. + patchy * .09;');
    // Rows of windows, which blend into one tone once they are too small to see.
    this.tower = cut(new THREE.MeshLambertMaterial(), 'vec3 size = vec3( length( instanceMatrix[0] ), length( instanceMatrix[1] ), length( instanceMatrix[2] ) ); vWall = vec3( ( abs( normal.x ) > .5 ? position.z * size.z : position.x * size.x ) / 3.4, ( position.y * size.y ) / 3.1, abs( normal.y ) > .5 ? 0. : 1. );',
      'float fine = clamp( 1.4 - 1.6 * max( fwidth( vWall.x ), fwidth( vWall.y ) ), 0., 1. ), pane = step( .3, fract( vWall.x ) ) * step( .42, fract( vWall.y ) ); diffuseColor.rgb *= mix( .8, 1. - .5 * mix( .4, pane, fine ), vWall.z );');
    this.cube = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0); { const i = [...this.cube.index!.array]; this.cube.setIndex(i.slice(0, 18).concat(i.slice(24))); } // no underside
    get(base + 'far.bin').then(r => { if (!r.ok) throw 0; return new Response(r.body!.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }).then(b => {
      const [X0, Z0, C, W, H, n] = new Int32Array(b, 0, 6), hs = new Int16Array(b, 24, W * H), bx = new Int16Array(b, 24 + W * H * 2, n * 7), kind = new Uint8Array(b, 24 + W * H * 2 + n * 14, W * H); this.d = { X0, Z0, C, W, H, hs, b: bx, kind };
      for (let i = 0; i < n; i++) { const k = `${Math.floor((bx[i * 7] - X0) / C / CH)}_${Math.floor((bx[i * 7 + 1] - Z0) / C / CH)}`, l = this.boxes.get(k); if (l) l.push(i); else this.boxes.set(k, [i]); } this.lx = 1e9; }).catch(() => {});
  }
  /** Marks which squares are drawn in full. */
  cut(keys: Iterable<string>) { const a = this.mask.image.data as Uint8Array; a.fill(0); for (const k of keys) { const [i, j] = k.split('_').map(Number); a[(j + M / 2) * M + i + M / 2] = 255; } this.mask.needsUpdate = true; }
  update(x: number, z: number) {
    const d = this.d; if (!d || Math.hypot(x - this.lx, z - this.lz) < 250) return; this.lx = x; this.lz = z; const S = d.C * CH, want = new Set<string>();
    for (let i = Math.floor((x - SEE - d.X0) / S); i <= (x + SEE - d.X0) / S; i++) for (let j = Math.floor((z - SEE - d.Z0) / S); j <= (z + SEE - d.Z0) / S; j++) if (i >= 0 && j >= 0 && (i + 1) * CH < d.W && (j + 1) * CH < d.H && Math.hypot(d.X0 + (i + .5) * S - x, d.Z0 + (j + .5) * S - z) < SEE) { const k = `${i}_${j}`; want.add(k); if (!this.parts.has(k)) { const g = this.make(i, j); this.parts.set(k, g); this.group.add(g); } }
    for (const [k, g] of this.parts) if (!want.has(k)) { g.children.forEach(o => { if (o instanceof THREE.InstancedMesh) o.dispose(); else (o as THREE.Mesh).geometry.dispose(); }); this.group.remove(g); this.parts.delete(k); }
  }
  private make(I: number, J: number) {
    const { X0, Z0, C, W, hs, b, kind } = this.d!, g = new THREE.Group(), n = CH + 1, p = new Float32Array(n * n * 3), c = new Float32Array(n * n * 3), ix: number[] = [], h = (i: number, j: number) => { const v = hs[Math.max(0, j) * W + Math.max(0, i)]; return v === -60 ? -14 : v / 10 - 2.5; };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = I * CH + i, e = J * CH + j, k = (j * n + i) * 3, y = h(a, e), t = (((a * 7919) ^ (e * 104729)) & 15) / 15, G = kind[e * W + a]; p[k] = X0 + a * C; p[k + 1] = y; p[k + 2] = Z0 + e * C; const q = G ? [.135 + t * .03, .215 + t * .04, .09 + t * .02] : [.2 + t * .05, .205 + t * .05, .2 + t * .05]; c.set(q, k); if (i < CH && j < CH) { const s = j * n + i; if (Math.max(y, h(a + 1, e), h(a, e + 1), h(a + 1, e + 1)) > -10) ix.push(s, s + n, s + 1, s + 1, s + n, s + n + 1); } }
    if (ix.length) { const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(p, 3)); G.setAttribute('color', new THREE.BufferAttribute(c, 3)); G.setIndex(ix); G.computeVertexNormals(); const m = new THREE.Mesh(G, this.ground); m.layers.set(1); g.add(m); }
    const l = this.boxes.get(`${I}_${J}`); if (l) { const m = new THREE.InstancedMesh(this.cube, this.tower, l.length), T = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), col = new THREE.Color(), PAL = [0xcfcac0, 0xc3c7ca, 0xd0c6b6, 0xc6bfba, 0xbcc2ba, 0xd8d6d0, 0x93a6b3, 0x7d94a4]; l.forEach((i, k) => { const o = i * 7, r = (b[o] * 31 + b[o + 1] * 17) >>> 0; m.setMatrixAt(k, T.compose(new THREE.Vector3(b[o], b[o + 5], b[o + 1]), Q.setFromAxisAngle(Y, -b[o + 4] * Math.PI / 180), new THREE.Vector3(b[o + 2], b[o + 6] - b[o + 5], b[o + 3]))); m.setColorAt(k, col.set(PAL[r % (b[o + 6] - b[o + 5] > 110 ? 8 : 6)]).multiplyScalar(.86 + (r % 7) * .02)); }); m.computeBoundingSphere(); m.layers.set(1); g.add(m); }
    g.traverse(o => { o.matrixAutoUpdate = false; }); return g;
  }
}
