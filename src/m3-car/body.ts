/** The car: a small five-door hatchback, shaped from cross-sections. Children marked "only" show from the driver's seat alone. */
import { softShadow } from '../m2-city/textures';
import * as THREE from 'three';
/** Joins rounded cross-sections [z, half width at the bottom, half width at the top, bottom, top] into one smooth skin. */
export function loft(st: number[][], power = 5, seg = 28): THREE.BufferGeometry {
  const p: number[] = [], i: number[] = [], n = st.length;
  for (const [z, wb, wt, y0, y1] of st) for (let k = 0; k < seg; k++) { const a = (k + .5) / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), X = Math.sign(c) * Math.abs(c) ** (2 / power), Y = Math.sign(s) * Math.abs(s) ** (2 / power), t = (Y + 1) / 2; p.push(X * (wb + (wt - wb) * t), y0 + (y1 - y0) * t, z); }
  for (let j = 0; j < n - 1; j++) for (let k = 0; k < seg; k++) { const a = j * seg + k, b = j * seg + (k + 1) % seg; i.push(a, b, a + seg, b, b + seg, a + seg); }
  for (const [j, f] of [[0, 1], [n - 1, 0]]) { const [z, , , y0, y1] = st[j], c = p.length / 3; p.push(0, (y0 + y1) / 2, z); for (let k = 0; k < seg; k++) { const a = j * seg + k, b = j * seg + (k + 1) % seg; if (f) i.push(c, b, a); else i.push(c, a, b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(i); g.computeVertexNormals(); return g;
}
function plate(yellow: boolean) { const c = document.createElement('canvas'); c.width = 256; c.height = 56; const g = c.getContext('2d')!; g.fillStyle = yellow ? '#f2c81e' : '#f4f4f0'; g.fillRect(0, 0, 256, 56); g.fillStyle = '#111'; g.font = 'bold 46px Arial'; g.textAlign = 'center'; g.fillText('HK 852', 128, 45); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshLambertMaterial({ map: t }); }
export function makeCar() {
  const group = new THREE.Group(), paint = new THREE.MeshPhongMaterial({ color: 0x9c1a1f, specular: 0x4a4a4a, shininess: 50 }), glass = new THREE.MeshPhongMaterial({ color: 0x141b21, specular: 0x39434b, shininess: 90 }), black = new THREE.MeshLambertMaterial({ color: 0x17191b }), metal = new THREE.MeshPhongMaterial({ color: 0xa9adb2, specular: 0xffffff, shininess: 60 });
  const add = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0, inside = false, only = false) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.userData = { inside, only }; group.add(o); return o; }, box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
  add(new THREE.PlaneGeometry(2.3, 4.7).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: softShadow(), transparent: true, depthWrite: false }), 0, .05);
  const Y = .62; add(loft([[-2.02, .62, .56, .34, .56], [-1.96, .76, .68, .28, .68], [-1.75, .84, .77, .24, .78], [-1.2, .87, .81, .22, .87], [-.6, .88, .83, .22, .93], [.4, .88, .84, .22, .95], [1.3, .88, .84, .22, .97], [1.75, .86, .82, .26, .97], [1.95, .8, .77, .32, .93], [2.02, .68, .66, .4, .84]].map(s => [s[0], s[1], s[2], s[3] - Y, s[4] - Y])), paint, 0, Y);
  add(loft([[-.92, .72, .7, .84, .9], [-.6, .77, .69, .85, 1.12], [-.2, .79, .65, .85, 1.38], [.2, .79, .64, .85, 1.44], [1, .79, .64, .85, 1.44], [1.45, .78, .63, .85, 1.38], [1.74, .77, .64, .85, 1.12], [1.88, .75, .7, .85, .95]], 7), glass);
  add(loft([[-.24, .56, .5, 1.39, 1.41], [-.1, .63, .57, 1.4, 1.46], [.4, .645, .58, 1.42, 1.49], [1.1, .645, .58, 1.42, 1.48], [1.5, .63, .56, 1.37, 1.44], [1.6, .57, .5, 1.36, 1.39]], 6), paint);
  const bar = (a: number[], b: number[], r: number, m: THREE.Material) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), o = add(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 6), m); o.position.copy(A).add(B).multiplyScalar(.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); };
  const lampR = new THREE.MeshLambertMaterial({ color: 0xb01212, emissive: 0x500404 }), lampF = new THREE.MeshPhongMaterial({ color: 0xe9eef2, specular: 0xffffff, shininess: 120, emissive: 0x333333 });
  for (const s of [-1, 1]) {
    bar([.75 * s, .9, -.86], [.62 * s, 1.41, -.16], .035, paint); bar([.79 * s, .92, .45], [.65 * s, 1.43, .45], .03, black); bar([.77 * s, .92, 1.72], [.62 * s, 1.42, 1.42], .07, paint);
    const L = add(box(.3, .24, .12), lampR, .66 * s, .78, 1.93); L.rotation.y = .35 * s; const F = add(box(.34, .13, .16), lampF, .6 * s, .63, -1.89); F.rotation.y = -.35 * s;
    add(box(.2, .13, .1), paint, .94 * s, .99, -.55); add(box(.012, .5, .012), black, .885 * s, .66, .45); add(box(.02, .03, .16), metal, .885 * s, .82, .28);
    for (const z of [-1.28, 1.26]) { add(new THREE.CylinderGeometry(.37, .37, .1, 24).rotateZ(Math.PI / 2), black, .845 * s, .36, z); add(new THREE.CylinderGeometry(.32, .32, .2, 24).rotateZ(Math.PI / 2), black, .8 * s, .32, z); add(new THREE.CylinderGeometry(.2, .2, .02, 12).rotateZ(Math.PI / 2), metal, .905 * s, .32, z); }
  }
  add(box(1.3, .16, .06), black, 0, .36, 2.0); add(box(1.05, .14, .06), black, 0, .42, -2.0); add(box(.52, .115, .02), plate(true), 0, .6, 2.03); const front = add(box(.52, .115, .02), plate(false), 0, .5, -2.045); front.rotation.y = Math.PI; add(box(.9, .02, .02), black, 0, .95, 1.93);
  add(box(1.62, .1, 1.15), paint, 0, .74, -1.5, true, true); add(box(1.76, .14, .5), black, 0, .72, -.8, true, true);
  const wheel = new THREE.Group(); wheel.add(new THREE.Mesh(new THREE.TorusGeometry(.18, .018, 8, 28), black), new THREE.Mesh(box(.34, .035, .02), black)); const hold = new THREE.Group(); hold.position.set(.36, .76, -.72); hold.rotation.x = -.35; hold.add(wheel); hold.userData = { inside: true, only: true }; group.add(hold); return { group, wheel };
}
