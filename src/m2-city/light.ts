/** How light reaches the eye: a camera-like tone curve for the whole picture, and windows that mirror the sky and the street. */
import * as THREE from 'three';
/** A gentle curve: a little more contrast in the middle, and bright walls roll off softly instead of turning flat white. Bright near-white parts lose their tint, strong colours such as signals and signs keep theirs. The sky and the haze are already finished colours and stay as they are. */
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', `vec3 CustomToneMapping( vec3 color ) {
	float most = max( color.r, max( color.g, color.b ) ), vivid = most > 0. ? 1. - min( color.r, min( color.g, color.b ) ) / most : 0.; color *= toneMappingExposure; float l = max( 1e-4, dot( color, vec3( .2126, .7152, .0722 ) ) ), m = .2 * pow( l / .2, 1.13 ); m = m < .5 ? m : .5 + .5 * ( 1. - exp( ( .5 - m ) / .5 ) );
	color = max( vec3( 0. ), mix( vec3( m ), color * ( m / l ), 1.07 - .6 * smoothstep( .5, 1., m ) * ( 1. - smoothstep( .35, .7, vivid ) ) ) ); return min( color, vec3( 1. ) ); }`);
/** Makes the glass in a wall texture mirror its surroundings. `t.userData.panes` marks where the glass is; `base` is how much a pane reflects head-on. */
// `vSpot` is measured from the camera: far from the middle of the map, whole map positions are too coarse for the small steps between pixels.
export function glazed(m: THREE.MeshLambertMaterial, base: number, cells: number, deep: number): THREE.MeshLambertMaterial {
  const panes = m.map!.userData.panes as THREE.Texture; m.onBeforeCompile = s => { s.uniforms.panes = { value: panes }; s.uniforms.shine = { value: base }; s.uniforms.cells = { value: cells }; s.uniforms.deep = { value: deep };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSpot; varying vec3 vFace;').replace('#include <project_vertex>', '#include <project_vertex>\nvSpot = ( vec4( mvPosition.xyz, 0. ) * viewMatrix ).xyz; vFace = mat3( modelMatrix ) * objectNormal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vSpot; varying vec3 vFace; uniform sampler2D panes; uniform float shine; uniform float cells; uniform float deep;
float roll( vec2 p ) { return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }`).replace('#include <map_fragment>', `float pane = texture2D( panes, vMapUv ).r, reveal = 0.; vec2 spot = vMapUv, du = dFdx( vMapUv ), dv = dFdy( vMapUv );
	{ // Glass sits some way back in the wall: look further along the line of sight, and where that leaves the opening, its side shows.
		vec3 way = vSpot, N = normalize( vFace ), px = dFdx( vSpot ), py = dFdy( vSpot ); float far = length( way ), into = - dot( way, N ), fade = 1. - smoothstep( 60., 110., far );
		if ( pane > .5 && fade > 0. && into > 0. ) { vec3 d = ( way + N * into ) * min( deep / into, 1.1 / far ), cy = cross( py, N ), cx = cross( N, px ); float a = dot( px, cy ), b = dot( py, cx );
			if ( abs( a ) > 1e-9 && abs( b ) > 1e-9 ) { vec2 q = vMapUv + ( dot( d, cy ) / a * du + dot( d, cx ) / b * dv ) * fade; if ( textureGrad( panes, q, du, dv ).r > .5 ) spot = q; else reveal = fade; } }
	}
	diffuseColor *= textureGrad( map, spot, du, dv ); if ( reveal > 0. ) { diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .34, .33, .31 ), reveal ); pane *= 1. - reveal; }`).replace('#include <color_fragment>', `	diffuseColor.rgb *= mix( vColor.rgb, vec3( 1. ), pane * .85 );`).replace('#include <opaque_fragment>', `if ( pane > .01 ) {
		vec3 eye = normalize( vSpot ), face = inverseTransformDirection( normal, viewMatrix ); vec2 id = floor( vMapUv * cells );
		vec3 tilt = ( vec3( roll( id ), roll( id + 7.3 ), roll( id + 3.1 ) ) - .5 ) * .035, back = reflect( eye, normalize( face + tilt ) );
		float turn = 1. - clamp( - dot( eye, face ), 0., 1. ), part = shine + ( 1. - shine ) * pow( turn, 5. ) * .8;
		// the row of buildings opposite, then open sky above it
		float row = ( ( vSpot.x + cameraPosition.x ) * .8 + vSpot.z + cameraPosition.z ) * .02 + atan( back.z, back.x ) * 5., step1 = roll( vec2( floor( row ), 1. ) ), step2 = roll( vec2( floor( row ) + 1., 1. ) ), top = .16 + .42 * mix( step1, step2, smoothstep( .94, 1., fract( row ) ) );
		vec3 up = mix( vec3( .60, .71, .80 ), vec3( .13, .29, .52 ), clamp( back.y * 1.25, 0., 1. ) ), wall = mix( vec3( .10, .10, .105 ), vec3( .27, .25, .22 ), step1 ) * ( .75 + .5 * smoothstep( -.1, .4, back.y ) );
		outgoingLight = mix( outgoingLight, mix( wall, up, smoothstep( top - .03, top + .03, back.y ) ) * ( 1. - .95 * airSky.x ), clamp( pane * part, 0., 1. ) ); outgoingLight += airRoom( id + floor( face.xz * 5. + .5 ) * 17. ) * pane * airSky.x * .5;
	}
	#include <opaque_fragment>`); }; return m; }
