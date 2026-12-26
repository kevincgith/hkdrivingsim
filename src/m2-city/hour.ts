/** Time of day and rain. Everything the sun lights goes through one shared piece of drawing code, so night costs the same everywhere:
 * all street lamps around the car are painted into one small picture seen from above, and each surface looks up its light there, however many lamps there are. */
import * as THREE from 'three'; import type { City } from './city';
export type Hour = 'day' | 'dusk' | 'night';
const N = 256, SIDE = 400, REACH = 24;
/** Shared by every material: the lamp picture, where it lies (left, top, 1 / side, height at half scale), how dark, how wet and how far into a tunnel, and the player's headlights. */
const share = { airMap: { value: new THREE.DataTexture(new Uint8Array(N * N * 4), N, N) }, airBox: { value: new Float32Array([0, 0, 1 / SIDE, 0]) }, airSky: { value: new Float32Array([0, 0, 0, 0]) }, airCar: { value: new Float32Array([0, 0, 0, 0]) }, airWay: { value: new Float32Array([0, -1, 0, 0]) } };
export const air = share; air.airMap.value.magFilter = air.airMap.value.minFilter = THREE.LinearFilter;
// three.js copies these values for each material. Handing over the originals instead means one change reaches all of them.
const copy = THREE.UniformsUtils.clone; THREE.UniformsUtils.clone = ((u: Record<string, unknown>) => { const o = copy(u as never) as Record<string, unknown>; if (u.airMap) Object.assign(o, share); return o; }) as typeof copy;
for (const k of ['lambert', 'phong', 'standard', 'physical'] as const) Object.assign(THREE.ShaderLib[k].uniforms, share);
const C = THREE.ShaderChunk;
C.lights_pars_begin = `uniform sampler2D airMap; uniform vec4 airBox, airSky, airCar, airWay;
float airRoll( vec2 p ) { return fract( sin( dot( mod( p, 289. ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
float airSoft( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f *= f * ( 3. - 2. * f ); return mix( mix( airRoll( i ), airRoll( i + vec2( 1., 0. ) ), f.x ), mix( airRoll( i + vec2( 0., 1. ) ), airRoll( i + 1. ), f.x ), f.y ); }
/* Height above the street the nearest lamp stands on. */
float airHigh( vec3 at ) { return at.y - airBox.w - ( texture2D( airMap, ( at.xz - airBox.xy ) * airBox.z ).a * 255. - 128. ) * .5; }
/* Rooms with the light on, about one in five. The picture gives no clue which, so it is a guess. */
vec3 airRoom( vec2 id ) { float r = airRoll( id ); float k = airRoll( id + 5.7 ); return r < .78 ? vec3( .012, .013, .016 ) : mix( vec3( 1., .62, .3 ), vec3( .8, .9, 1. ), step( .91, r ) * .8 ) * ( .16 + .84 * k * k ); }
` + C.lights_pars_begin;
C.emissivemap_fragment = `#ifdef USE_EMISSIVEMAP\n\ttotalEmissiveRadiance *= texture2D( emissiveMap, vEmissiveMapUv ).rgb * ( 1. - .8 * airSky.x );\n#endif`;
C.lights_fragment_end += `
if ( airSky.x + airSky.y > 0. ) {
	vec3 airAt = cameraPosition + ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz, airUp = inverseTransformDirection( normal, viewMatrix );
	vec2 airQ = ( airAt.xz - airBox.xy ) * airBox.z; float airIn = smoothstep( .5, .42, max( abs( airQ.x - .5 ), abs( airQ.y - .5 ) ) ), airH = airHigh( airAt );
	vec3 airLit = mix( vec3( .1, .075, .045 ) * step( .7, airUp.y ), texture2D( airMap, airQ ).rgb * 1.6 * smoothstep( -3., -1., airH ) * ( 1. - smoothstep( 4., 15., airH ) ) * ( airUp.y > 0. ? .4 + .6 * airUp.y : .4 + .3 * airUp.y ), airIn );
	if ( airCar.w > 0. ) { vec3 d = airAt - airCar.xyz; float f = dot( d.xz, airWay.xy ), s = dot( d.xz, vec2( - airWay.y, airWay.x ) ), w = 1.1 + max( f, 0. ) * .3;
		airLit += vec3( 1., .95, .84 ) * airCar.w * 2.6 * smoothstep( .1, 3., f ) * exp( - s * s / ( w * w ) ) / ( 1. + f * f / 260. ) * ( 1. - .85 * smoothstep( .1, .9, d.y - airWay.z * f ) ) * ( .45 + .55 * max( airUp.y, - dot( airUp.xz, airWay.xy ) ) ); }
	reflectedLight.directDiffuse += diffuseColor.rgb * airLit * airSky.x;
	if ( airSky.y > 0. && airUp.y > .8 ) {
		vec3 eye = normalize( airAt - cameraPosition ); float pool = smoothstep( .35, .75, airSoft( airAt.xz * .23 ) * .6 + airSoft( airAt.xz * .9 ) * .4 ), wet = airSky.y * smoothstep( .8, .97, airUp.y ) * ( 1. - smoothstep( .0, .03, diffuseColor.g - diffuseColor.r ) ), rise = max( - eye.y, .035 );
		reflectedLight.directDiffuse *= 1. - .42 * wet; reflectedLight.indirectDiffuse *= 1. - .42 * wet;
		float mirror = ( .03 + .97 * pow( 1. - rise, 5. ) ) * mix( .35, .95, pool ) * wet; vec3 seen = vec3( 0. );
		for ( int k = 0; k < 3; k ++ ) { vec2 p = airAt.xz + eye.xz / rise * ( 3. + float( k ) * 3. ); vec3 l = texture2D( airMap, ( p - airBox.xy ) * airBox.z ).rgb; seen += l * step( length( p - airAt.xz ), 130. ); }
		#ifdef USE_FOG
			seen = seen * 1.5 * airSky.x + fogColor * .75;
		#endif
		reflectedLight.directDiffuse += seen * mirror;
	}
}`;
/** What each time of day looks like: how dark, light from above and below, sun or moon, haze, and the colours of the sky from top to horizon. */
const LOOK: Record<Hour, { dark: number; hemi: [number, number, number]; sun: [number, number]; haze: number; see: number; sky: [number, string][]; cloud: number }> = {
  day: { dark: 0, hemi: [0xd2dae4, 0x968d80, 2.15], sun: [0xffeedc, 4.75], haze: 0xcfdde8, see: 3600, sky: [], cloud: 1 },
  dusk: { dark: .7, hemi: [0x8d93b8, 0x8a6a58, .95], sun: [0xffa15c, .9], haze: 0xb58a7c, see: 3000, sky: [[0, '#1d2f5c'], [.2, '#3f4f86'], [.36, '#8a6f92'], [.45, '#d18f78'], [.495, '#b58a7c']], cloud: .5 },
  night: { dark: 1, hemi: [0x55628a, 0x6b5644, .34], sun: [0x9fb4e6, .16], haze: 0x1c2130, see: 2600, sky: [[0, '#05080f'], [.25, '#0a1020'], [.4, '#131a2b'], [.495, '#1c2130']], cloud: .1 } };
