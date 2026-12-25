/** Damage on the player's car. The graphics card bends the body around each place that was hit, so nothing is stored but a short list. */
import * as THREE from 'three';
/** Where the car was hit: place on the body (right, ahead), the way the push went, and how hard in m/s. */
export interface Mark { x: number; f: number; nx: number; nf: number; hard: number }
const N = 12;
export class Dents {
  private at = Array.from({ length: N }, () => new THREE.Vector4(0, 0, 0, 0)); private by = Array.from({ length: N }, () => new THREE.Vector4(0, 0, 0, 0)); private crack = new THREE.Vector4(0, 0, 0, 0); private n = 0;
  clear() { for (const v of [...this.at, ...this.by, this.crack]) v.set(0, 0, 0, 0); this.n = 0; }
  /** A second hit in the same place deepens the dent there. */
  add(m: Mark, y: number) {
    const x = Math.max(-.88, Math.min(.88, m.x)), z = Math.max(-2.05, Math.min(2.05, -m.f)), deep = Math.max(0, Math.min(.2, (m.hard - 2) * .017)), rub = Math.min(1, m.hard / 8), r = Math.min(.66, .4 + m.hard * .02); let k = this.at.findIndex(a => a.w > 0 && Math.hypot(a.x - x, a.z - z) < .3); if (k < 0) k = this.n++ % N; const a = this.at[k], b = this.by[k], old = a.w > 0 && Math.hypot(a.x - x, a.z - z) < .3; if (!old) { a.set(x, y + (Math.random() - .5) * .16, z, r); b.set(0, 0, 0, 0); }
    a.w = Math.max(a.w, r); const L = Math.min(Math.abs(m.nx) > .7 ? .13 : .26, Math.hypot(b.x, b.z) + deep); b.set(-m.nx * L, -L * .12, m.nf * L, Math.min(1, b.w * .7 + rub)); if (m.hard > 8.5) this.crack.set(this.crack.x || (Math.random() - .5) * .8, .45, this.crack.z || 1, Math.min(1, this.crack.w + m.hard / 28));
  }
  /** Lets a material bend and scrape. `kind` says how it breaks: paint, glass, lamp or anything else. */
  on(m: THREE.Material, name: string, kind: 'paint' | 'glass' | 'lamp' | 'plain' | 'inner') {
    const old = m.onBeforeCompile, basic = !!(m as THREE.MeshBasicMaterial).isMeshBasicMaterial; m.customProgramCacheKey = () => 'dents ' + name; m.onBeforeCompile = (s, r) => {
      old.call(m, s, r); s.uniforms.dentAt = { value: this.at }; s.uniforms.dentBy = { value: this.by }; s.uniforms.crack = { value: this.crack };
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform vec4 dentAt[ ${N} ]; uniform vec4 dentBy[ ${N} ]; varying float vDent; varying vec3 vBody;`).replace('#include <begin_vertex>', `#include <begin_vertex>
        vDent = 0.; vBody = transformed;
        #ifndef USE_INSTANCING
        for ( int i = 0; i < ${N}; i ++ ) { float R = dentAt[ i ].w; if ( R <= 0. ) continue; vec3 d = vBody - dentAt[ i ].xyz; d.y *= .8; float f = 1. - dot( d, d ) / ( R * R ); if ( f <= 0. ) continue; f *= sqrt( f );
          float crease = sin( vBody.x * 23. + vBody.y * 9. ) * sin( vBody.y * 31. + vBody.z * 7. ) * sin( vBody.z * 19. + vBody.x * 5. ); transformed += dentBy[ i ].xyz * f * ( 1. + .55 * crease );${kind === 'inner' ? ' if ( length( dentBy[ i ].xyz ) > .001 ) transformed += normalize( dentBy[ i ].xyz ) * min( 1., f * 8. ) * ( .05 + .5 * length( dentBy[ i ].xyz ) ); /* the lining stays behind the dented skin */' : ''} vDent = max( vDent, f * dentBy[ i ].w ); }
        #endif`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vDent; varying vec3 vBody; uniform vec4 crack;
        float grain( vec3 p ) { return fract( sin( dot( floor( p ), vec3( 12.99, 78.23, 37.7 ) ) ) * 43758.5 ); }`).replace('#include <color_fragment>', '#include <color_fragment>\n' + (kind === 'paint' ? `float raw = smoothstep( .28, .8, vDent * ( .55 + .9 * grain( vBody * vec3( 14., 90., 14. ) ) ) ); diffuseColor.rgb = mix( diffuseColor.rgb, mix( vec3( .045 ), vec3( .3 ), grain( vBody * vec3( 30., 160., 30. ) ) ), raw * .85 );`
        : kind === 'lamp' ? 'diffuseColor.rgb *= 1. - .93 * smoothstep( .35, .55, vDent );' : kind === 'glass' ? `{ vec2 c = vBody.xy - crack.xy, w = vec2( atan( c.y, c.x ) * 2.55, length( c ) ); float ray = abs( fract( w.x + .3 * sin( w.y * 17. ) + .2 * sin( floor( w.x ) * 9. ) ) - .5 ), ringed = abs( fract( w.y * 6. + .35 * sin( w.x * 5. ) ) - .5 ), line = max( smoothstep( .035, .0, ray * w.y * 2. ), smoothstep( .07, .0, ringed ) * step( .55, grain( vec3( floor( w.x * 2. ), floor( w.y * 6. ), 1. ) ) ) ) * step( vBody.z, -.05 ) * step( .05, crack.w ) * smoothstep( crack.w * .75, crack.w * .3, w.y ); line = max( line, step( .3, vDent ) * step( .72, grain( vBody * 45. ) ) ); diffuseColor = mix( diffuseColor, vec4( .82, .88, .9, .8 ), line ); }` : ''));
      if (!basic) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nvec3 bent = normalize( cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ) ); float fold = clamp( vDent * 1.3 - .1, 0., .8 ); normal = normalize( mix( normal, bent, fold ) );').replace('#include <clearcoat_normal_fragment_maps>', '#include <clearcoat_normal_fragment_maps>\n#ifdef USE_CLEARCOAT\nclearcoatNormal = normalize( mix( clearcoatNormal, bent, fold ) );\n#endif').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (kind === 'lamp' ? 'totalEmissiveRadiance *= 1. - smoothstep( .35, .55, vDent );' : ''));
    };
  }
}
