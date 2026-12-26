/** Harbour water: two sets of ripples drifting apart, the sky mirrored at a shallow angle, and glints under the sun. The wave pattern is made up. */
import * as THREE from 'three';
export function water(time: { value: number }) {
  const m = new THREE.MeshLambertMaterial({ color: 0x2f6473, depthWrite: false });
  m.onBeforeCompile = s => { s.uniforms.wave = time; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSea;').replace('#include <project_vertex>', '#include <project_vertex>\nvSea = ( modelMatrix * vec4( transformed, 1. ) ).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vSea; uniform float wave;
float rnd( vec2 p ) { return fract( sin( dot( mod( p, 289. ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
vec3 swell( vec2 p ) { vec2 i = floor( p ), f = fract( p ), u = f * f * ( 3. - 2. * f ), d = 6. * f * ( 1. - f ); float a = rnd( i ), b = rnd( i + vec2( 1., 0. ) ), c = rnd( i + vec2( 0., 1. ) ), e = rnd( i + 1. ); return vec3( a + ( b - a ) * u.x + ( c - a ) * u.y + ( a - b - c + e ) * u.x * u.y, d * ( vec2( b - a, c - a ) + ( a - b - c + e ) * u.yx ) ); }`)
      .replace('#include <opaque_fragment>', `
vec3 eye = cameraPosition - vSea; float far = length( eye ); eye /= far; vec2 q = vSea.xz; float calm = 1. / ( 1. + far * .006 );
vec3 w1 = swell( q * .11 + vec2( wave * .16, wave * .07 ) ), w2 = swell( q * vec2( .42, .33 ) + vec2( - wave * .34, wave * .26 ) ), w3 = swell( q * 1.3 + vec2( wave * .5, - wave * .7 ) );
vec2 tilt = ( w1.yz * .10 + w2.yz * .13 + w3.yz * .09 * calm ) * mix( .35, 1., calm ); vec3 up = normalize( vec3( - tilt.x, 1., - tilt.y ) );
float shallow = .03 + .97 * pow( 1. - max( dot( up, eye ), 0. ), 5. ); vec3 back = reflect( - eye, up ); vec3 air = mix( vec3( .60, .72, .80 ), vec3( .16, .36, .62 ), smoothstep( .0, .55, back.y ) ); air = mix( air, fogColor * 1.1, max( airSky.x, airSky.y ) );
outgoingLight = outgoingLight * ( .86 + .28 * w1.x ) * .82; outgoingLight = mix( outgoingLight, air, min( shallow, .72 ) ); outgoingLight += vec3( 1., .86, .66 ) * pow( max( dot( back, normalize( vec3( - 230., 350., 230. ) ) ), 0. ), 260. ) * 1.4 * ( 1. - max( airSky.x, airSky.y ) );
#include <opaque_fragment>`); };
  return m;
}