export class Weather {
  hour: Hour = 'day'; rain = false; private skies = new Map<string, HTMLCanvasElement>(); private at = { x: 1e9, z: 1e9, y: 0, v: -1, t: 0 }; private clock = 0; private wet = 0;
  private hemi: THREE.HemisphereLight; private sun: THREE.DirectionalLight; private drops: THREE.LineSegments; private glow: THREE.Points; private heads: number[] = []; private time = { value: 0 };
  constructor(private scene: THREE.Scene, private city: City) {
    this.hemi = scene.children.find(o => o instanceof THREE.HemisphereLight) as THREE.HemisphereLight; this.sun = scene.children.find(o => o instanceof THREE.DirectionalLight) as THREE.DirectionalLight; this.skies.set('day0', (scene.background as THREE.Texture).image as HTMLCanvasElement);
    // Rain: short streaks in a box that travels with the camera. Each falls at its own speed and starts again at the top.
    const n = 4200, p = new Float32Array(n * 6), e = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const a = [Math.random(), Math.random(), Math.random()]; p.set(a, i * 6); p.set(a, i * 6 + 3); e[i * 2 + 1] = 1; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('tail', new THREE.BufferAttribute(e, 1));
    this.drops = new THREE.LineSegments(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { time: this.time, tone: { value: new THREE.Color() } }, vertexShader: 'attribute float tail; uniform float time; varying float vA; void main() { vec3 box = vec3( 34., 18., 34. ), c = cameraPosition, p = position * box; p.y -= time * ( 15. + 5. * position.x ); p.x += p.y * .06; p = mod( p - c, box ) - box * .5; vA = ( 1. - tail ) * smoothstep( 1., 3., length( p ) ) * ( 1. - smoothstep( 10., 17., length( p.xz ) ) ); p += c; p.y += tail * .55; p.x += tail * .033; gl_Position = projectionMatrix * viewMatrix * vec4( p, 1. ); }', fragmentShader: 'uniform vec3 tone; varying float vA; void main() { gl_FragColor = vec4( tone, .7 * vA ); }' }));
    // Glowing lamp heads, and the lights of other vehicles.
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(new Float32Array(1500 * 3), 3)); G.setAttribute('tint', new THREE.BufferAttribute(new Float32Array(1500 * 4), 4));
    this.glow = new THREE.Points(G, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'attribute vec4 tint; varying vec3 vT; void main() { vec4 p = modelViewMatrix * vec4( position, 1. ); vT = tint.rgb * exp( p.z / 420. ); gl_Position = projectionMatrix * p; gl_PointSize = clamp( tint.w * 900. / - p.z, 2., 90. ); }', fragmentShader: 'varying vec3 vT; void main() { float d = length( gl_PointCoord - .5 ) * 2.; if ( d > 1. ) discard; float a = 1. - d; gl_FragColor = vec4( vT * ( a * a * .55 + smoothstep( .72, .9, a ) ), 1. ); }' }));
    for (const o of [this.drops, this.glow]) { o.frustumCulled = false; o.visible = false; scene.add(o); }
  }
  set(hour: Hour, rain: boolean) {
    if (hour === this.hour && rain === this.rain) return; this.hour = hour; this.rain = rain; const L = LOOK[hour], tex = this.scene.background as THREE.Texture, fog = this.scene.fog as THREE.Fog, grey = new THREE.Color(hour === 'day' ? 0xaab2b8 : hour === 'dusk' ? 0x6f6a74 : 0x20242e), haze = rain ? grey : new THREE.Color(L.haze), k = hour + +rain;
    let c = this.skies.get(k); if (!c) { c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d')!, q = g.createLinearGradient(0, 0, 0, 256), hz = '#' + haze.getHexString(); if (rain) { const top = '#' + haze.clone().multiplyScalar(.62).getHexString(); q.addColorStop(0, top); q.addColorStop(.36, top); } else for (const [s, v] of L.sky) q.addColorStop(s, v); q.addColorStop(.495, hz); q.addColorStop(1, hz); g.fillStyle = q; g.fillRect(0, 0, 512, 256); this.skies.set(k, c); }
    // The cars mirror the same picture, so it is swapped inside one texture and everything made from the old one is thrown away.
    tex.dispose(); tex.image = c; tex.needsUpdate = true; tex.needsPMREMUpdate = true; fog.color.copy(haze); fog.far = rain ? L.see * .3 : L.see;
    this.hemi.color.set(L.hemi[0]); this.hemi.groundColor.set(L.hemi[1]); this.sun.color.set(L.sun[0]); this.city.light(L.hemi[2] / LOOK.day.hemi[2] * (rain && hour === 'day' ? .95 : 1), L.sun[1] / LOOK.day.sun[1] * (rain ? .16 : 1));
    air.airSky.value[0] = L.dark; this.glow.visible = L.dark > 0; this.drops.visible = rain; ((this.drops.material as THREE.ShaderMaterial).uniforms.tone.value as THREE.Color).set(hour === 'day' ? 0xe4eaee : 0x8f98a8); this.at.v = -1;
  }
  /** Paints the lamps around the car, seen from above. Only when the car has gone some way or the street has changed. */
  private paint(x: number, y: number, z: number) {
    const a = this.at, v = this.city.version; if (Math.hypot(x - a.x, z - a.z) < 45 && Math.abs(y - a.y) < 4 && (v === a.v || this.clock - a.t < .6)) return; const S = SIDE / N, x0 = Math.floor((x - SIDE / 2) / S) * S, z0 = Math.floor((z - SIDE / 2) / S) * S, D = air.airMap.value.image.data as Uint8Array, L = new Float32Array(N * N * 3), H = new Float32Array(N * N).fill(NaN); this.at = { x, y, z, v, t: this.clock }; this.heads = [];
    // The level nearest the car wins where one road crosses above another.
    const l = [...this.city.posts(x, z, SIDE / 2 + REACH)].sort((p, q) => Math.abs(p[1] - y) - Math.abs(q[1] - y));
    for (const [px, py, pz, hx, hy, hz] of l) { const tall = Math.max(4, hy - py), warm = (Math.abs(Math.round(px * 7 + pz * 13)) % 10) / 10, tint = [1, .74 + .12 * warm, .42 + .3 * warm], far = hy - py > 7 ? 1 : .6; this.heads.push(hx, hy, hz, ...tint, .8 * far);
      const cx = (hx - x0) / S, cz = (hz - z0) / S, R = REACH / S; for (let j = Math.max(0, Math.ceil(cz - R)); j <= Math.min(N - 1, cz + R); j++) for (let i = Math.max(0, Math.ceil(cx - R)); i <= Math.min(N - 1, cx + R); i++) { const d = Math.hypot(i - cx, j - cz) * S; if (d > REACH) continue; const k = j * N + i, e = 1 - d / REACH, f = far * .62 * e / Math.pow(1 + (d / tall) ** 2, 1.5); if (isNaN(H[k])) H[k] = py; else if (Math.abs(H[k] - py) > 3.5) continue; for (let c = 0; c < 3; c++) L[k * 3 + c] += f * tint[c]; } }
    for (let k = 0; k < N * N; k++) { for (let c = 0; c < 3; c++) D[k * 4 + c] = Math.min(255, L[k * 3 + c] * 255); D[k * 4 + 3] = isNaN(H[k]) ? 128 : Math.max(0, Math.min(255, Math.round((H[k] - y) * 2 + 128))); }
    air.airMap.value.needsUpdate = true; air.airBox.value.set([x0 - S / 2, z0 - S / 2, 1 / SIDE, y]);
  }
  /** Once a frame: the car (with its height, heading and slope), whether its lamps shine, how far inside a tunnel it is, and the other vehicles' lamps as x, y, z, red, green, blue, size. */
  update(dt: number, car: { x: number; y: number; z: number; fx: number; fz: number; pitch: number }, cave: number, others: number[]) {
    this.clock += dt; this.time.value = this.clock % 3600; this.wet += ((this.rain ? 1 : 0) - this.wet) * Math.min(1, dt * 3 + (this.wet < .01 ? 1 : 0)); if (!this.rain && this.wet < .02) this.wet = 0; air.airSky.value[1] = this.wet * (1 - cave); air.airSky.value[2] = cave; this.drops.visible = this.rain && cave < .5; this.paint(car.x, car.y, car.z); /* by day as well: shopfronts need the height of the street */ if (!air.airSky.value[0]) { air.airCar.value[3] = 0; return; }
    air.airCar.value.set([car.x + car.fx * 1.7, car.y + .65, car.z + car.fz * 1.7, 1]); air.airWay.value.set([car.fx, car.fz, Math.tan(car.pitch), 0]);
    const G = this.glow.geometry, P = G.attributes.position as THREE.BufferAttribute, T = G.attributes.tint as THREE.BufferAttribute; let n = 0; for (const l of [others, this.heads]) for (let i = 0; i < l.length && n < 1500; i += 7, n++) { P.setXYZ(n, l[i], l[i + 1], l[i + 2]); T.setXYZW(n, l[i + 3], l[i + 4], l[i + 5], l[i + 6]); } G.setDrawRange(0, n); P.needsUpdate = T.needsUpdate = true;
  }
}
