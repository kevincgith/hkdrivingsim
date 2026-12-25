const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./landsd-C3zShOhW.js","./three.core-Ll6iaJxA.js","./BufferGeometryUtils-_-14mIP4.js","./geo-C4KR7g7_.js","./areas-COC1qImz.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,A as n,At as r,B as i,Cn as a,Cr as o,Ct as s,D as c,Dn as l,Dr as u,Dt as d,E as f,En as p,Er as m,Et as h,F as g,Fn as _,G as v,Gn as y,Gt as b,H as x,Hn as S,I as C,In as w,Jn as T,Kt as E,L as D,Ln as O,M as k,Mt as A,Nt as j,O as ee,On as M,Or as te,P as N,Pn as ne,Q as re,Qn as ie,R as ae,Rn as oe,Rt as P,S as se,Sn as ce,Sr as le,St as ue,T as de,Tr as fe,Tt as pe,Un as me,V as he,Vt as ge,W as _e,Xn as et,Yn as tt,_ as nt,_r as rt,_t as it,a as at,at as ot,b as st,br as F,bt as I,c as L,cr as ct,ct as R,d as lt,dr as z,er as ut,f as dt,fr as ft,g as pt,gr as mt,gt as B,h as ht,hr as gt,ht as _t,ir as en,it as V,j as tn,jt as H,k as nn,kn as U,lr as rn,m as an,mr as on,mt as W,nr as sn,o as cn,or as ln,ot as un,p as G,qn as dn,r as fn,rt as pn,s as K,sr as mn,st as hn,tr as gn,tt as _n,u as er,ur as q,v as tr,vr as nr,vt as J,w as rr,wn as ir,wr as ar,wt as or,x as sr,xn as cr,xr as Y,xt as lr,y as ur,yr as dr,yt as fr}from"./three.core-Ll6iaJxA.js";import{n as pr,r as mr}from"./BufferGeometryUtils-_-14mIP4.js";import{i as hr,n as gr,t as _r}from"./preload-helper-CRyLuQJF.js";function ei(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ti(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ni=class extends gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new cn(5,5,5),i=new O({name:`CubemapFromEquirect`,uniforms:rt(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new B(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=V),new pt(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ri=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pt(1,10,null),this._boxMesh=new B(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=si(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=oi(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=si(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oi(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ii(e,t,n){return new ni(e,{minFilter:ot,generateMipmaps:t,type:he,colorSpace:hn,depthBuffer:n})}function ai(e,t,n){return new O({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function oi(e){return ai(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function si(e){return ai(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ci=256,li=256,ui=512,di=class{constructor(e){this._cubeMapGenerator=new ri(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Y(6/i),16),ci),o=Math.min(2*a,li),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ii(a,!1,!1),n.texture.minFilter=V);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fi());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Y(n),li),ui);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ii(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function fi(){return ai(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Z={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},pi={basic:{uniforms:fe([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:fe([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:fe([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:fe([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:fe([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new G(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:fe([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:fe([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:fe([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:fe([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:fe([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:fe([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:fe([Z.common,Z.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:fe([Z.lights,Z.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};pi.physical={uniforms:fe([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var mi={r:0,b:0,g:0},hi=new _t,gi=new W;gi.set(-1,0,0,0,1,0,0,0,1);function _i(e,t,n,r,i,a){let s=new G(0),c=i===!0?0:1,l,u,d=null,f=0,p=null,m=new WeakMap,h=null;function g(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?v(e):t.get(n)}return n}function v(t){let n=t.background,r=m.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},m.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;h===null&&(h=new di(e)),r.renderTarget=h.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function y(t,r){t.getRGB(mi,o(e)),n.buffers.color.setClear(mi.r,mi.g,mi.b,r,a)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,y(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,y(s,c)},render:function(t){let r=!1,i=g(t);i===null?y(s,c):i&&i.isColor&&(y(i,1),r=!0);let o=e.xr.getEnvironmentBlendMode();o===`additive`?n.buffers.color.setClear(0,0,0,1,a):o===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=g(n);i&&i.isCubeTexture?(u===void 0&&(u=new B(new cn(1,1,1),new O({name:`BackgroundCubeMaterial`,uniforms:rt(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hi.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(gi),u.material.toneMapped=an.getTransfer(i.colorSpace)!==_,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new B(new j(2,2),new O({name:`BackgroundMaterial`,uniforms:rt(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=an.getTransfer(i.colorSpace)!==_,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,h!==null&&(h.dispose(),h=null)}}}function ea(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ta(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function na(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(u(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&u(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&u(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,maxSamples:y,samples:b}}function ra(e){let t=this,n=null,r=0,i=!1,a=!1,o=new A,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ia=256,aa=3,oa=20,sa=256,ca=16,la=3,ua=new z,da=new G,fa=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ri(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ua}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(da));let h=new pt(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ia,Y(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ia:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ii(e,!1,!1),n=Math.log2(e)-aa;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ii(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pa(),this._integrationMaterial=ma());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ca);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-la)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(sa*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ha());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function pa(){return ai(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sa}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ma(){return ai(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ca}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ha(){return ai(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oa}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ga(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ni(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new fa(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new fa(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function _a(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&te(`WebGLRenderer: `+e+` extension not supported.`),t}}}function eo(e,n,r,i){let a={},o=new WeakMap,s=new FinalizationRegistry(e=>delete a[e]);function c(e){l(e.target)}function l(e){e.index!==null&&n.remove(e.index);for(let t in e.attributes)n.remove(e.attributes[t]);e.removeEventListener(`dispose`,c),delete a[e.id],s.unregister(e);let t=o.get(e);t&&(n.remove(t),o.delete(e)),i.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,r.memory.geometries--}function u(e){let r=e.index,i=e.attributes.position,a=0;if(i===void 0)return;let s=r===null?i.count-1:r.count,c=new(i.count>=65535?ut:t)(Math.ceil(s/3)*6,1),l=c.array;if(r!==null){let e=r.array;a=r.version;for(let t=0,n=0;t<s;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];l[n++]=r,l[n++]=i,l[n++]=i,l[n++]=a,l[n++]=a,l[n++]=r}}else{a=i.version;for(let e=0,t=0;e<s;e+=3){let n=e+0,r=e+1,i=e+2;l[t++]=n,l[t++]=r,l[t++]=r,l[t++]=i,l[t++]=i,l[t++]=n}}c.version=a;let u=o.get(e);u&&n.remove(u),o.set(e,c)}return{get:function(e,t){return a[t.id]===void 0&&(t.addEventListener(`dispose`,c),a[t.id]=new WeakRef(t),s.register(t,t.id,t),r.memory.geometries++),t},update:function(t){let r=t.attributes;for(let t in r)n.update(r[t],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=o.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&u(e)}else u(e);return o.get(e)},dispose:function(){for(let e in a){let t=a[e].deref();t!==void 0&&l(t)}}}}function to(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function no(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:F(`WebGLInfo: Unknown draw mode:`,r)}}}}function ro(e,t,n){let r=new WeakMap,i=new ft;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new sr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new q(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function io(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ao={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function oo(e,t,n,i,a,o){let s=new gt(t,n,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new L;d.setAttribute(`position`,new N([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new N([0,2,0,0,2,0],2));let p=new ir({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new B(d,p),h=new r(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=s.width,n=s.height;x.length>0&&c===null&&(c=new gt(t,n,{type:he,depthBuffer:!1,stencilBuffer:!1}),l=new gt(t,n,{type:he,depthBuffer:!1,stencilBuffer:!1}));let r=a===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new f(t,n),o===!0&&(u.format=de,u.type=en)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(s),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=y,v=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=s,i=c;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},an.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=ao[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(m,h),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),p.dispose()}}var so=new tt,co=new f(1,1),lo=new nt(1),uo=new sr,fo=new st,po=new tr,mo=[],ho=[],go=new Float32Array(16),_o=new Float32Array(9),es=new Float32Array(4);function ts(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mo[i];if(a===void 0&&(a=new Float32Array(i),mo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ns(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function rs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function is(e,t){let n=ho[t];n===void 0&&(n=new Int32Array(t),ho[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function as(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ns(n,t))return;e.uniform2fv(this.addr,t),rs(n,t)}}function ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ns(n,t))return;e.uniform3fv(this.addr,t),rs(n,t)}}function cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ns(n,t))return;e.uniform4fv(this.addr,t),rs(n,t)}}function ls(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ns(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rs(n,t)}else{if(ns(n,r))return;es.set(r),e.uniformMatrix2fv(this.addr,!1,es),rs(n,r)}}function us(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ns(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rs(n,t)}else{if(ns(n,r))return;_o.set(r),e.uniformMatrix3fv(this.addr,!1,_o),rs(n,r)}}function ds(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ns(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rs(n,t)}else{if(ns(n,r))return;go.set(r),e.uniformMatrix4fv(this.addr,!1,go),rs(n,r)}}function fs(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ns(n,t))return;e.uniform2iv(this.addr,t),rs(n,t)}}function ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ns(n,t))return;e.uniform3iv(this.addr,t),rs(n,t)}}function hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ns(n,t))return;e.uniform4iv(this.addr,t),rs(n,t)}}function gs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ns(n,t))return;e.uniform2uiv(this.addr,t),rs(n,t)}}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ns(n,t))return;e.uniform3uiv(this.addr,t),rs(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ns(n,t))return;e.uniform4uiv(this.addr,t),rs(n,t)}}function nc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function rc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?nc(co):so,n.setTexture2D(t||a,i)}function ic(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||fo,i)}function ac(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?nc(lo):po,n.setTextureCube(t||a,i)}function oc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||uo,i)}function sc(e){switch(e){case 5126:return as;case 35664:return os;case 35665:return ss;case 35666:return cs;case 35674:return ls;case 35675:return us;case 35676:return ds;case 5124:case 35670:return fs;case 35667:case 35671:return ps;case 35668:case 35672:return ms;case 35669:case 35673:return hs;case 5125:return gs;case 36294:return _s;case 36295:return ec;case 36296:return tc;case 35678:case 36198:case 36298:case 36306:case 35682:return rc;case 35679:case 36299:case 36307:return ic;case 35680:case 36300:case 36308:case 36293:return ac;case 36289:case 36303:case 36311:case 36292:return oc}}function cc(e,t){e.uniform1fv(this.addr,t)}function lc(e,t){let n=ts(t,this.size,2);e.uniform2fv(this.addr,n)}function uc(e,t){let n=ts(t,this.size,3);e.uniform3fv(this.addr,n)}function dc(e,t){let n=ts(t,this.size,4);e.uniform4fv(this.addr,n)}function fc(e,t){let n=ts(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function pc(e,t){let n=ts(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function mc(e,t){let n=ts(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function hc(e,t){e.uniform1iv(this.addr,t)}function gc(e,t){e.uniform2iv(this.addr,t)}function _c(e,t){e.uniform3iv(this.addr,t)}function el(e,t){e.uniform4iv(this.addr,t)}function tl(e,t){e.uniform1uiv(this.addr,t)}function nl(e,t){e.uniform2uiv(this.addr,t)}function rl(e,t){e.uniform3uiv(this.addr,t)}function il(e,t){e.uniform4uiv(this.addr,t)}function al(e,t,n){let r=this.cache,i=t.length,a=is(n,i),o;ns(r,a)||(e.uniform1iv(this.addr,a),rs(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?nc(co):so;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ol(e,t,n){let r=this.cache,i=t.length,a=is(n,i);ns(r,a)||(e.uniform1iv(this.addr,a),rs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||fo,a[e])}function sl(e,t,n){let r=this.cache,i=t.length,a=is(n,i),o;ns(r,a)||(e.uniform1iv(this.addr,a),rs(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?nc(lo):po;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function cl(e,t,n){let r=this.cache,i=t.length,a=is(n,i);ns(r,a)||(e.uniform1iv(this.addr,a),rs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||uo,a[e])}function ll(e){switch(e){case 5126:return cc;case 35664:return lc;case 35665:return uc;case 35666:return dc;case 35674:return fc;case 35675:return pc;case 35676:return mc;case 5124:case 35670:return hc;case 35667:case 35671:return gc;case 35668:case 35672:return _c;case 35669:case 35673:return el;case 5125:return tl;case 36294:return nl;case 36295:return rl;case 36296:return il;case 35678:case 36198:case 36298:case 36306:case 35682:return al;case 35679:case 36299:case 36307:return ol;case 35680:case 36300:case 36308:case 36293:return sl;case 36289:case 36303:case 36311:case 36292:return cl}}var ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sc(t.type)}},dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ll(t.type)}},fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},pl=/(\w+)(\])?(\[|\.)?/g;function ml(e,t){e.seq.push(t),e.map[t.id]=t}function hl(e,t,n){let r=e.name,i=r.length;for(pl.lastIndex=0;;){let a=pl.exec(r),o=pl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ml(n,l===void 0?new ul(s,e,t):new dl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fl(s),ml(n,e)),n=e}}}var gl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _l(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var eu=37297,tu=0;function nu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ru=new W;function iu(e){an._getMatrix(ru,an.workingColorSpace,e);let t=`mat3( ${ru.elements.map(e=>e.toFixed(4))} )`;switch(an.getTransfer(e)){case R:return[t,`LinearTransferOETF`];case _:return[t,`sRGBTransferOETF`];default:return u(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function au(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+nu(e.getShaderSource(t),r)}return i}var ou={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},su=new z;function cu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function lu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function uu(e){return e!==``}function du(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pu=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(e){return e.replace(pu,hu)}function hu(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return mu(n)}var gu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(e){return e.replace(gu,ed)}function ed(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function td(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var nd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},rd={302:`ENVMAP_MODE_REFRACTION`},id={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ad(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return nd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:rd[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,f=n.envMap===!1?`ENVMAP_BLENDING_NONE`:id[n.combine]||`ENVMAP_BLENDING_NONE`,p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(uu).join(`
`),m=cu(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(uu).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(uu).join(`
`)).length>0&&(_+=`
`)):(g=[td(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(uu).join(`
`),_=[td(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ou[t];return n===void 0?(u(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=iu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(an.getLuminanceCoefficients(su),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${su.x.toFixed(4)}, ${su.y.toFixed(4)}, ${su.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(uu).join(`
`)),o=mu(o),o=du(o,n),o=fu(o,n),s=mu(s),s=du(s,n),s=fu(s,n),o=_u(o),s=_u(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=_l(i,i.VERTEX_SHADER,y),S=_l(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,d=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=au(i,x,`vertex`),n=au(i,S,`fragment`);F(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(d=!1):u(`WebGLProgram: Program Info Log:`,o);d&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new gl(i,h),T=lu(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,eu)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tu++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var od=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cd(e),t.set(e,n)),n}},cd=class{constructor(e){this.id=od++,this.code=e,this.usedTimes=0}};function ld(t,n,r,i,a,o){let s=new e,c=new sd,l=new Set,d=[],f=new Map,p=i.logarithmicDepthBuffer,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}return{getParameters:function(e,a,s,d,f,g){var _;let v=d.fog,y=f.geometry,b=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?d.environment:null,x=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap,S=n.get(e.envMap||b,x),C=m[e.type],w=i.precision;e.precision!==null&&(w=i.getMaxPrecision(e.precision))!==e.precision&&u(`WebGLProgram.getParameters:`,e.precision,`not supported, using`,w,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),C){let e=pi[C];O=e.vertexShader,k=e.fragmentShader}else{O=e.vertexShader,k=e.fragmentShader;let t=c.getVertexShaderStage(e),n=c.getFragmentShaderStage(e);c.update(e,t,n),A=t.id,j=n.id}let ee=t.getRenderTarget(),M=t.state.buffers.depth.getReversed(),te=f.isInstancedMesh===!0,N=f.isBatchedMesh===!0,ne=!!e.map,re=!!e.matcap,ie=!!S,ae=ie&&S.isPMREMTexture===!0,oe=!!e.aoMap,P=!!e.lightMap,se=!!e.bumpMap&&e.wireframe===!1,ce=!!e.normalMap,le=!!e.displacementMap,ue=!!e.emissiveMap,de=!!e.metalnessMap,fe=!!e.roughnessMap,pe=e.anisotropy>0,me=e.clearcoat>0,he=e.diffuseRoughness>0,ge=e.dispersion>0,_e=e.retroreflectivity>0,et=e.iridescence>0,tt=e.sheen>0,nt=e.transmission>0,rt=pe&&!!e.anisotropyMap,it=me&&!!e.clearcoatMap,at=me&&!!e.clearcoatNormalMap,ot=me&&!!e.clearcoatRoughnessMap,st=he&&!!e.diffuseRoughnessMap,F=et&&!!e.iridescenceMap,I=et&&!!e.iridescenceThicknessMap,L=tt&&!!e.sheenColorMap,ct=tt&&!!e.sheenRoughnessMap,R=!!e.specularMap,lt=!!e.specularColorMap,z=!!e.specularIntensityMap,ut=nt&&!!e.transmissionMap,dt=nt&&!!e.thicknessMap,ft=!!e.gradientMap,pt=!!e.alphaMap,mt=e.alphaTest>0,B=!!e.alphaHash,ht=!!e.extensions,gt=0;e.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(gt=t.toneMapping);let _t=ae?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,en={shaderID:C,shaderType:e.type,shaderName:e.name,vertexShader:O,fragmentShader:k,defines:e.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:e.isRawShaderMaterial===!0,glslVersion:e.glslVersion,precision:w,batching:N,batchingColor:N&&f._colorsTexture!==null,instancing:te,instancingColor:te&&f.instanceColor!==null,instancingMorph:te&&f.morphTexture!==null,outputColorSpace:ee===null?t.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:an.workingColorSpace,alphaToCoverage:!!e.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&S.mapping,envMapPMREM:ae,envMapMaxLod:ae?_t.length-1:null,envMapSize:ae?_t[0].width:null,aoMap:oe,lightMap:P,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&e.normalMapType===1,normalMapTangentSpace:ce&&e.normalMapType===0,packedNormalMap:ce&&e.normalMapType===0&&((_=e.normalMap.format)===1030||_===37490||_===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:rt,clearcoat:me,clearcoatMap:it,clearcoatNormalMap:at,clearcoatRoughnessMap:ot,diffuseRoughness:he,diffuseRoughnessMap:st,dispersion:ge,retroreflection:_e,iridescence:et,iridescenceMap:F,iridescenceThicknessMap:I,sheen:tt,sheenColorMap:L,sheenRoughnessMap:ct,specularMap:R,specularColorMap:lt,specularIntensityMap:z,transmission:nt,transmissionMap:ut,thicknessMap:dt,gradientMap:ft,opaque:e.transparent===!1&&e.blending===1&&e.alphaToCoverage===!1,alphaMap:pt,alphaTest:mt,alphaHash:B,combine:e.combine,mapUv:ne&&h(e.map.channel),aoMapUv:oe&&h(e.aoMap.channel),lightMapUv:P&&h(e.lightMap.channel),bumpMapUv:se&&h(e.bumpMap.channel),normalMapUv:ce&&h(e.normalMap.channel),displacementMapUv:le&&h(e.displacementMap.channel),emissiveMapUv:ue&&h(e.emissiveMap.channel),metalnessMapUv:de&&h(e.metalnessMap.channel),roughnessMapUv:fe&&h(e.roughnessMap.channel),anisotropyMapUv:rt&&h(e.anisotropyMap.channel),clearcoatMapUv:it&&h(e.clearcoatMap.channel),clearcoatNormalMapUv:at&&h(e.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&h(e.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&h(e.diffuseRoughnessMap.channel),iridescenceMapUv:F&&h(e.iridescenceMap.channel),iridescenceThicknessMapUv:I&&h(e.iridescenceThicknessMap.channel),sheenColorMapUv:L&&h(e.sheenColorMap.channel),sheenRoughnessMapUv:ct&&h(e.sheenRoughnessMap.channel),specularMapUv:R&&h(e.specularMap.channel),specularColorMapUv:lt&&h(e.specularColorMap.channel),specularIntensityMapUv:z&&h(e.specularIntensityMap.channel),transmissionMapUv:ut&&h(e.transmissionMap.channel),thicknessMapUv:dt&&h(e.thicknessMap.channel),alphaMapUv:pt&&h(e.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ce||pe),vertexNormals:!!y.attributes.normal,vertexColors:e.vertexColors,vertexAlphas:e.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:f.isPoints===!0&&!!y.attributes.uv&&(ne||pt),fog:!!v,useFog:e.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:e.wireframe===!1&&(e.flatShading===!0||y.attributes.normal===void 0&&ce===!1&&(e.isMeshLambertMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isMeshPhysicalMaterial)),sizeAttenuation:e.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:M,skinning:f.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:a.sun.length,numDirLights:a.directional.length,numPointLights:a.point.length,numSpotLights:a.spot.length,numSpotLightMaps:a.spotLightMap.length,numRectAreaLights:a.rectArea.length,numHemiLights:a.hemi.length,numSunLightShadows:a.sunShadowMap.length,numDirLightShadows:a.directionalShadowMap.length,numPointLightShadows:a.pointShadowMap.length,numSpotLightShadows:a.spotShadowMap.length,numSpotLightShadowsWithMaps:a.numSpotLightShadowsWithMaps,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:e.dithering,shadowMapEnabled:t.shadowMap.enabled&&s.length>0,shadowMapType:t.shadowMap.type,toneMapping:gt,decodeVideoTexture:ne&&e.map.isVideoTexture===!0&&an.getTransfer(e.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&e.emissiveMap.isVideoTexture===!0&&an.getTransfer(e.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:e.premultipliedAlpha,doubleSided:e.side===2,flipSided:e.side===1,useDepthPacking:e.depthPacking>=0,depthPacking:e.depthPacking||0,index0AttributeName:e.index0AttributeName,extensionClipCullDistance:ht&&e.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ht&&e.extensions.multiDraw===!0||N)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:e.customProgramCacheKey()};return en.vertexUv1s=l.has(1),en.vertexUv2s=l.has(2),en.vertexUv3s=l.has(3),l.clear(),en},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(g(t,e),_(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=pi[t];n=gn.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(e,n){let r=f.get(n);return r===void 0?(r=new ad(t,n,e,a),d.push(r),f.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=d.indexOf(e);d[t]=d[d.length-1],d.pop(),f.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:d,dispose:function(){c.dispose()}}}function ud(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function dd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pd(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||dd),r.length>1&&r.sort(t||fd),i.length>1&&i.sort(t||fd)}}}function md(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new pd,e.set(t,[i])):n>=r.length?(i=new pd,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function hd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new G};break;case`SpotLight`:n={position:new z,direction:new z,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function gd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var _d=0;function ef(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function tf(e){let t=new hd,n=gd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new _t,o=new _t;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ef);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=_d++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function nf(e){let t=new tf(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function rf(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new nf(e),t.set(n,[a])):r>=i.length?(a=new nf(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var af=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,of=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sf=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],cf=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],lf=new _t,uf=new z,df=new z;function ff(e,t,n){let r=new D,i=new q,a=new q,o=new ft,s=new J,c=new fr,l={},d=n.maxTextureSize,p={0:1,1:0,2:2},m=new O({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:af,fragmentShader:of}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let _=new L;_.setAttribute(`position`,new K(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new B(_,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,s){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(u(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=b!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],p=l.shadow;if(p===void 0){u(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let _=p.getFrameExtents();i.multiply(_),a.copy(p.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/_.x),i.x=a.x*_.x,p.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/_.y),i.y=a.y*_.y,p.mapSize.y=a.y));let v=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=v,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(l.isPointLight){u(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new gt(i.x,i.y,{format:ce,type:he,minFilter:V,magFilter:V,generateMipmaps:!1}),p.map.texture.name=l.name+`.shadowMap`,p.map.depthTexture=new f(i.x,i.y,g),p.map.depthTexture.name=l.name+`.shadowMapDepth`,p.map.depthTexture.format=rr,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=pe,p.map.depthTexture.magFilter=pe}else l.isPointLight?(p.map=new ni(i.x),p.map.depthTexture=new nt(i.x,ln)):(p.map=new gt(i.x,i.y),p.map.depthTexture=new f(i.x,i.y,ln)),p.map.depthTexture.name=l.name+`.shadowMap`,p.map.depthTexture.format=rr,this.type===1?(p.map.depthTexture.compareFunction=v?518:515,p.map.depthTexture.minFilter=V,p.map.depthTexture.magFilter=V):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=pe,p.map.depthTexture.magFilter=pe);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let y=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();l.isPointLight!==!0&&p.updateMatrices(l,s);let b=p.camera.layers.mask&0xfffffffe?p.camera.layers:s.layers;for(let t=0;t<y;t++){let i=p.getCamera(t);if(l.isPointLight){let e=p.camera,n=p.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),uf.setFromMatrixPosition(l.matrixWorld),e.position.copy(uf),df.copy(e.position),df.add(sf[t]),e.up.copy(cf[t]),e.lookAt(df),e.updateMatrixWorld(),n.makeTranslation(-uf.x,-uf.y,-uf.z),lf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(lf,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),C(n,s,i,l,b,this.type)}p.isPointLightShadow!==!0&&this.type===3&&x(p,s),p.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(c,l,p)};function x(n,r){let a=t.update(v);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new gt(i.x,i.y,{format:ce,type:he}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,v,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)C(l[e],i,a,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function pf(e,t){let n=new function(){let t=!1,n=new ft,r=null,i=new ft(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=U[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},N=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new ft().fromArray(N),ie=new ft().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),P(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),P(e.CULL_FACE),ue(0);function P(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(P(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:F(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:F(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:F(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:F(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(P(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(P(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:P,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):P(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?P(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function mf(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new q,f=new WeakMap,p=new Set,m,g=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):dr(`canvas`)}function x(e,t,n){let r=1,i=lt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=b(n,a));let o=t?b(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),u(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&u(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];u(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||u(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?R:an.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,u(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);r.get(e).__ref=t,_.add(t),v.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function A(e){ee(e.target)}function j(e){N(e.target)}function ee(e){e.removeEventListener(`dispose`,A),k(e),ne(e),e.isVideoTexture&&f.delete(e),e.isHTMLTexture&&p.delete(e)}function N(e){e.removeEventListener(`dispose`,j),k(e),ie(e)}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],o.memory.textures--}function ie(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ae=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function P(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)u(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)u(`WebGLRenderer: Texture marked for update but image is incomplete`);else{et(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?tt(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[M]:e.REPEAT,[dt]:e.CLAMP_TO_EDGE,[or]:e.MIRRORED_REPEAT},ue={[pe]:e.NEAREST,[d]:e.NEAREST_MIPMAP_NEAREST,[h]:e.NEAREST_MIPMAP_LINEAR,[V]:e.LINEAR,[un]:e.LINEAR_MIPMAP_NEAREST,[ot]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&te(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=pe,s=s!==1003&&s!==1006&&a.mipmaps.length>0?d:pe),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),O(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let s=oe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function et(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,o),d=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(d);if(d.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=an.getPrimaries(an.workingColorSpace),r=o.colorSpace===``?null:an.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=x(o.image,!1,i.maxTextureSize);r=ct(o,r);let m=a.convert(o.format,o.colorSpace),h=a.convert(o.type),g=T(o.internalFormat,m,h,o.normalized,o.colorSpace,o.isVideoTexture);me(c,o);let _,v=o.mipmaps,y=o.isVideoTexture!==!0,b=f.__version===void 0||l===!0,w=d.dataReady,O=D(o,r);if(o.isDepthTexture)g=E(o.format===de,o.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,null));else if(o.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,O,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data);o.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,O,g,r.width,r.height),w&&_e(o,r,m,h)):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,m,h,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,g,v[0].width,v[0].height,r.depth);for(let t=0,i=v.length;t<i;t++)if(_=v[t],o.format!==1023){if(m!==null){if(y){if(w){if(o.layerUpdates.size>0){let r=le(_.width,_.height,o.format,o.type);for(let i of o.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,m,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,_.data,0,0)}else u(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?w&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,m,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,m,h,_.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,O,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],o.format===1023?y?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,m,h,_.data):m===null?u(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?w&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,m,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(o.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,g,r.width,r.height,r.depth),w){if(o.layerUpdates.size>0){let t=le(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,m,h,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,r.width,r.height,r.depth,0,m,h,r.data)}else if(o.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,O,g,r.width,r.height,r.depth),w&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,m,h,r.data)):n.texImage3D(e.TEXTURE_3D,0,g,r.width,r.height,r.depth,0,m,h,r.data);else if(o.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,O,g,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<O;r++)n.texImage2D(e.TEXTURE_2D,r,g,t,i,0,m,h,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),p.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=lt(v[0]);n.texStorage2D(e.TEXTURE_2D,O,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,_):n.texImage2D(e.TEXTURE_2D,t,g,m,h,_);o.generateMipmaps=!1}else if(y){if(b){let t=lt(r);n.texStorage2D(e.TEXTURE_2D,O,g,t.width,t.height)}w&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,r)}else n.texImage2D(e.TEXTURE_2D,0,g,m,h,r);S(o)&&o.mipmapsAutoUpdate===!0&&C(c),f.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function tt(t,o,s){if(o.image.length!==6)return;let c=he(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(l);if(l.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=an.getPrimaries(an.workingColorSpace),r=o.colorSpace===``?null:an.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=x(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=ct(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=T(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,w=d.__version===void 0||c===!0,O=l.dataReady,k=D(o,g),A;if(me(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=E(o.format===de,o.type),w){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];o.format===1023?b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?u(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(A=o.mipmaps,b&&w){A.length>0&&k++;let t=lt(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}S(o)&&o.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),d.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function nt(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=T(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,I(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function rt(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;L(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,I(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=T(o.internalFormat,c,l,o.normalized,o.colorSpace);L(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,I(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function it(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):P(i.depthTexture,0);let u=c.__webglTexture,d=I(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)L(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function at(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)it(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?it(i.__webglFramebuffer[0],t,0):it(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),rt(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),rt(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let st=[];function I(e){return Math.min(i.maxSamples,e.samples)}function L(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ct(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(an.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&u(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):F(`WebGLTextures: Unsupported texture color space:`,n)),t}function lt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ae;return e>=i.maxTextures&&u(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=P,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?et(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?et(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&nt(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&at(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),O(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&L(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=T(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=I(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),rt(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)nt(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else nt(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);S(i)?C(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),me(c,a),nt(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),S(a)&&C(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)nt(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else nt(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);S(i)?C(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&at(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(S(a)&&a.mipmapsAutoUpdate===!0){let t=w(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),C(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(L(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(st.length=0,st.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&st.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,st))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=L,this.dispose=function(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?N(t):ee(t))}_.clear(),p.clear()}}function hf(e,t){return{convert:function(n,r=``){let i,a=an.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var gf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_f=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ep=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new O({vertexShader:gf,fragmentShader:_f,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new j(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tp=class extends n{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,p=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,_=new ep,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new q,E=null,D=null,O=new H;O.viewport=new ft;let k=new H;k.viewport=new ft;let A=[O,k],j=new fn,ee=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mt,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mt,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mt,C[e]=t),t.getHandSpace()};function te(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ee=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),m=null,p=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&u(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&u(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?de:rr,a=y.stencil?en:ln);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),p=d.createProjectionLayer(s),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new gt(p.textureWidth,p.textureHeight,{format:b,type:sn,depthTexture:new f(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new gt(m.framebufferWidth,m.framebufferHeight,{format:b,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=k.near=O.near=t,j.far=k.far=O.far=n,(ee!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,M=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;re(j,i);for(let e=0;e<a.length;e++)re(a[e],i);j.projectionMatrix.copy(O.projectionMatrix),j.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,j,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ge*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(p!==null||m!==null)return s},this.setFoveation=function(e){s=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new ei;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),h=i,l!==null){let t=l.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=d.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new H,o.layers.enable(n),o.viewport=new ft,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tn,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},np=new _t,rp=new W;rp.set(-1,0,0,0,1,0,0,0,1);function ip(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(np.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(rp),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function s(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function c(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,o(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,o,l,u,d){o.isNodeMaterial?o.uniformsNeedUpdate=!1:o.isMeshBasicMaterial?r(e,o):o.isMeshLambertMaterial?(r(e,o),o.envMap&&(e.envMapIntensity.value=o.envMapIntensity)):o.isMeshToonMaterial?(r(e,o),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,o)):o.isMeshPhongMaterial?(r(e,o),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,o),o.envMap&&(e.envMapIntensity.value=o.envMapIntensity)):o.isMeshStandardMaterial?(r(e,o),s(e,o),o.isMeshPhysicalMaterial&&c(e,o,d)):o.isMeshMatcapMaterial?(r(e,o),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,o)):o.isMeshDepthMaterial?r(e,o):o.isMeshDistanceMaterial?(r(e,o),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,o)):o.isMeshNormalMaterial?r(e,o):o.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,o),o.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,o)):o.isPointsMaterial?i(e,o,l,u):o.isSpriteMaterial?a(e,o):o.isShadowMaterial?(e.color.value.copy(o.color),e.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}}}function ap(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=p(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)d(i[n],e,n)===!0&&(t=!0);return t}return d(i,r,a)}function d(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=p(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?u(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):u(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function m(t){let n=t.target;n.removeEventListener(`dispose`,m),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(f(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,m));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var op=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sp=null;function cp(){return sp===null&&(sp=new se(op,16,16,ce,he),sp.name=`DFG_LUT`,sp.minFilter=V,sp.magFilter=V,sp.wrapS=dt,sp.wrapT=dt,sp.generateMipmaps=!1,sp.needsUpdate=!0),sp}var lp=class{constructor(e={}){let{canvas:t=nr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:g=sn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=o;let v=g,y=new Set([E,a,l]),b=new Set([sn,ln,rn,en,mn,ct]),x=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,O=[],k=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ee=!1,M=null,te=null,N=null,re=null;this._outputColorSpace=ne;let ie=0,oe=0,P=null,se=-1,ce=null,le=new ft,ue=new ft,de=null,fe=new G(0),pe=0,me=t.width,ge=t.height,_e=1,et=null,tt=null,nt=new ft(0,0,me,ge),rt=new ft(0,0,me,ge),it=!1,at=new D,st=new ae,I=!1,L=!1,R=new _t,lt=new z,ut=new ft,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function mt(){return P===null?_e:1}let B=n;function ht(e,n){return t.getContext(e,n)}let V,tn,H,nn,U,W,cn,un,dn,fn,pn,K,hn,gn,_n,er,q,tr,J,rr,ir,or,sr;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,lr,!1),t.addEventListener(`webglcontextrestored`,ur,!1),t.addEventListener(`webglcontextcreationerror`,dr,!1),B===null){let t=`webgl2`;if((B=ht(t,e))===null)throw ht(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cr()}catch(e){throw t.removeEventListener(`webglcontextlost`,lr,!1),t.removeEventListener(`webglcontextrestored`,ur,!1),t.removeEventListener(`webglcontextcreationerror`,dr,!1),F(`WebGLRenderer: `+e.message),e}function cr(){V=new _a(B),V.init(),ir=new hf(B,V),tn=new na(B,V,e,ir),H=new pf(B,V),tn.reversedDepthBuffer&&h&&H.buffers.depth.setReversed(!0),te=B.createFramebuffer(),N=B.createFramebuffer(),re=B.createFramebuffer(),nn=new no(B),U=new ud,W=new mf(B,V,H,U,tn,ir,nn),cn=new ga(j),un=new ti(B),or=new ea(B,un),dn=new eo(B,un,nn,or),fn=new io(B,dn,un,or,nn),tr=new ro(B,tn,W),_n=new ra(U),pn=new ld(j,cn,V,tn,or,_n),K=new ip(j,U),hn=new md,gn=new rf(V),q=new _i(j,cn,H,fn,_,c),er=new ff(j,fn,tn),sr=new ap(B,nn,tn,H),J=new ta(B,V,nn),rr=new to(B,V,nn),nn.programs=pn.programs,j.capabilities=tn,j.extensions=V,j.properties=U,j.renderLists=hn,j.shadowMap=er,j.state=H,j.info=nn}v!==1009&&(A=new oo(v,t.width,t.height,s,r,i));let Y=new tp(j,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=V.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=V.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(me,ge,!1))},this.getSize=function(e){return e.set(me,ge)},this.setSize=function(e,n,r=!0){Y.isPresenting?u(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)F(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){u(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(nt)},this.setViewport=function(e,t,n,r){e.isVector4?nt.set(e.x,e.y,e.z,e.w):nt.set(e,t,n,r),H.viewport(le.copy(nt).multiplyScalar(mt()).round())},this.getScissor=function(e){return e.copy(rt)},this.setScissor=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),H.scissor(ue.copy(rt).multiplyScalar(mt()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(e){H.setScissorTest(it=e)},this.setOpaqueSort=function(e){et=e},this.setTransparentSort=function(e){tt=e},this.getClearColor=function(e){return e.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=y.has(t)}if(e){let e=P.texture.type,t=b.has(e),n=q.getClearColor(),r=q.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,B.clearBufferuiv(B.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,B.clearBufferiv(B.COLOR,0,S))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lr,!1),t.removeEventListener(`webglcontextrestored`,ur,!1),t.removeEventListener(`webglcontextcreationerror`,dr,!1),A!==null&&A.dispose(),q.dispose(),hn.dispose(),gn.dispose(),W.dispose(),U.dispose(),cn.dispose(),fn.dispose(),dn.dispose(),or.dispose(),sr.dispose(),pn.dispose(),Y.dispose(),Y.removeEventListener(`sessionstart`,hr),Y.removeEventListener(`sessionend`,gr),_r.stop()};function lr(e){e.preventDefault(),ar(`WebGLRenderer: Context Lost.`),ee=!0}function ur(){ar(`WebGLRenderer: Context Restored.`),ee=!1;let e=nn.autoReset,t=er.enabled,n=er.autoUpdate,r=er.needsUpdate,i=er.type;cr(),nn.autoReset=e,er.enabled=t,er.autoUpdate=n,er.needsUpdate=r,er.type=i}function dr(e){F(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fr(e){let t=e.target;t.removeEventListener(`dispose`,fr),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){pn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&pn.releaseShaderCache(e)})(e),U.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=dt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=di(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=dn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;or.setup(i,r,s,n,c);let h,g=J;if(c!==null&&(h=un.get(c),(g=rr).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*mt()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*mt()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(V.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?un.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pr(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),I===!0&&_n.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,si(e,t,r),e.side=0,e.needsUpdate=!0,si(e,t,r),e.side=2):si(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),T=gn.get(n),T.init(t),k.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),M!==null&&M.updateLights(T.state.lightsArray),L=this.localClippingEnabled,(I=_n.init(this.clippingPlanes,L))===!0&&_n.setGlobalState(this.clippingPlanes,t),M!==null&&er.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pr(o,n,t,e),r.add(o)}else pr(i,n,t,e),r.add(i)}}),T=k.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}V.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mr=null;function hr(){_r.stop()}function gr(){_r.start()}let _r=new ei;_r.setAnimationLoop(function(e){mr&&mr(e)}),typeof self<`u`&&_r.setContext(self),this.setAnimationLoop=function(e){mr=e,Y.setAnimationLoop(e),e===null?_r.stop():_r.start()},Y.addEventListener(`sessionstart`,hr),Y.addEventListener(`sessionend`,gr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){F(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;M!==null&&M.renderStart(e,t);let n=Y.enabled===!0&&Y.isPresenting===!0,r=A!==null&&(P===null||n)&&A.begin(j,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(t),t=Y.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,P),T=gn.get(e,k.length),T.init(t),T.state.textureUnits=W.getTextureUnits(),k.push(T),R.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?st.setFromArrayCamera(t):at.setFromProjectionMatrix(R,on,t.reversedDepth),L=this.localClippingEnabled,I=_n.init(this.clippingPlanes,L),w=hn.get(e,O.length),w.init(),O.push(w),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&X(e,t,-1/0,j.sortObjects)}X(e,t,0,j.sortObjects),w.finish(),M!==null&&M.updateLights(T.state.lightsArray),j.sortObjects===!0&&w.sort(et,tt),(pt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1)&&q.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),I===!0&&_n.beginShadows();let i=T.state.shadowsArray;if(er.render(i,e,t),I===!0&&_n.endShadows(),(r&&A.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ri(n,r,e,i[t]);pt&&q.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ni(w,e,n,n.viewport)}}else r.length>0&&ri(n,r,e,t),pt&&q.render(e),ni(w,e,t)}P!==null&&oe===0&&(W.updateMultisampleRenderTarget(P),W.updateRenderTargetMipmap(P)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),or.resetDefaultState(),se=-1,ce=null,k.pop(),k.length>0?(T=k[k.length-1],W.setTextureUnits(T.state.textureUnits),I===!0&&_n.setGlobalState(j.clippingPlanes,T.state.camera)):T=null,O.pop(),w=O.length>0?O[O.length-1]:null,M!==null&&M.renderEnd()};function X(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?st:at;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ut.setFromMatrixPosition(e.matrixWorld).applyMatrix4(R);let i=fn.update(e),a=e.material;a.visible&&w.push(e,i,a,n,ut.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?st:at;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=fn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ut.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ut.copy(e.boundingSphere.center)),ut.applyMatrix4(e.matrixWorld).applyMatrix4(R)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,ut.z,s,t)}}else a.visible&&w.push(e,i,a,n,ut.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)X(i[e],t,n,r)}function ni(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),I===!0&&_n.setGlobalState(j.clippingPlanes,n),r&&H.viewport(le.copy(r)),i.length>0&&ii(i,t,n),a.length>0&&ii(a,t,n),o.length>0&&ii(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function ri(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=V.has(`EXT_color_buffer_half_float`)||V.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new gt(1,1,{generateMipmaps:!0,type:e?he:sn,minFilter:ot,samples:Math.max(4,tn.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:an.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(fe),(pe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),pt&&q.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),I===!0&&_n.setGlobalState(j.clippingPlanes,r),ii(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),V.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ai(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(fe,pe),d!==void 0&&(r.viewport=d),j.toneMapping=u}function ii(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ai(o,t,n,s,l,c)}}function ai(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function oi(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function si(e,t,n){t.isScene!==!0&&(t=dt);let r=U.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=pn.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=pn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=cn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ui(e,s),d}else s.uniforms=pn.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,j),d=pn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=_n.uniform),ui(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=oi(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ci(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=si(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function li(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ui(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function di(e,t,n,r,i){t.isScene!==!0&&(t=dt),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?j.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:an.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=cn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=T.state.lights;if(I===!0&&(L===!0||e!==ce)){let t=e===ce&&r.id===se;_n.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==_n.numPlanes||v.numIntersection!==_n.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===oi(T.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?ci(r,t,i,s,h):si(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let w=!1,E=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(H.useProgram(S.program)&&(D=E=w=!0),r.id!==se&&(se=r.id,E=!0),w||ce!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(B,`projectionMatrix`,e.projectionMatrix),O.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(B,lt.setFromMatrixPosition(e.matrixWorld)),tn.logarithmicDepthBuffer&&O.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(B,`sunShadowMap`,y.state.sunShadowMap,W),y.state.directionalShadowMap.length>0&&O.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,W),y.state.spotShadowMap.length>0&&O.setValue(B,`spotShadowMap`,y.state.spotShadowMap,W),y.state.pointShadowMap.length>0&&O.setValue(B,`pointShadowMap`,y.state.pointShadowMap,W)),i.isSkinnedMesh){O.setOptional(B,i,`bindMatrix`),O.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(B,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(O.setOptional(B,i,`batchingTexture`),O.setValue(B,`batchingTexture`,i._matricesTexture,W),O.setOptional(B,i,`batchingIdTexture`),O.setValue(B,`batchingIdTexture`,i._indirectTexture,W),O.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(B,`batchingColorTexture`,i._colorsTexture,W));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&tr.update(i,n,S),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=cp()),E){if(O.setValue(B,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&fi(k,D),a&&r.fog===!0&&K.refreshFogUniforms(k,a),K.refreshMaterialUniforms(k,r,_e,ge,T.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}gl.upload(B,li(v),k,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gl.upload(B,li(v),k,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(B,`center`,i.center),O.setValue(B,`modelViewMatrix`,i.modelViewMatrix),O.setValue(B,`normalMatrix`,i.normalMatrix),O.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sr.update(n,S),sr.bind(n,S)}}return S}function fi(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ie=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,H.viewport(le),H.scissor(ue),H.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(nt).multiplyScalar(_e).round(),ue.copy(rt).multiplyScalar(_e).round(),de=it;if(n!==0&&(r=te),H.bindFramebuffer(B.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(le),H.scissor(ue),H.setScissorTest(de),i){let r=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}se=-1};function Z(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tn.textureFormatReadable(e.format),t.__typeReadable=tn.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(B.READ_FRAMEBUFFER);H.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Z(o);if(u.__formatReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,ir.convert(c),ir.convert(l),a)}finally{H.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(B.READ_FRAMEBUFFER);H.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=Z(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,ir.convert(u),ir.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(B.READ_FRAMEBUFFER,o);let h=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await m(B,h,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(h),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),H.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ir.convert(t.format),_=ir.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=B.TEXTURE_2D),H.activeTexture(B.TEXTURE0),H.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(B.UNPACK_ROW_LENGTH),b=H.getParameter(B.UNPACK_IMAGE_HEIGHT),x=H.getParameter(B.UNPACK_SKIP_PIXELS),S=H.getParameter(B.UNPACK_SKIP_ROWS),C=H.getParameter(B.UNPACK_SKIP_IMAGES);H.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(B.UNPACK_SKIP_PIXELS,l),H.pixelStorei(B.UNPACK_SKIP_ROWS,u),H.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(B.READ_FRAMEBUFFER,N),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(B.UNPACK_ROW_LENGTH,y),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(B.UNPACK_SKIP_PIXELS,x),H.pixelStorei(B.UNPACK_SKIP_ROWS,S),H.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){ie=0,oe=0,P=null,H.reset(),or.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=an._getDrawingBufferColorSpace(e),t.unpackColorSpace=an._getUnpackColorSpace()}};function up(e){let t=new i,n=new I({color:0xb9bab6,side:2}),r=new O({transparent:!0,depthWrite:!1,side:2,fog:!0,uniforms:gn.merge([Z.fog,{tone:{value:new G(0xaeb4b6)}}]),vertexShader:`attribute vec3 along; attribute vec2 side; varying float vA;
#include <common>
#include <fog_pars_vertex>
void main() { vec4 mvPosition = modelViewMatrix * vec4( position, 1. ); vec3 d = normalize( ( modelViewMatrix * vec4( along, 0. ) ).xyz ), n = normalize( cross( d, normalize( mvPosition.xyz ) ) + vec3( 1e-5 ) ); float w = max( side.y, -mvPosition.z * .00075 / projectionMatrix[1][1] ); vA = pow( side.y / w, .5 ); mvPosition.xyz += n * side.x * w; gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform vec3 tone; varying float vA;
#include <common>
#include <fog_pars_fragment>
void main() { gl_FragColor = vec4( tone, vA );
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`}),a=(t,n,r)=>e.near(t,n,r).filter(t=>e.edges[t.e].st===1&&t.y>40),o=(e,t)=>Math.max(...a(e,t,45).map(e=>e.y)),s=e=>{let n=new L,i=e.length/7,a=new Float32Array(i*12),o=new Float32Array(i*12),s=new Float32Array(i*8),c=[];for(let t=0;t<i;t++){let n=e.slice(t*7,t*7+7);for(let e=0;e<4;e++){let r=e>>1;a.set(n.slice(r*3,r*3+3),t*12+e*3),o.set([n[3]-n[0],n[4]-n[1],n[5]-n[2]],t*12+e*3),s.set([e&1?1:-1,n[6]],t*8+e*2)}c.push(t*4,t*4+1,t*4+2,t*4+1,t*4+3,t*4+2)}n.setAttribute(`position`,new K(a,3)),n.setAttribute(`along`,new K(o,3)),n.setAttribute(`side`,new K(s,2)),n.setIndex(c);let l=new B(n,r);l.renderOrder=3,l.layers.set(1),t.add(l)},c=(e,r)=>{let i=new L;i.setAttribute(`position`,new N(e,3)),i.setIndex(r);let a=i.toNonIndexed();a.computeVertexNormals();let o=new B(a,n);o.layers.set(1),t.add(o)},l=(e,t,n)=>{let r=Math.hypot(t[0]-e[0],t[2]-e[2]),i=[(t[0]-e[0])/r,(t[2]-e[2])/r],a=[],o=[];for(let t of n){let n=a.length/3;for(let[n,o]of[[4,-3],[4,3],[r-4,3],[r-4,-3]])for(let r of[0,7])a.push(e[0]+i[0]*n-i[1]*o,t+r,e[2]+i[1]*n+i[0]*o);for(let e=0;e<4;e++){let t=n+e*2,r=n+(e+1)%4*2;o.push(t,t+1,r,r,t+1,r+1)}o.push(n,n+2,n+4,n,n+4,n+6,n+1,n+5,n+3,n+1,n+7,n+5)}c(a,o)};{let e=[[-8658,208.5,-8737.7],[-8669.3,206.7,-8776.2]],t=[[-9977.7,207.2,-8343.6],[-9989.1,207,-8381.9]],n=[],r=Math.hypot(t[0][0]-e[0][0],t[0][2]-e[0][2]),i=(t[0][0]-e[0][0])/r,u=(t[0][2]-e[0][2])/r,d=t=>[(e[0][0]+e[1][0])/2+i*t,(e[0][2]+e[1][2])/2+u*t],f=e=>o(...d(e)),p=355.5,m=f(r/2)+4;if(isFinite(m)){let o=f(r+p-6),h=isFinite(o)?o:m-8,g=e=>e<0?204+(204-f(0))*e/300:e<=r?m+(204-m)*(2*e/r-1)**2:(e=>204+(h-204)*e-34*e*(1-e))((e-r)/p);for(let t of e){let e=e=>[t[0]+i*e,g(e),t[2]+u*e];for(let t=-300;t<r+p;t+=t<0?300:13.77){let i=e(t),a=e(t<0?0:Math.min(r+p,t+13.77));n.push(...i,...a,.55)}for(let t=18;t<r+p-10;t+=18){let i=e(t),a=f(t);Math.abs(t-r)>8&&isFinite(a)&&i[1]>a+1&&n.push(...i,i[0],a-.5,i[2],.1)}}s(n);let _=[],v=[],y=0;for(let e=-60;e<=r+p;e+=6){let[t,n]=d(e),r=a(t,n,24).sort((e,t)=>t.y-e.y),o=r[0]?.y;if(o===void 0)continue;let s=e=>(r.filter(r=>(-(r.x-t)*u+(r.z-n)*i)*e>2)[0]?.y??o)-1.25,c=s(-1),l=s(1),f=Math.min(c,l)-6.9;for(let[e,r]of[[-3,c],[-18,c],[-20.5,c-3],[-18,f],[18,f],[20.5,l-3],[18,l],[3,l]])_.push(t-u*e,r,n+i*e);if(y)for(let e=0;e<8;e++){let t=(y-1)*8+e,n=(y-1)*8+(e+1)%8;v.push(t,t+8,n,n,t+8,n+8)}y++}c(_,v);for(let[n,r]of[e,t])l(n,r,[55,108,150,196])}}let u=(t,n,r,i,o,c,l)=>{let u=[];t.forEach((s,d)=>{for(let f of[-1,1]){let p=t[d+f]??t[d-f],m=t[d+f]?1:-1,h=Math.hypot(p[0]-s[0],p[2]-s[2]),g=(p[0]-s[0])/h*m,_=(p[2]-s[2])/h*m,v=Math.min(n*r,i(d,f));for(let t=1;t<=n;t++){let r=8+(v-8)*t/n,i=s[0]+g*r,d=s[2]+_*r,f=a(i,d,45).map(t=>({h:t,o:-(t.x-i)*_+(t.z-d)*g,w:e.edges[t.e].w/2+1})).sort((e,t)=>Math.abs(e.o)-Math.abs(t.o)),p=f.find(e=>e.o<0),m=f.find(e=>e.o>0);if(c===`leg`){let e=f.filter(e=>Math.abs(e.o)<Math.abs(f[0].o)+4).sort((e,t)=>t.h.y-e.h.y)[0];if(e){let r=e.o-Math.sign(e.o)*e.w,a=s[1]-4-(s[1]-4-o)*(1-t/n);u.push(s[0],a,s[2],i-_*r,e.h.y-.4,d+g*r,l)}}else for(let[e,r]of[[p,-1],[m,1]])if(e)for(let a of c===`all`?[-1,1]:[r]){let r=e.o+e.w*a,c=s[1]-4-(s[1]-4-o)*(1-t/n);u.push(s[0],c,s[2],i-_*r,e.h.y-.4,d+g*r,l)}}}}),u.length&&s(u)};u([[-5134,298,-6073.8],[-4349.8,298,-5424.6]],28,18,(e,t)=>e===0==(t===1)?500:289,178,`outer`,.09),u([[-8927.6,172,-10387.4],[-8729.4,200,-9985],[-8519.7,165,-9559.7]],16,13.5,(e,t)=>e===0&&t===-1||e===2&&t===1?127:222,120,`all`,.09);let d=[[-11044.7,150.3,-7896],[-11396.8,149.5,-7649.2]],f=[[-11069.1,150.2,-7930.8],[-11421.2,149.5,-7684.1]];for(let e of[d,f])u(e,22,9.7,(e,t)=>e===0==(t===1)?213:158,95,`leg`,.09);return d.forEach((e,t)=>l(e,f[t],[38,88,140])),t}var dp=(e,t,n,r)=>{fp.length=0;let i=document.createElement(`canvas`);i.width=e,i.height=t;let a=7;r(i.getContext(`2d`),()=>(a=a*16807%0x7fffffff)/0x7fffffff);let o=new er(i);if(o.wrapS=o.wrapT=M,o.colorSpace=ne,o.anisotropy=n,fp.length){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);i.fillStyle=`#000`,i.fillRect(0,0,e,t),i.fillStyle=`#fff`;for(let e of fp)i.fillRect(e[0],e[1],e[2],e[3]);let a=new er(r);a.wrapS=a.wrapT=M,a.format=p,a.anisotropy=n,o.userData={panes:a}}return o},fp=[],pp=(e,t)=>t[Math.floor(e()*t.length)],mp=(e,t,n,r)=>dp(512,512,e,(e,i)=>{e.fillStyle=t,e.fillRect(0,0,512,512);for(let t=0;t<8;t++)for(let r=0;r<8;r++)e.save(),e.beginPath(),e.rect(r*64,t*64,64,64),e.clip(),n(e,r*64,t*64,i,r,t),e.restore();r?.(e,i),e.fillStyle=t,e.fillRect(0,508,4,4)}),hp=[`#33434e`,`#40525e`,`#4d616d`,`#2b3841`,`#5b6f7a`,`#3a4a4c`],gp=[`#cdb68c`,`#bfa67c`,`#d6c6a2`],_p=(e,t,n,r,i,a,o=.04)=>{fp.push([t,n,r,i]);let s=a()<o;if(e.fillStyle=s?pp(a,gp):pp(a,hp),e.fillRect(t,n,r,i),!s){let o=e.createLinearGradient(t,n,t+r*.4,n+i);o.addColorStop(0,`rgba(190,214,232,${.16+a()*.3})`),o.addColorStop(1,`rgba(190,214,232,0)`),e.fillStyle=o,e.fillRect(t,n,r,i)}if(a()<.4){e.fillStyle=pp(a,[`rgba(214,204,184,.75)`,`rgba(188,198,204,.7)`,`rgba(222,216,206,.7)`,`rgba(160,140,120,.6)`]);let o=r*(.2+a()*.35);e.fillRect(a()<.5?t:t+r-o,n,o,i)}e.fillStyle=`rgba(0,0,0,.34)`,e.fillRect(t,n,r,3),e.fillRect(t,n,2,i)},em=(e,t,n)=>{e.fillStyle=`rgba(0,0,0,.28)`,e.fillRect(t+1,n+9,16,4),e.fillStyle=`#d8d6cf`,e.fillRect(t,n,16,10),e.fillStyle=`#77756f`,e.fillRect(t+2,n+2,9,6)},tm=(e,t,n,r)=>{for(let i=0;i<n;i++){let n=t()*512,i=t()*512,a=30+t()*110,o=2+t()*7,s=e.createLinearGradient(0,i,0,i+a);s.addColorStop(0,`rgba(52,46,38,${r})`),s.addColorStop(1,`rgba(52,46,38,0)`),e.fillStyle=s;for(let t of[0,-512])e.fillRect(n,i+t,o,a)}},nm=e=>mp(e,`#f1eee8`,(e,t,n,r,i)=>{if(i%4==3)e.fillStyle=`rgba(40,38,36,.36)`,e.fillRect(t,n,64,64),e.fillStyle=`rgba(40,38,36,.25)`,e.fillRect(t,n,7,64),_p(e,t+22,n+18,18,24,r,.04),e.fillStyle=`#c9c6bf`,e.fillRect(t+48,n,3,64),r()<.6&&em(e,t+22,n+47);else{e.fillStyle=`rgba(0,0,0,.16)`,e.fillRect(t,n+60,64,4),e.fillStyle=`rgba(255,255,255,.5)`,e.fillRect(t,n+57,64,3),e.fillStyle=`#c4c0b8`,e.fillRect(t+6,n+12,52,36),_p(e,t+8,n+14,48,32,r),e.fillStyle=`#e4e1da`;for(let r of[15,31])e.fillRect(t+8+r,n+14,2,32);e.fillStyle=`rgba(0,0,0,.24)`,e.fillRect(t+6,n+48,52,3),r()<.4&&em(e,t+40,n+50)}},(e,t)=>tm(e,t,26,.1)),rm=e=>mp(e,`#8fa3af`,(e,t,n,r)=>{for(let i of[0,32]){fp.push([t+i+1,n+2,30,47]);let a=78+r()*62;e.fillStyle=r()<.025?pp(r,gp):`rgb(${a*.72},${a*.98},${a*1.16})`,e.fillRect(t+i+1,n,30,50);let o=e.createLinearGradient(t+i,n,t+i+30,n+50);o.addColorStop(0,`rgba(205,226,242,${.1+r()*.3})`),o.addColorStop(1,`rgba(205,226,242,0)`),e.fillStyle=o,e.fillRect(t+i+1,n,30,50)}e.fillStyle=`#566974`,e.fillRect(t,n+50,64,14),e.fillStyle=`#aebcc4`,e.fillRect(t,n+49,64,2),e.fillRect(t,n,2,64),e.fillRect(t+32,n,1,64)}),im=e=>mp(e,`#ebe8e1`,(e,t,n,r,i)=>{for(let i of[2,33])_p(e,t+i,n+13,29,32,r,.05);e.fillStyle=`rgba(0,0,0,.2)`,e.fillRect(t,n+45,64,3),e.fillStyle=`rgba(255,255,255,.4)`,e.fillRect(t,n+8,64,3),i%4==0&&(e.fillStyle=`#cfcbc2`,e.fillRect(t,n,9,64),e.fillStyle=`rgba(0,0,0,.22)`,e.fillRect(t+9,n,2,64)),r()<.18&&em(e,t+24,n+50)},(e,t)=>tm(e,t,14,.09)),am=e=>mp(e,`#e2dccf`,(e,t,n,r,i)=>{r()<.4&&(e.fillStyle=pp(r,[`rgba(120,150,140,.3)`,`rgba(190,160,130,.3)`,`rgba(230,226,214,.5)`,`rgba(150,140,126,.3)`]),e.fillRect(t,n,64,64)),e.fillStyle=`rgba(40,34,28,.4)`,e.fillRect(t,n+59,64,5),e.fillStyle=`#cbc4b6`,e.fillRect(t,n+54,64,5);let a=pp(r,[`#5f7a6c`,`#8b8f90`,`#e6e3dc`,`#6e5a48`,`#a9adae`]),o=40+r()*16,s=t+(64-o)/2;e.fillStyle=a,e.fillRect(s-2,n+9,o+4,34),_p(e,s,n+11,o,30,r,.05),e.fillStyle=a;let c=2+Math.floor(r()*3);for(let t=1;t<c;t++)e.fillRect(s+o*t/c-1,n+11,2,30);if(r()<.5&&e.fillRect(s,n+20,o,2),r()<.3){e.fillStyle=`rgba(60,60,58,.75)`;for(let t=0;t<o;t+=5)e.fillRect(s+t,n+27,1.5,18);e.fillRect(s,n+27,o,1.5),e.fillRect(s,n+44,o,1.5)}if(r()<.75&&em(e,s+r()*(o-16),n+44),r()<.3&&(e.fillStyle=pp(r,[`#7f98a6`,`#a8745f`,`#7d8f77`]),e.fillRect(s-3,n+4,o+6,5)),i%3==0&&(e.fillStyle=`#a39c8f`,e.fillRect(t+1,n,3,64),e.fillStyle=`rgba(0,0,0,.25)`,e.fillRect(t+4,n,1.5,64)),r()<.16){e.fillStyle=`rgba(70,70,68,.8)`,e.fillRect(t+8,n+40,46,1);for(let i=0;i<5;i++)e.fillStyle=pp(r,[`#c9d3da`,`#a25450`,`#4f6d92`,`#d8cda8`,`#6c7f63`]),e.fillRect(t+10+i*9,n+41,6,9+r()*5)}},(e,t)=>tm(e,t,80,.22)),om=e=>mp(e,`#efece4`,(e,t,n,r,i,a)=>{a===0&&(e.fillStyle=`rgba(96,132,150,.38)`,e.fillRect(t,n,64,64)),i%4==0&&(e.fillStyle=`rgba(150,120,96,.22)`,e.fillRect(t,n,64,64));for(let[i,a]of[[6,24],[38,18]])e.fillStyle=`#b5b1a8`,e.fillRect(t+i-2,n+14,a+4,27),_p(e,t+i,n+16,a,23,r,.04),e.fillStyle=`#d9d6ce`,e.fillRect(t+i+a/2-1,n+16,2,23);e.fillStyle=`rgba(0,0,0,.13)`,e.fillRect(t,n+61,64,3),r()<.5&&em(e,t+8+r()*10,n+44),e.fillStyle=`rgba(0,0,0,.16)`,e.fillRect(t+62,n,2,64)},(e,t)=>tm(e,t,30,.12)),sm=e=>dp(2048,512,e,(e,t)=>{let n=(t,n,r,i,a)=>{e.fillStyle=t,e.fillRect(n,r,i,a)},r=(t,n,r,i,a,o)=>{let s=e.createLinearGradient(0,n,0,n+i);s.addColorStop(0,a),s.addColorStop(1,o),e.fillStyle=s,e.fillRect(t,n,r,i)},i=(e,r,i,a,o,s)=>{n(o,e,r,i,a);for(let o=0;o<a;o+=s)for(let c=0;c<i;c+=s*2)n(`rgba(${t()<.5?`0,0,0`:`255,255,255`},${t()*.09})`,e+c,r+o,Math.min(s*2,i-c),Math.min(s,a-o));for(let t=0;t<a;t+=s)n(`rgba(0,0,0,.13)`,e,r+t,i,1);for(let t=0;t<i;t+=s*2)n(`rgba(0,0,0,.1)`,e+t,r,1,a)},a=(e,r,i,a,o,s)=>{for(let c=0;c<a;c++){for(let a=2;a<i-6;){let l=5+t()*9,u=o*(.26+t()*.3),d=pp(t,s),f=r+c*o+o-4;for(let r=1+Math.floor(t()*5);r>0&&a+l<i;r--,a+=l+1)n(d,e+a,f-u,l,u),n(`rgba(255,255,255,.3)`,e+a+1,f-u*.7,l-2,u*.28),n(`rgba(0,0,0,.2)`,e+a+l-1,f-u,1,u);a+=t()<.25?8+t()*12:1}n(`rgba(28,24,20,.85)`,e,r+c*o+o-4,i,3)}},o=(e,t,i,a,o)=>{r(e,t,i,a,o?`#a98f66`:`#8d9088`,o?`#2c241c`:`#2a2b2a`);for(let r=0;r<4;r++)n(o?`rgba(255,226,170,.8)`:`rgba(240,246,240,.8)`,e+i*(.06+r*.24),t+10+r%2*7,i*.13,3)},s=(t,r,i,a)=>{let o=e.getTransform();fp.push([t+o.e,r+o.f,i,a]),n(`rgba(150,176,190,.2)`,t,r,i,a),e.fillStyle=`rgba(225,238,245,.1)`,e.beginPath(),e.moveTo(t+i*.3,r),e.lineTo(t+i*.62,r),e.lineTo(t+i*.28,r+a),e.lineTo(t,r+a),e.lineTo(t,r+a*.75),e.fill()},c=(e,i,a,o,s)=>{n(s,e,i,a,o);for(let t=0;t<o;t+=6)n(`rgba(255,255,255,.14)`,e,i+t,a,2),n(`rgba(0,0,0,.24)`,e,i+t+4,a,2);for(let n=0;n<7;n++)r(e+t()*a*.9,i+o*t()*.6,4+t()*20,o*.4,`rgba(74,56,38,.16)`,`rgba(74,56,38,0)`);n(`rgba(0,0,0,.5)`,e,i+o-5,a,5)},l=[`#a4574a`,`#c2a45c`,`#5f7f68`,`#cfc9bb`,`#5c7288`,`#83644c`,`#b08860`,`#8f9496`],u=[`#c08a44`,`#87995c`,`#a65a48`,`#cbb876`,`#6f8a55`,`#b9764a`];[[`glass`,`#e4e2da`,`#3a3c3d`],[`stall`,`#3f6152`,`#8f8b82`],[`shut`,`#7e3b36`,`#9a9c9b`],[`cafe`,`#4a382c`,`#6b513b`],[`stairs`,``,`#bcb3a0`],[`glass`,`#2b2e31`,`#b7babb`],[`wares`,`#c9b98d`,`#8c887e`],[`shut`,`#d5d1c6`,`#7d8b93`],[`cafe`,`#8c332d`,`#a59a86`],[`glass`,`#3d5670`,`#d3d3ce`],[`doors`,``,`#a9a79f`],[`stall`,`#d9d4c6`,`#a09b90`],[`bank`,`#51565a`,`#77726a`],[`shut`,`#5a5f61`,`#a7a297`],[`wares`,`#e0ddd4`,`#77756f`],[`stairs`,``,`#7f8c86`]].forEach(([d,f,p],m)=>{if(e.save(),e.beginPath(),e.rect(m%8*256,Math.floor(m/8)*256,256,256),e.clip(),e.translate(m%8*256,Math.floor(m/8)*256),n(`#4c4a47`,0,0,256,256),d===`glass`){o(14,84,228,166,m===5),a(22,162,64,2,34,l),a(164,162,70,2,34,l),n(`rgba(20,20,20,.35)`,92,154,58,96),s(14,84,228,166);for(let e of[0,.34,.6,1])n(p,14+223*e,84,5,166);n(p,14,84,228,5),n(p,14,120,228,3),n(p,14,241,228,9),n(`#c9cccd`,141.68,170,3,34)}else if(d===`stall`){o(14,84,228,166,!0),a(14,106,228,3,26,l);for(let r=0;r<3;r++){let i=184+r*20;n(`#6f5b45`,14,i+8,228,14);for(let r=0;r<228;r+=32){let a=pp(t,u);n(`rgba(0,0,0,.35)`,14+r,i-3,31,12);for(let n=0;n<14;n++)e.fillStyle=a,e.globalAlpha=.75+t()*.25,e.beginPath(),e.arc(14+r+4+t()*23,i+1+t()*7,3.2,0,7),e.fill();e.globalAlpha=1}}n(`#3b3530`,14,242,228,8);for(let e=0;e<3;e++)n(`#e9d9ae`,54+e*68,96,8,7),n(`rgba(255,240,200,.2)`,46+e*68,92,24,20)}else if(d===`shut`)c(14,84,228,166,p),m===13?(n(`#26231f`,20,168,216,82),a(30,180,90,2,32,[`#6b6d6c`,`#8a6a4a`,`#55606a`]),n(`rgba(0,0,0,.5)`,14,166,228,6)):(n(`#5c5e5f`,121,224,14,7),m===7&&(n(`rgba(210,206,194,.55)`,44,160,26,18),n(`rgba(206,196,170,.5)`,80,166,18,24)));else if(d===`cafe`){o(14,84,228,166,!0);for(let t=0;t<4;t++)n(`rgba(24,18,14,.75)`,86+t*40,162,22,40),e.fillStyle=`rgba(255,214,140,.85)`,e.beginPath(),e.arc(98+t*40,124,5,0,7),e.fill();s(14,84,228,166),i(76,188,166,62,p,10),n(`#2f2a26`,14,84,60,166),n(`#6a5c48`,22,94,44,144),s(22,94,44,144),n(`#c9b27c`,59,170,3,28);for(let e of[62,126,223])n(`#2f2a26`,14+e,84,5,104);n(`#2f2a26`,76,184,166,6)}else if(d===`wares`){o(14,84,228,166,!1);for(let[e,t]of[[4,62],[162,62]])a(14+e,100,t,5,29,l);a(92,140,70,2,26,l),n(`rgba(16,16,16,.45)`,84,194,86,56);for(let e=0;e<5;e++)n(pp(t,l),90+e*16,110,9,20+t()*16);n(`#9b978c`,18,216,58,34),a(20,192,54,1,26,l)}else if(d===`stairs`){i(0,20,256,236,p,11),n(`#1d1c1b`,84,70,88,180);for(let e=0;e<9;e++)n(`rgb(${112-e*9},${108-e*9},${100-e*9})`,90,240-e*12,76,6);n(`#a5aaac`,80,66,96,6);for(let e of[80,171])n(`#a5aaac`,e,66,5,184);for(let e=0;e<7;e++)n(`rgba(178,184,186,.85)`,88+e*6,72,2,172);for(let e of[114,180])n(`#a5aaac`,86,e,44,4);for(let e=0;e<5;e++)for(let t=0;t<3;t++)n(`#8d9294`,190+t*17,134+e*13,15,11),n(`#3a3c3d`,193+t*17,137+e*13,9,2);n(`#d9d6cc`,24,128,36,22),n(`rgba(0,0,0,.35)`,24,150,36,2)}else if(d===`doors`){i(0,20,256,236,p,16);for(let[e,t]of[[28,74],[102,74]]){n(`#7a7f80`,e,84,t,166),n(`rgba(0,0,0,.35)`,e,84,2,166);for(let r of[98,194])for(let i=0;i<7;i++)n(`rgba(0,0,0,.35)`,e+10,r+i*6,t-20,3),n(`rgba(255,255,255,.18)`,e+10,r+i*6+3,t-20,1)}n(`#c4c7c7`,97,166,4,14),n(`#8b8d8b`,196,60,40,44);for(let e=0;e<6;e++)n(`rgba(0,0,0,.4)`,199,64+e*6,34,3);for(let e of[190,206])n(`#b3afa5`,e,20,7,256)}else{i(0,20,256,236,p,24),o(28,84,200,166,!1),s(28,84,200,166);for(let e of[28,92,128,164,223])n(`#c3c6c7`,e,84,5,166);n(`#c3c6c7`,28,84,200,5),n(`#c3c6c7`,28,122,200,4),n(`#c3c6c7`,28,242,200,8)}if(f){n(f,6,24,244,52),r(6,24,244,52,`rgba(255,255,255,.1)`,`rgba(0,0,0,.16)`),n(`rgba(0,0,0,.35)`,6,24,244,2),n(`rgba(255,255,255,.25)`,6,26,244,1);for(let e=0;e<6;e++)r(8+t()*230,24,2+t()*8,52,`rgba(50,42,32,.2)`,`rgba(50,42,32,0)`);r(6,76,244,18,`rgba(0,0,0,.6)`,`rgba(0,0,0,0)`);for(let e of[92,168])n(`rgba(0,0,0,.14)`,e,24,1,52)}if(m===1||m===8||m===14){let t=m===1?`#6f8577`:m===8?`#94604f`:`#7b8791`;for(let n=0;n<16;n++)e.fillStyle=n%2&&m!==14?`#d3cfc3`:t,e.beginPath(),e.moveTo(10+n*14.75,78),e.lineTo(10+(n+1)*14.75,78),e.lineTo(10+(n+1)*14.75,100),e.arc(10+(n+.5)*14.75,100,7.4,0,Math.PI),e.fill();r(10,78,236,22,`rgba(255,255,255,.12)`,`rgba(0,0,0,.2)`),r(10,107,236,16,`rgba(0,0,0,.45)`,`rgba(0,0,0,0)`)}for(let e of[0,245])n(`#a5a198`,e,20,11,256),r(e,170,11,86,`rgba(48,40,32,0)`,`rgba(48,40,32,.45)`);n(`rgba(0,0,0,.28)`,11,78,5,256),r(0,222,256,34,`rgba(30,26,22,0)`,`rgba(30,26,22,.42)`),n(`#b1ada4`,0,0,256,20),n(`rgba(0,0,0,.35)`,0,20,256,4),e.restore()})}),cm=(e,t,n,r,i)=>dp(256,256,e,(e,a)=>{e.fillStyle=`#e6e6e6`,e.fillRect(0,0,256,256);for(let t=0;t<i;t++){let t=a()*256,n=a()*256,r=20+a()*50,i=a()<.5?0:255;for(let a of[-256,0,256])for(let o of[-256,0,256]){let s=e.createRadialGradient(t+a,n+o,0,t+a,n+o,r);s.addColorStop(0,`rgba(${i},${i},${i},.07)`),s.addColorStop(1,`rgba(${i},${i},${i},0)`),e.fillStyle=s,e.fillRect(0,0,256,256)}}for(let i=0;i<t;i++){let t=n+a()*(r-n);e.fillStyle=`rgba(${t},${t},${t},.55)`,e.fillRect(a()*256,a()*256,1+a()*1.4,1+a()*1.4)}}),lm=e=>dp(512,256,e,(e,t)=>{e.fillStyle=`#e4e2dc`,e.fillRect(0,0,512,256);for(let n=0;n<26;n++){let n=t()*512,r=t()*256,i=20+t()*60,a=t()<.6?`70,64,54`:`255,255,255`;for(let t of[-512,0,512])for(let o of[-256,0,256]){let s=e.createRadialGradient(n+t,r+o,0,n+t,r+o,i);s.addColorStop(0,`rgba(${a},.13)`),s.addColorStop(1,`rgba(${a},0)`),e.fillStyle=s,e.fillRect(0,0,512,256)}}for(let n=0;n<90;n++){let n=t()*512,r=1+t()*7;e.fillStyle=`rgba(58,52,42,${.03+t()*.09})`;let i=t()*256,a=60+t()*190;for(let t of[-256,0])e.fillRect(n,i+t,r,a)}for(let n=0;n<5e3;n++){let n=t()<.5?90:255;e.fillStyle=`rgba(${n},${n},${n},.12)`,e.fillRect(t()*512,t()*256,1.5,1.5)}e.fillStyle=`rgba(50,46,40,.5)`,e.fillRect(0,0,2,256),e.fillStyle=`rgba(50,46,40,.22)`,e.fillRect(256,0,1.5,256)}),um=e=>cm(e,16e3,188,250,10),dm=e=>cm(e,2600,185,250,26),fm=e=>dp(256,256,e,(e,t)=>{e.fillStyle=`#7d7973`,e.fillRect(0,0,256,256);for(let n=0;n<16;n++)for(let r=-1;r<8;r++){let i=158+t()*46,a=t()*8;e.fillStyle=`rgb(${i+a},${i+a*.3},${i-5})`,e.fillRect(r*32+n%2*16+1,n*16+1,30.5,14.5),r<0&&e.fillRect(r*32+256+n%2*16+1,n*16+1,30.5,14.5)}e.fillStyle=`#f2f1ee`;for(let t of[0,254])for(let n of[0,254])e.fillRect(t,n,2,2)});function pm(e){let t=1536,n=dp(t,768,1,(n,r)=>{let i=n.createLinearGradient(0,0,0,768);i.addColorStop(0,`#1f5ca6`),i.addColorStop(.2,`#3f83c6`),i.addColorStop(.37,`#86b6dd`),i.addColorStop(.46,`#bcd4e6`),i.addColorStop(.495,e),i.addColorStop(1,e),n.fillStyle=i,n.fillRect(0,0,t,768);let a=Array.from({length:4096},r),o=(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),o=e-r,s=t-i,c=o*o*(3-2*o),l=s*s*(3-2*s),u=(e,t)=>a[(e%n+n)%n*37+t*113&4095];return(u(r,i)*(1-c)+u(r+1,i)*c)*(1-l)+(u(r,i+1)*(1-c)+u(r+1,i+1)*c)*l},s=(e,t,n,r)=>{let i=0,a=.5;for(let s=0;s<r;s++)i+=a*o(e,t,n),e*=2,t=t*2+17,n*=2,a*=.5;return i},c=(e,t,n)=>{let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)},l=n.getImageData(0,0,t,384),u=l.data;for(let e=0;e<384;e++){let n=e/384,r=1-n,i=1/(r*1.6+.09);for(let a=0;a<t;a++){let o=a/t,l=s(o*34,i*2.6,34,5),d=c(s(o*13+3,i*4.5,13,4),.45,.85)*.22*c(r,.22,.5),f=c(l,.5,.66)*c(n,.3,.62)*(1-c(n,.95,.995)),p=c(l-s(o*34+.2,i*2.6+.14,34,3)*.55,.16,.36),m=(e*t+a)*4;for(let e=0;e<3;e++){let t=[205,212,224][e],n=[255,252,246][e],r=u[m+e];r+=(250-r)*d,r+=(t+(n-t)*p-r)*f*.92,u[m+e]=r}}}n.putImageData(l,0,0)});return n.mapping=303,n}function mm(e){let t=document.createElement(`canvas`);t.width=256,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`rgba(150,155,158,.05)`,n.fillRect(0,0,256,128),n.fillStyle=`#a4a9ac`,n.fillRect(0,2,256,13),n.fillRect(0,98,256,10);for(let e=0;e<12;e++)n.fillRect(e*21.333+7,8,7,94);n.fillRect(0,0,14,128);let r=new er(t);return r.wrapS=M,r.colorSpace=ne,r.anisotropy=e,r}function hm(e){let t=document.createElement(`canvas`);t.width=128,t.height=192;let n=t.getContext(`2d`);n.fillStyle=`#121314`,n.fillRect(0,0,128,192);let r=(e,t,r,i,a,o)=>{n.fillStyle=i?a:o,n.beginPath(),n.arc(e,t,r,0,7),n.fill()};r(32,34,23,!e,`#ff2a1c`,`#3a100c`),r(32,96,23,!1,`#ffb020`,`#3d2a08`),r(32,158,23,e,`#20f08a`,`#0a3320`),r(96,50,30,e,`#ff2a1c`,`#3a100c`),r(96,142,30,!e,`#20f08a`,`#0a3320`);let i=new er(t);return i.colorSpace=ne,i}function gm(e){return dp(512,1024,e,(e,t)=>{let n=e=>1024*(1-e);e.fillStyle=`#fff`,e.fillRect(0,0,512,1024);for(let r=0;r<4;r++)for(let i=0;i<2;i++){let a=244+t()*11;e.fillStyle=`rgb(${a},${a},${a})`,e.fillRect(r*128,n((i+1)*.25),128,256)}e.fillStyle=`#a9aca8`;for(let t=0;t<4;t++)e.fillRect(t*128,n(.5),3,512);e.fillRect(0,n(.25),512,4);let r=e.createLinearGradient(0,n(.14),0,n(0));r.addColorStop(0,`rgba(70,66,58,0)`),r.addColorStop(1,`rgba(70,66,58,.34)`),e.fillStyle=r,e.fillRect(0,n(.14),512,144);let i=(r,i,a,o)=>{e.fillStyle=`#eee`,e.fillRect(0,n(i),512,(i-r)*1024);for(let s=0;s<a;s++){let a=o+t()*(255-o);e.fillStyle=`rgba(${a},${a},${a},.5)`,e.fillRect(t()*512,n(i)+t()*((i-r)*1024-2),2,2)}};i(.5,.75,9e3,190),e.fillStyle=`rgba(120,120,120,.5)`,e.fillRect(0,n(.75),2,256),i(.75,.955,16e3,175)})}function _m(e=!1){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=7,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;if(e){let e=Array.from({length:34},(e,t)=>{let n=t*2.4,r=Math.sqrt((t+.5)/34)*104;return[128+Math.cos(n)*r+i()*14-7,128+Math.sin(n)*r*.88+i()*14-7,13+i()*11]});for(let t=0;t<2300;t++){let[r,a,o]=e[Math.floor(i()*34)],s=i()*6.283,c=Math.sqrt(i())*o,l=r+Math.cos(s)*c,u=a+Math.sin(s)*c*.8,d=13+i()*15+(128-u)*.09+t/2300*11;n.fillStyle=`hsl(${80+i()*32},${24+i()*16}%,${d}%)`,n.beginPath(),n.ellipse(l,u,3+i()*3.5,1.6+i()*2,i()*3.14,0,7),n.fill()}}else for(let e=0;e<1500;e++){let t=i()*6.283,r=Math.sqrt(i())*(92+22*Math.sin(t*5+1)+10*Math.sin(t*11)),a=128+Math.cos(t)*r,o=128+Math.sin(t)*r*.86,s=13+i()*16+(128-o)*.11+e/1500*9;n.fillStyle=`hsl(${82+i()*30},${26+i()*16}%,${s}%)`,n.beginPath(),n.ellipse(a,o,3+i()*5,2+i()*3,i()*3.14,0,7),n.fill()}let a=new er(t);return a.colorSpace=ne,a}function eh(e=!1){let t=[],n=[],r=[],i=[],a=[0,4.7,0],o=(e,o,s)=>{let c=t.length/3;for(let[i,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let l=[0,1,2].map(t=>e[t]+o[t]*i+s[t]*c),u=l.map((e,t)=>e-a[t]),d=Math.hypot(...u)||1;t.push(...l),n.push((i+1)/2,(c+1)/2);let f=[u[0]/d,u[1]/d+.45,u[2]/d],p=Math.hypot(...f);r.push(f[0]/p,f[1]/p,f[2]/p)}i.push(c,c+1,c+2,c,c+2,c+3)};if(e){for(let e=0;e<3;e++){let t=e*Math.PI/3;o([0,4.7,0],[Math.cos(t)*2.9,0,-Math.sin(t)*2.9],[0,2.5,0])}o([0,4.9,0],[2.6,0,0],[0,0,2.6])}else{for(let e=0;e<3;e++){let t=e*Math.PI/3+.3;o([0,4.7,0],[Math.cos(t)*2.5,0,-Math.sin(t)*2.5],[0,2.3,0])}for(let e=0;e<9;e++){let t=e*2.4,n=3.5+e%3*1.25,r=e%3==2?.9:1.6,i=1.35+e%2*.25,a=.35*(e%2?1:-1);o([Math.cos(t)*r,n,Math.sin(t)*r],[-Math.sin(t)*i,a,Math.cos(t)*i],[Math.cos(t)*-.5,i,Math.sin(t)*-.5])}o([0,5.6,0],[2,.2,0],[0,0,2])}let s=new L;return s.setAttribute(`position`,new N(t,3)),s.setAttribute(`uv`,new N(n,2)),s.setAttribute(`normal`,new N(r,3)),s.setIndex(i),s}function th(){let e=[],t=[],n=[],r=[];for(let[i,[a,o,s,c]]of[[1.35,4.35,.45,1.35],[-.95,4.75,.95,1.3],[-.45,4.2,-1.35,1.3],[.3,5.85,-.15,1.3],[1.3,3.75,-1.15,1.05],[-1.75,3.8,-.25,1.05],[.35,3.6,1.7,1.05]].entries())for(let l=0;l<3;l++){let u=i*1.9+l*1.57,d=l<2?[Math.cos(u),.12,Math.sin(u)]:[Math.cos(u),.25,Math.sin(u)],f=l<2?[Math.sin(u)*.25,.86,-Math.cos(u)*.25]:[-Math.sin(u),.2,Math.cos(u)],p=e.length/3;for(let[r,i]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let l=[0,1,2].map(e=>(d[e]*r+f[e]*i)*c),u=[a+l[0],o+l[1],s+l[2]],p=[l[0]/c+u[0]*.3,l[1]/c+(u[1]-4.6)*.3+.5,l[2]/c+u[2]*.3],m=Math.hypot(...p)||1;e.push(...u),t.push((r+1)/2,(i+1)/2),n.push(p[0]/m,p[1]/m,p[2]/m)}r.push(p,p+1,p+2,p,p+2,p+3)}let i=new L;return i.setAttribute(`position`,new N(e,3)),i.setAttribute(`uv`,new N(t,2)),i.setAttribute(`normal`,new N(n,3)),i.setIndex(r),i}function nh(){let e=[],t=[],n=[],r=new z(0,1,0),i=(i,a,o,s,c)=>{let l=new z(a[0]-i[0],a[1]-i[1],a[2]-i[2]).normalize(),u=new P().setFromUnitVectors(r,l),d=e.length/3;for(let r=0;r<=c;r++){let l=r/c*Math.PI*2,f=new z(Math.sin(l),0,Math.cos(l)).applyQuaternion(u);if(e.push(i[0]+f.x*o,i[1]+f.y*o,i[2]+f.z*o,a[0]+f.x*s,a[1]+f.y*s,a[2]+f.z*s),t.push(f.x,f.y,f.z,f.x,f.y,f.z),r){let e=d+r*2;n.push(e-2,e,e-1,e-1,e,e+1)}}};i([0,-.4,0],[.02,.35,0],.24,.15,6),i([.02,.35,0],[.1,2.3,.05],.15,.115,6);for(let[e,t,n,r]of[[1.15,4.3,.35,.075],[-.75,4.6,.75,.08],[-.35,4.2,-1.1,.07],[.25,5.3,-.1,.085]])i([.1,2.2,.05],[e,t,n],r,.03,4);let a=new L;return a.setAttribute(`position`,new N(e,3)),a.setAttribute(`normal`,new N(t,3)),a.setIndex(n),a}function rh(){let e=document.createElement(`canvas`);e.width=128,e.height=256;let t=e.getContext(`2d`);t.lineCap=`round`;for(let e=0;e<46;e++){let n=236-e*4.8,r=50*Math.sin(Math.PI*Math.min(1,.18+e/50))+5;for(let i of[-1,1])t.strokeStyle=`hsl(${88+e*7%14},38%,${26+e*5%13}%)`,t.lineWidth=5,t.beginPath(),t.moveTo(64,n),t.quadraticCurveTo(64+i*r*.6,n-12,64+i*r,n+4),t.stroke()}t.strokeStyle=`hsl(78,34%,40%)`,t.lineWidth=4,t.beginPath(),t.moveTo(64,254),t.lineTo(64,14),t.stroke();let n=new er(e);return n.colorSpace=ne,n}function ih(){let e=[],t=[],n=[],r=[];for(let i=0;i<13;i++){let a=i*2.4,o=i%3,s=2.3*(o===2?.75:1),c=[.1,.7,1.2][o],l=[1.5,.8,.1][o],u=Math.cos(a),d=Math.sin(a),f=e.length/3;for(let i=0;i<=3;i++){let a=i/3,o=s*a,p=6.8+c*Math.sin(a*2.2)-l*a*a;for(let r of[-.48,.48])e.push(u*o-d*r,p,d*o+u*r),t.push(+(r>0),a),n.push(u*.35,.94,d*.35);if(i){let e=f+i*2;r.push(e-2,e-1,e+1,e-2,e+1,e)}}}let i=new L;return i.setAttribute(`position`,new N(e,3)),i.setAttribute(`uv`,new N(t,2)),i.setAttribute(`normal`,new N(n,3)),i.setIndex(r),[i,new ur(.11,.19,7.1,6,1,!0).translate(0,3.3,0)]}function ah(){let e=document.createElement(`canvas`);e.width=64,e.height=128;let t=e.getContext(`2d`),n=t.createImageData(64,128);for(let e=0;e<128;e++)for(let t=0;t<64;t++){let r=(e,t)=>Math.min(1,Math.min(e,t-1-e)/13),i=r(t,64)*r(e,128);n.data[(e*64+t)*4+3]=150*i*i*(3-2*i)}return t.putImageData(n,0,0),new er(e)}var oh=2.5,sh=2.2,ch=class{map;level;keep;memo=new Map;two=new Map;constructor(e,t=0,n=6e4){this.map=e,this.level=t,this.keep=n}mix(e,t,n=NaN){let r=0,i=0;for(let a of[16,45]){for(let o of this.map.near(e,t,a)){if(this.map.edges[o.e].st!==this.level||!isNaN(n)&&Math.abs(o.y-n)>sh)continue;let e=Math.max(0,this.map.out(o))+o.d*.12,t=1/(e*e+.25)**2;r+=o.y*t,i+=t}if(i)break}return i?r/i:NaN}raw(e,t){let n=(e+8192)*32768+t+16384,r=this.memo.get(n);if(r!==void 0)return r;let i=this.mix(e*oh,t*oh);return this.memo.size>this.keep&&this.memo.clear(),this.memo.set(n,i),i}split(e,t){let n=Math.floor(e/10),r=Math.floor(t/10),i=(n+8192)*32768+r+16384,a=this.two.get(i);if(a!==void 0)return a;let o=1e9,s=-1e9;for(let e of this.map.near(n*10+5,r*10+5,24))this.map.edges[e.e].st===this.level&&(o=Math.min(o,e.y),s=Math.max(s,e.y));let c=s-o>sh;return this.two.size>this.keep&&this.two.clear(),this.two.set(i,c),c}at(e,t,n=NaN){if(this.split(e,t)){let r=1e9,i=NaN;for(let a of this.map.near(e,t,16)){if(this.map.edges[a.e].st!==this.level)continue;let e=Math.max(0,this.map.out(a))+a.d*.12+(isNaN(n)?0:Math.abs(a.y-n)*4);e<r&&(r=e,i=a.y)}if(!isNaN(i))return this.mix(e,t,i)}let r=Math.floor(e/oh),i=Math.floor(t/oh),a=e/oh-r,o=t/oh-i,s=0,c=0;for(let[e,t,n]of[[r,i,(1-a)*(1-o)],[r+1,i,a*(1-o)],[r,i+1,(1-a)*o],[r+1,i+1,a*o]]){if(n<1e-6)continue;let r=this.raw(e,t);isNaN(r)||(s+=r*n,c+=n)}return c?s/c:NaN}},lh=190,uh=120,dh=75,fh={off:[0,1],few:[42,16],normal:[100,9],many:[lh,6]},ph=[0xf2f1ec,0xe4e6e8,2237738,2895928,3820131,5992838,9081753,7173476,0xb3a68f,8010554,0xc9b9a6,5204830,0xa9bccb,0xd8c4c4],mh=[2303532,3095117,3885664,5722956,7696746,1776671,9274739],hh=[1512207,1512207,1971986,2825492,4008476,9276038],gh=[0xf0c8a8,0xe6b896,0xeccdb0,0xdcaa84,0xf0c8a8,0xb98560],_h=[1908772,3882821,5325882,3360348,9146258],eg=e=>e[Math.floor(Math.random()*e.length)],tg=e=>e.map(e=>new G(e)),ng=e=>Math.atan2(Math.sin(e),Math.cos(e)),rg=tg(ph),ig=tg(mh),ag=tg(hh),og=tg(gh),sg=tg(_h),cg=(e,t=0xffffff)=>{(e=e.index?e.toNonIndexed():e).deleteAttribute(`uv`);let n=new G(t),r=new Float32Array(e.attributes.position.count*3);for(let e=0;e<r.length;e+=3)n.toArray(r,e);return e.setAttribute(`color`,new K(r,3)),e},lg=(e,t,n)=>cg(new re(e.map(e=>new q(...e)),t).scale(1,1,n)),ug=(e,t)=>{let n=e.attributes.position,r=e.attributes.color;for(let e=0;e<n.count;e++){let i=t(n.getY(e),n.getX(e),n.getZ(e));r.setXYZ(e,r.getX(e)*i,r.getY(e)*i,r.getZ(e)*i)}return e},dg=(e,t,n,r,i,a,o,s)=>cg(new me(e,7,5).scale(t,n,r).translate(i,a,o),s),fg=(e,t,n)=>new ur(e,t,n,7,1,!0).translate(0,-n/2,0),pg=(e,t)=>new me(e,7,5).translate(0,t,0),mg=.89,hg=.43,gg=1.355,_g=.29;function e_(){return[pr([ug(lg([[.168,.87],[.166,.9],[.158,.97],[.15,1.05],[.164,1.18],[.184,1.3],[.186,1.35],[.172,1.395],[.128,1.435],[.066,1.462]],18,.62),(e,t)=>(e<.885?.72:.84+.16*Math.min(1,(e-.87)/.35))*(1-.14*Math.max(0,Math.abs(t)/.18-.7))),cg(new ie(.058,.011,5,14).rotateX(Math.PI/2-.25).scale(1,1,.95).translate(0,1.458,-.002),0xd2d2d2)]),lg([[.02,.775],[.11,.785],[.152,.84],[.15,.92],[.12,.97]],14,.62),pr([cg(new me(.1,10,8).scale(.86,1.18,1).translate(0,1.6,0)),cg(new ur(.048,.055,.14,7,1,!0).translate(0,1.47,.008)),dg(.017,.8,1.35,1,0,1.588,-.1,0xf4ece8),...[-1,1].flatMap(e=>[dg(.0125,1.25,.62,.5,e*.034,1.615,-.094,2760989),dg(.016,1.25,.22,.5,e*.035,1.638,-.093,4864562),dg(.024,.4,1.2,.8,e*.086,1.595,.004,0xf0dcd4)]),dg(.021,1.1,.3,.5,0,1.543,-.09,0xc07a70),dg(.046,1,.55,.8,0,1.513,-.043,0xfaf4f2)]),cg(new me(.104,12,7,0,6.3,0,1.55).scale(.93,1.21,1.1).rotateX(.46).translate(0,1.612,.012)),cg(new me(.105,8,7).scale(.98,1.75,.62).translate(0,1.53,.055)),lg([[.15,.98],[.19,.84],[.225,.56]],11,.8),cg(new cn(.27,.38,.13,1,1,1).translate(0,1.2,.18)),ug(pr([cg(fg(.08,.057,hg)),cg(pg(.076,-.02))]),e=>.86+.14*Math.min(1,-e/.3)),pr([cg(pg(.056,0)),cg(fg(.056,.04,.4)),dg(.05,.88,.8,1.35,0,-.415,-.012,5592410),dg(.05,.92,.58,1.75,0,-.425,-.085,5592410),cg(new ur(.05,.05,.018,12).scale(.95,1,2.45).translate(0,-.451,-.05),0xb9b6b0)]),ug(pr([cg(new me(.055,10,7).scale(.92,1,.95).translate(0,-.012,0)),cg(fg(.055,.044,_g))]),e=>1-.12*Math.min(1,-Math.min(0,e)/_g)),pr([cg(pg(.041,0)),cg(fg(.04,.031,.24))]),cg(new me(.042,6,5).scale(.7,1.35,1).translate(0,-.275,0)),new j(1,1).rotateX(-Math.PI/2)]}var t_=class{level;map;group=new i;all;lines=[];parts;n;M=new _t;Q=new P;E=new nn(0,0,0,`YXZ`);P=new z;S=new z;D=new z;wait=0;tick=0;most=fh.few;fresh=!0;cx=1e9;cz=1e9;constructor(e,t){this.level=e,this.map=t;let n=new I({vertexColors:!0,side:2}),r=new it({map:ah(),transparent:!0,opacity:.8,depthWrite:!1});this.parts=e_().map((e,t)=>{let i=new v(e,t===12?r:n,t>=7&&t<=11?380:lh);return i.frustumCulled=!1,i.count=0,i.setColorAt(0,new G(1,1,1)),i.instanceMatrix.setUsage(ee),this.group.add(i),i}),this.n=this.parts.map(()=>0),this.all=Array.from({length:lh},(e,t)=>this.dress({l:new Float32Array,i:1,t:0,d:1,v:1,x:1e9,y:0,z:1e9,h:0,step:t,on:!1,seen:!1,late:0,stand:0,side:0,turn:0}))}dress(e){let t=Math.random,n=t()<.5,r=t()<.45,i=t()<.28;return e.size=(n?.9:.955)+t()*.1,e.wide=.9+t()*t()*.36,e.top=eg(rg),e.skin=eg(og),e.hair=eg(ag),e.long=n&&t()<.62,e.skirt=n&&t()<.26,e.leg=e.skirt?eg(rg):eg(ig),e.shin=e.skirt||i?e.skin:e.leg,e.sleeve=r?e.top:e.skin,e.bag=t()<.3?eg(sg):null,e.phone=t()<.5,e}get live(){return this.all.reduce((e,t)=>e+ +!!t.on,0)}density(e){this.most=fh[e];let t=this.all.filter(e=>e.on).sort((e,t)=>e.seen===t.seen?Math.hypot(t.x-this.cx,t.z-this.cz)-Math.hypot(e.x-this.cx,e.z-this.cz):e.seen?1:-1);for(let e of t.slice(0,Math.max(0,t.length-this.most[0])))e.on=!1}paths(e){this.lines=e,this.nx=1e9;for(let t of this.all)t.on&&!e.includes(t.l)&&(t.on=!1)}near=[];nx=1e9;nz=1e9;gather(e,t){this.nx=e,this.nz=t,this.near=[];let n=this.map,r=0;for(let i of this.lines){let a=0;for(let e=2;e<i.length;e+=2)a+=Math.hypot(i[e]-i[e-2],i[e+1]-i[e-1]);if(!(a<40))for(let a=1;a<i.length/2;a++){let o=i[a*2-2],s=i[a*2-1],c=i[a*2],l=i[a*2+1];if(Math.hypot((o+c)/2-e,(s+l)/2-t)>uh)continue;let u=n.near((o+c)/2,(s+l)/2,16)[0],d=u&&n.edges[u.e];d&&((d.sp??0)>=70||d.rt)||(r+=Math.hypot(c-o,l-s),this.near.push({l:i,i:a,to:r,corner:!!d&&(u.s<16&&n.at[d.a].length>2||u.s>d.len-16&&n.at[d.b].length>2)}))}}}put(e,t,n,r){let i=this.near,a=i[i.length-1]?.to;if(!a)return 0;for(let o=0;o<6;o++){let o=Math.random()*a,s=0,c=i.length-1;for(;s<c;){let e=s+c>>1;i[e].to<o?s=e+1:c=e}let{l,i:u,corner:d}=i[s],f=Math.random(),p=l[u*2-2]+(l[u*2]-l[u*2-2])*f,m=l[u*2-1]+(l[u*2+1]-l[u*2-1])*f,h=Math.hypot(p-t,m-n);if(h>uh||h<(this.fresh?8:this.sees(p,m)?dh:32)||this.all.some(e=>e.on&&(e.x-p)**2+(e.z-m)**2<3.2))continue;let g=Math.hypot(l[u*2]-l[u*2-2],l[u*2+1]-l[u*2-1])||1,_=Math.random()<(d?.45:.05)?12+Math.random()*50:0,v=Math.random()<.3&&r>1?Math.random()<.25&&r>2?3:2:1,y=.85+Math.random()*(v>1?.3:.65),b=Math.random()<.5?1:-1,x=_?this.map.near(p,m,16)[0]:void 0,S=x?Math.atan2(x.x-p,-(x.z-m)):Math.random()*6.28,C=0;for(let t of[e,...this.all.filter(t=>!t.on&&t!==e).slice(0,v-1)])this.dress(t),Object.assign(t,{l,i:u,t:Math.max(0,Math.min(1,f+(C===2?.85:C*.12)/g)),d:b,v:y,stand:_,side:v>1?[-.33,.33,0][C]:(Math.random()-.5)*.7,turn:_?S+(v>1?[.7,-.8,0][C]:(Math.random()-.5)*.9):0,x:p,z:m,y:this.level.at(p,m)+.13,on:!0,seen:!1,late:0,step:Math.random()*6}),t.h=_?t.turn:Math.atan2((l[u*2]-l[u*2-2])*b,-(l[u*2+1]-l[u*2-1])*b),C++;return C}return 0}eye={x:0,z:0,fx:0,fz:-1,wide:1};sees(e,t,n=3){let r=this.eye,i=e-r.x,a=t-r.z,o=i*r.fx+a*r.fz;return o>-n&&Math.abs(a*r.fx-i*r.fz)<Math.max(0,o)*r.wide+n}update(e,t,n,r,i){this.car=i?{x:t,z:n,fx:Math.sin(i.h),fz:-Math.cos(i.h),v:i.v}:null;let a=this.D.set(0,0,-1).applyQuaternion(r.quaternion),o=Math.hypot(a.x,a.z)||1;if(this.eye={x:r.position.x,z:r.position.z,fx:a.x/o,fz:a.z/o,wide:Math.tan(r.fov*Math.PI/360)*r.aspect},this.tick++,Math.hypot(t-this.cx,n-this.cz)>40&&(this.fresh=!0),this.cx=t,this.cz=n,this.wait-=e,this.wait<0){this.wait=.25,Math.hypot(t-this.nx,n-this.nz)>25&&this.gather(t,n);let e=Math.min(this.most[0],Math.round((this.near[this.near.length-1]?.to??0)/this.most[1]))-this.live,r=e;for(let r of this.all){if(e<=0)break;r.on||(e-=this.put(r,t,n,e))}this.near.length&&(r<=0||e<r)&&(this.fresh=!1)}this.n.fill(0);for(let r=0;r<lh;r++){let i=this.all[r];if(!i.on)continue;let a=Math.hypot(i.x-t,i.z-n);if(a>135){i.on=!1;continue}i.seen=this.sees(i.x,i.z);let o=!i.seen&&Math.hypot(i.x-this.eye.x,i.z-this.eye.z)<32;!i.seen&&!o&&(this.tick+r)%10?i.late+=e:(this.walk(i,e+i.late),i.late=0,(i.seen||o)&&!isNaN(i.y)&&this.draw(i,a<60))}this.parts.forEach((e,t)=>{e.count=this.n[t];for(let t of[e.instanceMatrix,e.instanceColor])t.clearUpdateRanges(),t.addUpdateRange(0,e.count*t.itemSize),t.needsUpdate=!0})}car=null;dodge(e,t){let n=this.car;if(!n)return!1;let r=e.x-n.x,i=e.z-n.z,a=r*n.fx+i*n.fz,o=i*n.fx-r*n.fz,s=Math.sign(n.v)||1,c=2.7+Math.min(14,Math.abs(n.v)*1.3);if(a*s>c||a*s<-2.7||Math.abs(o)>1.75)return!1;let l=(o<0?-1:1)*Math.min(1.8-Math.abs(o),t*(Math.abs(a)<2.8?9:3.6));e.x-=n.fz*l,e.z+=n.fx*l,e.step+=t*9;let u=this.level.at(e.x,e.z);return isNaN(u)||(e.y=u+.13),!0}walk(e,t){if(this.dodge(e,t))return;let n=e.l;e.stand>0&&(e.stand-=t,e.step+=t*.8);let r=e.stand>0?0:e.v,i=n[e.i*2-2],a=n[e.i*2-1],o=n[e.i*2],s=n[e.i*2+1],c=Math.hypot(o-i,s-a)||.01;if(e.t+=e.d*r*t/c,e.t>1||e.t<0){let t=e.i+e.d;t<1||t>=n.length/2?(e.d=-e.d,e.t=Math.max(0,Math.min(1,e.t))):(e.i=t,e.t=e.d>0?0:1,i=n[t*2-2],a=n[t*2-1],o=n[t*2],s=n[t*2+1],c=Math.hypot(o-i,s-a)||.01)}let l=(o-i)/c,u=(s-a)/c,d=i+(o-i)*e.t-u*e.side,f=a+(s-a)*e.t+l*e.side,p=Math.hypot(d-e.x,f-e.z)>3?1:Math.min(1,t*5);e.x+=(d-e.x)*p,e.z+=(f-e.z)*p;let m=this.level.at(e.x,e.z);isNaN(m)||(e.y=m+.13),e.h+=ng((e.stand>0?e.turn:Math.atan2(l*e.d,-u*e.d))-e.h)*Math.min(1,t*4),r&&(e.step+=t*r*4.5/e.size)}set(e,t,n,r,i,a,o,s,c){let l=this.parts[e],u=this.n[e]++;this.Q.setFromEuler(this.E.set(i,-a,0,`YXZ`)),l.setMatrixAt(u,this.M.compose(this.P.set(t,n,r),this.Q,this.S.set(o,s,o))),l.setColorAt(u,c)}draw(e,t){let n=e.size,r=n*e.wide,i=Math.cos(e.h),a=Math.sin(e.h),o=e.stand>0,s=o?Math.sin(e.step)*.012:0,c=e.y+(o?0:Math.abs(Math.cos(e.step))*.025-.012),l=e.x+i*s,u=e.z+a*s,d=o?0:-.03,f=Math.sqrt(e.wide)*n;this.set(0,l,c,u,d,e.h,r,n,e.top),this.set(1,l,c,u,0,e.h,r,n,e.leg),this.set(2,l,c,u,d,e.h,n,n,e.skin),this.set(3,l,c,u,d,e.h,n,n,e.hair),e.long&&this.set(4,l,c,u,d,e.h,n,n,e.hair),e.skirt&&this.set(5,l,c,u,0,e.h,r,n,e.leg),e.bag&&this.set(6,l,c,u,d,e.h,n,n,e.bag),t&&(this.set(12,e.x,e.y+.03,e.z,0,e.h,1,1,e.top),this.parts[12].setMatrixAt(this.n[12]-1,this.M.compose(this.P.set(e.x,e.y+.03,e.z),this.Q,this.S.set(.75*r,1,.8*r))));let p=o?0:Math.min(1.15,e.v/1.2);for(let t of[-1,1]){let s=e.step+(t>0?Math.PI:0),d=Math.sin(s)*.42*p,m=o?0:(.08+Math.max(0,Math.cos(s))*.85)*p,h=t*.076*r,g=l+i*h,_=u+a*h,v=c+mg*n;(!e.skirt||p)&&this.set(7,g,v,_,d,e.h,f,n,e.skirt?e.skin:e.leg);let y=Math.sin(d)*hg*n;this.set(8,g+a*y,v-Math.cos(d)*hg*n,_-i*y,d-m,e.h,f,n,e.shin);let b=o&&e.phone&&t>0,x=b?.35:o?.04:-Math.sin(s)*.4*p,S=b?1.75:o?.16:.3+Math.max(0,-Math.sin(s))*.25,C=t*.173*r,w=l+i*C,T=u+a*C,E=c+gg*n,D=Math.sin(x)*_g*n;this.set(9,w,E,T,x,e.h,f,n,e.top);for(let[t,r]of[[10,e.sleeve],[11,e.skin]])this.set(t,w+a*D,E-Math.cos(x)*_g*n,T-i*D,x+S,e.h,f,n,r)}}},n_=384,r_=80,i_=2,a_=12,o_=`"PingFang HK", "Noto Sans HK", "Microsoft JhengHei", "Helvetica Neue", Arial, sans-serif`,s_=e=>{let t=[],n=[],r=[];for(let[i,a,o,s,c,l,u]of e){let e=t.length/3,d=c?1:-1;t.push(d*o/2,i-s/2,a,-d*o/2,i-s/2,a,-d*o/2,i+s/2,a,d*o/2,i+s/2,a);for(let[e,t]of[[l,0],[u,0],[u,1],[l,1]])n.push(e/i_,t/a_);r.push(e,e+1,e+2,e,e+2,e+3)}let i=new L;return i.setAttribute(`position`,new N(t,3)),i.setAttribute(`uv`,new N(n,2)),i.setIndex(r),i},c_=class{routes;group=new i;c=document.createElement(`canvas`);x=(this.c.width=n_*i_,this.c.height=960,this.c.getContext(`2d`));map=new er(this.c);slot=Array(24).fill(-1);mesh;n=[0,0];constructor(e,t){this.routes=e,this.map.colorSpace=ne,this.map.anisotropy=4;let n=new it({map:this.map});n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 place;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vMapUv += place;`)},this.mesh=[s_([[2.74,-5.67,1.66,.34,!0,0,1],[2.6,5.735,.62,.3,!1,.68,1]]),s_([[2.75,-2.875,1,.2,!0,0,1]])].map(e=>{e.setAttribute(`place`,new _e(new Float32Array(t*2),2));let r=new v(e,n,t);return r.frustumCulled=!1,r.count=0,this.group.add(r),r})}show(e,t){if(this.slot.includes(e))return;let n=this.slot.findIndex(e=>e<0||!t.has(e));if(n<0)return;this.slot[n]=e;let[r,,,i,a]=this.routes[e],o=this.x,s=n%i_*n_,c=Math.floor(n/i_)*r_;o.save(),o.beginPath(),o.rect(s,c,n_,r_),o.clip(),o.fillStyle=`#050607`,o.fillRect(s,c,n_,r_),o.fillStyle=`#ffb52e`,o.textBaseline=`middle`,o.textAlign=`center`,o.font=`700 60px ${o_}`,o.fillText(r,s+n_*.84,c+r_*.53,n_*.29),o.textAlign=`left`,o.font=`600 40px ${o_}`,i&&o.fillText(i,s+10,c+(a?26:42),n_*.64),o.font=`500 ${i?20:34}px ${o_}`,a&&o.fillText(a,s+10,c+(i?63:42),n_*.64),o.restore(),this.map.needsUpdate=!0}begin(){this.n=[0,0]}put(e,t,n){let r=this.slot.indexOf(e),i=this.mesh[+t];if(r<0||this.n[+t]>=i.instanceMatrix.count)return;let a=this.n[+t]++;i.setMatrixAt(a,n),i.geometry.attributes.place.setXY(a,r%i_/i_,1-(Math.floor(r/i_)+1)/a_)}end(){this.mesh.forEach((e,t)=>{e.count=this.n[t],e.count&&(e.instanceMatrix.needsUpdate=!0,e.geometry.attributes.place.needsUpdate=!0)})}},l_=new z;function u_(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;l_.copy(t),l_[r]=0,l_.normalize();let l=.5*o/(o+s),u=1-l_.angleTo(e)/c;return Math.sign(l_[n])===1?u*l:s/(o+s)+l+l*(1-u)}var d_=class e extends cn{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=u_(m,c,`z`,`y`,i,n),f[a+1]=1-u_(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-u_(m,c,`z`,`y`,i,n),f[a+1]=1-u_(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-u_(m,c,`x`,`z`,i,e),f[a+1]=u_(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-u_(m,c,`x`,`z`,i,e),f[a+1]=1-u_(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-u_(m,c,`x`,`y`,i,e),f[a+1]=1-u_(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=u_(m,c,`x`,`y`,i,e),f[a+1]=1-u_(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},f_=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.max(e,t)+r*r*r*n/6},p_=(e,t,n)=>-f_(-e,-t,n),m_=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e),h_=e=>Math.exp(-e*e);function g_(e){let t=e.length,n=e.map(e=>e[0]),r=e.map(e=>e[1]),i=Array(t).fill(0),a=Array(t).fill(0),o=Array(t).fill(0);for(let e=1;e<t-1;e++){let t=n[e]-n[e-1],i=n[e+1]-n[e],s=2*(t+i)-t*a[e-1];a[e]=i/s,o[e]=(6*((r[e+1]-r[e])/i-(r[e]-r[e-1])/t)-t*o[e-1])/s}for(let e=t-2;e>0;e--)i[e]=o[e]-a[e]*i[e+1];let s=(r[1]-r[0])/(n[1]-n[0])-(n[1]-n[0])*i[1]/6,c=(r[t-1]-r[t-2])/(n[t-1]-n[t-2])+(n[t-1]-n[t-2])*i[t-2]/6;return e=>{if(e<=n[0])return r[0]+s*(e-n[0]);if(e>=n[t-1])return r[t-1]+c*(e-n[t-1]);let a=1;for(;n[a]<e;)a++;let o=n[a]-n[a-1],l=(n[a]-e)/o,u=1-l;return l*r[a-1]+u*r[a]+((l*l*l-l)*i[a-1]+(u*u*u-u)*i[a])*o*o/6}}function __(e,t,n){let r=e(t),i=e(n);if(!(r<0))return t;if(!(i>0))return n;for(let a=0,o=0;a<40&&n-t>1e-6;a++){let s=a%6==5?(t+n)/2:t+(n-t)*r/(r-i),c=e(s);if(Math.abs(c)<1e-7)return s;c<0?(t=s,r=c,o<0&&(i/=2),o=-1):(n=s,i=c,o>0&&(r/=2),o=1)}return(t+n)/2}function e1(e,t){let n=0;e.forEach((t,r)=>{let i=e[(r+1)%e.length];n+=t[0]*i[1]-i[0]*t[1]});let r=Math.sign(n),i=e.map((t,n)=>{let i=e[(n+1)%e.length],a=i[0]-t[0],o=i[1]-t[1],s=Math.hypot(a,o);return[o/s*r,-a/s*r,(o*t[0]-a*t[1])/s*r]});return(e,n)=>{let r=-9;for(let a of i)r=f_(r,a[0]*e+a[1]*n-a[2],t);return r}}var t1=[-1.3,1.3],n1=.366,r1=g_([[-2.1,.815],[-1.7,.862],[-1.2,.884],[-.4,.888],[.5,.891],[1.2,.889],[1.7,.868],[2.1,.815]]),i1=g_([[.17,-.085],[.3,-.036],[.45,-.01],[.6,0],[.72,-.003],[.85,-.018],[1,-.05]]),a1=g_([[-2.15,.765],[-1.95,.822],[-1.6,.898],[-1.2,.955],[-.9,.985],[-.5,.994],[.5,1.005],[1.3,1.02],[2,1]]),o1=g_([[.17,-2],[.28,-2.065],[.42,-2.1],[.56,-2.105],[.7,-2.085],[.8,-2.045],[.92,-1.92]]),s1=g_([[.17,1.97],[.3,2.045],[.46,2.085],[.6,2.08],[.7,2.05],[.85,2.035],[1,1.995],[1.12,1.93]]),c1=g_([[-.7,1.33],[-.1,1.428],[.3,1.46],[.8,1.457],[1.3,1.428],[1.8,1.37]]),l1=g_([[-1.2,.79],[-.3,.812],[.5,.817],[1.2,.8],[1.9,.742]]),u1=e=>.812+.018*e,d1=(e,t,n)=>{e=Math.abs(e);let r=e/.85,i=r*r,a=i*i*i,o=r1(n)+i1(t);o+=.012*(1-m_((t-u1(n)+.016)/.032))-.008,o-=.013*h_((t-.43)/.085)*m_((.95-Math.abs(n-.02))/.22);for(let e of t1){let r=Math.hypot(n-e,t-.33);r<.52&&(o+=.017*m_((.52-r)/.12))}let s=m_((-.9-n)/.15),c=f_(e-o,(t-(a1(n)-.042*i*s+.01*m_((e-.4-.06*(n+1.5))/.2)*s))*.97,.15);if(c=f_(c,o1(t)+.075*i+.15*a-n,.2),c=f_(c,n-s1(t)+.045*i+.1*a,.17),c=f_(c,.17-t,.05),t<.78)return c;let l=t-.95,u=f_(e-(l1(n)-.33*l-.16*l*l),t-c1(n)+.03*i,.15);return u=f_(u,(-.99+1.84*l+.17*i+.1*a-n)*.474,.13),u=f_(f_(u,(n-1.965+.5*l+.55*l*l+.1*i)*.84,.14),.9-t,.08),p_(c,u,.055)};function f1(e,t,n,r=d1){let i=4e-4,a=r(e+i,t,n)-r(e-i,t,n),o=r(e,t+i,n)-r(e,t-i,n),s=r(e,t,n+i)-r(e,t,n-i),c=Math.hypot(a,o,s)||1;return[e<1e-6?0:a/c,o/c,s/c]}function p1(e,t){let n=.3,r=1.1;for(let i=0;i<24;i++){let i=(n+r)/2;d1(i,e,t)<0?n=i:r=i}return n}function m1(e,t){let n=.5,r=1.7;for(let i=0;i<24;i++){let i=(n+r)/2;d1(e,i,t)<0?n=i:r=i}return n}function h1(e,t,n){let r=0,i=2.5;for(let a=0;a<24;a++){let a=(r+i)/2;d1(e,t,a*n)<0?r=a:i=a}return r*n}var g1=class{inset;f;p=[];all=[];seen=new Map;joins=new Map;constructor(e,t,n=0,r=d1,i){if(this.inset=n,this.f=r,i){let{y:n,mid:a,q:o,at:s}=i;e=o.length-1,t=s.length-1;for(let[t,i]of s){let s=Math.max(-a,Math.min(a,t));o.forEach((a,o)=>{let c=Math.sin(a),l=Math.cos(a),u=(e,t,i)=>{let a=1,o=a=>r(e*a,n+t*a,s+i*a);for(;o(a)<0;)a*=1.5;return __(o,0,a)},d=u(c,l,0),f=c*d*i,p=l*d*i,m=t-s,h=u(f,p,m);this.p.push(o===0||o===e||i===0?0:f*h,n+p*h,s+m*h)})}this.link(e,t);return}let a=Math.round(e*.34),o=.62,s=1.5,c=Math.round(t*.25),l=(e,t,n)=>{this.p.push(e,t,n)};for(let r=0;r<=t;r++){let i=r<c?-(1-r/c):r>t-c?(r-t+c)/c:0,u=i*Math.PI/2,d=i<0?-1.5:i>0?s:-1.5+2*s*(r-c)/(t-2*c),f=Math.cos(u),p=Math.sin(u);for(let t=0;t<=e;t++){let r=Math.atan2(.87,u1(Math.max(-1.9,Math.min(1.9,d+p*.6)))-o),i=t-a,s=i===0?r:i<0?(r-.02)*t/(a-1):r+.02+(Math.PI-r-.02)*(i-1)/(e-a-1),c=Math.sin(s)*f,u=Math.cos(s)*f,m=.02,h=1.9;for(let e=0;e<24;e++){let e=(m+h)/2;d1(c*e,o+u*e,d+p*e)<0?m=e:h=e}m-=n,l(t===0||t===e?0:c*m,o+u*m,d+p*m)}}this.link(e,t)}link(e,t){let n=e+1;for(let r=0;r<t;r++)for(let i=0;i<e;i++){let e=r*n+i,a=e+1,o=e+n,s=o+1;r<t-1&&this.all.push(a,o,s),r>0&&this.all.push(e,o,a)}}refine(e,t=3){let n=this.p;for(let r=0;r<t;r++){let t=new Map,r=[],i=t=>r[t]??=e(n[t*3],n[t*3+1],n[t*3+2]),a=(e,r)=>{let a=e<r?e*1048576+r:r*1048576+e,o=t.get(a);if(o!==void 0)return o;let s=Math.hypot(n[e*3]-n[r*3],n[e*3+1]-n[r*3+1],n[e*3+2]-n[r*3+2]),c=-1;if(s>Math.min(i(e),i(r))*1.4){let t=(n[e*3]+n[r*3])/2,i=(n[e*3+1]+n[r*3+1])/2,a=(n[e*3+2]+n[r*3+2])/2,o=t<1e-6;for(let e=0;e<2;e++){let e=this.f(t,i,a)+this.inset,n=f1(t,i,a,this.f);t-=n[0]*e,i-=n[1]*e,a-=n[2]*e}c=n.length/3,n.push(o?0:t,i,a)}return t.set(a,c),c},o=[],s=this.all;for(let e=0;e<s.length;e+=3){let t=s[e],n=s[e+1],r=s[e+2],i=a(t,n),c=a(n,r),l=a(r,t),u=+(i>=0)+ +(c>=0)+ +(l>=0);if(!u)o.push(t,n,r);else if(u===3)o.push(t,i,l,i,n,c,l,c,r,i,c,l);else{for(;u===1?i<0:l>=0;)[t,n,r]=[n,r,t],[i,c,l]=[c,l,i];u===1?o.push(t,i,r,i,n,r):o.push(i,n,c,t,i,c,t,c,r)}}if(o.length===s.length)break;this.all=o}}cut(e,t){let n=this.p,r=new Map,i=e=>{let i=r.get(e);return i===void 0&&(i=t(n[e*3],n[e*3+1],n[e*3+2]),Math.abs(i)<2e-5&&(i=2e-5),r.set(e,i)),i},a=new Map,o=[],s=[],c=[],l=(e,t)=>{let o=e<t?e*1048576+t:t*1048576+e,s=a.get(o);if(s===void 0){let c=i(e)/(i(e)-i(t));s=n.length/3;for(let r=0;r<3;r++)n.push(n[e*3+r]+(n[t*3+r]-n[e*3+r])*c);a.set(o,s),r.set(s,2e-5),this.joins.has(o)||this.joins.set(o,s)}return s};for(let t=0;t<e.length;t+=3){let n=e[t],r=e[t+1],a=e[t+2],u=+(i(n)<0)+ +(i(r)<0)+ +(i(a)<0);if(u===3){o.push(n,r,a);continue}if(!u){s.push(n,r,a);continue}let d=u===1;for(;i(n)<0!==d;)[n,r,a]=[r,a,n];let f=l(n,r),p=l(a,n),m=d?o:s,h=d?s:o;m.push(n,f,p),h.push(f,r,a,f,a,p),c.push(d?[f,p]:[p,f])}return[o,s,c]}weld(e){let t=[],n=e.slice(),r=this.joins;for(;n.length;){let e=n.pop(),i=n.pop(),a=n.pop(),o=!1;for(let[t,s,c]of[[a,i,e],[i,e,a],[e,a,i]]){let e=r.get(t<s?t*1048576+s:s*1048576+t);if(e!==void 0&&e!==c){n.push(t,e,c,e,s,c),o=!0;break}}o||t.push(a,i,e)}return t}normal(e){let t=this.seen.get(e);return t||this.seen.set(e,t=new Float64Array(f1(this.p[e*3],this.p[e*3+1],this.p[e*3+2],this.f))),t}},_1=class{P=[];N=[];C=[];K=[];kind=0;tri(e,t,n){for(let r=0;r<3;r++)this.P.push(...e[r]),this.N.push(...t[r]),this.C.push(n.r,n.g,n.b),this.K.push(this.kind)}skin(e,t,n,r=0){t=e.weld(t);let i=new G(n);for(let n=0;n<t.length;n+=3){let a=[t[n],t[n+1],t[n+2]],o=a.map(t=>[...e.normal(t)]),s=a.map((t,n)=>[0,1,2].map(i=>e.p[t*3+i]-o[n][i]*r));this.tri(s,o,i);let c=e=>[-e[0],e[1],e[2]];this.tri([c(s[0]),c(s[2]),c(s[1])],[c(o[0]),c(o[2]),c(o[1])],i)}return this}wall(e,t,n,r){let i=new G(n),a=e=>[-e[0],e[1],e[2]];for(let[n,o]of t){let t=[n,o].map(t=>[e.p[t*3],e.p[t*3+1],e.p[t*3+2]]),s=t.map((t,i)=>r(t,[...e.normal([n,o][i])])),c=new z().fromArray(t[1]).sub(new z().fromArray(t[0])),l=new z().fromArray(s[0]).sub(new z().fromArray(t[0])),u=c.cross(l).normalize().toArray();if(isFinite(u[0]))for(let[e,n,r]of[[t[0],t[1],s[1]],[t[0],s[1],s[0]]]){this.tri([e,n,r],[u,u,u],i);let t=a(u);this.tri([a(e),a(r),a(n)],[t,t,t],i)}}return this}one(e,t,n,r=!1){let i=new G(n);if(this.tri(e,t,i),r){let n=e=>[-e[0],e[1],e[2]];this.tri([n(e[0]),n(e[2]),n(e[1])],[n(t[0]),n(t[2]),n(t[1])],i)}}add(e,t){let n=e.index?e.toNonIndexed():e,r=new G(t),i=n.attributes.position,a=n.attributes.normal;for(let e=0;e<i.count;e++)this.P.push(i.getX(e),i.getY(e),i.getZ(e)),this.N.push(a.getX(e),a.getY(e),a.getZ(e)),this.C.push(r.r,r.g,r.b),this.K.push(this.kind);return this}both(e,t){this.add(e,t);let n=e.index?e.toNonIndexed():e.clone(),r=n.attributes.position,i=n.attributes.normal;for(let e=0;e<r.count;e++)r.setX(e,-r.getX(e)),i.setX(e,-i.getX(e));for(let e=0;e<r.count;e+=3)for(let t of[r,i])for(let n of[`X`,`Y`,`Z`]){let r=t[`get${n}`](e+1);t[`set${n}`](e+1,t[`get${n}`](e+2)),t[`set${n}`](e+2,r)}return this.add(n,t)}get count(){return this.P.length/9}done(e=0){let t=new L;return t.setAttribute(`position`,new N(this.P,3)),t.setAttribute(`normal`,new N(this.N,3)),t.setAttribute(`color`,new N(this.C,3)),this.K.some(e=>e)&&t.setAttribute(`kind`,new N(this.K,1)),e&&t.translate(0,-e,0),t}},Q=724240,e0=1382170,t0=2764081,$=526602,n0=0xffffff,r0=0x9ea4aa,i0=0xe8b818,a0=0x9c0d10,o0=0xc96a10,s0=0x9aa3aa,c0=__,l0=e=>{let t=0;return e.forEach((n,r)=>{let i=e[(r+1)%e.length];t+=n[0]*i[1]-i[0]*n[1]}),Math.sign(t)},u0=(e,t)=>[[e,t],[t,e]].every(([e,t])=>{let n=l0(e);return!n||!e.some((r,i)=>{let a=e[(i+1)%e.length],o=a[0]-r[0],s=a[1]-r[1];return t.every(e=>((e[0]-r[0])*s-(e[1]-r[1])*o)*n>-1e-7)})}),d0=class{f;far;parts=new _1;skin;paint=[];constructor(e,t){this.f=e,this.far=t}kind(e){return this.parts.kind=e,this}net(e){let{f:t,far:n}=this,r=c0(n=>t(n,e.y,0),0,3),i=(t,n)=>{let r=[],i=n(0),a=e.turn/2;for(let o=1;o<=t;o++){let s=n(o/t),c=Math.acos(Math.min(1,i[0]*s[0]+i[1]*s[1]+i[2]*s[2]));i=s,(a+=c)>e.turn&&(a-=e.turn,r.push(o/t))}return r},a=[0,...i(240,n=>{let r=n*Math.PI,i=c0(n=>t(Math.sin(r)*n,e.y+Math.cos(r)*n,0),0,3);return f1(Math.max(1e-5,Math.sin(r)*i),e.y+Math.cos(r)*i,0,t)}).map(e=>e*Math.PI),...e.ys.map(t=>Math.atan2(r,t-e.y)),Math.PI].sort((e,t)=>e-t).filter((e,t,r)=>!t||e-r[t-1]>(n?.1:.05)),o=n=>{let r=c0(r=>t(r,e.y,n*e.mid),0,3),a=r=>{let i=r*Math.PI/2,a=c0(r=>t(Math.sin(i)*r,e.y,n*(e.mid+Math.cos(i)*r)),0,3);return[Math.sin(i)*a,n*(e.mid+Math.cos(i)*a)]};return i(160,n=>{let[r,i]=a(n);return f1(Math.max(1e-5,r),e.y,i,t)}).filter(e=>e<.97&&e>.05).map(e=>{let[t,n]=a(e);return[n,Math.min(1,t/r)]})},s=[[-e.half,0],...o(-1),...e.zs.map(e=>[e,1]),...o(1).reverse(),[e.half,0]];this.skin=new g1(0,0,0,t,{y:e.y,mid:e.mid,q:a,at:s});let c=.04,l=Math.min(...e.ys)+.06;return this.skin.refine((n,r,i)=>{if(r<l)return 9;let a=f1(n,r,i,t),o=0;for(let[e,s,l]of[[1,0,0],[0,1,0],[0,0,1]]){let u=e*a[0]+s*a[1]+l*a[2],d=[e-u*a[0],s-u*a[1],l-u*a[2]],f=Math.hypot(...d);if(f<.3)continue;let p=f1(n+d[0]*c/f,r+d[1]*c/f,i+d[2]*c/f,t);o=Math.max(o,Math.hypot(p[0]-a[0],p[1]-a[1],p[2]-a[2])/c)}return Math.max(e.lo,Math.min(e.hi,e.angle/(o+1e-6)))},e.passes),this.paint=this.skin.all,this}hole(e,t,n=!1){let r=this.skin.p,i=e===`side`?2:0,a=[],o=[],s=this.paint;for(let c=0;c<s.length;c+=3){let l=[s[c],s[c+1],s[c+2]],u=l.every(t=>e===`side`?n||r[t*3]>.2:(e===`front`?-1:1)*r[t*3+2]>0);for(let e of l)(u&&u0(l.map(e=>[r[e*3+i],r[e*3+1]]),t)?a:o).push(e)}s=a;let c=l0(t);return t.forEach((e,n)=>{let r=t[(n+1)%t.length],a=r[0]-e[0],l=r[1]-e[1],u=Math.hypot(a,l)*c||1;if(Math.abs(u)<1e-6)return;let[d,f]=this.skin.cut(s,(t,n,r)=>((i?r:t)*l-n*a-e[0]*l+e[1]*a)/u);s=d,o=o.concat(f)}),this.paint=o,s}rim(e){e=this.skin.weld(e);let t=new Map;for(let n=0;n<e.length;n+=3)for(let r=0;r<3;r++){let i=e[n+r],a=e[n+(r+1)%3],o=a+` `+i;t.has(o)?t.delete(o):t.set(i+` `+a,[i,a])}return[...t.values()]}inset(e,t,n,r=0,i=!1,a=0){if(this.far){let a=i?[[0,t[0][1]],...t,[0,t[t.length-1][1]]]:t,o=e===`side`||i||t.every(e=>e[0]>0),s=a.length;if(s===4)return this.lay(e,a,n,r,{both:o});let c=[0,1].map(e=>a.reduce((t,n)=>t+n[e],0)/s);return a.forEach((t,i)=>this.lay(e,[c,t,a[(i+1)%s],c],n,r,{both:o,nu:1,nv:1})),this}i&&(t=[[-1,t[0][1]],...t,[-1,t[t.length-1][1]]]);let o=this.hole(e,a&&!this.far?m0(t,a,i):t);return this.kind(r).parts.skin(this.skin,o,n),this}cut(e,t,n=0){let[r,i]=this.skin.cut(this.paint,e);return this.paint=i,this.kind(n).parts.skin(this.skin,r,t),this}pick(e){let t=this.skin.p,n=this.paint,r=[],i=[];for(let a=0;a<n.length;a+=3){let o=[n[a],n[a+1],n[a+2]],s=[0,1,2].map(e=>(t[o[0]*3+e]+t[o[1]*3+e]+t[o[2]*3+e])/3);(e(s[0],s[1],s[2])<0?r:i).push(...o)}return[r,i]}arches(e,t,n,r){if(this.far)return this;let i=this.skin;for(let a of e){let e=this.hole(`side`,Array.from({length:14},(e,r)=>[a+n*Math.sin((r+.5)/14*2*Math.PI),t+n*Math.cos((r+.5)/14*2*Math.PI)]),!0),[o,s]=i.cut(e,e=>e-r);this.paint=this.paint.concat(o),e=s,this.kind(0);let c=i.weld(e);for(let e=0;e<c.length;e+=3)this.parts.one([0,1,2].map(t=>[r,i.p[c[e+t]*3+1],i.p[c[e+t]*3+2]]),[0,1,2].map(()=>[1,0,0]),$,!0);this.parts.wall(i,this.rim(e),$,e=>[r,e[1],e[2]])}return this}last=[n0,1];rest(e=n0,t=1){return this.last=[e,t],this}at(e,t,n){let r=this.f;return e===`side`?[c0(e=>r(e,n,t),0,3),n,t]:e===`front`?[t,n,-c0(e=>r(Math.abs(t),n,-e),0,9)]:[t,n,c0(e=>r(Math.abs(t),n,e),0,9)]}lay(e,t,n,r=0,i={}){let a=(i.off??.005)+(this.far?.02:0),o=(e,n)=>Math.hypot(t[e][0]-t[n][0],t[e][1]-t[n][1]),s=Math.max(1,this.far?Math.round(o(0,1)/(e===`side`?3:.9)):i.nu??Math.round(o(0,1)/(e===`side`?.9:.3))),c=Math.max(1,this.far?Math.round(o(1,2)/.8):i.nv??Math.round(o(1,2)/(e===`side`?.4:.25))),l=i.both??e===`side`,u=[],d=[];for(let n=0;n<=s;n++){u.push([]),d.push([]);for(let r=0;r<=c;r++){let i=n/s,o=r/c,l=e=>(t[0][e]*(1-i)+t[1][e]*i)*(1-o)+(t[3][e]*(1-i)+t[2][e]*i)*o,f=this.at(e,l(0),l(1)),p=f1(Math.abs(f[0]),f[1],f[2],this.f),m=f[0]<0?-1:1;u[n].push([f[0]+p[0]*a*m,f[1]+p[1]*a,f[2]+p[2]*a]),d[n].push([p[0]*m,p[1],p[2]])}}this.kind(r);let f=(e,t)=>{let[r,a,o]=e.map(e=>new z(...e)),s=a.sub(r).cross(o.sub(r));if(!(s.lengthSq()<1e-12)){if(s.dot(new z(...t[0]))<0&&(e=[e[0],e[2],e[1]],t=[t[0],t[2],t[1]]),i.left){let n=e=>[-e[0],e[1],e[2]];e=[n(e[0]),n(e[2]),n(e[1])],t=[n(t[0]),n(t[2]),n(t[1])]}this.parts.one(e,t,n,l&&!i.left)}};for(let e=0;e<s;e++)for(let t=0;t<c;t++)f([u[e][t],u[e+1][t],u[e+1][t+1]],[d[e][t],d[e+1][t],d[e+1][t+1]]),f([u[e][t],u[e+1][t+1],u[e][t+1]],[d[e][t],d[e+1][t+1],d[e][t+1]]);return this}rect(e,t,n,r,i,a,o=0,s={}){return this.lay(e,[[t-r/2,n-i/2],[t+r/2,n-i/2],[t+r/2,n+i/2],[t-r/2,n+i/2]],a,o,s)}seams(e){if(!this.far)for(let[t,n,r,i]of e){let e=Math.hypot(r-t,i-n),a=-(i-n)/e*.005,o=(r-t)/e*.005;this.lay(`side`,[[t-a,n-o],[t+a,n+o],[r+a,i+o],[r-a,i-o]],$,0,{off:.008,nu:1,nv:Math.max(1,Math.round(e/.3))})}return this}box(e,t,n,r,i,a,o,s=0,c=!1,l=0){this.kind(s);let u=(l&&!this.far?new d_(e,t,n,1,l):new cn(e,t,n)).translate(r,i,a);return c?this.parts.both(u,o):this.parts.add(u,o),this}rod(e,t,n,r,i=!1,a=5){let o=new z(...e),s=new z(...t),c=new ur(n,n,o.distanceTo(s),a,1,!0).applyQuaternion(new P().setFromUnitVectors(new z(0,1,0),s.clone().sub(o).normalize())).translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2);return this.kind(0),i?this.parts.both(c,r):this.parts.add(c,r),this}plates(e,t){return this.rect(`front`,0,e,.5,.11,0xeeeeea,0,{off:.012}).rect(`back`,0,t,.5,.11,i0,0,{off:.012})}wheels(e){if(this.far)for(let{x:t,z:n,r,w:i,heavy:a}of e){let e=t+(a?.035:0);this.kind(0),this.parts.both(new ur(r,r,i,8,1,!0).rotateZ(Math.PI/2).translate(e-i/2,r,n),e0),this.parts.both(new lt(r+.05,10).rotateY(Math.PI/2).translate(e+.045,r+.02,n),$),this.parts.both(new lt(r*.62,6).rotateY(Math.PI/2).translate(e+.06,r,n),8225157)}return this}raw(){return this.kind(this.last[1]).parts.skin(this.skin,this.paint,this.last[0]),this.parts.done()}done(){return f0(this.raw())}};function f0(e){e.attributes.kind||e.setAttribute(`kind`,new N(new Float32Array(e.attributes.position.count),1));let t=mr(e,2e-4),n=(e,t,n)=>{let r=new t(e.count*4);for(let t=0;t<e.count;t++)r[t*4]=Math.round(e.getX(t)*n),r[t*4+1]=Math.round(e.getY(t)*n),r[t*4+2]=Math.round(e.getZ(t)*n);return r},r=new L;return r.setAttribute(`position`,t.attributes.position),r.setAttribute(`normal`,new K(n(t.attributes.normal,Int16Array,32767),4,!0)),r.setAttribute(`color`,new K(n(t.attributes.color,Uint16Array,65535),4,!0)),r.setAttribute(`kind`,new K(new Uint8Array(t.attributes.kind.array),1)),r.setIndex(t.index),r}function p0(e){let t=g_(e.plan),n=g_(e.sect),r=g_(e.top),i=g_(e.nose),a=g_(e.tail),o=e.roof&&g_(e.roof),s=e.glass&&g_(e.glass),c=Math.max(...e.plan.map(e=>e[1])),[l,u]=e.bow??[.075,.15],[d,f,p]=e.round??[.13,.18,.16],m=e.low??.18,h=e.sill??.95,g=e.front?1/Math.hypot(1,e.front[1]):1,_=e.rear?1/Math.hypot(1,e.rear[1]):1,v=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e);return(y,b,x)=>{y=Math.abs(y);let S=(y/c)**2,C=S*S*S,w=t(x)+n(b);if(e.arch)for(let t of e.arch.z){let n=Math.hypot(x-t,b-e.arch.y)-e.arch.r;n<.13&&(w+=.014*v((.13-n)/.1))}let T=f_(y-w,(b-r(x)+.04*S)*.97,d);if(T=f_(T,i(b)+l*S+u*C-x,f),T=f_(T,x-a(b)+l*.6*S+u*.7*C,p),T=f_(T,m-b,.05),!o||!s||b<h-.2)return T;let E=b-h,D=f_(y-(s(x)-(e.lean??.33)*E-.12*E*E),b-o(x)+.03*S,.13);return D=f_(D,(e.front[0]+e.front[1]*E+.15*S+.08*C-x)*g,.1),D=f_(f_(D,(x-e.rear[0]-e.rear[1]*E+.1*S)*_,.11),h-.05-b,.08),-f_(-T,-D,.05)}}var m0=(e,t,n)=>e.flatMap((r,i)=>{let a=e[(i+e.length-1)%e.length],o=e[(i+1)%e.length],s=(e,n)=>{let i=Math.hypot(e[0]-r[0],e[1]-r[1]),a=Math.min(.45,t*n/i);return[r[0]+(e[0]-r[0])*a,r[1]+(e[1]-r[1])*a]};if(n&&r[0]<0)return[r];let c=s(a,1),l=s(o,1);return[c,[(c[0]+l[0])/4+r[0]/2,(c[1]+l[1])/4+r[1]/2],l]}),h0=(e,t,n,r,i=!1,a=1)=>t.map((t,o)=>({x:e,z:t,r:n,w:r,steer:o<a,heavy:i}));function g0(e,t,n){let r={z:n.axles,y:n.r,r:n.r+.045},i=new d0(p0({...t,arch:r}),e),a=n.half;if(i.net({y:.62,mid:a-.85,half:a,ys:e?[.95,.235]:[1.1,.97,.56,.235],zs:e?[-a+.8,-.7,.3,a-.8]:[-a+.8,-1,-.5,0,.5,1,a-.8],turn:e?1.2:.5,lo:e?.7:.2,hi:e?3:1,angle:e?1.4:.62,passes:e?0:2}),i.arches(n.axles,r.y,r.r,.55).inset(`side`,n.side,Q,2,!1,.06).inset(`front`,n.screen,Q,2,!0,.07).inset(`back`,n.back,Q,2,!0,.07),n.before?.(i),i.cut((e,t)=>t-.235,e0),!e)for(let[e,t,r,a,o]of n.posts)i.lay(`side`,[[e-o/2,t],[e+o/2,t],[r+o/2,a],[r-o/2,a]],$,0,{off:.006,nv:3});if(i.seams(n.doors),!e)for(let[e,t]of n.handles)i.rect(`side`,e,t,.17,.028,t0,0,{off:.022});n.extra(i);let[o,s]=n.mirror,c=i.at(`side`,o,s)[0];i.box(.2,.13,.09,c+.1,s+.05,o,t0,0,!0,.03),e||i.rect(`side`,o,s-.02,.08,.05,t0,0,{off:.02});let l=h0(n.x,n.axles,n.r,.2);return{m:i,wheels:i.wheels(l)&&l}}var _0=(e,t,n,r,i,a=.003)=>{if(e.inset(t,n,r,i),i===4&&!e.far){let r=(e,t)=>[0,1].map(r=>(n[0][r]*(1-e)+n[1][r]*e)*(1-t)+(n[3][r]*(1-e)+n[2][r]*e)*t);e.lay(t,[r(.3,.2),r(.7,.2),r(.7,.8),r(.3,.8)],n0,4,{nu:1,nv:1,both:!0,off:a+.003})}};function ev(e){let t=new L;for(let[n,r]of[[`position`,3],[`normal`,3],[`color`,3],[`kind`,1]]){let i=e.flatMap(e=>e.attributes[n]?[...e.attributes[n].array]:Array(e.attributes.position.count*r).fill(0));t.setAttribute(n,new N(i,r))}return t}function tv(e){let t=new _1,n=(e,n,r=0)=>{t.kind=r;let i=new re(e.map(([e,t])=>new q(t,e)),15).rotateZ(-Math.PI/2);t.add(i,n)};n([[-1,.9],[-.1,1],[0,.9],[-.03,.66]],e0),n(e?[[-.03,.66],[-.3,.54],[-.34,.4],[-.12,.28],[-.1,0]]:[[-.03,.66],[-.13,.59],[-.08,.2],[-.06,0]],e?0x9a9ea1:0xa7abae,5),t.kind=0;let r=e?8:5,i=e?-.31:-.1;for(let n=0;n<r;n++){let a=n/r*Math.PI*2,o=Math.PI/r*(e?.42:.62),s=(t,n)=>[i+(e?(t-.45)*.2:(.6-t)*.06)+.02,t*Math.cos(n),t*Math.sin(n)],[c,l]=e?[.41,.53]:[.26,.58],u=[s(c,a-o*.7),s(c,a+o*.7),s(l,a+o),s(l,a-o)],d=[1,0,0];t.one([u[0],u[2],u[1]],[d,d,d],$),t.one([u[0],u[3],u[2]],[d,d,d],$)}return f0(t.done())}var nv=[[`taxi`,e=>g0(e,{len:4.5,plan:[[-2.25,.79],[-1.6,.828],[0,.842],[1.4,.835],[2.25,.8]],sect:[[.18,-.05],[.4,-.008],[.6,0],[.8,-.01],[.95,-.034]],top:[[-2.2,.85],[-1.6,.905],[-.9,.95],[0,.97],[1.2,.975],[1.6,.97],[2.2,.925]],nose:[[.18,-2.17],[.33,-2.235],[.52,-2.235],[.66,-2.19],[.8,-2.175],[.95,-2.14]],tail:[[.18,2.16],[.33,2.225],[.52,2.225],[.66,2.185],[.8,2.17],[1,2.13]],bow:[.05,.07],round:[.1,.1,.1],roof:[[-.4,1.4],[0,1.465],[.6,1.475],[1,1.45],[1.4,1.39]],glass:[[-1.2,.735],[0,.755],[1,.75],[1.7,.72]],lean:.27,sill:.95,front:[-.92,1.2],rear:[1.56,-.95]},{half:2.25,axles:[-1.42,1.25],x:.835,r:.31,side:[[-.7,.97],[-.28,1.355],[.98,1.355],[1.27,.99]],screen:[[.6,.985],[.49,1.38]],back:[[.55,1],[.46,1.365]],posts:[[.2,.96,.24,1.37,.075],[1,.97,.94,1.36,.05]],doors:[[-.88,.3,-.86,.9],[.2,.3,.2,.95],[.98,.62,1.06,.95],[-.86,.3,.78,.3]],handles:[[.05,.85],[.88,.855]],mirror:[-.68,.965],before:e=>{e.cut((e,t,n)=>Math.max(t-.565,1.86-Math.abs(n)),e0),e.cut((e,t,n)=>Math.max(.968+Math.max(0,Math.min(.05,(n-1.25)*.2))-t,-1.02-n,n-1.72),r0,5)},extra:e=>{if(e.rest(),e.inset(`front`,[[.38,.655],[.38,.81]],$,0,!0).inset(`front`,[[.41,.635],[.41,.83]],0xc8ccd0,5,!0),!e.far)for(let t of[.69,.73,.77])e.rect(`front`,0,t,.75,.008,9409688,5,{nu:6,off:.015});_0(e,`front`,[[.44,.645],[.74,.645],[.74,.83],[.44,.83]],s0,4),e.inset(`side`,[[-2.13,.645],[-1.98,.645],[-1.98,.82],[-2.12,.82]],o0,0),e.lay(`front`,[[.47,.38],[.62,.38],[.62,.45],[.47,.45]],0xd8c56a,4,{both:!0,off:.01}),_0(e,`back`,[[.6,.72],[.76,.72],[.755,.82],[.6,.82]],o0,0),_0(e,`back`,[[.46,.64],[.76,.64],[.75,.83],[.46,.83]],a0,3),e.inset(`side`,[[2,.64],[2.12,.64],[2.11,.83],[2,.83]],a0,3),e.plates(.44,.73),e.lay(`side`,[[-1,.55],[.82,.55],[.82,.59],[-1,.59]],e0,0,{nu:5,off:.012}),e.seams([[1.68,.97,1.72,.62]]),e.box(.42,.13,.15,0,1.545,.12,0xf4f3ea,4,!1,.03).box(.46,.025,.19,0,1.475,.12,e0),e.far||e.rod([-.55,.99,-1.04],[-.05,1,-.99],.007,$).rod([.05,.99,-1.04],[.55,1,-.92],.007,$)}}),2.67],[`saloon`,e=>g0(e,{len:4.3,plan:[[-2.15,.8],[-1.6,.85],[-.9,.866],[.4,.868],[1.4,.86],[2.15,.8]],sect:[[.18,-.075],[.35,-.02],[.55,0],[.75,-.006],[.95,-.045]],top:[[-2.15,.7],[-1.7,.82],[-1.2,.905],[-.7,.955],[.4,.985],[1.3,1.03],[1.8,1.035],[2.15,1]],nose:[[.18,-2],[.3,-2.09],[.5,-2.135],[.65,-2.125],[.8,-2.05]],tail:[[.18,1.98],[.4,2.1],[.6,2.135],[.85,2.115],[1.02,2.06]],bow:[.085,.17],roof:[[-.6,1.32],[-.1,1.425],[.4,1.445],[.9,1.405],[1.4,1.3]],glass:[[-1.2,.77],[0,.8],[1,.79],[1.8,.72]],lean:.36,sill:.95,front:[-1.08,1.75],rear:[1.8,-1.6]},{half:2.15,axles:[-1.3,1.3],x:.855,r:.315,side:[[-.86,.985],[-.24,1.315],[.15,1.365],[.6,1.355],[1.05,1.25],[1.45,1.075],[1.36,1.02]],screen:[[.65,.975],[.5,1.355]],back:[[.58,1.06],[.46,1.32]],posts:[[.2,.97,.28,1.39,.07]],doors:[[-.95,.32,-.86,.95],[.2,.3,.2,.98],[.95,.62,1.13,1],[-.9,.3,.78,.3]],handles:[[.04,.875],[.95,.885]],mirror:[-.72,.985],extra:e=>{e.rest(),e.inset(`front`,[[-.4,.6],[.4,.6],[.46,.665],[-.46,.665]],$).inset(`front`,[[-.5,.27],[.5,.27],[.42,.45],[-.42,.45]],$),e.far||e.rect(`front`,0,.605,.8,.01,0xaeb3b7,5,{nu:6,off:.008}),_0(e,`front`,[[.47,.6],[.76,.64],[.74,.745],[.49,.675]],s0,4),e.inset(`side`,[[-2,.64],[-1.72,.7],[-1.76,.755],[-1.96,.73]],s0,4),_0(e,`back`,[[.4,.76],[.76,.74],[.74,.9],[.4,.86]],a0,3),e.inset(`side`,[[1.82,.8],[2.03,.76],[2.02,.89],[1.86,.89]],a0,3),e.plates(.52,.62),e.inset(`back`,[[-.6,.24],[.6,.24],[.55,.36],[-.55,.36]],e0),e.seams([[1.5,1,1.86,.9]])}}),2.6],[`hatchback`,e=>g0(e,{len:4.3,plan:[[-2.15,.79],[-1.6,.85],[-.9,.866],[.4,.868],[1.4,.864],[2.15,.82]],sect:[[.18,-.07],[.35,-.018],[.55,0],[.78,-.004],[1,-.045]],top:[[-2.15,.76],[-1.8,.865],[-1.3,.96],[-.8,1],[.4,1.02],[1.4,1.06],[2.1,1.05]],nose:[[.18,-2],[.3,-2.09],[.5,-2.135],[.7,-2.12],[.85,-2.04]],tail:[[.18,1.99],[.4,2.1],[.6,2.135],[.85,2.12],[1.05,2.07]],bow:[.085,.17],roof:[[-.6,1.42],[0,1.51],[.6,1.525],[1.3,1.49],[1.9,1.42]],glass:[[-1.3,.77],[0,.805],[1.2,.8],[2,.745]],lean:.32,sill:.98,front:[-1.3,1.6],rear:[2.03,-.42]},{half:2.15,axles:[-1.3,1.3],x:.855,r:.315,side:[[-1.03,1.02],[-.42,1.36],[0,1.425],[1.15,1.415],[1.62,1.24],[1.52,1.075]],screen:[[.66,1.015],[.52,1.425]],back:[[.62,1.1],[.54,1.39]],posts:[[.2,1,.25,1.45,.07],[-.62,1,-.6,1.4,.035]],doors:[[-.95,.32,-.86,.98],[.2,.3,.2,1],[1,.64,1.2,1.05],[-.9,.3,.78,.3]],handles:[[.04,.89],[1,.905]],mirror:[-.74,1.03],extra:e=>{e.rest(),e.inset(`front`,[[-.42,.645],[.42,.645],[.44,.7],[-.44,.7]],$).inset(`front`,[[-.56,.27],[.56,.27],[.46,.48],[-.46,.48]],$),_0(e,`front`,[[.47,.63],[.76,.68],[.72,.83],[.52,.73]],s0,4),e.inset(`side`,[[-2,.68],[-1.66,.78],[-1.72,.84],[-1.92,.8]],s0,4),_0(e,`back`,[[.54,.72],[.77,.72],[.74,1],[.6,1]],a0,3),e.inset(`side`,[[1.9,.8],[2.04,.74],[2.02,.99],[1.9,.99]],a0,3),e.plates(.54,.8),e.inset(`back`,[[-.6,.24],[.6,.24],[.55,.42],[-.55,.42]],e0)}}),2.6],[`people carrier`,e=>g0(e,{len:4.3,plan:[[-2.15,.8],[-1.6,.852],[-.9,.866],[.4,.868],[1.6,.866],[2.15,.84]],sect:[[.18,-.06],[.35,-.015],[.6,0],[.85,-.002],[1.05,-.025]],top:[[-2.15,.84],[-1.9,.93],[-1.5,1],[-1,1.04],[.4,1.06],[2.1,1.07]],nose:[[.18,-2.03],[.3,-2.1],[.5,-2.135],[.8,-2.12],[.95,-2.05]],tail:[[.18,2.03],[.4,2.11],[.6,2.13],[.9,2.125],[1.1,2.1]],bow:[.07,.13],round:[.12,.16,.12],roof:[[-1,1.66],[-.4,1.73],[.4,1.75],[1.4,1.74],[2,1.71]],glass:[[-1.5,.79],[0,.83],[1.4,.83],[2.1,.8]],lean:.16,sill:1,front:[-1.56,1.1],rear:[2.09,-.13]},{half:2.15,axles:[-1.33,1.3],x:.855,r:.315,side:[[-1.2,1.05],[-.68,1.52],[-.4,1.6],[1.78,1.6],[1.87,1.12],[1.8,1.07]],screen:[[.69,1.04],[.59,1.6]],back:[[.68,1.11],[.61,1.57]],posts:[[.12,1.03,.12,1.62,.07],[1.05,1.05,1.05,1.62,.06],[-.8,1.03,-.78,1.5,.04]],doors:[[-.95,.32,-.9,1.02],[.12,.3,.12,1.04],[1.05,.66,1.05,1.04],[-.92,.3,.85,.3],[.2,.95,1.8,.95]],handles:[[-.02,.92],[.3,.92]],mirror:[-.86,1.06],extra:e=>{if(e.rest(),e.inset(`front`,[[-.44,.6],[.44,.6],[.46,.76],[-.46,.76]],$).inset(`front`,[[-.56,.27],[.56,.27],[.5,.44],[-.5,.44]],$),!e.far)for(let t of[.64,.68,.72])e.rect(`front`,0,t,.86,.012,0xb4b9bd,5,{nu:6,off:.01});_0(e,`front`,[[.48,.65],[.77,.68],[.74,.84],[.49,.78]],s0,4),e.inset(`side`,[[-2.02,.7],[-1.72,.78],[-1.76,.85],[-1.96,.83]],s0,4),_0(e,`back`,[[.62,.72],[.79,.72],[.75,1.3],[.7,1.3]],a0,3),e.inset(`side`,[[1.97,.74],[2.06,.74],[2.02,1.28],[1.95,1.28]],a0,3),e.plates(.52,.86),e.inset(`back`,[[-.6,.24],[.6,.24],[.55,.42],[-.55,.42]],e0)}}),2.63],[`bus`,e=>{let t={z:[-3.02,2.35,3.72],y:.5,r:.57},n=new d0(p0({len:11.5,plan:[[-5.75,1.19],[-5.1,1.24],[0,1.24],[5,1.24],[5.75,1.2]],sect:[[.3,0],[4.4,0]],top:[[-5.5,4.38],[-4,4.42],[4,4.42],[5.7,4.4]],nose:[[.3,-5.62],[.55,-5.71],[1.1,-5.725],[1.6,-5.7],[2.5,-5.6],[3.2,-5.53],[4,-5.36],[4.4,-5.24]],tail:[[.3,5.6],[.7,5.71],[2,5.72],[4.4,5.62]],bow:[.05,.12],round:[.2,.16,.15],low:.3}),e);if(n.net({y:2.2,mid:4.4,half:5.75,ys:e?[2.6,.38]:[2.6,1.1,.38],zs:e?[-4.5,4.5]:[-4.7,-2.5,0,2.5,4.7],turn:e?.6:.42,lo:e?.8:.24,hi:e?9:3,angle:e?1.1:.5,passes:+!e}),n.arches(t.z,t.y,t.r,.75).inset(`side`,[[-5.2,2.92],[-5.05,3.88],[5.2,3.88],[5.2,2.92]],Q,2,!1,.1).inset(`side`,[[-5.36,1.32],[-5.28,2.26],[4.2,2.26],[4.2,1.32]],Q,2,!1,.1).inset(`front`,[[1.1,1.28],[1.08,2.36]],Q,2,!0,.1).inset(`back`,[[.96,3.05],[.92,3.86]],Q,2,!0,.1),e||n.inset(`front`,[[1.12,2.52],[1,4.12]],Q,2,!0,.14),n.cut((e,t)=>t-.38,e0).rest(),e&&n.lay(`front`,[[-1.08,2.52],[1.08,2.52],[.98,4.1],[-.98,4.1]],Q,2,{nu:7,nv:5,off:.035}),!e){for(let e of[-4,-2.6,-1.2,.2,1.6,3,4.4])n.lay(`side`,[[e-.03,2.93],[e+.03,2.93],[e+.03,3.87],[e-.03,3.87]],$);for(let e of[-4.1,-2.6,-1.2,.2,1.6,3])n.lay(`side`,[[e-.03,1.33],[e+.03,1.33],[e+.03,2.25],[e-.03,2.25]],$);for(let e of[-3.3,-.5,2.3])n.rect(`side`,e,3.62,1.3,.025,4869714);n.rect(`side`,0,2.62,10.2,.012,3816768,0,{nu:3,off:.003}).rect(`side`,-.4,.72,3.6,.012,3816768,0,{off:.003})}for(let[e,t]of[[-4.72,1.16],[-.55,1.3]]){n.lay(`side`,[[e-t/2,.42],[e+t/2,.42],[e+t/2,2.3],[e-t/2,2.3]],$,0,{left:!0,off:.008});for(let r of[-1,1])n.rect(`side`,e+r*t*.24,1.34,t*.4,1.68,Q,2,{left:!0,off:.016})}if(n.rect(`front`,0,2.74,1.7,.34,329223,0,{nu:5,off:.008}).inset(`front`,[[-1,.44],[1,.44],[1,.62],[-1,.62]],e0),_0(n,`front`,[[.78,.74],[1.1,.78],[1.1,1.04],[.82,.98]],s0,4),_0(n,`front`,[[.98,1.06],[1.1,1.07],[1.1,1.18],[1,1.16]],o0,0),n.rect(`front`,0,.72,.5,.11,0xeeeeea,0,{off:.012}),!e){n.inset(`front`,[[-1.02,3.02],[1.02,3.02],[1.02,3.06],[-1.02,3.06]],$),n.rod([-.9,1.24,-5.75],[-.1,1.5,-5.74],.012,$).rod([.05,1.24,-5.76],[.85,1.5,-5.72],.012,$);for(let e of[.62,.74,.86,.98])n.rect(`back`,0,e,1.5,.05,$,0,{nu:3})}n.rect(`back`,0,1.5,1.9,.012,3816768,0,{nu:3}).rect(`back`,0,1.2,.5,.11,i0,0,{off:.012}),_0(n,`back`,[[.95,1],[1.12,1],[1.12,1.3],[.95,1.3]],a0,3),_0(n,`back`,[[.95,1.32],[1.12,1.32],[1.12,1.48],[.95,1.48]],o0,0),_0(n,`back`,[[.98,3.96],[1.1,3.96],[1.1,4.06],[.98,4.06]],a0,3),n.box(1.7,.12,1.5,0,4.44,3.6,0xc3c7ca,0,!1,.05),e||n.box(.9,.08,.9,0,4.44,-1.5,0xc3c7ca,0,!1,.03),n.box(.18,.42,.1,1.36,2.28,-5.86,e0,0,!0,.03),e||n.rod([1.12,2.56,-5.5],[1.36,2.52,-5.84],.02,e0,!0);let r=h0(1.215,t.z,.48,.29,!0);return{m:n,wheels:n.wheels(r)&&r}},5.9],[`minibus`,e=>{let t={z:[-2.1,1.75],y:.38,r:.45},n=new d0(p0({len:6.8,plan:[[-3.4,.97],[-2.7,1.015],[0,1.02],[2.6,1.018],[3.4,.985]],sect:[[.25,-.05],[.45,-.008],[.8,0],[1.4,-.004],[2.1,-.07],[2.5,-.14]],top:[[-3.2,2.52],[-2.4,2.59],[0,2.62],[2.4,2.61],[3.4,2.56]],nose:[[.25,-3.3],[.45,-3.375],[.8,-3.385],[1.15,-3.34],[1.4,-3.25],[2.2,-2.96],[2.6,-2.76]],tail:[[.25,3.3],[.5,3.38],[1.2,3.38],[2.2,3.27],[2.6,3.18]],bow:[.06,.11],round:[.2,.15,.16],low:.28,arch:t}),e);n.net({y:1.35,mid:2.2,half:3.4,ys:e?[2.17,1.33,.33]:[2.17,1.33,.65,.33],zs:e?[-2.4,0,2.4]:[-2.7,-1.8,-.9,0,.9,1.8,2.7],turn:e?1.2:.5,lo:e?.8:.3,hi:e?4:1.8,angle:e?1.4:.8,passes:e?0:2}),n.arches(t.z,t.y,t.r,.62).inset(`side`,[[-1.95,1.33],[-1.95,2.1],[2.98,2.1],[2.98,1.33]],Q,2,!1,.05).inset(`side`,[[-2.98,1.36],[-2.76,2.06],[-2.12,2.06],[-2.12,1.25],[-2.9,1.25]],Q,2,!1,.05).inset(`front`,[[.86,1.27],[.8,2.14]],Q,2,!0,.09).inset(`back`,[[.74,1.42],[.7,2.08]],Q,2,!0,.09);let[r,i]=n.skin.cut(n.paint,(e,t)=>2.17-t);if(n.paint=i,n.kind(1).parts.skin(n.skin,r,n0),n.cut((e,t)=>t-.33,e0).rest(0xe6dcb4,0),!e){for(let e of[-1,-.05,.9,1.85])n.lay(`side`,[[e-.035,1.31],[e+.035,1.31],[e+.035,2.11],[e-.035,2.11]],3356218,0,{off:.004,nv:2});for(let e of[-.5,.42,1.37,2.4])n.lay(`side`,[[e-.012,1.33],[e+.012,1.33],[e+.012,2.1],[e-.012,2.1]],$,0,{nv:2});n.seams([[-2.03,.9,-2.03,2.14]])}n.lay(`side`,[[-1.62,.42],[-.82,.42],[-.82,2.08],[-1.62,2.08]],3882562,0,{left:!0,off:.012,nv:4});for(let e of[-1.42,-1.02])n.lay(`side`,[[e-.155,.62],[e+.155,.62],[e+.155,2],[e-.155,2]],Q,2,{left:!0,off:.018,nv:4});n.inset(`front`,[[-.56,.86],[.56,.86],[.6,1.02],[-.6,1.02]],$).inset(`front`,[[-.86,.52],[.86,.52],[.86,.56],[-.86,.56]],e0),_0(n,`front`,[[.64,.82],[.93,.84],[.91,1.04],[.64,1.04]],s0,4),n.inset(`side`,[[-3.18,.86],[-3,.86],[-3,1.02],[-3.16,1.02]],o0,0),_0(n,`back`,[[.74,.82],[.95,.82],[.94,1],[.74,1]],a0,3),_0(n,`back`,[[.74,1.02],[.94,1.02],[.94,1.1],[.74,1.1]],o0,0),n.plates(.66,.72),e||n.seams([[2.2,.5,2.2,1.28]]),n.box(1.16,.32,.5,0,2.63,-2.6,n0,1,!1,.06).box(1.02,.22,.02,0,2.64,-2.855,Q,2).box(.16,.34,.1,1.16,1.72,-3.12,e0,0,!0,.03),e||n.rod([.95,1.95,-3],[1.14,1.9,-3.12],.014,e0,!0).rod([-.5,1.22,-3.36],[.1,1.3,-3.33],.008,$).rod([.12,1.22,-3.36],[.7,1.3,-3.29],.008,$).box(1.2,.09,1.1,0,2.63,.6,0xc9ccce,0,!1,.03);let a=[...h0(.99,[t.z[0]],.37,.22,!0),...h0(.99,[t.z[1]],.37,.4,!0,0)];return{m:n,wheels:n.wheels(a)&&a}},3.85],[`van`,e=>{let t={z:[-1.72,1.39],y:.34,r:.4},n=p0({len:5.4,plan:[[-2.7,.84],[-2,.905],[-1.2,.92],[1,.92],[2.7,.9]],sect:[[.2,-.05],[.4,-.008],[.7,0],[1.1,-.008],[1.5,-.05],[2.05,-.13]],top:[[-2,2.02],[-1.2,2.09],[0,2.11],[1.5,2.11],[2.7,2.07]],nose:[[.2,-2.6],[.4,-2.68],[.65,-2.69],[.9,-2.64],[1.06,-2.5],[1.2,-2.33],[1.9,-1.72],[2.1,-1.48]],tail:[[.2,2.6],[.5,2.68],[1,2.685],[2,2.6]],bow:[.06,.12],round:[.16,.14,.13],low:.24,arch:t}),r=new d0(n,e);if(r.net({y:1.05,mid:1.6,half:2.7,ys:e?[1.5,.3]:[1.78,1.17,.5,.3],zs:e?[-1.6,0,1.7]:[-1.8,-1.2,-.4,.5,1.4,1.9],turn:e?1.2:.5,lo:e?.7:.18,hi:e?3:1.2,angle:e?1.4:.5,passes:e?0:2}),r.arches(t.z,t.y,t.r,.58).inset(`side`,[[-2,1.2],[-1.52,1.78],[-.78,1.78],[-.78,1.17]],Q,2,!1,.06).inset(`side`,[[-.56,1.17],[-.56,1.78],[.8,1.78],[.8,1.17]],Q,2,!1,.05).inset(`front`,[[.72,1.14],[.62,1.88]],Q,2,!0,.08).inset(`back`,[[.68,1.15],[.62,1.8]],Q,2,!0,.08),r.cut((e,t,n)=>Math.max(t-.5,2.35-Math.abs(n)),t0).cut((e,t)=>t-.3,e0).rest(),r.seams([[-2.02,.5,-1.98,1.15],[-.68,.32,-.68,1.9],[.9,.34,.9,1.9],[-.66,1.92,.9,1.92],[.95,1.06,2.4,1.06]]),e||r.rect(`side`,-.86,1.03,.16,.035,t0,0,{off:.02}).rect(`side`,-.55,1.03,.16,.035,t0,0,{off:.02}).rect(`back`,0,1.06,.7,.05,t0,0,{nu:3,off:.012}).lay(`side`,[[.08,1.18],[.13,1.18],[.13,1.77],[.08,1.77]],$),r.inset(`front`,[[-.52,.74],[.52,.74],[.5,.92],[-.5,.92]],$),!e)for(let e of[.8,.86])r.rect(`front`,0,e,.98,.014,0x9da2a6,5,{nu:6,off:.01});_0(r,`front`,[[.55,.74],[.83,.78],[.79,.98],[.55,.93]],s0,4),r.inset(`side`,[[-2.55,.8],[-2.35,.84],[-2.35,.98],[-2.5,.96]],o0,0),_0(r,`back`,[[.76,.72],[.87,.72],[.845,1.16],[.745,1.16]],a0,3),r.plates(.42,.62);let i=n(1,1,-1.9)>0?r.at(`side`,-1.82,1.2)[0]:.9;r.box(.13,.24,.1,i+.1,1.33,-1.9,t0,0,!0,.03);let a=h0(.905,t.z,.34,.21);return{m:r,wheels:r.wheels(a)&&a}},3.11],[`lorry`,e=>{let t=p0({len:1.7,plan:[[-2.7,.8],[-2.3,.845],[-1.5,.855],[-1,.85]],sect:[[.4,-.04],[.7,0],[1.15,0],[1.6,-.035],[2,-.075]],top:[[-2.7,1.98],[-2,2.04],[-1,2.05]],nose:[[.4,-2.6],[.6,-2.66],[1,-2.665],[1.25,-2.62],[1.9,-2.38],[2.1,-2.28]],tail:[[.4,-1.16],[2,-1.16]],bow:[.05,.1],round:[.12,.12,.06],low:.46}),n=new d0((e,n,r)=>t(e,n,r-1.9),e);n.net({y:1.2,mid:.25,half:.78,ys:e?[1.75,.66]:[1.78,1.18,.66],zs:e?[0]:[-.2,.1,.4],turn:e?1.2:.5,lo:e?.7:.14,hi:e?2:.8,angle:e?1.4:.45,passes:e?0:2}),n.arches([0],.36,.43,.5).inset(`side`,[[-.46,1.2],[-.24,1.78],[.54,1.78],[.54,1.18]],Q,2,!1,.06).inset(`front`,[[.7,1.2],[.66,1.84]],Q,2,!0,.07),n.cut((e,t,n)=>Math.max(t-.66,n+.5),t0).rest(),n.seams([[-.5,.75,-.45,1.15],[.53,.7,.53,1.9]]),n.inset(`front`,[[.55,.82],[.55,1.02]],$,0,!0),_0(n,`front`,[[.56,.74],[.8,.76],[.78,.98],[.56,.98]],s0,4),n.rect(`front`,0,.57,.5,.11,0xeeeeea,0,{off:.012}),e||n.rect(`side`,.4,1.06,.15,.035,t0,0,{off:.02});let r=n.raw(),i=n.parts=new _1;n.box(.7,.16,4,0,.62,.6,e0).box(1,.5,.3,0,.75,-1,e0),n.box(1.8,1.98,3.62,0,1.86,.87,0xe9eaea,0,!1,.02);for(let e of[1])n.box(.02,.06,3.62,e*.905,.9,.87,0x9ba0a4,5,!0).box(.02,.05,3.62,e*.905,2.83,.87,0x9ba0a4,5,!0);if(!e){for(let e of[-.6,0,.6,1.2,1.8,2.4])n.box(.006,1.86,.03,.903,1.86,e,0xd4d6d7,0,!0);n.box(.03,1.9,.012,0,1.86,2.685,$).box(.03,1.8,.03,.3,1.86,2.69,0x9ba0a4,5,!0).box(.03,.28,.7,.82,.62,.1,9212309,5,!0),n.rod([.75,1.75,-2.35],[1,1.75,-2.42],.012,e0,!0)}n.box(1.7,.1,.06,0,.55,2.6,e0).box(.22,.12,.05,.7,.68,2.63,a0,3,!0).box(.1,.12,.055,.53,.68,2.63,o0,0,!0).box(.5,.11,.02,0,.68,2.64,i0).box(.14,.3,.08,1.02,1.55,-2.42,t0,0,!0,.02);let a=[...h0(.845,[-1.9],.35,.2,!0),...h0(.88,[1.45],.35,.4,!0,0)];n.wheels(a);let o=r.translate(0,0,-1.9),s=i.done();return n.done=()=>f0(ev([o,s])),{m:n,wheels:a}},3.35],[`tram`,e=>{let t=new d0(p0({len:8.7,plan:[[-4.35,.93],[-3.6,.985],[0,.985],[3.6,.985],[4.35,.93]],sect:[[.5,0],[4.4,0]],top:[[-4.3,4.36],[-3,4.42],[3,4.42],[4.3,4.36]],nose:[[.5,-4.25],[.9,-4.31],[2.4,-4.3],[4.4,-4.22]],tail:[[.5,4.25],[.9,4.31],[2.4,4.3],[4.4,4.22]],bow:[.12,.12],round:[.14,.16,.16],low:.42}),e),n=.93,r=-8*n/2,i=(e,t)=>{let i=Math.max(0,Math.min(7,Math.floor((e-r)/n)));return Math.abs(e-r-(i+.5)*n)-t},a=(e,t,n)=>Math.max(i(n,.385),Math.abs(t-3.42)-.36,.6-e),o=(e,t,n)=>Math.max(i(n,.385),Math.abs(t-1.85)-.43,.6-e),s=e?[-2.4,0,2.4]:Array.from({length:8},(e,t)=>[r+(t+.5)*n-.385,r+(t+.5)*n+.385]).flat();if(t.net({y:2.42,mid:3.72,half:4.35,ys:[4.2,3.78,3.06,2.28,1.42,.62],zs:s,turn:e?1.2:.5,lo:e?.8:.45,hi:e?9:2.4,angle:e?1.2:.8,passes:+!e}),e)for(let e=0;e<8;e++)t.rect(`side`,r+(e+.5)*n,3.42,.77,.72,7037526).rect(`side`,r+(e+.5)*n,1.85,.77,.86,Q,2);else{let[e,n]=t.pick(a);t.paint=n,t.kind(0).parts.wall(t.skin,t.rim(e),7166522,e=>[e[0]-.05,e[1],e[2]])}if(!e){let[e,n]=t.pick(o);t.paint=n,t.kind(2).parts.skin(t.skin,e,Q)}for(let e of[`front`,`back`])for(let[n,r]of[[1.5,2.28],[3.05,3.84]])t.inset(e,[[.26,n],[.26,r]],Q,2,!0).inset(e,[[.32,n],[.32,r],[.83,r],[.84,n]],Q,2,!1,.05);let c=t.paint;if(t.cut((e,t)=>4.2-t,0xd9d6c6).cut((e,t)=>t-.62,e0).rest(),e)t.box(1.4,.5,7.8,0,3,0,2827807);else{let e=t.skin,n=e.weld(t.skin.cut(c,(e,t)=>2.75-t)[0]),r=t=>{let n=e.normal(t);return[0,1,2].map(r=>Math.max(r?-99:0,e.p[t*3+r]-n[r]*.05))},i=t=>[...e.normal(t)].map(e=>-e);t.kind(0);for(let e=0;e<n.length;e+=3){let[a,o,s]=[n[e],n[e+2],n[e+1]];t.parts.one([r(a),r(o),r(s)],[i(a),i(o),i(s)],0xa9a28a,!0)}t.box(1.84,.02,8.3,0,2.76,0,3813156);for(let e=0;e<9;e++)t.box(.72,.42,.05,.5,3.08,-3.6+e*.9,7031338,0,!0);for(let e of[-2,0,2])t.rod([0,2.77,e],[0,4.3,e],.018,0xb8bcc0)}t.lay(`side`,[[-4,.72],[4,.72],[4,.77],[-4,.77]],0xd9d6c6,0,{nu:9,off:.014}).lay(`side`,[[-4.05,2.55],[4.05,2.55],[4.05,2.62],[-4.05,2.62]],0xd9d6c6,0,{nu:9,off:.014});for(let e of[-1,1]){let n=e<0?`front`:`back`;t.rect(n,0,2.64,1,.26,329223,0,{nu:3,off:.012}).rect(n,0,1.08,.26,.26,s0,4,{off:.03}),_0(t,n,[[.62,.96],[.76,.96],[.76,1.1],[.62,1.1]],a0,3),t.box(1.5,.16,.16,0,.5,e*4.24,e0)}for(let e of[-3.87,3.87])t.lay(`side`,[[e-.17,.68],[e+.17,.68],[e+.17,2.3],[e-.17,2.3]],Q,0,{left:!0,off:.025,nu:4,nv:3});if(!e)for(let e of[.5])t.rect(`side`,-2.1,1,.03,.5,1327148,0,{off:e*.01});t.box(1.5,.3,4.6,0,.46,0,855568).box(.5,.2,.8,0,4.5,.3,3356474).rod([0,4.6,.5],[0,5.55,4.6],.025,2369322,!1,4),e||t.box(.9,.06,5.6,0,4.43,0,9277320,0,!1,.02);let l=h0(.72,[-1.35,1.35],.39,.12,!0,0);return{m:t,wheels:t.wheels(l)&&l}},99]],rv=[[0],[1,2,3],[4],[5],[6,7],[8]],iv=()=>nv.map(([e,t,n])=>{let r=t(!1),i=t(!0),a=r.wheels.flatMap(e=>[e,{...e,x:-e.x}]);return{name:e,near:r.m.done(),far:i.m.done(),wheels:a,base:n}});function av(e){let t=new lr({vertexColors:!0,specular:5592405,shininess:70,envMap:e,reflectivity:1,combine:1});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float kind;
#ifdef USE_INSTANCING
attribute float brake; attribute vec3 dent;
#endif
varying float vKind; varying float vBrake; varying float vDent;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vDent = 0.;
      #ifdef USE_INSTANCING
        if ( dent.z > 0. ) { vec3 d = vec3( transformed.x - dent.x, ( transformed.y - .65 ) * .7, transformed.z - dent.y ); float f = 1. - dot( d, d ) / .8; if ( f > 0. ) { f *= sqrt( f ); vec2 way = normalize( - vec2( dent.x * 1.6, dent.y ) + 1e-4 ); float crease = sin( transformed.x * 17. + transformed.y * 11. ) * sin( transformed.y * 23. + transformed.z * 9. ); transformed.xz += way * f * dent.z * .24 * ( 1. + .6 * crease ); transformed.y -= f * dent.z * .03; vDent = f * dent.z; } }
      #endif`).replace(`#include <color_vertex>`,`vColor = vec4( color.rgb, 1.0 ); vKind = kind; vBrake = 0.;
      #ifdef USE_INSTANCING
        vBrake = brake;
      #endif
      #ifdef USE_INSTANCING_COLOR
        if ( kind > .5 && kind < 1.5 ) vColor.rgb *= instanceColor.rgb;
      #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vKind; varying float vBrake; varying float vDent;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .07 ), smoothstep( .3, .85, vDent ) * .6 );`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      normal = normalize( mix( normal, normalize( cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ) ), clamp( vDent * 1.4, 0., .8 ) ) );`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      if ( vKind > 2.5 && vKind < 3.5 ) totalEmissiveRadiance += vColor.rgb * ( .25 + 2.6 * vBrake ) + vec3( .0, .025, .015 ) * vBrake; else if ( vKind > 3.5 && vKind < 4.5 ) totalEmissiveRadiance += vColor.rgb * .12;`).replace(`#include <envmap_fragment>`,`{ float edge = pow( 1. - clamp( dot( normalize( vViewPosition ), normal ), 0., 1. ), 4. ); specularStrength = vKind < .5 ? .02 + .10 * edge : vKind < 1.5 ? .06 + .40 * edge : vKind < 2.5 ? .10 + .5 * edge : vKind < 4.5 ? .08 + .30 * edge : .10 + .30 * edge; }
      #include <envmap_fragment>`)},t}var ov=[1.5,1.4,13,4.5,2.2,22],sv=1.35,cv=[{len:4.5,wid:1.74,share:5},{len:4.3,wid:1.74,share:6},{len:11.5,wid:2.5,share:2},{len:6.8,wid:2.05,share:2},{len:5.4,wid:1.85,share:3},{len:8.7,wid:2,share:0}],lv=[0xf2f2f0,0xd8dadc,1776928,2768742,9211795,5904416,0xe9e6da,3360330];function uv(e,t,n=0,r=3){let i=t.x-e.x,a=t.z-e.z,o=(e.L+t.L)/2+2;if(i*i+a*a>o*o||Math.abs(e.y-t.y)>r)return 0;let s=Math.sin(e.h),c=-Math.cos(e.h),l=Math.sin(t.h),u=-Math.cos(t.h),d=9;for(let[r,o]of[[s,c],[-c,s],[l,u],[-u,l]]){let f=(e.L/2+n)*Math.abs(s*r+c*o)+(e.W/2+n)*Math.abs(s*o-c*r)+t.L/2*Math.abs(l*r+u*o)+t.W/2*Math.abs(l*o-u*r)-Math.abs(i*r+a*o);if(f<=0)return 0;f<d&&(d=f)}return d}function dv(e,t,n=0){let r=uv(e,t,n);if(!r)return null;let i=t.x-e.x,a=t.z-e.z,o=Math.sin(e.h),s=-Math.cos(e.h),c=Math.sin(t.h),l=-Math.cos(t.h),u=0,d=0,f=9;for(let[r,p]of[[o,s],[-s,o],[c,l],[-l,c]]){let m=i*r+a*p,h=(e.L/2+n)*Math.abs(o*r+s*p)+(e.W/2+n)*Math.abs(o*p-s*r)+t.L/2*Math.abs(c*r+l*p)+t.W/2*Math.abs(c*p-l*r)-Math.abs(m);h<f-1e-6&&(f=h,u=m<0?-r:r,d=m<0?-p:p)}return{pen:r,x:u,z:d}}var fv=e=>Math.atan2(Math.sin(e),Math.cos(e)),pv=4.5,mv=[0xb01c22,0xf0b81c,0xd8571f,0xd9c9a3,0xd8dadc,1998149,0xb5201f],hv=[0xb5161b,3116878,4891606],gv=class{map;level;red;group=new i;movers=[];parked=[];enabled=!0;tracks=[];bodies=[];me={x:0,y:0,z:0,h:0,L:4.1,W:1.75};models=iv();near3;far3;rims;shade;M=new _t;Q=new P;E=new nn(0,0,0,`YXZ`);P=new z;S=new z(1,1,1);wait=0;tick=0;seen=-1;taken=new Map;piers=new Map;posts=[];tight=0;pillars(e){let t=this.map;for(let n=0;n<e.length;n+=2){let r=e[n],i=e[n+1],a=!1,o=!1;for(let e of t.near(r,i,14)){let n=t.edges[e.e],a=e=>t.at[e].some(e=>t.edges[e].st===0);if(n.st===1||n.st===2&&!(e.s<15&&a(n.a))&&!(e.s>n.len-15&&a(n.b)))continue;let o=t.pose(e.e*2,e.s),s=(r-o.x)*o.fx+(i-o.z)*o.fz,c=(i-o.z)*o.fx-(r-o.x)*o.fz;if(Math.abs(c)>n.w/2+2)continue;let l=this.near.get(e.e);l?l.push([e.s+s,c]):this.near.set(e.e,[[e.s+s,c]])}for(let e of t.near(r,i,14)){let n=t.edges[e.e];if(n.st!==0||e.d>n.w/2+.3)continue;let r=e.side<0?0:1,i=this.piers.get(e.e)??[0,0],s=Math.max(i[r],n.w/2-e.d+.5);(n.ow?n.w-s-i[1-r]:n.w/2-s)<2.6?o=!0:(i[r]=s,this.piers.set(e.e,i),a=!0)}o&&this.tight++,(a||o)&&this.posts.push({x:r,y:this.map.pose(t.near(r,i,14)[0].e*2,t.near(r,i,14)[0].s).y,z:i,h:0,L:.4,W:.4})}for(let[e,t]of this.piers)this.taken.set(e,[...t])}constructor(e,t,n,r=null){this.map=e,this.level=t,this.red=n;let i=av(r),a=e=>rv[5].includes(e)?8:rv[0].includes(e)||rv[1].includes(e)||rv[4].includes(e)?218:58,o=(e,t,n=!0)=>{let r=new v(e,i,t);return r.frustumCulled=!1,r.count=0,n&&(r.setColorAt(0,new G(1,1,1)),e.setAttribute(`brake`,new _e(new Float32Array(t),1)),e.setAttribute(`dent`,new _e(new Float32Array(t*3),3))),this.group.add(r),r};this.near3=this.models.map((e,t)=>o(e.near,a(t))),this.far3=this.models.map((e,t)=>o(e.far,a(t))),this.rims=[tv(!1),tv(!0)].map(e=>o(e,640,!1)),this.shade=new v(new j(1,1).rotateX(-Math.PI/2),new it({map:ah(),transparent:!0,depthWrite:!1}),226),this.shade.frustumCulled=!1,this.shade.count=0,this.group.add(this.shade)}rails(e){this.tracks=e.map(e=>{let t=[0];for(let n=2;n<e.p.length;n+=2)t.push(t[t.length-1]+Math.hypot(e.p[n]-e.p[n-2],e.p[n+1]-e.p[n-1]));return{...e,c:t,len:t[t.length-1]}})}room(e){let t=this.map.edges[e>>1],n=this.taken.get(e>>1)??[0,0],[r,i]=e&1?[n[1],n[0]]:n;return[-t.w/2+r,t.ow?t.w/2-i:(r-i)/2]}lanes(e){let t=this.map.edges[e>>1],[n,r]=this.room(e),i=Math.floor((r-n)/2.9);return Math.max(1,Math.min(5,t.ow&&t.ln?Math.min(t.ln,i):i))}offset(e,t,n){let r=this.map.edges[e>>1],i=this.lanes(e),[a,o]=this.map.span(e,n),s=this.taken.get(e>>1)??[0,0],[c,l]=e&1?[s[1],s[0]]:s;return c&&(a=Math.max(a,c-r.w/2)),l&&(o=Math.min(o,r.w/2-l)),r.ow||(o=(a+o)/2),a+(Math.min(t,i-1)+.5)*(o-a)/i}slim=new Map;narrow(e){let t=this.slim.get(e);if(t===void 0){let n=this.map.edges[e],r=this.map.spans[e],i=n.w;if(r)for(let e=0;e<r.length;e+=2)i=Math.min(i,n.w+(r[e+1]-r[e])/10);t=!n.ow&&i<4.6,this.slim.set(e,t)}return t}cab(e,t){let n=this.map.place(e).den,r=Math.random();return/^Islands/.test(n)&&t.x<-11500?t.z>400||r<.3?hv[2]:r<.6?hv[1]:hv[0]:hv[/^(North|Tai Po|Yuen Long|Tuen Mun)/.test(n)?+(r<.75):/^Sai Kung/.test(n)?+(r<.3):0]}fits(e,t){let n=this.map.edges[e>>1],[r,i]=this.room(e);return i-r>(t===2?3:2.25)&&!this.narrow(e>>1)&&(t!==2||n.w>6)}sight=null;hideNear(e,t){if(!e){this.sight=null;return}let n=Math.max(1,Math.hypot(e.x-t.x,e.z-t.z)-2.2),r=Math.atan2(t.x-e.x,e.z-t.z),i=n/2;this.sight={x:e.x+Math.sin(r)*i,y:t.y,z:e.z-Math.cos(r)*i,h:r,L:n+1,W:1.4}}near=new Map;dodge(e,t,n,r){let i=this.near.get(e>>1);if(!i)return n;let a=this.map.edges[e>>1],o=e&1,s=o?a.len-t:t,c=o?-n:n,l=cv[r].wid/2+.32,u=i.filter(e=>Math.abs(e[0]-s)<13);if(!u.length||u.every(e=>Math.abs(e[1]-c)>=l))return n;let d=u.flatMap(e=>[e[1]-l,e[1]+l]).filter(e=>Math.abs(e)<a.w/2+.5&&u.every(t=>Math.abs(t[1]-e)>l-.01)).sort((e,t)=>Math.abs(e-c)-Math.abs(t-c))[0];if(d===void 0)return n;let f=Math.min(...u.filter(e=>Math.abs(e[1]-c)<l).map(e=>Math.max(0,Math.abs(e[0]-s)-5)/8)),p=1-Math.min(1,f),m=c+(d-c)*p*p*(3-2*p);return o?-m:m}routes=[];on=new Map;blinds=null;lines(e){this.routes=e.r,this.on=new Map(Object.entries(e.d).map(([e,t])=>[+e,t])),this.blinds=new c_(e.r,58),this.group.add(this.blinds.group)}pick(e,t,n=-1){if(t===5){let t=this.tracks[e].n;return t.length?t[Math.floor(Math.random()*t.length)]:-1}let r=this.map.next(e);if(n>=0){let i=r.filter(r=>r!==(e^1)&&this.on.get(r)?.includes(n)&&this.room(r)[1]-this.room(r)[0]>cv[t].wid+.1);if(i.length)return i[Math.floor(Math.random()*i.length)]}let i=r.filter(n=>n!==(e^1)&&this.fits(n,t)),a=i.length?i:r.filter(e=>{let[n,r]=this.room(e);return r-n>cv[t].wid+.1});return a.length?a[Math.floor(Math.random()*a.length)]:-1}len(e,t){return t===5?this.tracks[e].len:this.map.edges[e>>1].len}pose(e,t,n,r){if(e===5){let e=this.tracks[t];n=Math.max(0,Math.min(e.len,n));let r=1;for(;r<e.c.length-1&&e.c[r]<n;)r++;let i=r*2-2,a=(n-e.c[r-1])/(e.c[r]-e.c[r-1]||1),o=e.p[i+2]-e.p[i],s=e.p[i+3]-e.p[i+1];return{x:e.p[i]+o*a,z:e.p[i+1]+s*a,y:NaN,h:Math.atan2(o,-s),p:0}}let i=this.map.edges[t>>1],a=this.map.pose(t,Math.max(0,Math.min(i.len,n))),o=this.dodge(t,n,this.offset(t,r,n),e);return{x:a.x-a.fz*o,z:a.z+a.fx*o,y:a.y,h:Math.atan2(a.fx,-a.fz),p:Math.atan(a.slope)}}floor(e,t){if(e.kind!==5&&this.map.edges[e.dir>>1].st!==0)return t;let n=this.level.at(e.x,e.z);return isNaN(n)?isNaN(t)?e.y:t:n}body(e){return{x:e.x,y:e.y,z:e.z,h:e.h,L:cv[e.kind].len,W:cv[e.kind].wid}}nextLane(e){if(e.kind===5||e.next<0)return 0;let t=this.lanes(e.dir),n=this.lanes(e.next);return Math.min(n-1,Math.round(e.lane*(n-1)/Math.max(1,t-1)))}spawn(e,t,n,r){e.live=!1;let i=t>=58,a=5,o=0,s=0,c=-1;if(i){if(!this.tracks.length||(o=Math.floor(Math.random()*this.tracks.length),(s=this.tracks[o].len)<12))return}else{let e=Math.random()*6.283,t=r+Math.random()*(290-r),i=this.map.near(n.x+Math.cos(e)*t,n.z+Math.sin(e)*t,40).filter(e=>this.map.edges[e.e].len>25);if(!i.length)return;let l=i[Math.floor(Math.random()*Math.min(3,i.length))].e;if(o=this.map.open(l*2+1)&&Math.random()<.5?l*2+1:l*2,!this.map.open(o))return;s=this.map.edges[l].len;let u=Math.random()*cv.reduce((e,t)=>e+t.share,0);for(a=0;(u-=cv[a].share)>0;)a++;if(this.on.size){let e=this.on.get(o)??[];a===1&&Math.random()<Math.min(.3,e.length/60)&&(a=2);let t=a===2||a===3?e.filter(e=>this.routes[e][2]===+(a===3)):[],n=t.filter(e=>!this.movers.some(t=>t.live&&t.route===e)),r=n.length?n:t;r.length?c=r[Math.floor(Math.random()*r.length)]:(a===2||a===3&&!(e.length&&Math.random()<.3))&&(a=1)}if(!this.fits(o,a)&&(a=1,c=-1,!this.fits(o,1)))return}e.kind=a,e.dir=o,e.lane=i?0:Math.floor(Math.random()*this.lanes(o)),e.s=6+Math.random()*(s-12);let l=this.pose(a,o,e.s,e.lane),u=Math.hypot(l.x-n.x,l.z-n.z),d=((l.x-n.x)*n.fx+(l.z-n.z)*n.fz)/(u||1);if(u<r||u>310||r>60&&d>.55&&u<230)return;Object.assign(e,l),e.y=this.floor(e,isNaN(l.y)?0:l.y);let f=this.body(e);uv(f,this.me,3)||this.movers.some(t=>t!==e&&t.live&&uv(f,this.body(t),1.5))||(e.look=rv[a][a===4?+(Math.random()<.35):Math.floor(Math.random()*rv[a].length)],e.run=e.turn=e.stop=0,e.shove=e.dent=null,e.near=!1,e.v=5,e.top=i?8:8.5+Math.random()*5,e.route=c,c>=0&&this.blinds?.show(c,new Set(this.movers.filter(e=>e.live).map(e=>e.route))),e.next=this.pick(o,a,c),e.still=0,e.room=20,e.live=!0,e.col=new G(a===0?this.cab(o>>1,e):c>=0?mv[this.routes[c][1]]:a===2?[0xf0b81c,0xb01c22][Math.random()<.6?0:1]:a===3?this.on.size?mv[6]:[1998149,0xb5201f][Math.random()<.7?0:1]:a===4?[0xf0f0ee,0xf0f0ee,4878245][Math.floor(Math.random()*3)]:a===5?1858108:lv[Math.floor(Math.random()*lv.length)]),this.bodies[t]=f)}wall=()=>!1;slide(e,t,n){let r=e.shove;if(Math.hypot(r.vx,r.vz)<.15&&Math.abs(r.w)<.1)return r.vx=r.vz=r.w=0,r.daze-=n,r.daze<0&&(e.shove=null),!!e.shove;let i={x:e.x+r.vx*n,y:e.y,z:e.z+r.vz*n,h:fv(e.h+r.w*n),L:e.L,W:e.W},a={x:e.x,y:e.y,z:e.z,h:e.h,L:e.L,W:e.W},o=t=>{if(!t||t===e||Math.abs(t.x-i.x)>14||Math.abs(t.z-i.z)>14)return!1;let n=uv(i,t,.08,pv);return n>.02&&n>uv(a,t,.08,pv)+1e-4},s=Math.sin(i.h),c=-Math.cos(i.h);return[-1,0,1].some(t=>[-1,1].some(n=>{let r=i.x+s*t*e.L*.46-c*n*e.W*.46,a=i.z+c*t*e.L*.46+s*n*e.W*.46;return this.wall(r,a,e.y)}))||this.bodies.some((e,n)=>n!==t&&o(e))||this.parked.some(o)||this.posts.some(o)?r.vx=r.vz=r.w=0:(e.x=i.x,e.z=i.z,e.h=i.h),!0}look(e,t){let n=cv[e.kind],r=this.len(e.dir,e.kind)-e.s,i=Math.min(34,e.v*e.v/5+7),a=this.bodies.filter((r,a)=>a!==t&&r&&Math.abs(r.y-e.y)<pv&&Math.hypot(r.x-e.x,r.z-e.z)<i+n.len/2+8&&!uv(this.bodies[t],r,0,pv)),o=i+2,s=this.nextLane(e);for(let t=1.5;t<=i&&a.length;t+=t<7?1.8:3.5){let i=t>r&&e.next>=0?this.pose(e.kind,e.next,t-r,s):this.pose(e.kind,e.dir,e.s+t,e.lane),c={x:i.x,y:e.y,z:i.z,h:i.h,L:n.len,W:n.wid};if(a.some(e=>uv(c,e,.12,pv))){o=Math.max(0,t-3);break}}if(e.kind===5){let t=this.map.near(e.x,e.z,9).find(t=>{let n=this.map.edges[t.e],r=this.map.pose(t.e*2,t.s);return n.st===0&&Math.abs(r.fx*Math.sin(e.h)-r.fz*Math.cos(e.h))>.9});if(t){let r=this.map.pose(t.e*2,t.s),i=r.fx*Math.sin(e.h)-r.fz*Math.cos(e.h)>0,a=t.e*2+ +!i,s=i?this.map.edges[t.e].len-t.s:t.s;s>10&&s<40&&this.red(a)&&(o=Math.min(o,s-8-n.len/2))}}else{let t=this.map.edges[e.dir>>1];r>t.w/2+n.len/2&&r<60&&this.red(e.dir)&&(o=Math.min(o,r-Math.min(9,t.len*.4)-n.len/2))}return Math.max(0,o)}cabs=new Float32Array;bays(e,t){if(t&&this.cabs.length){let n=[];for(let e=0;e<this.cabs.length;e+=4)Math.hypot(this.cabs[e]-t.x,this.cabs[e+1]-t.z)<650&&n.push(...this.cabs.subarray(e,e+4));e=[new Float32Array(n),...e]}this.parked=[],this.taken.clear();for(let[e,t]of this.piers)this.taken.set(e,[...t]);let n=0;for(let t of e)for(let e=0;e<t.length;e+=4){let r=t[e],i=t[e+1],a=t[e+2],o=t[e+3]<0?hv[Math.floor(-t[e+3]/10)]:null,s=o===null?t[e+3]:5,c=Math.abs(Math.sin(r*12.9898+i*78.233)*43758.5453)%1;if(c>.78||n>=160)continue;let l=this.map.near(r,i,14).filter(e=>this.map.edges[e.e].st===0),u=l[0];if(!u)continue;let d=!0,f=[];for(let e of l){let t=this.map.edges[e.e],n=this.map.pose(e.e*2,e.s),r=Math.abs(n.fx*Math.sin(a)-n.fz*Math.cos(a)),i=r*.95+Math.sqrt(1-Math.min(1,r*r))*s/2,o=e.d-i;if(o>=t.w/2||e.s<.5||e.s>t.len-.5)continue;let c=e.side<0?0:1,l=this.taken.get(e.e)??[0,0],u=Math.max(l[c],t.w/2-o+.15);if(t.w-u-l[1-c]<(t.ow?2.5:5)||o<1){d=!1;break}f.push([e.e,c,u])}if(!d)continue;for(let[e,t,n]of f){let r=this.taken.get(e)??[0,0];r[t]=n,this.taken.set(e,r)}let p=this.map.pose(u.e*2,u.s),m=this.map.edges[u.e],h=(p.fx*Math.sin(a)-p.fz*Math.cos(a))*(m.ow||u.side<0?1:-1)>=0?a:a+Math.PI,g=this.level.at(r,i);if(isNaN(g))continue;let _=+(o===null&&c<.16),v=cv[o===null?_?4:1:0];this.Q.setFromEuler(this.E.set(0,-h,0,`YXZ`));let y=new Float32Array(this.M.compose(this.P.set(r,g,i),this.Q,this.S.set(1,1,1)).elements),b=Math.floor(c*7919);this.shade.setMatrixAt(66+n++,this.M.compose(this.P.set(r,g+.05,i),this.Q,this.S.set(v.wid+.35,1,v.len+.3))),this.parked.push({x:r,y:g,z:i,h,L:v.len,W:v.wid,look:o===null?_?rv[4][b%5?0:1]:rv[1][b%3]:0,near:!1,m:y,col:new G(o??lv[Math.floor(c*997)%lv.length])})}this.movers.forEach((e,t)=>{e.live&&e.kind!==5&&this.parked.some(t=>uv(this.body(e),t,.2))&&(e.live=!1,this.bodies[t]={x:1e9,y:0,z:1e9,h:0,L:1,W:1})})}most=[58,8];calm=!1;density(e,t){this.most=e===`off`?[0,0]:e===`light`?[22,3]:[58,8],this.calm=!0;let n=e=>{let n=(e.x-t.x)*t.fx+(e.z-t.z)*t.fz,r=Math.hypot(e.x-t.x,e.z-t.z);return(n<-6?1e4:0)+r};for(let e of[0,1]){let t=this.movers.map((e,t)=>({m:e,i:t})).filter(t=>t.m.live&&(t.i<58?0:1)===e).sort((e,t)=>n(t.m)-n(e.m));for(let{m:n,i:r}of t.slice(0,Math.max(0,t.length-this.most[e])))n.live=!1,this.bodies[r].x=1e9}}update(e,t){if(this.group.visible=this.enabled,!this.enabled)return;e=Math.min(e,.05),this.tick++;let n=this.me,r=Math.hypot(t.x-n.x,t.z-n.z)>12;if(n.x=t.x,n.y=t.y,n.z=t.z,n.h=t.h,this.bodies[66]=n,!this.movers.length)for(let e=0;e<66;e++){let t={kind:0,dir:0,s:0,lane:0,v:0,top:10,x:0,y:0,z:0,h:0,p:0,next:-1,col:new G,live:!1,still:0,room:0,look:0,run:0,turn:0,stop:0,near:!1,route:-1};this.movers.push(t),this.bodies[e]={x:1e9,y:0,z:1e9,h:0,L:1,W:1}}let i=e=>{this.movers[e].live=!1,this.bodies[e].x=1e9};if(r&&this.movers.forEach((e,r)=>{e.live&&(Math.hypot(e.x-t.x,e.z-t.z)>330||uv(this.bodies[r],n,2))&&i(r)}),this.wait-=e,this.wait<0||r){this.wait=.1,r&&(this.calm=!1);let e=r||!this.calm&&this.movers.every(e=>!e.live),n=[0,0];this.movers.forEach((e,t)=>{e.live&&n[t<58?0:1]++}),this.movers.forEach((r,a)=>{let o=Math.hypot(r.x-t.x,r.z-t.z),s=o>45&&(r.x-t.x)*t.fx+(r.z-t.z)*t.fz<0;r.live&&(o>330||r.still>50||r.still>25&&s)&&i(a);let c=a<58?0:1;if(!r.live&&n[c]<this.most[c]){for(let n=0;n<(e?8:1)&&!r.live;n++)this.spawn(r,a,t,e?14:105);r.live&&n[c]++}})}this.movers.forEach((t,n)=>{if(!t.live)return;if(t.shove){let r=t.x,i=t.z,a=this.body(t);a.shove=t.shove;let o=this.slide(a,n,e);t.shove=a.shove,t.x=a.x,t.z=a.z,t.h=a.h;let s=(t.x-r)*Math.sin(t.h)-(t.z-i)*Math.cos(t.h);if(t.run+=s,t.s=Math.max(0,Math.min(this.len(t.dir,t.kind)-.1,t.s+s)),t.y+=(this.floor(t,t.y)-t.y)*Math.min(1,e*12),this.bodies[n]=this.body(t),t.v=t.shove?Math.max(0,t.shove.vx*Math.sin(t.h)-t.shove.vz*Math.cos(t.h)):0,t.room=0,t.stop=1,o)return;t.still=0}let r=cv[t.kind],a=this.len(t.dir,t.kind),o=a-t.s;t.room=(this.tick+n)%3==0?this.look(t,n):Math.max(0,t.room-t.v*e);let s=t.room,c=t.top;if(t.next<0)s=Math.min(s,o-r.len/2-.5);else if(o<22){let e=this.pose(t.kind,t.dir,a,t.lane).h,n=this.pose(t.kind,t.next,0,0).h;c=Math.min(c,Math.max(3.4,c*(1-(1-Math.cos(e-n))*.75)))}if(t.next<0&&o<r.len/2+2){i(n);return}let l=t.v,u=Math.min(c,s<.4?0:Math.sqrt(5.6*s));if(t.v=Math.max(0,t.v+Math.max(-7.5*e,Math.min((t.kind===5?1.2:2.3)*e,u-t.v))),s<.4&&(t.v=Math.max(0,t.v-10*e)),t.still=t.v<.2?t.still+e:0,e&&(t.stop=t.v<.15||(t.v-l)/e<-.9?1:Math.max(0,t.stop-e*5)),t.v<.02)return;let d={x:t.x,z:t.z,h:t.h,s:t.s,dir:t.dir,next:t.next,lane:t.lane,p:t.p};if(t.s+=t.v*e,t.s>=a&&t.next>=0){let e=this.nextLane(t);t.s-=a,t.dir=t.next,t.lane=e,t.next=this.pick(t.dir,t.kind,t.route)}let f=this.pose(t.kind,t.dir,t.s,t.lane),p=t.kind===5?Math.min(1,e*9):1-Math.exp(-e*Math.min(5,.6+t.v*.5));t.x+=Math.sin(f.h)*t.v*e,t.z-=Math.cos(f.h)*t.v*e,t.x+=(f.x-t.x)*p,t.z+=(f.z-t.z)*p,t.h+=fv(f.h-t.h)*p,t.p+=(f.p-t.p)*p;let m=this.body(t),h=this.bodies[n];for(let e=0;e<=66;e++){let r=this.bodies[e];if(e===n||Math.abs(r.x-t.x)>14||Math.abs(r.z-t.z)>14)continue;let i=uv(m,r,.08,pv);if(i>.02&&i>uv(h,r,.08,pv)+1e-4){Object.assign(t,d),t.v=0,t.room=0;return}}for(let e of this.parked)if(Math.abs(e.x-t.x)<14&&Math.abs(e.z-t.z)<14){let n=uv(m,e,.05);if(n>.02&&n>uv(h,e,.05)+1e-4){Object.assign(t,d),t.v=0,t.room=0;return}}t.y+=(this.floor(t,f.y)-t.y)*Math.min(1,e*12),m.y=t.y,this.bodies[n]=m;let g=t.v*e;t.run+=g,g>.001&&(t.turn+=(Math.max(-.6,Math.min(.6,Math.atan(this.models[t.look].base*fv(t.h-d.h)/g)))-t.turn)*Math.min(1,e*6))});for(let t of this.parked)t.shove&&(this.slide(t,-1,e),this.Q.setFromEuler(this.E.set(0,-t.h,0,`YXZ`)),t.m.set(this.M.compose(this.P.set(t.x,t.y,t.z),this.Q,this.S.set(1,1,1)).elements),this.shade.setMatrixAt(66+this.parked.indexOf(t),this.M.compose(this.P.set(t.x,t.y+.05,t.z),this.Q,this.S.set(t.W+.35,1,t.L+.3))));this.draw(t)}W=new _t;R=new P;U=new nn(0,0,0,`YXZ`);draw(e){let t=this.near3.map(()=>0),n=this.far3.map(()=>0),r=[0,0],i=(t,n)=>{t.near=Math.hypot(t.x-e.x,t.z-e.z)-n*1.5<(t.near?72:64)&&r[0]<634&&r[1]<634},a=(e,i,a,o,s)=>{let c=(e.near?this.near3:this.far3)[e.look],l=e.near?t:n,u=l[e.look]++;if(u>=c.instanceMatrix.count)l[e.look]--;else{c.setMatrixAt(u,i),c.setColorAt(u,e.col),c.geometry.attributes.brake.setX(u,s);{let t=e.dent;c.geometry.attributes.dent.setXYZ(u,t?t[0]:0,t?t[1]:0,t?t[2]:0)}if(e.near)for(let t of this.models[e.look].wheels){let e=+t.heavy,n=t.x<0;this.R.setFromEuler(this.U.set((n?1:-1)*a/t.r,(n?Math.PI:0)-(t.steer?o:0),0,`YXZ`)),this.rims[e].setMatrixAt(r[e]++,this.W.compose(this.P.set(t.x,t.r,t.z),this.R,this.S.set(t.w,t.r,t.r)).premultiply(i))}}};this.blinds?.begin();for(let e=0;e<66;e++){let t=this.movers[e],n=cv[t.kind],r=t.live&&!(this.sight&&uv(this.sight,this.body(t),.3)),o=+!!r;this.P.set(t.x,t.y,t.z),this.Q.setFromEuler(this.E.set(t.p,-t.h,0,`YXZ`)),this.M.compose(this.P,this.Q,this.S.set(1,1,1)),r&&(i(t,n.len),a(t,this.M,t.run,t.turn,t.stop),t.route>=0&&this.blinds?.put(t.route,t.kind===3,this.M)),this.P.set(t.x,t.y+.05,t.z),this.shade.setMatrixAt(e,this.M.compose(this.P,this.Q,this.S.set((n.wid+.35)*o,o,(n.len+.3)*o)))}this.blinds?.end();for(let e of this.parked)i(e,e.L),a(e,this.M.fromArray(e.m),0,0,0);let o=(e,t)=>{e.count=t;for(let n of[e.instanceMatrix,e.instanceColor,e.geometry.attributes.brake,e.geometry.attributes.dent])n&&t&&(n.clearUpdateRanges(),n.addUpdateRange(0,t*n.itemSize),n.needsUpdate=!0)};this.near3.forEach((e,n)=>o(e,t[n])),this.far3.forEach((e,t)=>o(e,n[t])),this.rims.forEach((e,t)=>o(e,r[t])),this.shade.count=66+this.parked.length,this.shade.instanceMatrix.needsUpdate=!0}onCrash=()=>{};knock(e,t,n,r,i,a){let o=Math.abs(r.x*e.fx+r.z*e.fz)*2.05+Math.abs(r.z*e.fx-r.x*e.fz)*.87,s=Math.max(-1.6,Math.min(1.6,(t.x-e.x)*-r.z+(t.z-e.z)*r.x))*.4,c=e.x+r.x*o-r.z*s,l=e.z+r.z*o+r.x*s,u=(c-e.x)*-e.fz+(l-e.z)*e.fx,d=(c-e.x)*e.fx+(l-e.z)*e.fz;e.mark(Math.max(-.86,Math.min(.86,u)),d,r.x,r.z,i),this.onCrash?.(c,e.y+.6,l,i,!!n);let f=n??t,p=Math.sin(t.h),m=-Math.cos(t.h),h=c-t.x,g=l-t.z,_=Math.min(1,i/13);if(i>2&&_>(f.dent?.[2]??0)&&(f.dent=[h*-m+g*p,-(h*p+g*m),_]),a>15||i<1.4)return;let v=i*1.12*sv/(sv+a),y=Math.max(-2.6,Math.min(2.6,v*(r.z*h-r.x*g)*12/(t.L*t.L+t.W*t.W)*.8)),b=n?.shove?0:n?.v??0,x=f.shove;f.shove={vx:(x?.vx??p*b)+r.x*v,vz:(x?.vz??m*b)+r.z*v,w:Math.max(-3,Math.min(3,(x?.w??0)+y)),daze:Math.max(x?.daze??0,2.5+Math.min(9,v*1.2))},n&&(n.v=Math.max(0,f.shove.vx*p+f.shove.vz*m))}drive(e,t,n){let r={x:e.x,y:e.y,z:e.z,h:e.h,s:e.s,edge:e.edge,side:e.side,pitch:e.pitch},i=()=>({x:e.x,y:e.y,z:e.z,h:e.h,L:4.1,W:1.75}),a=i();if(e.update(t,n),!this.enabled)return;for(let e of[...this.movers,...this.parked]){let n=e.shove;if(!n)continue;let r=Math.max(0,1-6.5*t/Math.max(.01,Math.hypot(n.vx,n.vz)));n.vx*=r,n.vz*=r,n.w*=Math.max(0,1-3.2*t)}let o=[...this.bodies.slice(0,66).map((e,t)=>({o:e,m:this.movers[t]})),...this.parked.map(e=>({o:e,m:null}))].filter(({o:t})=>Math.abs(t.x-e.x)<10&&Math.abs(t.z-e.z)<10),s=({o:e})=>uv(i(),e,.05)-uv(a,e,.05);for(let n=0;n<4;n++){let n=!1;for(let r of o){let a=s(r);if(a<=1e-4)continue;let o=dv(i(),r.o,.05);if(!o)continue;n=!0;let c=r.m?Math.sin(r.m.h)*o.x-Math.cos(r.m.h)*o.z:0,l=(r.m??r.o).shove,u=l?l.vx*o.x+l.vz*o.z:r.m?r.m.v*c:0,d=ov[r.m?r.m.kind:r.o.L>5?4:1],f=(e.fx*e.v-e.fz*e.u)*o.x+(e.fz*e.v+e.fx*e.u)*o.z-u,p=e.bump(o.x,o.z,u,t,(r.o.z-e.z)*e.fx-(r.o.x-e.x)*e.fz,f>1.4?d/(d+sv):1);p>1&&this.knock(e,r.o,r.m,o,p,d),e.x-=o.x*(a+.002),e.z-=o.z*(a+.002),r.m&&c>.7&&r.m.kind<5&&p>.5&&p<1.4&&(r.m.v+=p*(r.m.kind===2?.08:.3))}if(!n)return}o.some(e=>s(e)>1e-4)&&(Object.assign(e,r),e.v=0)}},_v=[[1.6,4,.8],[4,16,.6],[2.5,5,.9],[7,30,.5],[1.4,2.5,.8],[5.5,22,.4],[4.5,12,.5],[1.6,4,.75],[2,6,.6]].map(([e,t,n])=>({hold:e,cost:t,fly:n})),ey=8,ty=.86,ny=[1.22,0,-1.22],ry=class{sets=new Map;key(e,t){return(e+32768)*65536+t+32768}add(e,t,n=[]){let r=new Map;n.forEach((t,n)=>{let i={set:e,id:n,kind:t.kind,loose:t.loose};for(let e=t.a;e<t.b;e++)r.set(e*6,i)});let i=new Map;for(let e=0;e<t.length;e+=6){let n=Math.max(1,Math.ceil(Math.hypot(t[e+2]-t[e],t[e+3]-t[e+1])/(ey/2))),r=-1;for(let a=0;a<=n;a++){let o=this.key(Math.floor((t[e]+(t[e+2]-t[e])*a/n)/ey),Math.floor((t[e+1]+(t[e+3]-t[e+1])*a/n)/ey));if(o===r)continue;r=o;let s=i.get(o);s?s.push(e):i.set(o,[e])}}this.sets.set(e,{l:t,at:i,of:r})}drop(e,t,n){let r=this.sets.get(e);if(r)for(let e=t;e<n;e++)r.l[e*6+4]=1e9,r.l[e*6+5]=-1e9}block(e,t,n,r=.4){let i=null,a=Math.floor(e/ey),o=Math.floor(t/ey);for(let{l:s,at:c,of:l}of this.sets.values())for(let u of c.get(this.key(a,o))??[]){if(l.has(u)||s[u+4]>n+.3||s[u+5]<n)continue;let a=s[u+2]-s[u],o=s[u+3]-s[u+1],c=Math.max(0,Math.min(1,((e-s[u])*a+(t-s[u+1])*o)/(a*a+o*o||1))),d=s[u]+a*c-e,f=s[u+1]+o*c-t,p=Math.hypot(d,f),m=r-p;m>(i?.g??0)&&p>1e-4&&(i={x:d/p,z:f/p,g:m})}return i}remove(e){this.sets.delete(e)}hit(e,t,n,r){let i=null,a=Math.sin(n),o=-Math.cos(n);for(let n of ny){let s=e+a*n,c=t+o*n,l=Math.floor((s-1)/ey),u=Math.floor((s+1)/ey),d=Math.floor((c-1)/ey),f=Math.floor((c+1)/ey);for(let e=l;e<=u;e++)for(let t=d;t<=f;t++)for(let{l:a,at:o,of:l}of this.sets.values())for(let u of o.get(this.key(e,t))??[]){if(a[u+4]>r+1.3||a[u+5]<r+.25)continue;let e=a[u+2]-a[u],t=a[u+3]-a[u+1],o=Math.max(0,Math.min(1,((s-a[u])*e+(c-a[u+1])*t)/(e*e+t*t||1))),d=a[u]+e*o-s,f=a[u+1]+t*o-c,p=Math.hypot(d,f),m=ty-p;m<=(i?.g??0)||p<1e-4||(i={x:d/p,z:f/p,g:m,a:n,thing:l.get(u)})}}return i}},iy=15/3.6,ay=2.6,oy=.322,sy=1300,cy=9.81,ly=1.2,uy=1.4000000000000001,dy=1900,fy=[1.04,1.3],py=11,my=1/120,hy=.9,gy=[13.2,8,5.6,4.3,3.5,2.9],_y=850,e2=.22,t2=e=>122*Math.max(0,1-((e-3700)/4300)**2)*(e>6300?0:1),n2=e=>Math.sin(1.45*Math.atan(py*e)),r2=e=>Math.atan2(Math.sin(e),Math.cos(e)),i2=class{map;x=0;y=0;z=0;h=0;v=0;steer=0;pitch=0;edge=-1;s=0;side=0;assist=!0;touching=!1;prefer=null;u=0;r=0;gear=1;rpm=_y;gas=0;brake=0;slip=0;roll=0;dive=0;heave=0;reversing=!1;world=null;off=!1;cap=36.11111111111111;last=0;shift=0;wait=0;rollV=0;diveV=0;heaveV=0;ax=0;ay=0;spin=0;knock=0;constructor(e){this.map=e}get fx(){return Math.sin(this.h)}get fz(){return-Math.cos(this.h)}get dir(){let e=this.map.pose(this.edge*2,this.s);return this.edge*2+(e.fx*this.fx+e.fz*this.fz>=0?0:1)}get along(){return this.dir&1?this.map.edges[this.edge].len-this.s:this.s}place(e,t){this.marks=[],this.wear=0,this.mended++;let n=this.map.lanePose(e,t);this.x=n.x,this.y=n.y,this.z=n.z,this.h=Math.atan2(n.fx,-n.fz),this.still(),this.steer=0,this.roll=this.dive=this.heave=this.rollV=this.diveV=this.heaveV=0,this.off=!1,this.edge=e>>1,this.s=e&1?this.map.edges[e>>1].len-t:t,this.pitch=Math.atan(n.slope),this.side=0}reset(e=this.x,t=this.z,n=this.y){let r=e=>this.map.open(e.i*2)||this.map.open(e.i*2+1),i=this.map.nearest(e,t,void 0,r),a=this.map.nearest(e,t,n,r),o=a&&i&&a.d<i.d+60?a:i;if(!o)return;let s=this.map.pose(o.e*2,o.s),c=s.fx*this.fx+s.fz*this.fz>=0,l=o.e*2+ +!c;this.map.open(l)||(l^=1);let u=this.map.edges[o.e].len,d=l&1?u-o.s:o.s;this.place(l,Math.max(Math.min(2,u/2),Math.min(u-Math.min(2,u/2),d)))}still(){this.v=this.last=this.u=this.r=this.ax=this.ay=this.gas=this.brake=0,this.gear=1,this.reversing=!1,this.spin=0}update(e,t){if(!((e=Math.min(e,.1))>0))return;this.v!==this.last&&(this.u=this.r=this.ax=this.ay=0),this.knock-=e,this.spin&&=(this.h=r2(this.h+this.spin*e),Math.abs(this.spin)<.02?0:this.spin*Math.exp(-e*6));let n=Math.max(1,Math.ceil(e/my-1e-6));for(let r=0;r<n;r++)this.sub(e/n,t);this.last=this.v}engine(e){let t=Math.abs(this.v),n=e=>t/oy*gy[e-1]*9.549;if(this.shift=Math.max(0,this.shift-e),!this.shift){let e=3e3+2700*this.gas,t=1300+1500*this.gas;this.gear<6&&n(this.gear)>e&&n(this.gear+1)>t+150?(this.gear++,this.shift=e2):this.gear>1&&n(this.gear)<t&&n(this.gear-1)<e-300&&(this.gear--,this.shift=e2/2)}let r=Math.max(_y+this.gas*1300*Math.max(0,1-t/5),n(this.gear));this.rpm+=(r-this.rpm)*(1-Math.exp(-e*14));let i=this.shift?.25:1,a=gy[this.gear-1];return this.gas*t2(r)*a*.9/oy*i*Math.max(0,Math.min(1,(this.cap-t)/.6))-(1-this.gas)*Math.min(1,t/3)*(12+r*.006)*a/oy*.75}sub(e,t){let n=this.v,r=Math.abs(n),i=n<-.3,a=(t,n,r,i)=>t+Math.max(-i*e,Math.min(r*e,n-t));r<.05?this.wait+=e:this.reversing||(this.wait=0),t.gas>0&&n>-.3?this.reversing=!1:t.brake>0&&!(t.gas>0)&&r<.05&&this.wait>.15?this.reversing=!0:!(t.brake>0)&&r<.05&&(this.reversing=!1);let o=this.reversing||i?0:t.gas,s=this.reversing?t.gas:i?Math.max(t.gas,t.brake):t.brake;this.gas=a(this.gas,o,6,9),this.brake=a(this.brake,s,6,10);let c=-9.81*Math.sin(this.pitch),l=this.reversing?-(t.brake>0?2.6*t.brake*Math.max(0,1+n/iy)+c:0)-(t.brake>0?0:n*1.2):this.engine(e)/sy,u=.75*n*r/sy+Math.min(1,r)*Math.sign(n)*.12,d=7*this.brake;this.reversing&&(this.rpm+=(_y+r*520-this.rpm)*Math.min(1,e*8));let f=n+(l+c-u+this.u*this.r)*e,p=d*e;f=Math.min(this.cap,Math.abs(f)<=p?0:f-Math.sign(f)*p),o&&n<=0&&n>-.3&&f<n&&(f=0),r<.35&&!o&&!this.reversing&&(f=Math.abs(f)<.02||Math.sign(f)!==Math.sign(n)?0:f-f*Math.min(1,e*12)-Math.sign(f)*Math.min(Math.abs(f),.4*e)),!n&&!f&&(this.u=this.r=0);let m=Math.min(.6,ay*10.4/Math.max(1,n*n)+.025),h=t.steer*m,g=!1;if(this.assist&&!this.off&&!t.steer&&this.edge>=0&&r>1){let{map:e}=this,t=this.dir,r=e.edges[this.edge].len,i=e.pose(t,Math.min(r,this.along+Math.max(2,n*.35))),a=r2(Math.atan2(i.fx,-i.fz)-this.h);Math.abs(a)<.7&&(g=!0,h=Math.max(-m,Math.min(m,Math.atan(ay*a*2.8/n)+(n>0?this.r*n*.0035:0))))}let _=Math.abs(h)<Math.abs(this.steer)||h*this.steer<0,v=(g?1.6:_?2.6:1.5)*(1-.45*Math.min(1,r/30));this.steer=a(this.steer,this.steer+(h-this.steer)*Math.min(1,e*14),v,v);let y=n*Math.tan(this.steer)/ay,b=Math.max(0,Math.min(1,(n-2)/3)),x=y*uy,S=y,C=n*y;if(this.slip=0,b>0){let t=this.ax*.6,r=sy*(cy*uy-t*.5)/ay,i=sy*(cy*ly+t*.5)/ay,a=Math.atan2(this.u+ly*this.r,n)-this.steer,o=Math.atan2(this.u-uy*this.r,n),s=Math.min(.8,Math.abs(t)/cy),c=Math.sqrt(1-s*s),l=-fy[0]*r*c*n2(a),u=-fy[1]*i*c*n2(o);this.slip=Math.max(Math.abs(a),Math.abs(o))/.14*b;let d=this.u+((l*Math.cos(this.steer)+u)/sy-n*this.r)*e,p=this.r+(ly*l*Math.cos(this.steer)-uy*u)/dy*e;f-=Math.abs(l*Math.sin(this.steer))/sy*e*b,x+=(d-x)*b,S+=(p-S)*b,C=(l+u)/sy*b+C*(1-b)}this.u=x,this.r=S,this.v=f;let w=(n+f)/2,T=S*e,E=this.h+T/2,D=this.x,O=this.z;this.x+=(Math.sin(E)*w+Math.cos(E)*x)*e,this.z+=(-Math.cos(E)*w+Math.sin(E)*x)*e,this.h=r2(this.h+T),this.follow(e,D,O);let k=1-Math.exp(-e*12),A=(f-n)/e;this.ax+=(Math.max(-10,Math.min(6,A))-this.ax)*k,this.ay+=(Math.max(-11,Math.min(11,C))-this.ay)*k;let j=(t,n,r,i,a)=>n+((r-t)*i*i-2*a*i*n)*e;this.rollV=j(this.roll,this.rollV,-this.ay*.0062,11,.42),this.roll+=this.rollV*e,this.diveV=j(this.dive,this.diveV,this.ax*.0042,10,.38),this.dive+=this.diveV*e,this.heaveV=j(this.heave,this.heaveV,0,12,.35),this.heave=Math.max(-.06,Math.min(.06,this.heave+this.heaveV*e))}marks=[];wear=0;mended=0;mark(e,t,n,r,i){i<1.1||this.marks.length>8||(this.marks.push({x:e,f:t,nx:r*this.fx-n*this.fz,nf:n*this.fx+r*this.fz,hard:i}),this.wear=Math.min(1.6,this.wear+i*i/420))}thud=0;rub(e,t,n,r){let{fx:i,fz:a}=this,o=i*this.v-a*this.u,s=a*this.v+i*this.u,c=o*e+s*t;if(c>0){o-=e*c,s-=t*c;let n=Math.hypot(o,s),l=Math.max(.6,1-.35*Math.max(0,c-.5)/(n||1));if(o*=l,s*=l,c>.8){this.heaveV+=Math.min(.35,c*.08),this.thud=Math.max(this.thud,c);{let n=t*i-e*a,o=e*i+t*a;this.mark(n*.86,(r??Math.sign(o)*1.22)+o*.84,e,t,c)}}}let l=Math.max(0,1-.22*n),u=i*e+a*t;if(this.v=(o*i+s*a)*l,this.u=(s*i-o*a)*l,u*Math.sign(this.v||1)>0){let r=Math.sign(i*t-a*e)||1;this.r=0,this.h=r2(this.h-r*Math.min(Math.asin(Math.min(1,Math.abs(u))),n*(.4+Math.min(2.2,Math.abs(this.v)*.5)))*Math.sign(this.v||1))}}bump(e,t,n,r,i=0,a=1){let{fx:o,fz:s}=this,c=o*e+s*t,l=o*this.v-s*this.u,u=s*this.v+o*this.u,d=l*e+u*t-n;if(d<=0)return 0;let f=d*(d>1?1.12:1)*a;l-=e*f,u-=t*f;let p=-t,m=e,h=l*p+u*m,g=Math.min(Math.abs(h),d*.2+.8*r)*Math.sign(h);l-=p*g,u-=m*g;let _=this.v,v=this.knock>0;this.knock=.15,this.v=l*o+u*s,Math.abs(c)<.97&&Math.abs(h)>1&&(this.v+=(Math.sign(this.v||1)*Math.hypot(l,u)-this.v)*.5),v&&Math.abs(c)<.97&&(this.v=_+(this.v-_)*Math.min(1,r*5)),this.u=u*o-l*s;let y=o*t-s*e,b=Math.abs(c)>.97?Math.abs(i)>.7?Math.sign(i):0:Math.sign(y),x=r*(.7+Math.min(1.6,Math.abs(this.v)*.4)),S=-b*Math.sign(c);if(this.r=0,this.h=r2(this.h+S*Math.min(Math.asin(Math.min(1,Math.abs(c))),x)),d>.8&&(this.spin=S*Math.min(2,d*.25)),d>.8){this.thud=Math.max(this.thud,d);let n=Math.min(1,d/8);this.diveV-=c*n*.5,this.rollV+=(o*t-s*e)*n*.6,this.heaveV+=n*.2}return this.last=this.v,d}push=0;near=0;smash(e){let{fx:t,fz:n}=this,r=_v[e.thing.kind],i=e.thing.loose,a=t*this.v-n*this.u,o=n*this.v+t*this.u,s=Math.max(0,a*e.x+o*e.z);if(!i&&s<r.hold&&this.push<.6)return!1;this.world.smash(e,a,o,s),this.push=0;let c=e.z*t-e.x*n,l=e.x*t+e.z*n,u=s-Math.max(s*.4,Math.sqrt(Math.max(0,s*s-r.cost*(i?.4:1))));a-=e.x*u,o-=e.z*u,this.v=a*t+o*n,this.u=(o*t-a*n)*.8,this.mark(c*.86,(e.a??0)+l*.84,e.x,e.z,Math.min(s,1.2+s*.12+u*1.6));let d=t*e.z-n*e.x,f=Math.min(1,u/3);return this.diveV-=(t*e.x+n*e.z)*f*.35,this.rollV+=d*f*.5,this.heaveV+=f*.22,Math.abs(d)>.25&&(this.spin+=Math.sign(d)*f*.5),!0}bounds(e){let t=this.world,n=!1;for(let r=0,i=0;r<3&&i<8;i++){let i=t.hit(this.x,this.z,this.h,this.y);if(!i)break;if(i.thing&&t.smash){if(this.smash(i))continue;n=!0}r++,this.x-=i.x*(i.g+.002),this.z-=i.z*(i.g+.002),this.touching=!0,this.rub(i.x,i.z,e,i.a)}this.near=n?.15:this.near-e,this.push=this.near>0&&Math.abs(this.v)<1.5&&(this.gas>.3||this.reversing)?this.push+e:0}bank(e,t,n){let r=this.world,i=r.ground(this.x,this.z,this.y),a=Math.sign(this.v||1),o=(e,t)=>r.ground(e,t,this.y),s=this.x+this.fx*a*2.2,c=this.z+this.fz*a*2.2,l=o(s,c);if(i!==null&&l!==null&&Math.abs(l-i)<1.5)return i;this.touching=!0;let u=(e,t)=>Math.abs((o(s+e,c+t)??1e3)-(i??this.y)),d=u(1,0)-u(-1,0),f=u(0,1)-u(0,-1),p=Math.hypot(d,f);p<.05||(d*this.fx+f*this.fz)*a<=0?(d=this.fx*a,f=this.fz*a):(d/=p,f/=p);let m=(this.x-t)*d+(this.z-n)*f;return m>0&&(this.x-=d*m,this.z-=f*m),this.rub(d,f,e),o(this.x,this.z)}follow(e,t,n){let{map:r}=this,i=r.near(this.x,this.z,16,this.y,3);this.touching=!1;let a,o=1e9,s=this.edge>=0?r.edges[this.edge]:void 0,c=e=>{let t=r.edges[e.e].w/2,n=r.edges[e.e].st,[i,a]=n===0&&r.span?r.span(e.e*2,e.s):n===1&&r.deck?r.deck(e.e,e.s):[-t,t],o=e.d*e.side;return n===1?{off:Math.abs(o-(i+a)/2),half:(a-i)/2,lim:o>0?a:-i}:{off:Math.abs(o-(i+a)/2),half:(a-i)/2,lim:o>0?Math.max(t,a):Math.max(t,-i)}},l=e=>{let t=r.edges[e.e],n=r.pose(e.e*2,e.s),i=Math.abs(n.fx*this.fx+n.fz*this.fz),a=!s||s.i===t.i||t.a===s.a||t.b===s.b||t.a===s.b||t.b===s.a,o=c(e);return Math.max(0,o.off-o.half)*3+o.off*.5+(1-i)*7+(s?.i===t.i?-.8:0)+(a?0:6)-(this.prefer?.has(t.i)?5:0)},u=!!this.world&&(this.off||s?.st===0),d=e=>u&&r.edges[e.e].st!==0&&Math.abs(e.y-this.y)>.6,f=i.filter(e=>e.d<=c(e).lim+.1&&!d(e));for(let e of f.length?f:i){let t=l(e);t<o&&(o=t,a=e)}if(u)for(let t of i){let n=r.edges[t.e],i=hy-r.out(t);if(n.st!==1||!d(t)||t.y<this.y||t.y>this.y+2.4||i<=0||i>2||t.d<.01)continue;let a=(t.x-this.x)/t.d,o=(t.z-this.z)/t.d;this.x-=a*i,this.z-=o*i,this.touching=!0,this.rub(a,o,e)}let p=this.off;if(this.off=!1,!f.length&&this.world&&(u||a&&r.edges[a.e].st===0&&Math.abs(a.y-this.y)<.6)){let a=this.bank(e,t,n);a===null&&(this.x=t,this.z=n,this.v=this.u=this.r=0),this.bounds(e),this.off=!0;let o=a??this.y,s=i.filter(e=>r.edges[e.e].st===0).sort((e,t)=>e.d-t.d)[0]??r.nearest(this.x,this.z,void 0,e=>e.st===0);if(s){this.edge=s.e,this.s=s.s;let e=r.pose(s.e*2,s.s);this.side=s.d*s.side*(e.fx*this.fx+e.fz*this.fz>=0?1:-1)}let c=this.world.ground(this.x+this.fx*1.3,this.z+this.fz*1.3,o)??o,l=this.world.ground(this.x-this.fx*1.3,this.z-this.fz*1.3,o)??o,u=this.pitch;this.y+=(o-this.y)*(1-Math.exp(-e*14)),this.pitch+=(Math.atan(Math.max(-.5,Math.min(.5,(c-l)/2.6)))-this.pitch)*(1-Math.exp(-e*7)),this.heaveV-=(this.pitch-u)*Math.abs(this.v)*.12;return}if(!a){this.still();return}if(p&&(this.y+=(a.y-this.y)*.02),!f.length){let t=c(a).lim/a.d,n=(this.x-a.x)/a.d,r=(this.z-a.z)/a.d;this.x=a.x+(this.x-a.x)*t,this.z=a.z+(this.z-a.z)*t,a={...a,d:a.d*t},this.touching=!0,this.rub(n,r,e)}else if(r.edges[a.e].st!==0)for(let t of[-.9,hy]){let n=9,a=0,o=0;for(let e of i){let i=r.edges[e.e],s=r.pose(e.e*2,e.s),c=this.x-e.x,l=this.z-e.z;if(Math.abs(c*s.fx+l*s.fz)>i.w/2)continue;let u=l*s.fx-c*s.fz+t*(s.fx*this.fx+s.fz*this.fz),[d,f]=r.deck(e.e,e.s),p=Math.abs(u)-Math.max(u>0?f:-d,1.1);p<n&&(n=p,a=-s.fz*Math.sign(u),o=s.fx*Math.sign(u))}if(n>0&&n<9){let t=Math.min(n,1.5*e+.02);this.x-=a*t,this.z-=o*t,this.touching=!0,this.rub(a,o,e)}}this.world&&r.edges[a.e].st===0&&this.bounds(e),this.edge=a.e,this.s=a.s;let m=r.pose(a.e*2,a.s),h=m.fx*this.fx+m.fz*this.fz>=0?1:-1;this.side=a.d*a.side*h;let g=m.slope*(m.fx*this.fx+m.fz*this.fz),_=this.pitch;this.y+=g*this.v*e,this.y+=(a.y-this.y)*(1-Math.exp(-e*14)),this.pitch+=(Math.atan(g)-this.pitch)*(1-Math.exp(-e*7)),this.heaveV-=(this.pitch-_)*Math.abs(this.v)*.12}},a2=12,o2=class{at=Array.from({length:a2},()=>new ft(0,0,0,0));by=Array.from({length:a2},()=>new ft(0,0,0,0));crack=new ft(0,0,0,0);n=0;clear(){for(let e of[...this.at,...this.by,this.crack])e.set(0,0,0,0);this.n=0}add(e,t){let n=Math.max(-.88,Math.min(.88,e.x)),r=Math.max(-2.05,Math.min(2.05,-e.f)),i=Math.max(0,Math.min(.2,(e.hard-2)*.017)),a=Math.min(1,e.hard/8),o=Math.min(.66,.4+e.hard*.02),s=this.at.findIndex(e=>e.w>0&&Math.hypot(e.x-n,e.z-r)<.3);s<0&&(s=this.n++%a2);let c=this.at[s],l=this.by[s];c.w>0&&Math.hypot(c.x-n,c.z-r)<.3||(c.set(n,t+(Math.random()-.5)*.16,r,o),l.set(0,0,0,0)),c.w=Math.max(c.w,o);let u=Math.min(Math.abs(e.nx)>.7?.13:.26,Math.hypot(l.x,l.z)+i);l.set(-e.nx*u,-u*.12,e.nf*u,Math.min(1,l.w*.7+a)),e.hard>8.5&&this.crack.set(this.crack.x||(Math.random()-.5)*.8,.45,this.crack.z||1,Math.min(1,this.crack.w+e.hard/28))}on(e,t,n){let r=e.onBeforeCompile,i=!!e.isMeshBasicMaterial;e.customProgramCacheKey=()=>`dents `+t,e.onBeforeCompile=(t,a)=>{r.call(e,t,a),t.uniforms.dentAt={value:this.at},t.uniforms.dentBy={value:this.by},t.uniforms.crack={value:this.crack},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 dentAt[ ${a2} ]; uniform vec4 dentBy[ ${a2} ]; varying float vDent; varying vec3 vBody;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vDent = 0.; vBody = transformed;
        #ifndef USE_INSTANCING
        for ( int i = 0; i < ${a2}; i ++ ) { float R = dentAt[ i ].w; if ( R <= 0. ) continue; vec3 d = vBody - dentAt[ i ].xyz; d.y *= .8; float f = 1. - dot( d, d ) / ( R * R ); if ( f <= 0. ) continue; f *= sqrt( f );
          float crease = sin( vBody.x * 23. + vBody.y * 9. ) * sin( vBody.y * 31. + vBody.z * 7. ) * sin( vBody.z * 19. + vBody.x * 5. ); transformed += dentBy[ i ].xyz * f * ( 1. + .55 * crease );${n===`inner`?` if ( length( dentBy[ i ].xyz ) > .001 ) transformed += normalize( dentBy[ i ].xyz ) * min( 1., f * 8. ) * ( .05 + .5 * length( dentBy[ i ].xyz ) ); /* the lining stays behind the dented skin */`:``} vDent = max( vDent, f * dentBy[ i ].w ); }
        #endif`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vDent; varying vec3 vBody; uniform vec4 crack;
        float grain( vec3 p ) { return fract( sin( dot( floor( p ), vec3( 12.99, 78.23, 37.7 ) ) ) * 43758.5 ); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
`+(n===`paint`?`float raw = smoothstep( .28, .8, vDent * ( .55 + .9 * grain( vBody * vec3( 14., 90., 14. ) ) ) ); diffuseColor.rgb = mix( diffuseColor.rgb, mix( vec3( .045 ), vec3( .3 ), grain( vBody * vec3( 30., 160., 30. ) ) ), raw * .85 );`:n===`lamp`?`diffuseColor.rgb *= 1. - .93 * smoothstep( .35, .55, vDent );`:n===`glass`?`{ vec2 c = vBody.xy - crack.xy, w = vec2( atan( c.y, c.x ) * 2.55, length( c ) ); float ray = abs( fract( w.x + .3 * sin( w.y * 17. ) + .2 * sin( floor( w.x ) * 9. ) ) - .5 ), ringed = abs( fract( w.y * 6. + .35 * sin( w.x * 5. ) ) - .5 ), line = max( smoothstep( .035, .0, ray * w.y * 2. ), smoothstep( .07, .0, ringed ) * step( .55, grain( vec3( floor( w.x * 2. ), floor( w.y * 6. ), 1. ) ) ) ) * step( vBody.z, -.05 ) * step( .05, crack.w ) * smoothstep( crack.w * .75, crack.w * .3, w.y ); line = max( line, step( .3, vDent ) * step( .72, grain( vBody * 45. ) ) ); diffuseColor = mix( diffuseColor, vec4( .82, .88, .9, .8 ), line ); }`:``)),i||(t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
vec3 bent = normalize( cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ) ); float fold = clamp( vDent * 1.3 - .1, 0., .8 ); normal = normalize( mix( normal, bent, fold ) );`).replace(`#include <clearcoat_normal_fragment_maps>`,`#include <clearcoat_normal_fragment_maps>
#ifdef USE_CLEARCOAT
clearcoatNormal = normalize( mix( clearcoatNormal, bent, fold ) );
#endif`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+(n===`lamp`?`totalEmissiveRadiance *= 1. - smoothstep( .35, .55, vDent );`:``)))}}};function s2(e,t=5,n=28){let r=[],i=[],a=e.length;for(let[i,a,o,s,c]of e)for(let e=0;e<n;e++){let l=(e+.5)/n*Math.PI*2,u=Math.cos(l),d=Math.sin(l),f=Math.sign(u)*Math.abs(u)**(2/t),p=(Math.sign(d)*Math.abs(d)**(2/t)+1)/2;r.push(f*(a+(o-a)*p),s+(c-s)*p,i)}for(let e=0;e<a-1;e++)for(let t=0;t<n;t++){let r=e*n+t,a=e*n+(t+1)%n;i.push(r,a,r+n,a,a+n,r+n)}for(let[t,o]of[[0,1],[a-1,0]]){let[a,,,s,c]=e[t],l=r.length/3;r.push(0,(s+c)/2,a);for(let e=0;e<n;e++){let r=t*n+e,a=t*n+(e+1)%n;o?i.push(l,a,r):i.push(l,r,a)}}let o=new L;return o.setAttribute(`position`,new N(r,3)),o.setIndex(i),o.computeVertexNormals(),o}var c2=(e,t,n)=>new z(e,t,n),l2=329222,u2=1316378,d2=526603;function f2(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);[[`#f4f4f0`,0],[`#f2c81e`,128]].forEach(([e,n])=>{t.fillStyle=e,t.fillRect(0,n,512,128),t.strokeStyle=`#222`,t.lineWidth=3,t.strokeRect(5,n+5,502,118),t.fillStyle=`#111`,t.font=`bold 104px Arial`,t.textAlign=`center`,t.fillText(`HK 852`,256,n+101)});let n=new er(e);return n.colorSpace=ne,n.anisotropy=8,n}function p2(e){let t=document.createElement(`canvas`);t.width=512,t.height=256;let n=t.getContext(`2d`);e?.image?n.drawImage(e.image,0,0,512,256):(n.fillStyle=`#a9c4dc`,n.fillRect(0,0,512,256));let r=7,i=()=>(r=r*48271%0x7fffffff)/0x7fffffff;for(let e=0;e<512;){let t=10+i()*34,r=8+i()*i()*58,a=70+i()*90;n.fillStyle=`rgb(${a+6},${a+3},${a})`,n.fillRect(e,128-r,t,r+2),n.fillStyle=`rgba(20,28,36,.35)`;for(let i=126-r;i<126;i+=4)n.fillRect(e+1,i,t-2,2);e+=t+(i()<.3?i()*26:0)}let a=n.createLinearGradient(0,128,0,256);a.addColorStop(0,`#77797a`),a.addColorStop(.2,`#5b5d5e`),a.addColorStop(1,`#3a3b3c`),n.fillStyle=a,n.fillRect(0,128,512,128);let o=new er(t);return o.colorSpace=ne,o.mapping=303,o}function m2(e,t,n){let r=new ue({color:e,opacity:t,transparent:!0,depthWrite:!1,roughness:.03,metalness:0,ior:1.6,envMap:n,envMapIntensity:1.1});return r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`float gA = diffuseColor.a, gS = clamp( max( totalSpecular.r, max( totalSpecular.g, totalSpecular.b ) ), 0., 1. ), gT = max( gA + gS * ( 1. - gA ), .001 ); outgoingLight = ( totalDiffuse * gA + totalSpecular ) / gT; diffuseColor.a = gT;
#include <opaque_fragment>`)},r}var h2=(e,t,n)=>{let r=new oe(e.map(e=>new q(e[0],e[1])));return new k(r,{depth:t,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:1,curveSegments:4}).rotateY(Math.PI/2)};function g2(){let e=(e,t=30)=>new re(e.map(e=>new q(e[0],e[1])),t).rotateZ(-Math.PI/2),t=new _1,n=new _1,r=new _1,i=oy,a=[[.222,.08800000000000001],[.232,.096],[.25,.10300000000000001],[.275,.10500000000000001],[.295,.1],[.31,.08800000000000001],[.3185,.07200000000000001],[i,.05500000000000001]],o=[.03,.022,.012,-.012,-.022,-.03,-.05].map((e,t)=>[t%2?i-.008:i,e]);t.add(e([...a.map(e=>[e[0],-e[1]]),...o.map(e=>[e[0],-e[1]]).filter(e=>e[1]>-.054),...a.slice().reverse()]),1250326),t.add(e([[.262,.1052],[.266,.1062],[.27,.1056]]),2105892),n.add(e([[.205,-.09],[.226,-.092],[.226,.08800000000000001],[.219,.096],[.212,.094],[.208,.08],[.202,.05],[.2,-.06]]),0xb9bdc2);for(let e=0;e<5;e++)for(let t of[-1,1]){let r=h2([[.046,t*.004-.012],[.206,t*.034-.0105],[.206,t*.034+.0105],[.046,t*.004+.012]].map(e=>[-e[1],e[0]]),.02,.0035),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=Math.hypot(i.getY(e),i.getZ(e));i.setX(e,i.getX(e)+.07-.016-.03*(1-t/.2)**1+.012*Math.sin(t/.2*Math.PI))}r.computeVertexNormals(),r.rotateX(e*Math.PI*.4),n.add(r,0xc6cacf)}n.add(e([[.06,0],[.06,.03400000000000001],[.052,.04400000000000001],[.03,.05],[.024,.05700000000000001],[0,.05800000000000001]],24),0xc2c6cb),n.add(e([[.0235,.05600000000000001],[.022,.059500000000000004],[0,.060500000000000005]],20),1711135);for(let e=0;e<5;e++)n.add(new ur(.0065,.0065,.012,8).rotateZ(Math.PI/2).translate(.04800000000000001,0,.041).rotateX((e+.5)*Math.PI*.4),3816769);return n.add(e([[.065,-.012],[.152,-.012],[.152,.012],[.065,.012]],32),6053988),r.add(new d_(.075,.15,.06,2,.015).translate(0,0,.135),2829874),r.add(e([[0,0],[.2,0]],24).translate(-.05,0,0),723981),[t.done(),n.done(),r.done()]}var _2=.62;function e4(e=null){let t=new i,n=p2(e),r=e=>new s({envMap:n,vertexColors:!0,...e}),a=e=>{let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.fragmentShader=n.fragmentShader.replace(`#include <lights_fragment_maps>`,`vec3 lit = irradiance;
#include <lights_fragment_maps>
irradiance = lit + ( irradiance - lit ) * .12;`)}},o={paint:new ue({color:8128526,metalness:0,roughness:.55,specularIntensity:.4,clearcoat:1,clearcoatRoughness:.03,envMap:n,envMapIntensity:.72}),lining:new I({vertexColors:!0,side:1}),trim:r({roughness:.82,metalness:0,envMapIntensity:.25,side:2}),gloss:r({roughness:.1,metalness:0,envMapIntensity:.8}),chrome:r({roughness:.22,metalness:.95}),rim:r({roughness:.34,metalness:.8,color:0xb4b8bd}),tyre:r({roughness:.92,metalness:0,envMapIntensity:.4}),cloth:r({roughness:.95,metalness:0,envMapIntensity:.35}),glass:m2(461581,.6,n),lens:m2(0xdfe8ee,.06,n),light:new it({color:0xf4f8ff}),red:r({vertexColors:!1,color:7144712,roughness:.08,metalness:0,emissive:0xff1408,emissiveIntensity:.06}),glow:new s({color:9439754,emissive:0xff1a10,emissiveIntensity:.55,roughness:.3}),rev:r({vertexColors:!1,color:0xc9ced2,roughness:.12,metalness:.1,emissive:0xffffff,emissiveIntensity:0})};for(let e of Object.values(o))e.isMeshStandardMaterial&&a(e);let c=new o2;for(let[e,t]of Object.entries(o))e!==`tyre`&&e!==`rim`&&c.on(t,e,e===`paint`?`paint`:e===`glass`||e===`lens`?`glass`:e===`light`||e===`red`||e===`glow`||e===`rev`?`lamp`:e===`cloth`||e===`lining`?`inner`:`plain`);let l=new _1,u=new _1,d=new _1,f=new _1,p=new _1,m=new _1,h=new _1,g=new _1,_=new _1,b=new _1,x=new _1,S=new _1,C=new _1,w=new _1,T=e=>(t,n,r)=>e(r,n),E=(e,t,n)=>Math.min(...t1.map(e=>Math.hypot(n-e,t-.335)))-n1,D=T(e1([[-.77,.985],[0,1.372],[.35,1.398],[.95,1.392],[1.38,1.345],[1.63,1.12],[1.56,1.035]],.05)),O=(e,t)=>e-.33-(t-1)*.06,k=(e,t,n)=>f_(D(e,t,n)+.02,.036-Math.abs(O(n,t)),.02),A=(e,t,n)=>Math.max(D(e,t,n),.5-e),ee=e1([[-.735,.975],[.735,.975],[.585,1.385],[-.585,1.385]],.07),M=(e,t,n)=>Math.max(ee(e,t),n-.1),te=e1([[-.635,1.065],[.635,1.065],[.545,1.35],[-.545,1.35]],.09),re=(e,t,n)=>Math.max(te(e,t),1.2-n),ae=(e,t)=>e+.85*Math.max(0,t+2),oe=(e,t)=>e+.85*Math.max(0,1.98-t),se=e1([[.44,.722],[.72,.7],[1.08,.728],[1.24,.792],[1.02,.815],[.44,.764]],.022),ce=(e,t,n)=>Math.max(se(ae(e,n),t),n+1.4),le=e1([[.4,.845],[.8,.812],[1.16,.83],[1.2,.915],[1.1,.945],[.4,.905]],.03),de=(e,t,n)=>Math.max(le(oe(e,n),t),1.4-n),fe=(e,t,n)=>Math.max(Math.abs(t-.743)-.017,e-.46,n+1.6),pe=e1([[-.6,.275],[.6,.275],[.51,.485],[-.51,.485]],.06),he=(e,t,n)=>Math.max(pe(e,t),n+1.6),ge=e1([[.665,.3],[.775,.31],[.8,.47],[.72,.45]],.03),_e=(e,t,n)=>Math.max(ge(e,t),n+1.5),et=e1([[-.62,.1],[.62,.1],[.54,.375],[-.54,.375]],.05),tt=(e,t,n)=>Math.max(et(e,t),1.6-n),nt=e1([[-.8,.27],[-.835,.62],[-.77,1.02],[.33,1.05],[.33,.27]],.03),rt=e1([[.33,.27],[.33,1.05],[1.42,1.05],[1.22,.27]],.03),at=(e,t)=>f_(rt(e,t),n1+.055-Math.hypot(e-t1[1],t-.335),.05),ot=e1([[-.7,.575],[.7,.575],[.75,.8],[.675,1.1],[.6,1.4],[-.6,1.4],[-.675,1.1],[-.75,.8]],.05),st=(e,t)=>e-(.735+.02*(t+1.4)),F=(e,t)=>t-.784-.012*e,ct=[[(e,t,n)=>nt(n,t),(e,t)=>Math.max(.55-e,t-1.03)],[(e,t,n)=>at(n,t),(e,t)=>Math.max(.55-e,t-1.05)],[(e,t)=>ot(e,t),(e,t,n)=>Math.max(1.55-n,t-1.09)],[(e,t,n)=>st(e,n),(e,t,n)=>Math.max(n+.93,-F(e,t),.3-e)],[(e,t)=>F(e,t),(e,t,n)=>Math.max(st(e,n),n+1.5)],[(e,t)=>t-.6,(e,t,n)=>Math.max(n+1.55,.82-e)],[(e,t)=>t-.62,(e,t,n)=>Math.max(1.55-n,.78-e)]],R=new g1(26,74),z=[E,A,k,M,(e,t,n)=>M(e,t,n)+.035,re,(e,t,n)=>re(e,t,n)+.035,ce,de,fe,he,_e,tt];R.refine((e,t,n)=>{let r=1;for(let i of z)Math.abs(i(e,t,n))<.03&&(r=.044);(ce(e,t,n)<.02||de(e,t,n)<.02)&&(r=.03),E(e,t,n)<.17&&e>.6&&(r=Math.min(r,.055));for(let[i,a]of ct)a(e,t,n)<.03&&Math.abs(i(e,t,n))<.025&&(r=Math.min(r,.085));return r},2);let ut=R.all,dt=e=>{let[t,n,r]=R.cut(ut,e);return ut=n,[t,r]},ft=(e,t)=>R.cut(e,t),pt=(e,t,n,r)=>{let[i,a]=r?ft(e,r):[e,[]],o=ft(i,(e,r,i)=>t(e,r,i)-n),s=ft(o[0],(e,r,i)=>t(e,r,i)+n);return[s[1],a.concat(o[1],s[0])]},mt=e=>(t,n)=>t.map((t,r)=>t-n[r]*e),[,ht]=dt(E);for(let e of t1)u.both(new lt(n1+.03,20,-.33,Math.PI+.66).rotateY(Math.PI/2).translate(.52,.335,e),197379);u.wall(R,ht,263172,e=>[.5,e[1],e[2]]),u.skin(R,dt((e,t)=>t-.205)[0],l2),u.skin(R,dt((e,t,n)=>Math.max(t-.247,Math.abs(n)-1.1))[0],u2);let gt=ft(dt(A)[0],k),en=[gt[1]];p.skin(R,gt[0],0xffffff),d.skin(R,gt[1],d2);for(let e of[M,re]){let t=ft(dt(e)[0],(t,n,r)=>e(t,n,r)+.035);p.skin(R,t[0],0xffffff),d.skin(R,t[1],d2),en.push(t[1])}let[V,tn]=dt(ce);m.skin(R,V,0xffffff),f.wall(R,tn,2764081,mt(.05));let H=pt(V,(e,t,n)=>{let r=ae(e,n);return t-(.72+.04*Math.max(0,r-.72)+.22*Math.max(0,r-1.05))},.0055,(e,t,n)=>Math.max(.48-ae(e,n),ae(e,n)-1.19));h.skin(R,H[0],0xffffff,.03),d.skin(R,H[1],1316378,.05);for(let[e,t,n]of[[.6,.752,.019],[.7,.752,.02]]){let r=h1(e,t,-1)+.035;f.both(new ie(n,.004,8,24).translate(e,t,r-.006),0xc8ccd0),d.both(new me(n,18,10,0,Math.PI*2,0,Math.PI/2).scale(1,.5,1).rotateX(-Math.PI/2).translate(e,t,r),3752781)}let[U]=dt(de),rn=pt(U,(e,t)=>t-.872,.016,(e,t,n)=>Math.max(.445-oe(e,n),oe(e,n)-.56));b.skin(R,rn[0],0xffffff);let an=rn[1];for(let[e,t,n]of[[(e,t,n)=>t-.908-.01*(oe(e,n)-.8),.009,(e,t,n)=>Math.max(.43-oe(e,n),oe(e,n)-1.13)],[(e,t,n)=>oe(e,n)-1.118,.012,(e,t)=>Math.max(t-.902,.853-t)],[(e,t)=>t-.846,.007,(e,t,n)=>Math.max(.66-oe(e,n),oe(e,n)-1.13)]]){let r=pt(an,e,t,n);_.skin(R,r[0],0xffffff),an=r[1]}g.skin(R,an,0xffffff);{let e=pt(ut,(e,t)=>t-.743,.017,(e,t,n)=>Math.max(e-.46,n+1.6));d.skin(R,e[0],d2),ut=e[1]}let[on,W]=dt(he);for(let e of[.318,.358,.398,.438])d.skin(R,pt(on,(t,n)=>n-e,.008)[0],1382427,.014);u.skin(R,on,197636,.045),u.wall(R,W,658188,mt(.05));let[sn,ln]=dt(_e);u.skin(R,sn,395015,.035),u.wall(R,ln,658188,mt(.035)),u.skin(R,dt(tt)[0],u2);for(let[e,t]of ct){let n=pt(ut,e,.003,t);ut=n[1],u.skin(R,n[0],l2,.001)}l.skin(R,ut,1776928);{let e=new g1(12,32,.012),t=e.cut(e.cut(e.all,E)[1],(e,t)=>t-.965)[0],n=R.weld(ut.concat(en[2],ft(en[0],(e,t,n)=>n+.2)[1])).filter((e,t,n)=>{let r=t-t%3,i=e=>(R.p[n[r]*3+e]+R.p[n[r+1]*3+e]+R.p[n[r+2]*3+e])/3;return i(1)>.88&&i(2)>-1.25});w.skin(e,t,2369323),w.skin(R,n,3026996)}let un=(e,t,n,r,i,a,o=.02,s=1)=>new d_(e,t,n,s,Math.min(o,e/2.01,t/2.01,n/2.01)).translate(r,i,a),G=(e,t,n,r=8)=>new ur(n,n,e.distanceTo(t),r).applyQuaternion(new P().setFromUnitVectors(c2(0,1,0),t.clone().sub(e).normalize())).translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),dn=[0,0,0];for(let e of[.13,1.02]){let t=p1(.868,e);u.both(new me(1,16,8).scale(.004,.02,.05).translate(t,.865,e+.012),789775),l.both(un(.018,.022,.19,t+.02,.871,e,.009),1776928),l.both(un(.03,.02,.03,t+.006,.871,e-.08,.008),1776928),l.both(un(.03,.02,.03,t+.006,.871,e+.08,.008),1776928)}{let e=-.6,t=p1(1,e),n=s2([[-.115,.045,.05,-.03,.03],[-.105,.08,.085,-.052,.05],[-.07,.108,.112,-.07,.066],[-.01,.122,.124,-.08,.074],[.05,.124,.126,-.082,.076],[.062,.12,.122,-.08,.074]],3.4,28).rotateY(-.1).translate(t+.15,1.055,e);n.computeVertexNormals(),l.both(n,1776928),u.both(un(.12,.028,.07,t+.03,.9889999999999999,-.595,.012),789775),u.both(un(.22,.02,.13,t+.145,.977,-.605,.01),789775),dn=[t+.15,1.053,-.534]}{let e=new cn(1.12,.022,.17,16,1,4),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=(t.getZ(e)+.085)/.17,i=t.getY(e)>0,a=1.5+r*.15-.05*(n/.56)**2,o=m1(Math.abs(n),1.5-.05*(n/.56)**2)-.022*r*r;t.setXYZ(e,n*(1-.04*r),o+(i?.004:-.018-.012*(1-r)),a)}e.computeVertexNormals(),l.add(e,1776928),g.add(un(.2,.012,.012,0,m1(0,1.5)-.036,1.652,.004),0xffffff)}{let e=new me(1,14,8,0,Math.PI*2,0,Math.PI/2).scale(.022,.055,.085),t=e.attributes.position;for(let e=0;e<t.count;e++)t.setZ(e,t.getZ(e)+t.getY(e)*1.1);e.computeVertexNormals(),d.add(e.translate(0,m1(0,1.32)-.004,1.3),1052947)}for(let[e,t]of[[[.62,.985],[-.02,1.012]],[[-.05,.985],[-.62,1.015]]]){let n=(e,t)=>c2(e[0],e[1],h1(Math.abs(e[0]),e[1],-1)-t),r=[(e[0]+t[0])/2,(e[1]+t[1])/2+.004];x.add(G(n(e,.012),n(r,.012),.0055),658188),x.add(G(n(r,.012),n(t,.01),.005),658188)}let fn=Math.max(h1(0,.64,1),h1(0,.76,1));{let e=h1(.66,.43,1);g.both(un(.13,.02,.012,.66,.43,e,.004).translate(0,0,.001),0xffffff),u.add(un(.56,.15,.02,0,.7,fn+.001,.01),789775),u.add(un(.2,.025,.03,0,.79,h1(0,.79,1)+.004,.01),789775),f.add(new ur(.032,.032,.09,20,1,!0).rotateX(Math.PI/2).translate(-.42,.245,h1(.42,.27,1)-.01),0xb0b4b8),u.add(new lt(.03,16).translate(-.42,.245,h1(.42,.27,1)+.01),328965),u.add(un(.54,.13,.016,0,.605,h1(0,.605,-1)-.004,.008),789775);let t=.735,n=.39;m.both(new lt(.03,20).rotateY(Math.PI).translate(t,n,h1(t,n,-1)+.015),0xffffff),f.both(new lt(.03,20).rotateY(Math.PI).translate(t,n,h1(t,n,-1)+.02),0x9da2a7)}let pn=.37,K=[[-1,.93],[-.8,.958],[-.62,.942],[-.52,.9],[-.485,.865],[-.5,.82],[-.53,.785],[-.52,.72],[-.6,.62],[-.72,.5]];{let e=new y(K.map(e=>new q(e[0],e[1]))).getPoints(40),t=[-.76,-.6,-.3,0,.3,.6,.76],n=[],r=[];t.forEach(t=>e.forEach(e=>n.push(t,e.y,e.x+.035*(t/.76)**2)));let i=e.length;for(let e=0;e<t.length-1;e++)for(let t=0;t<i-1;t++){let n=e*i+t;r.push(n,n+1,n+i,n+1,n+i+1,n+i)}let a=new L;a.setAttribute(`position`,new N(n,3)),a.setIndex(r),a.computeVertexNormals(),S.add(a,1908514)}let mn=(e,t,n,r,i,a,o,s,c=0,l=.02)=>e.add(un(n,r,i,0,0,0,l,1).rotateX(c).translate(a,o,s),t);mn(S,1316120,.4,.026,.24,pn,1,-.59,.04,.012);for(let e of[-1,1])mn(S,1316120,.02,.11,.2,pn+e*.19,.945,-.585,.1,.009);mn(S,2829874,1.3,.012,.012,0,.853,-.494,0,.005),mn(S,526602,.27,.165,.016,-.01,.968,-.53,-.12,.007);for(let e of[-.63,-.17,.15,.63]){mn(S,460810,.13,.05,.02,e,.863,-.485+.035*(e/.76)**2,0,.008);for(let t of[.852,.863,.874])mn(S,3356218,.12,.003,.012,e,t,-.476+.035*(e/.76)**2,0,.001)}mn(S,1513756,.24,.3,.95,0,.46,-.12,0,.04),mn(S,2435115,.055,.09,.05,0,.66,-.3,-.2,.02),mn(S,1052947,1.5,.04,2.9,0,.26,.3,0,.01),mn(S,855568,.19,.055,.035,0,1.335,-.13,.1,.015);for(let e of[-1,1])mn(S,2237737,.07,.05,1,e*.755,.9,-.1,0,.02),mn(S,1776928,.05,.52,2.2,e*.79,.64,.35,0,.02);let hn=(e,t,n)=>{let r=2500910,i=1711136;mn(C,r,n,.15,.5,e,.52,t,-.12,.055);for(let r of[-1,1])mn(C,i,.08,.17,.48,e+r*(n/2-.02),.545,t,-.12,.04),mn(C,i,.085,.5,.13,e+r*(n/2-.03),.86,t+.3,.24,.045);mn(C,r,n-.06,.62,.13,e,.86,t+.32,.24,.055),mn(C,i,.25,.17,.085,e,1.215,t+.415,.16,.04);for(let n of[-.06,.06])C.add(G(c2(e+n,1.1,t+.39),c2(e+n,1.2,t+.41),.007),7830400)};hn(pn,.22,.5),hn(-.37,.22,.5),mn(C,2500910,1.3,.16,.5,0,.52,1.02,-.1,.06),mn(C,2500910,1.28,.56,.14,0,.8,1.33,.3,.06);for(let e of[-.42,0,.42])mn(C,1711136,.23,.13,.08,e,1.09,1.43,.2,.035);mn(C,1316376,1.1,.02,.3,0,1,1.58,-.02,.008);let gn=new i,_n=new i,tr=new _1;tr.add(new ie(.178,.0155,9,36),1250326),tr.add(un(.15,.115,.05,0,-.004,-.012,.024,4),1645342);for(let e of[-1,1])tr.add(un(.115,.036,.018,e*.115,.004,-.008,.008),1908514),tr.add(un(.05,.02,.008,e*.1,.006,.004,.003),3817027);tr.add(un(.04,.11,.016,0,-.115,-.01,.007),2829874),gn.add(new B(tr.done(),o.trim)),_n.position.set(pn,.27,-.33),_n.rotation.x=-.42,_n.add(gn),S.add(G(c2(pn,.895,-.35),c2(pn,.78,-.6),.035,14),1052947);for(let e of[-1,1])S.add(G(c2(pn,.885,-.385),c2(pn+e*.17,.9,-.4),.008),789774);let nr=document.createElement(`canvas`);nr.width=384,nr.height=344;let J=nr.getContext(`2d`),rr=new er(nr);rr.colorSpace=ne;let ir=``;J.fillStyle=`#0b1218`,J.fillRect(0,128,384,216),J.lineCap=`round`;let ar=0,or=e=>{let t=performance.now();if(t-ar<140)return;ar=t,J.fillStyle=`#0b1218`,J.fillRect(0,128,384,216);let n=e&&e.clientWidth?e.width:0;n&&J.drawImage(e,n*.17,n*.42,n*.66,n*.37125,0,128,384,216),rr.needsUpdate=!0},sr=(e,t,n)=>{let r=`${Math.round(e)} ${Math.round(t/60)} ${n}`;if(r===ir)return;ir=r,J.fillStyle=`#05070a`,J.fillRect(0,0,384,128);let i=(e,t,n,r)=>{J.lineWidth=2;for(let t=0;t<=n;t++){let i=2.36+t/n*4.71;J.strokeStyle=t>=r?`#e0402c`:`#cfd8df`,J.beginPath(),J.moveTo(e+Math.cos(i)*50,66+Math.sin(i)*50),J.lineTo(e+Math.cos(i)*57,66+Math.sin(i)*57),J.stroke()}let i=2.36+Math.max(0,Math.min(1,t))*4.71;J.strokeStyle=`#ff5a36`,J.lineWidth=4,J.beginPath(),J.moveTo(e+Math.cos(i)*22,66+Math.sin(i)*22),J.lineTo(e+Math.cos(i)*50,66+Math.sin(i)*50),J.stroke()};i(66,t/7e3,7,6),i(318,e/180,9,99),J.textAlign=`center`,J.fillStyle=`#f2f6f9`,J.font=`bold 54px Arial`,J.fillText(String(Math.round(e)),192,74),J.font=`16px Arial`,J.fillStyle=`#9fb0bc`,J.fillText(`km/h`,192,94),J.font=`bold 22px Arial`,J.fillText(n,66,74),rr.needsUpdate=!0},cr=new B(l.done(_2),o.paint),Y=(e,t,n=!1,r=0)=>(e.userData={inside:t,only:n},e.renderOrder=r,cr.add(e),e),lr=(e,t)=>new B(e.done(_2),t);cr.position.y=_2,cr.userData={inside:!0,only:!1};let dr=new B(new j(2.25,4.75).rotateX(-Math.PI/2),new it({map:ah(),transparent:!0,depthWrite:!1}));dr.position.y=.05,dr.userData={inside:!1,only:!1},t.add(dr,cr),Y(lr(w,o.lining),!0),Y(lr(u,o.trim),!0),Y(lr(x,o.trim),!1),Y(lr(d,o.gloss),!0),Y(lr(f,o.chrome),!1),Y(lr(S,o.cloth),!0),Y(lr(C,o.cloth),!1),Y(lr(h,o.light),!1),Y(lr(g,o.red),!1),Y(lr(_,o.glow),!1),Y(lr(b,o.rev),!1),Y(lr(m,o.lens),!1,!1,2),Y(lr(p,o.glass),!1,!1,2),Y(_n,!0);let fr=pr([[.3,.1,pn,.932,-.478,-.1,.628,1],[.255,.1435,-.01,.968,-.5195,-.12,0,.628]].map(([e,t,n,r,i,a,o,s])=>{let c=new j(e,t),l=c.attributes.uv;for(let e=0;e<4;e++)l.setY(e,o+(s-o)*l.getY(e));return c.rotateX(a).translate(n,r-_2,i)}));Y(new B(fr,new it({map:rr,toneMapped:!1})),!0,!0);let mr=new L,hr=[h1(0,.605,-1)-.0135,fn+.0125];{let e=new j(.52,.11).rotateY(Math.PI).translate(0,-.015000000000000013,hr[0]),t=new j(.52,.11).translate(0,.07999999999999996,hr[1]),n=[e,t].flatMap(e=>[...e.toNonIndexed().attributes.position.array]),r=[e,t].flatMap(e=>[...e.toNonIndexed().attributes.normal.array]),i=[e,t].flatMap((e,t)=>[...e.toNonIndexed().attributes.uv.array].map((e,n)=>n%2?e/2+(t?0:.5):e));mr.setAttribute(`position`,new N(n,3)),mr.setAttribute(`normal`,new N(r,3)),mr.setAttribute(`uv`,new N(i,2))}let gr=new I({map:f2()});c.on(gr,`plate`,`plain`),Y(new B(mr,gr),!1);let _r=new s({color:0xaab4bb,metalness:.9,roughness:.08,envMap:n}),ei=[null,null],ti=[-1,1].map(e=>{let t=new j(.205,.118),n=t.attributes.uv;for(let e=0;e<4;e++)n.setX(e,1-n.getX(e));let r=new B(t,_r);return r.position.set(e*dn[0],dn[1]-_2,dn[2]),r.rotation.y=-.1*e,Y(r,!0)}),X=g2(),ni=[o.tyre,o.rim,o.trim].map((e,n)=>{let r=new v(X[n],e,4);return r.frustumCulled=!1,r.userData={inside:!1,only:!1},t.add(r),r}),ri=new _t,ii=new nn,ai=c2(1,1,1),oi=c2(0,0,0),si=new P,ci=new P;return t.traverse(e=>{let t=e;t.isMesh&&t!==dr&&!t.material.transparent&&(t.receiveShadow=!0)}),{group:t,shell:cr,wheel:gn,dents:c,reflect(e,t){[e,t].forEach((e,t)=>{ei[t]=new it({map:e,toneMapped:!1})})},pose(e){cr.position.y=_2+e.heave,cr.rotation.set(e.dive,0,-e.roll,`YXZ`),gn.rotation.z=-e.steer*13,o.glow.emissiveIntensity=e.brake?3.2:.4,o.red.emissiveIntensity=e.brake?.55:.06,o.rev.emissiveIntensity=e.reverse?1.6:0,e.inside&&(sr(e.kmh,e.rpm,e.gear),or(e.map??null)),ti.forEach((t,n)=>{t.material=e.inside&&e.mirrors&&ei[n]||_r});for(let n of[t,cr])n.children.forEach(t=>{t.visible=e.inside?t.userData.inside:!t.userData.only});if(!e.inside){for(let t=0;t<4;t++){let n=t&1?1:-1,r=t<2,i=.775*n,a=r?e.steer:0;if(r&&Math.abs(a)>.001){let e=2.6/Math.tan(a);a=Math.atan(2.6/(e-i))}oi.set(i,oy,t1[+!r]),si.setFromEuler(ii.set(0,-a+(n<0?Math.PI:0),0)),ni[2].setMatrixAt(t,ri.compose(oi,si,ai)),si.multiply(ci.setFromAxisAngle(c2(1,0,0),-e.rolled/oy*n)),ni[0].setMatrixAt(t,ri.compose(oi,si,ai)),ni[1].setMatrixAt(t,ri)}ni.forEach(e=>{e.instanceMatrix.needsUpdate=!0})}}}}var t4=class{on=!0;volume=.2;ctx=null;osc=[];g=null;f=null;next=0;noise=null;quiet=0;constructor(){let e=()=>{for(let t of[`pointerdown`,`keydown`])removeEventListener(t,e);try{this.start()}catch{}};for(let t of[`pointerdown`,`keydown`])addEventListener(t,e);document.addEventListener(`visibilitychange`,()=>{document.hidden?this.ctx?.suspend().catch(()=>{}):this.ctx?.resume().catch(()=>{})})}start(){let e=this.ctx=new AudioContext,t=(t,n=0)=>{let r=e.createGain();return r.gain.value=n,r.connect(t),r},n=(t,n,r,i=.7)=>{let a=e.createBiquadFilter();return a.type=n,a.frequency.value=r,a.Q.value=i,a.connect(t),a},r=t(e.destination),i=n(r,`lowpass`,6e3),a=t(i),o=t(i),s=t(i),c=n(a,`lowpass`,400),l=n(o,`lowpass`,300),u=n(s,`bandpass`,1300,5);this.g={out:r,engine:a,road:o,tyre:s},this.f={cabin:i,engine:c,road:l,tyre:u};for(let[n,r,i,a]of[[1,`sawtooth`,.42,0],[.5,`sawtooth`,.26,3],[2,`triangle`,.22,-4],[1.5,`triangle`,.1,6]]){let o=e.createOscillator();o.type=r,o.detune.value=a,o.connect(t(c,i)),o.start(),this.osc.push({o,k:n})}let d=e.createBuffer(1,e.sampleRate*2,e.sampleRate),f=d.getChannelData(0),p=0;for(let e=0;e<f.length;e++)p=p*.6+(Math.random()*2-1)*.4,f[e]=p;this.noise=d;let m=e.createBufferSource();m.buffer=d,m.loop=!0,m.connect(l),m.connect(u),m.start()}knock(e){let t=this.ctx,n=t.currentTime,r=Math.min(1,e/9);if(n<this.quiet)return;this.quiet=n+.18;let i=(e,r)=>{let i=t.createGain();return i.gain.setValueAtTime(e,n),i.gain.exponentialRampToValueAtTime(.001,n+r),i.connect(this.f.cabin),i},a=t.createOscillator();a.frequency.setValueAtTime(95+30*r,n),a.frequency.exponentialRampToValueAtTime(38,n+.16),a.connect(i(.5+1.3*r,.22)),a.start(n),a.stop(n+.25);let o=t.createBufferSource(),s=t.createBiquadFilter();o.buffer=this.noise,s.type=`lowpass`,s.frequency.value=500+2200*r,o.connect(s),s.connect(i(.4+1.8*r,.1+.25*r)),o.start(n,Math.random()),o.stop(n+.4)}horn(e){let t=this.ctx,n=t.currentTime,r=t.createGain(),i=t.createBiquadFilter(),a=.35+Math.random()*.7,o=.92+Math.random()*.16;i.type=`lowpass`,i.frequency.value=2400,r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.16*e,n+.02),r.gain.setValueAtTime(.16*e,n+a),r.gain.linearRampToValueAtTime(0,n+a+.05),i.connect(r),r.connect(this.f.cabin);for(let e of[400,505]){let r=t.createOscillator();r.type=`sawtooth`,r.frequency.value=e*o,r.connect(i),r.start(n),r.stop(n+a+.06)}}rung=0;clang([e,t]){let n=this.ctx,r=n.currentTime;if(r<this.rung)return;this.rung=r+.06;let i=(e,t)=>{let i=n.createGain();return i.gain.setValueAtTime(e,r),i.gain.exponentialRampToValueAtTime(.001,r+t),i.connect(this.f.cabin),i},a=(620-380*t)*(.88+Math.random()*.24);[1,2.32,3.81,5.43,7.9].forEach((o,s)=>{let c=n.createOscillator(),l=(.75+t*.7)/(1+s*.55);c.type=s?`sine`:`triangle`,c.frequency.value=a*o,c.connect(i((.1+.34*e)/(1+s*.5),l)),c.start(r),c.stop(r+l)});let o=n.createBufferSource(),s=n.createBiquadFilter();o.buffer=this.noise,s.type=`bandpass`,s.Q.value=.8,s.frequency.value=2600-1200*t,o.connect(s),s.connect(i(.5+2.2*e,.12+.22*e)),o.start(r,Math.random()),o.stop(r+.5)}hear(e){let t=this.ctx;if(!t||t.state!==`running`||(e.thud&&this.on&&this.knock(e.thud),e.clang&&this.on&&this.clang(e.clang),e.horn&&this.on&&this.horn(e.horn),t.currentTime<this.next))return;let n=t.currentTime;this.next=n+.03;let r=(e,t,r=.05)=>e.setTargetAtTime(t,n,r),i=Math.abs(e.speed),a=this.g.out.gain;a.cancelScheduledValues(n),a.setTargetAtTime(this.on?this.volume:0,n,.08),a.setTargetAtTime(0,n+.3,.1);for(let{o:t,k:n}of this.osc)r(t.frequency,e.rpm/30*n,.03);r(this.f.engine.frequency,180+e.rpm*.09+e.load*900),r(this.g.engine.gain,.28+e.load*.4+e.rpm/22e3),r(this.f.road.frequency,180+i*26),r(this.g.road.gain,Math.min(1.1,i*.035)),r(this.g.tyre.gain,i>4?Math.min(.9,Math.max(0,e.slip-.85)*1.4):0,.06),r(this.f.cabin.frequency,e.inside?1100:6500,.15)}};X.tonemapping_pars_fragment=X.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 CustomToneMapping( vec3 color ) {
	float most = max( color.r, max( color.g, color.b ) ), vivid = most > 0. ? 1. - min( color.r, min( color.g, color.b ) ) / most : 0.; color *= toneMappingExposure; float l = max( 1e-4, dot( color, vec3( .2126, .7152, .0722 ) ) ), m = .2 * pow( l / .2, 1.13 ); m = m < .5 ? m : .5 + .5 * ( 1. - exp( ( .5 - m ) / .5 ) );
	color = max( vec3( 0. ), mix( vec3( m ), color * ( m / l ), 1.07 - .6 * smoothstep( .5, 1., m ) * ( 1. - smoothstep( .35, .7, vivid ) ) ) ); return min( color, vec3( 1. ) ); }`);function n4(e,t,n,r){let i=e.map.userData.panes;return e.onBeforeCompile=e=>{e.uniforms.panes={value:i},e.uniforms.shine={value:t},e.uniforms.cells={value:n},e.uniforms.deep={value:r},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSpot; varying vec3 vFace;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vSpot = ( modelMatrix * vec4( transformed, 1. ) ).xyz; vFace = mat3( modelMatrix ) * objectNormal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSpot; varying vec3 vFace; uniform sampler2D panes; uniform float shine; uniform float cells; uniform float deep;
float roll( vec2 p ) { return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }`).replace(`#include <map_fragment>`,`float pane = texture2D( panes, vMapUv ).r, reveal = 0.; vec2 spot = vMapUv, du = dFdx( vMapUv ), dv = dFdy( vMapUv );
	{ // Glass sits some way back in the wall: look further along the line of sight, and where that leaves the opening, its side shows.
		vec3 way = vSpot - cameraPosition, N = normalize( vFace ), px = dFdx( vSpot ), py = dFdy( vSpot ); float far = length( way ), into = - dot( way, N ), fade = 1. - smoothstep( 60., 110., far );
		if ( pane > .5 && fade > 0. && into > 0. ) { vec3 d = ( way + N * into ) * min( deep / into, 1.1 / far ), cy = cross( py, N ), cx = cross( N, px ); float a = dot( px, cy ), b = dot( py, cx );
			if ( abs( a ) > 1e-9 && abs( b ) > 1e-9 ) { vec2 q = vMapUv + ( dot( d, cy ) / a * du + dot( d, cx ) / b * dv ) * fade; if ( textureGrad( panes, q, du, dv ).r > .5 ) spot = q; else reveal = fade; } }
	}
	diffuseColor *= textureGrad( map, spot, du, dv ); if ( reveal > 0. ) { diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .34, .33, .31 ), reveal ); pane *= 1. - reveal; }`).replace(`#include <color_fragment>`,`	diffuseColor.rgb *= mix( vColor.rgb, vec3( 1. ), pane * .85 );`).replace(`#include <opaque_fragment>`,`if ( pane > .01 ) {
		vec3 eye = normalize( vSpot - cameraPosition ), face = inverseTransformDirection( normal, viewMatrix ); vec2 id = floor( vMapUv * cells );
		vec3 tilt = ( vec3( roll( id ), roll( id + 7.3 ), roll( id + 3.1 ) ) - .5 ) * .035, back = reflect( eye, normalize( face + tilt ) );
		float turn = 1. - clamp( - dot( eye, face ), 0., 1. ), part = shine + ( 1. - shine ) * pow( turn, 5. ) * .8;
		// the row of buildings opposite, then open sky above it
		float row = ( vSpot.x * .8 + vSpot.z ) * .02 + atan( back.z, back.x ) * 5., step1 = roll( vec2( floor( row ), 1. ) ), step2 = roll( vec2( floor( row ) + 1., 1. ) ), top = .16 + .42 * mix( step1, step2, smoothstep( .94, 1., fract( row ) ) );
		vec3 up = mix( vec3( .60, .71, .80 ), vec3( .13, .29, .52 ), clamp( back.y * 1.25, 0., 1. ) ), wall = mix( vec3( .10, .10, .105 ), vec3( .27, .25, .22 ), step1 ) * ( .75 + .5 * smoothstep( -.1, .4, back.y ) );
		outgoingLight = mix( outgoingLight, mix( wall, up, smoothstep( top - .03, top + .03, back.y ) ), clamp( pane * part, 0., 1. ) );
	}
	#include <opaque_fragment>`)},e}var r4=250,i4=e=>{let t=e=>`${e} = pow( ${e}, vec3( .74 ) );`;return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
${t(`diffuseColor.rgb`)}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance = emissive * pow( texture2D( emissiveMap, vEmissiveMapUv ).rgb, vec3( .74 ) );`)},e},a4=380,o4=new Uint8Array;function s4(){this.array=new this.array.constructor(0)}function c4(e){for(let t in e.attributes)e.attributes[t].onUpload(s4);e.index?.onUpload(s4)}var l4=150,u4=class{base;aniso;bc;changed;go;upload;group=new i;index=null;loaded=new Map;wait=new Set;failed=new Set;ax=0;az=0;x=1e9;z=1e9;workers=[];asks=new Map;n=0;constructor(e,t,n,r,i=()=>!0,a=()=>{}){this.base=e,this.aniso=t,this.bc=n,this.changed=r,this.go=i,this.upload=a,hr(`${e}b/index.json`).then(e=>e.ok?e.json():null).then(e=>{this.index=e,this.update(this.x,this.z)}).catch(()=>{})}picture(e,t,n=!0){let r=t?512:1024;if(!this.bc)return hr(e).then(e=>{if(!e.ok)throw Error(String(e.status));return e.blob()}).then(e=>createImageBitmap(e,{colorSpaceConversion:`none`,resizeWidth:r,resizeQuality:`medium`})).then(e=>{let t=new tt(e);return t.onUpdate=()=>e.close(),t});if(!this.workers.length)for(let e=0;e<Math.max(1,Math.min(3,(navigator.hardwareConcurrency||4)-2));e++){let e=new Worker(new URL(new URL(`pictures.worker-CkjYqwJo.js`,import.meta.url).href,``+import.meta.url),{type:`module`});this.workers.push(e),e.onmessage=e=>{let t=this.asks.get(e.data.id);if(this.asks.delete(e.data.id),this.rest(),e.data.error)return t[1](Error(e.data.error));let n=e.data.mips,r=new ht(n,n[0].width,n[0].height,cr);r.minFilter=ot,r.magFilter=V,r.onUpdate=()=>{for(let e of r.mipmaps)e.data=o4;r.onUpdate=null},t[0](r)}}return new Promise((t,r)=>{this.asks.set(++this.n,[t,r]),this.workers[this.n%this.workers.length].postMessage({id:this.n,url:e,half:n})})}nap=0;rest(){clearTimeout(this.nap),this.nap=window.setTimeout(()=>{if(this.asks.size)return this.rest();for(let e of this.workers)e.terminate();this.workers=[]},12e3)}get busy(){return this.wait.size+(this.index?Object.keys(this.index.tiles).filter(e=>!this.loaded.has(e)&&!this.failed.has(e)&&!this.wait.has(e)&&this.dist(e)<a4).length:0)}dist(e,t=this.x,n=this.z){let[r,i]=e.split(`_`).map(Number);return Math.hypot(Math.max(r*r4-t,0,t-(r+1)*r4),Math.max(i*r4-n,0,n-(i+1)*r4))}update(e,t){let n=Math.hypot(e-this.x,t-this.z);if(n>5){let r=n<200?110/n:0;this.ax=(e-this.x)*r,this.az=(t-this.z)*r}if(this.x=e,this.z=t,!this.index)return;for(let[e,t]of this.loaded)this.dist(e)>560&&(this.loaded.delete(e),this.group.remove(t),t.traverse(e=>{e instanceof B&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),this.changed(e));if(this.wait.size>=2||!this.go())return;let r=e+this.ax,i=t+this.az,a=Object.keys(this.index.tiles).filter(e=>!this.loaded.has(e)&&!this.failed.has(e)&&!this.wait.has(e)&&this.dist(e)<a4).sort((e,t)=>this.dist(e,r,i)-this.dist(t,r,i))[0];a?(this.wait.add(a),this.load(a).catch(e=>{this.failed.add(a),console.error(`Buildings ${a}: ${e}`)}).finally(()=>{this.wait.delete(a),this.update(this.x,this.z)}),this.wait.size<2&&this.update(e,t)):this.hone()}async load(e){let t=this.index.tiles[e],n=e=>{if(!e.ok)throw Error(String(e.status));return e},[r,...a]=await Promise.all([hr(`${this.base}b/${e}.bin`).then(e=>new Response(n(e).body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()),...Array.from({length:t},(n,r)=>this.picture(`${this.base}b/${e}_${r}.webp`,t>3))]),o=new Int32Array(r,0,1+t*2),s=new i,[c,l]=e.split(`_`).map(Number),u=o.byteLength;for(let e=0;e<t;e++){let t=o[1+e*2],n=o[2+e*2],i=this.dress(a[e]),c=new L;c.setAttribute(`position`,new K(new Int16Array(r,u,t*4),4)),u+=t*8,c.setAttribute(`uv`,new K(new Uint16Array(r,u,t*2),2,!0)),u+=t*4,c.setIndex(new K(new Uint32Array(r,u,n),1)),u+=n*4,c.computeBoundingSphere(),c4(c);let l=new B(c,i4(new I({flatShading:!0,map:i,side:2,emissiveMap:i,emissive:6974058})));l.castShadow=l.receiveShadow=!0,s.add(l),await new Promise(e=>requestAnimationFrame(e)),this.upload(i)}s.position.set(c*r4,0,l*r4),s.scale.setScalar(this.index.unit),s.updateMatrixWorld(!0),this.group.add(s),this.loaded.set(e,s),this.changed(e)}dress(e){return e.flipY=!1,e.colorSpace=ne,e.anisotropy=this.aniso,e.needsUpdate=!0,e}honing=!1;async hone(){if(this.honing||!this.bc)return;this.honing=!0;let e=()=>{if(this.wait.size)return;let e=null,t=``,n=l4;for(let[r,i]of this.loaded){let a=this.dist(r);if(a>=n)continue;let o=i.children.find(e=>!e.userData.full);o&&(e=o,t=r,n=a)}return e&&{m:e,k:t}};try{for(let t=e();t;t=e()){let{m:e,k:n}=t,r=this.loaded.get(n);e.userData.full=!0;let i=this.dress(await this.picture(`${this.base}b/${n}_${r.children.indexOf(e)}.webp`,!1,!1));if(this.loaded.get(n)!==r){i.dispose();continue}await new Promise(e=>requestAnimationFrame(e)),this.upload(i);let a=e.material,o=a.map;a.map=a.emissiveMap=i,o?.dispose()}}catch(e){console.error(`Photo: ${e}`)}finally{this.honing=!1}}};function d4(e){let t=new I({color:3105907,depthWrite:!1});return t.onBeforeCompile=t=>{t.uniforms.wave=e,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSea;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vSea = ( modelMatrix * vec4( transformed, 1. ) ).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSea; uniform float wave;
float rnd( vec2 p ) { return fract( sin( dot( mod( p, 289. ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
vec3 swell( vec2 p ) { vec2 i = floor( p ), f = fract( p ), u = f * f * ( 3. - 2. * f ), d = 6. * f * ( 1. - f ); float a = rnd( i ), b = rnd( i + vec2( 1., 0. ) ), c = rnd( i + vec2( 0., 1. ) ), e = rnd( i + 1. ); return vec3( a + ( b - a ) * u.x + ( c - a ) * u.y + ( a - b - c + e ) * u.x * u.y, d * ( vec2( b - a, c - a ) + ( a - b - c + e ) * u.yx ) ); }`).replace(`#include <opaque_fragment>`,`
vec3 eye = cameraPosition - vSea; float far = length( eye ); eye /= far; vec2 q = vSea.xz; float calm = 1. / ( 1. + far * .006 );
vec3 w1 = swell( q * .11 + vec2( wave * .16, wave * .07 ) ), w2 = swell( q * vec2( .42, .33 ) + vec2( - wave * .34, wave * .26 ) ), w3 = swell( q * 1.3 + vec2( wave * .5, - wave * .7 ) );
vec2 tilt = ( w1.yz * .10 + w2.yz * .13 + w3.yz * .09 * calm ) * mix( .35, 1., calm ); vec3 up = normalize( vec3( - tilt.x, 1., - tilt.y ) );
float shallow = .03 + .97 * pow( 1. - max( dot( up, eye ), 0. ), 5. ); vec3 back = reflect( - eye, up ); vec3 air = mix( vec3( .60, .72, .80 ), vec3( .16, .36, .62 ), smoothstep( .0, .55, back.y ) );
outgoingLight = outgoingLight * ( .86 + .28 * w1.x ) * .82; outgoingLight = mix( outgoingLight, air, min( shallow, .72 ) ); outgoingLight += vec3( 1., .86, .66 ) * pow( max( dot( back, normalize( vec3( - 230., 350., 230. ) ) ), 0. ), 260. ) * 1.4;
#include <opaque_fragment>`)},t}X.fog_fragment=`#ifdef USE_FOG
	float fogFactor = 1. - exp( - max( 0., vFogDepth - fogNear ) / fogFar );
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;var f4=160,p4=30,m4=9500,h4=class{group=new i;mask=new se(new Uint8Array(25600),f4,f4,p);parts=new Map;boxes=new Map;d=null;ground;tower;cube;lx=1e9;lz=1e9;constructor(e){this.mask.magFilter=this.mask.minFilter=pe,this.mask.needsUpdate=!0;let t=(e,t,n,r=!1)=>(e.onBeforeCompile=e=>{e.uniforms.near={value:this.mask},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt; varying vec3 vWall;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 at4 = vec4( position, 1. );
#ifdef USE_INSTANCING
at4 = instanceMatrix * at4;
#endif
vAt = ( modelMatrix * at4 ).xyz; vWall = vec3( 0. ); ${t}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt; varying vec3 vWall; uniform sampler2D near;
bool full( vec2 p ) { return texelFetch( near, ivec2( floor( p / 500. ) ) + ${f4/2}, 0 ).r > .5; }`).replace(`#include <color_fragment>`,`if ( ${r?`full( vAt.xz + vec2( 70., 0. ) ) && full( vAt.xz - vec2( 70., 0. ) ) && full( vAt.xz + vec2( 0., 70. ) ) && full( vAt.xz - vec2( 0., 70. ) )`:`full( vAt.xz )`} ) discard;
#include <color_fragment>
${n}`)},e);this.ground=t(new I({vertexColors:!0}),``,`float patchy = sin( vAt.x * .021 + sin( vAt.z * .017 ) * 2. ) * sin( vAt.z * .026 + sin( vAt.x * .013 ) * 2. ); diffuseColor.rgb *= 1. + patchy * .09;`,!0),this.tower=t(new I,`vec3 size = vec3( length( instanceMatrix[0] ), length( instanceMatrix[1] ), length( instanceMatrix[2] ) ); vWall = vec3( ( abs( normal.x ) > .5 ? position.z * size.z : position.x * size.x ) / 3.4, ( position.y * size.y ) / 3.1, abs( normal.y ) > .5 ? 0. : 1. );`,`float fine = clamp( 1.4 - 1.6 * max( fwidth( vWall.x ), fwidth( vWall.y ) ), 0., 1. ), pane = step( .3, fract( vWall.x ) ) * step( .42, fract( vWall.y ) ); diffuseColor.rgb *= mix( .8, 1. - .5 * mix( .4, pane, fine ), vWall.z );`),this.cube=new cn(1,1,1).translate(0,.5,0);{let e=[...this.cube.index.array];this.cube.setIndex(e.slice(0,18).concat(e.slice(24)))}hr(e+`far.bin`).then(e=>{if(!e.ok)throw 0;return new Response(e.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()}).then(e=>{let[t,n,r,i,a,o]=new Int32Array(e,0,6),s=new Int16Array(e,24,i*a),c=new Int16Array(e,24+i*a*2,o*7),l=new Uint8Array(e,24+i*a*2+o*14,i*a);this.d={X0:t,Z0:n,C:r,W:i,H:a,hs:s,b:c,kind:l};for(let e=0;e<o;e++){let i=`${Math.floor((c[e*7]-t)/r/p4)}_${Math.floor((c[e*7+1]-n)/r/p4)}`,a=this.boxes.get(i);a?a.push(e):this.boxes.set(i,[e])}this.lx=1e9}).catch(()=>{})}cut(e){let t=this.mask.image.data;t.fill(0);for(let n of e){let[e,r]=n.split(`_`).map(Number);t[(r+f4/2)*f4+e+f4/2]=255}this.mask.needsUpdate=!0}update(e,t){let n=this.d;if(!n||Math.hypot(e-this.lx,t-this.lz)<250)return;this.lx=e,this.lz=t;let r=n.C*p4,i=new Set;for(let a=Math.floor((e-m4-n.X0)/r);a<=(e+m4-n.X0)/r;a++)for(let o=Math.floor((t-m4-n.Z0)/r);o<=(t+m4-n.Z0)/r;o++)if(a>=0&&o>=0&&(a+1)*p4<n.W&&(o+1)*p4<n.H&&Math.hypot(n.X0+(a+.5)*r-e,n.Z0+(o+.5)*r-t)<m4){let e=`${a}_${o}`;if(i.add(e),!this.parts.has(e)){let t=this.make(a,o);this.parts.set(e,t),this.group.add(t)}}for(let[e,t]of this.parts)i.has(e)||(t.children.forEach(e=>{e instanceof v?e.dispose():e.geometry.dispose()}),this.group.remove(t),this.parts.delete(e))}make(e,t){let{X0:n,Z0:r,C:a,W:o,hs:s,b:c,kind:l}=this.d,u=new i,d=new Float32Array(2883),f=new Float32Array(2883),p=[],m=(e,t)=>{let n=s[Math.max(0,t)*o+Math.max(0,e)];return n===-60?-14:n/10-2.5};for(let i=0;i<31;i++)for(let s=0;s<31;s++){let c=e*p4+s,u=t*p4+i,h=(i*31+s)*3,g=m(c,u),_=((c*7919^u*104729)&15)/15,v=l[u*o+c];d[h]=n+c*a,d[h+1]=g,d[h+2]=r+u*a;let y=v?[.085+_*.03,.14+_*.04,.055+_*.02]:[.2+_*.05,.205+_*.05,.2+_*.05];if(f.set(y,h),s<p4&&i<p4){let e=i*31+s;Math.max(g,m(c+1,u),m(c,u+1),m(c+1,u+1))>-10&&p.push(e,e+31,e+1,e+1,e+31,e+31+1)}}if(p.length){let e=new L;e.setAttribute(`position`,new K(d,3)),e.setAttribute(`color`,new K(f,3)),e.setIndex(p),e.computeVertexNormals();let t=new B(e,this.ground);t.layers.set(1),u.add(t)}let h=this.boxes.get(`${e}_${t}`);if(h){let e=new v(this.cube,this.tower,h.length),t=new _t,n=new P,r=new z(0,1,0),i=new G,a=[0xcfcac0,0xc3c7ca,0xd0c6b6,0xc6bfba,0xbcc2ba,0xd8d6d0,9676467,8230052];h.forEach((o,s)=>{let l=o*7,u=c[l]*31+c[l+1]*17>>>0;e.setMatrixAt(s,t.compose(new z(c[l],c[l+5],c[l+1]),n.setFromAxisAngle(r,-c[l+4]*Math.PI/180),new z(c[l+2],c[l+6]-c[l+5],c[l+3]))),e.setColorAt(s,i.set(a[u%(c[l+6]-c[l+5]>110?8:6)]).multiplyScalar(.86+u%7*.02))}),e.computeBoundingSphere(),e.layers.set(1),u.add(e)}return u.traverse(e=>{e.matrixAutoUpdate=!1}),u}},g4=class{base;tiles;aniso;upload;group=new i;squares=new Map;wait=new Set;missing=new Set;workers=[0,1].map(()=>new Worker(new URL(new URL(`tile.worker-Cf9YrFRY.js`,import.meta.url).href,``+import.meta.url),{type:`module`}));turn=0;mats;sea;real;ready;clear={value:0};wave={value:0};far;radius=1e3;bldOn=!0;set showBuildings(e){if(e!==this.bldOn){this.bldOn=e,this.real.group.visible=e;for(let t of this.squares.values())t.bld.visible=e,this.plains(t)}}get showBuildings(){return this.bldOn}lx=1e9;lz=1e9;queue=[];constructor(e,t,n,r=!1,i=()=>{}){this.base=e,this.tiles=t,this.aniso=n,this.upload=i;let a=e=>new I({vertexColors:!0,...e});this.mats={x:new it({vertexColors:!0,map:gm(n),side:2,color:new G(1.5,1.5,1.5)}),t:a({map:dm(n)}),b:[[nm,.1,8,.18],[rm,.34,16,.06],[im,.14,16,.22],[sm,.07,8,.4],[am,.08,8,.16],[om,.09,16,.18]].map(([e,t,r,i])=>n4(a({map:e(n)}),t,r,i)),r:a({side:2,map:um(n)}),w:a({side:2,map:fm(n)}),c:a({side:2,map:lm(n)}),f:a({map:mm(n),alphaTest:.3,alphaToCoverage:!0,side:2}),g:a({side:2}),q:a({map:this.signs(e,n),alphaTest:.45,alphaToCoverage:!0,emissive:3815994,side:2}),l:[hm(!0),hm(!1)].map(e=>new it({map:e})),m:a({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:2})},this.sea=new B(new lt(16e3,48).rotateX(-Math.PI/2),d4(this.wave)),this.sea.position.y=1.1,this.sea.renderOrder=-5,this.blank.frustumCulled=!1,this.blank.count=0,this.far=new h4(e),this.group.add(this.sea,this.blank,this.far.group),this.pit=new B(new ur(400,1,60,24,1,!0).translate(0,-30,0),new it({color:4868937,side:1,depthTest:!1,depthWrite:!1,fog:!1})),this.pit.renderOrder=-4,this.pit.visible=!1,this.pit.frustumCulled=!1,this.group.add(this.pit),this.real=new u4(new URL(e,location.href).href,n,r,e=>{let[t,n]=e.split(`_`).map(e=>Math.floor(Number(e)*r4/500)),r=this.squares.get(`${t}_${n}`);r&&this.plains(r),this.version++},()=>![...this.wait,...this.queue].some(e=>this.away(e)<450),i),this.group.add(this.real.group),this.mats.r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
      float worn = texture2D( map, vMapUv * .037 ).g * .6 + texture2D( map, vMapUv * .011 + .31 ).g * .4; diffuseColor.rgb *= clamp( 1. + ( worn - .85 ) * .7, .94, 1.05 );`)};let o=_m();o.wrapS=o.wrapT=M,this.mats.t.onBeforeCompile=e=>{e.uniforms.pave={value:this.mats.w.map},e.uniforms.scrub={value:o},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLand; varying vec3 vRise;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vLand = ( modelMatrix * vec4( transformed, 1. ) ).xyz; vRise = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D pave; uniform sampler2D scrub; varying vec3 vLand; varying vec3 vRise;`).replace(`#include <map_fragment>`,`#include <map_fragment>
      vec3 face = abs( normalize( cross( dFdx( vLand ), dFdy( vLand ) ) ) ); vec2 flank = face.y > .8 ? vLand.xz : face.x > face.z ? vLand.zy : vLand.xy; // steep faces take their picture from the side, by their true angle, so it is never stretched
      vec4 slab = texture2D( pave, flank * .5 ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuse * slab.rgb, smoothstep( .0, .02, vColor.r - vColor.g ) );`).replace(`#include <color_fragment>`,`#include <color_fragment>
      float green = smoothstep( .012, .06, vColor.g - vColor.r ); if ( green > 0. ) {
        vec3 up = normalize( vRise ); float steep = smoothstep( .025, .13, 1. - up.y ); vec2 q = flank;
        float big = texture2D( map, vLand.xz * .013 ).g + texture2D( map, vLand.xz * .031 + .4 ).g, patchy = clamp( ( big - 1.7 ) * 3., -1., 1. );
        diffuseColor.rgb *= 1. + .16 * patchy * green;
        vec4 a = texture2D( scrub, q * .31 ), b = texture2D( scrub, q.yx * .113 + .37 ), c = texture2D( scrub, q * .043 + .7 ); float clump = b.a * .5 + c.a * .5;
        vec3 dark = vec3( .022, .044, .012 ), leafy = mix( dark, mix( b.rgb, a.rgb, a.a ), max( a.a, b.a ) * .85 ) * ( .62 + .5 * clump ) * ( 1. + .25 * patchy );
        diffuseColor.rgb = mix( diffuseColor.rgb, leafy, green * steep * ( .72 + .28 * clump ) ); }`)},this.mats.w.onBeforeCompile=e=>{e.uniforms.grass={value:this.mats.t.map},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLand;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vLand = ( modelMatrix * vec4( transformed, 1. ) ).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D grass; varying vec3 vLand;`).replace(`#include <map_fragment>`,`#include <map_fragment>
      vec4 turf = texture2D( grass, vMapUv * .222 ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuse * turf.rgb, smoothstep( .025, .0, vColor.r - vColor.g ) );`).replace(`#include <color_fragment>`,`#include <color_fragment>
      // A strip between two roads at different heights is a concrete wall where it is steep, stained from the top.
      vec3 face = abs( normalize( cross( dFdx( vLand ), dFdy( vLand ) ) ) ); float sheer = smoothstep( .8, .68, face.y ); if ( sheer > 0. ) { float along = face.x > face.z ? vLand.z : vLand.x; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .235, .25, .26 ) * ( .45 + .4 * texture2D( grass, vec2( along * .23, vLand.y * .03 ) ).g + .2 * texture2D( grass, vec2( along, vLand.y ) * .4 ).g ) * ( 1. - .35 * smoothstep( .02, .0, abs( fract( along / 6. ) - .5 ) ) ), sheer ); }`)};for(let e of[this.mats.g,this.mats.f,...this.mats.l])this.near(e);this.near(this.mats.q,!0);let s=this.workers.length,c;this.ready=new Promise(e=>{c=e});for(let e of this.workers)e.onmessage=e=>{let t=e.data;if(t.ready)return--s?void 0:c();this.wait.delete(t.key),t.error?(this.missing.add(t.key),console.error(`Map square ${t.key} failed: ${t.error}`),this.pump()):(this.add(t),this.pump(),this.real.update(this.lx,this.lz))};for(let t of this.workers)t.postMessage({init:new URL(e,location.href).href})}near(e,t=!1){e.customProgramCacheKey=()=>`near`+t,e.onBeforeCompile=e=>{e.uniforms.clear=this.clear,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vNear;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vNear = mvPosition.xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vNear; uniform float clear;`).replace(`#include <map_fragment>`,`#include <map_fragment>
      if ( clear > 0. ) { float show = max( smoothstep( clear - 1., clear + .6, - vNear.z ), smoothstep( 1.1, 1.45, abs( vNear.x ) ) ); if ( show < 1. && fract( 52.9829189 * fract( dot( floor( gl_FragCoord.xy ), vec2( .06711056, .00583715 ) ) ) ) >= show ) discard; }`),t&&(e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      if ( ! gl_FrontFacing ) diffuseColor.rgb = vec3( .3, .31, .32 );`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      if ( ! gl_FrontFacing ) totalEmissiveRadiance = vec3( 0. );`))}}board(e){let t=e.board;t&&!t.on&&(t.on=!0,hr(`${this.base}s/board/${t.key}.webp`).then(e=>{if(!e.ok)throw Error(String(e.status));return e.blob()}).then(e=>createImageBitmap(e)).then(n=>{if(!e.board)return n.close();let r=new tt(n);r.flipY=!1,r.colorSpace=ne,r.anisotropy=this.aniso,r.generateMipmaps=!0,r.minFilter=ot,r.needsUpdate=!0,this.upload(r),n.close();let i=new I({map:r,emissive:5921370,emissiveMap:r,side:2});this.near(i,!0),t.mesh.material=i,t.mesh.visible=!0}).catch(()=>{t.on=!1}))}shut(e){let t=e.board?.mesh.material;t?.map&&(t.map.dispose(),t.dispose()),e.board=void 0}cave=0;lamps=[];dim(e,t,n,r,i){this.pit.visible=n<.2,this.pit.position.set(t,0,r),this.lamps.length||this.group.parent?.children.forEach(e=>{(e instanceof x||e instanceof c)&&this.lamps.push({l:e,v:e.intensity})});let a=this.groundAt(t,r),o=e&&this.has(t,r)&&(a===null||a>n+1.5)?1:0;this.cave+=(o-this.cave)*Math.min(1,i*2.2),Math.abs(o-this.cave)<.004&&(this.cave=o);for(let{l:e,v:t}of this.lamps)e.intensity=t*(1-this.cave*(e instanceof c?.92:.22));return this.cave}pit;plains(e){e.plain.forEach((t,n)=>{t.visible=this.bldOn&&!this.real.loaded.has(`${Math.round((e.cx-250)/r4)+(n&1)}_${Math.round((e.cz-250)/r4)+(n>>1)}`)})}away(e){let[t,n]=e.split(`_`).map(Number);return Math.hypot((t+.5)*500-this.lx,(n+.5)*500-this.lz)}blank=new v(new j(500,500).rotateX(-Math.PI/2),new I({color:8749435}),60);ly=0;blanks(){let e=new _t,t=0;for(let n of[...this.wait,...this.queue])if(t<60&&!this.squares.has(n)){let[r,i]=n.split(`_`).map(Number);this.blank.setMatrixAt(t++,e.makeTranslation((r+.5)*500,this.ly-.06,(i+.5)*500))}this.blank.count=t,this.blank.instanceMatrix.needsUpdate=!0,this.blank.visible=t>0&&this.bldOn}signs(e,t){let n=new et().load(`${e}s/signs.webp`,void 0,void 0,()=>{});return n.flipY=!1,n.colorSpace=ne,n.anisotropy=t,n}phase=0;tick(e){this.wave.value=e;let t=Math.floor(e/18)%2;if(t!==this.phase){this.phase=t;for(let e of this.squares.values())this.lights(e)}}heads=new Map;red(e,t){let n=e.pose(t,e.edges[t>>1].len);return this.signal(e.endOf(t),n.x,n.z)&&(Math.abs(n.fx)>Math.abs(n.fz)?0:1)!==this.phase}signal(e,t,n){let r=this.heads.get(e);if(r!==void 0&&r>>1===this.version)return!!(r&1);let i=!1;for(let e of this.squares.values())if(!(Math.abs(e.cx-t)>500||Math.abs(e.cz-n)>500))for(let r=0;r<e.sig.length&&!i;r+=2)i=Math.hypot(e.sig[r]-t,e.sig[r+1]-n)<20;return this.heads.set(e,this.version*2+ +!!i),i}lights(e){e.kit.children.forEach(e=>{let t=e.userData.light;t!==void 0&&(e.material=this.mats.l[(t+this.phase)%2])})}geo(e,t=!1,n=!1){let r=new L;return r.setAttribute(`position`,new K(e.p,3)),r.setAttribute(`normal`,new K(e.n,3,!0)),r.setAttribute(`color`,new K(e.c,3,!0)),t&&r.setAttribute(`uv`,new K(e.u,2)),r.setIndex(new K(e.p.length/3<65536?new Uint16Array(e.i):e.i,1)),r.computeBoundingSphere(),n||c4(r),r}leaf=th();leafFar=eh(!0);trunk=nh();bush=eh().translate(0,-3.5,0);palm=ih();frond=new I({map:rh(),alphaTest:.4,side:2});wood=[new I({map:_m(!0),alphaTest:.4,side:2,onBeforeCompile:e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,X.normal_fragment_begin.replace(/float faceDirection = .*;/,`float faceDirection = 1.;`)).replace(`#include <opaque_fragment>`,`outgoingLight += diffuseColor.rgb * vec3( .1, .11, .05 );
#include <opaque_fragment>`)}}),new I({color:8550764})];sx=1e9;sz=1e9;version=0;onBays=null;has(e,t){return this.squares.has(`${Math.floor(e/500)}_${Math.floor(t/500)}`)}share(){let e=[...this.squares.values()].filter(e=>Math.abs(e.cx-this.lx)<550&&Math.abs(e.cz-this.lz)<550);this.onBays?.(e.map(e=>e.bays),e.flatMap(e=>e.foot))}add(e){let[t,n]=e.key.split(`_`).map(Number),r=new i,a=(e,t,n=!1,i=r,a=!1)=>{let o=new B(this.geo(e,!0,a),t);return o.matrixAutoUpdate=!1,o.receiveShadow=!0,o.castShadow=n,i.add(o),o},o=(e,t,n=!1,a=r,o=!1)=>{let s=this.geo(e,!0,o),c=new i,l=s.index.array;for(let r=0;r<e.s.length;r+=6){let i=new L;for(let e in s.attributes)i.setAttribute(e,s.attributes[e]);i.setIndex(new K(l.subarray(e.s[r],e.s[r]+e.s[r+1]),1)),o||c4(i),i.boundingSphere=new S(new z(e.s[r+2],e.s[r+3],e.s[r+4]),e.s[r+5]);let a=new B(i,t);a.matrixAutoUpdate=!1,a.receiveShadow=!0,a.castShadow=n,c.add(a)}return a.add(c),c},s=new i,c=[0,1,2,3].map(()=>new i),l=new i,u=new i,d=e.tr.length/6,f=this.mats.b.length;for(let t=0;t<f;t++)e[`b`+t].i.length&&a(e[`b`+t],this.mats.b[t],!0,s);for(let t=f;t<f*5;t++)e[`b`+t].i.length&&a(e[`b`+t],this.mats.b[t%f],!0,c[Math.floor(t/f)-1]);let p=Array.from({length:12},()=>[]),m=e=>e<250?0:1;for(let r=0;r<d;r++)p[m(e.tr[r*6]-t*500)+2*m(e.tr[r*6+2]-n*500)+4*e.tr[r*6+5]].push(r);p.forEach((t,n)=>{if(!t.length)return;let r=n>3&&n<8,i=n>7;for(let[n,a]of(r?this.palm:i?[this.bush]:[this.leaf,this.trunk]).entries()){let o=new v(a,r&&!n?this.frond:this.wood[n],t.length),s=new _t,c=new P,u=new z(0,1,0);t.forEach((t,a)=>{let l=e.tr[t*6+3]/(r?4.6:5.8),d=e.tr[t*6+4]/(r?8:i?4.6:7.2),f=r?Math.max(.7,d*.8):Math.sqrt(l*d);o.setMatrixAt(a,s.compose(new z(e.tr[t*6],e.tr[t*6+1],e.tr[t*6+2]),c.setFromAxisAngle(u,t*2.4),n?new z(f,d,f):new z(l,d,l))),n||o.setColorAt(a,new G().setHSL(.24+t%7*.01,.2+t%3*.06,.52+t%5*.05))}),o.computeBoundingSphere(),o.castShadow=!n&&!i,o.receiveShadow=i,o.userData.bush=i,o.userData.trunk=!!n&&!r,o.userData.palm=r,l.add(o)}}),r.add(s,...c,l,u);let h=[];e.f.i.length&&(h[0]=o(e.f,this.mats.f,!0,u,!0).children[0]),e.g.i.length&&(h[1]=o(e.g,this.mats.g,!0,u,!0).children[0]),e.q.i.length&&(h[2]=a(e.q,this.mats.q,!1,u,!0));for(let t of[0,1])e[`l`+t].i.length&&((h[4+t]=a(e[`l`+t],this.mats.l[t],!1,u,!0)).userData.light=t);let g={group:r,near:o(e.t,this.mats.t),far:a(e.t2,this.mats.t),marks:o(e.m,this.mats.m),walk:o(e.w,this.mats.w),bld:s,plain:c,trees:l,kit:u,sig:e.sig,bays:e.bays,foot:(e=>{let t=[];for(let n=0;n<e.length;n+=e[n]+1)t.push(e.subarray(n+1,n+1+e[n]));return t})(e.foot),hs:e.hs,prints:gr(e.fp),pave:e.pave,cx:(t+.5)*500,cz:(n+.5)*500};if(o(e.r,this.mats.r,!0),e.c.i.length&&o(e.c,this.mats.c,!0),e.x.i.length&&o(e.x,this.mats.x,!0),e.n.i.length){let t=h[3]=a(e.n,this.mats.g,!1,u,!0);t.visible=!1,g.board={mesh:t,key:e.key,on:!1}}let _=[...e.solid];for(let r=0;r<d;r++){let[i,a,o]=[e.tr[r*6],e.tr[r*6+1],e.tr[r*6+2]];e.tr[r*6+5]<2&&this.paved(e.pave,i-t*500,o-n*500)!==1&&_.push(i,o,i,o,a-1,a+3)}let y=[];for(let t=0,n=e.brk;t<n.length;t+=8+n[t+7]*3)y.push({kind:n[t],x:n[t+1],y:n[t+2],z:n[t+3],a:n[t+4],b:n[t+5],loose:!!n[t+6],r:n.subarray(t+8,t+8+n[t+7]*3),gone:!1});g.shape=h,g.things=y,g.ends=e.solid,this.solids.add(e.key,new Float32Array(_),y),this.squares.set(e.key,g),this.far.cut(this.squares.keys()),this.plains(g),this.lights(g),this.group.add(r),this.lod(g,this.lx,this.lz),this.version++,this.share()}lod(e,t,n){let r=Math.max(Math.abs(e.cx-t),Math.abs(e.cz-n));e.near.visible=r<760,e.far.visible=!e.near.visible,e.marks.visible=e.walk.visible=e.trees.visible=r<620,e.kit.visible=r<520,r<560&&this.board(e);for(let r of e.trees.children){let e=r,i=e.boundingSphere.center,a=Math.hypot(i.x-t,i.z-n)<300;r.userData.trunk||r.userData.bush?r.visible=a:r.userData.palm||(e.geometry=a?this.leaf:this.leafFar)}e.bld.visible=this.bldOn}pump(){for(;this.wait.size<4&&this.queue.length;){let e=this.queue.shift();this.squares.has(e)||this.wait.has(e)||(this.wait.add(e),this.workers[this.turn++%this.workers.length].postMessage({key:e}))}this.blanks()}update(e,t,n=!1,r=this.ly){if(this.sea.position.x=e,this.sea.position.z=t,this.far.update(e,t),!n&&Math.hypot(e-this.lx,t-this.lz)<40)return;this.lx=e,this.lz=t,this.ly=r,this.real.update(e,t),Math.hypot(e-this.sx,t-this.sz)>200&&(this.sx=e,this.sz=t,this.share());let i=this.radius,a=[];for(let n=Math.floor((e-i)/500);n<=Math.floor((e+i)/500);n++)for(let r=Math.floor((t-i)/500);r<=Math.floor((t+i)/500);r++){let o=`${n}_${r}`,s=Math.hypot((n+.5)*500-e,(r+.5)*500-t);s<i+250&&this.tiles.has(o)&&!this.missing.has(o)&&a.push([Math.hypot(Math.max(n*500-e,0,e-(n+1)*500),Math.max(r*500-t,0,t-(r+1)*500))+s/1e4,o])}this.queue=a.sort((e,t)=>e[0]-t[0]).map(e=>e[1]).filter(e=>!this.squares.has(e)&&!this.wait.has(e));for(let[n,r]of this.squares)Math.hypot(r.cx-e,r.cz-t)>i+700?(this.shut(r),r.group.traverse(e=>{e instanceof v?e.dispose():e instanceof B&&e.geometry.dispose()}),this.group.remove(r.group),this.squares.delete(n),this.solids.remove(n)):this.lod(r,e,t);this.far.cut(this.squares.keys()),this.ready.then(()=>this.pump())}take(e,t,n,r){let i=this.squares.get(e),a=i?.things?.[t];if(!i||!a||a.gone)return null;a.gone=!0,this.solids.drop(e,a.a,a.b);let o=[],s=Array.from(i.ends.subarray(a.a*6,a.a*6+4)),c=(e,t,n)=>{e.addUpdateRange(t*3,(n-t)*3),e.needsUpdate=!0};for(let e=0;e<a.r.length;e+=3){let[t,n,r]=a.r.subarray(e,e+3),s=i.shape[t];if(!s)continue;let l=s.geometry.attributes,u=l.position.array,d=[];if(t===3){let e=s.geometry.index.array;for(let t=0;t<e.length;t+=3)e[t]>=n&&e[t]<r&&d.push(e[t]-n,e[t+1]-n,e[t+2]-n)}else for(let e=0;e<r-n;e+=4)d.push(e,e+1,e+2,e,e+2,e+3);s.visible&&o.push({mat:s.material,p:u.slice(n*3,r*3),n:l.normal.array.slice(n*3,r*3),c:l.color.array.slice(n*3,r*3),u:l.uv.array.slice(n*2,r*2),i:d});for(let e=n+1;e<r;e++)u.copyWithin(e*3,n*3,n*3+3);c(l.position,n,r)}if(a.kind<2){let e=Math.hypot(n,r)||1,o=Math.min(.7,.15+e*.04);for(let l of[t-1,t+1]){let u=i.things[l];if(!u||u.gone||u.kind!==a.kind)continue;let d=i.ends.subarray(u.a*6,u.a*6+4),[f,p]=l<t?[s[0],s[1]]:[s[2],s[3]];if(!(Math.min(Math.hypot(d[0]-f,d[1]-p),Math.hypot(d[2]-f,d[3]-p))>.05))for(let t=0;t<u.r.length;t+=3){let[a,s,l]=u.r.subarray(t,t+3),d=i.shape[a]?.geometry.attributes.position;if(!d)continue;let m=d.array;for(let t=s;t<l;t++){if(Math.hypot(m[t*3]-f,m[t*3+2]-p)>.2)continue;let i=Math.max(0,m[t*3+1]-u.y);m[t*3]+=n/e*o*i,m[t*3+2]+=r/e*o*i,m[t*3+1]-=o*i*.3}c(d,s,l)}}}return this.version++,{kind:a.kind,x:a.x,y:a.y,z:a.z,ends:s,parts:o}}*prints(e,t,n){for(let r of this.squares.values())Math.abs(r.cx-e)<n+250&&Math.abs(r.cz-t)<n+250&&(yield r.prints)}solids=new ry;paved(e,t,n){let r=Math.sqrt(e.length);return e[Math.max(0,Math.min(r-1,Math.floor(n/500*r)))*r+Math.max(0,Math.min(r-1,Math.floor(t/500*r)))]}surface(e,t,n,r){let i=this.squares.get(`${Math.floor(e/500)}_${Math.floor(t/500)}`);if(!i){let i=r.at(e,t,n);return isNaN(i)?n:i}let a=e-i.cx+250,o=t-i.cz+250,s=this.paved(i.pave,a,o);if(s){let i=r.at(e,t,n);if(!isNaN(i))return i+(s===2?.13:0)}let c=Math.sqrt(i.hs.length),l=Math.min(c-2,Math.floor(a/5)),u=Math.min(c-2,Math.floor(o/5)),d=a/5-l,f=o/5-u,p=0,m=0;for(let[e,t,n]of[[0,0,(1-d)*(1-f)],[1,0,d*(1-f)],[0,1,(1-d)*f],[1,1,d*f]]){let r=i.hs[(u+t)*c+l+e];if(r===-32768||r<=-60){if(n>.3)return null}else p+=r/20*n,m+=n}return m?p/m:null}get busy(){return this.queue.length+this.wait.size+this.real.busy}groundAt(e,t){let n=this.squares.get(`${Math.floor(e/500)}_${Math.floor(t/500)}`);if(!n)return null;let r=Math.sqrt(n.hs.length),i=n.hs[Math.round((t-n.cz+250)/5)*r+Math.round((e-n.cx+250)/5)];return i===-32768?null:i/20}},_4=e=>e.getClientRects().length>0,e3=class{list;scene=new w;ortho=new r(0,1,1,0,-1,1);turn=0;enabled=!0;constructor(e){let t=(t,n,r,i,a,o,s)=>{let c=new gt(n,r,{samples:2});c.texture.colorSpace=ne;let l=new j(1,1),u=l.attributes.uv;for(let e=0;e<u.count;e++)u.setX(e,1-u.getX(e));let d=new B(l,new it({map:c.texture,depthTest:!1,toneMapped:!0}));return this.scene.add(d),{id:t,cam:new H(i,n/r,.5,420),rt:c,quad:d,yaw:a,off:o,up:s,el:e(t)}};this.list=[t(`rear`,420,120,17,0,0,1.45),t(`left`,240,170,30,-.17,-1,1.05),t(`right`,240,170,30,.17,1,1.05)]}aim(e,t){let n=-t.fz,r=t.fx,i=-t.fx*Math.cos(e.yaw)+n*Math.sin(e.yaw),a=-t.fz*Math.cos(e.yaw)+r*Math.sin(e.yaw);e.cam.position.set(t.x+n*e.off-t.fx*.4,t.y+e.up,t.z+r*e.off-t.fz*.4),e.cam.lookAt(e.cam.position.x+i*20,e.cam.position.y-Math.sin(t.pitch)*20-.5,e.cam.position.z+a*20)}shoot(e,t,n,r,i=!1){let a=r.visible;r.visible=!1;for(let r of i?this.list:[this.list[this.turn++%3]])(i||!r.el||_4(r.el))&&(this.aim(r,n),e.setRenderTarget(r.rt),e.render(t,r.cam));e.setRenderTarget(null),r.visible=a}draw(e){let t=e.domElement,n=t.clientWidth,r=t.clientHeight;this.ortho.right=n,this.ortho.top=r,this.ortho.updateProjectionMatrix();let i=!1;for(let e of this.list){let t=e.el&&_4(e.el)?e.el.getBoundingClientRect():null;e.quad.visible=!!t,t&&(i=!0,e.quad.scale.set(t.width,t.height,1),e.quad.position.set(t.left+t.width/2,r-t.top-t.height/2,0))}if(!i)return;let a=e.autoClear;e.autoClear=!1,e.render(this.scene,this.ortho),e.autoClear=a}read(e,t){let n=this.list.find(e=>e.id===t),r=n.rt.width,i=n.rt.height,a=new Uint8Array(r*i*4);return e.readRenderTargetPixels(n.rt,0,0,r,i,a),{w:r,h:i,at:(e,t)=>{let n=((i-1-t)*r+(r-1-e))*4;return[a[n],a[n+1],a[n+2]]}}}},t3=70,n3=220,r3=700,i3=9.81,a3=e=>(Math.random()*2-1)*e,o3=class{floor;landed;knock;wall;group=new i;list=[];lines;sp=Array.from({length:n3},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,t:0,T:1,cold:!1}));next=0;live=0;smoke=[];nextPuff=0;skid;skids=0;last=[null,null];constructor(e,t,n,r=()=>null){this.floor=e,this.landed=t,this.knock=n,this.wall=r;let i=new L;for(let e of[`position`,`color`])i.setAttribute(e,new K(new Float32Array(1320),3).setUsage(ee));this.lines=new pn(i,new _n({vertexColors:!0,blending:2,transparent:!0,depthWrite:!1,fog:!1})),this.lines.frustumCulled=!1,this.lines.visible=!1,this.group.add(this.lines);let a=document.createElement(`canvas`);a.width=a.height=64;let o=a.getContext(`2d`),s=o.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,`rgba(255,255,255,.9)`),s.addColorStop(.45,`rgba(255,255,255,.4)`),s.addColorStop(1,`rgba(255,255,255,0)`),o.fillStyle=s,o.fillRect(0,0,64,64);let c=new er(a);for(let e=0;e<48;e++){let e=new dn(new T({map:c,transparent:!0,depthWrite:!1,opacity:0}));e.visible=!1,this.group.add(e),this.smoke.push({s:e,v:new z,t:0,T:1,r:1,a:1})}let l=new L,u=[];l.setAttribute(`position`,new K(new Float32Array(r3*12),3).setUsage(ee)),l.setAttribute(`color`,new K(new Float32Array(r3*16),4).setUsage(ee));for(let e=0;e<r3;e++)u.push(e*4,e*4+1,e*4+2,e*4+2,e*4+1,e*4+3);l.setIndex(u),this.skid=new B(l,new it({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6})),this.skid.frustumCulled=!1,this.skid.visible=!1,this.skid.renderOrder=1,this.group.add(this.skid)}puff(e,t,n,r,i,a,o,s,c,l){let u=this.smoke[this.nextPuff=(this.nextPuff+1)%this.smoke.length];u.s.position.set(e,t,n),u.v.set(r,i,a),u.t=u.T=l,u.r=o,u.a=c,u.s.material.color.setScalar(s),u.s.material.rotation=Math.random()*6.3,u.s.visible=!0}track(e,t,n,r,i,a,o){if(o<=0){this.last[e]=null;return}let s=this.floor(t,n,r),c=(s===null||Math.abs(s-r)>.6?r:s)+.022,l=[t-i*.09,c,n-a*.09,t+i*.09,c,n+a*.09,o],u=this.last[e];if(!u){this.last[e]=l;return}let d=Math.hypot(l[0]-u[0],l[2]-u[2]);if(d<.22||(this.last[e]=l,d>4))return;let f=this.skids++%r3,p=this.skid.geometry.attributes.position,m=this.skid.geometry.attributes.color;[u,l].forEach((e,t)=>{for(let n of[0,1]){let r=f*4+t*2+n;p.setXYZ(r,e[n*3],e[n*3+1],e[n*3+2]),m.setXYZW(r,.012,.012,.013,e[6])}});for(let e of[p,m])e.addUpdateRange(f*4*e.itemSize,4*e.itemSize),e.needsUpdate=!0;this.skid.visible=!0}get count(){return this.list.length}add(e,t,n,r,i){let a=Math.hypot(r,i),o=_v[e.kind].fly;if(e.kind<2){let[s,c,l,u]=e.ends,d=l-s,f=u-c,p=Math.hypot(d,f)||1,m=Math.max(.25,Math.min(.75,((t-s)*d+(n-c)*f)/(p*p))),h=(e,t)=>((e[t]-s)*d+(e[t+2]-c)*f)/(p*p);for(let t of[0,1]){let n=e.parts.map(e=>{let n=e.p.slice(),r=e.u.slice();for(let e=0;e<n.length/3;e+=4){let i=[0,1,2,3].map(t=>h(n,(e+t)*3));if(Math.max(...i)-Math.min(...i)>.3)for(let[a,o]of[[0,3],[1,2]]){let[s,c]=t?[o,a]:[a,o],l=(m-i[s])/(i[c]-i[s]||1);for(let t=0;t<3;t++)n[(e+c)*3+t]=n[(e+s)*3+t]+(n[(e+c)*3+t]-n[(e+s)*3+t])*l;for(let t=0;t<2;t++)r[(e+c)*2+t]=r[(e+s)*2+t]+(r[(e+c)*2+t]-r[(e+s)*2+t])*l}else if(t)for(let t=1;t<4;t++)n.copyWithin((e+t)*3,e*3,e*3+3)}return{...e,p:n,u:r}}),s=this.piece(n);if(!s)continue;let c=o*(.8+Math.random()*.3);s.v.set(r*c+a3(.8),1+a*.13+Math.random(),i*c+a3(.8)),s.w.set(i*.22+a3(1),(t?-1:1)*(d*i-f*r>0?-1:1)*Math.min(7,a*.35)+a3(.6),-r*.22+a3(1))}}else{let t=this.piece(e.parts);if(t){let e=o*(.8+Math.random()*.25),n=Math.max(.5,t.r),s=a*e*.7/n;t.v.set(r*e+a3(.5),.8+a*.09*o,i*e+a3(.5)),t.w.set(-i/(a||1)*s+a3(.4),a3(1.2),r/(a||1)*s+a3(.4))}}for(e.kind!==3&&this.sparks(t,e.y+.5,n,r,i,Math.min(60,10+a*3));this.list.length>t3;)this.away(0)}piece(e){let t=new at,n=new z;for(let r of e)for(let e=0;e<r.p.length;e+=3)t.expandByPoint(n.fromArray(r.p,e));if(t.isEmpty())return null;let r=t.getCenter(new z),a=t.getSize(new z).multiplyScalar(.5),o=new i;o.position.copy(r);for(let t of e){let e=new L,n=t.p.slice();for(let e=0;e<n.length;e+=3)n[e]-=r.x,n[e+1]-=r.y,n[e+2]-=r.z;e.setAttribute(`position`,new K(n,3)),e.setAttribute(`normal`,new K(t.n,3,!0)),e.setAttribute(`color`,new K(t.c,3,!0)),e.setAttribute(`uv`,new K(t.u,2)),e.setIndex(t.i);let i=new B(e,t.mat);i.receiveShadow=!0,o.add(i)}this.group.add(o);let s=[];for(let e of[-1,1])for(let t of[-1,1])for(let n of[-1,1])s.push(new z(a.x*e,a.y*t,a.z*n));let c={m:o,v:new z,w:new z,c:s,I:Math.max(.05,a.lengthSq()/3),r:a.length(),still:0,age:0};return this.list.push(c),c}away(e){let[t]=this.list.splice(e,1);this.group.remove(t.m);for(let e of t.m.children)e.geometry.dispose()}sparks(e,t,n,r,i,a,o=!1){for(let s=0;s<a;s++){let a=this.sp[this.next=(this.next+1)%n3],s=.25+Math.random()*.5;Object.assign(a,{x:e,y:t+a3(.2),z:n,vx:r*(.3+Math.random()*.6)+a3(3.5),vy:1+Math.random()*4,vz:i*(.3+Math.random()*.6)+a3(3.5),t:s,T:s,cold:o})}this.live=1}q=new P;a=new z;b=new z;update(e,t){e=Math.min(e,.05);let{a:n,b:r,q:i}=this;for(let a=this.list.length-1;a>=0;a--){let o=this.list[a],s=o.m.position;o.age+=e;let c=s.x-t.x,l=s.z-t.z;if(Math.hypot(c,l)>260||o.age>180){this.away(a);continue}if(o.age>.8&&Math.abs(t.v)>2&&Math.abs(s.y-t.y)<1.2){let e=c*t.fx+l*t.fz,n=-c*t.fz+l*t.fx,r=Math.sign(t.v);e*r>0&&e*r<2.6&&Math.abs(n)<1.2&&(o.v.set(t.fx*t.v*.8-t.fz*n,.6+Math.abs(t.v)*.06,t.fz*t.v*.8+t.fx*n),o.w.set(a3(3),a3(4),a3(3)),o.age=0,o.still=0)}if(o.still>.5)continue;let u=Math.max(1,Math.ceil(e*120)),d=e/u,f=0;for(let e=0;e<u;e++){if(o.v.y-=i3*d,s.addScaledVector(o.v,d),o.v.x*o.v.x+o.v.z*o.v.z>.1){let e=this.wall(s.x,s.z,s.y);if(e){s.x-=e.x*e.g,s.z-=e.z*e.g;let t=o.v.x*e.x+o.v.z*e.z;t>0&&(o.v.x-=e.x*t*1.3,o.v.z-=e.z*t*1.3,f=Math.max(f,t),o.w.multiplyScalar(.7))}}let e=o.w.length();e>1e-4&&o.m.quaternion.premultiply(i.setFromAxisAngle(n.copy(o.w).divideScalar(e),e*d)).normalize();let t=0;if(s.y-o.r<(this.floor(s.x,s.z,s.y)??-5)+1)for(let e of o.c){n.copy(e).applyQuaternion(o.m.quaternion);let i=(this.floor(s.x+n.x,s.z+n.z,s.y)??-9)+.02-s.y-n.y;if(i<=0||i>3||(t=Math.max(t,i),r.crossVectors(o.w,n).add(o.v),r.y>=0))continue;f=Math.max(f,-r.y);let a=(n.x*n.x+n.z*n.z)/o.I,c=-r.y*(r.y<-1?1.3:1)/(1+a),l=Math.hypot(r.x,r.z),u=l>.001?Math.min(.55*c,l/(1+n.lengthSq()/o.I))/l:0;r.set(-r.x*u,c,-r.z*u),o.v.add(r),o.w.addScaledVector(n.cross(r),1/o.I)}s.y+=t,t&&(o.v.multiplyScalar(1-d*1.5),o.w.multiplyScalar(1-d*.8)),o.w.length()>22&&o.w.setLength(22)}if(f>2.2&&this.knock(f),o.v.length()<.45&&o.w.length()<.5){o.still+=e;let t=Math.max(...o.c.map(e=>n.copy(e).applyQuaternion(o.m.quaternion).y));if(o.still>.15&&o.age<15&&t>Math.min(o.c[7].x,o.c[7].y,o.c[7].z)+.45&&t>o.r*.5)o.w.set(a3(1.5),0,a3(1.5)),o.still=0;else if(o.still>.5){for(let e of o.m.children)e.castShadow=!0;this.landed()}}else o.still=0}for(let t of this.smoke){if(t.t<=0)continue;t.t-=e;let n=Math.max(0,t.t/t.T);n?(t.v.multiplyScalar(1-e*1.4),t.s.position.addScaledVector(t.v,e),t.s.scale.setScalar(t.r*(2.6-1.6*n)),t.s.material.opacity=t.a*n*Math.min(1,(1-n)*8)):t.s.visible=!1}if(this.live>0||this.lines.visible){let t=this.lines.geometry,n=t.attributes.position.array,r=t.attributes.color.array,i=!1;this.sp.forEach((t,a)=>{let o=a*6;if(t.t<=0){n.fill(0,o,o+6),r.fill(0,o,o+6);return}i=!0,t.t-=e,t.vy-=i3*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;let s=Math.max(0,t.t/t.T),c=.022;if(n.set([t.x,t.y,t.z,t.x-t.vx*c,t.y-t.vy*c,t.z-t.vz*c],o),t.cold){let e=.35+.5*Math.abs(Math.sin(t.t*60+a));r.set([e,e*1.08,e*1.1,e*.5,e*.55,e*.55],o)}else r.set([2.6*s,1.7*s*s+.2*s,.7*s*s*s,.9*s,.35*s,0],o)}),this.lines.visible=i,this.live=+!!i,t.attributes.position.needsUpdate=t.attributes.color.needsUpdate=!0}}},s3=32e5,c3=class{map;gl;scene=new w;cam=new H(62,1,.3,14e3);car;city;mirrors;body;view=`chase`;bird={x:0,z:0,y:0,r:120,h:0,sx:0,sy:0};input=()=>({gas:0,brake:0,steer:0});onFrame=[];drive=!0;asleep=!1;fps=60;paused=!1;frames=[];sun=new c(0xffeedc,4.75);lit={x:1e9,z:1e9,v:-1,t:0};shade(){let e=this.view===`bird`?this.bird:this.car,t=this.city.version;Math.hypot(e.x-this.lit.x,e.z-this.lit.z)<30&&(t===this.lit.v||this.clock-this.lit.t<.7)||(this.lit={x:e.x,z:e.z,v:t,t:this.clock},this.sun.target.position.set(e.x,e.y,e.z),this.sun.position.set(e.x-230,e.y+350,e.z+230),this.gl.shadowMap.needsUpdate=!0)}last=0;ratio;slow=0;shifted=!1;chase=new z;model;sound=new t4;rolled=0;eye={h:0,d:6.4,p:0,f:0,a:0,v:0,y:NaN,x:1e9,z:0};lands;traffic;people;level;lift=0;clock=0;constructor(e,t,n){this.map=t,this.gl=new lp({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.ratio=Math.min(devicePixelRatio,1.75),this.scene.background=pm(`#cfdde8`),this.scene.fog=new C(0xcfdde8,60,3600),this.gl.toneMapping=5,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.autoUpdate=!1,this.scene.add(new x(0xd2dae4,9866624,2.15));let r=this.sun;r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.25,r.shadow.bias=-4e-4;let i=r.shadow.camera;i.left=i.bottom=-190,i.right=i.top=190,i.near=1,i.far=900,this.scene.add(r,r.target),this.gl.domElement.addEventListener(`webglcontextrestored`,()=>location.reload()),this.city=new g4(n,t.tiles,Math.min(8,this.gl.capabilities.getMaxAnisotropy()),this.gl.extensions.has(`WEBGL_compressed_texture_s3tc`)&&this.gl.extensions.has(`WEBGL_compressed_texture_s3tc_srgb`),e=>this.gl.initTexture(e)),this.scene.add(this.city.group,up(t)),this.car=new i2(t),this.level=new ch(t),this.car.world={ground:(e,t,n)=>this.city.surface(e,t,n,this.level),hit:(e,t,n,r)=>this.city.solids.hit(e,t,n,r),smash:(e,t,n,r)=>this.smash(e,t,n,r)},this.scene.add(this.wreck.group),this.traffic=new gv(t,this.level,e=>this.city.red(t,e),this.scene.background),this.traffic.wall=(e,t,n)=>!!this.city.solids.block(e,t,n+.5,.15),this.traffic.onCrash=(e,t,n,r,i)=>{let{car:a}=this;this.ring(Math.min(1,r/13),.8),this.jolt=Math.max(this.jolt,Math.min(1,r/12)),r>3&&this.wreck.sparks(e,t,n,a.v*a.fx*.3,a.v*a.fz*.3,Math.min(40,r*3)),r>5&&this.wreck.sparks(e,t+.2,n,a.v*a.fx*.5,a.v*a.fz*.5,Math.min(60,r*4),!0),i&&r>1.2&&this.clock>this.honk&&(this.honk=this.clock+.7)},this.scene.add(this.traffic.group),fetch(n+`s/trams.json`).then(e=>e.ok?e.json():[]).then(e=>this.traffic.rails(e)).catch(()=>{}),fetch(n+`s/routes.bin`).then(e=>e.ok?new Response(e.body.pipeThrough(new DecompressionStream(`gzip`))).json():null).then(e=>e&&this.traffic.lines(e)).catch(()=>{}),fetch(n+`s/taxis.json`).then(e=>e.ok?e.json():[]).then(e=>{this.traffic.cabs=new Float32Array(e)}).catch(()=>{}),fetch(n+`b/pillars.json`).then(e=>e.ok?e.json():[]).then(e=>this.traffic.pillars(e)).catch(()=>{}),this.people=new t_(this.level,t),this.scene.add(this.people.group),this.city.onBays=(e,t)=>{this.traffic.bays(e,this.car),this.people.paths(t)},this.mirrors=new e3(e=>document.querySelector(`[data-mirror=${e}]`)),this.model=e4(this.scene.background),this.model.reflect(this.mirrors.list[1].rt.texture,this.mirrors.list[2].rt.texture),this.body=this.model.group,this.scene.add(this.body),this.cam.layers.enable(1),addEventListener(`resize`,()=>this.size()),this.size(),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&fetch(`/landsd/status`).then(e=>e.ok?e.json():null).then(async e=>{if(!e?.key)return;let{LandsTiles:t}=await _r(async()=>{let{LandsTiles:e}=await import(`./landsd-C3zShOhW.js`);return{LandsTiles:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url);this.lands=new t(this.cam,this.gl),this.scene.add(this.lands.group)}).catch(()=>{})}wreck=new o3((e,t,n)=>this.city.surface(e,t,n,this.level),()=>{this.city.version++},e=>this.ring(Math.min(.35,e/25),.2),(e,t,n)=>this.city.solids.block(e,t,n));rang=null;jolt=0;calm=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;honk=-1;mended=0;fume=0;batter(e){let{car:t,wreck:n}=this;t.mended!==this.mended&&(this.mended=t.mended,this.model.dents.clear(),n.track(0,0,0,0,0,0,0),n.track(1,0,0,0,0,0,0));let r=-t.fz,i=t.fx,a=(e,n)=>[t.x+r*e+t.fx*n,t.z+i*e+t.fz*n];for(let e of t.marks){this.model.dents.add(e,.6-_2);let[r,i]=a(e.x,e.f);if(e.hard>4)for(let e=0;e<4;e++)n.puff(r,t.y+.5+Math.random()*.4,i,(Math.random()-.5)*2,.5+Math.random(),(Math.random()-.5)*2,.5,.62,.3,.8+Math.random()*.6);e.hard>6&&n.sparks(r,t.y+.8,i,t.v*t.fx*.4,t.v*t.fz*.4,e.hard*2.5,!0)}t.marks.length=0;let o=t.wear-.65;if(o>0&&(this.fume-=e)<0&&this.view!==`driver`){this.fume=Math.max(.06,.2-o*.16);let[e,r]=a((Math.random()-.5)*.7,1.35);n.puff(e,t.y+.98,r,t.fx*t.v*.55,1+Math.random()*.5,t.fz*t.v*.55,.6+Math.min(.5,o*.6),o<.3?.8:Math.max(.08,.42-o*.4),.6+Math.min(.3,o*.4),1.6+Math.random())}let s=Math.abs(t.v),c=s<2?0:Math.max(t.slip>1.02?Math.min(.6,.2+(t.slip-1)*.5):0,t.brake>.92&&s>5&&!t.reversing?.3:0);for(let o of[0,1]){let[s,l]=a(o?.76:-.76,-1.3);n.track(o,s,l,t.y,r,i,c),c>.45&&Math.random()<e*14&&n.puff(s,t.y+.15,l,t.fx*t.v*.2,.5,t.fz*t.v*.2,.4,.8,.2,.8)}}ring(e,t){(!this.rang||e>this.rang[0])&&(this.rang=[e,t])}smash(e,t,n,r){let i=e.thing,a=this.city.take(i.set,i.id,t,n),{car:o}=this;if(!a)return;this.wreck.add(a,o.x+e.x*.8+o.fx*Math.sign(o.v||1)*1.2,o.z+e.z*.8+o.fz*Math.sign(o.v||1)*1.2,t,n);let s=[.25,.6,.4,.9,.1,1,.75,.3,.35][i.kind],c=Math.min(1,.12+r/16);this.ring(c,s),this.jolt=Math.min(1,this.jolt+c*(.35+s*.6))}pic=`auto`;quality(e){this.pic=e,this.ratio=e===`low`?.8:Math.min(devicePixelRatio,e===`high`?2:1.75),this.slow=0,this.size()}still(){this.view!==`bird`&&this.city.has(this.car.x,this.car.z)&&(this.traffic.update(0,this.car),this.people.update(0,this.car.x,this.car.z,this.cam,this.car)),this.gl.render(this.scene,this.cam)}size(){let e=this.gl.domElement,t=e.clientWidth||innerWidth,n=e.clientHeight||innerHeight;this.gl.setPixelRatio(Math.min(this.ratio,Math.max(1,Math.sqrt(s3*(this.pic===`high`?2:1)/(t*n))))),this.gl.setSize(t,n,!1),this.cam.aspect=t/n,this.cam.fov=t<n?74:62,this.cam.updateProjectionMatrix()}start(){let e=t=>{requestAnimationFrame(e);let n=Math.min(.1,(t-this.last)/1e3||.016);this.last=t,document.hidden||this.asleep||this.step(n)};requestAnimationFrame(e)}step(e){this.drive&&!this.paused&&this.traffic.drive(this.car,e,this.input());let t=this.city.has(this.car.x,this.car.z);this.traffic.group.visible=this.people.group.visible=t&&this.view!==`bird`,!this.paused&&this.view!==`bird`&&t&&(this.traffic.update(e,this.car),this.people.update(e,this.car.x,this.car.z,this.cam,this.car));for(let t of this.onFrame)t(e);let{car:n,cam:r}=this;this.place(e),this.city.tick(this.clock+=e),this.city.dim(n.map.edges[n.edge]?.st===2&&this.view!==`bird`,n.x,n.y,n.z,e),this.city.group.userData.bird=this.view===`bird`,this.city.showBuildings=!this.lands&&this.view!==`bird`,this.city.update(this.view===`bird`?this.bird.x:n.x,this.view===`bird`?this.bird.z:n.z,!1,n.y),this.lands?.update(n.x,n.z),this.shade(),this.mirrors.enabled&&this.view!==`bird`&&this.mirrors.shoot(this.gl,this.scene,n,this.body),this.gl.render(this.scene,r),this.mirrors.enabled&&this.view!==`bird`&&this.mirrors.draw(this.gl),this.fps+=(1/Math.max(e,.001)-this.fps)*.05,this.frames.push(e),this.frames.length>600&&this.frames.shift(),this.slow=e>.026?this.slow+1:Math.max(0,this.slow-.5),this.slow>60&&this.ratio>.8&&this.pic===`auto`&&(this.ratio=Math.max(.8,this.ratio*.8),this.slow=0,this.size())}place(e){let{car:t,cam:n}=this,r=t.map.edges[t.edge]?.st===0?(this.city.surface(t.x,t.z,t.y,this.level)??NaN)-t.y:0;this.lift+=((isNaN(r)?0:r)-this.lift)*Math.min(1,e*12);let i=t.y+this.lift;this.body.position.set(t.x,i,t.z),this.body.rotation.set(t.pitch,-t.h,0,`YXZ`),this.body.visible=this.view!==`bird`;let a=this.view===`driver`,o=this.paused?0:e,s=this.drive?t.rpm:1300+Math.abs(t.v)%9*220;this.rolled+=t.v*o,this.model.pose({map:a?document.querySelector(`#mini canvas`):null,mirrors:this.mirrors.enabled,steer:t.steer,rolled:this.rolled,roll:t.roll,dive:t.dive,heave:t.heave,brake:t.brake>.04,reverse:t.reversing,inside:a,kmh:Math.abs(t.v)*3.6,rpm:s,gear:t.reversing?`R`:`D`+t.gear}),o&&this.view!==`bird`&&this.sound.hear({rpm:s,load:t.gas,speed:t.v,slip:t.slip,inside:a,thud:t.thud,clang:this.rang,horn:this.honk>0&&this.clock>this.honk?.8:0}),this.rang=null,this.honk>0&&this.clock>this.honk&&(this.honk=-1),o&&this.batter(o),t.thud>2.5&&(this.jolt=Math.max(this.jolt,Math.min(1,t.thud/14))),t.thud=0,o&&this.wreck.update(o,t);let c=this.gl.domElement;if(this.view===`bird`){let e=this.bird;n.up.set(0,1,0),n.position.set(e.x-Math.sin(e.h)*e.r*.6,e.y+e.r*1.5,e.z+Math.cos(e.h)*e.r*.6),n.lookAt(e.x,e.y,e.z),this.shifted||(this.shifted=!0,n.setViewOffset(c.clientWidth,c.clientHeight,e.sx,e.sy,c.clientWidth,c.clientHeight));return}this.shifted&&(this.shifted=!1,n.clearViewOffset());let l=this.eye,u=n.aspect<1?74:62,d=t=>1-Math.exp(-e*t),f=Math.abs(t.v),p=e=>{let t=a?.2:.3;(Math.abs(n.fov-e)>.02||n.near!==t)&&(n.fov=e,n.near=t,n.updateProjectionMatrix())};if(a)this.body.updateMatrixWorld(),n.position.set(.36,1.21-_2,.07),this.model.shell.localToWorld(n.position),this.chase.set(.36,1.1,-3),this.body.localToWorld(this.chase),n.lookAt(this.chase),p(u),l.x=1e9;else{let e=e=>Math.atan2(Math.sin(e),Math.cos(e)),r=t.h+Math.atan2(t.u,Math.max(6,t.v))*.5;Math.hypot(t.x-l.x,t.z-l.z)>12&&Object.assign(l,{h:r,d:6.6,p:t.pitch,f:0,a:0,v:t.v,y:NaN}),l.x=t.x,l.z=t.z,o&&(l.a+=(Math.max(-8,Math.min(4,(t.v-l.v)/o))-l.a)*d(3),l.v=t.v),l.h=e(l.h+e(r-l.h)*d(3+f*.06)),l.p+=(t.pitch-l.p)*d(3.5),l.d+=(6.6+Math.min(1.5,f*.045)+l.a*.13-l.d)*d(4);let a=Math.max(0,Math.min(1,(f-7)/28));l.f+=(a*a*(3-2*a)*9-l.f)*d(2);let s=t.x-Math.sin(l.h)*l.d,c=t.z+Math.cos(l.h)*l.d,m=t.map.near(s,c,12,i-Math.sin(l.p)*l.d,3)[0],h=i-Math.sin(l.p)*l.d+2.75,g=Math.max(h,(m?m.y:-1e9)+1.7);l.y=isNaN(l.y)?g-i:l.y+(g-i-l.y)*d(8),n.position.set(s,i+l.y,c),n.lookAt(t.x+Math.sin(l.h)*5,i+1.15+Math.sin(l.p)*5,t.z-Math.cos(l.h)*5),p(u+l.f)}if(this.jolt>.01&&!this.calm){let e=this.jolt*this.jolt*(a?.5:1),t=this.clock;n.position.x+=Math.sin(t*71)*.12*e,n.position.y+=Math.sin(t*83+1)*.14*e,n.position.z+=Math.sin(t*67+2)*.12*e,n.rotateZ(Math.sin(t*59)*.022*e)}this.jolt*=Math.exp(-o*5),this.city.clear.value=this.view===`chase`?6:0,this.traffic.hideNear(this.view===`chase`?n.position:null,t)}};export{c3 as Engine};