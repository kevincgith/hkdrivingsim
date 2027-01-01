const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./landsd-DcHrmKb3.js","./three.core-6Xa4vefE.js","./BufferGeometryUtils-C_QotetU.js","./geo-C4KR7g7_.js","./areas-COC1qImz.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,A as n,An as r,C as i,Cn as a,Cr as o,Ct as s,D as c,Dn as l,Dr as u,Dt as d,E as f,Er as p,Et as m,F as h,Fn as g,G as _,H as v,Ht as y,I as b,In as x,It as S,Jn as C,K as w,Kn as T,Kt as E,L as D,Ln as O,Lt as k,M as A,Mt as j,N as ee,Nt as te,O as M,On as ne,Or as re,Ot as ie,Pt as N,R as ae,Rn as P,S as oe,Sn as se,Sr as F,St as ce,T as le,Tn as ue,Tr as de,Tt as fe,U as pe,Un as me,V as he,Wn as ge,Xn as _e,Yn as et,Zn as tt,_ as nt,_r as rt,_t as I,ar as it,at,b as ot,br as st,bt as L,c as R,cr as ct,ct as lt,d as ut,dr as z,er as dt,et as ft,f as pt,fr as B,g as V,gr as mt,gt as ht,h as gt,hr as _t,ht as H,i as U,it as W,j as en,jt as tn,k as nn,kn as rn,kr as an,l as on,lr as sn,lt as cn,m as G,nr as ln,nt as un,o as dn,ot as fn,p as K,pr as pn,qt as mn,r as hn,rr as gn,s as _n,sr as er,st as q,tr,ur as nr,v as rr,vr as ir,vt as ar,wn as or,wr as J,wt as sr,x as cr,xr as Y,xt as lr,y as ur,yr as dr,yt as fr,z as pr,zn as mr,zt as hr}from"./three.core-6Xa4vefE.js";import{n as gr,r as _r}from"./BufferGeometryUtils-C_QotetU.js";import{i as ei,n as ti,t as ni}from"./preload-helper-CtjCpEB4.js";function ri(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ii(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ai=class extends mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ur(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _n(5,5,5),i=new P({name:`CubemapFromEquirect`,uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new I(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=at),new nt(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},oi=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nt(1,10,null),this._boxMesh=new I(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ui(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=li(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ui(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=li(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function si(e,t,n){return new ai(e,{minFilter:fn,generateMipmaps:t,type:v,colorSpace:lt,depthBuffer:n})}function ci(e,t,n){return new P({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function li(e){return ci(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ui(e){return ci(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var di=256,fi=256,pi=512,mi=class{constructor(e){this._cubeMapGenerator=new oi(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(F(6/i),16),di),o=Math.min(2*a,fi),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=si(a,!1,!1),n.texture.minFilter=at);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hi());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(F(n),fi),pi);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=si(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hi(){return ci(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Z={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},gi={basic:{uniforms:p([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:p([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:p([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:p([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:p([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new G(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:p([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:p([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:p([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:p([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:p([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:p([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:p([Z.common,Z.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:p([Z.lights,Z.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};gi.physical={uniforms:p([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var _i={r:0,b:0,g:0},ea=new ht,ta=new H;ta.set(-1,0,0,0,1,0,0,0,1);function na(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new mi(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(_i,J(e)),n.buffers.color.setClear(_i.r,_i.g,_i.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new I(new _n(1,1,1),new P({name:`BackgroundCubeMaterial`,uniforms:ir(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ea.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ta),l.material.toneMapped=gt.getTransfer(i.colorSpace)!==x,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new I(new N(2,2),new P({name:`BackgroundMaterial`,uniforms:ir(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gt.getTransfer(i.colorSpace)!==x,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ra(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function ia(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function aa(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(re(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&re(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&re(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function oa(e){let t=this,n=null,r=0,i=!1,a=!1,o=new te,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sa=256,ca=3,la=20,ua=256,da=16,fa=3,pa=new B,ma=new G,ha=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oi(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=pa}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ma));let h=new nt(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sa,F(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?sa:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=si(e,!1,!1),n=Math.log2(e)-ca;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=si(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ga(),this._integrationMaterial=_a());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/da);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-fa)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ua*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=eo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ga(){return ci(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ua}u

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
	`)}function _a(){return ci(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:da}},`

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
	`)}function eo(){return ci(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${la}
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
	`)}function to(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ai(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ha(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ha(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function no(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&an(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ro(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?tr:dt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function io(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ao(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Y(`WebGLInfo: Unknown draw mode:`,r)}}}}function oo(e,t,n){let r=new WeakMap,i=new pn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new oe(h,p,m,u);g.type=b,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new z(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function so(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var co={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lo(e,t,n,r,i,a){let o=new mt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,u=null,d=new on;d.setAttribute(`position`,new h([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new h([0,2,0,0,2,0],2));let p=new ue({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new I(d,p),g=new tn(-1,1,1,-1,0,1),_=null,y=null,b=!1,x,S=null,C=[],w=!1,T=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=o.width,n=o.height;C.length>0&&s===null&&(s=new mt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),l=new mt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new c(t,n),a===!0&&(u.format=f,u.type=it)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(b||e.toneMapping===0&&C.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(o),x=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e){e.toneMapping=x,b=!0;let t=performance.now(),n=(t-T)/1e3;T=t;let r=o,i=s;for(let t=0;t<C.length;t++){let a=C[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?l:s))}if(_!==e.outputColorSpace||y!==e.toneMapping){_=e.outputColorSpace,y=e.toneMapping,p.defines={},gt.getTransfer(_)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=co[y];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(S),e.render(m,g),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),p.dispose()}}var uo=new _e,fo=new c(1,1),po=new rr(1),mo=new oe,ho=new cr,go=new ur,_o=[],es=[],ts=new Float32Array(16),ns=new Float32Array(9),rs=new Float32Array(4);function is(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_o[i];if(a===void 0&&(a=new Float32Array(i),_o[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function as(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function os(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ss(e,t){let n=es[t];n===void 0&&(n=new Int32Array(t),es[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function cs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(as(n,t))return;e.uniform2fv(this.addr,t),os(n,t)}}function us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(as(n,t))return;e.uniform3fv(this.addr,t),os(n,t)}}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(as(n,t))return;e.uniform4fv(this.addr,t),os(n,t)}}function fs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(as(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),os(n,t)}else{if(as(n,r))return;rs.set(r),e.uniformMatrix2fv(this.addr,!1,rs),os(n,r)}}function ps(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(as(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),os(n,t)}else{if(as(n,r))return;ns.set(r),e.uniformMatrix3fv(this.addr,!1,ns),os(n,r)}}function ms(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(as(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),os(n,t)}else{if(as(n,r))return;ts.set(r),e.uniformMatrix4fv(this.addr,!1,ts),os(n,r)}}function hs(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(as(n,t))return;e.uniform2iv(this.addr,t),os(n,t)}}function _s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(as(n,t))return;e.uniform3iv(this.addr,t),os(n,t)}}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(as(n,t))return;e.uniform4iv(this.addr,t),os(n,t)}}function tc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(as(n,t))return;e.uniform2uiv(this.addr,t),os(n,t)}}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(as(n,t))return;e.uniform3uiv(this.addr,t),os(n,t)}}function ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(as(n,t))return;e.uniform4uiv(this.addr,t),os(n,t)}}function ac(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function oc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ac(fo):uo,n.setTexture2D(t||a,i)}function sc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ho,i)}function cc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ac(po):go,n.setTextureCube(t||a,i)}function lc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mo,i)}function uc(e){switch(e){case 5126:return cs;case 35664:return ls;case 35665:return us;case 35666:return ds;case 35674:return fs;case 35675:return ps;case 35676:return ms;case 5124:case 35670:return hs;case 35667:case 35671:return gs;case 35668:case 35672:return _s;case 35669:case 35673:return ec;case 5125:return tc;case 36294:return nc;case 36295:return rc;case 36296:return ic;case 35678:case 36198:case 36298:case 36306:case 35682:return oc;case 35679:case 36299:case 36307:return sc;case 35680:case 36300:case 36308:case 36293:return cc;case 36289:case 36303:case 36311:case 36292:return lc}}function dc(e,t){e.uniform1fv(this.addr,t)}function fc(e,t){let n=is(t,this.size,2);e.uniform2fv(this.addr,n)}function pc(e,t){let n=is(t,this.size,3);e.uniform3fv(this.addr,n)}function mc(e,t){let n=is(t,this.size,4);e.uniform4fv(this.addr,n)}function hc(e,t){let n=is(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gc(e,t){let n=is(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _c(e,t){let n=is(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function el(e,t){e.uniform1iv(this.addr,t)}function tl(e,t){e.uniform2iv(this.addr,t)}function nl(e,t){e.uniform3iv(this.addr,t)}function rl(e,t){e.uniform4iv(this.addr,t)}function il(e,t){e.uniform1uiv(this.addr,t)}function al(e,t){e.uniform2uiv(this.addr,t)}function ol(e,t){e.uniform3uiv(this.addr,t)}function sl(e,t){e.uniform4uiv(this.addr,t)}function cl(e,t,n){let r=this.cache,i=t.length,a=ss(n,i),o;as(r,a)||(e.uniform1iv(this.addr,a),os(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ac(fo):uo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ll(e,t,n){let r=this.cache,i=t.length,a=ss(n,i);as(r,a)||(e.uniform1iv(this.addr,a),os(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ho,a[e])}function ul(e,t,n){let r=this.cache,i=t.length,a=ss(n,i),o;as(r,a)||(e.uniform1iv(this.addr,a),os(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ac(po):go;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function dl(e,t,n){let r=this.cache,i=t.length,a=ss(n,i);as(r,a)||(e.uniform1iv(this.addr,a),os(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mo,a[e])}function fl(e){switch(e){case 5126:return dc;case 35664:return fc;case 35665:return pc;case 35666:return mc;case 35674:return hc;case 35675:return gc;case 35676:return _c;case 5124:case 35670:return el;case 35667:case 35671:return tl;case 35668:case 35672:return nl;case 35669:case 35673:return rl;case 5125:return il;case 36294:return al;case 36295:return ol;case 36296:return sl;case 35678:case 36198:case 36298:case 36306:case 35682:return cl;case 35679:case 36299:case 36307:return ll;case 35680:case 36300:case 36308:case 36293:return ul;case 36289:case 36303:case 36311:case 36292:return dl}}var pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uc(t.type)}},ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fl(t.type)}},hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},gl=/(\w+)(\])?(\[|\.)?/g;function _l(e,t){e.seq.push(t),e.map[t.id]=t}function eu(e,t,n){let r=e.name,i=r.length;for(gl.lastIndex=0;;){let a=gl.exec(r),o=gl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_l(n,l===void 0?new pl(s,e,t):new ml(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new hl(s),_l(n,e)),n=e}}}var tu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);eu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function nu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ru=37297,iu=0;function au(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ou=new H;function su(e){gt._getMatrix(ou,gt.workingColorSpace,e);let t=`mat3( ${ou.elements.map(e=>e.toFixed(4))} )`;switch(gt.getTransfer(e)){case cn:return[t,`LinearTransferOETF`];case x:return[t,`sRGBTransferOETF`];default:return re(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function cu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+au(e.getShaderSource(t),r)}return i}var lu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},uu=new B;function du(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function fu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function pu(e){return e!==``}function mu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gu=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(e){return e.replace(gu,ed)}function ed(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _u(n)}var td=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(e){return e.replace(td,rd)}function rd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function id(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ad={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},od={302:`ENVMAP_MODE_REFRACTION`},sd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function cd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ad[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:od[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:sd[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(pu).join(`
`),p=du(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(pu).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(pu).join(`
`)).length>0&&(g+=`
`)):(h=[id(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(pu).join(`
`),g=[id(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=lu[t];return n===void 0?(re(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=su(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(gt.getLuminanceCoefficients(uu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${uu.x.toFixed(4)}, ${uu.y.toFixed(4)}, ${uu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(pu).join(`
`)),o=_u(o),o=mu(o,n),o=hu(o,n),s=_u(s),s=mu(s,n),s=hu(s,n),o=nd(o),s=nd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=nu(i,i.VERTEX_SHADER,v),x=nu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=cu(i,b,`vertex`),n=cu(i,x,`fragment`);Y(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):re(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new tu(i,m),w=fu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ru)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ld=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dd(e),t.set(e,n)),n}},dd=class{constructor(e){this.id=ld++,this.code=e,this.usedTimes=0}};function fd(e,t,n,r,i,a){let o=new ft,s=new ud,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&re(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=gi[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,ie=!!i.matcap,N=!!x,ae=N&&x.isPMREMTexture===!0,P=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,et=i.sheen>0,tt=i.transmission>0,nt=fe&&!!i.anisotropyMap,rt=pe&&!!i.clearcoatMap,I=pe&&!!i.clearcoatNormalMap,it=pe&&!!i.clearcoatRoughnessMap,at=me&&!!i.diffuseRoughnessMap,ot=_e&&!!i.iridescenceMap,st=_e&&!!i.iridescenceThicknessMap,L=et&&!!i.sheenColorMap,R=et&&!!i.sheenRoughnessMap,ct=!!i.specularMap,lt=!!i.specularColorMap,ut=!!i.specularIntensityMap,z=tt&&!!i.transmissionMap,dt=tt&&!!i.thicknessMap,ft=!!i.gradientMap,pt=!!i.alphaMap,B=i.alphaTest>0,V=!!i.alphaHash,mt=!!i.extensions,ht=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ht=e.toneMapping);let _t=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,H={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:ie,envMap:N,envMapMode:N&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?_t.length-1:null,envMapSize:ae?_t[0].width:null,aoMap:P,lightMap:oe,bumpMap:se,normalMap:F,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:nt,clearcoat:pe,clearcoatMap:rt,clearcoatNormalMap:I,clearcoatRoughnessMap:it,diffuseRoughness:me,diffuseRoughnessMap:at,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:ot,iridescenceThicknessMap:st,sheen:et,sheenColorMap:L,sheenRoughnessMap:R,specularMap:ct,specularColorMap:lt,specularIntensityMap:ut,transmission:tt,transmissionMap:z,thicknessMap:dt,gradientMap:ft,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:pt,alphaTest:B,alphaHash:V,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:P&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:nt&&p(i.anisotropyMap.channel),clearcoatMapUv:rt&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:I&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:st&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:L&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:ct&&p(i.specularMap.channel),specularColorMapUv:lt&&p(i.specularColorMap.channel),specularIntensityMapUv:ut&&p(i.specularIntensityMap.channel),transmissionMapUv:z&&p(i.transmissionMap.channel),thicknessMapUv:dt&&p(i.thicknessMap.channel),alphaMapUv:pt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||pt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&gt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&gt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=gi[t];n=ln.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new cd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function pd(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function md(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gd(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||md),r.length>1&&r.sort(t||hd),i.length>1&&i.sort(t||hd)}}}function _d(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new gd,e.set(t,[i])):n>=r.length?(i=new gd,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ef(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new G};break;case`SpotLight`:n={position:new B,direction:new B,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function tf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var nf=0;function rf(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function af(e){let t=new ef,n=tf(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new ht,o=new ht;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(rf);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=nf++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function of(e){let t=new af(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function sf(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new of(e),t.set(n,[a])):r>=i.length?(a=new of(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var cf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lf=`uniform sampler2D shadow_pass;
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
}`,uf=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],df=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ff=new ht,pf=new B,mf=new B;function hf(e,t,n){let r=new ae,i=new z,o=new z,s=new pn,l=new fr,u=new L,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},h=new P({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:cf,fragmentShader:lf}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new on;_.setAttribute(`position`,new R(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new I(_,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(re(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.state;h.setBlending(0),h.buffers.depth.getReversed()===!0?h.buffers.color.setClear(0,0,0,0):h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let g=S!==this.type;g&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){re(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let _=p.getFrameExtents();i.multiply(_),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/_.x),i.x=o.x*_.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/_.y),i.y=o.y*_.y,p.mapSize.y=o.y));let y=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=y,p.map===null||g===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){re(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new mt(i.x,i.y,{format:a,type:v,minFilter:at,magFilter:at,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new c(i.x,i.y,b),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=le,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=m,p.map.depthTexture.magFilter=m}else d.isPointLight?(p.map=new ai(i.x),p.map.depthTexture=new rr(i.x,er)):(p.map=new mt(i.x,i.y),p.map.depthTexture=new c(i.x,i.y,er)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=le,this.type===1?(p.map.depthTexture.compareFunction=y?518:515,p.map.depthTexture.minFilter=at,p.map.depthTexture.magFilter=at):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=m,p.map.depthTexture.magFilter=m);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),pf.setFromMatrixPosition(d.matrixWorld),e.position.copy(pf),mf.copy(e.position),mf.add(uf[t]),e.up.copy(df[t]),e.lookAt(mf),e.updateMatrixWorld(),n.makeTranslation(-pf.x,-pf.y,-pf.z),ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ff,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),h.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let o=t.update(y);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new mt(i.x,i.y,{format:a,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,o,h,y,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,o,g,y,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function gf(e,t){let n=new function(){let t=!1,n=new pn,r=null,i=new pn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},i=new function(){let n=!1,i=!1,a=null,o=null,s=null;return{setReversed:function(e){if(i!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),i=e;let r=s;s=null,this.setClear(r)}},getReversed:function(){return i},setTest:function(t){t?se(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){a!==t&&!n&&(e.depthMask(t),a=t)},setFunc:function(t){if(i&&(t=r[t]),o!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}o=t}},setLocked:function(e){n=e},setClear:function(t){s!==t&&(s=t,i&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,a=null,o=null,s=null,i=!1}}},a=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},o={},s=new WeakMap,c={},l={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new G(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),j=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),j=ee>=1);let M=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),N=new pn().fromArray(re),ae=new pn().fromArray(ie);function P(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),i.setClear(1),a.setClear(0),se(e.DEPTH_TEST),i.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){c[t]!==!0&&(e.enable(t),c[t]=!0)}function F(t){c[t]!==!1&&(e.disable(t),c[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(F(e.BLEND),m=!1);else if(m===!1&&(se(e.BLEND),m=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Y(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Y(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Y(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Y(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(ce[n],ce[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function de(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function fe(t){t===0?F(e.CULL_FACE):(se(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function pe(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(O!==n||k!==r)&&(O=n,k=r,i.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:i,stencil:a},enable:se,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===n&&u[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),u[e.DRAW_FRAMEBUFFER]=n,u[e.READ_FRAMEBUFFER]=n,!0):u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),u[t]||null},drawBuffers:function(t,n){let r=f,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:ue,setMaterial:function(t,r){t.side===2?F(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;r&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),i.setFunc(t.depthFunc),i.setTest(t.depthTest),i.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;a.setTest(s),s&&(a.setMask(t.stencilWriteMask),a.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),a.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==D&&(j&&e.lineWidth(t),D=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+A-1:M);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},pixelStorei:function(t,n){l[t]!==n&&(e.pixelStorei(t,n),l[t]=n)},getParameter:function(t){return l[t]===void 0?e.getParameter(t):l[t]},updateUBOMapping:function(t,n){let r=s.get(n);r===void 0&&(r=new WeakMap,s.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=s.get(n).get(t);o[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),o[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),i.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},l={},M=null,ne={},u={},o={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new G(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,N.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),i.reset(),a.reset()}}}function _f(e,t,n,r,i,a,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new z,p=new WeakMap,h=new Set,g,_=new WeakMap,v=new Set,y=new FinalizationRegistry(e=>v.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return b?new OffscreenCanvas(e,t):st(`canvas`)}function S(e,t,n){let r=1,i=R(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=x(n,a));let o=t?x(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),re(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&re(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];re(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||re(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?cn:gt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,re(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,v.add(t),y.register(e,t,t)}function A(e){let t=r.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function j(e){te(e.target)}function ee(e){M(e.target)}function te(e){e.removeEventListener(`dispose`,j),A(e),ne(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&h.delete(e)}function M(e){e.removeEventListener(`dispose`,ee),A(e),ae(e)}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=_.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&_.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=_.get(i);delete a[n.__cacheKey],s.memory.textures--}function ae(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=s.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)re(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)re(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function F(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[rn]:e.REPEAT,[K]:e.CLAMP_TO_EDGE,[fe]:e.MIRRORED_REPEAT},le={[m]:e.NEAREST,[ie]:e.NEAREST_MIPMAP_NEAREST,[d]:e.NEAREST_MIPMAP_LINEAR,[at]:e.LINEAR,[q]:e.LINEAR_MIPMAP_NEAREST,[fn]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&an(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=m,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ie:m),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),k(n));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=oe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ge(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=pe(t,s),d=s.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let p=r.get(d);if(d.version!==p.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=gt.getPrimaries(gt.workingColorSpace),r=s.colorSpace===``?null:gt.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let r=S(s.image,!1,i.maxTextureSize);r=L(s,r);let m=a.convert(s.format,s.colorSpace),g=a.convert(s.type),_=E(s.internalFormat,m,g,s.normalized,s.colorSpace,s.isVideoTexture);de(l,s);let v,y=s.mipmaps,b=s.isVideoTexture!==!0,x=p.__version===void 0||u===!0,T=d.dataReady,k=O(s,r);if(s.isDepthTexture)_=D(s.format===f,s.type),x&&(b?n.texStorage2D(e.TEXTURE_2D,1,_,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,_,r.width,r.height,0,m,g,null));else if(s.isDataTexture){if(y.length>0){b&&x&&n.texStorage2D(e.TEXTURE_2D,k,_,y[0].width,y[0].height);for(let t=0,r=y.length;t<r;t++)v=y[t],b?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,m,g,v.data):n.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,m,g,v.data);s.generateMipmaps=!1}else b?(x&&n.texStorage2D(e.TEXTURE_2D,k,_,r.width,r.height),T&&he(s,r,m,g)):n.texImage2D(e.TEXTURE_2D,0,_,r.width,r.height,0,m,g,r.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){b&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,k,_,y[0].width,y[0].height,r.depth);for(let t=0,i=y.length;t<i;t++)if(v=y[t],s.format!==1023){if(m!==null){if(b){if(T){if(s.layerUpdates.size>0){let r=o(v.width,v.height,s.format,s.type);for(let i of s.layerUpdates){let a=v.data.subarray(i*r/v.data.BYTES_PER_ELEMENT,(i+1)*r/v.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,v.width,v.height,1,m,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,v.width,v.height,r.depth,m,v.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,_,v.width,v.height,r.depth,0,v.data,0,0)}else re(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,v.width,v.height,r.depth,m,g,v.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,_,v.width,v.height,r.depth,0,m,g,v.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{b&&x&&n.texStorage2D(e.TEXTURE_2D,k,_,y[0].width,y[0].height);for(let t=0,r=y.length;t<r;t++)v=y[t],s.format===1023?b?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,m,g,v.data):n.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,m,g,v.data):m===null?re(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,m,v.data):n.compressedTexImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,v.data)}}else if(s.isDataArrayTexture){if(b){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,k,_,r.width,r.height,r.depth),T){if(s.layerUpdates.size>0){let t=o(r.width,r.height,s.format,s.type);for(let i of s.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,m,g,a)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,m,g,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,_,r.width,r.height,r.depth,0,m,g,r.data)}else if(s.isData3DTexture)b?(x&&n.texStorage3D(e.TEXTURE_3D,k,_,r.width,r.height,r.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,m,g,r.data)):n.texImage3D(e.TEXTURE_3D,0,_,r.width,r.height,r.depth,0,m,g,r.data);else if(s.isFramebufferTexture){if(x){if(b)n.texStorage2D(e.TEXTURE_2D,k,_,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<k;r++)n.texImage2D(e.TEXTURE_2D,r,_,t,i,0,m,g,null),t>>=1,i>>=1}}}else if(s.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),h.add(s),i.onpaint=e=>{let t=e.changedElements;for(let e of h)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let o=Math.ceil(a.width),c=Math.ceil(a.height);if(o===0||c===0)return;(x||t.__width!==o||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=o,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:o,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(b&&x){let t=R(y[0]);n.texStorage2D(e.TEXTURE_2D,k,_,t.width,t.height)}for(let t=0,r=y.length;t<r;t++)v=y[t],b?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,g,v):n.texImage2D(e.TEXTURE_2D,t,_,m,g,v);s.generateMipmaps=!1}else if(b){if(x){let t=R(r);n.texStorage2D(e.TEXTURE_2D,k,_,t.width,t.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,g,r)}else n.texImage2D(e.TEXTURE_2D,0,_,m,g,r);C(s)&&s.mipmapsAutoUpdate===!0&&w(l),p.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function _e(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=gt.getPrimaries(gt.workingColorSpace),r=o.colorSpace===``?null:gt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=S(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=L(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),y=E(o.internalFormat,_,v,o.normalized,o.colorSpace),b=o.isVideoTexture!==!0,x=u.__version===void 0||c===!0,T=l.dataReady,k=O(o,g),A;if(de(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(y=D(o.format===f,o.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];o.format===1023?b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?re(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(A=o.mipmaps,b&&x){A.length>0&&k++;let t=R(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}C(o)&&o.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function et(t,i,o,s,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=E(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ot(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,it(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function tt(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ot(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=E(o.internalFormat,s,l,o.normalized,o.colorSpace);ot(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function nt(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?F(i.depthTexture,0):se(i.depthTexture,0);let u=s.__webglTexture,d=it(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ot(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ot(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function rt(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)nt(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?nt(i.__webglFramebuffer[0],t,0):nt(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),tt(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),tt(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let I=[];function it(e){return Math.min(i.maxSamples,e.samples)}function ot(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function L(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&re(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Y(`WebGLTextures: Unsupported texture color space:`,n)),t}function R(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&re(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=F,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&et(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&rt(t)},this.setupRenderTarget=function(t){let i=t.texture,o=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ee),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&ot(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),c=E(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=it(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),tt(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)et(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else et(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],s=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),de(c,a),et(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),C(a)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)et(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else et(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&rt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ot(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(I.length=0,I.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&I.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,I))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ot,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?M(t):te(t))}v.clear(),h.clear()}}function ep(e,t){return{convert:function(n,r=``){let i,a=gt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var tp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,np=`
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

}`,rp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new A(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new P({vertexShader:tp,fragmentShader:np,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new N(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ip=class extends en{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,l=null,u=null,d=null,p=null,m=null,h=null,g=typeof XRWebGLBinding<`u`,_=new rp,v={},b=t.getContextAttributes(),x=null,S=null,C=[],w=[],T=new z,D=null,O=null,k=new j;k.viewport=new pn;let ee=new j;ee.viewport=new pn;let te=[k,ee],M=new hn,ne=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new rt,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new rt,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new rt,C[e]=t),t.getHandSpace()};function N(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),m=null,p=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(T.width,T.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&re(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&re(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,P),b.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(T),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?f:le,a=b.stencil?it:er);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),p=d.createProjectionLayer(s),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new mt(p.textureWidth,p.textureHeight,{format:E,type:gn,depthTexture:new c(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};m=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new mt(m.framebufferWidth,m.framebufferHeight,{format:E,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),l=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=ee.near=k.near=t,M.far=ee.far=k.far=n,(ne!==M.near||ie!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,ie=M.far),M.layers.mask=e.layers.mask|6,k.layers.mask=M.layers.mask&-5,ee.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(k.projectionMatrix),M.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=y*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(p!==null||m!==null)return s},this.setFoveation=function(e){s=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let F=null,ce=new ri;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(l||a),h=i,u!==null){let t=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(m!==null)a=m.getViewport(r);else{let t=d.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new j,o.layers.enable(n),o.viewport=new pn,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new A,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},ap=new ht,op=new H;op.set(-1,0,0,0,1,0,0,0,1);function sp(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ap.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(op),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,J(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function cp(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?re(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):re(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var lp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),up=null;function dp(){return up===null&&(up=new i(lp,16,16,a,v),up.name=`DFG_LUT`,up.minFilter=at,up.magFilter=at,up.wrapS=K,up.wrapT=K,up.generateMipmaps=!1,up.needsUpdate=!0),up}var fp=class{constructor(e={}){let{canvas:t=dr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=gn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=p,_=new Set([mn,or,ne]),y=new Set([gn,er,nr,it,ct,sn]),b=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,T=[],E=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,A=null,j=null,ee=null,te=null;this._outputColorSpace=g;let M=0,ie=0,N=null,P=-1,oe=null,se=new pn,F=new pn,ce=null,le=new G(0),ue=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new pn(0,0,fe,pe),et=new pn(0,0,fe,pe),tt=!1,nt=new ae,rt=new pr,I=!1,at=!1,ot=new ht,st=new B,L=new pn,R={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return N===null?me:1}let z=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,V,H,U,W,en,tn,nn,rn,an,on,cn,ln,un,dn,K,hn,_n,q,tr,rr,ir;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sr,!1),t.addEventListener(`webglcontextrestored`,cr,!1),t.addEventListener(`webglcontextcreationerror`,lr,!1),z===null){let t=`webgl2`;if((z=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ar()}catch(e){throw t.removeEventListener(`webglcontextlost`,sr,!1),t.removeEventListener(`webglcontextrestored`,cr,!1),t.removeEventListener(`webglcontextcreationerror`,lr,!1),Y(`WebGLRenderer: `+e.message),e}function ar(){ft=new no(z),ft.init(),tr=new ep(z,ft),pt=new aa(z,ft,e,tr),V=new gf(z,ft),pt.reversedDepthBuffer&&f&&V.buffers.depth.setReversed(!0),j=z.createFramebuffer(),ee=z.createFramebuffer(),te=z.createFramebuffer(),H=new ao(z),U=new pd,W=new _f(z,ft,V,U,pt,tr,H),en=new to(O),tn=new ii(z),rr=new ra(z,tn),nn=new ro(z,tn,H,rr),rn=new so(z,nn,tn,rr,H),hn=new oo(z,pt,W),un=new oa(U),an=new fd(O,en,ft,pt,rr,un),on=new sp(O,U),cn=new _d,ln=new sf(ft),K=new na(O,en,V,rn,m,s),dn=new hf(O,rn,pt),ir=new cp(z,H,pt,V),_n=new ia(z,ft,H),q=new io(z,ft,H),H.programs=an.programs,O.capabilities=pt,O.extensions=ft,O.properties=U,O.renderLists=cn,O.shadowMap=dn,O.state=V,O.info=H}h!==1009&&(D=new lo(h,t.width,t.height,o,r,i));let J=new ip(O,z);this.xr=J,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&e!==me&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){J.isPresenting?re(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)Y(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){re(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}D.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.viewport(se.copy(_e).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),V.scissor(F.copy(et).multiplyScalar(ut()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){V.setScissorTest(tt=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=_.has(t)}if(e){let e=N.texture.type,t=y.has(e),n=K.getClearColor(),r=K.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,z.clearBufferuiv(z.COLOR,0,b)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,z.clearBufferiv(z.COLOR,0,x))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sr,!1),t.removeEventListener(`webglcontextrestored`,cr,!1),t.removeEventListener(`webglcontextcreationerror`,lr,!1),D!==null&&D.dispose(),K.dispose(),cn.dispose(),ln.dispose(),W.dispose(),U.dispose(),en.dispose(),rn.dispose(),nn.dispose(),rr.dispose(),ir.dispose(),an.dispose(),J.dispose(),J.removeEventListener(`sessionstart`,hr),J.removeEventListener(`sessionend`,gr),_r.stop()};function sr(e){e.preventDefault(),de(`WebGLRenderer: Context Lost.`),k=!0}function cr(){de(`WebGLRenderer: Context Restored.`),k=!1;let e=H.autoReset,t=dn.enabled,n=dn.autoUpdate,r=dn.needsUpdate,i=dn.type;ar(),H.autoReset=e,dn.enabled=t,dn.autoUpdate=n,dn.needsUpdate=r,dn.type=i}function lr(e){Y(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ur(e){let t=e.target;t.removeEventListener(`dispose`,ur),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){an.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&an.releaseShaderCache(e)})(e),U.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=R);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=di(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rr.setup(i,r,s,n,c);let h,g=_n;if(c!==null&&(h=tn.get(c),(g=q).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ut()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ut()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tn.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function fr(e,t,n,r){A!==null&&e.isNodeMaterial&&A.setObject(r,e),I===!0&&un.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,si(e,t,r),e.side=0,e.needsUpdate=!0,si(e,t,r),e.side=2):si(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A!==null&&A.renderStart(e,t,n),w=ln.get(n),w.init(t),E.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),A!==null&&A.updateLights(w.state.lightsArray),at=this.localClippingEnabled,(I=un.init(this.clippingPlanes,at))===!0&&un.setGlobalState(this.clippingPlanes,t),A!==null&&dn.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fr(o,n,t,e),r.add(o)}else fr(i,n,t,e),r.add(i)}}),w=E.pop(),A!==null&&A.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mr=null;function hr(){_r.stop()}function gr(){_r.start()}let _r=new ri;_r.setAnimationLoop(function(e){mr&&mr(e)}),typeof self<`u`&&_r.setContext(self),this.setAnimationLoop=function(e){mr=e,J.setAnimationLoop(e),e===null?_r.stop():_r.start()},J.addEventListener(`sessionstart`,hr),J.addEventListener(`sessionend`,gr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Y(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;A!==null&&A.renderStart(e,t);let n=J.enabled===!0&&J.isPresenting===!0,r=D!==null&&(N===null||n)&&D.begin(O,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(t),t=J.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,N),w=ln.get(e,E.length),w.init(t),w.state.textureUnits=W.getTextureUnits(),E.push(w),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,_t,t.reversedDepth),at=this.localClippingEnabled,I=un.init(this.clippingPlanes,at),C=cn.get(e,T.length),C.init(),T.push(C),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&ei(e,t,-1/0,O.sortObjects)}ei(e,t,0,O.sortObjects),C.finish(),A!==null&&A.updateLights(w.state.lightsArray),O.sortObjects===!0&&C.sort(he,ge),(lt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1)&&K.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),I===!0&&un.beginShadows();let i=w.state.shadowsArray;if(dn.render(i,e,t),I===!0&&un.endShadows(),(r&&D.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ni(n,r,e,i[t]);lt&&K.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ti(C,e,n,n.viewport)}}else r.length>0&&ni(n,r,e,t),lt&&K.render(e),ti(C,e,t)}N!==null&&ie===0&&(W.updateMultisampleRenderTarget(N),W.updateRenderTargetMipmap(N)),r&&D.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),rr.resetDefaultState(),P=-1,oe=null,E.pop(),E.length>0?(w=E[E.length-1],W.setTextureUnits(w.state.textureUnits),I===!0&&un.setGlobalState(O.clippingPlanes,w.state.camera)):w=null,T.pop(),C=T.length>0?T[T.length-1]:null,A!==null&&A.renderEnd()};function ei(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&L.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=rn.update(e),a=e.material;a.visible&&C.push(e,i,a,n,L.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),L.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),L.copy(e.boundingSphere.center)),L.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,L.z,s,t)}}else a.visible&&C.push(e,i,a,n,L.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ei(i[e],t,n,r)}function ti(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),I===!0&&un.setGlobalState(O.clippingPlanes,n),r&&V.viewport(se.copy(r)),i.length>0&&X(i,t,n),a.length>0&&X(a,t,n),o.length>0&&X(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function ni(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new mt(1,1,{generateMipmaps:!0,type:e?v:gn,minFilter:fn,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||se;a.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(a),O.getClearColor(le),(ue=O.getClearAlpha())<1&&O.setClearColor(0xffffff,.5),O.clear(),lt&&K.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),I===!0&&un.setGlobalState(O.clippingPlanes,r),X(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ai(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}O.setRenderTarget(s,c,l),O.setClearColor(le,ue),d!==void 0&&(r.viewport=d),O.toneMapping=u}function X(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ai(o,t,n,s,l,c)}}function ai(e,t,n,r,i,a){A!==null&&i.isNodeMaterial&&A.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function oi(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function si(e,t,n){t.isScene!==!0&&(t=R);let r=U.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=an.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=an.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=en.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ur),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ui(e,s),d}else s.uniforms=an.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,O),d=an.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=un.uniform),ui(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=oi(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ci(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=si(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function li(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=tu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ui(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function di(e,t,n,r,i){t.isScene!==!0&&(t=R),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?O.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:gt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=en.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=w.state.lights;if(I===!0&&(at===!0||e!==oe)){let t=e===oe&&r.id===P;un.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==un.numPlanes||v.numIntersection!==un.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===oi(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?ci(r,t,i,s,h):si(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,k=C.getUniforms(),j=v.uniforms;if(V.useProgram(C.program)&&(D=E=T=!0),r.id!==P&&(P=r.id,E=!0),T||oe!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(z,`projectionMatrix`,e.projectionMatrix),k.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(z,st.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&k.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,D=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(z,`sunShadowMap`,y.state.sunShadowMap,W),y.state.directionalShadowMap.length>0&&k.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,W),y.state.spotShadowMap.length>0&&k.setValue(z,`spotShadowMap`,y.state.spotShadowMap,W),y.state.pointShadowMap.length>0&&k.setValue(z,`pointShadowMap`,y.state.pointShadowMap,W)),i.isSkinnedMesh){k.setOptional(z,i,`bindMatrix`),k.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(z,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(k.setOptional(z,i,`batchingTexture`),k.setValue(z,`batchingTexture`,i._matricesTexture,W),k.setOptional(z,i,`batchingIdTexture`),k.setValue(z,`batchingIdTexture`,i._indirectTexture,W),k.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(z,`batchingColorTexture`,i._colorsTexture,W));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&hn.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=dp()),E){if(k.setValue(z,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&fi(j,D),a&&r.fog===!0&&on.refreshFogUniforms(j,a),on.refreshMaterialUniforms(j,r,me,pe,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}tu.upload(z,li(v),j,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(tu.upload(z,li(v),j,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(z,`center`,i.center),k.setValue(z,`modelViewMatrix`,i.modelViewMatrix),k.setValue(z,`normalMatrix`,i.normalMatrix),k.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ir.update(n,C),ir.bind(n,C)}}return C}function fi(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,M=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),F.copy(e.scissor),ce=e.scissorTest,V.viewport(se),V.scissor(F),V.setScissorTest(ce),P=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),F.copy(e.scissor),ce=e.scissorTest}else se.copy(_e).multiplyScalar(me).round(),F.copy(et).multiplyScalar(me).round(),ce=tt;if(n!==0&&(r=j),V.bindFramebuffer(z.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(se),V.scissor(F),V.setScissorTest(ce),i){let r=U.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}P=-1};function pi(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(z.READ_FRAMEBUFFER);V.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=pi(o);if(u.__formatReadable===!1){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,tr.convert(c),tr.convert(l),a)}finally{V.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(z.READ_FRAMEBUFFER);V.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],d=l.format,f=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let p=pi(l);if(p.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(p.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let m=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,m),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,tr.convert(d),tr.convert(f),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(z.READ_FRAMEBUFFER,o);let h=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await u(z,h,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,m),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(m),z.deleteSync(h),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),V.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tr.convert(t.format),_=tr.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=z.TEXTURE_2D),V.activeTexture(z.TEXTURE0),V.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(z.UNPACK_ROW_LENGTH),b=V.getParameter(z.UNPACK_IMAGE_HEIGHT),x=V.getParameter(z.UNPACK_SKIP_PIXELS),S=V.getParameter(z.UNPACK_SKIP_ROWS),C=V.getParameter(z.UNPACK_SKIP_IMAGES);V.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(z.UNPACK_SKIP_PIXELS,l),V.pixelStorei(z.UNPACK_SKIP_ROWS,u),V.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);V.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);V.bindFramebuffer(z.READ_FRAMEBUFFER,null),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);V.bindFramebuffer(z.READ_FRAMEBUFFER,ee),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);V.bindFramebuffer(z.READ_FRAMEBUFFER,null),V.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(z.UNPACK_ROW_LENGTH,y),V.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(z.UNPACK_SKIP_PIXELS,x),V.pixelStorei(z.UNPACK_SKIP_ROWS,S),V.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){M=0,ie=0,N=null,V.reset(),rr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}},pp=256,mp=400,hp=24,gp={airMap:{value:new i(new Uint8Array(pp*pp*4),pp,pp)},airBox:{value:new Float32Array([0,0,1/mp,0])},airSky:{value:new Float32Array([0,0,0,0])},airCar:{value:new Float32Array([0,0,0,0])},airWay:{value:new Float32Array([0,-1,0,0])}},_p=gp;_p.airMap.value.magFilter=_p.airMap.value.minFilter=at;var em=ln.clone;ln.clone=(e=>{let t=em(e);return e.airMap&&Object.assign(t,gp),t});for(let e of[`lambert`,`phong`,`standard`,`physical`])Object.assign(gi[e].uniforms,gp);var tm=X;tm.lights_pars_begin=`uniform sampler2D airMap; uniform vec4 airBox, airSky, airCar, airWay;
float airRoll( vec2 p ) { return fract( sin( dot( mod( p, 289. ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
float airSoft( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f *= f * ( 3. - 2. * f ); return mix( mix( airRoll( i ), airRoll( i + vec2( 1., 0. ) ), f.x ), mix( airRoll( i + vec2( 0., 1. ) ), airRoll( i + 1. ), f.x ), f.y ); }
/* Height above the street the nearest lamp stands on. */
float airHigh( vec3 at ) { return at.y - airBox.w - ( texture2D( airMap, ( at.xz - airBox.xy ) * airBox.z ).a * 255. - 128. ) * .5; }
/* Rooms with the light on, about one in five. The picture gives no clue which, so it is a guess. */
vec3 airRoom( vec2 id ) { float r = airRoll( id ); float k = airRoll( id + 5.7 ); return r < .78 ? vec3( .012, .013, .016 ) : mix( vec3( 1., .62, .3 ), vec3( .8, .9, 1. ), step( .91, r ) * .8 ) * ( .16 + .84 * k * k ); }
`+tm.lights_pars_begin,tm.emissivemap_fragment=`#ifdef USE_EMISSIVEMAP
	totalEmissiveRadiance *= texture2D( emissiveMap, vEmissiveMapUv ).rgb * ( 1. - .8 * airSky.x );
#endif`,tm.lights_fragment_end+=`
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
}`;var nm={day:{dark:0,hemi:[0xd2dae4,9866624,2.15],sun:[0xffeedc,4.75],haze:0xcfdde8,see:3600,sky:[],cloud:1},dusk:{dark:.7,hemi:[9278392,9071192,.95],sun:[0xffa15c,.9],haze:0xb58a7c,see:3e3,sky:[[0,`#1d2f5c`],[.2,`#3f4f86`],[.36,`#8a6f92`],[.45,`#d18f78`],[.495,`#b58a7c`]],cloud:.5},night:{dark:1,hemi:[5595786,7034436,.34],sun:[0x9fb4e6,.16],haze:1843504,see:2600,sky:[[0,`#05080f`],[.25,`#0a1020`],[.4,`#131a2b`],[.495,`#1c2130`]],cloud:.1}},rm=class{scene;city;hour=`day`;rain=!1;skies=new Map;at={x:1e9,z:1e9,y:0,v:-1,t:0};clock=0;wet=0;hemi;sun;drops;glow;heads=[];time={value:0};constructor(e,t){this.scene=e,this.city=t,this.hemi=e.children.find(e=>e instanceof pe),this.sun=e.children.find(e=>e instanceof M),this.skies.set(`day0`,e.background.image);let n=4200,r=new Float32Array(n*6),i=new Float32Array(n*2);for(let e=0;e<n;e++){let t=[Math.random(),Math.random(),Math.random()];r.set(t,e*6),r.set(t,e*6+3),i[e*2+1]=1}let a=new on;a.setAttribute(`position`,new R(r,3)),a.setAttribute(`tail`,new R(i,1)),this.drops=new W(a,new P({transparent:!0,depthWrite:!1,uniforms:{time:this.time,tone:{value:new G}},vertexShader:`attribute float tail; uniform float time; varying float vA; void main() { vec3 box = vec3( 34., 18., 34. ), c = cameraPosition, p = position * box; p.y -= time * ( 15. + 5. * position.x ); p.x += p.y * .06; p = mod( p - c, box ) - box * .5; vA = ( 1. - tail ) * smoothstep( 1., 3., length( p ) ) * ( 1. - smoothstep( 10., 17., length( p.xz ) ) ); p += c; p.y += tail * .55; p.x += tail * .033; gl_Position = projectionMatrix * viewMatrix * vec4( p, 1. ); }`,fragmentShader:`uniform vec3 tone; varying float vA; void main() { gl_FragColor = vec4( tone, .7 * vA ); }`}));let o=new on;o.setAttribute(`position`,new R(new Float32Array(4500),3)),o.setAttribute(`tint`,new R(new Float32Array(6e3),4)),this.glow=new S(o,new P({transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec4 tint; varying vec3 vT; void main() { vec4 p = modelViewMatrix * vec4( position, 1. ); vT = tint.rgb * exp( p.z / 420. ); gl_Position = projectionMatrix * p; gl_PointSize = clamp( tint.w * 900. / - p.z, 2., 90. ); }`,fragmentShader:`varying vec3 vT; void main() { float d = length( gl_PointCoord - .5 ) * 2.; if ( d > 1. ) discard; float a = 1. - d; gl_FragColor = vec4( vT * ( a * a * .55 + smoothstep( .72, .9, a ) ), 1. ); }`}));for(let t of[this.drops,this.glow])t.frustumCulled=!1,t.visible=!1,e.add(t)}set(e,t){if(e===this.hour&&t===this.rain)return;this.hour=e,this.rain=t;let n=nm[e],r=this.scene.background,i=this.scene.fog,a=new G(e===`day`?0xaab2b8:e===`dusk`?7301748:2106414),o=t?a:new G(n.haze),s=e+ +t,c=this.skies.get(s);if(!c){c=document.createElement(`canvas`),c.width=512,c.height=256;let e=c.getContext(`2d`),r=e.createLinearGradient(0,0,0,256),i=`#`+o.getHexString();if(t){let e=`#`+o.clone().multiplyScalar(.62).getHexString();r.addColorStop(0,e),r.addColorStop(.36,e)}else for(let[e,t]of n.sky)r.addColorStop(e,t);r.addColorStop(.495,i),r.addColorStop(1,i),e.fillStyle=r,e.fillRect(0,0,512,256),this.skies.set(s,c)}r.dispose(),r.image=c,r.needsUpdate=!0,r.needsPMREMUpdate=!0,i.color.copy(o),i.far=t?n.see*.3:n.see,this.hemi.color.set(n.hemi[0]),this.hemi.groundColor.set(n.hemi[1]),this.sun.color.set(n.sun[0]),this.city.light(n.hemi[2]/nm.day.hemi[2]*(t&&e===`day`?.95:1),n.sun[1]/nm.day.sun[1]*(t?.16:1)),_p.airSky.value[0]=n.dark,this.glow.visible=n.dark>0,this.drops.visible=t,this.drops.material.uniforms.tone.value.set(e===`day`?0xe4eaee:9410728),this.at.v=-1}paint(e,t,n){let r=this.at,i=this.city.version;if(Math.hypot(e-r.x,n-r.z)<45&&Math.abs(t-r.y)<4&&(i===r.v||this.clock-r.t<.6))return;let a=mp/pp,o=Math.floor((e-mp/2)/a)*a,s=Math.floor((n-mp/2)/a)*a,c=_p.airMap.value.image.data,l=new Float32Array(pp*pp*3),u=new Float32Array(pp*pp).fill(NaN);this.at={x:e,y:t,z:n,v:i,t:this.clock},this.heads=[];let d=[...this.city.posts(e,n,224)].sort((e,n)=>Math.abs(e[1]-t)-Math.abs(n[1]-t));for(let[e,t,n,r,i,c]of d){let d=Math.max(4,i-t),f=Math.abs(Math.round(e*7+n*13))%10/10,p=[1,.74+.12*f,.42+.3*f],m=i-t>7?1:.6;this.heads.push(r,i,c,...p,.8*m);let h=(r-o)/a,g=(c-s)/a,_=hp/a;for(let e=Math.max(0,Math.ceil(g-_));e<=Math.min(255,g+_);e++)for(let n=Math.max(0,Math.ceil(h-_));n<=Math.min(255,h+_);n++){let r=Math.hypot(n-h,e-g)*a;if(r>hp)continue;let i=e*pp+n,o=1-r/hp,s=m*.62*o/(1+(r/d)**2)**1.5;if(isNaN(u[i]))u[i]=t;else if(Math.abs(u[i]-t)>3.5)continue;for(let e=0;e<3;e++)l[i*3+e]+=s*p[e]}}for(let e=0;e<pp*pp;e++){for(let t=0;t<3;t++)c[e*4+t]=Math.min(255,l[e*3+t]*255);c[e*4+3]=isNaN(u[e])?128:Math.max(0,Math.min(255,Math.round((u[e]-t)*2+128)))}_p.airMap.value.needsUpdate=!0,_p.airBox.value.set([o-a/2,s-a/2,1/mp,t])}update(e,t,n,r){if(this.clock+=e,this.time.value=this.clock%3600,this.wet+=(+!!this.rain-this.wet)*Math.min(1,e*3+ +(this.wet<.01)),!this.rain&&this.wet<.02&&(this.wet=0),_p.airSky.value[1]=this.wet*(1-n),_p.airSky.value[2]=n,this.drops.visible=this.rain&&n<.5,this.paint(t.x,t.y,t.z),!_p.airSky.value[0]){_p.airCar.value[3]=0;return}_p.airCar.value.set([t.x+t.fx*1.7,t.y+.65,t.z+t.fz*1.7,1]),_p.airWay.value.set([t.fx,t.fz,Math.tan(t.pitch),0]);let i=this.glow.geometry,a=i.attributes.position,o=i.attributes.tint,s=0;for(let e of[r,this.heads])for(let t=0;t<e.length&&s<1500;t+=7,s++)a.setXYZ(s,e[t],e[t+1],e[t+2]),o.setXYZW(s,e[t+3],e[t+4],e[t+5],e[t+6]);i.setDrawRange(0,s),a.needsUpdate=o.needsUpdate=!0}};function im(e){let t=new he,n=new lr({color:0xb9bab6,side:2}),r=new P({transparent:!0,depthWrite:!1,side:2,fog:!0,uniforms:ln.merge([Z.fog,{tone:{value:new G(0xaeb4b6)}}]),vertexShader:`attribute vec3 along; attribute vec2 side; varying float vA;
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
}`}),i=(t,n,r)=>e.near(t,n,r).filter(t=>e.edges[t.e].st===1&&t.y>40),a=(e,t)=>Math.max(...i(e,t,45).map(e=>e.y)),o=e=>{let n=new on,i=e.length/7,a=new Float32Array(i*12),o=new Float32Array(i*12),s=new Float32Array(i*8),c=[];for(let t=0;t<i;t++){let n=e.slice(t*7,t*7+7);for(let e=0;e<4;e++){let r=e>>1;a.set(n.slice(r*3,r*3+3),t*12+e*3),o.set([n[3]-n[0],n[4]-n[1],n[5]-n[2]],t*12+e*3),s.set([e&1?1:-1,n[6]],t*8+e*2)}c.push(t*4,t*4+1,t*4+2,t*4+1,t*4+3,t*4+2)}n.setAttribute(`position`,new R(a,3)),n.setAttribute(`along`,new R(o,3)),n.setAttribute(`side`,new R(s,2)),n.setIndex(c);let l=new I(n,r);l.renderOrder=3,l.layers.set(1),t.add(l)},s=(e,r)=>{let i=new on;i.setAttribute(`position`,new h(e,3)),i.setIndex(r);let a=i.toNonIndexed();a.computeVertexNormals();let o=new I(a,n);o.layers.set(1),t.add(o)},c=(e,t,n)=>{let r=Math.hypot(t[0]-e[0],t[2]-e[2]),i=[(t[0]-e[0])/r,(t[2]-e[2])/r],a=[],o=[];for(let t of n){let n=a.length/3;for(let[n,o]of[[4,-3],[4,3],[r-4,3],[r-4,-3]])for(let r of[0,7])a.push(e[0]+i[0]*n-i[1]*o,t+r,e[2]+i[1]*n+i[0]*o);for(let e=0;e<4;e++){let t=n+e*2,r=n+(e+1)%4*2;o.push(t,t+1,r,r,t+1,r+1)}o.push(n,n+2,n+4,n,n+4,n+6,n+1,n+5,n+3,n+1,n+7,n+5)}s(a,o)};{let e=[[-8658,208.5,-8737.7],[-8669.3,206.7,-8776.2]],t=[[-9977.7,207.2,-8343.6],[-9989.1,207,-8381.9]],n=[],r=Math.hypot(t[0][0]-e[0][0],t[0][2]-e[0][2]),l=(t[0][0]-e[0][0])/r,u=(t[0][2]-e[0][2])/r,d=t=>[(e[0][0]+e[1][0])/2+l*t,(e[0][2]+e[1][2])/2+u*t],f=e=>a(...d(e)),p=355.5,m=f(r/2)+4;if(isFinite(m)){let a=f(r+p-6),h=isFinite(a)?a:m-8,g=e=>e<0?204+(204-f(0))*e/300:e<=r?m+(204-m)*(2*e/r-1)**2:(e=>204+(h-204)*e-34*e*(1-e))((e-r)/p);for(let t of e){let e=e=>[t[0]+l*e,g(e),t[2]+u*e];for(let t=-300;t<r+p;t+=t<0?300:13.77){let i=e(t),a=e(t<0?0:Math.min(r+p,t+13.77));n.push(...i,...a,.55)}for(let t=18;t<r+p-10;t+=18){let i=e(t),a=f(t);Math.abs(t-r)>8&&isFinite(a)&&i[1]>a+1&&n.push(...i,i[0],a-.5,i[2],.1)}}o(n);let _=[],v=[],y=0;for(let e=-60;e<=r+p;e+=6){let[t,n]=d(e),r=i(t,n,24).sort((e,t)=>t.y-e.y),a=r[0]?.y;if(a===void 0)continue;let o=e=>(r.filter(r=>(-(r.x-t)*u+(r.z-n)*l)*e>2)[0]?.y??a)-1.25,s=o(-1),c=o(1),f=Math.min(s,c)-6.9;for(let[e,r]of[[-3,s],[-18,s],[-20.5,s-3],[-18,f],[18,f],[20.5,c-3],[18,c],[3,c]])_.push(t-u*e,r,n+l*e);if(y)for(let e=0;e<8;e++){let t=(y-1)*8+e,n=(y-1)*8+(e+1)%8;v.push(t,t+8,n,n,t+8,n+8)}y++}s(_,v);for(let[n,r]of[e,t])c(n,r,[55,108,150,196])}}let l=(t,n,r,a,s,c,l)=>{let u=[];t.forEach((o,d)=>{for(let f of[-1,1]){let p=t[d+f]??t[d-f],m=t[d+f]?1:-1,h=Math.hypot(p[0]-o[0],p[2]-o[2]),g=(p[0]-o[0])/h*m,_=(p[2]-o[2])/h*m,v=Math.min(n*r,a(d,f));for(let t=1;t<=n;t++){let r=8+(v-8)*t/n,a=o[0]+g*r,d=o[2]+_*r,f=i(a,d,45).map(t=>({h:t,o:-(t.x-a)*_+(t.z-d)*g,w:e.edges[t.e].w/2+1})).sort((e,t)=>Math.abs(e.o)-Math.abs(t.o)),p=f.find(e=>e.o<0),m=f.find(e=>e.o>0);if(c===`leg`){let e=f.filter(e=>Math.abs(e.o)<Math.abs(f[0].o)+4).sort((e,t)=>t.h.y-e.h.y)[0];if(e){let r=e.o-Math.sign(e.o)*e.w,i=o[1]-4-(o[1]-4-s)*(1-t/n);u.push(o[0],i,o[2],a-_*r,e.h.y-.4,d+g*r,l)}}else for(let[e,r]of[[p,-1],[m,1]])if(e)for(let i of c===`all`?[-1,1]:[r]){let r=e.o+e.w*i,c=o[1]-4-(o[1]-4-s)*(1-t/n);u.push(o[0],c,o[2],a-_*r,e.h.y-.4,d+g*r,l)}}}}),u.length&&o(u)};l([[-5134,298,-6073.8],[-4349.8,298,-5424.6]],28,18,(e,t)=>e===0==(t===1)?500:289,178,`outer`,.09),l([[-8927.6,172,-10387.4],[-8729.4,200,-9985],[-8519.7,165,-9559.7]],16,13.5,(e,t)=>e===0&&t===-1||e===2&&t===1?127:222,120,`all`,.09);let u=[[-11044.7,150.3,-7896],[-11396.8,149.5,-7649.2]],d=[[-11069.1,150.2,-7930.8],[-11421.2,149.5,-7684.1]];for(let e of[u,d])l(e,22,9.7,(e,t)=>e===0==(t===1)?213:158,95,`leg`,.09);return u.forEach((e,t)=>c(e,d[t],[38,88,140])),t}var am=(e,t,n,r)=>{om.length=0;let i=document.createElement(`canvas`);i.width=e,i.height=t;let a=7;r(i.getContext(`2d`),()=>(a=a*16807%0x7fffffff)/0x7fffffff);let o=new ut(i);if(o.wrapS=o.wrapT=rn,o.colorSpace=g,o.anisotropy=n,om.length){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);i.fillStyle=`#000`,i.fillRect(0,0,e,t),i.fillStyle=`#fff`;for(let e of om)i.fillRect(e[0],e[1],e[2],e[3]);let a=new ut(r);a.wrapS=a.wrapT=rn,a.format=l,a.anisotropy=n,o.userData={panes:a}}return o},om=[],sm=(e,t)=>t[Math.floor(e()*t.length)],cm=(e,t,n,r)=>am(512,512,e,(e,i)=>{e.fillStyle=t,e.fillRect(0,0,512,512);for(let t=0;t<8;t++)for(let r=0;r<8;r++)e.save(),e.beginPath(),e.rect(r*64,t*64,64,64),e.clip(),n(e,r*64,t*64,i,r,t),e.restore();r?.(e,i),e.fillStyle=t,e.fillRect(0,508,4,4)}),lm=[`#33434e`,`#40525e`,`#4d616d`,`#2b3841`,`#5b6f7a`,`#3a4a4c`],um=[`#cdb68c`,`#bfa67c`,`#d6c6a2`],dm=(e,t,n,r,i,a,o=.04)=>{om.push([t,n,r,i]);let s=a()<o;if(e.fillStyle=s?sm(a,um):sm(a,lm),e.fillRect(t,n,r,i),!s){let o=e.createLinearGradient(t,n,t+r*.4,n+i);o.addColorStop(0,`rgba(190,214,232,${.16+a()*.3})`),o.addColorStop(1,`rgba(190,214,232,0)`),e.fillStyle=o,e.fillRect(t,n,r,i)}if(a()<.4){e.fillStyle=sm(a,[`rgba(214,204,184,.75)`,`rgba(188,198,204,.7)`,`rgba(222,216,206,.7)`,`rgba(160,140,120,.6)`]);let o=r*(.2+a()*.35);e.fillRect(a()<.5?t:t+r-o,n,o,i)}e.fillStyle=`rgba(0,0,0,.34)`,e.fillRect(t,n,r,3),e.fillRect(t,n,2,i)},fm=(e,t,n)=>{e.fillStyle=`rgba(0,0,0,.28)`,e.fillRect(t+1,n+9,16,4),e.fillStyle=`#d8d6cf`,e.fillRect(t,n,16,10),e.fillStyle=`#77756f`,e.fillRect(t+2,n+2,9,6)},pm=(e,t,n,r)=>{for(let i=0;i<n;i++){let n=t()*512,i=t()*512,a=30+t()*110,o=2+t()*7,s=e.createLinearGradient(0,i,0,i+a);s.addColorStop(0,`rgba(52,46,38,${r})`),s.addColorStop(1,`rgba(52,46,38,0)`),e.fillStyle=s;for(let t of[0,-512])e.fillRect(n,i+t,o,a)}},mm=e=>cm(e,`#f1eee8`,(e,t,n,r,i)=>{if(i%4==3)e.fillStyle=`rgba(40,38,36,.36)`,e.fillRect(t,n,64,64),e.fillStyle=`rgba(40,38,36,.25)`,e.fillRect(t,n,7,64),dm(e,t+22,n+18,18,24,r,.04),e.fillStyle=`#c9c6bf`,e.fillRect(t+48,n,3,64),r()<.6&&fm(e,t+22,n+47);else{e.fillStyle=`rgba(0,0,0,.16)`,e.fillRect(t,n+60,64,4),e.fillStyle=`rgba(255,255,255,.5)`,e.fillRect(t,n+57,64,3),e.fillStyle=`#c4c0b8`,e.fillRect(t+6,n+12,52,36),dm(e,t+8,n+14,48,32,r),e.fillStyle=`#e4e1da`;for(let r of[15,31])e.fillRect(t+8+r,n+14,2,32);e.fillStyle=`rgba(0,0,0,.24)`,e.fillRect(t+6,n+48,52,3),r()<.4&&fm(e,t+40,n+50)}},(e,t)=>pm(e,t,26,.1)),hm=e=>cm(e,`#8fa3af`,(e,t,n,r)=>{for(let i of[0,32]){om.push([t+i+1,n+2,30,47]);let a=78+r()*62;e.fillStyle=r()<.025?sm(r,um):`rgb(${a*.72},${a*.98},${a*1.16})`,e.fillRect(t+i+1,n,30,50);let o=e.createLinearGradient(t+i,n,t+i+30,n+50);o.addColorStop(0,`rgba(205,226,242,${.1+r()*.3})`),o.addColorStop(1,`rgba(205,226,242,0)`),e.fillStyle=o,e.fillRect(t+i+1,n,30,50)}e.fillStyle=`#566974`,e.fillRect(t,n+50,64,14),e.fillStyle=`#aebcc4`,e.fillRect(t,n+49,64,2),e.fillRect(t,n,2,64),e.fillRect(t+32,n,1,64)}),gm=e=>cm(e,`#ebe8e1`,(e,t,n,r,i)=>{for(let i of[2,33])dm(e,t+i,n+13,29,32,r,.05);e.fillStyle=`rgba(0,0,0,.2)`,e.fillRect(t,n+45,64,3),e.fillStyle=`rgba(255,255,255,.4)`,e.fillRect(t,n+8,64,3),i%4==0&&(e.fillStyle=`#cfcbc2`,e.fillRect(t,n,9,64),e.fillStyle=`rgba(0,0,0,.22)`,e.fillRect(t+9,n,2,64)),r()<.18&&fm(e,t+24,n+50)},(e,t)=>pm(e,t,14,.09)),_m=e=>cm(e,`#e2dccf`,(e,t,n,r,i)=>{r()<.4&&(e.fillStyle=sm(r,[`rgba(120,150,140,.3)`,`rgba(190,160,130,.3)`,`rgba(230,226,214,.5)`,`rgba(150,140,126,.3)`]),e.fillRect(t,n,64,64)),e.fillStyle=`rgba(40,34,28,.4)`,e.fillRect(t,n+59,64,5),e.fillStyle=`#cbc4b6`,e.fillRect(t,n+54,64,5);let a=sm(r,[`#5f7a6c`,`#8b8f90`,`#e6e3dc`,`#6e5a48`,`#a9adae`]),o=40+r()*16,s=t+(64-o)/2;e.fillStyle=a,e.fillRect(s-2,n+9,o+4,34),dm(e,s,n+11,o,30,r,.05),e.fillStyle=a;let c=2+Math.floor(r()*3);for(let t=1;t<c;t++)e.fillRect(s+o*t/c-1,n+11,2,30);if(r()<.5&&e.fillRect(s,n+20,o,2),r()<.3){e.fillStyle=`rgba(60,60,58,.75)`;for(let t=0;t<o;t+=5)e.fillRect(s+t,n+27,1.5,18);e.fillRect(s,n+27,o,1.5),e.fillRect(s,n+44,o,1.5)}if(r()<.75&&fm(e,s+r()*(o-16),n+44),r()<.3&&(e.fillStyle=sm(r,[`#7f98a6`,`#a8745f`,`#7d8f77`]),e.fillRect(s-3,n+4,o+6,5)),i%3==0&&(e.fillStyle=`#a39c8f`,e.fillRect(t+1,n,3,64),e.fillStyle=`rgba(0,0,0,.25)`,e.fillRect(t+4,n,1.5,64)),r()<.16){e.fillStyle=`rgba(70,70,68,.8)`,e.fillRect(t+8,n+40,46,1);for(let i=0;i<5;i++)e.fillStyle=sm(r,[`#c9d3da`,`#a25450`,`#4f6d92`,`#d8cda8`,`#6c7f63`]),e.fillRect(t+10+i*9,n+41,6,9+r()*5)}},(e,t)=>pm(e,t,80,.22)),eh=e=>cm(e,`#efece4`,(e,t,n,r,i,a)=>{a===0&&(e.fillStyle=`rgba(96,132,150,.38)`,e.fillRect(t,n,64,64)),i%4==0&&(e.fillStyle=`rgba(150,120,96,.22)`,e.fillRect(t,n,64,64));for(let[i,a]of[[6,24],[38,18]])e.fillStyle=`#b5b1a8`,e.fillRect(t+i-2,n+14,a+4,27),dm(e,t+i,n+16,a,23,r,.04),e.fillStyle=`#d9d6ce`,e.fillRect(t+i+a/2-1,n+16,2,23);e.fillStyle=`rgba(0,0,0,.13)`,e.fillRect(t,n+61,64,3),r()<.5&&fm(e,t+8+r()*10,n+44),e.fillStyle=`rgba(0,0,0,.16)`,e.fillRect(t+62,n,2,64)},(e,t)=>pm(e,t,30,.12)),th=e=>am(2048,512,e,(e,t)=>{let n=(t,n,r,i,a)=>{e.fillStyle=t,e.fillRect(n,r,i,a)},r=(t,n,r,i,a,o)=>{let s=e.createLinearGradient(0,n,0,n+i);s.addColorStop(0,a),s.addColorStop(1,o),e.fillStyle=s,e.fillRect(t,n,r,i)},i=(e,r,i,a,o,s)=>{n(o,e,r,i,a);for(let o=0;o<a;o+=s)for(let c=0;c<i;c+=s*2)n(`rgba(${t()<.5?`0,0,0`:`255,255,255`},${t()*.09})`,e+c,r+o,Math.min(s*2,i-c),Math.min(s,a-o));for(let t=0;t<a;t+=s)n(`rgba(0,0,0,.13)`,e,r+t,i,1);for(let t=0;t<i;t+=s*2)n(`rgba(0,0,0,.1)`,e+t,r,1,a)},a=(e,r,i,a,o,s)=>{for(let c=0;c<a;c++){for(let a=2;a<i-6;){let l=5+t()*9,u=o*(.26+t()*.3),d=sm(t,s),f=r+c*o+o-4;for(let r=1+Math.floor(t()*5);r>0&&a+l<i;r--,a+=l+1)n(d,e+a,f-u,l,u),n(`rgba(255,255,255,.3)`,e+a+1,f-u*.7,l-2,u*.28),n(`rgba(0,0,0,.2)`,e+a+l-1,f-u,1,u);a+=t()<.25?8+t()*12:1}n(`rgba(28,24,20,.85)`,e,r+c*o+o-4,i,3)}},o=(e,t,i,a,o)=>{r(e,t,i,a,o?`#a98f66`:`#8d9088`,o?`#2c241c`:`#2a2b2a`);for(let r=0;r<4;r++)n(o?`rgba(255,226,170,.8)`:`rgba(240,246,240,.8)`,e+i*(.06+r*.24),t+10+r%2*7,i*.13,3)},s=(t,r,i,a)=>{let o=e.getTransform();om.push([t+o.e,r+o.f,i,a]),n(`rgba(150,176,190,.2)`,t,r,i,a),e.fillStyle=`rgba(225,238,245,.1)`,e.beginPath(),e.moveTo(t+i*.3,r),e.lineTo(t+i*.62,r),e.lineTo(t+i*.28,r+a),e.lineTo(t,r+a),e.lineTo(t,r+a*.75),e.fill()},c=(e,i,a,o,s)=>{n(s,e,i,a,o);for(let t=0;t<o;t+=6)n(`rgba(255,255,255,.14)`,e,i+t,a,2),n(`rgba(0,0,0,.24)`,e,i+t+4,a,2);for(let n=0;n<7;n++)r(e+t()*a*.9,i+o*t()*.6,4+t()*20,o*.4,`rgba(74,56,38,.16)`,`rgba(74,56,38,0)`);n(`rgba(0,0,0,.5)`,e,i+o-5,a,5)},l=[`#a4574a`,`#c2a45c`,`#5f7f68`,`#cfc9bb`,`#5c7288`,`#83644c`,`#b08860`,`#8f9496`],u=[`#c08a44`,`#87995c`,`#a65a48`,`#cbb876`,`#6f8a55`,`#b9764a`];[[`glass`,`#e4e2da`,`#3a3c3d`],[`stall`,`#3f6152`,`#8f8b82`],[`shut`,`#7e3b36`,`#9a9c9b`],[`cafe`,`#4a382c`,`#6b513b`],[`stairs`,``,`#bcb3a0`],[`glass`,`#2b2e31`,`#b7babb`],[`wares`,`#c9b98d`,`#8c887e`],[`shut`,`#d5d1c6`,`#7d8b93`],[`cafe`,`#8c332d`,`#a59a86`],[`glass`,`#3d5670`,`#d3d3ce`],[`doors`,``,`#a9a79f`],[`stall`,`#d9d4c6`,`#a09b90`],[`bank`,`#51565a`,`#77726a`],[`shut`,`#5a5f61`,`#a7a297`],[`wares`,`#e0ddd4`,`#77756f`],[`stairs`,``,`#7f8c86`]].forEach(([d,f,p],m)=>{if(e.save(),e.beginPath(),e.rect(m%8*256,Math.floor(m/8)*256,256,256),e.clip(),e.translate(m%8*256,Math.floor(m/8)*256),n(`#4c4a47`,0,0,256,256),d===`glass`){o(14,84,228,166,m===5),a(22,162,64,2,34,l),a(164,162,70,2,34,l),n(`rgba(20,20,20,.35)`,92,154,58,96),s(14,84,228,166);for(let e of[0,.34,.6,1])n(p,14+223*e,84,5,166);n(p,14,84,228,5),n(p,14,120,228,3),n(p,14,241,228,9),n(`#c9cccd`,141.68,170,3,34)}else if(d===`stall`){o(14,84,228,166,!0),a(14,106,228,3,26,l);for(let r=0;r<3;r++){let i=184+r*20;n(`#6f5b45`,14,i+8,228,14);for(let r=0;r<228;r+=32){let a=sm(t,u);n(`rgba(0,0,0,.35)`,14+r,i-3,31,12);for(let n=0;n<14;n++)e.fillStyle=a,e.globalAlpha=.75+t()*.25,e.beginPath(),e.arc(14+r+4+t()*23,i+1+t()*7,3.2,0,7),e.fill();e.globalAlpha=1}}n(`#3b3530`,14,242,228,8);for(let e=0;e<3;e++)n(`#e9d9ae`,54+e*68,96,8,7),n(`rgba(255,240,200,.2)`,46+e*68,92,24,20)}else if(d===`shut`)c(14,84,228,166,p),m===13?(n(`#26231f`,20,168,216,82),a(30,180,90,2,32,[`#6b6d6c`,`#8a6a4a`,`#55606a`]),n(`rgba(0,0,0,.5)`,14,166,228,6)):(n(`#5c5e5f`,121,224,14,7),m===7&&(n(`rgba(210,206,194,.55)`,44,160,26,18),n(`rgba(206,196,170,.5)`,80,166,18,24)));else if(d===`cafe`){o(14,84,228,166,!0);for(let t=0;t<4;t++)n(`rgba(24,18,14,.75)`,86+t*40,162,22,40),e.fillStyle=`rgba(255,214,140,.85)`,e.beginPath(),e.arc(98+t*40,124,5,0,7),e.fill();s(14,84,228,166),i(76,188,166,62,p,10),n(`#2f2a26`,14,84,60,166),n(`#6a5c48`,22,94,44,144),s(22,94,44,144),n(`#c9b27c`,59,170,3,28);for(let e of[62,126,223])n(`#2f2a26`,14+e,84,5,104);n(`#2f2a26`,76,184,166,6)}else if(d===`wares`){o(14,84,228,166,!1);for(let[e,t]of[[4,62],[162,62]])a(14+e,100,t,5,29,l);a(92,140,70,2,26,l),n(`rgba(16,16,16,.45)`,84,194,86,56);for(let e=0;e<5;e++)n(sm(t,l),90+e*16,110,9,20+t()*16);n(`#9b978c`,18,216,58,34),a(20,192,54,1,26,l)}else if(d===`stairs`){i(0,20,256,236,p,11),n(`#1d1c1b`,84,70,88,180);for(let e=0;e<9;e++)n(`rgb(${112-e*9},${108-e*9},${100-e*9})`,90,240-e*12,76,6);n(`#a5aaac`,80,66,96,6);for(let e of[80,171])n(`#a5aaac`,e,66,5,184);for(let e=0;e<7;e++)n(`rgba(178,184,186,.85)`,88+e*6,72,2,172);for(let e of[114,180])n(`#a5aaac`,86,e,44,4);for(let e=0;e<5;e++)for(let t=0;t<3;t++)n(`#8d9294`,190+t*17,134+e*13,15,11),n(`#3a3c3d`,193+t*17,137+e*13,9,2);n(`#d9d6cc`,24,128,36,22),n(`rgba(0,0,0,.35)`,24,150,36,2)}else if(d===`doors`){i(0,20,256,236,p,16);for(let[e,t]of[[28,74],[102,74]]){n(`#7a7f80`,e,84,t,166),n(`rgba(0,0,0,.35)`,e,84,2,166);for(let r of[98,194])for(let i=0;i<7;i++)n(`rgba(0,0,0,.35)`,e+10,r+i*6,t-20,3),n(`rgba(255,255,255,.18)`,e+10,r+i*6+3,t-20,1)}n(`#c4c7c7`,97,166,4,14),n(`#8b8d8b`,196,60,40,44);for(let e=0;e<6;e++)n(`rgba(0,0,0,.4)`,199,64+e*6,34,3);for(let e of[190,206])n(`#b3afa5`,e,20,7,256)}else{i(0,20,256,236,p,24),o(28,84,200,166,!1),s(28,84,200,166);for(let e of[28,92,128,164,223])n(`#c3c6c7`,e,84,5,166);n(`#c3c6c7`,28,84,200,5),n(`#c3c6c7`,28,122,200,4),n(`#c3c6c7`,28,242,200,8)}if(f){n(f,6,24,244,52),r(6,24,244,52,`rgba(255,255,255,.1)`,`rgba(0,0,0,.16)`),n(`rgba(0,0,0,.35)`,6,24,244,2),n(`rgba(255,255,255,.25)`,6,26,244,1);for(let e=0;e<6;e++)r(8+t()*230,24,2+t()*8,52,`rgba(50,42,32,.2)`,`rgba(50,42,32,0)`);r(6,76,244,18,`rgba(0,0,0,.6)`,`rgba(0,0,0,0)`);for(let e of[92,168])n(`rgba(0,0,0,.14)`,e,24,1,52)}if(m===1||m===8||m===14){let t=m===1?`#6f8577`:m===8?`#94604f`:`#7b8791`;for(let n=0;n<16;n++)e.fillStyle=n%2&&m!==14?`#d3cfc3`:t,e.beginPath(),e.moveTo(10+n*14.75,78),e.lineTo(10+(n+1)*14.75,78),e.lineTo(10+(n+1)*14.75,100),e.arc(10+(n+.5)*14.75,100,7.4,0,Math.PI),e.fill();r(10,78,236,22,`rgba(255,255,255,.12)`,`rgba(0,0,0,.2)`),r(10,107,236,16,`rgba(0,0,0,.45)`,`rgba(0,0,0,0)`)}for(let e of[0,245])n(`#a5a198`,e,20,11,256),r(e,170,11,86,`rgba(48,40,32,0)`,`rgba(48,40,32,.45)`);n(`rgba(0,0,0,.28)`,11,78,5,256),r(0,222,256,34,`rgba(30,26,22,0)`,`rgba(30,26,22,.42)`),n(`#b1ada4`,0,0,256,20),n(`rgba(0,0,0,.35)`,0,20,256,4),e.restore()})}),nh=(e,t,n,r,i)=>am(256,256,e,(e,a)=>{e.fillStyle=`#e6e6e6`,e.fillRect(0,0,256,256);for(let t=0;t<i;t++){let t=a()*256,n=a()*256,r=20+a()*50,i=a()<.5?0:255;for(let a of[-256,0,256])for(let o of[-256,0,256]){let s=e.createRadialGradient(t+a,n+o,0,t+a,n+o,r);s.addColorStop(0,`rgba(${i},${i},${i},.07)`),s.addColorStop(1,`rgba(${i},${i},${i},0)`),e.fillStyle=s,e.fillRect(0,0,256,256)}}for(let i=0;i<t;i++){let t=n+a()*(r-n);e.fillStyle=`rgba(${t},${t},${t},.55)`,e.fillRect(a()*256,a()*256,1+a()*1.4,1+a()*1.4)}}),rh=e=>am(512,256,e,(e,t)=>{e.fillStyle=`#e4e2dc`,e.fillRect(0,0,512,256);for(let n=0;n<26;n++){let n=t()*512,r=t()*256,i=20+t()*60,a=t()<.6?`70,64,54`:`255,255,255`;for(let t of[-512,0,512])for(let o of[-256,0,256]){let s=e.createRadialGradient(n+t,r+o,0,n+t,r+o,i);s.addColorStop(0,`rgba(${a},.13)`),s.addColorStop(1,`rgba(${a},0)`),e.fillStyle=s,e.fillRect(0,0,512,256)}}for(let n=0;n<90;n++){let n=t()*512,r=1+t()*7;e.fillStyle=`rgba(58,52,42,${.03+t()*.09})`;let i=t()*256,a=60+t()*190;for(let t of[-256,0])e.fillRect(n,i+t,r,a)}for(let n=0;n<5e3;n++){let n=t()<.5?90:255;e.fillStyle=`rgba(${n},${n},${n},.12)`,e.fillRect(t()*512,t()*256,1.5,1.5)}e.fillStyle=`rgba(50,46,40,.5)`,e.fillRect(0,0,2,256),e.fillStyle=`rgba(50,46,40,.22)`,e.fillRect(256,0,1.5,256)}),ih=e=>nh(e,16e3,188,250,10),ah=e=>nh(e,2600,185,250,26),oh=e=>am(256,256,e,(e,t)=>{e.fillStyle=`#7d7973`,e.fillRect(0,0,256,256);for(let n=0;n<16;n++)for(let r=-1;r<8;r++){let i=158+t()*46,a=t()*8;e.fillStyle=`rgb(${i+a},${i+a*.3},${i-5})`,e.fillRect(r*32+n%2*16+1,n*16+1,30.5,14.5),r<0&&e.fillRect(r*32+256+n%2*16+1,n*16+1,30.5,14.5)}e.fillStyle=`#f2f1ee`;for(let t of[0,254])for(let n of[0,254])e.fillRect(t,n,2,2)});function sh(e){let t=1536,n=am(t,768,1,(n,r)=>{let i=n.createLinearGradient(0,0,0,768);i.addColorStop(0,`#1f5ca6`),i.addColorStop(.2,`#3f83c6`),i.addColorStop(.37,`#86b6dd`),i.addColorStop(.46,`#bcd4e6`),i.addColorStop(.495,e),i.addColorStop(1,e),n.fillStyle=i,n.fillRect(0,0,t,768);let a=Array.from({length:4096},r),o=(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),o=e-r,s=t-i,c=o*o*(3-2*o),l=s*s*(3-2*s),u=(e,t)=>a[(e%n+n)%n*37+t*113&4095];return(u(r,i)*(1-c)+u(r+1,i)*c)*(1-l)+(u(r,i+1)*(1-c)+u(r+1,i+1)*c)*l},s=(e,t,n,r)=>{let i=0,a=.5;for(let s=0;s<r;s++)i+=a*o(e,t,n),e*=2,t=t*2+17,n*=2,a*=.5;return i},c=(e,t,n)=>{let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)},l=n.getImageData(0,0,t,384),u=l.data;for(let e=0;e<384;e++){let n=e/384,r=1-n,i=1/(r*1.6+.09);for(let a=0;a<t;a++){let o=a/t,l=s(o*34,i*2.6,34,5),d=c(s(o*13+3,i*4.5,13,4),.45,.85)*.22*c(r,.22,.5),f=c(l,.5,.66)*c(n,.3,.62)*(1-c(n,.95,.995)),p=c(l-s(o*34+.2,i*2.6+.14,34,3)*.55,.16,.36),m=(e*t+a)*4;for(let e=0;e<3;e++){let t=[205,212,224][e],n=[255,252,246][e],r=u[m+e];r+=(250-r)*d,r+=(t+(n-t)*p-r)*f*.92,u[m+e]=r}}}n.putImageData(l,0,0)});return n.mapping=303,n}function ch(e){let t=document.createElement(`canvas`);t.width=256,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`rgba(150,155,158,.05)`,n.fillRect(0,0,256,128),n.fillStyle=`#a4a9ac`,n.fillRect(0,2,256,13),n.fillRect(0,98,256,10);for(let e=0;e<12;e++)n.fillRect(e*21.333+7,8,7,94);n.fillRect(0,0,14,128);let r=new ut(t);return r.wrapS=rn,r.colorSpace=g,r.anisotropy=e,r}function lh(e){let t=document.createElement(`canvas`);t.width=128,t.height=192;let n=t.getContext(`2d`);n.fillStyle=`#121314`,n.fillRect(0,0,128,192);let r=(e,t,r,i,a,o)=>{n.fillStyle=i?a:o,n.beginPath(),n.arc(e,t,r,0,7),n.fill()};r(32,34,23,!e,`#ff2a1c`,`#3a100c`),r(32,96,23,!1,`#ffb020`,`#3d2a08`),r(32,158,23,e,`#20f08a`,`#0a3320`),r(96,50,30,e,`#ff2a1c`,`#3a100c`),r(96,142,30,!e,`#20f08a`,`#0a3320`);let i=new ut(t);return i.colorSpace=g,i}function uh(e){return am(512,1024,e,(e,t)=>{let n=e=>1024*(1-e);e.fillStyle=`#fff`,e.fillRect(0,0,512,1024);for(let r=0;r<4;r++)for(let i=0;i<2;i++){let a=244+t()*11;e.fillStyle=`rgb(${a},${a},${a})`,e.fillRect(r*128,n((i+1)*.25),128,256)}e.fillStyle=`#a9aca8`;for(let t=0;t<4;t++)e.fillRect(t*128,n(.5),3,512);e.fillRect(0,n(.25),512,4);let r=e.createLinearGradient(0,n(.14),0,n(0));r.addColorStop(0,`rgba(70,66,58,0)`),r.addColorStop(1,`rgba(70,66,58,.34)`),e.fillStyle=r,e.fillRect(0,n(.14),512,144);let i=(r,i,a,o)=>{e.fillStyle=`#eee`,e.fillRect(0,n(i),512,(i-r)*1024);for(let s=0;s<a;s++){let a=o+t()*(255-o);e.fillStyle=`rgba(${a},${a},${a},.5)`,e.fillRect(t()*512,n(i)+t()*((i-r)*1024-2),2,2)}};i(.5,.75,9e3,190),e.fillStyle=`rgba(120,120,120,.5)`,e.fillRect(0,n(.75),2,256),i(.75,.955,16e3,175)})}function dh(e=!1){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=7,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;if(e){let e=Array.from({length:34},(e,t)=>{let n=t*2.4,r=Math.sqrt((t+.5)/34)*104;return[128+Math.cos(n)*r+i()*14-7,128+Math.sin(n)*r*.88+i()*14-7,13+i()*11]});for(let t=0;t<2300;t++){let[r,a,o]=e[Math.floor(i()*34)],s=i()*6.283,c=Math.sqrt(i())*o,l=r+Math.cos(s)*c,u=a+Math.sin(s)*c*.8,d=13+i()*15+(128-u)*.09+t/2300*11;n.fillStyle=`hsl(${80+i()*32},${24+i()*16}%,${d}%)`,n.beginPath(),n.ellipse(l,u,3+i()*3.5,1.6+i()*2,i()*3.14,0,7),n.fill()}}else for(let e=0;e<1500;e++){let t=i()*6.283,r=Math.sqrt(i())*(92+22*Math.sin(t*5+1)+10*Math.sin(t*11)),a=128+Math.cos(t)*r,o=128+Math.sin(t)*r*.86,s=13+i()*16+(128-o)*.11+e/1500*9;n.fillStyle=`hsl(${82+i()*30},${26+i()*16}%,${s}%)`,n.beginPath(),n.ellipse(a,o,3+i()*5,2+i()*3,i()*3.14,0,7),n.fill()}let a=new ut(t);return a.colorSpace=g,a}function fh(e=!1){let t=[],n=[],r=[],i=[],a=[0,4.7,0],o=(e,o,s)=>{let c=t.length/3;for(let[i,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let l=[0,1,2].map(t=>e[t]+o[t]*i+s[t]*c),u=l.map((e,t)=>e-a[t]),d=Math.hypot(...u)||1;t.push(...l),n.push((i+1)/2,(c+1)/2);let f=[u[0]/d,u[1]/d+.45,u[2]/d],p=Math.hypot(...f);r.push(f[0]/p,f[1]/p,f[2]/p)}i.push(c,c+1,c+2,c,c+2,c+3)};if(e){for(let e=0;e<3;e++){let t=e*Math.PI/3;o([0,4.7,0],[Math.cos(t)*2.9,0,-Math.sin(t)*2.9],[0,2.5,0])}o([0,4.9,0],[2.6,0,0],[0,0,2.6])}else{for(let e=0;e<3;e++){let t=e*Math.PI/3+.3;o([0,4.7,0],[Math.cos(t)*2.5,0,-Math.sin(t)*2.5],[0,2.3,0])}for(let e=0;e<9;e++){let t=e*2.4,n=3.5+e%3*1.25,r=e%3==2?.9:1.6,i=1.35+e%2*.25,a=.35*(e%2?1:-1);o([Math.cos(t)*r,n,Math.sin(t)*r],[-Math.sin(t)*i,a,Math.cos(t)*i],[Math.cos(t)*-.5,i,Math.sin(t)*-.5])}o([0,5.6,0],[2,.2,0],[0,0,2])}let s=new on;return s.setAttribute(`position`,new h(t,3)),s.setAttribute(`uv`,new h(n,2)),s.setAttribute(`normal`,new h(r,3)),s.setIndex(i),s}function ph(){let e=[],t=[],n=[],r=[];for(let[i,[a,o,s,c]]of[[1.35,4.35,.45,1.35],[-.95,4.75,.95,1.3],[-.45,4.2,-1.35,1.3],[.3,5.85,-.15,1.3],[1.3,3.75,-1.15,1.05],[-1.75,3.8,-.25,1.05],[.35,3.6,1.7,1.05]].entries())for(let l=0;l<3;l++){let u=i*1.9+l*1.57,d=l<2?[Math.cos(u),.12,Math.sin(u)]:[Math.cos(u),.25,Math.sin(u)],f=l<2?[Math.sin(u)*.25,.86,-Math.cos(u)*.25]:[-Math.sin(u),.2,Math.cos(u)],p=e.length/3;for(let[r,i]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let l=[0,1,2].map(e=>(d[e]*r+f[e]*i)*c),u=[a+l[0],o+l[1],s+l[2]],p=[l[0]/c+u[0]*.3,l[1]/c+(u[1]-4.6)*.3+.5,l[2]/c+u[2]*.3],m=Math.hypot(...p)||1;e.push(...u),t.push((r+1)/2,(i+1)/2),n.push(p[0]/m,p[1]/m,p[2]/m)}r.push(p,p+1,p+2,p,p+2,p+3)}let i=new on;return i.setAttribute(`position`,new h(e,3)),i.setAttribute(`uv`,new h(t,2)),i.setAttribute(`normal`,new h(n,3)),i.setIndex(r),i}function mh(){let e=[],t=[],n=[],r=new B(0,1,0),i=(i,a,o,s,c)=>{let l=new B(a[0]-i[0],a[1]-i[1],a[2]-i[2]).normalize(),u=new hr().setFromUnitVectors(r,l),d=e.length/3;for(let r=0;r<=c;r++){let l=r/c*Math.PI*2,f=new B(Math.sin(l),0,Math.cos(l)).applyQuaternion(u);if(e.push(i[0]+f.x*o,i[1]+f.y*o,i[2]+f.z*o,a[0]+f.x*s,a[1]+f.y*s,a[2]+f.z*s),t.push(f.x,f.y,f.z,f.x,f.y,f.z),r){let e=d+r*2;n.push(e-2,e,e-1,e-1,e,e+1)}}};i([0,-.4,0],[.02,.35,0],.24,.15,6),i([.02,.35,0],[.1,2.3,.05],.15,.115,6);for(let[e,t,n,r]of[[1.15,4.3,.35,.075],[-.75,4.6,.75,.08],[-.35,4.2,-1.1,.07],[.25,5.3,-.1,.085]])i([.1,2.2,.05],[e,t,n],r,.03,4);let a=new on;return a.setAttribute(`position`,new h(e,3)),a.setAttribute(`normal`,new h(t,3)),a.setIndex(n),a}function hh(){let e=document.createElement(`canvas`);e.width=128,e.height=256;let t=e.getContext(`2d`);t.lineCap=`round`;for(let e=0;e<46;e++){let n=236-e*4.8,r=50*Math.sin(Math.PI*Math.min(1,.18+e/50))+5;for(let i of[-1,1])t.strokeStyle=`hsl(${88+e*7%14},38%,${26+e*5%13}%)`,t.lineWidth=5,t.beginPath(),t.moveTo(64,n),t.quadraticCurveTo(64+i*r*.6,n-12,64+i*r,n+4),t.stroke()}t.strokeStyle=`hsl(78,34%,40%)`,t.lineWidth=4,t.beginPath(),t.moveTo(64,254),t.lineTo(64,14),t.stroke();let n=new ut(e);return n.colorSpace=g,n}function gh(){let e=[],t=[],n=[],r=[];for(let i=0;i<13;i++){let a=i*2.4,o=i%3,s=2.3*(o===2?.75:1),c=[.1,.7,1.2][o],l=[1.5,.8,.1][o],u=Math.cos(a),d=Math.sin(a),f=e.length/3;for(let i=0;i<=3;i++){let a=i/3,o=s*a,p=6.8+c*Math.sin(a*2.2)-l*a*a;for(let r of[-.48,.48])e.push(u*o-d*r,p,d*o+u*r),t.push(+(r>0),a),n.push(u*.35,.94,d*.35);if(i){let e=f+i*2;r.push(e-2,e-1,e+1,e-2,e+1,e)}}}let i=new on;return i.setAttribute(`position`,new h(e,3)),i.setAttribute(`uv`,new h(t,2)),i.setAttribute(`normal`,new h(n,3)),i.setIndex(r),[i,new ot(.11,.19,7.1,6,1,!0).translate(0,3.3,0)]}function _h(){let e=document.createElement(`canvas`);e.width=64,e.height=128;let t=e.getContext(`2d`),n=t.createImageData(64,128);for(let e=0;e<128;e++)for(let t=0;t<64;t++){let r=(e,t)=>Math.min(1,Math.min(e,t-1-e)/13),i=r(t,64)*r(e,128);n.data[(e*64+t)*4+3]=150*i*i*(3-2*i)}return t.putImageData(n,0,0),new ut(e)}var eg=2.5,tg=2.2,ng=class{map;level;keep;memo=new Map;two=new Map;constructor(e,t=0,n=6e4){this.map=e,this.level=t,this.keep=n}mix(e,t,n=NaN){let r=0,i=0;for(let a of[16,45]){for(let o of this.map.near(e,t,a)){if(this.map.edges[o.e].st!==this.level||!isNaN(n)&&Math.abs(o.y-n)>tg)continue;let e=Math.max(0,this.map.out(o))+o.d*.12,t=1/(e*e+.25)**2;r+=o.y*t,i+=t}if(i)break}return i?r/i:NaN}raw(e,t){let n=(e+8192)*32768+t+16384,r=this.memo.get(n);if(r!==void 0)return r;let i=this.mix(e*eg,t*eg);return this.memo.size>this.keep&&this.memo.clear(),this.memo.set(n,i),i}split(e,t){let n=Math.floor(e/10),r=Math.floor(t/10),i=(n+8192)*32768+r+16384,a=this.two.get(i);if(a!==void 0)return a;let o=1e9,s=-1e9;for(let e of this.map.near(n*10+5,r*10+5,24))this.map.edges[e.e].st===this.level&&(o=Math.min(o,e.y),s=Math.max(s,e.y));let c=s-o>tg;return this.two.size>this.keep&&this.two.clear(),this.two.set(i,c),c}past(e,t,n){let r=this.map.edges[e.e],i=e.s<.05,a=e.s>r.len-.05;if(!i&&!a)return!1;let o=this.map.at[i?r.a:r.b].map(e=>this.map.edges[e].st),s=o.includes(2),c=o.includes(1);if(!s&&!c)return!1;let l=this.map.pose(e.e*2,e.s);return((t-e.x)*l.fx+(n-e.z)*l.fz)*(i?-1:1)>.2&&this.map.near(t,n,12).some(t=>this.map.edges[t.e].st===0&&(s&&t.y>e.y+3.5||c&&t.y<e.y-3.5)&&this.map.out(t)<2.5)}own(e,t,n,r=NaN,i=NaN){let a=this.map.edges,o=this.map.near(e,t,14).filter(e=>a[e.e].st===this.level&&(isNaN(r)||Math.abs(e.y-r)<=tg));if(o.length<2)return n;let s=e=>e.s<.05?a[e.e].a:e.s>a[e.e].len-.05?a[e.e].b:-1;if((o=o.filter(e=>{let t=s(e);return t<0||!o.some(n=>n.e!==e.e&&s(n)!==t&&(a[n.e].a===t||a[n.e].b===t))})).length<2)return n;let c=-1,l=o.map(e=>{let t=this.map.outMeasured(e);return isNaN(t)?this.map.out(e):t});l.forEach((e,t)=>{(c<0||e<l[c])&&(c=t)}),this.level&&!isNaN(i)&&l[c]<0&&l.forEach((e,t)=>{e<0&&Math.abs(o[t].y-i)<Math.abs(o[c].y-i)-.2&&(c=t)});let u=o[c],d=l[c],f=a[u.e];if(d>5)return n;let p=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},m=1,h=0,g=9,_=u.y;return o.forEach((e,t)=>{if(t===c)return;let n=a[e.e],r=p((Math.abs(e.y-u.y)-.15)/.3),i=Math.min(n.a===f.a||n.b===f.a?u.s:99,n.a===f.b||n.b===f.b?f.len-u.s:99);l[t]<4&&!isNaN(this.map.outMeasured(u))&&!isNaN(this.map.outMeasured(e))?l[t]<g&&(g=l[t],_=e.y):m=Math.min(m,p((l[t]-d-.5)/1.2)),m=Math.min(m,1-r*(1-p((i-3)/9))),h=Math.max(h,p((6-l[t])/3)*r)}),n+((d<=0?u.y:u.y+(_-u.y)*d/(d+Math.max(.01,g)))-n)*p((5-d)/2)*m*h}at(e,t,n=NaN){if(this.split(e,t)){let r=1e9,i=NaN;for(let a of this.map.near(e,t,16)){if(this.map.edges[a.e].st!==this.level)continue;let o=Math.max(0,this.map.out(a))+a.d*.12+(isNaN(n)?0:Math.abs(a.y-n)*4)+(this.level===0&&this.past(a,e,t)?6:0);o<r&&(r=o,i=a.y)}if(!isNaN(i))return this.own(e,t,this.mix(e,t,i),i,n)}let r=Math.floor(e/eg),i=Math.floor(t/eg),a=e/eg-r,o=t/eg-i,s=0,c=0,l=1e9,u=-1e9;for(let[e,t,n]of[[r,i,(1-a)*(1-o)],[r+1,i,a*(1-o)],[r,i+1,(1-a)*o],[r+1,i+1,a*o]]){if(n<1e-6)continue;let r=this.raw(e,t);isNaN(r)||(s+=r*n,c+=n,l=Math.min(l,r),u=Math.max(u,r))}return u-l>1.6?this.mix(e,t):c?this.own(e,t,s/c,NaN,n):NaN}},rg=new B;function ig(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;rg.copy(t),rg[r]=0,rg.normalize();let l=.5*o/(o+s),u=1-rg.angleTo(e)/c;return Math.sign(rg[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ag=class e extends _n{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new B,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ig(m,c,`z`,`y`,i,n),f[a+1]=1-ig(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ig(m,c,`z`,`y`,i,n),f[a+1]=1-ig(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ig(m,c,`x`,`z`,i,e),f[a+1]=ig(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ig(m,c,`x`,`z`,i,e),f[a+1]=1-ig(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ig(m,c,`x`,`y`,i,e),f[a+1]=1-ig(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ig(m,c,`x`,`y`,i,e),f[a+1]=1-ig(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Q=function(e){return e[e.root=0]=`root`,e[e.chest=1]=`chest`,e[e.head=2]=`head`,e[e.armL=3]=`armL`,e[e.armR=4]=`armR`,e[e.foreL=5]=`foreL`,e[e.foreR=6]=`foreR`,e[e.handL=7]=`handL`,e[e.handR=8]=`handR`,e[e.thighL=9]=`thighL`,e[e.thighR=10]=`thighR`,e[e.shinL=11]=`shinL`,e[e.shinR=12]=`shinR`,e[e.footL=13]=`footL`,e[e.footR=14]=`footR`,e}({}),og=51,sg=()=>new Float32Array(180),cg=class{most;mesh=null;cast=[];parents=[];data;tex;geo=[];shown;constructor(e){this.most=e,this.data=new Float32Array(og*e*4),this.tex=new i(this.data,og,e,E,b),this.shown=new Int16Array(e).fill(-1)}async load(e){let t=await fetch(e+`people.bin`);if(!t.ok)return;let n=await new Response(t.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer(),r=new DataView(n),i=r.getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,i))),o=4+i,s=new Uint16Array(n,o+a.corners*24,a.indices),c=await new tt().loadAsync(e+`people.webp`);c.flipY=!1,c.colorSpace=g,c.anisotropy=4;let l=a.cast.map(e=>e.lod.map(([e,t,n])=>{let i=new Map,a=new Uint16Array(t),c=[];for(let r=0;r<t;r++){let t=s[e+r],o=i.get(t);o===void 0&&(o=c.length,i.set(t,o),c.push(n+t)),a[r]=o}let l=new Float32Array(c.length*3),u=new Int8Array(c.length*3),d=new Uint16Array(c.length*2),f=new Uint8Array(c.length*4),p=new Uint8Array(c.length*4),m=new Uint8Array(c.length);c.forEach((e,t)=>{let n=o+e*24;for(let e=0;e<3;e++)l[t*3+e]=r.getInt16(n+e*2,!0)/3e4,u[t*3+e]=r.getInt8(n+8+e);m[t]=r.getUint8(n+6);for(let e=0;e<2;e++)d[t*2+e]=r.getUint16(n+12+e*2,!0);for(let e=0;e<4;e++)f[t*4+e]=r.getUint8(n+16+e),p[t*4+e]=r.getUint8(n+20+e)});let h=new on;for(let[e,t,n,r]of[[`position`,l,3,!1],[`normal`,u,3,!0],[`uv`,d,2,!0],[`joint`,f,4,!1],[`pull`,p,4,!0],[`part`,m,1,!1]])h.setAttribute(e,new R(t,n,r));return h.setIndex(new R(a,1)),h})),u=l.flat(),d=new lr({map:c,alphaTest:.42,side:2}),f={value:this.tex};d.onBeforeCompile=e=>{e.uniforms.poses=f,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform highp sampler2D poses; attribute vec4 joint; attribute vec4 pull; attribute float part; varying vec4 vTint; varying vec3 vRest;
mat4 poseOf( const in int who, const in int j ) { vec4 a = texelFetch( poses, ivec2( j * 3, who ), 0 ), b = texelFetch( poses, ivec2( j * 3 + 1, who ), 0 ), c = texelFetch( poses, ivec2( j * 3 + 2, who ), 0 ); return mat4( a.x, b.x, c.x, 0., a.y, b.y, c.y, 0., a.z, b.z, c.z, 0., a.w, b.w, c.w, 1. ); }`).replace(`#include <batching_vertex>`,`int who = int( getIndirectIndex( gl_DrawID ) ); mat4 batchingMatrix = poseOf( who, int( joint.x ) ) * pull.x + poseOf( who, int( joint.y ) ) * pull.y; if ( pull.z > 0. ) batchingMatrix += poseOf( who, int( joint.z ) ) * pull.z; if ( pull.w > 0. ) batchingMatrix += poseOf( who, int( joint.w ) ) * pull.w; vTint = texelFetch( poses, ivec2( 45 + int( part ), who ), 0 ); vRest = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vTint; varying vec3 vRest; float grain( vec3 p ) { vec3 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f ); vec4 h = vec4( 0., 57., 113., 170. ); float n = dot( i, vec3( 1., 57., 113. ) ); vec4 a = fract( sin( n + h ) * 43758.5453 ), b = fract( sin( n + h + 1. ) * 43758.5453 ); vec4 c = mix( a, b, f.x ); return mix( mix( c.x, c.y, f.y ), mix( c.z, c.w, f.y ), f.z ); }`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= vTint.rgb; if ( vTint.a > 0. ) { float g = grain( vRest * 14. ) * .65 + grain( vRest * 37. ) * .35; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .13, .004, .004 ), smoothstep( 1. - vTint.a, 1.12 - vTint.a, g ) * .94 ); }`)};let p=new U(this.most,u.reduce((e,t)=>e+t.attributes.position.count,0),u.reduce((e,t)=>e+t.index.count,0),d);p.frustumCulled=!1,p.perObjectFrustumCulled=!1,p.sortObjects=!1,this.geo=l.map(e=>e.map(e=>p.addGeometry(e)));for(let e=0;e<this.most;e++)p.addInstance(this.geo[0][0]),p.setVisibleAt(e,!1);this.cast=a.cast,this.parents=a.parents,this.mesh=p}tint(e,t,n){let r=(e*og+45)*4;for(let e=0;e<6;e++)t[e].toArray(this.data,r+e*4),this.data[r+e*4+3]=e===5?n*.3:n}show(e,t,n,r){let i=this.mesh,a=this.geo[t][n];this.shown[e]!==a&&(this.shown[e]<0&&i.setVisibleAt(e,!0),i.setGeometryIdAt(e,a),this.shown[e]=a),this.data.set(r,e*og*4)}hide(e){this.shown[e]<0||(this.mesh.setVisibleAt(e,!1),this.shown[e]=-1)}sent(){this.tex.needsUpdate=!0}},lg=new Float32Array(12);function ug(e,t,n,r,i,a,o,s,c,l){for(let u=0;u<15;u++){let[d,f,p]=t.joints[u],m=n[u],h=r[u*3],g=r[u*3+1]-(u?0:s),_=r[u*3+2],v=Math.cos(h),y=Math.sin(h),b=Math.cos(g),x=Math.sin(g),S=Math.cos(_),C=Math.sin(_),w=b*S+x*y*C,T=-b*C+x*y*S,E=x*v,D=v*C,O=v*S,k=-y,A=-x*S+b*y*C,j=x*C+b*y*S,ee=b*v,te=u*12;if(m<0){let t=c*l;for(let[n,r,s,l]of[[0,0,1,i],[4,1,1,a+f*c],[8,2,1,o]]){let i=r===0?[w,T,E]:r===1?[D,O,k]:[A,j,ee];e[te+n]=i[0]*t,e[te+n+1]=i[1]*c,e[te+n+2]=i[2]*t,e[te+n+3]=l-(e[te+n]*d+e[te+n+1]*f+e[te+n+2]*p)}continue}lg[0]=w,lg[1]=T,lg[2]=E,lg[3]=d-(w*d+T*f+E*p),lg[4]=D,lg[5]=O,lg[6]=k,lg[7]=f-(D*d+O*f+k*p),lg[8]=A,lg[9]=j,lg[10]=ee,lg[11]=p-(A*d+j*f+ee*p);let M=m*12;for(let t=0;t<12;t+=4){let n=e[M+t],r=e[M+t+1],i=e[M+t+2];for(let a=0;a<4;a++)e[te+t+a]=n*lg[a]+r*lg[4+a]+i*lg[8+a]+(a===3?e[M+t+3]:0)}}return e}var dg=(e,t,n,r,i=0)=>{let a=t*12;for(let t=0;t<3;t++)r[i+t]=e[a+t*4]*n[0]+e[a+t*4+1]*n[1]+e[a+t*4+2]*n[2]+e[a+t*4+3]},fg=e=>Math.min(1.35,.42+.3*e),pg=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e),mg=.045,hg=-.1;function gg(e,t,n,r,i){let a=Math.min(1.1,r/.8),o=Math.cos(n),s=Math.sin(n);e.fill(0),e[1]=-.07*a*o,e[4]=.15*a*o,e[3]=-.03-i*.16,e[2]=.025*a*s,e[5]=-.03*a*s,e[6]=.02+i*.12,e[7]=-.08*a*o;let c=.62-.27*i,l=r*c*(.42-.02*i),u=.003+r*(.02+i*.02)+r*.017*Math.cos(n*2);for(let o of[0,1]){let s=((n/(Math.PI*2)+o*.5)%1+1)%1,d=t.joints[9+o],f=t.joints[11+o],p=t.joints[13+o],m=Math.hypot(d[1]-f[1],d[2]-f[2]),h=Math.hypot(f[1]-p[1],f[2]-p[2]),g=.24*(1-i*.7),_=-.85-i*.2,v=(s-c)/(1-c),y=s<c?g*(1-pg(s/(c*.2)))+_*pg((s-c*.62)/(c*.38))**1.4:_*(1-pg((v-.08)/.66))+g*pg((v-.5)/.5),b=(e,t,n)=>{let r=e>0?mg:hg,i=Math.cos(e),a=Math.sin(e),o=p[1],s=p[2]-r;return[t+r+a*o+i*s,n+i*o-a*s]},x,S;if(s<c)[x,S]=b(y,-l+r*s,0);else{let e=-l+r*c,t=-l,n=r*(1-c),a=2*v**3-3*v*v+1,o=v**3-2*v*v+v,s=1-a,u=v**3-v*v;[x,S]=b(y,a*e+o*n+s*t+u*n,(.035+i*.09)*Math.sin(Math.PI*v**.75)**2)}let C=d[1]-u-S,w=x-d[2],T=Math.min(Math.hypot(C,w),(m+h)*.9995),E=Math.atan2(-w,C),D=Math.acos(Math.max(-1,Math.min(1,(m*m+T*T-h*h)/(2*m*T)))),O=Math.acos(Math.max(-1,Math.min(1,(m*m+h*h-T*T)/(2*m*h)))),k=Math.atan2(d[2]-f[2],d[1]-f[1]),A=Math.atan2(f[2]-p[2],f[1]-p[1]),j=E+D,ee=j-(Math.PI-O);e[(9+o)*3]=j-k,e[(11+o)*3]=ee-A-(j-k),e[(13+o)*3]=y-(ee-A);let te=Math.cos(s*Math.PI*2);e[(3+o)*3]=-(.36+i*.35)*a*te+i*.1,e[(5+o)*3]=.22+.16*a*Math.max(0,-te)+i*1.25,e[(3+o)*3+2]=(o?1:-1)*i*.1}}function _g(e,t,n,r){e.fill(0);let i=r?1:-1,a=Math.sin(t*.9)*.012,o=Math.sin(t*.23)*.5+.5;e[2]=.035*i*o,e[5]=-.05*i*o,e[3]=a;for(let t of[0,1]){let n=t===1===r;e[(9+t)*3+2]=-.035*i*o,e[(9+t)*3]=n?.1*o:0,e[(11+t)*3]=n?-.2*o:-.02,e[(13+t)*3]=n?.1*o:.02,e[(3+t)*3]=.03+a,e[(5+t)*3]=.2}n?(e[12]=.3,e[18]=1.75,e[19]=.35,e[6]=-.34,e[7]=-.12):e[7]=Math.sin(t*.31)*.45}var e_=[0,0,0];function t_(e,t){let n=1e9;for(let r of[0,1]){let i=t.joints[13+r];for(let t of[.045,-.115])dg(e,13+r,[i[0],0,t],e_),n=Math.min(n,e_[1])}return n}var n_=e=>.05+e*.42,r_=e=>Math.atan2(Math.sin(e),Math.cos(e));function i_(e,t,n,r,i,a=1e9){let o=r_(t-e.h);e.h+=o*Math.min(1,i*r);let s=Math.min(a,n*i*Math.max(0,Math.cos(r_(t-e.h))));return e.x+=Math.sin(e.h)*s,e.z-=Math.cos(e.h)*s,e.step+=s*Math.PI*2/(fg(e.v+(3.4-e.v)*e.run)*e.tall),s}function a_(e,t,n){let r=e.x-t.x,i=e.z-t.z,a=r*t.fx+i*t.fz,o=i*t.fx-r*t.fz,s=Math.abs(t.v),c=a*(Math.sign(t.v)||1),l=Math.abs(o);if(l<1.12&&Math.abs(a)<2.45&&s>2.2)return`hit`;let u=s<=2.2,d=u?l<1.3&&Math.abs(a)<2.85+s:c>-2.45&&l<1.6&&(c-2.45)/s<e.wake;if(!e.dash){if(!d)return u&&l<1.75&&Math.abs(a)<3&&e.to?`wait`:(e.to=0,``);if(e.slow&&s>5)return`freeze`;e.to=o<0?-1:1,e.dash=.8,e.stand=0}else if(l>(u?1.5:1.95)||c<-2.45-.6||u&&Math.abs(a)>3.6500000000000004)return e.dash=0,``;return e.dash=Math.min(u?1.7:3.4,e.dash+n*7),e.run+=(+!u-e.run)*Math.min(1,n*10),i_(e,Math.atan2(-t.fz*e.to,-t.fx*e.to),e.dash,14,n),`dash`}var o_=15,s_=[[0,1,1],[1,2,1],[1,3,1],[1,4,1],[3,4,1],[0,3,1],[0,4,1],[0,9,1],[0,10,1],[9,10,1],[9,3,1],[10,4,1],[9,4,1],[10,3,1],[1,9,1],[1,10,1],[3,5,1],[5,7,1],[4,6,1],[6,8,1],[9,11,1],[11,13,1],[10,12,1],[12,14,1],[3,7,.45],[4,8,.45],[9,13,.5],[10,14,.5],[2,3,.85],[2,4,.85],[2,0,.82],[11,12,.6],[11,1,.5],[12,1,.5]],c_=[.12,.1,.09,.08,.08,.05,.05,.04,.04,.1,.1,.07,.07,.05,.05],l_={3:Q.armL,4:Q.armR,5:Q.foreL,6:Q.foreR,7:Q.handL,8:Q.handR,9:Q.thighL,10:Q.thighR,11:Q.shinL,12:Q.shinR,13:Q.footL,14:Q.footR,0:Q.root,1:Q.head},u_=[[0,9,10],[1,3,4],[2],[3,5],[4,6],[5,7],[6,8],[7],[8],[9,11],[10,12],[11,13],[12,14],[13],[14]],d_=new B,f_=new B,p_=new B,m_=new B,h_=new hr,g_=new hr,__=new ht,e1=9.81,t1=class{cast;tall;wide;p=new Float64Array(45);o=new Float64Array(45);len;flat=new Float32Array(o_);still=0;age=0;hard=0;left=0;ground=new Float64Array(o_);look=0;rest;constructor(e,t,n,r,i,a,o){this.cast=e,this.tall=t,this.wide=n;let s=(e,t,n)=>dg(r,e,t,this.p,n*3),c=e.joints;this.rest=Array.from({length:o_},(e,t)=>t===2?[c[Q.head][0],.97,c[Q.head][2]-.01]:[...c[l_[t]]]);for(let e=0;e<o_;e++)s(e===2?Q.head:l_[e],this.rest[e],e);this.len=s_.map(([e,t])=>Math.hypot(...[0,1,2].map(n=>this.p[e*3+n]-this.p[t*3+n]))),s_.forEach(([e,n,r],i)=>{r<1&&(this.len[i]=Math.hypot(...[0,1,2].map(r=>(this.rest[e][r]-this.rest[n][r])*t)))});let l=o?o.v:0,u=Math.abs(l),d=this.p[40];for(let e=0;e<o_;e++){let t=this.p[e*3+1]-d,n=o?t<.95?1:.5:0,r=[i*(1-n)+(o?o.fx*l*n:0)+(Math.random()-.5)*.8,o?.9+u*(.1+Math.random()*.03):0,a*(1-n)+(o?o.fz*l*n:0)+(Math.random()-.5)*.8];for(let t=0;t<3;t++)this.o[e*3+t]=this.p[e*3+t]-r[t]/120}}get x(){return this.p[0]}get y(){return this.p[1]}get z(){return this.p[2]}speed(){let e=0;for(let t of[0,1,2])e+=Math.hypot(this.p[t*3]-this.o[t*3],this.p[t*3+1]-this.o[t*3+1],this.p[t*3+2]-this.o[t*3+2])*40;return e}floorAt(e){return this.ground[e]}update(e,t,n,r){this.age+=e;let{p:i,o:a}=this;if(this.still>1.2&&(!r||Math.hypot(r.x-i[0],r.z-i[2])>4))return;if(this.look-=e,this.look<=0){this.look=.05;for(let e=0;e<o_;e++){let n=t(i[e*3],i[e*3+2],i[e*3+1]);this.ground[e]=n??-1e3}}let o=1/120;for(this.left=Math.min(.08,this.left+e);this.left>=o;){this.left-=o;for(let e=0;e<o_;e++)for(let t=0;t<3;t++){let n=e*3+t,r=(i[n]-a[n])*.9985;a[n]=i[n],i[n]+=r-(t===1?e1*o*o:0)}for(let e=0;e<7;e++)for(let e=0;e<s_.length;e++){let[t,n,r]=s_[e],a=i[n*3]-i[t*3],o=i[n*3+1]-i[t*3+1],s=i[n*3+2]-i[t*3+2],c=Math.hypot(a,o,s)||1e-6,l=this.len[e]*r;if(r<1&&c>l)continue;let u=(c-l)/c*.5;i[t*3]+=a*u,i[t*3+1]+=o*u,i[t*3+2]+=s*u,i[n*3]-=a*u,i[n*3+1]-=o*u,i[n*3+2]-=s*u}for(let e=0;e<o_;e++){let t=e*3;r&&this.meet(t,r,o);let n=c_[e]*(1-this.flat[e]*.75),s=this.ground[e]+n;if(i[t+1]<s){let e=(a[t+1]-i[t+1])/o;e>this.hard&&(this.hard=e),i[t+1]=s,a[t+1]=s+(i[t+1]-a[t+1])*.12;let n=i[t]-a[t],r=i[t+2]-a[t+2],c=Math.hypot(n,r),l=c>1e-9?Math.max(0,1-Math.max(7.5*o*o,e*.25*o)/c):0;a[t]=i[t]-n*l,a[t+2]=i[t+2]-r*l}}}for(let e of[0,2,11,12]){let t=e*3,r=n(i[t],i[t+2],i[t+1]);if(!r)continue;i[t]-=r.x*r.g,i[t+2]-=r.z*r.g;let s=(i[t]-a[t])*r.x+(i[t+2]-a[t+2])*r.z;if(s>0){this.hard=Math.max(this.hard,s/o);for(let e=0;e<o_;e++)a[e*3]+=r.x*s*.8,a[e*3+2]+=r.z*s*.8}}this.still=this.speed()<.35?this.still+e:0}meet(e,t,n){let{p:r,o:i}=this,a=r[e]-t.x,o=r[e+2]-t.z,s=a*t.fx+o*t.fz,c=o*t.fx-a*t.fz,l=r[e+1]-t.y;if(Math.abs(c)>.92||Math.abs(s)>2.3||l<.24)return;let u=s>1.05?.78+(2.3-s)*.12:s>.35?.95+(1.05-s)*.65:s>-1.7?1.42:1;if(l>u)return;let d=2.3-s,f=s+2.3,p=.92-Math.abs(c),m=u-l,h=Math.min(d,f,p,m),g=0,_=0,v=0;if(h===m)_=1;else if(h===p){let e=Math.sign(c);g=-t.fz*e,v=t.fx*e}else{let e=h===d?1:-1;g=t.fx*e,v=t.fz*e}r[e]+=g*h,r[e+1]+=_*h,r[e+2]+=v*h;let y=t.fx*t.v*n,b=t.fz*t.v*n,x=r[e]-i[e]-g*h-y,S=r[e+1]-i[e+1]-_*h,C=r[e+2]-i[e+2]-v*h-b,w=-(x*g+S*_+C*v),T=w>0?w*1.15:0,E=.985;i[e]=r[e]-y-(x+g*T)*E,i[e+1]=r[e+1]-(S+_*T)*E,i[e+2]=r[e+2]-b-(C+v*T)*E}wheel(e,t,n,r,i){let a=0;for(let o=0;o<o_;o++){let s=this.p[o*3]-e,c=this.p[o*3+2]-t;this.flat[o]>=1||this.p[o*3+1]-n>.5||Math.abs(s*r+c*i)>.26||Math.abs(c*r-s*i)>.2||(this.flat[o]=1,a+=o<3?2:1)}return a&&(this.still=0),a}frame(e,t,n){return f_.copy(t).normalize(),d_.copy(n).addScaledVector(f_,-n.dot(f_)).normalize(),p_.crossVectors(d_,f_),e.setFromRotationMatrix(__.makeBasis(d_,f_,p_))}v(e,t){return t.fromArray(this.p,e*3)}pose(e){let t=(e,t)=>new B(this.p[t*3]-this.p[e*3],this.p[t*3+1]-this.p[e*3+1],this.p[t*3+2]-this.p[e*3+2]),n=(e,t)=>m_.set(this.rest[t][0]-this.rest[e][0],this.rest[t][1]-this.rest[e][1],this.rest[t][2]-this.rest[e][2]).normalize(),r=this.tall*this.wide,i=(t,n,i,a=r)=>{__.makeRotationFromQuaternion(n);let o=__.elements,s=this.rest[i],c=t*12,l=1,u=0;for(let e of u_[t])l=Math.min(l,1-this.flat[e]*.72),u=Math.max(u||-1e9,this.ground[e]);for(let t=0;t<3;t++){let n=o[t]*a,r=o[4+t]*this.tall,d=o[8+t]*a,f=this.p[i*3+t]-(n*s[0]+r*s[1]+d*s[2]),p=1;t===1&&l<1&&(p=l,f=u+.02+(f-u)*l),e[c+t*4]=n*p,e[c+t*4+1]=r*p,e[c+t*4+2]=d*p,e[c+t*4+3]=f}},a=new hr,o=new hr;this.frame(o,t(0,1),t(9,10)),this.frame(a,t(0,1),t(3,4)),i(Q.root,o,0);{let t=this.cast.joints[Q.chest],n=[0,0,0];dg(e,Q.root,t,n);let r=this.rest[0],o=[this.p[0],this.p[1],this.p[2]];this.rest[0]=t,this.p[0]=n[0],this.p[1]=n[1],this.p[2]=n[2],i(Q.chest,a,0),this.rest[0]=r,this.p[0]=o[0],this.p[1]=o[1],this.p[2]=o[2]}let s=(e,r,a,o)=>{let s=new hr().copy(o),c=t(r,a).normalize(),l=n(r,a).applyQuaternion(o);return s.premultiply(g_.setFromUnitVectors(l,c)),i(e,s,r),s};s(Q.head,1,2,a);for(let e of[0,1]){let t=s(Q.armL+e,3+e,5+e,a),n=s(Q.foreL+e,5+e,7+e,t);i(Q.handL+e,n,7+e);let r=s(Q.thighL+e,9+e,11+e,o),c=s(Q.shinL+e,11+e,13+e,r);i(Q.footL+e,c,13+e)}return e}spot(e,t=new B){return this.v(e,t)}},n1=220,r1=260,i1=class{floor;group=new he;on=!0;m;look;list=Array.from({length:n1},()=>({x:0,y:0,z:0,a:0,w:0,l:0,to:0,live:!1,pool:!1}));next=0;any=!1;drops;d=Array.from({length:r1},()=>({x:0,y:-1e4,z:0,vx:0,vy:0,vz:0,on:!1}));nd=0;flying=!1;wet=[0,0,0,0];lx=[0,0,0,0];lz=[0,0,0,0];constructor(e){this.floor=e;let t=document.createElement(`canvas`);t.width=512,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#fff`;for(let e=0;e<3;e++){let t=e*128+64;n.beginPath();for(let r=0;r<=40;r++){let i=r/40*Math.PI*2,a=128*(.2+.05*Math.sin(i*3+e*2)+.035*Math.sin(i*7+e)+.02*Math.sin(i*13+e*5));n.lineTo(t+Math.cos(i)*a,64+Math.sin(i)*a)}n.fill();for(let e=0;e<46;e++){let e=Math.random()*6.28,r=128*(.2+Math.random()**1.4*.26),i=(1-r/128*1.9)*7*Math.random()+.8;n.save(),n.translate(t+Math.cos(e)*r,64+Math.sin(e)*r),n.rotate(e),n.beginPath(),n.ellipse(0,0,i*1.8,i,0,0,7),n.fill(),n.restore()}}for(let e=0;e<8;e++)for(let t=0;t<5;t++)n.globalAlpha=.55+Math.random()*.45,n.fillRect(396+t*22,e*16+t%2*5,16,10);let r=new ut(t);r.anisotropy=4;let i=new N(1,1).rotateX(-Math.PI/2);this.look=new _(new Float32Array(440),2),i.setAttribute(`look`,this.look);let a=new lr({color:4851206,alphaMap:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8});a.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 look; varying float vFade;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vAlphaMapUv.x = ( vAlphaMapUv.x + look.x ) * .25; vFade = look.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vFade;`).replace(`#include <alphamap_fragment>`,`#include <alphamap_fragment>
diffuseColor.a *= vFade;`)},this.m=new w(i,a,n1),this.m.frustumCulled=!1,this.m.count=n1,this.m.visible=!1,this.m.renderOrder=2;let o=new ht().makeScale(0,0,0);for(let e=0;e<n1;e++)this.m.setMatrixAt(e,o);let s=new on;s.setAttribute(`position`,new R(new Float32Array(r1*3).fill(-1e4),3).setUsage(nn)),this.drops=new S(s,new k({color:5637895,size:.055})),this.drops.frustumCulled=!1,this.drops.visible=!1,this.group.add(this.m,this.drops)}clear(){for(let e of this.list)e.live=!1,e.w=e.l=e.to=0;for(let e of this.d)e.on=!1,e.y=-1e4;this.wet.fill(0),this.any=this.flying=this.m.visible=this.drops.visible=!1}stain(e,t,n,r,i=r,a=Math.floor(Math.random()*3),o=Math.random()*6.28,s=1,c=.92){if(!this.on)return;let l=this.floor(e,t,n);if(l===null||n-l>2.5)return;let u=this.next;this.next=(this.next+1)%n1,Object.assign(this.list[u],{x:e,y:l+.018+u%9*7e-4,z:t,a:o,w:r,l:s,to:i,live:!0,pool:i>r+.1}),this.look.setXY(u,a,c),this.look.needsUpdate=!0,this.write(u),this.m.visible=this.any=!0}write(e){let t=this.list[e];__.compose(d_.set(t.x,t.y,t.z),h_.setFromAxisAngle(f_.set(0,1,0),t.a),p_.set(t.w,1,t.w*t.l)),this.m.setMatrixAt(e,__),this.m.instanceMatrix.needsUpdate=!0}burst(e,t,n,r,i,a){if(this.on){for(let o=0;o<a;o++){let a=this.d[this.nd=(this.nd+1)%r1],o=Math.random()*6.28,s=Math.random()*2.2;Object.assign(a,{x:e,y:t,z:n,vx:r*(.3+Math.random()*.7)+Math.cos(o)*s,vy:.6+Math.random()*3,vz:i*(.3+Math.random()*.7)+Math.sin(o)*s,on:!0})}this.flying=this.drops.visible=!0}}roll(e,t,n,r,i){!this.any||Math.hypot(t-this.lx[e],n-this.lz[e])<.34||(this.lx[e]=t,this.lz[e]=n,this.list.some(e=>e.live&&e.w>.3&&e.l===1&&Math.hypot(e.x-t,e.z-n)<e.w*.3&&Math.abs(e.y-r)<1)?this.wet[e]=1:this.wet[e]<=.04||(this.stain(t,n,r+.3,.19,.19,3,-i,1.9,this.wet[e]*.8),this.wet[e]*=.955))}soak(e){this.wet[e]=1}update(e){if(this.any&&this.list.forEach((t,n)=>{t.pool&&t.w<t.to&&(t.w=Math.min(t.to,t.w+e*.13*(1.15-t.w/t.to)),this.write(n),t.w>=t.to-.01&&(t.pool=!1))}),!this.flying)return;let t=this.drops.geometry.attributes.position,n=!1;this.d.forEach((r,i)=>{if(r.on){n=!0,r.vy-=e1*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;let t=r.vy<0?this.floor(r.x,r.z,r.y):null;t!==null&&r.y<=t+.02?(r.on=!1,Math.random()<.4&&this.stain(r.x,r.z,r.y+.1,.06+Math.random()*.16),r.y=-1e4):r.y<-50&&(r.on=!1)}t.setXYZ(i,r.x,r.y,r.z)}),t.needsUpdate=!0,n||(this.flying=this.drops.visible=!1)}},a1=190,o1=120,s1=75,c1={off:[0,1],few:[42,16],normal:[100,9],many:[a1,6]},l1=[0xf4f3ef,0xf4f3ef,0xe4e6e8,2500911,3159100,3820131,5992838,9081753,7173476,0xb3a68f,8010554,0xc9b9a6,5204830,0xa9bccb,0xd8b4b4,0xd9c98a],u1=[0xffffff,0xd8d8da,0xc9d0da,0xe8dccb],d1=[3948872,4874112,5927574,7177896,9142643,0xa99c86,2895411,3819104],f1=[2762276,2236190,2762276,3615007,4863268],p1=[9078660,0xb5b3b0,5591631,0xd0cecb],m1=[0xfff4ea,0xffffff,0xf4e4d4,0xe9d2bd],h1=[0xffffff,0xd8d8d8,0xb0a8a0],g1=[1908772,3882821,5325882,3360348,9146258],_1=e=>e[Math.floor(Math.random()*e.length)],e0=e=>e.map(e=>new G(e)),t0=e=>Math.atan2(Math.sin(e),Math.cos(e)),n0=e0(l1),r0=e0(u1),i0=e0(d1),a0=e0(f1),o0=e0(p1),s0=e0(m1),c0=e0(h1),l0=e0(g1),u0=new G(1,1,1),d0=e=>{e.fill(0),e[Q.root*3]=-.5,e[Q.chest*3]=-.35,e[Q.head*3]=.3,e[Q.thighL*3]=1.9,e[Q.shinL*3]=-1.75,e[Q.footL*3]=.35,e[Q.thighR*3]=.55,e[Q.shinR*3]=-1.75,e[Q.footR*3]=-.6,e[Q.armL*3]=.7,e[Q.armR*3]=.5,e[Q.foreL*3]=.5,e[Q.foreR*3]=.7},f0=class{level;map;floor;wall;told;group=new he;all;blood;lines=[];D=new B;wait=0;tick=0;most=c1.few;fresh=!0;cx=1e9;cz=1e9;fig=new cg(a1);bags;shades;nb=0;ns=0;a=new Float32Array(45);m=sg();m2=sg();M=new ht;constructor(e,t,n,r,i,a){this.level=e,this.map=t,this.floor=r,this.wall=i,this.told=a,this.blood=new i1(r),this.bags=new w(new ag(.3,.42,.15,3,.055),new lr,380),this.shades=new w(new N(1,1).rotateX(-Math.PI/2),new ar({map:_h(),transparent:!0,opacity:.8,depthWrite:!1}),a1),this.bags.setColorAt(0,u0);for(let e of[this.bags,this.shades])e.frustumCulled=!1,e.count=0,e.instanceMatrix.setUsage(nn),this.group.add(e);this.group.add(this.blood.group),this.all=Array.from({length:a1},(e,t)=>({l:new Float32Array,i:1,t:0,d:1,v:1,x:1e9,y:0,z:1e9,h:0,off:0,step:t,on:!1,seen:!1,late:0,stand:0,side:0,turn:0,tall:1.7,wide:1,cast:0,col:[],bag:null,phone:!1,left:!1,flee:0,run:0,slow:!1,rag:null,hurt:0,blood:0,bled:!1,rise:0,wake:.5,dash:0,to:0,back:!1})),this.fig.load(n).then(()=>{this.fig.mesh&&this.group.add(this.fig.mesh),this.all.forEach((e,t)=>{this.dress(e),this.fig.tint(t,e.col,0)})}).catch(()=>{})}dress(e){let t=Math.random,n=this.fig.cast;if(!n.length)return e;e.cast=Math.floor(t()*n.length);let r=n[e.cast];return e.tall=(r.sex===`female`?1.52:1.63)+(t()+t())*.085-(r.old>.8?.04:0),e.wide=.95+t()*.11,e.col=[_1(s0),r.plain?_1(n0):_1(r0),e.cast===1||e.cast===6?_1(r0):_1(i0),r.old>.8?_1(o0):r.old>.4&&t()<.4?o0[2]:_1(a0),_1(c0),u0],e.bag=t()<.24&&r.old<.8&&e.cast!==1?_1(l0):null,e.phone=t()<.5,e.left=t()<.5,e.slow=t()<.3,e.wake=n_(t()),e.flee=e.run=e.hurt=e.blood=e.rise=0,e.bled=!1,e.rag=null,this.fig.tint(this.all.indexOf(e),e.col,0),e}get live(){return this.all.reduce((e,t)=>e+ +!!t.on,0)}density(e){this.most=c1[e];let t=this.all.filter(e=>e.on).sort((e,t)=>e.seen===t.seen?Math.hypot(t.x-this.cx,t.z-this.cz)-Math.hypot(e.x-this.cx,e.z-this.cz):e.seen?1:-1);for(let e of t.slice(0,Math.max(0,t.length-this.most[0])))e.on=!1}paths(e){this.lines=e,this.nx=1e9;for(let t of this.all)t.on&&!t.rag&&!e.includes(t.l)&&(t.on=!1)}near=[];nx=1e9;nz=1e9;gather(e,t){this.nx=e,this.nz=t,this.near=[];let n=this.map,r=0;for(let i of this.lines){let a=0;for(let e=2;e<i.length;e+=2)a+=Math.hypot(i[e]-i[e-2],i[e+1]-i[e-1]);if(!(a<40))for(let a=1;a<i.length/2;a++){let o=i[a*2-2],s=i[a*2-1],c=i[a*2],l=i[a*2+1];if(Math.hypot((o+c)/2-e,(s+l)/2-t)>o1)continue;let u=n.near((o+c)/2,(s+l)/2,16)[0],d=u&&n.edges[u.e];d&&((d.sp??0)>=70||d.rt)||(r+=Math.hypot(c-o,l-s),this.near.push({l:i,i:a,to:r,corner:!!d&&(u.s<16&&n.at[d.a].length>2||u.s>d.len-16&&n.at[d.b].length>2)}))}}}put(e,t,n,r){let i=this.near,a=i[i.length-1]?.to;if(!a)return 0;for(let o=0;o<6;o++){let o=Math.random()*a,s=0,c=i.length-1;for(;s<c;){let e=s+c>>1;i[e].to<o?s=e+1:c=e}let{l,i:u,corner:d}=i[s],f=Math.random(),p=l[u*2-2]+(l[u*2]-l[u*2-2])*f,m=l[u*2-1]+(l[u*2+1]-l[u*2-1])*f,h=Math.hypot(p-t,m-n);if(h>o1||h<(this.fresh?8:this.sees(p,m)?s1:32)||this.all.some(e=>e.on&&(e.x-p)**2+(e.z-m)**2<3.2))continue;let g=Math.hypot(l[u*2]-l[u*2-2],l[u*2+1]-l[u*2-1])||1,_=Math.random()<(d?.45:.05)?12+Math.random()*50:0,v=Math.random()<.3&&r>1?Math.random()<.25&&r>2?3:2:1,y=.85+Math.random()*(v>1?.3:.65),b=Math.random()<.5?1:-1,x=_?this.map.near(p,m,16)[0]:void 0,S=x?Math.atan2(x.x-p,-(x.z-m)):Math.random()*6.28,C=0;for(let t of[e,...this.all.filter(t=>!t.on&&t!==e).slice(0,v-1)])this.dress(t),Object.assign(t,{l,i:u,t:Math.max(0,Math.min(1,f+(C===2?.85:C*.12)/g)),d:b,v:y,stand:_,side:v>1?[-.33,.33,0][C]:(Math.random()-.5)*.7,turn:_?S+(v>1?[.7,-.8,0][C]:(Math.random()-.5)*.9):0,x:p,z:m,y:this.level.at(p,m)+.13,on:!0,seen:!1,late:0,off:0,step:Math.random()*6}),t.h=_?t.turn:Math.atan2((l[u*2]-l[u*2-2])*b,-(l[u*2+1]-l[u*2-1])*b),C++;return C}return 0}eye={x:0,z:0,fx:0,fz:-1,wide:1};sees(e,t,n=3){let r=this.eye,i=e-r.x,a=t-r.z,o=i*r.fx+a*r.fz;return o>-n&&Math.abs(a*r.fx-i*r.fz)<Math.max(0,o)*r.wide+n}update(e,t,n,r,i){this.car=i??null;let a=i?this.ram(i):null,o=this.D.set(0,0,-1).applyQuaternion(r.quaternion),s=Math.hypot(o.x,o.z)||1;if(this.eye={x:r.position.x,z:r.position.z,fx:o.x/s,fz:o.z/s,wide:Math.tan(r.fov*Math.PI/360)*r.aspect},this.tick++,this.fig.mesh){if(Math.hypot(t-this.cx,n-this.cz)>40&&(this.fresh=!0,Math.hypot(t-this.cx,n-this.cz)>300)){this.blood.clear();for(let e of this.all)e.rag&&(e.on=!1)}if(this.cx=t,this.cz=n,this.wait-=e,this.wait<0){this.wait=.25,Math.hypot(t-this.nx,n-this.nz)>25&&this.gather(t,n);let e=Math.min(this.most[0],Math.round((this.near[this.near.length-1]?.to??0)/this.most[1]))-this.live,r=e;for(let r of this.all){if(e<=0)break;r.on||(e-=this.put(r,t,n,e))}this.near.length&&(r<=0||e<r)&&(this.fresh=!1)}this.nb=this.ns=0;for(let r=0;r<a1;r++){let i=this.all[r];if(!i.on){this.fig.hide(r);continue}let o=Math.hypot(i.x-t,i.z-n);if(o>135){i.on=!1,i.rag=null,this.fig.hide(r);continue}i.seen=this.sees(i.x,i.z);let s=!i.seen&&Math.hypot(i.x-this.eye.x,i.z-this.eye.z)<32;if(!i.rag&&!i.seen&&!s&&(this.tick+r)%10){i.late+=e,this.fig.hide(r);continue}let c=e+i.late;i.late=0,i.rag?this.down(i,r,c,a):this.walk(i,c),(i.seen||s)&&!isNaN(i.y)?this.draw(i,r,Math.hypot(i.x-this.eye.x,i.z-this.eye.z),o<60,s):this.fig.hide(r)}this.fig.sent(),this.bags.count=this.nb,this.shades.count=this.ns;for(let e of[this.bags.instanceMatrix,this.bags.instanceColor,this.shades.instanceMatrix])e.needsUpdate=!0;if(i&&e){for(let e of[0,1,2,3]){let t=e%2?.77:-.77,n=e<2?1.32:-1.3;this.blood.roll(e,i.x+i.fx*n-i.fz*t,i.z+i.fz*n+i.fx*t,i.y,i.h)}this.blood.update(e)}}}car=null;ram(e){return{x:e.x,y:e.y,z:e.z,fx:e.fx,fz:e.fz,v:e.v}}dodge(e,t,n){let r=this.car;if(!r||!n||Math.abs(r.y-e.y)>2.5)return e.dash=0,!1;let i=a_(e,r,n);if(i===`hit`)return e.dash=0,this.knock(e,t),!0;if(i===`freeze`||i===`wait`)return e.stand=Math.max(e.stand,.3),!1;if(i!==`dash`)return!1;let a=this.level.at(e.x,e.z);return isNaN(a)||(e.y=a+.13),!0}knock(e,t){let n=this.car,r=Math.abs(n.v);this.shape(e),e.rag=new t1(this.fig.cast[e.cast],e.tall,e.wide,this.m,Math.sin(e.h)*e.v,-Math.cos(e.h)*e.v,this.ram(n)),e.hurt=r,e.rise=0,e.bled=!1;let i=e.rag.spot(1);r>6&&(e.blood=Math.min(.62,.1+r*.022),this.fig.tint(t,e.col,this.blood.on?e.blood:0),this.blood.burst(i.x,i.y,i.z,n.fx*n.v*.7,n.fz*n.v*.7,Math.min(70,r*4))),n.struck(r),this.told.hit(r,i.x,i.y,i.z);for(let t of this.all){if(!t.on||t===e||t.rag||Math.hypot(t.x-e.x,t.z-e.z)>28)continue;t.flee=8+Math.random()*9,t.stand=0;let n=t.i*2,r=t.l[n]-t.l[n-2],i=t.l[n+1]-t.l[n-1];t.d=r*(t.x-e.x)+i*(t.z-e.z)>0?1:-1}}down(e,t,n,r){let i=e.rag;if(n){if(e.rise>0)e.rise+=n/2.4,e.rise>=1&&(e.rag=null,e.rise=0,e.flee=10+Math.random()*6,e.slow=!1);else if(i.update(n,this.floor,this.wall,r),e.x=i.x,e.z=i.z,e.y=i.floorAt(0)>-500?i.floorAt(0):i.y,i.y<-30)e.on=!1,e.rag=null;else{if(i.hard>3.5){let t=i.spot(0);this.blood.stain(t.x,t.z,t.y,.12+Math.min(.4,i.hard*.035)),i.hard>6&&(e.hurt=Math.max(e.hurt,i.hard))}if(i.hard=0,r&&Math.abs(r.v)>.3&&Math.hypot(r.x-e.x,r.z-e.z)<4){let n=0;for(let e of[-.77,.77])for(let t of[1.32,-1.3]){let a=r.x+r.fx*t-r.fz*e,o=r.z+r.fz*t+r.fx*e,s=i.wheel(a,o,r.y,r.fx,r.fz);s&&(n+=s,this.blood.soak(+(e>0)+(t>0?0:2)),this.blood.stain(a,o,r.y+.3,.3,.75+Math.random()*.4),this.blood.burst(a,r.y+.12,o,r.fx*r.v*.35,r.fz*r.v*.35,14+s*6))}n&&(e.hurt=99,e.blood=Math.min(.85,Math.max(e.blood,.4)+n*.08),this.fig.tint(t,e.col,this.blood.on?e.blood:0),this.car.over(n),this.told.over(n))}if(!e.bled&&i.still>.3&&e.hurt>8){e.bled=!0;let t=i.spot(0);this.blood.stain(t.x,t.z,t.y,.2,.7+Math.min(.8,e.hurt*.03))}if(i.still>1.4&&e.hurt<=8){let t=i.spot(1),n=i.spot(2);e.h=Math.atan2(t.x-n.x,-(t.z-n.z)),e.rise=.001}}}}walk(e,t){if(this.dodge(e,this.all.indexOf(e),t))return;e.flee=Math.max(0,e.flee-t),e.run+=(+(e.flee>0)-e.run)*Math.min(1,t*3);let n=e.l;e.stand>0&&(e.stand-=t,e.step+=t*.8);{let r=e.i*2,i=n[r]-n[r-2],a=n[r+1]-n[r-1],o=Math.hypot(i,a)||.01,s=n[r-2]+i*e.t-a/o*e.side-e.x,c=n[r-1]+a*e.t+i/o*e.side-e.z,l=Math.hypot(s,c),u=e.v+(3.4-e.v)*e.run;if(e.back=e.seen&&l<80&&l>(e.back?.3:.6+u*.3),e.back){if(e.stand<=0){i_(e,Math.atan2(s,-c),u,7,t,l),e.off=0;let n=this.level.at(e.x,e.z);isNaN(n)||(e.y=n+.13)}return}}let r=e.stand>0?0:(e.v+(3.4-e.v)*e.run)*(e.run>.3?1:Math.max(0,Math.cos(e.off))**2),i=e.x,a=e.z,o=n[e.i*2-2],s=n[e.i*2-1],c=n[e.i*2],l=n[e.i*2+1],u=Math.hypot(c-o,l-s)||.01;if(e.t+=e.d*r*t/u,e.t>1||e.t<0){let t=e.i+e.d;t<1||t>=n.length/2?(e.d=-e.d,e.t=Math.max(0,Math.min(1,e.t))):(e.i=t,e.t=e.d>0?0:1,o=n[t*2-2],s=n[t*2-1],c=n[t*2],l=n[t*2+1],u=Math.hypot(c-o,l-s)||.01)}let d=(c-o)/u,f=(l-s)/u,p=o+(c-o)*e.t-f*e.side,m=s+(l-s)*e.t+d*e.side,h=Math.hypot(p-e.x,m-e.z),g=e.flee>0?Math.min(1,t*Math.min(5,4.5/(h||1))):h>3?Math.min(1,t*3/h+ +!e.seen):Math.min(1,t*5);e.x+=(p-e.x)*g,e.z+=(m-e.z)*g;let _=this.level.at(e.x,e.z);isNaN(_)||(e.y=_+.13),e.off=t0((e.stand>0?e.turn:Math.atan2(d*e.d,-f*e.d))-e.h),e.h+=e.off*Math.min(1,t*5),e.stand<=0&&(e.step+=Math.min(t*5,Math.max(0,(e.x-i)*Math.sin(e.h)-(e.z-a)*Math.cos(e.h)))*Math.PI*2/(fg(e.v+(3.4-e.v)*e.run)*e.tall))}shape(e){let t=this.fig.cast[e.cast],n=this.a;e.stand>0&&e.run<.1?_g(n,e.step,e.phone,e.left):gg(n,t,e.step,fg(e.v+(3.4-e.v)*e.run),e.run),ug(this.m,t,this.fig.parents,n,e.x,e.y,e.z,e.h,e.tall,e.wide);let r=e.y-t_(this.m,t)+e.run*.02;for(let e=7;e<this.m.length;e+=12)this.m[e]+=r}mix(e,t,n){let r=this.fig.cast[e.cast],i=new ht,a=new hr,o=new hr,s=(e,t,n)=>{let r=Math.hypot(e[t],e[t+4],e[t+8])||1,a=Math.hypot(e[t+1],e[t+5],e[t+9])||1;i.set(e[t]/r,e[t+1]/a,e[t+2]/r,0,e[t+4]/r,e[t+5]/a,e[t+6]/r,0,e[t+8]/r,e[t+9]/a,e[t+10]/r,0,0,0,0,1),n.setFromRotationMatrix(i)},c=e.tall*e.wide;for(let l=0;l<15;l++){let u=l*12,d=r.joints[l];s(this.m,u,a),s(t,u,o);let f=[0,4,8].map(e=>{let r=t=>t[u+e]*d[0]+t[u+e+1]*d[1]+t[u+e+2]*d[2]+t[u+e+3];return r(this.m)+(r(t)-r(this.m))*n}),p=i.makeRotationFromQuaternion(a.slerp(o,n)).elements;for(let t=0;t<3;t++){let n=p[t]*c,r=p[4+t]*e.tall,i=p[8+t]*c;this.m.set([n,r,i,f[t]-n*d[0]-r*d[1]-i*d[2]],u+t*4)}}}draw(e,t,n,r,i){if(e.rag){if(e.rag.pose(this.m),e.rise>0){let t=this.fig.cast[e.cast],n=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e),r=n=>{n(this.a),ug(this.m2,t,this.fig.parents,this.a,e.x,e.y,e.z,e.h,e.tall,e.wide);let r=e.y-t_(this.m2,t);for(let e=7;e<this.m2.length;e+=12)this.m2[e]+=r};r(d0),this.mix(e,this.m2,n(e.rise/.5)),e.rise>.5&&(r(t=>_g(t,e.step,!1,e.left)),this.mix(e,this.m2,n((e.rise-.5)/.5)))}}else this.shape(e);this.fig.show(t,e.cast,n<13&&!i?0:n<45?1:2,this.m);let a=Q.chest*12,o=this.m;if(e.bag){let t=.735,n=.078;this.M.set(o[a],o[a+1],o[a+2],o[a+1]*t+o[a+2]*n+o[a+3],o[a+4],o[a+5],o[a+6],o[a+5]*t+o[a+6]*n+o[a+7],o[a+8],o[a+9],o[a+10],o[a+9]*t+o[a+10]*n+o[a+11],0,0,0,1).scale(this.D.set(.55,.55,.55)),this.bags.setMatrixAt(this.nb,this.M),this.bags.setColorAt(this.nb++,e.bag)}if(e.phone&&e.stand>0&&e.run<.1&&!e.rag&&n<30){let t=Q.handR*12,n=this.fig.cast[e.cast].joints[Q.handR],r=n[1]-.055,i=n[2]-.022,a=n[0];this.M.set(o[t],o[t+1],o[t+2],o[t]*a+o[t+1]*r+o[t+2]*i+o[t+3],o[t+4],o[t+5],o[t+6],o[t+4]*a+o[t+5]*r+o[t+6]*i+o[t+7],o[t+8],o[t+9],o[t+10],o[t+8]*a+o[t+9]*r+o[t+10]*i+o[t+11],0,0,0,1).scale(this.D.set(.15,.21,.035)),this.bags.setMatrixAt(this.nb,this.M),this.bags.setColorAt(this.nb++,l0[0])}if(r){let t=e.rag?1.3:.78;this.M.makeRotationY(-e.h),this.M.scale(this.D.set(t,1,t)).setPosition(e.x,e.y+.03,e.z),this.shades.setMatrixAt(this.ns++,this.M)}}},p0=2.6,m0=18,h0=90,g0=30;function _0(e,t,n){let r=Math.max(2,Math.round(t/6)),i=t/r,a=Array.from({length:r+1},(t,n)=>e(n*i)),o=a.map(([e,t])=>Math.max(1,Math.min(n,Math.floor((t-e)/p0+.02))));if(n<2||o.every(e=>e===n))return null;let s=(e,t,a)=>{for(let s=0;s<=r;s++){if(o[s]<n!==e)continue;let c=s;for(;c<r&&o[c+1]<n===e;)c++;(c-s+1)*i<t&&(e||s>0&&c<r)&&a(s,c),s=c}};if(s(!0,m0,(e,t)=>o.fill(n,e,t+1)),s(!1,h0,(e,t)=>o.fill(Math.max(o[e-1],o[t+1]),e,t+1)),o.every(e=>e===n))return null;for(let e=1;e<r;e++)if(o[e]>o[e-1]&&o[e]<n){let t=e;for(;t<r&&o[t+1]>=o[e];)t++;(t-e+1)*i<h0&&(o[e]=o[e-1])}let c=e=>Array.from({length:n},(t,r)=>a[e][0]+(r+.5)*(a[e][1]-a[e][0])/n),l=(e,t)=>Array.from({length:t},(n,r)=>a[e][0]+(r+.5)*(a[e][1]-a[e][0])/t),u=(e,t)=>e.reduce((n,r,i)=>Math.abs(r-t)<Math.abs(e[n]-t)-.01?i:n,0),d=a.map((e,t)=>c(t));for(let e=0;e<=r;e++){if(o[e]===n)continue;let t=e;for(;t<r&&o[t+1]<n;)t++;let s=Math.min(...o.slice(e,t+1)),f=a[e][1]-a[e][0]>a[t][1]-a[t][0]||t===r?e:t,p=c(f).map(e=>u(l(f,s),e));for(let n=e;n<=t;n++)d[n]=p.map(e=>l(n,s)[e]);for(let[a,f]of[[e,-1],[t,1]]){let e=l(a,s).map(e=>u(c(a),e));for(let t=a+f;t>=0&&t<=r&&o[t]===n&&Math.abs(t-a)*i<g0;t+=f){let n=Math.abs(t-a)*i/g0,r=n*n*(3-2*n),o=c(t);d[t]=d[t].map((t,n)=>{let i=o[e[p[n]]];return i+(t-i)*r})}}e=t}return{step:i,at:d}}function ev(e,t,n){let r=Math.max(0,Math.min(e.at.length-1.001,n/e.step)),i=Math.floor(r),a=e.at[i][t];return a+(e.at[i+1][t]-a)*(r-i)}var tv={15731:{left:1,l:[[0,-1.73],[12,-1.73],[28,-1.2],[35,-.8],[41,-.4]],r:[[0,-1.73],[12,-1.73],[28,-1.2],[35,-.8],[41,-.4]]},15732:{left:1,l:[[0,-.4],[8,0],[21,-.3],[32,-.45],[45,-1.6],[64,-1.6],[77,-.5]],r:[[0,-.4],[8,.3],[21,.6],[37,1],[46,.8],[62,.8],[77,-.5]]}},nv=(e,t)=>{let n=1;for(;n<e.length-1&&e[n][0]<t;)n++;let[r,i]=[e[n-1],e[n]],a=Math.max(0,Math.min(1,(t-r[0])/(i[0]-r[0])));return r[1]+(i[1]-r[1])*a*a*(3-2*a)};function rv(e,t,n,r){let i=tv[e];if(!i||r<=i.left)return null;let a=Math.ceil(n/3),o=n/a,s=r-i.left;return{step:o,at:Array.from({length:a+1},(e,n)=>{let a=n*o,[c,l]=t(a),u=nv(i.l,a),d=nv(i.r,a);return Array.from({length:r},(e,t)=>t<i.left?c+(t+.5)*(u-c)/i.left:d+(t-i.left+.5)*(l-d)/s)})}}var iv={22995:{l:[[100,0],[115,-.7],[133,-.8],[145,.6],[157.8,-.1]],r:[[100,0],[115,0],[122,.5],[133,1.8],[145,3],[157.8,-.2]]}};function av(e,t){let n=iv[e];return n&&t>=n.l[0][0]?[nv(n.l,t),nv(n.r,t)]:null}var ov=384,sv=80,cv=2,lv=12,uv=`"PingFang HK", "Noto Sans HK", "Microsoft JhengHei", "Helvetica Neue", Arial, sans-serif`,dv=e=>{let t=[],n=[],r=[];for(let[i,a,o,s,c,l,u]of e){let e=t.length/3,d=c?1:-1;t.push(d*o/2,i-s/2,a,-d*o/2,i-s/2,a,-d*o/2,i+s/2,a,d*o/2,i+s/2,a);for(let[e,t]of[[l,0],[u,0],[u,1],[l,1]])n.push(e/cv,t/lv);r.push(e,e+1,e+2,e,e+2,e+3)}let i=new on;return i.setAttribute(`position`,new h(t,3)),i.setAttribute(`uv`,new h(n,2)),i.setIndex(r),i},fv=class{routes;group=new he;c=document.createElement(`canvas`);x=(this.c.width=ov*cv,this.c.height=960,this.c.getContext(`2d`));map=new ut(this.c);slot=Array(24).fill(-1);mesh;n=[0,0];constructor(e,t){this.routes=e,this.map.colorSpace=g,this.map.anisotropy=4;let n=new ar({map:this.map});n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 place;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vMapUv += place;`)},this.mesh=[dv([[2.74,-5.67,1.66,.34,!0,0,1],[2.6,5.735,.62,.3,!1,.68,1]]),dv([[2.75,-2.875,1,.2,!0,0,1]])].map(e=>{e.setAttribute(`place`,new _(new Float32Array(t*2),2));let r=new w(e,n,t);return r.frustumCulled=!1,r.count=0,this.group.add(r),r})}show(e,t){if(this.slot.includes(e))return;let n=this.slot.findIndex(e=>e<0||!t.has(e));if(n<0)return;this.slot[n]=e;let[r,,,i,a]=this.routes[e],o=this.x,s=n%cv*ov,c=Math.floor(n/cv)*sv;o.save(),o.beginPath(),o.rect(s,c,ov,sv),o.clip(),o.fillStyle=`#050607`,o.fillRect(s,c,ov,sv),o.fillStyle=`#ffb52e`,o.textBaseline=`middle`,o.textAlign=`center`,o.font=`700 60px ${uv}`,o.fillText(r,s+ov*.84,c+sv*.53,ov*.29),o.textAlign=`left`,o.font=`600 40px ${uv}`,i&&o.fillText(i,s+10,c+(a?26:42),ov*.64),o.font=`500 ${i?20:34}px ${uv}`,a&&o.fillText(a,s+10,c+(i?63:42),ov*.64),o.restore(),this.map.needsUpdate=!0}begin(){this.n=[0,0]}put(e,t,n){let r=this.slot.indexOf(e),i=this.mesh[+t];if(r<0||this.n[+t]>=i.instanceMatrix.count)return;let a=this.n[+t]++;i.setMatrixAt(a,n),i.geometry.attributes.place.setXY(a,r%cv/cv,1-(Math.floor(r/cv)+1)/lv)}end(){this.mesh.forEach((e,t)=>{e.count=this.n[t],e.count&&(e.instanceMatrix.needsUpdate=!0,e.geometry.attributes.place.needsUpdate=!0)})}},pv=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.max(e,t)+r*r*r*n/6},mv=(e,t,n)=>-pv(-e,-t,n),hv=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e),gv=e=>Math.exp(-e*e);function _v(e){let t=e.length,n=e.map(e=>e[0]),r=e.map(e=>e[1]),i=Array(t).fill(0),a=Array(t).fill(0),o=Array(t).fill(0);for(let e=1;e<t-1;e++){let t=n[e]-n[e-1],i=n[e+1]-n[e],s=2*(t+i)-t*a[e-1];a[e]=i/s,o[e]=(6*((r[e+1]-r[e])/i-(r[e]-r[e-1])/t)-t*o[e-1])/s}for(let e=t-2;e>0;e--)i[e]=o[e]-a[e]*i[e+1];let s=(r[1]-r[0])/(n[1]-n[0])-(n[1]-n[0])*i[1]/6,c=(r[t-1]-r[t-2])/(n[t-1]-n[t-2])+(n[t-1]-n[t-2])*i[t-2]/6;return e=>{if(e<=n[0])return r[0]+s*(e-n[0]);if(e>=n[t-1])return r[t-1]+c*(e-n[t-1]);let a=1;for(;n[a]<e;)a++;let o=n[a]-n[a-1],l=(n[a]-e)/o,u=1-l;return l*r[a-1]+u*r[a]+((l*l*l-l)*i[a-1]+(u*u*u-u)*i[a])*o*o/6}}function ey(e,t,n){let r=e(t),i=e(n);if(!(r<0))return t;if(!(i>0))return n;for(let a=0,o=0;a<40&&n-t>1e-6;a++){let s=a%6==5?(t+n)/2:t+(n-t)*r/(r-i),c=e(s);if(Math.abs(c)<1e-7)return s;c<0?(t=s,r=c,o<0&&(i/=2),o=-1):(n=s,i=c,o>0&&(r/=2),o=1)}return(t+n)/2}function ty(e,t){let n=0;e.forEach((t,r)=>{let i=e[(r+1)%e.length];n+=t[0]*i[1]-i[0]*t[1]});let r=Math.sign(n),i=e.map((t,n)=>{let i=e[(n+1)%e.length],a=i[0]-t[0],o=i[1]-t[1],s=Math.hypot(a,o);return[o/s*r,-a/s*r,(o*t[0]-a*t[1])/s*r]});return(e,n)=>{let r=-9;for(let a of i)r=pv(r,a[0]*e+a[1]*n-a[2],t);return r}}var ny=[-1.3,1.3],ry=.366,iy=_v([[-2.1,.815],[-1.7,.862],[-1.2,.884],[-.4,.888],[.5,.891],[1.2,.889],[1.7,.868],[2.1,.815]]),ay=_v([[.17,-.085],[.3,-.036],[.45,-.01],[.6,0],[.72,-.003],[.85,-.018],[1,-.05]]),oy=_v([[-2.15,.765],[-1.95,.822],[-1.6,.898],[-1.2,.955],[-.9,.985],[-.5,.994],[.5,1.005],[1.3,1.02],[2,1]]),sy=_v([[.17,-2],[.28,-2.065],[.42,-2.1],[.56,-2.105],[.7,-2.085],[.8,-2.045],[.92,-1.92]]),cy=_v([[.17,1.97],[.3,2.045],[.46,2.085],[.6,2.08],[.7,2.05],[.85,2.035],[1,1.995],[1.12,1.93]]),ly=_v([[-.7,1.33],[-.1,1.428],[.3,1.46],[.8,1.457],[1.3,1.428],[1.8,1.37]]),uy=_v([[-1.2,.79],[-.3,.812],[.5,.817],[1.2,.8],[1.9,.742]]),dy=e=>.812+.018*e,fy=(e,t,n)=>{e=Math.abs(e);let r=e/.85,i=r*r,a=i*i*i,o=iy(n)+ay(t);o+=.012*(1-hv((t-dy(n)+.016)/.032))-.008,o-=.013*gv((t-.43)/.085)*hv((.95-Math.abs(n-.02))/.22);for(let e of ny){let r=Math.hypot(n-e,t-.33);r<.52&&(o+=.017*hv((.52-r)/.12))}let s=hv((-.9-n)/.15),c=pv(e-o,(t-(oy(n)-.042*i*s+.01*hv((e-.4-.06*(n+1.5))/.2)*s))*.97,.15);if(c=pv(c,sy(t)+.075*i+.15*a-n,.2),c=pv(c,n-cy(t)+.045*i+.1*a,.17),c=pv(c,.17-t,.05),t<.78)return c;let l=t-.95,u=pv(e-(uy(n)-.33*l-.16*l*l),t-ly(n)+.03*i,.15);return u=pv(u,(-.99+1.84*l+.17*i+.1*a-n)*.474,.13),u=pv(pv(u,(n-1.965+.5*l+.55*l*l+.1*i)*.84,.14),.9-t,.08),mv(c,u,.055)};function py(e,t,n,r=fy){let i=4e-4,a=r(e+i,t,n)-r(e-i,t,n),o=r(e,t+i,n)-r(e,t-i,n),s=r(e,t,n+i)-r(e,t,n-i),c=Math.hypot(a,o,s)||1;return[e<1e-6?0:a/c,o/c,s/c]}function my(e,t){let n=.3,r=1.1;for(let i=0;i<24;i++){let i=(n+r)/2;fy(i,e,t)<0?n=i:r=i}return n}function hy(e,t){let n=.5,r=1.7;for(let i=0;i<24;i++){let i=(n+r)/2;fy(e,i,t)<0?n=i:r=i}return n}function gy(e,t,n){let r=0,i=2.5;for(let a=0;a<24;a++){let a=(r+i)/2;fy(e,t,a*n)<0?r=a:i=a}return r*n}var _y=class{inset;f;p=[];all=[];seen=new Map;joins=new Map;constructor(e,t,n=0,r=fy,i){if(this.inset=n,this.f=r,i){let{y:n,mid:a,q:o,at:s}=i;e=o.length-1,t=s.length-1;for(let[t,i]of s){let s=Math.max(-a,Math.min(a,t));o.forEach((a,o)=>{let c=Math.sin(a),l=Math.cos(a),u=(e,t,i)=>{let a=1,o=a=>r(e*a,n+t*a,s+i*a);for(;o(a)<0;)a*=1.5;return ey(o,0,a)},d=u(c,l,0),f=c*d*i,p=l*d*i,m=t-s,h=u(f,p,m);this.p.push(o===0||o===e||i===0?0:f*h,n+p*h,s+m*h)})}this.link(e,t);return}let a=Math.round(e*.34),o=.62,s=1.5,c=Math.round(t*.25),l=(e,t,n)=>{this.p.push(e,t,n)};for(let r=0;r<=t;r++){let i=r<c?-(1-r/c):r>t-c?(r-t+c)/c:0,u=i*Math.PI/2,d=i<0?-1.5:i>0?s:-1.5+2*s*(r-c)/(t-2*c),f=Math.cos(u),p=Math.sin(u);for(let t=0;t<=e;t++){let r=Math.atan2(.87,dy(Math.max(-1.9,Math.min(1.9,d+p*.6)))-o),i=t-a,s=i===0?r:i<0?(r-.02)*t/(a-1):r+.02+(Math.PI-r-.02)*(i-1)/(e-a-1),c=Math.sin(s)*f,u=Math.cos(s)*f,m=.02,h=1.9;for(let e=0;e<24;e++){let e=(m+h)/2;fy(c*e,o+u*e,d+p*e)<0?m=e:h=e}m-=n,l(t===0||t===e?0:c*m,o+u*m,d+p*m)}}this.link(e,t)}link(e,t){let n=e+1;for(let r=0;r<t;r++)for(let i=0;i<e;i++){let e=r*n+i,a=e+1,o=e+n,s=o+1;r<t-1&&this.all.push(a,o,s),r>0&&this.all.push(e,o,a)}}refine(e,t=3){let n=this.p;for(let r=0;r<t;r++){let t=new Map,r=[],i=t=>r[t]??=e(n[t*3],n[t*3+1],n[t*3+2]),a=(e,r)=>{let a=e<r?e*1048576+r:r*1048576+e,o=t.get(a);if(o!==void 0)return o;let s=Math.hypot(n[e*3]-n[r*3],n[e*3+1]-n[r*3+1],n[e*3+2]-n[r*3+2]),c=-1;if(s>Math.min(i(e),i(r))*1.4){let t=(n[e*3]+n[r*3])/2,i=(n[e*3+1]+n[r*3+1])/2,a=(n[e*3+2]+n[r*3+2])/2,o=t<1e-6;for(let e=0;e<2;e++){let e=this.f(t,i,a)+this.inset,n=py(t,i,a,this.f);t-=n[0]*e,i-=n[1]*e,a-=n[2]*e}c=n.length/3,n.push(o?0:t,i,a)}return t.set(a,c),c},o=[],s=this.all;for(let e=0;e<s.length;e+=3){let t=s[e],n=s[e+1],r=s[e+2],i=a(t,n),c=a(n,r),l=a(r,t),u=+(i>=0)+ +(c>=0)+ +(l>=0);if(!u)o.push(t,n,r);else if(u===3)o.push(t,i,l,i,n,c,l,c,r,i,c,l);else{for(;u===1?i<0:l>=0;)[t,n,r]=[n,r,t],[i,c,l]=[c,l,i];u===1?o.push(t,i,r,i,n,r):o.push(i,n,c,t,i,c,t,c,r)}}if(o.length===s.length)break;this.all=o}}cut(e,t){let n=this.p,r=new Map,i=e=>{let i=r.get(e);return i===void 0&&(i=t(n[e*3],n[e*3+1],n[e*3+2]),Math.abs(i)<2e-5&&(i=2e-5),r.set(e,i)),i},a=new Map,o=[],s=[],c=[],l=(e,t)=>{let o=e<t?e*1048576+t:t*1048576+e,s=a.get(o);if(s===void 0){let c=i(e)/(i(e)-i(t));s=n.length/3;for(let r=0;r<3;r++)n.push(n[e*3+r]+(n[t*3+r]-n[e*3+r])*c);a.set(o,s),r.set(s,2e-5),this.joins.has(o)||this.joins.set(o,s)}return s};for(let t=0;t<e.length;t+=3){let n=e[t],r=e[t+1],a=e[t+2],u=+(i(n)<0)+ +(i(r)<0)+ +(i(a)<0);if(u===3){o.push(n,r,a);continue}if(!u){s.push(n,r,a);continue}let d=u===1;for(;i(n)<0!==d;)[n,r,a]=[r,a,n];let f=l(n,r),p=l(a,n),m=d?o:s,h=d?s:o;m.push(n,f,p),h.push(f,r,a,f,a,p),c.push(d?[f,p]:[p,f])}return[o,s,c]}weld(e){let t=[],n=e.slice(),r=this.joins;for(;n.length;){let e=n.pop(),i=n.pop(),a=n.pop(),o=!1;for(let[t,s,c]of[[a,i,e],[i,e,a],[e,a,i]]){let e=r.get(t<s?t*1048576+s:s*1048576+t);if(e!==void 0&&e!==c){n.push(t,e,c,e,s,c),o=!0;break}}o||t.push(a,i,e)}return t}normal(e){let t=this.seen.get(e);return t||this.seen.set(e,t=new Float64Array(py(this.p[e*3],this.p[e*3+1],this.p[e*3+2],this.f))),t}},e2=class{P=[];N=[];C=[];K=[];kind=0;tri(e,t,n){for(let r=0;r<3;r++)this.P.push(...e[r]),this.N.push(...t[r]),this.C.push(n.r,n.g,n.b),this.K.push(this.kind)}skin(e,t,n,r=0){t=e.weld(t);let i=new G(n);for(let n=0;n<t.length;n+=3){let a=[t[n],t[n+1],t[n+2]],o=a.map(t=>[...e.normal(t)]),s=a.map((t,n)=>[0,1,2].map(i=>e.p[t*3+i]-o[n][i]*r));this.tri(s,o,i);let c=e=>[-e[0],e[1],e[2]];this.tri([c(s[0]),c(s[2]),c(s[1])],[c(o[0]),c(o[2]),c(o[1])],i)}return this}wall(e,t,n,r){let i=new G(n),a=e=>[-e[0],e[1],e[2]];for(let[n,o]of t){let t=[n,o].map(t=>[e.p[t*3],e.p[t*3+1],e.p[t*3+2]]),s=t.map((t,i)=>r(t,[...e.normal([n,o][i])])),c=new B().fromArray(t[1]).sub(new B().fromArray(t[0])),l=new B().fromArray(s[0]).sub(new B().fromArray(t[0])),u=c.cross(l).normalize().toArray();if(isFinite(u[0]))for(let[e,n,r]of[[t[0],t[1],s[1]],[t[0],s[1],s[0]]]){this.tri([e,n,r],[u,u,u],i);let t=a(u);this.tri([a(e),a(r),a(n)],[t,t,t],i)}}return this}one(e,t,n,r=!1){let i=new G(n);if(this.tri(e,t,i),r){let n=e=>[-e[0],e[1],e[2]];this.tri([n(e[0]),n(e[2]),n(e[1])],[n(t[0]),n(t[2]),n(t[1])],i)}}add(e,t){let n=e.index?e.toNonIndexed():e,r=new G(t),i=n.attributes.position,a=n.attributes.normal;for(let e=0;e<i.count;e++)this.P.push(i.getX(e),i.getY(e),i.getZ(e)),this.N.push(a.getX(e),a.getY(e),a.getZ(e)),this.C.push(r.r,r.g,r.b),this.K.push(this.kind);return this}both(e,t){this.add(e,t);let n=e.index?e.toNonIndexed():e.clone(),r=n.attributes.position,i=n.attributes.normal;for(let e=0;e<r.count;e++)r.setX(e,-r.getX(e)),i.setX(e,-i.getX(e));for(let e=0;e<r.count;e+=3)for(let t of[r,i])for(let n of[`X`,`Y`,`Z`]){let r=t[`get${n}`](e+1);t[`set${n}`](e+1,t[`get${n}`](e+2)),t[`set${n}`](e+2,r)}return this.add(n,t)}get count(){return this.P.length/9}done(e=0){let t=new on;return t.setAttribute(`position`,new h(this.P,3)),t.setAttribute(`normal`,new h(this.N,3)),t.setAttribute(`color`,new h(this.C,3)),this.K.some(e=>e)&&t.setAttribute(`kind`,new h(this.K,1)),e&&t.translate(0,-e,0),t}},t2=724240,n2=1382170,r2=2764081,$=526602,i2=0xffffff,a2=0x9ea4aa,o2=0xe8b818,s2=0x9c0d10,c2=0xc96a10,l2=0x9aa3aa,u2=ey,d2=e=>{let t=0;return e.forEach((n,r)=>{let i=e[(r+1)%e.length];t+=n[0]*i[1]-i[0]*n[1]}),Math.sign(t)},f2=(e,t)=>[[e,t],[t,e]].every(([e,t])=>{let n=d2(e);return!n||!e.some((r,i)=>{let a=e[(i+1)%e.length],o=a[0]-r[0],s=a[1]-r[1];return t.every(e=>((e[0]-r[0])*s-(e[1]-r[1])*o)*n>-1e-7)})}),p2=class{f;far;parts=new e2;skin;paint=[];constructor(e,t){this.f=e,this.far=t}kind(e){return this.parts.kind=e,this}net(e){let{f:t,far:n}=this,r=u2(n=>t(n,e.y,0),0,3),i=(t,n)=>{let r=[],i=n(0),a=e.turn/2;for(let o=1;o<=t;o++){let s=n(o/t),c=Math.acos(Math.min(1,i[0]*s[0]+i[1]*s[1]+i[2]*s[2]));i=s,(a+=c)>e.turn&&(a-=e.turn,r.push(o/t))}return r},a=[0,...i(240,n=>{let r=n*Math.PI,i=u2(n=>t(Math.sin(r)*n,e.y+Math.cos(r)*n,0),0,3);return py(Math.max(1e-5,Math.sin(r)*i),e.y+Math.cos(r)*i,0,t)}).map(e=>e*Math.PI),...e.ys.map(t=>Math.atan2(r,t-e.y)),Math.PI].sort((e,t)=>e-t).filter((e,t,r)=>!t||e-r[t-1]>(n?.1:.05)),o=n=>{let r=u2(r=>t(r,e.y,n*e.mid),0,3),a=r=>{let i=r*Math.PI/2,a=u2(r=>t(Math.sin(i)*r,e.y,n*(e.mid+Math.cos(i)*r)),0,3);return[Math.sin(i)*a,n*(e.mid+Math.cos(i)*a)]};return i(160,n=>{let[r,i]=a(n);return py(Math.max(1e-5,r),e.y,i,t)}).filter(e=>e<.97&&e>.05).map(e=>{let[t,n]=a(e);return[n,Math.min(1,t/r)]})},s=[[-e.half,0],...o(-1),...e.zs.map(e=>[e,1]),...o(1).reverse(),[e.half,0]];this.skin=new _y(0,0,0,t,{y:e.y,mid:e.mid,q:a,at:s});let c=.04,l=Math.min(...e.ys)+.06;return this.skin.refine((n,r,i)=>{if(r<l)return 9;let a=py(n,r,i,t),o=0;for(let[e,s,l]of[[1,0,0],[0,1,0],[0,0,1]]){let u=e*a[0]+s*a[1]+l*a[2],d=[e-u*a[0],s-u*a[1],l-u*a[2]],f=Math.hypot(...d);if(f<.3)continue;let p=py(n+d[0]*c/f,r+d[1]*c/f,i+d[2]*c/f,t);o=Math.max(o,Math.hypot(p[0]-a[0],p[1]-a[1],p[2]-a[2])/c)}return Math.max(e.lo,Math.min(e.hi,e.angle/(o+1e-6)))},e.passes),this.paint=this.skin.all,this}hole(e,t,n=!1){let r=this.skin.p,i=e===`side`?2:0,a=[],o=[],s=this.paint;for(let c=0;c<s.length;c+=3){let l=[s[c],s[c+1],s[c+2]],u=l.every(t=>e===`side`?n||r[t*3]>.2:(e===`front`?-1:1)*r[t*3+2]>0);for(let e of l)(u&&f2(l.map(e=>[r[e*3+i],r[e*3+1]]),t)?a:o).push(e)}s=a;let c=d2(t);return t.forEach((e,n)=>{let r=t[(n+1)%t.length],a=r[0]-e[0],l=r[1]-e[1],u=Math.hypot(a,l)*c||1;if(Math.abs(u)<1e-6)return;let[d,f]=this.skin.cut(s,(t,n,r)=>((i?r:t)*l-n*a-e[0]*l+e[1]*a)/u);s=d,o=o.concat(f)}),this.paint=o,s}rim(e){e=this.skin.weld(e);let t=new Map;for(let n=0;n<e.length;n+=3)for(let r=0;r<3;r++){let i=e[n+r],a=e[n+(r+1)%3],o=a+` `+i;t.has(o)?t.delete(o):t.set(i+` `+a,[i,a])}return[...t.values()]}inset(e,t,n,r=0,i=!1,a=0){if(this.far){let a=i?[[0,t[0][1]],...t,[0,t[t.length-1][1]]]:t,o=e===`side`||i||t.every(e=>e[0]>0),s=a.length;if(s===4)return this.lay(e,a,n,r,{both:o});let c=[0,1].map(e=>a.reduce((t,n)=>t+n[e],0)/s);return a.forEach((t,i)=>this.lay(e,[c,t,a[(i+1)%s],c],n,r,{both:o,nu:1,nv:1})),this}i&&(t=[[-1,t[0][1]],...t,[-1,t[t.length-1][1]]]);let o=this.hole(e,a&&!this.far?g2(t,a,i):t);return this.kind(r).parts.skin(this.skin,o,n),this}cut(e,t,n=0){let[r,i]=this.skin.cut(this.paint,e);return this.paint=i,this.kind(n).parts.skin(this.skin,r,t),this}pick(e){let t=this.skin.p,n=this.paint,r=[],i=[];for(let a=0;a<n.length;a+=3){let o=[n[a],n[a+1],n[a+2]],s=[0,1,2].map(e=>(t[o[0]*3+e]+t[o[1]*3+e]+t[o[2]*3+e])/3);(e(s[0],s[1],s[2])<0?r:i).push(...o)}return[r,i]}arches(e,t,n,r){if(this.far)return this;let i=this.skin;for(let a of e){let e=this.hole(`side`,Array.from({length:14},(e,r)=>[a+n*Math.sin((r+.5)/14*2*Math.PI),t+n*Math.cos((r+.5)/14*2*Math.PI)]),!0),[o,s]=i.cut(e,e=>e-r);this.paint=this.paint.concat(o),e=s,this.kind(0);let c=i.weld(e);for(let e=0;e<c.length;e+=3)this.parts.one([0,1,2].map(t=>[r,i.p[c[e+t]*3+1],i.p[c[e+t]*3+2]]),[0,1,2].map(()=>[1,0,0]),$,!0);this.parts.wall(i,this.rim(e),$,e=>[r,e[1],e[2]])}return this}last=[i2,1];rest(e=i2,t=1){return this.last=[e,t],this}at(e,t,n){let r=this.f;return e===`side`?[u2(e=>r(e,n,t),0,3),n,t]:e===`front`?[t,n,-u2(e=>r(Math.abs(t),n,-e),0,9)]:[t,n,u2(e=>r(Math.abs(t),n,e),0,9)]}lay(e,t,n,r=0,i={}){let a=(i.off??.005)+(this.far?.02:0),o=(e,n)=>Math.hypot(t[e][0]-t[n][0],t[e][1]-t[n][1]),s=Math.max(1,this.far?Math.round(o(0,1)/(e===`side`?3:.9)):i.nu??Math.round(o(0,1)/(e===`side`?.9:.3))),c=Math.max(1,this.far?Math.round(o(1,2)/.8):i.nv??Math.round(o(1,2)/(e===`side`?.4:.25))),l=i.both??e===`side`,u=[],d=[];for(let n=0;n<=s;n++){u.push([]),d.push([]);for(let r=0;r<=c;r++){let i=n/s,o=r/c,l=e=>(t[0][e]*(1-i)+t[1][e]*i)*(1-o)+(t[3][e]*(1-i)+t[2][e]*i)*o,f=this.at(e,l(0),l(1)),p=py(Math.abs(f[0]),f[1],f[2],this.f),m=f[0]<0?-1:1;u[n].push([f[0]+p[0]*a*m,f[1]+p[1]*a,f[2]+p[2]*a]),d[n].push([p[0]*m,p[1],p[2]])}}this.kind(r);let f=(e,t)=>{let[r,a,o]=e.map(e=>new B(...e)),s=a.sub(r).cross(o.sub(r));if(!(s.lengthSq()<1e-12)){if(s.dot(new B(...t[0]))<0&&(e=[e[0],e[2],e[1]],t=[t[0],t[2],t[1]]),i.left){let n=e=>[-e[0],e[1],e[2]];e=[n(e[0]),n(e[2]),n(e[1])],t=[n(t[0]),n(t[2]),n(t[1])]}this.parts.one(e,t,n,l&&!i.left)}};for(let e=0;e<s;e++)for(let t=0;t<c;t++)f([u[e][t],u[e+1][t],u[e+1][t+1]],[d[e][t],d[e+1][t],d[e+1][t+1]]),f([u[e][t],u[e+1][t+1],u[e][t+1]],[d[e][t],d[e+1][t+1],d[e][t+1]]);return this}rect(e,t,n,r,i,a,o=0,s={}){return this.lay(e,[[t-r/2,n-i/2],[t+r/2,n-i/2],[t+r/2,n+i/2],[t-r/2,n+i/2]],a,o,s)}seams(e){if(!this.far)for(let[t,n,r,i]of e){let e=Math.hypot(r-t,i-n),a=-(i-n)/e*.005,o=(r-t)/e*.005;this.lay(`side`,[[t-a,n-o],[t+a,n+o],[r+a,i+o],[r-a,i-o]],$,0,{off:.008,nu:1,nv:Math.max(1,Math.round(e/.3))})}return this}box(e,t,n,r,i,a,o,s=0,c=!1,l=0){this.kind(s);let u=(l&&!this.far?new ag(e,t,n,1,l):new _n(e,t,n)).translate(r,i,a);return c?this.parts.both(u,o):this.parts.add(u,o),this}rod(e,t,n,r,i=!1,a=5){let o=new B(...e),s=new B(...t),c=new ot(n,n,o.distanceTo(s),a,1,!0).applyQuaternion(new hr().setFromUnitVectors(new B(0,1,0),s.clone().sub(o).normalize())).translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2);return this.kind(0),i?this.parts.both(c,r):this.parts.add(c,r),this}plates(e,t){return this.rect(`front`,0,e,.5,.11,0xeeeeea,0,{off:.012}).rect(`back`,0,t,.5,.11,o2,0,{off:.012})}wheels(e){if(this.far)for(let{x:t,z:n,r,w:i,heavy:a}of e){let e=t+(a?.035:0);this.kind(0),this.parts.both(new ot(r,r,i,8,1,!0).rotateZ(Math.PI/2).translate(e-i/2,r,n),n2),this.parts.both(new pt(r+.05,10).rotateY(Math.PI/2).translate(e+.045,r+.02,n),$),this.parts.both(new pt(r*.62,6).rotateY(Math.PI/2).translate(e+.06,r,n),8225157)}return this}raw(){return this.kind(this.last[1]).parts.skin(this.skin,this.paint,this.last[0]),this.parts.done()}done(){return m2(this.raw())}};function m2(e){e.attributes.kind||e.setAttribute(`kind`,new h(new Float32Array(e.attributes.position.count),1));let t=_r(e,2e-4),n=(e,t,n)=>{let r=new t(e.count*4);for(let t=0;t<e.count;t++)r[t*4]=Math.round(e.getX(t)*n),r[t*4+1]=Math.round(e.getY(t)*n),r[t*4+2]=Math.round(e.getZ(t)*n);return r},r=new on;return r.setAttribute(`position`,t.attributes.position),r.setAttribute(`normal`,new R(n(t.attributes.normal,Int16Array,32767),4,!0)),r.setAttribute(`color`,new R(n(t.attributes.color,Uint16Array,65535),4,!0)),r.setAttribute(`kind`,new R(new Uint8Array(t.attributes.kind.array),1)),r.setIndex(t.index),r}function h2(e){let t=_v(e.plan),n=_v(e.sect),r=_v(e.top),i=_v(e.nose),a=_v(e.tail),o=e.roof&&_v(e.roof),s=e.glass&&_v(e.glass),c=Math.max(...e.plan.map(e=>e[1])),[l,u]=e.bow??[.075,.15],[d,f,p]=e.round??[.13,.18,.16],m=e.low??.18,h=e.sill??.95,g=e.front?1/Math.hypot(1,e.front[1]):1,_=e.rear?1/Math.hypot(1,e.rear[1]):1,v=e=>(e=Math.max(0,Math.min(1,e)))*e*(3-2*e);return(y,b,x)=>{y=Math.abs(y);let S=(y/c)**2,C=S*S*S,w=t(x)+n(b);if(e.arch)for(let t of e.arch.z){let n=Math.hypot(x-t,b-e.arch.y)-e.arch.r;n<.13&&(w+=.014*v((.13-n)/.1))}let T=pv(y-w,(b-r(x)+.04*S)*.97,d);if(T=pv(T,i(b)+l*S+u*C-x,f),T=pv(T,x-a(b)+l*.6*S+u*.7*C,p),T=pv(T,m-b,.05),!o||!s||b<h-.2)return T;let E=b-h,D=pv(y-(s(x)-(e.lean??.33)*E-.12*E*E),b-o(x)+.03*S,.13);return D=pv(D,(e.front[0]+e.front[1]*E+.15*S+.08*C-x)*g,.1),D=pv(pv(D,(x-e.rear[0]-e.rear[1]*E+.1*S)*_,.11),h-.05-b,.08),-pv(-T,-D,.05)}}var g2=(e,t,n)=>e.flatMap((r,i)=>{let a=e[(i+e.length-1)%e.length],o=e[(i+1)%e.length],s=(e,n)=>{let i=Math.hypot(e[0]-r[0],e[1]-r[1]),a=Math.min(.45,t*n/i);return[r[0]+(e[0]-r[0])*a,r[1]+(e[1]-r[1])*a]};if(n&&r[0]<0)return[r];let c=s(a,1),l=s(o,1);return[c,[(c[0]+l[0])/4+r[0]/2,(c[1]+l[1])/4+r[1]/2],l]}),_2=(e,t,n,r,i=!1,a=1)=>t.map((t,o)=>({x:e,z:t,r:n,w:r,steer:o<a,heavy:i}));function e4(e,t,n){let r={z:n.axles,y:n.r,r:n.r+.045},i=new p2(h2({...t,arch:r}),e),a=n.half;if(i.net({y:.62,mid:a-.85,half:a,ys:e?[.95,.235]:[1.1,.97,.56,.235],zs:e?[-a+.8,-.7,.3,a-.8]:[-a+.8,-1,-.5,0,.5,1,a-.8],turn:e?1.2:.5,lo:e?.7:.2,hi:e?3:1,angle:e?1.4:.62,passes:e?0:2}),i.arches(n.axles,r.y,r.r,.55).inset(`side`,n.side,t2,2,!1,.06).inset(`front`,n.screen,t2,2,!0,.07).inset(`back`,n.back,t2,2,!0,.07),n.before?.(i),i.cut((e,t)=>t-.235,n2),!e)for(let[e,t,r,a,o]of n.posts)i.lay(`side`,[[e-o/2,t],[e+o/2,t],[r+o/2,a],[r-o/2,a]],$,0,{off:.006,nv:3});if(i.seams(n.doors),!e)for(let[e,t]of n.handles)i.rect(`side`,e,t,.17,.028,r2,0,{off:.022});n.extra(i);let[o,s]=n.mirror,c=i.at(`side`,o,s)[0];i.box(.2,.13,.09,c+.1,s+.05,o,r2,0,!0,.03),e||i.rect(`side`,o,s-.02,.08,.05,r2,0,{off:.02});let l=_2(n.x,n.axles,n.r,.2);return{m:i,wheels:i.wheels(l)&&l}}var t4=(e,t,n,r,i,a=.003)=>{if(e.inset(t,n,r,i),i===4&&!e.far){let r=(e,t)=>[0,1].map(r=>(n[0][r]*(1-e)+n[1][r]*e)*(1-t)+(n[3][r]*(1-e)+n[2][r]*e)*t);e.lay(t,[r(.3,.2),r(.7,.2),r(.7,.8),r(.3,.8)],i2,4,{nu:1,nv:1,both:!0,off:a+.003})}};function n4(e){let t=new on;for(let[n,r]of[[`position`,3],[`normal`,3],[`color`,3],[`kind`,1]]){let i=e.flatMap(e=>e.attributes[n]?[...e.attributes[n].array]:Array(e.attributes.position.count*r).fill(0));t.setAttribute(n,new h(i,r))}return t}function r4(t){let n=new e2,r=(t,r,i=0)=>{n.kind=i;let a=new e(t.map(([e,t])=>new z(t,e)),15).rotateZ(-Math.PI/2);n.add(a,r)};r([[-1,.9],[-.1,1],[0,.9],[-.03,.66]],n2),r(t?[[-.03,.66],[-.3,.54],[-.34,.4],[-.12,.28],[-.1,0]]:[[-.03,.66],[-.13,.59],[-.08,.2],[-.06,0]],t?0x9a9ea1:0xa7abae,5),n.kind=0;let i=t?8:5,a=t?-.31:-.1;for(let e=0;e<i;e++){let r=e/i*Math.PI*2,o=Math.PI/i*(t?.42:.62),s=(e,n)=>[a+(t?(e-.45)*.2:(.6-e)*.06)+.02,e*Math.cos(n),e*Math.sin(n)],[c,l]=t?[.41,.53]:[.26,.58],u=[s(c,r-o*.7),s(c,r+o*.7),s(l,r+o),s(l,r-o)],d=[1,0,0];n.one([u[0],u[2],u[1]],[d,d,d],$),n.one([u[0],u[3],u[2]],[d,d,d],$)}return m2(n.done())}var i4=[[`taxi`,e=>e4(e,{len:4.5,plan:[[-2.25,.79],[-1.6,.828],[0,.842],[1.4,.835],[2.25,.8]],sect:[[.18,-.05],[.4,-.008],[.6,0],[.8,-.01],[.95,-.034]],top:[[-2.2,.85],[-1.6,.905],[-.9,.95],[0,.97],[1.2,.975],[1.6,.97],[2.2,.925]],nose:[[.18,-2.17],[.33,-2.235],[.52,-2.235],[.66,-2.19],[.8,-2.175],[.95,-2.14]],tail:[[.18,2.16],[.33,2.225],[.52,2.225],[.66,2.185],[.8,2.17],[1,2.13]],bow:[.05,.07],round:[.1,.1,.1],roof:[[-.4,1.4],[0,1.465],[.6,1.475],[1,1.45],[1.4,1.39]],glass:[[-1.2,.735],[0,.755],[1,.75],[1.7,.72]],lean:.27,sill:.95,front:[-.92,1.2],rear:[1.56,-.95]},{half:2.25,axles:[-1.42,1.25],x:.835,r:.31,side:[[-.7,.97],[-.28,1.355],[.98,1.355],[1.27,.99]],screen:[[.6,.985],[.49,1.38]],back:[[.55,1],[.46,1.365]],posts:[[.2,.96,.24,1.37,.075],[1,.97,.94,1.36,.05]],doors:[[-.88,.3,-.86,.9],[.2,.3,.2,.95],[.98,.62,1.06,.95],[-.86,.3,.78,.3]],handles:[[.05,.85],[.88,.855]],mirror:[-.68,.965],before:e=>{e.cut((e,t,n)=>Math.max(t-.565,1.86-Math.abs(n)),n2),e.cut((e,t,n)=>Math.max(.968+Math.max(0,Math.min(.05,(n-1.25)*.2))-t,-1.02-n,n-1.72),a2,5)},extra:e=>{if(e.rest(),e.inset(`front`,[[.38,.655],[.38,.81]],$,0,!0).inset(`front`,[[.41,.635],[.41,.83]],0xc8ccd0,5,!0),!e.far)for(let t of[.69,.73,.77])e.rect(`front`,0,t,.75,.008,9409688,5,{nu:6,off:.015});t4(e,`front`,[[.44,.645],[.74,.645],[.74,.83],[.44,.83]],l2,4),e.inset(`side`,[[-2.13,.645],[-1.98,.645],[-1.98,.82],[-2.12,.82]],c2,0),e.lay(`front`,[[.47,.38],[.62,.38],[.62,.45],[.47,.45]],0xd8c56a,4,{both:!0,off:.01}),t4(e,`back`,[[.6,.72],[.76,.72],[.755,.82],[.6,.82]],c2,0),t4(e,`back`,[[.46,.64],[.76,.64],[.75,.83],[.46,.83]],s2,3),e.inset(`side`,[[2,.64],[2.12,.64],[2.11,.83],[2,.83]],s2,3),e.plates(.44,.73),e.lay(`side`,[[-1,.55],[.82,.55],[.82,.59],[-1,.59]],n2,0,{nu:5,off:.012}),e.seams([[1.68,.97,1.72,.62]]),e.box(.42,.13,.15,0,1.545,.12,0xf4f3ea,4,!1,.03).box(.46,.025,.19,0,1.475,.12,n2),e.far||e.rod([-.55,.99,-1.04],[-.05,1,-.99],.007,$).rod([.05,.99,-1.04],[.55,1,-.92],.007,$)}}),2.67],[`saloon`,e=>e4(e,{len:4.3,plan:[[-2.15,.8],[-1.6,.85],[-.9,.866],[.4,.868],[1.4,.86],[2.15,.8]],sect:[[.18,-.075],[.35,-.02],[.55,0],[.75,-.006],[.95,-.045]],top:[[-2.15,.7],[-1.7,.82],[-1.2,.905],[-.7,.955],[.4,.985],[1.3,1.03],[1.8,1.035],[2.15,1]],nose:[[.18,-2],[.3,-2.09],[.5,-2.135],[.65,-2.125],[.8,-2.05]],tail:[[.18,1.98],[.4,2.1],[.6,2.135],[.85,2.115],[1.02,2.06]],bow:[.085,.17],roof:[[-.6,1.32],[-.1,1.425],[.4,1.445],[.9,1.405],[1.4,1.3]],glass:[[-1.2,.77],[0,.8],[1,.79],[1.8,.72]],lean:.36,sill:.95,front:[-1.08,1.75],rear:[1.8,-1.6]},{half:2.15,axles:[-1.3,1.3],x:.855,r:.315,side:[[-.86,.985],[-.24,1.315],[.15,1.365],[.6,1.355],[1.05,1.25],[1.45,1.075],[1.36,1.02]],screen:[[.65,.975],[.5,1.355]],back:[[.58,1.06],[.46,1.32]],posts:[[.2,.97,.28,1.39,.07]],doors:[[-.95,.32,-.86,.95],[.2,.3,.2,.98],[.95,.62,1.13,1],[-.9,.3,.78,.3]],handles:[[.04,.875],[.95,.885]],mirror:[-.72,.985],extra:e=>{e.rest(),e.inset(`front`,[[-.4,.6],[.4,.6],[.46,.665],[-.46,.665]],$).inset(`front`,[[-.5,.27],[.5,.27],[.42,.45],[-.42,.45]],$),e.far||e.rect(`front`,0,.605,.8,.01,0xaeb3b7,5,{nu:6,off:.008}),t4(e,`front`,[[.47,.6],[.76,.64],[.74,.745],[.49,.675]],l2,4),e.inset(`side`,[[-2,.64],[-1.72,.7],[-1.76,.755],[-1.96,.73]],l2,4),t4(e,`back`,[[.4,.76],[.76,.74],[.74,.9],[.4,.86]],s2,3),e.inset(`side`,[[1.82,.8],[2.03,.76],[2.02,.89],[1.86,.89]],s2,3),e.plates(.52,.62),e.inset(`back`,[[-.6,.24],[.6,.24],[.55,.36],[-.55,.36]],n2),e.seams([[1.5,1,1.86,.9]])}}),2.6],[`hatchback`,e=>e4(e,{len:4.3,plan:[[-2.15,.79],[-1.6,.85],[-.9,.866],[.4,.868],[1.4,.864],[2.15,.82]],sect:[[.18,-.07],[.35,-.018],[.55,0],[.78,-.004],[1,-.045]],top:[[-2.15,.76],[-1.8,.865],[-1.3,.96],[-.8,1],[.4,1.02],[1.4,1.06],[2.1,1.05]],nose:[[.18,-2],[.3,-2.09],[.5,-2.135],[.7,-2.12],[.85,-2.04]],tail:[[.18,1.99],[.4,2.1],[.6,2.135],[.85,2.12],[1.05,2.07]],bow:[.085,.17],roof:[[-.6,1.42],[0,1.51],[.6,1.525],[1.3,1.49],[1.9,1.42]],glass:[[-1.3,.77],[0,.805],[1.2,.8],[2,.745]],lean:.32,sill:.98,front:[-1.3,1.6],rear:[2.03,-.42]},{half:2.15,axles:[-1.3,1.3],x:.855,r:.315,side:[[-1.03,1.02],[-.42,1.36],[0,1.425],[1.15,1.415],[1.62,1.24],[1.52,1.075]],screen:[[.66,1.015],[.52,1.425]],back:[[.62,1.1],[.54,1.39]],posts:[[.2,1,.25,1.45,.07],[-.62,1,-.6,1.4,.035]],doors:[[-.95,.32,-.86,.98],[.2,.3,.2,1],[1,.64,1.2,1.05],[-.9,.3,.78,.3]],handles:[[.04,.89],[1,.905]],mirror:[-.74,1.03],extra:e=>{e.rest(),e.inset(`front`,[[-.42,.645],[.42,.645],[.44,.7],[-.44,.7]],$).inset(`front`,[[-.56,.27],[.56,.27],[.46,.48],[-.46,.48]],$),t4(e,`front`,[[.47,.63],[.76,.68],[.72,.83],[.52,.73]],l2,4),e.inset(`side`,[[-2,.68],[-1.66,.78],[-1.72,.84],[-1.92,.8]],l2,4),t4(e,`back`,[[.54,.72],[.77,.72],[.74,1],[.6,1]],s2,3),e.inset(`side`,[[1.9,.8],[2.04,.74],[2.02,.99],[1.9,.99]],s2,3),e.plates(.54,.8),e.inset(`back`,[[-.6,.24],[.6,.24],[.55,.42],[-.55,.42]],n2)}}),2.6],[`people carrier`,e=>e4(e,{len:4.3,plan:[[-2.15,.8],[-1.6,.852],[-.9,.866],[.4,.868],[1.6,.866],[2.15,.84]],sect:[[.18,-.06],[.35,-.015],[.6,0],[.85,-.002],[1.05,-.025]],top:[[-2.15,.84],[-1.9,.93],[-1.5,1],[-1,1.04],[.4,1.06],[2.1,1.07]],nose:[[.18,-2.03],[.3,-2.1],[.5,-2.135],[.8,-2.12],[.95,-2.05]],tail:[[.18,2.03],[.4,2.11],[.6,2.13],[.9,2.125],[1.1,2.1]],bow:[.07,.13],round:[.12,.16,.12],roof:[[-1,1.66],[-.4,1.73],[.4,1.75],[1.4,1.74],[2,1.71]],glass:[[-1.5,.79],[0,.83],[1.4,.83],[2.1,.8]],lean:.16,sill:1,front:[-1.56,1.1],rear:[2.09,-.13]},{half:2.15,axles:[-1.33,1.3],x:.855,r:.315,side:[[-1.2,1.05],[-.68,1.52],[-.4,1.6],[1.78,1.6],[1.87,1.12],[1.8,1.07]],screen:[[.69,1.04],[.59,1.6]],back:[[.68,1.11],[.61,1.57]],posts:[[.12,1.03,.12,1.62,.07],[1.05,1.05,1.05,1.62,.06],[-.8,1.03,-.78,1.5,.04]],doors:[[-.95,.32,-.9,1.02],[.12,.3,.12,1.04],[1.05,.66,1.05,1.04],[-.92,.3,.85,.3],[.2,.95,1.8,.95]],handles:[[-.02,.92],[.3,.92]],mirror:[-.86,1.06],extra:e=>{if(e.rest(),e.inset(`front`,[[-.44,.6],[.44,.6],[.46,.76],[-.46,.76]],$).inset(`front`,[[-.56,.27],[.56,.27],[.5,.44],[-.5,.44]],$),!e.far)for(let t of[.64,.68,.72])e.rect(`front`,0,t,.86,.012,0xb4b9bd,5,{nu:6,off:.01});t4(e,`front`,[[.48,.65],[.77,.68],[.74,.84],[.49,.78]],l2,4),e.inset(`side`,[[-2.02,.7],[-1.72,.78],[-1.76,.85],[-1.96,.83]],l2,4),t4(e,`back`,[[.62,.72],[.79,.72],[.75,1.3],[.7,1.3]],s2,3),e.inset(`side`,[[1.97,.74],[2.06,.74],[2.02,1.28],[1.95,1.28]],s2,3),e.plates(.52,.86),e.inset(`back`,[[-.6,.24],[.6,.24],[.55,.42],[-.55,.42]],n2)}}),2.63],[`bus`,e=>{let t={z:[-3.02,2.35,3.72],y:.5,r:.57},n=new p2(h2({len:11.5,plan:[[-5.75,1.19],[-5.1,1.24],[0,1.24],[5,1.24],[5.75,1.2]],sect:[[.3,0],[4.4,0]],top:[[-5.5,4.38],[-4,4.42],[4,4.42],[5.7,4.4]],nose:[[.3,-5.62],[.55,-5.71],[1.1,-5.725],[1.6,-5.7],[2.5,-5.6],[3.2,-5.53],[4,-5.36],[4.4,-5.24]],tail:[[.3,5.6],[.7,5.71],[2,5.72],[4.4,5.62]],bow:[.05,.12],round:[.2,.16,.15],low:.3}),e);if(n.net({y:2.2,mid:4.4,half:5.75,ys:e?[2.6,.38]:[2.6,1.1,.38],zs:e?[-4.5,4.5]:[-4.7,-2.5,0,2.5,4.7],turn:e?.6:.42,lo:e?.8:.24,hi:e?9:3,angle:e?1.1:.5,passes:+!e}),n.arches(t.z,t.y,t.r,.75).inset(`side`,[[-5.2,2.92],[-5.05,3.88],[5.2,3.88],[5.2,2.92]],t2,2,!1,.1).inset(`side`,[[-5.36,1.32],[-5.28,2.26],[4.2,2.26],[4.2,1.32]],t2,2,!1,.1).inset(`front`,[[1.1,1.28],[1.08,2.36]],t2,2,!0,.1).inset(`back`,[[.96,3.05],[.92,3.86]],t2,2,!0,.1),e||n.inset(`front`,[[1.12,2.52],[1,4.12]],t2,2,!0,.14),n.cut((e,t)=>t-.38,n2).rest(),e&&n.lay(`front`,[[-1.08,2.52],[1.08,2.52],[.98,4.1],[-.98,4.1]],t2,2,{nu:7,nv:5,off:.035}),!e){for(let e of[-4,-2.6,-1.2,.2,1.6,3,4.4])n.lay(`side`,[[e-.03,2.93],[e+.03,2.93],[e+.03,3.87],[e-.03,3.87]],$);for(let e of[-4.1,-2.6,-1.2,.2,1.6,3])n.lay(`side`,[[e-.03,1.33],[e+.03,1.33],[e+.03,2.25],[e-.03,2.25]],$);for(let e of[-3.3,-.5,2.3])n.rect(`side`,e,3.62,1.3,.025,4869714);n.rect(`side`,0,2.62,10.2,.012,3816768,0,{nu:3,off:.003}).rect(`side`,-.4,.72,3.6,.012,3816768,0,{off:.003})}for(let[e,t]of[[-4.72,1.16],[-.55,1.3]]){n.lay(`side`,[[e-t/2,.42],[e+t/2,.42],[e+t/2,2.3],[e-t/2,2.3]],$,0,{left:!0,off:.008});for(let r of[-1,1])n.rect(`side`,e+r*t*.24,1.34,t*.4,1.68,t2,2,{left:!0,off:.016})}if(n.rect(`front`,0,2.74,1.7,.34,329223,0,{nu:5,off:.008}).inset(`front`,[[-1,.44],[1,.44],[1,.62],[-1,.62]],n2),t4(n,`front`,[[.78,.74],[1.1,.78],[1.1,1.04],[.82,.98]],l2,4),t4(n,`front`,[[.98,1.06],[1.1,1.07],[1.1,1.18],[1,1.16]],c2,0),n.rect(`front`,0,.72,.5,.11,0xeeeeea,0,{off:.012}),!e){n.inset(`front`,[[-1.02,3.02],[1.02,3.02],[1.02,3.06],[-1.02,3.06]],$),n.rod([-.9,1.24,-5.75],[-.1,1.5,-5.74],.012,$).rod([.05,1.24,-5.76],[.85,1.5,-5.72],.012,$);for(let e of[.62,.74,.86,.98])n.rect(`back`,0,e,1.5,.05,$,0,{nu:3})}n.rect(`back`,0,1.5,1.9,.012,3816768,0,{nu:3}).rect(`back`,0,1.2,.5,.11,o2,0,{off:.012}),t4(n,`back`,[[.95,1],[1.12,1],[1.12,1.3],[.95,1.3]],s2,3),t4(n,`back`,[[.95,1.32],[1.12,1.32],[1.12,1.48],[.95,1.48]],c2,0),t4(n,`back`,[[.98,3.96],[1.1,3.96],[1.1,4.06],[.98,4.06]],s2,3),n.box(1.7,.12,1.5,0,4.44,3.6,0xc3c7ca,0,!1,.05),e||n.box(.9,.08,.9,0,4.44,-1.5,0xc3c7ca,0,!1,.03),n.box(.18,.42,.1,1.36,2.28,-5.86,n2,0,!0,.03),e||n.rod([1.12,2.56,-5.5],[1.36,2.52,-5.84],.02,n2,!0);let r=_2(1.215,t.z,.48,.29,!0);return{m:n,wheels:n.wheels(r)&&r}},5.9],[`minibus`,e=>{let t={z:[-2.1,1.75],y:.38,r:.45},n=new p2(h2({len:6.8,plan:[[-3.4,.97],[-2.7,1.015],[0,1.02],[2.6,1.018],[3.4,.985]],sect:[[.25,-.05],[.45,-.008],[.8,0],[1.4,-.004],[2.1,-.07],[2.5,-.14]],top:[[-3.2,2.52],[-2.4,2.59],[0,2.62],[2.4,2.61],[3.4,2.56]],nose:[[.25,-3.3],[.45,-3.375],[.8,-3.385],[1.15,-3.34],[1.4,-3.25],[2.2,-2.96],[2.6,-2.76]],tail:[[.25,3.3],[.5,3.38],[1.2,3.38],[2.2,3.27],[2.6,3.18]],bow:[.06,.11],round:[.2,.15,.16],low:.28,arch:t}),e);n.net({y:1.35,mid:2.2,half:3.4,ys:e?[2.17,1.33,.33]:[2.17,1.33,.65,.33],zs:e?[-2.4,0,2.4]:[-2.7,-1.8,-.9,0,.9,1.8,2.7],turn:e?1.2:.5,lo:e?.8:.3,hi:e?4:1.8,angle:e?1.4:.8,passes:e?0:2}),n.arches(t.z,t.y,t.r,.62).inset(`side`,[[-1.95,1.33],[-1.95,2.1],[2.98,2.1],[2.98,1.33]],t2,2,!1,.05).inset(`side`,[[-2.98,1.36],[-2.76,2.06],[-2.12,2.06],[-2.12,1.25],[-2.9,1.25]],t2,2,!1,.05).inset(`front`,[[.86,1.27],[.8,2.14]],t2,2,!0,.09).inset(`back`,[[.74,1.42],[.7,2.08]],t2,2,!0,.09);let[r,i]=n.skin.cut(n.paint,(e,t)=>2.17-t);if(n.paint=i,n.kind(1).parts.skin(n.skin,r,i2),n.cut((e,t)=>t-.33,n2).rest(0xe6dcb4,0),!e){for(let e of[-1,-.05,.9,1.85])n.lay(`side`,[[e-.035,1.31],[e+.035,1.31],[e+.035,2.11],[e-.035,2.11]],3356218,0,{off:.004,nv:2});for(let e of[-.5,.42,1.37,2.4])n.lay(`side`,[[e-.012,1.33],[e+.012,1.33],[e+.012,2.1],[e-.012,2.1]],$,0,{nv:2});n.seams([[-2.03,.9,-2.03,2.14]])}n.lay(`side`,[[-1.62,.42],[-.82,.42],[-.82,2.08],[-1.62,2.08]],3882562,0,{left:!0,off:.012,nv:4});for(let e of[-1.42,-1.02])n.lay(`side`,[[e-.155,.62],[e+.155,.62],[e+.155,2],[e-.155,2]],t2,2,{left:!0,off:.018,nv:4});n.inset(`front`,[[-.56,.86],[.56,.86],[.6,1.02],[-.6,1.02]],$).inset(`front`,[[-.86,.52],[.86,.52],[.86,.56],[-.86,.56]],n2),t4(n,`front`,[[.64,.82],[.93,.84],[.91,1.04],[.64,1.04]],l2,4),n.inset(`side`,[[-3.18,.86],[-3,.86],[-3,1.02],[-3.16,1.02]],c2,0),t4(n,`back`,[[.74,.82],[.95,.82],[.94,1],[.74,1]],s2,3),t4(n,`back`,[[.74,1.02],[.94,1.02],[.94,1.1],[.74,1.1]],c2,0),n.plates(.66,.72),e||n.seams([[2.2,.5,2.2,1.28]]),n.box(1.16,.32,.5,0,2.63,-2.6,i2,1,!1,.06).box(1.02,.22,.02,0,2.64,-2.855,t2,2).box(.16,.34,.1,1.16,1.72,-3.12,n2,0,!0,.03),e||n.rod([.95,1.95,-3],[1.14,1.9,-3.12],.014,n2,!0).rod([-.5,1.22,-3.36],[.1,1.3,-3.33],.008,$).rod([.12,1.22,-3.36],[.7,1.3,-3.29],.008,$).box(1.2,.09,1.1,0,2.63,.6,0xc9ccce,0,!1,.03);let a=[..._2(.99,[t.z[0]],.37,.22,!0),..._2(.99,[t.z[1]],.37,.4,!0,0)];return{m:n,wheels:n.wheels(a)&&a}},3.85],[`van`,e=>{let t={z:[-1.72,1.39],y:.34,r:.4},n=h2({len:5.4,plan:[[-2.7,.84],[-2,.905],[-1.2,.92],[1,.92],[2.7,.9]],sect:[[.2,-.05],[.4,-.008],[.7,0],[1.1,-.008],[1.5,-.05],[2.05,-.13]],top:[[-2,2.02],[-1.2,2.09],[0,2.11],[1.5,2.11],[2.7,2.07]],nose:[[.2,-2.6],[.4,-2.68],[.65,-2.69],[.9,-2.64],[1.06,-2.5],[1.2,-2.33],[1.9,-1.72],[2.1,-1.48]],tail:[[.2,2.6],[.5,2.68],[1,2.685],[2,2.6]],bow:[.06,.12],round:[.16,.14,.13],low:.24,arch:t}),r=new p2(n,e);if(r.net({y:1.05,mid:1.6,half:2.7,ys:e?[1.5,.3]:[1.78,1.17,.5,.3],zs:e?[-1.6,0,1.7]:[-1.8,-1.2,-.4,.5,1.4,1.9],turn:e?1.2:.5,lo:e?.7:.18,hi:e?3:1.2,angle:e?1.4:.5,passes:e?0:2}),r.arches(t.z,t.y,t.r,.58).inset(`side`,[[-2,1.2],[-1.52,1.78],[-.78,1.78],[-.78,1.17]],t2,2,!1,.06).inset(`side`,[[-.56,1.17],[-.56,1.78],[.8,1.78],[.8,1.17]],t2,2,!1,.05).inset(`front`,[[.72,1.14],[.62,1.88]],t2,2,!0,.08).inset(`back`,[[.68,1.15],[.62,1.8]],t2,2,!0,.08),r.cut((e,t,n)=>Math.max(t-.5,2.35-Math.abs(n)),r2).cut((e,t)=>t-.3,n2).rest(),r.seams([[-2.02,.5,-1.98,1.15],[-.68,.32,-.68,1.9],[.9,.34,.9,1.9],[-.66,1.92,.9,1.92],[.95,1.06,2.4,1.06]]),e||r.rect(`side`,-.86,1.03,.16,.035,r2,0,{off:.02}).rect(`side`,-.55,1.03,.16,.035,r2,0,{off:.02}).rect(`back`,0,1.06,.7,.05,r2,0,{nu:3,off:.012}).lay(`side`,[[.08,1.18],[.13,1.18],[.13,1.77],[.08,1.77]],$),r.inset(`front`,[[-.52,.74],[.52,.74],[.5,.92],[-.5,.92]],$),!e)for(let e of[.8,.86])r.rect(`front`,0,e,.98,.014,0x9da2a6,5,{nu:6,off:.01});t4(r,`front`,[[.55,.74],[.83,.78],[.79,.98],[.55,.93]],l2,4),r.inset(`side`,[[-2.55,.8],[-2.35,.84],[-2.35,.98],[-2.5,.96]],c2,0),t4(r,`back`,[[.76,.72],[.87,.72],[.845,1.16],[.745,1.16]],s2,3),r.plates(.42,.62);let i=n(1,1,-1.9)>0?r.at(`side`,-1.82,1.2)[0]:.9;r.box(.13,.24,.1,i+.1,1.33,-1.9,r2,0,!0,.03);let a=_2(.905,t.z,.34,.21);return{m:r,wheels:r.wheels(a)&&a}},3.11],[`lorry`,e=>{let t=h2({len:1.7,plan:[[-2.7,.8],[-2.3,.845],[-1.5,.855],[-1,.85]],sect:[[.4,-.04],[.7,0],[1.15,0],[1.6,-.035],[2,-.075]],top:[[-2.7,1.98],[-2,2.04],[-1,2.05]],nose:[[.4,-2.6],[.6,-2.66],[1,-2.665],[1.25,-2.62],[1.9,-2.38],[2.1,-2.28]],tail:[[.4,-1.16],[2,-1.16]],bow:[.05,.1],round:[.12,.12,.06],low:.46}),n=new p2((e,n,r)=>t(e,n,r-1.9),e);n.net({y:1.2,mid:.25,half:.78,ys:e?[1.75,.66]:[1.78,1.18,.66],zs:e?[0]:[-.2,.1,.4],turn:e?1.2:.5,lo:e?.7:.14,hi:e?2:.8,angle:e?1.4:.45,passes:e?0:2}),n.arches([0],.36,.43,.5).inset(`side`,[[-.46,1.2],[-.24,1.78],[.54,1.78],[.54,1.18]],t2,2,!1,.06).inset(`front`,[[.7,1.2],[.66,1.84]],t2,2,!0,.07),n.cut((e,t,n)=>Math.max(t-.66,n+.5),r2).rest(),n.seams([[-.5,.75,-.45,1.15],[.53,.7,.53,1.9]]),n.inset(`front`,[[.55,.82],[.55,1.02]],$,0,!0),t4(n,`front`,[[.56,.74],[.8,.76],[.78,.98],[.56,.98]],l2,4),n.rect(`front`,0,.57,.5,.11,0xeeeeea,0,{off:.012}),e||n.rect(`side`,.4,1.06,.15,.035,r2,0,{off:.02});let r=n.raw(),i=n.parts=new e2;n.box(.7,.16,4,0,.62,.6,n2).box(1,.5,.3,0,.75,-1,n2),n.box(1.8,1.98,3.62,0,1.86,.87,0xe9eaea,0,!1,.02);for(let e of[1])n.box(.02,.06,3.62,e*.905,.9,.87,0x9ba0a4,5,!0).box(.02,.05,3.62,e*.905,2.83,.87,0x9ba0a4,5,!0);if(!e){for(let e of[-.6,0,.6,1.2,1.8,2.4])n.box(.006,1.86,.03,.903,1.86,e,0xd4d6d7,0,!0);n.box(.03,1.9,.012,0,1.86,2.685,$).box(.03,1.8,.03,.3,1.86,2.69,0x9ba0a4,5,!0).box(.03,.28,.7,.82,.62,.1,9212309,5,!0),n.rod([.75,1.75,-2.35],[1,1.75,-2.42],.012,n2,!0)}n.box(1.7,.1,.06,0,.55,2.6,n2).box(.22,.12,.05,.7,.68,2.63,s2,3,!0).box(.1,.12,.055,.53,.68,2.63,c2,0,!0).box(.5,.11,.02,0,.68,2.64,o2).box(.14,.3,.08,1.02,1.55,-2.42,r2,0,!0,.02);let a=[..._2(.845,[-1.9],.35,.2,!0),..._2(.88,[1.45],.35,.4,!0,0)];n.wheels(a);let o=r.translate(0,0,-1.9),s=i.done();return n.done=()=>m2(n4([o,s])),{m:n,wheels:a}},3.35],[`tram`,e=>{let t=new p2(h2({len:8.7,plan:[[-4.35,.93],[-3.6,.985],[0,.985],[3.6,.985],[4.35,.93]],sect:[[.5,0],[4.4,0]],top:[[-4.3,4.36],[-3,4.42],[3,4.42],[4.3,4.36]],nose:[[.5,-4.25],[.9,-4.31],[2.4,-4.3],[4.4,-4.22]],tail:[[.5,4.25],[.9,4.31],[2.4,4.3],[4.4,4.22]],bow:[.12,.12],round:[.14,.16,.16],low:.42}),e),n=.93,r=-8*n/2,i=(e,t)=>{let i=Math.max(0,Math.min(7,Math.floor((e-r)/n)));return Math.abs(e-r-(i+.5)*n)-t},a=(e,t,n)=>Math.max(i(n,.385),Math.abs(t-3.42)-.36,.6-e),o=(e,t,n)=>Math.max(i(n,.385),Math.abs(t-1.85)-.43,.6-e),s=e?[-2.4,0,2.4]:Array.from({length:8},(e,t)=>[r+(t+.5)*n-.385,r+(t+.5)*n+.385]).flat();if(t.net({y:2.42,mid:3.72,half:4.35,ys:[4.2,3.78,3.06,2.28,1.42,.62],zs:s,turn:e?1.2:.5,lo:e?.8:.45,hi:e?9:2.4,angle:e?1.2:.8,passes:+!e}),e)for(let e=0;e<8;e++)t.rect(`side`,r+(e+.5)*n,3.42,.77,.72,7037526).rect(`side`,r+(e+.5)*n,1.85,.77,.86,t2,2);else{let[e,n]=t.pick(a);t.paint=n,t.kind(0).parts.wall(t.skin,t.rim(e),7166522,e=>[e[0]-.05,e[1],e[2]])}if(!e){let[e,n]=t.pick(o);t.paint=n,t.kind(2).parts.skin(t.skin,e,t2)}for(let e of[`front`,`back`])for(let[n,r]of[[1.5,2.28],[3.05,3.84]])t.inset(e,[[.26,n],[.26,r]],t2,2,!0).inset(e,[[.32,n],[.32,r],[.83,r],[.84,n]],t2,2,!1,.05);let c=t.paint;if(t.cut((e,t)=>4.2-t,0xd9d6c6).cut((e,t)=>t-.62,n2).rest(),e)t.box(1.4,.5,7.8,0,3,0,2827807);else{let e=t.skin,n=e.weld(t.skin.cut(c,(e,t)=>2.75-t)[0]),r=t=>{let n=e.normal(t);return[0,1,2].map(r=>Math.max(r?-99:0,e.p[t*3+r]-n[r]*.05))},i=t=>[...e.normal(t)].map(e=>-e);t.kind(0);for(let e=0;e<n.length;e+=3){let[a,o,s]=[n[e],n[e+2],n[e+1]];t.parts.one([r(a),r(o),r(s)],[i(a),i(o),i(s)],0xa9a28a,!0)}t.box(1.84,.02,8.3,0,2.76,0,3813156);for(let e=0;e<9;e++)t.box(.72,.42,.05,.5,3.08,-3.6+e*.9,7031338,0,!0);for(let e of[-2,0,2])t.rod([0,2.77,e],[0,4.3,e],.018,0xb8bcc0)}t.lay(`side`,[[-4,.72],[4,.72],[4,.77],[-4,.77]],0xd9d6c6,0,{nu:9,off:.014}).lay(`side`,[[-4.05,2.55],[4.05,2.55],[4.05,2.62],[-4.05,2.62]],0xd9d6c6,0,{nu:9,off:.014});for(let e of[-1,1]){let n=e<0?`front`:`back`;t.rect(n,0,2.64,1,.26,329223,0,{nu:3,off:.012}).rect(n,0,1.08,.26,.26,l2,4,{off:.03}),t4(t,n,[[.62,.96],[.76,.96],[.76,1.1],[.62,1.1]],s2,3),t.box(1.5,.16,.16,0,.5,e*4.24,n2)}for(let e of[-3.87,3.87])t.lay(`side`,[[e-.17,.68],[e+.17,.68],[e+.17,2.3],[e-.17,2.3]],t2,0,{left:!0,off:.025,nu:4,nv:3});if(!e)for(let e of[.5])t.rect(`side`,-2.1,1,.03,.5,1327148,0,{off:e*.01});t.box(1.5,.3,4.6,0,.46,0,855568).box(.5,.2,.8,0,4.5,.3,3356474).rod([0,4.6,.5],[0,5.55,4.6],.025,2369322,!1,4),e||t.box(.9,.06,5.6,0,4.43,0,9277320,0,!1,.02);let l=_2(.72,[-1.35,1.35],.39,.12,!0,0);return{m:t,wheels:t.wheels(l)&&l}},99]],a4=[[0],[1,2,3],[4],[5],[6,7],[8]],o4=()=>i4.map(([e,t,n])=>{let r=t(!1),i=t(!0),a=r.wheels.flatMap(e=>[e,{...e,x:-e.x}]);return{name:e,near:r.m.done(),far:i.m.done(),wheels:a,base:n}});function s4(e){let t=new ce({vertexColors:!0,specular:5592405,shininess:70,envMap:e,reflectivity:1,combine:1});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
      #include <envmap_fragment>`)},t}var c4=[1.5,1.4,13,4.5,2.2,22],l4=1.35,u4=[{len:4.5,wid:1.74,share:5},{len:4.3,wid:1.74,share:6},{len:11.5,wid:2.5,share:2},{len:6.8,wid:2.05,share:2},{len:5.4,wid:1.85,share:3},{len:8.7,wid:2,share:0}],d4=[0xf2f2f0,0xd8dadc,1776928,2768742,9211795,5904416,0xe9e6da,3360330];function f4(e,t,n=0,r=3){let i=t.x-e.x,a=t.z-e.z,o=(e.L+t.L)/2+2;if(i*i+a*a>o*o||Math.abs(e.y-t.y)>r)return 0;let s=Math.sin(e.h),c=-Math.cos(e.h),l=Math.sin(t.h),u=-Math.cos(t.h),d=9;for(let[r,o]of[[s,c],[-c,s],[l,u],[-u,l]]){let f=(e.L/2+n)*Math.abs(s*r+c*o)+(e.W/2+n)*Math.abs(s*o-c*r)+t.L/2*Math.abs(l*r+u*o)+t.W/2*Math.abs(l*o-u*r)-Math.abs(i*r+a*o);if(f<=0)return 0;f<d&&(d=f)}return d}function p4(e,t,n=0){let r=f4(e,t,n);if(!r)return null;let i=t.x-e.x,a=t.z-e.z,o=Math.sin(e.h),s=-Math.cos(e.h),c=Math.sin(t.h),l=-Math.cos(t.h),u=0,d=0,f=9;for(let[r,p]of[[o,s],[-s,o],[c,l],[-l,c]]){let m=i*r+a*p,h=(e.L/2+n)*Math.abs(o*r+s*p)+(e.W/2+n)*Math.abs(o*p-s*r)+t.L/2*Math.abs(c*r+l*p)+t.W/2*Math.abs(c*p-l*r)-Math.abs(m);h<f-1e-6&&(f=h,u=m<0?-r:r,d=m<0?-p:p)}return{pen:r,x:u,z:d}}var m4=6,h4=[[0,0],[4,4],[6,6],[9,9],[13,13],[18,18],[24,24],[5,13],[13,5],[5,22],[22,5],[11,22],[22,11]],g4=e=>Math.atan2(Math.sin(e),Math.cos(e)),_4=4.5,e3=[0xb01c22,0xf0b81c,0xd8571f,0xd9c9a3,0xd8dadc,1998149,0xb5201f],t3=[0xb5161b,3116878,4891606],n3=class{map;level;red;group=new he;movers=[];parked=[];enabled=!0;tracks=[];bodies=[];me={x:0,y:0,z:0,h:0,L:4.1,W:1.75};models=o4();near3;far3;rims;shade;M=new ht;Q=new hr;E=new n(0,0,0,`YXZ`);P=new B;S=new B(1,1,1);wait=0;tick=0;seen=-1;taken=new Map;piers=new Map;posts=[];tight=0;pillars(e){let t=this.map;for(let n=0;n<e.length;n+=2){let r=e[n],i=e[n+1],a=!1,o=!1;for(let e of t.near(r,i,14)){let n=t.edges[e.e],a=e=>t.at[e].some(e=>t.edges[e].st===0);if(n.st===1||n.st===2&&!(e.s<15&&a(n.a))&&!(e.s>n.len-15&&a(n.b)))continue;let o=t.pose(e.e*2,e.s),s=(r-o.x)*o.fx+(i-o.z)*o.fz,c=(i-o.z)*o.fx-(r-o.x)*o.fz;if(Math.abs(c)>n.w/2+2)continue;let l=this.near.get(e.e);l?l.push([e.s+s,c]):this.near.set(e.e,[[e.s+s,c]])}for(let e of t.near(r,i,14)){let n=t.edges[e.e];if(n.st!==0||e.d>n.w/2+.3)continue;let r=e.side<0?0:1,i=this.piers.get(e.e)??[0,0],s=Math.max(i[r],n.w/2-e.d+.5);(n.ow?n.w-s-i[1-r]:n.w/2-s)<2.6?o=!0:(i[r]=s,this.piers.set(e.e,i),a=!0)}o&&this.tight++,(a||o)&&this.posts.push({x:r,y:this.map.pose(t.near(r,i,14)[0].e*2,t.near(r,i,14)[0].s).y,z:i,h:0,L:.4,W:.4})}this.arcs.clear(),this.joins.clear();for(let[e,t]of this.piers)this.taken.set(e,[...t]);this.postAt.clear();for(let e of this.posts){let t=`${Math.floor(e.x/16)}_${Math.floor(e.z/16)}`,n=this.postAt.get(t);n?n.push(e):this.postAt.set(t,[e])}}postAt=new Map;shy(e,t,n){let r=Math.floor(t.x/16),i=Math.floor(t.z/16),a=u4[e],o=Math.sin(t.h),s=-Math.cos(t.h),c=a.wid/2+.28,l=0,u=0;for(let e=r-1;e<=r+1;e++)for(let r=i-1;r<=i+1;r++)for(let i of this.postAt.get(`${e}_${r}`)??[]){let e=i.x-t.x,r=i.z-t.z,d=e*o+r*s,f=r*o-e*s;d<-a.len/2-.3||d>a.len/2+.3+n||Math.abs(f)>=c||Math.abs(i.y-t.y)>3||(f>0?u=Math.max(u,c-f):l=Math.max(l,c+f))}return u&&l?0:l-u}constructor(e,t,n,r=null){this.map=e,this.level=t,this.red=n;let i=s4(r),a=e=>a4[5].includes(e)?8:a4[0].includes(e)||a4[1].includes(e)||a4[4].includes(e)?218:58,o=(e,t,n=!0)=>{let r=new w(e,i,t);return r.frustumCulled=!1,r.count=0,n&&(r.setColorAt(0,new G(1,1,1)),e.setAttribute(`brake`,new _(new Float32Array(t),1)),e.setAttribute(`dent`,new _(new Float32Array(t*3),3))),this.group.add(r),r};this.near3=this.models.map((e,t)=>o(e.near,a(t))),this.far3=this.models.map((e,t)=>o(e.far,a(t))),this.rims=[r4(!1),r4(!0)].map(e=>o(e,640,!1)),this.shade=new w(new N(1,1).rotateX(-Math.PI/2),new ar({map:_h(),transparent:!0,depthWrite:!1}),226),this.shade.frustumCulled=!1,this.shade.count=0,this.group.add(this.shade)}rails(e){this.tracks=e.map(e=>{let t=[0];for(let n=2;n<e.p.length;n+=2)t.push(t[t.length-1]+Math.hypot(e.p[n]-e.p[n-2],e.p[n+1]-e.p[n-1]));return{...e,c:t,len:t[t.length-1]}})}room(e){let t=this.map.edges[e>>1],n=this.taken.get(e>>1)??[0,0],[r,i]=e&1?[n[1],n[0]]:n;return[-t.w/2+r,t.ow?t.w/2-i:(r-i)/2]}lanes(e){let t=this.map.edges[e>>1],[n,r]=this.room(e),i=Math.floor((r-n)/2.9);return Math.max(1,Math.min(5,t.ow&&t.ln?Math.min(t.ln,i):i))}bounds(e,t){let n=this.map.edges[e>>1],[r,i]=this.map.span(e,t),a=this.taken.get(e>>1)??[0,0],[o,s]=e&1?[a[1],a[0]]:a;o&&(r=Math.max(r,o-n.w/2)),s&&(i=Math.min(i,n.w/2-s));let c=n.ow?null:av(n.id,e&1?n.len-t:t);return c?e&1?[-c[1]-3.3,-c[1]]:[Math.max(r,c[0]-3.3),c[0]]:[r,n.ow?i:(r+i)/2]}joins=new Map;offset(e,t,n){let r=this.lanes(e);t=Math.min(t,r-1);let i=this.joins.get(e);if(i===void 0){let t=this.map.edges[e>>1],n=t=>this.bounds(e,t);this.joins.set(e,i=(e&1?null:rv(t.id,n,t.len,r))??_0(n,t.len,r))}if(i)return ev(i,t,n);let[a,o]=this.bounds(e,n);return a+(t+.5)*(o-a)/r}slim=new Map;narrow(e){let t=this.slim.get(e);if(t===void 0){let n=this.map.edges[e],r=this.map.spans[e],i=n.w;if(r)for(let e=0;e<r.length;e+=2)i=Math.min(i,n.w+(r[e+1]-r[e])/10);t=!n.ow&&i<4.6,this.slim.set(e,t)}return t}cab(e,t){let n=this.map.place(e).den,r=Math.random();return/^Islands/.test(n)&&t.x<-11500?t.z>400||r<.3?t3[2]:r<.6?t3[1]:t3[0]:t3[/^(North|Tai Po|Yuen Long|Tuen Mun)/.test(n)?+(r<.75):/^Sai Kung/.test(n)?+(r<.3):0]}fits(e,t){let n=this.map.edges[e>>1],[r,i]=this.room(e);return i-r>(t===2?3:2.25)&&!this.narrow(e>>1)&&(t!==2||n.w>6)}sight=null;hideNear(e,t){if(!e){this.sight=null;return}let n=Math.max(1,Math.hypot(e.x-t.x,e.z-t.z)-2.2),r=Math.atan2(t.x-e.x,e.z-t.z),i=n/2;this.sight={x:e.x+Math.sin(r)*i,y:t.y,z:e.z-Math.cos(r)*i,h:r,L:n+1,W:1.4}}near=new Map;dodge(e,t,n,r){let i=this.near.get(e>>1);if(!i)return n;let a=this.map.edges[e>>1],o=e&1,s=o?a.len-t:t,c=o?-n:n,l=u4[r].wid/2+.32,u=Math.max(5,u4[r].len/2+3.5),d=e=>e.flatMap(e=>[e[1]-l,e[1]+l]).filter(t=>Math.abs(t)<a.w/2+.5&&e.every(e=>Math.abs(e[1]-t)>l-.01)).sort((e,t)=>Math.abs(e-c)-Math.abs(t-c))[0],f=i.filter(e=>Math.abs(e[0]-s)<u+12);if(!f.length||f.every(e=>Math.abs(e[1]-c)>=l))return n;let p=d(f);if(p===void 0&&(f=f.filter(e=>Math.abs(e[0]-s)<13),p=d(f)),p===void 0||f.every(e=>Math.abs(e[1]-c)>=l))return n;let m=Math.min(...f.filter(e=>Math.abs(e[1]-c)<l).map(e=>Math.max(0,Math.abs(e[0]-s)-u)/12)),h=1-Math.min(1,m),g=c+(p-c)*h*h*(3-2*h);return o?-g:g}routes=[];on=new Map;blinds=null;lines(e){this.routes=e.r,this.on=new Map(Object.entries(e.d).map(([e,t])=>[+e,t])),this.blinds=new fv(e.r,58),this.group.add(this.blinds.group)}pick(e,t,n=-1){if(t===5){let t=this.tracks[e].n;return t.length?t[Math.floor(Math.random()*t.length)]:-1}let r=this.map.next(e);if(n>=0){let i=r.filter(r=>r!==(e^1)&&this.on.get(r)?.includes(n)&&this.room(r)[1]-this.room(r)[0]>u4[t].wid+.1);if(i.length)return i[Math.floor(Math.random()*i.length)]}let i=r.filter(n=>n!==(e^1)&&this.fits(n,t)),a=i.length?i:r.filter(e=>{let[n,r]=this.room(e);return r-n>u4[t].wid+.1});return a.length?a[Math.floor(Math.random()*a.length)]:-1}len(e,t){return t===5?this.tracks[e].len:this.map.edges[e>>1].len}pose(e,t,n,r){let i=this.spot(e,t,n,r),a=e===5?0:this.map.edges[t>>1].len,o=Math.min(2.5,n,a-n);if(o<.5)return i;let s=this.spot(e,t,n-o,r),c=this.spot(e,t,n+o,r),l=g4(c.h-s.h);if(Math.abs(l)<.2)return i;let u=(s.x+c.x)/2,d=(s.z+c.z)/2,f=l/2;for(let i=1;i<10;i++){let a=this.spot(e,t,n-o+o*i/5,r);u+=a.x,d+=a.z,f+=g4(a.h-s.h)}return{...i,x:u/10,z:d/10,h:s.h+f/10}}spot(e,t,n,r){if(e===5){let e=this.tracks[t];n=Math.max(0,Math.min(e.len,n));let r=1;for(;r<e.c.length-1&&e.c[r]<n;)r++;let i=r*2-2,a=(n-e.c[r-1])/(e.c[r]-e.c[r-1]||1),o=e.p[i+2]-e.p[i],s=e.p[i+3]-e.p[i+1];return{x:e.p[i]+o*a,z:e.p[i+1]+s*a,y:NaN,h:Math.atan2(o,-s),p:0}}let i=this.map.edges[t>>1],a=this.map.pose(t,Math.max(0,Math.min(i.len,n))),o=this.dodge(t,n,this.offset(t,r,n),e);return{x:a.x-a.fz*o,z:a.z+a.fx*o,y:a.y,h:Math.atan2(a.fx,-a.fz),p:Math.atan(a.slope)}}curves=new Map;bends(e){let t=0;e[0].forEach((n,r)=>{t+=n;let i=this.map.outgoing(this.map.endOf(t))[e[1][r]];i!==void 0&&this.curves.set(`${t}_${i}`,e[2][r])}),this.arcs.clear()}cut(e,t){let n=this.map.edges[e>>1],r=this.map.edges[t>>1],i=t=>{let r=this.map.pose(e,n.len-t);return Math.atan2(r.fx,-r.fz)},a=Math.min(n.len*.5,26),o=i(a),s=this.map.pose(t,Math.min(r.len*.5,26)),c=e=>Math.abs(g4(e-o)),l=n.len*.45;if(c(Math.atan2(s.fx,-s.fz))<.45){for(let e=Math.min(16,a);e>1;--e)if(c(i(e))>.35)return Math.min(e+7,l)}return Math.min(m4,l)}arcs=new Map;arc(e,t,n,r,i){let a=`${e}_${t}_${n}_${r}_${i}`,o=this.arcs.get(a);if(o)return o;this.arcs.size>4e3&&this.arcs.clear();let s=this.map.edges[t>>1],c=this.map.edges[r>>1],l=this.curves.size&&s.st===0&&c.st===0?h4[this.curves.get(`${t}_${r}`)??0]:null,u=l?Math.min(l[0],s.len*.45):this.cut(t,r),d=l?Math.min(l[1],c.len*.45):this.cut(r^1,t^1),f=this.pose(e,t,s.len-u,n),p=this.pose(e,r,d,i),m=Math.hypot(p.x-f.x,p.z-f.z)*.38,h=[f.x,f.x+Math.sin(f.h)*m,p.x-Math.sin(p.h)*m,p.x],g=[f.z,f.z-Math.cos(f.h)*m,p.z+Math.cos(p.h)*m,p.z],_=[],v=[0];for(let e=0;e<=12;e++){let t=e/12,n=1-t,r=[n*n*n,3*n*n*t,3*n*t*t,t*t*t],i=r.reduce((e,t,n)=>e+t*h[n],0),a=r.reduce((e,t,n)=>e+t*g[n],0);e&&v.push(v[e-1]+Math.hypot(i-_[e*2-2],a-_[e*2-1])),_.push(i,a)}return o={from:u,to:d,pts:_,c:v,turn:Math.abs(g4(p.h-f.h)),ha:f.h,hb:p.h},this.arcs.set(a,o),o}track(e,t){if(e.kind===5){let n=this.len(e.dir,5)-e.s;return{...t>n&&e.next>=0?this.pose(5,e.next,t-n,0):this.pose(5,e.dir,e.s+t,e.lane),rate:1}}let n=this.map.edges[e.dir>>1].len,r=e.s+t,i=r>n&&e.next>=0,a=i||r>n-26?this.nextLane(e):0,o=i?this.pose(e.kind,e.next,r-n,a):this.pose(e.kind,e.dir,r,e.lane),s=null,c=0;if(e.next>=0&&e.next!==(e.dir^1)&&r>n-26){let t=this.arc(e.kind,e.dir,e.lane,e.next,a),i=r-n+t.from;i>0&&i<t.from+t.to&&(s=t,c=i)}if(!s&&e.prev>=0&&e.prev!==(e.dir^1)&&r<26){let t=this.arc(e.kind,e.prev,e.was,e.dir,e.lane),n=r+t.from;n<t.from+t.to&&(s=t,c=n)}if(!s)return{...o,rate:1};let l=s.c[12],u=c/(s.from+s.to)*l,d=1;for(;d<12&&s.c[d]<u;)d++;let f=(u-s.c[d-1])/(s.c[d]-s.c[d-1]||1),p=s.pts,m=e=>e<1?s.ha:e>11?s.hb:Math.atan2(p[e*2+2]-p[e*2-2],p[e*2-1]-p[e*2+3]),h=m(d-1);return{x:p[d*2-2]+(p[d*2]-p[d*2-2])*f,z:p[d*2-1]+(p[d*2+1]-p[d*2-1])*f,y:o.y,h:h+g4(m(d)-h)*f,p:o.p,rate:Math.max(.6,Math.min(2.5,(s.from+s.to)/(l||1)))}}floor(e,t){if(e.kind!==5&&this.map.edges[e.dir>>1].st!==0)return t;let n=this.level.at(e.x,e.z);return isNaN(n)?isNaN(t)?e.y:t:n}body(e){return{x:e.x,y:e.y,z:e.z,h:e.h,L:u4[e.kind].len,W:u4[e.kind].wid}}nextLane(e){if(e.kind===5||e.next<0)return 0;let t=this.lanes(e.dir),n=this.lanes(e.next);return Math.min(n-1,Math.round(e.lane*(n-1)/Math.max(1,t-1)))}spawn(e,t,n,r){e.live=!1;let i=t>=58,a=5,o=0,s=0,c=-1;if(i){if(!this.tracks.length||(o=Math.floor(Math.random()*this.tracks.length),(s=this.tracks[o].len)<12))return}else{let e=Math.random()*6.283,t=r+Math.random()*(290-r),i=this.map.near(n.x+Math.cos(e)*t,n.z+Math.sin(e)*t,40).filter(e=>this.map.edges[e.e].len>25);if(!i.length)return;let l=i[Math.floor(Math.random()*Math.min(3,i.length))].e;if(o=this.map.open(l*2+1)&&Math.random()<.5?l*2+1:l*2,!this.map.open(o))return;s=this.map.edges[l].len;let u=Math.random()*u4.reduce((e,t)=>e+t.share,0);for(a=0;(u-=u4[a].share)>0;)a++;if(this.on.size){let e=this.on.get(o)??[];a===1&&Math.random()<Math.min(.3,e.length/60)&&(a=2);let t=a===2||a===3?e.filter(e=>this.routes[e][2]===+(a===3)):[],n=t.filter(e=>!this.movers.some(t=>t.live&&t.route===e)),r=n.length?n:t;r.length?c=r[Math.floor(Math.random()*r.length)]:(a===2||a===3&&!(e.length&&Math.random()<.3))&&(a=1)}if(!this.fits(o,a)&&(a=1,c=-1,!this.fits(o,1)))return}e.kind=a,e.dir=o,e.lane=i?0:Math.floor(Math.random()*this.lanes(o)),e.s=6+Math.random()*(s-12),e.prev=-1,e.was=0,e.next=this.pick(o,a,c);let l=this.track(e,0),u=Math.hypot(l.x-n.x,l.z-n.z),d=((l.x-n.x)*n.fx+(l.z-n.z)*n.fz)/(u||1);if(u<r||u>310||r>60&&d>.55&&u<230)return;Object.assign(e,{x:l.x,y:l.y,z:l.z,h:l.h,p:l.p}),e.y=this.floor(e,isNaN(l.y)?0:l.y);let f=this.body(e);f4(f,this.me,3)||this.movers.some(t=>t!==e&&t.live&&f4(f,this.body(t),1.5))||(e.look=a4[a][a===4?+(Math.random()<.35):Math.floor(Math.random()*a4[a].length)],e.run=e.turn=e.stop=0,e.shove=e.dent=null,e.near=!1,e.v=5,e.top=i?8:8.5+Math.random()*5,e.route=c,c>=0&&this.blinds?.show(c,new Set(this.movers.filter(e=>e.live).map(e=>e.route))),e.still=0,e.room=20,e.live=!0,e.col=new G(a===0?this.cab(o>>1,e):c>=0?e3[this.routes[c][1]]:a===2?[0xf0b81c,0xb01c22][Math.random()<.6?0:1]:a===3?this.on.size?e3[6]:[1998149,0xb5201f][Math.random()<.7?0:1]:a===4?[0xf0f0ee,0xf0f0ee,4878245][Math.floor(Math.random()*3)]:a===5?1858108:d4[Math.floor(Math.random()*d4.length)]),this.bodies[t]=f)}wall=()=>!1;slide(e,t,n){let r=e.shove;if(Math.hypot(r.vx,r.vz)<.15&&Math.abs(r.w)<.1)return r.vx=r.vz=r.w=0,r.daze-=n,r.daze<0&&(e.shove=null),!!e.shove;let i={x:e.x+r.vx*n,y:e.y,z:e.z+r.vz*n,h:g4(e.h+r.w*n),L:e.L,W:e.W},a={x:e.x,y:e.y,z:e.z,h:e.h,L:e.L,W:e.W},o=t=>{if(!t||t===e||Math.abs(t.x-i.x)>14||Math.abs(t.z-i.z)>14)return!1;let n=f4(i,t,.08,_4);return n>.02&&n>f4(a,t,.08,_4)+1e-4},s=Math.sin(i.h),c=-Math.cos(i.h);return[-1,0,1].some(t=>[-1,1].some(n=>{let r=i.x+s*t*e.L*.46-c*n*e.W*.46,a=i.z+c*t*e.L*.46+s*n*e.W*.46;return this.wall(r,a,e.y)}))||this.bodies.some((e,n)=>n!==t&&o(e))||this.parked.some(o)||this.posts.some(o)?r.vx=r.vz=r.w=0:(e.x=i.x,e.z=i.z,e.h=i.h),!0}after(e,t,n,r,i){if(r>=66||Math.abs(g4(n.h-e.h))>.4)return!1;let a=(n.x-e.x)*Math.sin(e.h)-(n.z-e.z)*Math.cos(e.h)+(n.L-t)/2;return a<-.05||a<.05&&r>i}look(e,t){let n=u4[e.kind],r=this.len(e.dir,e.kind)-e.s,i=Math.min(34,e.v*e.v/5+7),a=this.bodies.filter((r,a)=>a!==t&&r&&Math.abs(r.y-e.y)<_4&&Math.hypot(r.x-e.x,r.z-e.z)<i+n.len/2+8&&!f4(this.bodies[t],r,0,_4)&&!this.after(e,n.len,r,a,t)),o=i+2;for(let t=1.5;t<=i&&a.length;t+=t<7?1.8:3.5){let r=this.track(e,t),i={x:r.x,y:e.y,z:r.z,h:r.h,L:n.len,W:n.wid};if(a.some(e=>f4(i,e,.12,_4))){o=Math.max(0,t-3);break}}if(e.kind===5){let t=this.map.near(e.x,e.z,9).find(t=>{let n=this.map.edges[t.e],r=this.map.pose(t.e*2,t.s);return n.st===0&&Math.abs(r.fx*Math.sin(e.h)-r.fz*Math.cos(e.h))>.9});if(t){let r=this.map.pose(t.e*2,t.s),i=r.fx*Math.sin(e.h)-r.fz*Math.cos(e.h)>0,a=t.e*2+ +!i,s=i?this.map.edges[t.e].len-t.s:t.s;s>10&&s<40&&this.red(a)&&(o=Math.min(o,s-8-n.len/2))}}else{let t=this.map.edges[e.dir>>1];r>t.w/2+n.len/2&&r<60&&this.red(e.dir)&&(o=Math.min(o,r-Math.min(9,t.len*.4)-n.len/2))}return Math.max(0,o)}cabs=new Float32Array;land=null;bays(e,t){if(t&&this.cabs.length){let n=[];for(let e=0;e<this.cabs.length;e+=4)Math.hypot(this.cabs[e]-t.x,this.cabs[e+1]-t.z)<650&&n.push(...this.cabs.subarray(e,e+4));e=[new Float32Array(n),...e]}this.parked=[],this.taken.clear(),this.arcs.clear(),this.joins.clear();for(let[e,t]of this.piers)this.taken.set(e,[...t]);let n=0,r=(e,t,r,i,a,o)=>{let s=+(o===null&&a<.16),c=u4[o===null?s?4:1:0];this.Q.setFromEuler(this.E.set(0,-i,0,`YXZ`));let l=new Float32Array(this.M.compose(this.P.set(e,t,r),this.Q,this.S.set(1,1,1)).elements),u=Math.floor(a*7919);this.shade.setMatrixAt(66+n++,this.M.compose(this.P.set(e,t+.05,r),this.Q,this.S.set(c.wid+.35,1,c.len+.3))),this.parked.push({x:e,y:t,z:r,h:i,L:c.len,W:c.wid,look:o===null?s?a4[4][u%5?0:1]:a4[1][u%3]:0,near:!1,m:l,col:new G(o??d4[Math.floor(a*997)%d4.length])})},i=[];for(let a of e)for(let e=0;e<a.length;e+=4){let o=a[e],s=a[e+1],c=a[e+2],l=a[e+3]<0?t3[Math.floor(-a[e+3]/10)]:null,u=l===null?a[e+3]:5,d=Math.abs(Math.sin(o*12.9898+s*78.233)*43758.5453)%1;if(d>.78||n>=160)continue;let f=this.map.near(o,s,14).filter(e=>this.map.edges[e.e].st===0),p=f[0];if(!p){t&&this.land&&l===null&&i.push({d:Math.hypot(o-t.x,s-t.z),b:a.subarray(e,e+4)});continue}let m=!0,h=[];for(let e of f){let t=this.map.edges[e.e],n=this.map.pose(e.e*2,e.s),r=Math.abs(n.fx*Math.sin(c)-n.fz*Math.cos(c)),i=r*.95+Math.sqrt(1-Math.min(1,r*r))*u/2,a=e.d-i;if(a>=t.w/2||e.s<.5||e.s>t.len-.5)continue;let o=e.side<0?0:1,s=this.taken.get(e.e)??[0,0],l=Math.max(s[o],t.w/2-a+.15);if(t.w-l-s[1-o]<(t.ow?2.5:5)||a<1){m=!1;break}h.push([e.e,o,l])}if(!m)continue;for(let[e,t,n]of h){let r=this.taken.get(e)??[0,0];r[t]=n,this.taken.set(e,r)}let g=this.map.pose(p.e*2,p.s),_=this.map.edges[p.e],v=(g.fx*Math.sin(c)-g.fz*Math.cos(c))*(_.ow||p.side<0?1:-1)>=0?c:c+Math.PI,y=this.level.at(o,s);isNaN(y)||r(o,y,s,v,d,l)}for(let{b:[e,t,a]}of i.sort((e,t)=>e.d-t.d)){if(n>=160)break;let i=this.land(e,t);i!==null&&!isNaN(i)&&r(e,i,t,a,Math.abs(Math.sin(e*12.9898+t*78.233)*43758.5453)%1,null)}this.movers.forEach((e,t)=>{e.live&&e.kind!==5&&this.parked.some(t=>f4(this.body(e),t,.2))&&(e.live=!1,this.bodies[t]={x:1e9,y:0,z:1e9,h:0,L:1,W:1})})}most=[58,8];calm=!1;density(e,t){this.most=e===`off`?[0,0]:e===`light`?[22,3]:[58,8],this.calm=!0;let n=e=>{let n=(e.x-t.x)*t.fx+(e.z-t.z)*t.fz,r=Math.hypot(e.x-t.x,e.z-t.z);return(n<-6?1e4:0)+r};for(let e of[0,1]){let t=this.movers.map((e,t)=>({m:e,i:t})).filter(t=>t.m.live&&(t.i<58?0:1)===e).sort((e,t)=>n(t.m)-n(e.m));for(let{m:n,i:r}of t.slice(0,Math.max(0,t.length-this.most[e])))n.live=!1,this.bodies[r].x=1e9}}lamps(){let e=[];for(let t of this.movers){if(!t.live)continue;let n=u4[t.kind],r=Math.sin(t.h),i=-Math.cos(t.h),a=n.wid/2-.22,o=n.len/2+.04,s=Math.tan(t.p)*o;for(let n of[-a,a]){e.push(t.x+r*o-i*n,t.y+.68+s,t.z+i*o+r*n,.9,.88,.78,.55);let a=.45+t.stop*.55;e.push(t.x-r*o-i*n,t.y+.85-s,t.z-i*o+r*n,a,a*.06,a*.03,.4)}}return e}update(e,t){if(this.group.visible=this.enabled,!this.enabled)return;e=Math.min(e,.05),this.tick++;let n=this.me,r=Math.hypot(t.x-n.x,t.z-n.z)>12;if(n.x=t.x,n.y=t.y,n.z=t.z,n.h=t.h,this.bodies[66]=n,!this.movers.length)for(let e=0;e<66;e++){let t={kind:0,dir:0,s:0,lane:0,prev:-1,was:0,v:0,top:10,x:0,y:0,z:0,h:0,p:0,next:-1,col:new G,live:!1,still:0,room:0,look:0,run:0,turn:0,stop:0,near:!1,route:-1};this.movers.push(t),this.bodies[e]={x:1e9,y:0,z:1e9,h:0,L:1,W:1}}let i=e=>{this.movers[e].live=!1,this.bodies[e].x=1e9};if(r&&this.movers.forEach((e,r)=>{e.live&&(Math.hypot(e.x-t.x,e.z-t.z)>330||f4(this.bodies[r],n,2))&&i(r)}),this.wait-=e,this.wait<0||r){this.wait=.1,r&&(this.calm=!1);let e=r||!this.calm&&this.movers.every(e=>!e.live),n=[0,0];this.movers.forEach((e,t)=>{e.live&&n[t<58?0:1]++}),this.movers.forEach((r,a)=>{let o=Math.hypot(r.x-t.x,r.z-t.z),s=o>45&&(r.x-t.x)*t.fx+(r.z-t.z)*t.fz<0;r.live&&(o>330||r.still>50||r.still>25&&s)&&i(a);let c=a<58?0:1;if(!r.live&&n[c]<this.most[c]){for(let n=0;n<(e?8:1)&&!r.live;n++)this.spawn(r,a,t,e?14:105);r.live&&n[c]++}})}this.movers.forEach((t,n)=>{if(!t.live)return;if(t.shove){let r=t.x,i=t.z,a=this.body(t);a.shove=t.shove;let o=this.slide(a,n,e);t.shove=a.shove,t.x=a.x,t.z=a.z,t.h=a.h;let s=(t.x-r)*Math.sin(t.h)-(t.z-i)*Math.cos(t.h);if(t.run+=s,t.s=Math.max(0,Math.min(this.len(t.dir,t.kind)-.1,t.s+s)),t.y+=(this.floor(t,t.y)-t.y)*Math.min(1,e*12),this.bodies[n]=this.body(t),t.v=t.shove?Math.max(0,t.shove.vx*Math.sin(t.h)-t.shove.vz*Math.cos(t.h)):0,t.room=0,t.stop=1,o)return;t.still=0}let r=u4[t.kind],a=this.len(t.dir,t.kind),o=a-t.s;t.room=(this.tick+n)%3==0?this.look(t,n):Math.max(0,t.room-t.v*e);let s=t.room,c=t.top;if(t.next<0)s=Math.min(s,o-r.len/2-.5);else if(o<22){let e=t.kind===5?this.pose(5,t.dir,a,0).h-this.pose(5,t.next,0,0).h:t.next===(t.dir^1)?Math.PI:this.arc(t.kind,t.dir,t.lane,t.next,this.nextLane(t)).turn;c=Math.min(c,Math.max(3.4,c*(1-(1-Math.cos(e))*.75)))}if(t.next<0&&o<r.len/2+2){i(n);return}let l=t.v,u=Math.min(c,s<.4?0:Math.sqrt(5.6*s));if(t.v=Math.max(0,t.v+Math.max(-7.5*e,Math.min((t.kind===5?1.2:2.3)*e,u-t.v))),s<.4&&(t.v=Math.max(0,t.v-10*e)),t.still=t.v<.2?t.still+e:0,e&&(t.stop=t.v<.15||(t.v-l)/e<-.9?1:Math.max(0,t.stop-e*5)),t.v<.02)return;let d={x:t.x,z:t.z,h:t.h,s:t.s,dir:t.dir,next:t.next,lane:t.lane,p:t.p,prev:t.prev,was:t.was};if(t.s+=t.v*e*this.track(t,0).rate,t.s>=a&&t.next>=0){let e=this.nextLane(t);t.prev=t.dir,t.was=t.lane,t.s-=a,t.dir=t.next,t.lane=e,t.next=this.pick(t.dir,t.kind,t.route)}let f=this.track(t,0),p=t.kind===5?Math.min(1,e*9):1-Math.exp(-e*Math.min(5,.6+t.v*.5));t.x+=Math.sin(f.h)*t.v*e,t.z-=Math.cos(f.h)*t.v*e;let m=t.kind!==5&&this.map.edges[t.dir>>1].st===0;if(m){let e=this.shy(t.kind,f,9);f.x+=Math.cos(f.h)*e,f.z+=Math.sin(f.h)*e}if(t.x+=(f.x-t.x)*p,t.z+=(f.z-t.z)*p,t.h+=g4(f.h-t.h)*p,m){let n=t.v*e*.6+.02,r=Math.max(-n,Math.min(n,this.shy(t.kind,t,1)));t.x+=Math.cos(t.h)*r,t.z+=Math.sin(t.h)*r}t.p+=(f.p-t.p)*p;let h=this.body(t),g=this.bodies[n],_=e=>{for(let r=0;r<=66;r++){let i=this.bodies[r];if(r===n||Math.abs(i.x-t.x)>14||Math.abs(i.z-t.z)>14)continue;let a=f4(e,i,.08,_4);if(a>.02&&a>f4(g,i,.08,_4)+1e-4)return r}return-1},v=_(h);if(v>=0&&t.kind!==5&&this.after(d,r.len,this.bodies[v],v,n)&&(t.x=d.x+Math.sin(d.h)*t.v*e,t.z=d.z-Math.cos(d.h)*t.v*e,t.h=d.h,h=this.body(t),v=_(h)),v>=0){Object.assign(t,d),t.v=0,t.room=0;return}for(let e of this.parked)if(Math.abs(e.x-t.x)<14&&Math.abs(e.z-t.z)<14){let n=f4(h,e,.05);if(n>.02&&n>f4(g,e,.05)+1e-4){Object.assign(t,d),t.v=0,t.room=0;return}}t.y+=(this.floor(t,f.y)-t.y)*Math.min(1,e*12),h.y=t.y,this.bodies[n]=h;let y=t.v*e;t.run+=y,y>.001&&(t.turn+=(Math.max(-.6,Math.min(.6,Math.atan(this.models[t.look].base*g4(t.h-d.h)/y)))-t.turn)*Math.min(1,e*6))});for(let t of this.parked)t.shove&&(this.slide(t,-1,e),this.Q.setFromEuler(this.E.set(0,-t.h,0,`YXZ`)),t.m.set(this.M.compose(this.P.set(t.x,t.y,t.z),this.Q,this.S.set(1,1,1)).elements),this.shade.setMatrixAt(66+this.parked.indexOf(t),this.M.compose(this.P.set(t.x,t.y+.05,t.z),this.Q,this.S.set(t.W+.35,1,t.L+.3))));this.draw(t)}W=new ht;R=new hr;U=new n(0,0,0,`YXZ`);draw(e){let t=this.near3.map(()=>0),n=this.far3.map(()=>0),r=[0,0],i=(t,n)=>{t.near=Math.hypot(t.x-e.x,t.z-e.z)-n*1.5<(t.near?72:64)&&r[0]<634&&r[1]<634},a=(e,i,a,o,s)=>{let c=(e.near?this.near3:this.far3)[e.look],l=e.near?t:n,u=l[e.look]++;if(u>=c.instanceMatrix.count)l[e.look]--;else{c.setMatrixAt(u,i),c.setColorAt(u,e.col),c.geometry.attributes.brake.setX(u,s);{let t=e.dent;c.geometry.attributes.dent.setXYZ(u,t?t[0]:0,t?t[1]:0,t?t[2]:0)}if(e.near)for(let t of this.models[e.look].wheels){let e=+t.heavy,n=t.x<0;this.R.setFromEuler(this.U.set((n?1:-1)*a/t.r,(n?Math.PI:0)-(t.steer?o:0),0,`YXZ`)),this.rims[e].setMatrixAt(r[e]++,this.W.compose(this.P.set(t.x,t.r,t.z),this.R,this.S.set(t.w,t.r,t.r)).premultiply(i))}}};this.blinds?.begin();for(let e=0;e<66;e++){let t=this.movers[e],n=u4[t.kind],r=t.live&&!(this.sight&&f4(this.sight,this.body(t),.3)),o=+!!r;this.P.set(t.x,t.y,t.z),this.Q.setFromEuler(this.E.set(t.p,-t.h,0,`YXZ`)),this.M.compose(this.P,this.Q,this.S.set(1,1,1)),r&&(i(t,n.len),a(t,this.M,t.run,t.turn,t.stop),t.route>=0&&this.blinds?.put(t.route,t.kind===3,this.M)),this.P.set(t.x,t.y+.05,t.z),this.shade.setMatrixAt(e,this.M.compose(this.P,this.Q,this.S.set((n.wid+.35)*o,o,(n.len+.3)*o)))}this.blinds?.end();for(let e of this.parked)this.sight&&f4(this.sight,e,.3)||(i(e,e.L),a(e,this.M.fromArray(e.m),0,0,0));let o=(e,t)=>{e.count=t;for(let n of[e.instanceMatrix,e.instanceColor,e.geometry.attributes.brake,e.geometry.attributes.dent])n&&t&&(n.clearUpdateRanges(),n.addUpdateRange(0,t*n.itemSize),n.needsUpdate=!0)};this.near3.forEach((e,n)=>o(e,t[n])),this.far3.forEach((e,t)=>o(e,n[t])),this.rims.forEach((e,t)=>o(e,r[t])),this.shade.count=66+this.parked.length,this.shade.instanceMatrix.needsUpdate=!0}onCrash=()=>{};knock(e,t,n,r,i,a){let o=Math.abs(r.x*e.fx+r.z*e.fz)*2.05+Math.abs(r.z*e.fx-r.x*e.fz)*.87,s=Math.max(-1.6,Math.min(1.6,(t.x-e.x)*-r.z+(t.z-e.z)*r.x))*.4,c=e.x+r.x*o-r.z*s,l=e.z+r.z*o+r.x*s,u=(c-e.x)*-e.fz+(l-e.z)*e.fx,d=(c-e.x)*e.fx+(l-e.z)*e.fz;e.mark(Math.max(-.86,Math.min(.86,u)),d,r.x,r.z,i),this.onCrash?.(c,e.y+.6,l,i,!!n);let f=n??t,p=Math.sin(t.h),m=-Math.cos(t.h),h=c-t.x,g=l-t.z,_=Math.min(1,i/13);if(i>2&&_>(f.dent?.[2]??0)&&(f.dent=[h*-m+g*p,-(h*p+g*m),_]),a>15||i<1.4)return;let v=i*1.12*l4/(l4+a),y=Math.max(-2.6,Math.min(2.6,v*(r.z*h-r.x*g)*12/(t.L*t.L+t.W*t.W)*.8)),b=n?.shove?0:n?.v??0,x=f.shove;f.shove={vx:(x?.vx??p*b)+r.x*v,vz:(x?.vz??m*b)+r.z*v,w:Math.max(-3,Math.min(3,(x?.w??0)+y)),daze:Math.max(x?.daze??0,2.5+Math.min(9,v*1.2))},n&&(n.v=Math.max(0,f.shove.vx*p+f.shove.vz*m))}drive(e,t,n){let r={x:e.x,y:e.y,z:e.z,h:e.h,s:e.s,edge:e.edge,side:e.side,pitch:e.pitch},i=()=>({x:e.x,y:e.y,z:e.z,h:e.h,L:4.1,W:1.75}),a=i();if(e.update(t,n),!this.enabled)return;for(let e of[...this.movers,...this.parked]){let n=e.shove;if(!n)continue;let r=Math.max(0,1-6.5*t/Math.max(.01,Math.hypot(n.vx,n.vz)));n.vx*=r,n.vz*=r,n.w*=Math.max(0,1-3.2*t)}let o=[...this.bodies.slice(0,66).map((e,t)=>({o:e,m:this.movers[t]})),...this.parked.map(e=>({o:e,m:null}))].filter(({o:t})=>Math.abs(t.x-e.x)<10&&Math.abs(t.z-e.z)<10),s=({o:e})=>f4(i(),e,.05)-f4(a,e,.05);for(let n=0;n<4;n++){let n=!1;for(let r of o){let a=s(r);if(a<=1e-4)continue;let o=p4(i(),r.o,.05);if(!o)continue;n=!0;let c=r.m?Math.sin(r.m.h)*o.x-Math.cos(r.m.h)*o.z:0,l=(r.m??r.o).shove,u=l?l.vx*o.x+l.vz*o.z:r.m?r.m.v*c:0,d=c4[r.m?r.m.kind:r.o.L>5?4:1],f=(e.fx*e.v-e.fz*e.u)*o.x+(e.fz*e.v+e.fx*e.u)*o.z-u,p=e.bump(o.x,o.z,u,t,(r.o.z-e.z)*e.fx-(r.o.x-e.x)*e.fz,f>1.4?d/(d+l4):1);p>1&&this.knock(e,r.o,r.m,o,p,d),e.x-=o.x*(a+.002),e.z-=o.z*(a+.002),r.m&&c>.7&&r.m.kind<5&&p>.5&&p<1.4&&(r.m.v+=p*(r.m.kind===2?.08:.3))}if(!n)return}o.some(e=>s(e)>1e-4)&&(Object.assign(e,r),e.v=0)}},r3=new Map([[17909,[{by:21153,on:1,from:1391,to:1575}]],[21153,[{by:17909,on:-1,from:405,to:590}]],[16219,[{by:31015,on:1,from:144,to:325}]],[31015,[{by:16219,on:-1,from:233,to:415}]],[31256,[{by:21479,on:-1,from:105,to:200}]],[21479,[{by:31256,on:1,from:105,to:200}]],[31011,[{by:31258,on:1,from:38,to:75}]],[31258,[{by:31011,on:-1,from:38,to:75}]],[15677,[{by:15711,on:-1,from:0,to:99}]],[15711,[{by:15677,on:1,from:0,to:99}]],[31259,[{by:31321,on:-1,from:0,to:60}]],[31321,[{by:31259,on:1,from:0,to:60}]],[31260,[{by:31323,on:1,from:1270,to:1400}]],[31323,[{by:31260,on:-1,from:860,to:990}]]]);function i3(e,t,n,r){let i=e.edges[t],a=i.st===2?r3.get(i.id)?.find(e=>e.on===r&&n>=e.from&&n<=e.to):void 0;if(!a)return null;let o=e.pose(t*2,n),s=i.w/2*r,c=e.near(o.x-o.fz*s,o.z+o.fx*s,14,o.y,3).find(t=>e.edges[t.e].id===a.by);if(!c)return null;let l=c.d-e.edges[c.e].w/2;return l<.04?null:{by:l/2+.01,up:(c.y-o.y)/2}}var a3=[[1.6,5,.8],[4,45,.6],[2.5,12,.9],[7,85,.5],[1.4,3,.8],[5.5,60,.4],[4.5,32,.5],[1.6,5,.75],[2,9,.6]].map(([e,t,n])=>({hold:e,cost:t,fly:n})),o3=8,s3=.86,c3=[1.22,0,-1.22],l3=class{sets=new Map;key(e,t){return(e+32768)*65536+t+32768}add(e,t,n=[]){let r=new Map;n.forEach((t,n)=>{let i={set:e,id:n,kind:t.kind,loose:t.loose};for(let e=t.a;e<t.b;e++)r.set(e*6,i)});let i=new Map;for(let e=0;e<t.length;e+=6){let n=Math.max(1,Math.ceil(Math.hypot(t[e+2]-t[e],t[e+3]-t[e+1])/(o3/2))),r=-1;for(let a=0;a<=n;a++){let o=this.key(Math.floor((t[e]+(t[e+2]-t[e])*a/n)/o3),Math.floor((t[e+1]+(t[e+3]-t[e+1])*a/n)/o3));if(o===r)continue;r=o;let s=i.get(o);s?s.push(e):i.set(o,[e])}}this.sets.set(e,{l:t,at:i,of:r})}drop(e,t,n){let r=this.sets.get(e);if(r)for(let e=t;e<n;e++)r.l[e*6+4]=1e9,r.l[e*6+5]=-1e9}block(e,t,n,r=.4){let i=null,a=Math.floor(e/o3),o=Math.floor(t/o3);for(let{l:s,at:c,of:l}of this.sets.values())for(let u of c.get(this.key(a,o))??[]){if(l.has(u)||s[u+4]>n+.3||s[u+5]<n)continue;let a=s[u+2]-s[u],o=s[u+3]-s[u+1],c=Math.max(0,Math.min(1,((e-s[u])*a+(t-s[u+1])*o)/(a*a+o*o||1))),d=s[u]+a*c-e,f=s[u+1]+o*c-t,p=Math.hypot(d,f),m=r-p;m>(i?.g??0)&&p>1e-4&&(i={x:d/p,z:f/p,g:m})}return i}sight(e,t,n,r,i,a){let o=1,s=r-e,c=i-t,l=Math.ceil(Math.hypot(s,c)/(o3/2)),u=new Set;for(let r=0;r<=l;r++){let i=this.key(Math.floor((e+s*r/l)/o3),Math.floor((t+c*r/l)/o3));if(!u.has(i)){u.add(i);for(let{l:r,at:l,of:u}of this.sets.values())for(let d of l.get(i)??[]){let i=r[d+2]-r[d],l=r[d+3]-r[d+1],f=s*l-c*i;if(Math.abs(f)<1e-6||u.has(d))continue;let p=r[d]-e,m=r[d+1]-t,h=(p*l-m*i)/f,g=(p*c-m*s)/f;if(h<=0||h>=o||g<0||g>1)continue;let _=n+(a-n)*h;r[d+4]<_&&r[d+5]>_&&(o=h)}}}return o}remove(e){this.sets.delete(e)}hit(e,t,n,r){let i=null,a=Math.sin(n),o=-Math.cos(n);for(let n of c3){let s=e+a*n,c=t+o*n,l=Math.floor((s-1)/o3),u=Math.floor((s+1)/o3),d=Math.floor((c-1)/o3),f=Math.floor((c+1)/o3);for(let e=l;e<=u;e++)for(let t=d;t<=f;t++)for(let{l:a,at:o,of:l}of this.sets.values())for(let u of o.get(this.key(e,t))??[]){if(a[u+4]>r+1.3||a[u+5]<r+.25)continue;let e=a[u+2]-a[u],t=a[u+3]-a[u+1],o=Math.max(0,Math.min(1,((s-a[u])*e+(c-a[u+1])*t)/(e*e+t*t||1))),d=a[u]+e*o-s,f=a[u+1]+t*o-c,p=Math.hypot(d,f),m=s3-p;m<=(i?.g??0)||p<1e-4||(i={x:d/p,z:f/p,g:m,a:n,thing:l.get(u)})}}return i}},u3=15/3.6,d3=2.6,f3=.322,p3=1300,m3=9.81,h3=1.2,g3=1.4000000000000001,_3=1900,e6=[1.04,1.3],t6=11,n6=1/120,r6=.58,i6=.9,a6=1.6,o6=[13.2,8,5.6,4.3,3.5,2.9],s6=850,c6=.22,l6=e=>122*Math.max(0,1-((e-3700)/4300)**2)*(e>6300?0:1),u6=e=>Math.sin(1.45*Math.atan(t6*e)),d6=e=>Math.atan2(Math.sin(e),Math.cos(e)),f6=class{map;x=0;y=0;z=0;h=0;v=0;steer=0;pitch=0;edge=-1;s=0;side=0;assist=!0;touching=!1;prefer=null;u=0;r=0;gear=1;rpm=s6;gas=0;brake=0;hand=0;slip=0;roll=0;dive=0;heave=0;reversing=!1;world=null;off=!1;cap=36.11111111111111;last=0;shift=0;wait=0;rollV=0;diveV=0;heaveV=0;ax=0;ay=0;spin=0;knock=0;constructor(e){this.map=e}get fx(){return Math.sin(this.h)}get fz(){return-Math.cos(this.h)}get dir(){let e=this.map.pose(this.edge*2,this.s);return this.edge*2+(e.fx*this.fx+e.fz*this.fz>=0?0:1)}get along(){return this.dir&1?this.map.edges[this.edge].len-this.s:this.s}place(e,t){this.marks=[],this.wear=0,this.mended++;let n=this.map.lanePose(e,t);this.x=n.x,this.y=n.y,this.z=n.z,this.h=Math.atan2(n.fx,-n.fz),this.still(),this.steer=0,this.roll=this.dive=this.heave=this.rollV=this.diveV=this.heaveV=0,this.off=!1,this.edge=e>>1,this.s=e&1?this.map.edges[e>>1].len-t:t,this.pitch=Math.atan(n.slope),this.side=0}reset(e=this.x,t=this.z,n=this.y){let r=e=>this.map.open(e.i*2)||this.map.open(e.i*2+1),i=this.map.nearest(e,t,void 0,r),a=this.map.nearest(e,t,n,r),o=a&&i&&a.d<i.d+60?a:i;if(!o)return;let s=this.map.pose(o.e*2,o.s),c=s.fx*this.fx+s.fz*this.fz>=0,l=o.e*2+ +!c;this.map.open(l)||(l^=1);let u=this.map.edges[o.e].len,d=l&1?u-o.s:o.s;this.place(l,Math.max(Math.min(2,u/2),Math.min(u-Math.min(2,u/2),d)))}turn(){let e=this.map.near(this.x,this.z,12,this.y).find(e=>e.e===this.edge)??this.map.near(this.x,this.z,12,this.y)[0];if(e){let t=this.map.pose(e.e*2,e.s),n=e.e*2+ +(t.fx*this.fx+t.fz*this.fz>=0);if(this.map.open(n)&&this.map.out(e)<1){let t=this.wear,r=this.mended,i=this.map.edges[e.e].len;this.place(n,n&1?i-e.s:e.s),this.wear=t,this.mended=r;return}}this.h=Math.atan2(-Math.sin(this.h),-Math.cos(this.h)),this.still(),this.steer=0}still(){this.v=this.last=this.u=this.r=this.ax=this.ay=this.gas=this.brake=this.hand=0,this.gear=1,this.reversing=!1,this.spin=this.pressed=0}update(e,t){if(!((e=Math.min(e,.1))>0))return;this.v!==this.last&&(this.u=this.r=this.ax=this.ay=0),this.knock-=e,this.spin&&=(this.h=d6(this.h+this.spin*e),Math.abs(this.spin)<.02?0:this.spin*Math.exp(-e*6));let n=Math.max(1,Math.ceil(e/n6-1e-6));for(let r=0;r<n;r++)this.sub(e/n,t);this.last=this.v}engine(e){let t=Math.abs(this.v),n=e=>t/f3*o6[e-1]*9.549;if(this.shift=Math.max(0,this.shift-e),!this.shift){let e=3e3+2700*this.gas,t=1300+1500*this.gas;this.gear<6&&n(this.gear)>e&&n(this.gear+1)>t+150?(this.gear++,this.shift=c6):this.gear>1&&n(this.gear)<t&&n(this.gear-1)<e-300&&(this.gear--,this.shift=c6/2)}let r=Math.max(s6+this.gas*1300*Math.max(0,1-t/5),n(this.gear));this.rpm+=(r-this.rpm)*(1-Math.exp(-e*14));let i=this.shift?.25:1,a=o6[this.gear-1];return this.gas*l6(r)*a*.9/f3*i*Math.max(0,Math.min(1,(this.cap-t)/.6))-(1-this.gas)*Math.min(1,t/3)*(12+r*.006)*a/f3*.75}swing=0;pressed=0;sub(e,t){this.pressed>0&&(this.pressed-=e,this.h=d6(this.h+this.swing*e));let n=this.v,r=Math.abs(n),i=n<-.3,a=(t,n,r,i)=>t+Math.max(-i*e,Math.min(r*e,n-t));r<.05?this.wait+=e:this.reversing||(this.wait=0),t.gas>0&&n>-.3?this.reversing=!1:t.brake>0&&!(t.gas>0)&&r<.05&&this.wait>.15?this.reversing=!0:!(t.brake>0)&&r<.05&&(this.reversing=!1);let o=this.reversing||i?0:t.gas,s=this.reversing?t.gas:i?Math.max(t.gas,t.brake):t.brake;this.gas=a(this.gas,o,6,9),this.brake=a(this.brake,s,6,10),this.hand=a(this.hand,this.reversing?0:t.hand??0,10,5);let c=-9.81*Math.sin(this.pitch),l=this.reversing?-(t.brake>0?2.6*t.brake*Math.max(0,1+n/u3)+c:0)-(t.brake>0?0:n*1.2):this.engine(e)/p3,u=.75*n*r/p3+Math.min(1,r)*Math.sign(n)*.12,d=Math.max(7*this.brake,3.4*this.hand+4.5*this.brake);this.reversing&&(this.rpm+=(s6+r*520-this.rpm)*Math.min(1,e*8));let f=n+(l+c-u+this.u*this.r)*e,p=d*e;f=Math.min(this.cap,Math.abs(f)<=p?0:f-Math.sign(f)*p),o&&n<=0&&n>-.3&&f<n&&(f=0),r<.35&&!o&&!this.reversing&&(f=Math.abs(f)<.02||Math.sign(f)!==Math.sign(n)?0:f-f*Math.min(1,e*12)-Math.sign(f)*Math.min(Math.abs(f),.4*e)),!n&&!f&&(this.u=this.r=0);let m=Math.min(.6,d3*10.4/Math.max(1,n*n)+.025),h=t.steer*m,g=!1;if(this.assist&&!this.off&&!t.steer&&!this.hand&&Math.abs(this.u)<Math.max(1,r*.12)&&this.edge>=0&&r>1){let{map:e}=this,t=this.dir,r=e.edges[this.edge].len,i=e.pose(t,Math.min(r,this.along+Math.max(2,n*.35))),a=d6(Math.atan2(i.fx,-i.fz)-this.h);Math.abs(a)<.7&&(g=!0,h=Math.max(-m,Math.min(m,Math.atan(d3*a*2.8/n)+(n>0?this.r*n*.0035:0))))}let _=n>4?Math.atan2(this.u,r):0,v=Math.abs(_)-.1;v>0&&(h=Math.max(-.62,Math.min(.62,h*Math.max(.25,1-v*2)+_*Math.min(1,v/.1))));let y=Math.abs(h)<Math.abs(this.steer)||h*this.steer<0,b=v>0?4:g||y?(g?1.6:2.6)*(1-.45*Math.min(1,r/30)):Math.min(2.1,m/(.1+.3*Math.min(1,Math.max(0,r-6)/24)));this.steer=a(this.steer,this.steer+(h-this.steer)*Math.min(1,e*14),b,b);let x=n*Math.tan(this.steer)/d3,S=Math.max(0,Math.min(1,(n-2)/3)),C=x*g3,w=x,T=n*x;if(this.slip=0,S>0){let t=this.ax*.6,r=p3*(m3*g3-t*.5)/d3,i=p3*(m3*h3+t*.5)/d3,a=Math.atan2(this.u+h3*this.r,n)-this.steer,o=Math.atan2(this.u-g3*this.r,n),s=Math.min(.8,Math.abs(t)/m3),c=Math.sqrt(1-s*s),l=-e6[0]*r*c*u6(a),u=Math.max(0,this.hand-.25*Math.max(0,Math.abs(o)-.45)*10),d=-e6[1]*i*c*u6(o)*(1-r6*Math.max(.45,Math.min(1,1.35-n*.022))*Math.min(1,u));Math.abs(o)>.3&&(this.r*=1-Math.min(.5,(Math.abs(o)-.3)*5)*e*2.4),this.slip=Math.max(Math.abs(a)/.14,Math.abs(o)/.14,this.hand*1.4)*S;let p=this.u+((l*Math.cos(this.steer)+d)/p3-n*this.r)*e,m=this.r+(h3*l*Math.cos(this.steer)-g3*d)/_3*e;f-=Math.abs(l*Math.sin(this.steer))/p3*e*S,C+=(p-C)*S,w+=(m-w)*S,T=(l+d)/p3*S+T*(1-S)}this.u=C,this.r=w,this.v=f;let E=(n+f)/2,D=w*e,O=this.h+D/2,k=this.x,A=this.z;this.x+=(Math.sin(O)*E+Math.cos(O)*C)*e,this.z+=(-Math.cos(O)*E+Math.sin(O)*C)*e,this.h=d6(this.h+D),this.follow(e,k,A);let j=1-Math.exp(-e*12),ee=(f-n)/e;this.ax+=(Math.max(-10,Math.min(6,ee))-this.ax)*j,this.ay+=(Math.max(-11,Math.min(11,T))-this.ay)*j;let te=(t,n,r,i,a)=>n+((r-t)*i*i-2*a*i*n)*e;this.rollV=te(this.roll,this.rollV,-this.ay*.0062,11,.42),this.roll+=this.rollV*e,this.diveV=te(this.dive,this.diveV,this.ax*.0042,10,.38),this.dive+=this.diveV*e,this.heaveV=te(this.heave,this.heaveV,0,12,.35),this.heave=Math.max(-.06,Math.min(.06,this.heave+this.heaveV*e))}marks=[];wear=0;mended=0;mark(e,t,n,r,i){i<1.1||this.marks.length>8||(this.marks.push({x:e,f:t,nx:r*this.fx-n*this.fz,nf:n*this.fx+r*this.fz,hard:i}),this.wear=Math.min(1.6,this.wear+i*i/420))}thud=0;struck(e){this.v*=.955,this.thud=Math.max(this.thud,Math.min(9,1.2+e*.3)),this.diveV-=Math.min(.12,e*.006)}over(e){let t=Math.min(1,e/4);this.heaveV+=.22+t*.35,this.rollV+=(Math.random()-.5)*.35*t,this.v*=1-.02*t,this.thud=Math.max(this.thud,1+t*1.6)}rub(e,t,n,r){let{fx:i,fz:a}=this,o=i*this.v-a*this.u,s=a*this.v+i*this.u,c=o*e+s*t;if(c>0){let n=c*(c>3&&Math.abs(i*e+a*t)>.9?1.1:1);o-=e*n,s-=t*n;let l=Math.hypot(o,s),u=Math.max(.6,1-.35*Math.max(0,c-.5)/(l||1));if(o*=u,s*=u,c>.8){this.heaveV+=Math.min(.35,c*.08),this.thud=Math.max(this.thud,c);{let n=t*i-e*a,o=e*i+t*a;this.mark(n*.86,(r??Math.sign(o)*1.22)+o*.84,e,t,c)}}}let l=Math.max(0,1-.22*n),u=i*e+a*t;if(this.v=(o*i+s*a)*l,this.u=(s*i-o*a)*l,u*Math.sign(this.v||1)>0){let r=Math.sign(this.v||1),o=Math.sign(i*t-a*e)||1,s=Math.asin(Math.min(1,Math.abs(u)));this.r=0;let c=Math.abs(u)>.97,l=c&&Math.abs(this.steer)>.08;Math.abs(this.v)<4&&(!c||l)?(this.swing=l?Math.sign(this.steer)*1.4:-o*r*Math.min(1.4,s*5),this.pressed=.15):(this.pressed=0,this.h=d6(this.h-o*Math.min(s,n*(.4+Math.min(2.2,Math.abs(this.v)*.5)))*r))}}bump(e,t,n,r,i=0,a=1){let{fx:o,fz:s}=this,c=o*e+s*t,l=o*this.v-s*this.u,u=s*this.v+o*this.u,d=l*e+u*t-n;if(d<=0)return 0;let f=d*(d>1?1.12:1)*a;l-=e*f,u-=t*f;let p=-t,m=e,h=l*p+u*m,g=Math.min(Math.abs(h),d*.2+.8*r)*Math.sign(h);l-=p*g,u-=m*g;let _=this.v,v=this.knock>0;this.knock=.15,this.v=l*o+u*s,Math.abs(c)<.97&&Math.abs(h)>1&&(this.v+=(Math.sign(this.v||1)*Math.hypot(l,u)-this.v)*.5),v&&Math.abs(c)<.97&&(this.v=_+(this.v-_)*Math.min(1,r*5)),this.u=u*o-l*s;let y=o*t-s*e,b=Math.abs(c)>.97?Math.abs(i)>.7?Math.sign(i):0:Math.sign(y),x=r*(.7+Math.min(1.6,Math.abs(this.v)*.4)),S=-b*Math.sign(c);if(this.r=0,this.h=d6(this.h+S*Math.min(Math.asin(Math.min(1,Math.abs(c))),x)),d>.8&&(this.spin=S*Math.min(2,d*.25)),d>.8){this.thud=Math.max(this.thud,d);let n=Math.min(1,d/8);this.diveV-=c*n*.5,this.rollV+=(o*t-s*e)*n*.6,this.heaveV+=n*.2}return this.last=this.v,d}push=0;near=0;smash(e){let{fx:t,fz:n}=this,r=a3[e.thing.kind],i=e.thing.loose,a=t*this.v-n*this.u,o=n*this.v+t*this.u,s=Math.max(0,a*e.x+o*e.z);if(!i&&s<r.hold&&this.push<.6)return!1;this.world.smash(e,a,o,s),this.push=0;let c=e.z*t-e.x*n,l=e.x*t+e.z*n,u=s-Math.max(s*.4,Math.sqrt(Math.max(0,s*s-r.cost*(i?.4:1))));a-=e.x*u,o-=e.z*u,this.v=a*t+o*n,this.u=(o*t-a*n)*.8,this.mark(c*.86,(e.a??0)+l*.84,e.x,e.z,Math.min(s,1.2+s*.12+u*1.6));let d=t*e.z-n*e.x,f=Math.min(1,u/3);return this.diveV-=(t*e.x+n*e.z)*f*.35,this.rollV+=d*f*.5,this.heaveV+=f*.22,Math.abs(d)>.25&&(this.spin+=Math.sign(d)*f*.5),!0}bounds(e){let t=this.world,n=!1;for(let r=0,i=0;r<3&&i<8;i++){let i=t.hit(this.x,this.z,this.h,this.y);if(!i)break;if(i.thing&&t.smash){if(this.smash(i))continue;n=!0}r++,this.x-=i.x*(i.g+.002),this.z-=i.z*(i.g+.002),this.touching=!0,this.rub(i.x,i.z,e,i.a)}this.near=n?.15:this.near-e,this.push=this.near>0&&Math.abs(this.v)<1.5&&(this.gas>.3||this.reversing)?this.push+e:0}bank(e,t,n){let r=this.world,i=r.ground(this.x,this.z,this.y),a=Math.sign(this.v||1),o=(e,t)=>r.ground(e,t,this.y),s=this.x+this.fx*a*2.2,c=this.z+this.fz*a*2.2,l=o(s,c);if(i!==null&&l!==null&&Math.abs(l-i)<1.5)return i;this.touching=!0;let u=(e,t)=>Math.abs((o(s+e,c+t)??1e3)-(i??this.y)),d=u(1,0)-u(-1,0),f=u(0,1)-u(0,-1),p=Math.hypot(d,f);p<.05||(d*this.fx+f*this.fz)*a<=0?(d=this.fx*a,f=this.fz*a):(d/=p,f/=p);let m=(this.x-t)*d+(this.z-n)*f;return m>0&&(this.x-=d*m,this.z-=f*m),this.rub(d,f,e),o(this.x,this.z)}follow(e,t,n){let{map:r}=this,i=r.near(this.x,this.z,16,this.y,3);this.touching=!1;let a,o=1e9,s=this.edge>=0?r.edges[this.edge]:void 0,c=e=>{let t=(r.edges[e.e].rw??r.edges[e.e].w)/2,n=r.edges[e.e].st,[i,a]=n===0&&r.span?r.span(e.e*2,e.s):n===1&&r.deck?r.deck(e.e,e.s):n===2&&r3.has(r.edges[e.e].id)?[-t-(i3(r,e.e,e.s,-1)?.by??0),t+(i3(r,e.e,e.s,1)?.by??0)]:[-t,t],o=e.d*e.side;return n===1?{off:Math.abs(o-(i+a)/2),half:(a-i)/2,lim:o>0?a:-i}:{off:Math.abs(o-(i+a)/2),half:(a-i)/2,lim:o>0?Math.max(t,a):Math.max(t,-i)}},l=e=>{let t=r.edges[e.e],n=r.pose(e.e*2,e.s),i=Math.abs(n.fx*this.fx+n.fz*this.fz),a=!s||s.i===t.i||t.a===s.a||t.b===s.b||t.a===s.b||t.b===s.a,o=c(e);return Math.max(0,o.off-o.half)*3+o.off*.5+(1-i)*7+(s?.i===t.i?-.8:0)+(a?0:6)-(this.prefer?.has(t.i)?5:0)},u=!!this.world&&(this.off||s?.st===0),d=e=>u&&r.edges[e.e].st!==0&&Math.abs(e.y-this.y)>.6,f=i.filter(e=>e.d<=c(e).lim+.1&&!d(e));for(let e of f.length?f:i){let t=l(e);t<o&&(o=t,a=e)}if(u)for(let t of i){let n=r.edges[t.e],i=i6-r.out(t);if(n.st!==1||!d(t)||t.y<this.y||t.y>this.y+2.4||i<=0||i>2||t.d<.01)continue;let a=(t.x-this.x)/t.d,o=(t.z-this.z)/t.d;this.x-=a*i,this.z-=o*i,this.touching=!0,this.rub(a,o,e)}let p=this.off;if(this.off=!1,!f.length&&this.world&&(u||a&&(r.edges[a.e].st===0||r.gap?.(a.e,a.s,a.side))&&Math.abs(a.y-this.y)<.6)){let a=this.bank(e,t,n);a===null&&(this.x=t,this.z=n,this.v=this.u=this.r=0),this.bounds(e),this.off=!0;let o=a??this.y,s=i.filter(e=>r.edges[e.e].st===0).sort((e,t)=>e.d-t.d)[0]??r.nearest(this.x,this.z,void 0,e=>e.st===0);if(s){this.edge=s.e,this.s=s.s;let e=r.pose(s.e*2,s.s);this.side=s.d*s.side*(e.fx*this.fx+e.fz*this.fz>=0?1:-1)}let c=this.world.ground(this.x+this.fx*1.3,this.z+this.fz*1.3,o)??o,l=this.world.ground(this.x-this.fx*1.3,this.z-this.fz*1.3,o)??o,u=this.pitch;this.y+=(o-this.y)*(1-Math.exp(-e*14)),this.pitch+=(Math.atan(Math.max(-.5,Math.min(.5,(c-l)/2.6)))-this.pitch)*(1-Math.exp(-e*7)),this.heaveV-=(this.pitch-u)*Math.abs(this.v)*.12;return}if(!a){this.still();return}if(p&&(this.y+=(a.y-this.y)*.02),!f.length){let t=c(a).lim/a.d,n=(this.x-a.x)/a.d,r=(this.z-a.z)/a.d;this.x=a.x+(this.x-a.x)*t,this.z=a.z+(this.z-a.z)*t,a={...a,d:a.d*t},this.touching=!0,this.rub(n,r,e)}else if(r.edges[a.e].st!==0)for(let t of[-.9,i6]){let n=9,a=0,o=0;for(let e of i){let i=r.edges[e.e],s=r.pose(e.e*2,e.s),c=this.x-e.x,l=this.z-e.z;if(Math.abs(c*s.fx+l*s.fz)>i.w/2)continue;let u=l*s.fx-c*s.fz+t*(s.fx*this.fx+s.fz*this.fz),[d,f]=r.deck(e.e,e.s),p=r.gap?.(e.e,e.s,u)?-1:Math.abs(u)-Math.max(u>0?f:-d,1.1);p<n&&(n=p,a=-s.fz*Math.sign(u),o=s.fx*Math.sign(u))}if(n>0&&n<9){let t=Math.min(n,1.5*e+.02);this.x-=a*t,this.z-=o*t,this.touching=!0,this.rub(a,o,e)}}if(this.world?.street&&r.edges[a.e].st===0&&f.length){let i=-this.fz,o=this.fx,s=e=>{let t=this.world.street(this.x+i*e,this.z+o*e);return Math.abs(t-a.y)>a6&&Math.abs(t-this.y)>a6},c=s(-.9);if(c!==s(i6)){let t=c?1:-1,n=s(0)?.12:1.5*e+.02;this.x+=i*t*n,this.z+=o*t*n,this.touching=!0,this.rub(-i*t,-o*t,e)}let l=Math.sign(this.v||1),u=(e,t)=>{let n=this.world.street(e,t);return Math.abs(n-a.y)>a6&&Math.abs(n-this.y)>a6},d=this.x+this.fx*l*2.1,f=this.z+this.fz*l*2.1;if(u(d,f)&&!r.near(d,f,16,this.y,a6).some(e=>r.out(e)<0)){let r=0,i=0;for(let e=0;e<12;e++){let t=e*Math.PI/6,n=Math.cos(t),a=Math.sin(t);u(d+n*1.2,f+a*1.2)&&(r+=n,i+=a)}let a=Math.hypot(r,i);a<.5||(r*this.fx+i*this.fz)*l<=0?(r=this.fx*l,i=this.fz*l):(r/=a,i/=a);let o=Math.max(0,(this.x-t)*r+(this.z-n)*i)+.02;this.x-=r*o,this.z-=i*o,this.touching=!0,this.rub(r,i,e)}}this.world&&r.edges[a.e].st===0&&this.bounds(e),this.edge=a.e,this.s=a.s;let m=r.pose(a.e*2,a.s),h=m.fx*this.fx+m.fz*this.fz>=0?1:-1;this.side=a.d*a.side*h;let g=m.slope*(m.fx*this.fx+m.fz*this.fz),_=this.pitch;this.y+=g*this.v*e,this.y+=(a.y-this.y)*(1-Math.exp(-e*14)),this.pitch+=(Math.atan(g)-this.pitch)*(1-Math.exp(-e*7)),this.heaveV-=(this.pitch-_)*Math.abs(this.v)*.12}},p6=12,m6=class{at=Array.from({length:p6},()=>new pn(0,0,0,0));by=Array.from({length:p6},()=>new pn(0,0,0,0));crack=new pn(0,0,0,0);n=0;clear(){for(let e of[...this.at,...this.by,this.crack])e.set(0,0,0,0);this.n=0}add(e,t){let n=Math.max(-.88,Math.min(.88,e.x)),r=Math.max(-2.05,Math.min(2.05,-e.f)),i=Math.max(0,Math.min(.2,(e.hard-2)*.017)),a=Math.min(1,e.hard/8),o=Math.min(.66,.4+e.hard*.02),s=this.at.findIndex(e=>e.w>0&&Math.hypot(e.x-n,e.z-r)<.3);s<0&&(s=this.n++%p6);let c=this.at[s],l=this.by[s];c.w>0&&Math.hypot(c.x-n,c.z-r)<.3||(c.set(n,t+(Math.random()-.5)*.16,r,o),l.set(0,0,0,0)),c.w=Math.max(c.w,o);let u=Math.min(Math.abs(e.nx)>.7?.13:.26,Math.hypot(l.x,l.z)+i);l.set(-e.nx*u,-u*.12,e.nf*u,Math.min(1,l.w*.7+a)),e.hard>8.5&&this.crack.set(this.crack.x||(Math.random()-.5)*.8,.45,this.crack.z||1,Math.min(1,this.crack.w+e.hard/28))}on(e,t,n){let r=e.onBeforeCompile,i=!!e.isMeshBasicMaterial;e.customProgramCacheKey=()=>`dents `+t,e.onBeforeCompile=(t,a)=>{r.call(e,t,a),t.uniforms.dentAt={value:this.at},t.uniforms.dentBy={value:this.by},t.uniforms.crack={value:this.crack},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 dentAt[ ${p6} ]; uniform vec4 dentBy[ ${p6} ]; varying float vDent; varying vec3 vBody;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vDent = 0.; vBody = transformed;
        #ifndef USE_INSTANCING
        for ( int i = 0; i < ${p6}; i ++ ) { float R = dentAt[ i ].w; if ( R <= 0. ) continue; vec3 d = vBody - dentAt[ i ].xyz; d.y *= .8; float f = 1. - dot( d, d ) / ( R * R ); if ( f <= 0. ) continue; f *= sqrt( f );
          float crease = sin( vBody.x * 23. + vBody.y * 9. ) * sin( vBody.y * 31. + vBody.z * 7. ) * sin( vBody.z * 19. + vBody.x * 5. ); transformed += dentBy[ i ].xyz * f * ( 1. + .55 * crease );${n===`inner`?` if ( length( dentBy[ i ].xyz ) > .001 ) transformed += normalize( dentBy[ i ].xyz ) * min( 1., f * 8. ) * ( .05 + .5 * length( dentBy[ i ].xyz ) ); /* the lining stays behind the dented skin */`:``} vDent = max( vDent, f * dentBy[ i ].w ); }
        #endif`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vDent; varying vec3 vBody; uniform vec4 crack;
        float grain( vec3 p ) { return fract( sin( dot( floor( p ), vec3( 12.99, 78.23, 37.7 ) ) ) * 43758.5 ); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
`+(n===`paint`?`float raw = smoothstep( .28, .8, vDent * ( .55 + .9 * grain( vBody * vec3( 14., 90., 14. ) ) ) ); diffuseColor.rgb = mix( diffuseColor.rgb, mix( vec3( .045 ), vec3( .3 ), grain( vBody * vec3( 30., 160., 30. ) ) ), raw * .85 );`:n===`lamp`?`diffuseColor.rgb *= 1. - .93 * smoothstep( .35, .55, vDent );`:n===`glass`?`{ vec2 c = vBody.xy - crack.xy, w = vec2( atan( c.y, c.x ) * 2.55, length( c ) ); float ray = abs( fract( w.x + .3 * sin( w.y * 17. ) + .2 * sin( floor( w.x ) * 9. ) ) - .5 ), ringed = abs( fract( w.y * 6. + .35 * sin( w.x * 5. ) ) - .5 ), line = max( smoothstep( .035, .0, ray * w.y * 2. ), smoothstep( .07, .0, ringed ) * step( .55, grain( vec3( floor( w.x * 2. ), floor( w.y * 6. ), 1. ) ) ) ) * step( vBody.z, -.05 ) * step( .05, crack.w ) * smoothstep( crack.w * .75, crack.w * .3, w.y ); line = max( line, step( .3, vDent ) * step( .72, grain( vBody * 45. ) ) ); diffuseColor = mix( diffuseColor, vec4( .82, .88, .9, .8 ), line ); }`:``)),i||(t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
vec3 bent = normalize( cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ) ); float fold = clamp( vDent * 1.3 - .1, 0., .8 ); normal = normalize( mix( normal, bent, fold ) );`).replace(`#include <clearcoat_normal_fragment_maps>`,`#include <clearcoat_normal_fragment_maps>
#ifdef USE_CLEARCOAT
clearcoatNormal = normalize( mix( clearcoatNormal, bent, fold ) );
#endif`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+(n===`lamp`?`totalEmissiveRadiance *= 1. - smoothstep( .35, .55, vDent );`:``)))}}};function h6(e,t=5,n=28){let r=[],i=[],a=e.length;for(let[i,a,o,s,c]of e)for(let e=0;e<n;e++){let l=(e+.5)/n*Math.PI*2,u=Math.cos(l),d=Math.sin(l),f=Math.sign(u)*Math.abs(u)**(2/t),p=(Math.sign(d)*Math.abs(d)**(2/t)+1)/2;r.push(f*(a+(o-a)*p),s+(c-s)*p,i)}for(let e=0;e<a-1;e++)for(let t=0;t<n;t++){let r=e*n+t,a=e*n+(t+1)%n;i.push(r,a,r+n,a,a+n,r+n)}for(let[t,o]of[[0,1],[a-1,0]]){let[a,,,s,c]=e[t],l=r.length/3;r.push(0,(s+c)/2,a);for(let e=0;e<n;e++){let r=t*n+e,a=t*n+(e+1)%n;o?i.push(l,a,r):i.push(l,r,a)}}let o=new on;return o.setAttribute(`position`,new h(r,3)),o.setIndex(i),o.computeVertexNormals(),o}var g6=(e,t,n)=>new B(e,t,n),_6=329222,eb=1316378,tb=526603;function nb(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);[[`#f4f4f0`,0],[`#f2c81e`,128]].forEach(([e,n])=>{t.fillStyle=e,t.fillRect(0,n,512,128),t.strokeStyle=`#222`,t.lineWidth=3,t.strokeRect(5,n+5,502,118),t.fillStyle=`#111`,t.font=`bold 104px Arial`,t.textAlign=`center`,t.fillText(`HK 852`,256,n+101)});let n=new ut(e);return n.colorSpace=g,n.anisotropy=8,n}function rb(e){let t=document.createElement(`canvas`);t.width=512,t.height=256;let n=t.getContext(`2d`);e?.image?n.drawImage(e.image,0,0,512,256):(n.fillStyle=`#a9c4dc`,n.fillRect(0,0,512,256));let r=7,i=()=>(r=r*48271%0x7fffffff)/0x7fffffff;for(let e=0;e<512;){let t=10+i()*34,r=8+i()*i()*58,a=70+i()*90;n.fillStyle=`rgb(${a+6},${a+3},${a})`,n.fillRect(e,128-r,t,r+2),n.fillStyle=`rgba(20,28,36,.35)`;for(let i=126-r;i<126;i+=4)n.fillRect(e+1,i,t-2,2);e+=t+(i()<.3?i()*26:0)}let a=n.createLinearGradient(0,128,0,256);a.addColorStop(0,`#77797a`),a.addColorStop(.2,`#5b5d5e`),a.addColorStop(1,`#3a3b3c`),n.fillStyle=a,n.fillRect(0,128,512,128);let o=new ut(t);return o.colorSpace=g,o.mapping=303,o}function ib(e,t,n){let r=new s({color:e,opacity:t,transparent:!0,depthWrite:!1,roughness:.03,metalness:0,ior:1.6,envMap:n,envMapIntensity:1.1});return r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`float gA = diffuseColor.a, gS = clamp( max( totalSpecular.r, max( totalSpecular.g, totalSpecular.b ) ), 0., 1. ), gT = max( gA + gS * ( 1. - gA ), .001 ); outgoingLight = ( totalDiffuse * gA + totalSpecular ) / gT; diffuseColor.a = gT;
#include <opaque_fragment>`)},r}var ab=(e,t,n)=>{let r=new mr(e.map(e=>new z(e[0],e[1])));return new ee(r,{depth:t,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:1,curveSegments:4}).rotateY(Math.PI/2)};function ob(){let t=(t,n=30)=>new e(t.map(e=>new z(e[0],e[1])),n).rotateZ(-Math.PI/2),n=new e2,r=new e2,i=new e2,a=f3,o=[[.222,.08800000000000001],[.232,.096],[.25,.10300000000000001],[.275,.10500000000000001],[.295,.1],[.31,.08800000000000001],[.3185,.07200000000000001],[a,.05500000000000001]],s=[.03,.022,.012,-.012,-.022,-.03,-.05].map((e,t)=>[t%2?a-.008:a,e]);n.add(t([...o.map(e=>[e[0],-e[1]]),...s.map(e=>[e[0],-e[1]]).filter(e=>e[1]>-.054),...o.slice().reverse()]),1250326),n.add(t([[.262,.1052],[.266,.1062],[.27,.1056]]),2105892),r.add(t([[.205,-.09],[.226,-.092],[.226,.08800000000000001],[.219,.096],[.212,.094],[.208,.08],[.202,.05],[.2,-.06]]),0xb9bdc2);for(let e=0;e<5;e++)for(let t of[-1,1]){let n=ab([[.046,t*.004-.012],[.206,t*.034-.0105],[.206,t*.034+.0105],[.046,t*.004+.012]].map(e=>[-e[1],e[0]]),.02,.0035),i=n.attributes.position;for(let e=0;e<i.count;e++){let t=Math.hypot(i.getY(e),i.getZ(e));i.setX(e,i.getX(e)+.07-.016-.03*(1-t/.2)**1+.012*Math.sin(t/.2*Math.PI))}n.computeVertexNormals(),n.rotateX(e*Math.PI*.4),r.add(n,0xc6cacf)}r.add(t([[.06,0],[.06,.03400000000000001],[.052,.04400000000000001],[.03,.05],[.024,.05700000000000001],[0,.05800000000000001]],24),0xc2c6cb),r.add(t([[.0235,.05600000000000001],[.022,.059500000000000004],[0,.060500000000000005]],20),1711135);for(let e=0;e<5;e++)r.add(new ot(.0065,.0065,.012,8).rotateZ(Math.PI/2).translate(.04800000000000001,0,.041).rotateX((e+.5)*Math.PI*.4),3816769);return r.add(t([[.065,-.012],[.152,-.012],[.152,.012],[.065,.012]],32),6053988),i.add(new ag(.075,.15,.06,2,.015).translate(0,0,.135),2829874),i.add(t([[0,0],[.2,0]],24).translate(-.05,0,0),723981),[n.done(),r.done(),i.done()]}var sb=.62;function cb(e=null){let r=new he,i=rb(e),a=e=>new sr({envMap:i,vertexColors:!0,...e}),o=e=>{let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.fragmentShader=n.fragmentShader.replace(`#include <lights_fragment_maps>`,`vec3 lit = irradiance;
#include <lights_fragment_maps>
irradiance = lit + ( irradiance - lit ) * .12;`)}},c={paint:new s({color:8128526,metalness:0,roughness:.55,specularIntensity:.4,clearcoat:1,clearcoatRoughness:.03,envMap:i,envMapIntensity:.72}),lining:new lr({vertexColors:!0,side:1}),trim:a({roughness:.82,metalness:0,envMapIntensity:.25,side:2}),gloss:a({roughness:.1,metalness:0,envMapIntensity:.8}),chrome:a({roughness:.22,metalness:.95}),rim:a({roughness:.34,metalness:.8,color:0xb4b8bd}),tyre:a({roughness:.92,metalness:0,envMapIntensity:.4}),cloth:a({roughness:.95,metalness:0,envMapIntensity:.35}),glass:ib(461581,.6,i),lens:ib(0xdfe8ee,.06,i),light:new ar({color:0xf4f8ff}),red:a({vertexColors:!1,color:7144712,roughness:.08,metalness:0,emissive:0xff1408,emissiveIntensity:.06}),glow:new sr({color:9439754,emissive:0xff1a10,emissiveIntensity:.55,roughness:.3}),rev:a({vertexColors:!1,color:0xc9ced2,roughness:.12,metalness:.1,emissive:0xffffff,emissiveIntensity:0})};for(let e of Object.values(c))e.isMeshStandardMaterial&&o(e);let l=new m6;for(let[e,t]of Object.entries(c))e!==`tyre`&&e!==`rim`&&l.on(t,e,e===`paint`?`paint`:e===`glass`||e===`lens`?`glass`:e===`light`||e===`red`||e===`glow`||e===`rev`?`lamp`:e===`cloth`||e===`lining`?`inner`:`plain`);let u=new e2,d=new e2,f=new e2,p=new e2,m=new e2,_=new e2,v=new e2,y=new e2,b=new e2,x=new e2,S=new e2,C=new e2,E=new e2,D=new e2,O=e=>(t,n,r)=>e(r,n),k=(e,t,n)=>Math.min(...ny.map(e=>Math.hypot(n-e,t-.335)))-ry,A=O(ty([[-.77,.985],[0,1.372],[.35,1.398],[.95,1.392],[1.38,1.345],[1.63,1.12],[1.56,1.035]],.05)),j=(e,t)=>e-.33-(t-1)*.06,ee=(e,t,n)=>pv(A(e,t,n)+.02,.036-Math.abs(j(n,t)),.02),te=(e,t,n)=>Math.max(A(e,t,n),.5-e),M=ty([[-.735,.975],[.735,.975],[.585,1.385],[-.585,1.385]],.07),ne=(e,t,n)=>Math.max(M(e,t),n-.1),re=ty([[-.635,1.065],[.635,1.065],[.545,1.35],[-.545,1.35]],.09),ie=(e,t,n)=>Math.max(re(e,t),1.2-n),ae=(e,t)=>e+.85*Math.max(0,t+2),P=(e,t)=>e+.85*Math.max(0,1.98-t),oe=ty([[.44,.722],[.72,.7],[1.08,.728],[1.24,.792],[1.02,.815],[.44,.764]],.022),se=(e,t,n)=>Math.max(oe(ae(e,n),t),n+1.4),F=ty([[.4,.845],[.8,.812],[1.16,.83],[1.2,.915],[1.1,.945],[.4,.905]],.03),ce=(e,t,n)=>Math.max(F(P(e,n),t),1.4-n),le=(e,t,n)=>Math.max(Math.abs(t-.743)-.017,e-.46,n+1.6),ue=ty([[-.6,.275],[.6,.275],[.51,.485],[-.51,.485]],.06),de=(e,t,n)=>Math.max(ue(e,t),n+1.6),fe=ty([[.665,.3],[.775,.31],[.8,.47],[.72,.45]],.03),pe=(e,t,n)=>Math.max(fe(e,t),n+1.5),me=ty([[-.62,.1],[.62,.1],[.54,.375],[-.54,.375]],.05),_e=(e,t,n)=>Math.max(me(e,t),1.6-n),et=ty([[-.8,.27],[-.835,.62],[-.77,1.02],[.33,1.05],[.33,.27]],.03),tt=ty([[.33,.27],[.33,1.05],[1.42,1.05],[1.22,.27]],.03),nt=(e,t)=>pv(tt(e,t),ry+.055-Math.hypot(e-ny[1],t-.335),.05),rt=ty([[-.7,.575],[.7,.575],[.75,.8],[.675,1.1],[.6,1.4],[-.6,1.4],[-.675,1.1],[-.75,.8]],.05),it=(e,t)=>e-(.735+.02*(t+1.4)),at=(e,t)=>t-.784-.012*e,st=[[(e,t,n)=>et(n,t),(e,t)=>Math.max(.55-e,t-1.03)],[(e,t,n)=>nt(n,t),(e,t)=>Math.max(.55-e,t-1.05)],[(e,t)=>rt(e,t),(e,t,n)=>Math.max(1.55-n,t-1.09)],[(e,t,n)=>it(e,n),(e,t,n)=>Math.max(n+.93,-at(e,t),.3-e)],[(e,t)=>at(e,t),(e,t,n)=>Math.max(it(e,n),n+1.5)],[(e,t)=>t-.6,(e,t,n)=>Math.max(n+1.55,.82-e)],[(e,t)=>t-.62,(e,t,n)=>Math.max(1.55-n,.78-e)]],L=new _y(26,74),R=[k,te,ee,ne,(e,t,n)=>ne(e,t,n)+.035,ie,(e,t,n)=>ie(e,t,n)+.035,se,ce,le,de,pe,_e];L.refine((e,t,n)=>{let r=1;for(let i of R)Math.abs(i(e,t,n))<.03&&(r=.044);(se(e,t,n)<.02||ce(e,t,n)<.02)&&(r=.03),k(e,t,n)<.17&&e>.6&&(r=Math.min(r,.055));for(let[i,a]of st)a(e,t,n)<.03&&Math.abs(i(e,t,n))<.025&&(r=Math.min(r,.085));return r},2);let ct=L.all,lt=e=>{let[t,n,r]=L.cut(ct,e);return ct=n,[t,r]},dt=(e,t)=>L.cut(e,t),ft=(e,t,n,r)=>{let[i,a]=r?dt(e,r):[e,[]],o=dt(i,(e,r,i)=>t(e,r,i)-n),s=dt(o[0],(e,r,i)=>t(e,r,i)+n);return[s[1],a.concat(o[1],s[0])]},B=e=>(t,n)=>t.map((t,r)=>t-n[r]*e),[,V]=lt(k);for(let e of ny)d.both(new pt(ry+.03,20,-.33,Math.PI+.66).rotateY(Math.PI/2).translate(.52,.335,e),197379);d.wall(L,V,263172,e=>[.5,e[1],e[2]]),d.skin(L,lt((e,t)=>t-.205)[0],_6),d.skin(L,lt((e,t,n)=>Math.max(t-.247,Math.abs(n)-1.1))[0],eb);let mt=dt(lt(te)[0],ee),gt=[mt[1]];m.skin(L,mt[0],0xffffff),f.skin(L,mt[1],tb);for(let e of[ne,ie]){let t=dt(lt(e)[0],(t,n,r)=>e(t,n,r)+.035);m.skin(L,t[0],0xffffff),f.skin(L,t[1],tb),gt.push(t[1])}let[_t,H]=lt(se);_.skin(L,_t,0xffffff),p.wall(L,H,2764081,B(.05));let U=ft(_t,(e,t,n)=>{let r=ae(e,n);return t-(.72+.04*Math.max(0,r-.72)+.22*Math.max(0,r-1.05))},.0055,(e,t,n)=>Math.max(.48-ae(e,n),ae(e,n)-1.19));v.skin(L,U[0],0xffffff,.03),f.skin(L,U[1],1316378,.05);for(let[e,n,r]of[[.6,.752,.019],[.7,.752,.02]]){let i=gy(e,n,-1)+.035;p.both(new t(r,.004,8,24).translate(e,n,i-.006),0xc8ccd0),f.both(new ge(r,18,10,0,Math.PI*2,0,Math.PI/2).scale(1,.5,1).rotateX(-Math.PI/2).translate(e,n,i),3752781)}let[W]=lt(ce),en=ft(W,(e,t)=>t-.872,.016,(e,t,n)=>Math.max(.445-P(e,n),P(e,n)-.56));x.skin(L,en[0],0xffffff);let tn=en[1];for(let[e,t,n]of[[(e,t,n)=>t-.908-.01*(P(e,n)-.8),.009,(e,t,n)=>Math.max(.43-P(e,n),P(e,n)-1.13)],[(e,t,n)=>P(e,n)-1.118,.012,(e,t)=>Math.max(t-.902,.853-t)],[(e,t)=>t-.846,.007,(e,t,n)=>Math.max(.66-P(e,n),P(e,n)-1.13)]]){let r=ft(tn,e,t,n);b.skin(L,r[0],0xffffff),tn=r[1]}y.skin(L,tn,0xffffff);{let e=ft(ct,(e,t)=>t-.743,.017,(e,t,n)=>Math.max(e-.46,n+1.6));f.skin(L,e[0],tb),ct=e[1]}let[nn,rn]=lt(de);for(let e of[.318,.358,.398,.438])f.skin(L,ft(nn,(t,n)=>n-e,.008)[0],1382427,.014);d.skin(L,nn,197636,.045),d.wall(L,rn,658188,B(.05));let[an,sn]=lt(pe);d.skin(L,an,395015,.035),d.wall(L,sn,658188,B(.035)),d.skin(L,lt(_e)[0],eb);for(let[e,t]of st){let n=ft(ct,e,.003,t);ct=n[1],d.skin(L,n[0],_6,.001)}u.skin(L,ct,1776928);{let e=new _y(12,32,.012),t=e.cut(e.cut(e.all,k)[1],(e,t)=>t-.965)[0],n=L.weld(ct.concat(gt[2],dt(gt[0],(e,t,n)=>n+.2)[1])).filter((e,t,n)=>{let r=t-t%3,i=e=>(L.p[n[r]*3+e]+L.p[n[r+1]*3+e]+L.p[n[r+2]*3+e])/3;return i(1)>.88&&i(2)>-1.25});D.skin(e,t,2369323),D.skin(L,n,3026996)}let cn=(e,t,n,r,i,a,o=.02,s=1)=>new ag(e,t,n,s,Math.min(o,e/2.01,t/2.01,n/2.01)).translate(r,i,a),G=(e,t,n,r=8)=>new ot(n,n,e.distanceTo(t),r).applyQuaternion(new hr().setFromUnitVectors(g6(0,1,0),t.clone().sub(e).normalize())).translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),ln=[0,0,0];for(let e of[.13,1.02]){let t=my(.868,e);d.both(new ge(1,16,8).scale(.004,.02,.05).translate(t,.865,e+.012),789775),u.both(cn(.018,.022,.19,t+.02,.871,e,.009),1776928),u.both(cn(.03,.02,.03,t+.006,.871,e-.08,.008),1776928),u.both(cn(.03,.02,.03,t+.006,.871,e+.08,.008),1776928)}{let e=-.6,t=my(1,e),n=h6([[-.115,.045,.05,-.03,.03],[-.105,.08,.085,-.052,.05],[-.07,.108,.112,-.07,.066],[-.01,.122,.124,-.08,.074],[.05,.124,.126,-.082,.076],[.062,.12,.122,-.08,.074]],3.4,28).rotateY(-.1).translate(t+.15,1.055,e);n.computeVertexNormals(),u.both(n,1776928),d.both(cn(.12,.028,.07,t+.03,.9889999999999999,-.595,.012),789775),d.both(cn(.22,.02,.13,t+.145,.977,-.605,.01),789775),ln=[t+.15,1.053,-.534]}{let e=new _n(1.12,.022,.17,16,1,4),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=(t.getZ(e)+.085)/.17,i=t.getY(e)>0,a=1.5+r*.15-.05*(n/.56)**2,o=hy(Math.abs(n),1.5-.05*(n/.56)**2)-.022*r*r;t.setXYZ(e,n*(1-.04*r),o+(i?.004:-.018-.012*(1-r)),a)}e.computeVertexNormals(),u.add(e,1776928),y.add(cn(.2,.012,.012,0,hy(0,1.5)-.036,1.652,.004),0xffffff)}{let e=new ge(1,14,8,0,Math.PI*2,0,Math.PI/2).scale(.022,.055,.085),t=e.attributes.position;for(let e=0;e<t.count;e++)t.setZ(e,t.getZ(e)+t.getY(e)*1.1);e.computeVertexNormals(),f.add(e.translate(0,hy(0,1.32)-.004,1.3),1052947)}for(let[e,t]of[[[.62,.985],[-.02,1.012]],[[-.05,.985],[-.62,1.015]]]){let n=(e,t)=>g6(e[0],e[1],gy(Math.abs(e[0]),e[1],-1)-t),r=[(e[0]+t[0])/2,(e[1]+t[1])/2+.004];S.add(G(n(e,.012),n(r,.012),.0055),658188),S.add(G(n(r,.012),n(t,.01),.005),658188)}let un=Math.max(gy(0,.64,1),gy(0,.76,1));{let e=gy(.66,.43,1);y.both(cn(.13,.02,.012,.66,.43,e,.004).translate(0,0,.001),0xffffff),d.add(cn(.56,.15,.02,0,.7,un+.001,.01),789775),d.add(cn(.2,.025,.03,0,.79,gy(0,.79,1)+.004,.01),789775),p.add(new ot(.032,.032,.09,20,1,!0).rotateX(Math.PI/2).translate(-.42,.245,gy(.42,.27,1)-.01),0xb0b4b8),d.add(new pt(.03,16).translate(-.42,.245,gy(.42,.27,1)+.01),328965),d.add(cn(.54,.13,.016,0,.605,gy(0,.605,-1)-.004,.008),789775);let t=.735,n=.39;_.both(new pt(.03,20).rotateY(Math.PI).translate(t,n,gy(t,n,-1)+.015),0xffffff),p.both(new pt(.03,20).rotateY(Math.PI).translate(t,n,gy(t,n,-1)+.02),0x9da2a7)}let dn=.37,fn=[[-1,.93],[-.8,.958],[-.62,.942],[-.52,.9],[-.485,.865],[-.5,.82],[-.53,.785],[-.52,.72],[-.6,.62],[-.72,.5]];{let e=new T(fn.map(e=>new z(e[0],e[1]))).getPoints(40),t=[-.76,-.6,-.3,0,.3,.6,.76],n=[],r=[];t.forEach(t=>e.forEach(e=>n.push(t,e.y,e.x+.035*(t/.76)**2)));let i=e.length;for(let e=0;e<t.length-1;e++)for(let t=0;t<i-1;t++){let n=e*i+t;r.push(n,n+1,n+i,n+1,n+i+1,n+i)}let a=new on;a.setAttribute(`position`,new h(n,3)),a.setIndex(r),a.computeVertexNormals(),C.add(a,1908514)}let K=(e,t,n,r,i,a,o,s,c=0,l=.02)=>e.add(cn(n,r,i,0,0,0,l,1).rotateX(c).translate(a,o,s),t);K(C,1316120,.4,.026,.24,dn,1,-.59,.04,.012);for(let e of[-1,1])K(C,1316120,.02,.11,.2,dn+e*.19,.945,-.585,.1,.009);K(C,2829874,1.3,.012,.012,0,.853,-.494,0,.005),K(C,526602,.27,.165,.016,-.01,.968,-.53,-.12,.007);for(let e of[-.63,-.17,.15,.63]){K(C,460810,.13,.05,.02,e,.863,-.485+.035*(e/.76)**2,0,.008);for(let t of[.852,.863,.874])K(C,3356218,.12,.003,.012,e,t,-.476+.035*(e/.76)**2,0,.001)}K(C,1513756,.24,.3,.95,0,.46,-.12,0,.04),K(C,2435115,.055,.09,.05,0,.66,-.3,-.2,.02),K(C,1052947,1.5,.04,2.9,0,.26,.3,0,.01),K(C,855568,.19,.055,.035,0,1.335,-.13,.1,.015);for(let e of[-1,1])K(C,2237737,.07,.05,1,e*.755,.9,-.1,0,.02),K(C,1776928,.05,.52,2.2,e*.79,.64,.35,0,.02);let pn=(e,t,n)=>{let r=2500910,i=1711136;K(E,r,n,.15,.5,e,.52,t,-.12,.055);for(let r of[-1,1])K(E,i,.08,.17,.48,e+r*(n/2-.02),.545,t,-.12,.04),K(E,i,.085,.5,.13,e+r*(n/2-.03),.86,t+.3,.24,.045);K(E,r,n-.06,.62,.13,e,.86,t+.32,.24,.055),K(E,i,.25,.17,.085,e,1.215,t+.415,.16,.04);for(let n of[-.06,.06])E.add(G(g6(e+n,1.1,t+.39),g6(e+n,1.2,t+.41),.007),7830400)};pn(dn,.22,.5),pn(-.37,.22,.5),K(E,2500910,1.3,.16,.5,0,.52,1.02,-.1,.06),K(E,2500910,1.28,.56,.14,0,.8,1.33,.3,.06);for(let e of[-.42,0,.42])K(E,1711136,.23,.13,.08,e,1.09,1.43,.2,.035);K(E,1316376,1.1,.02,.3,0,1,1.58,-.02,.008);let mn=new he,hn=new he,gn=new e2;gn.add(new t(.178,.0155,9,36),1250326),gn.add(cn(.15,.115,.05,0,-.004,-.012,.024,4),1645342);for(let e of[-1,1])gn.add(cn(.115,.036,.018,e*.115,.004,-.008,.008),1908514),gn.add(cn(.05,.02,.008,e*.1,.006,.004,.003),3817027);gn.add(cn(.04,.11,.016,0,-.115,-.01,.007),2829874),mn.add(new I(gn.done(),c.trim)),hn.position.set(dn,.27,-.33),hn.rotation.x=-.42,hn.add(mn),C.add(G(g6(dn,.895,-.35),g6(dn,.78,-.6),.035,14),1052947);for(let e of[-1,1])C.add(G(g6(dn,.885,-.385),g6(dn+e*.17,.9,-.4),.008),789774);let er=document.createElement(`canvas`);er.width=384,er.height=344;let q=er.getContext(`2d`),tr=new ut(er);tr.colorSpace=g;let nr=``;q.fillStyle=`#0b1218`,q.fillRect(0,128,384,216),q.lineCap=`round`;let rr=0,ir=e=>{let t=performance.now();if(t-rr<140)return;rr=t,q.fillStyle=`#0b1218`,q.fillRect(0,128,384,216);let n=e&&e.clientWidth?e.width:0;n&&q.drawImage(e,n*.17,n*.42,n*.66,n*.37125,0,128,384,216),tr.needsUpdate=!0},or=(e,t,n)=>{let r=`${Math.round(e)} ${Math.round(t/60)} ${n}`;if(r===nr)return;nr=r,q.fillStyle=`#05070a`,q.fillRect(0,0,384,128);let i=(e,t,n,r)=>{q.lineWidth=2;for(let t=0;t<=n;t++){let i=2.36+t/n*4.71;q.strokeStyle=t>=r?`#e0402c`:`#cfd8df`,q.beginPath(),q.moveTo(e+Math.cos(i)*50,66+Math.sin(i)*50),q.lineTo(e+Math.cos(i)*57,66+Math.sin(i)*57),q.stroke()}let i=2.36+Math.max(0,Math.min(1,t))*4.71;q.strokeStyle=`#ff5a36`,q.lineWidth=4,q.beginPath(),q.moveTo(e+Math.cos(i)*22,66+Math.sin(i)*22),q.lineTo(e+Math.cos(i)*50,66+Math.sin(i)*50),q.stroke()};i(66,t/7e3,7,6),i(318,e/180,9,99),q.textAlign=`center`,q.fillStyle=`#f2f6f9`,q.font=`bold 54px Arial`,q.fillText(String(Math.round(e)),192,74),q.font=`16px Arial`,q.fillStyle=`#9fb0bc`,q.fillText(`km/h`,192,94),q.font=`bold 22px Arial`,q.fillText(n,66,74),tr.needsUpdate=!0},J=new I(u.done(sb),c.paint),cr=(e,t,n=!1,r=0)=>(e.userData={inside:t,only:n},e.renderOrder=r,J.add(e),e),Y=(e,t)=>new I(e.done(sb),t);J.position.y=sb,J.userData={inside:!0,only:!1};let ur=new I(new N(2.25,4.75).rotateX(-Math.PI/2),new ar({map:_h(),transparent:!0,depthWrite:!1}));ur.position.y=.05,ur.userData={inside:!1,only:!1},r.add(ur,J),cr(Y(D,c.lining),!0),cr(Y(d,c.trim),!0),cr(Y(S,c.trim),!1),cr(Y(f,c.gloss),!0),cr(Y(p,c.chrome),!1),cr(Y(C,c.cloth),!0),cr(Y(E,c.cloth),!1),cr(Y(v,c.light),!1),cr(Y(y,c.red),!1),cr(Y(b,c.glow),!1),cr(Y(x,c.rev),!1),cr(Y(_,c.lens),!1,!1,2),cr(Y(m,c.glass),!1,!1,2),cr(hn,!0);let dr=gr([[.3,.1,dn,.932,-.478,-.1,.628,1],[.255,.1435,-.01,.968,-.5195,-.12,0,.628]].map(([e,t,n,r,i,a,o,s])=>{let c=new N(e,t),l=c.attributes.uv;for(let e=0;e<4;e++)l.setY(e,o+(s-o)*l.getY(e));return c.rotateX(a).translate(n,r-sb,i)}));cr(new I(dr,new ar({map:tr,toneMapped:!1})),!0,!0);let fr=new on,pr=[gy(0,.605,-1)-.0135,un+.0125];{let e=new N(.52,.11).rotateY(Math.PI).translate(0,-.015000000000000013,pr[0]),t=new N(.52,.11).translate(0,.07999999999999996,pr[1]),n=[e,t].flatMap(e=>[...e.toNonIndexed().attributes.position.array]),r=[e,t].flatMap(e=>[...e.toNonIndexed().attributes.normal.array]),i=[e,t].flatMap((e,t)=>[...e.toNonIndexed().attributes.uv.array].map((e,n)=>n%2?e/2+(t?0:.5):e));fr.setAttribute(`position`,new h(n,3)),fr.setAttribute(`normal`,new h(r,3)),fr.setAttribute(`uv`,new h(i,2))}let mr=new lr({map:nb()});l.on(mr,`plate`,`plain`),cr(new I(fr,mr),!1);let _r=new sr({color:0xaab4bb,metalness:.9,roughness:.08,envMap:i}),ei=[null,null],ti=[-1,1].map(e=>{let t=new N(.205,.118),n=t.attributes.uv;for(let e=0;e<4;e++)n.setX(e,1-n.getX(e));let r=new I(t,_r);return r.position.set(e*ln[0],ln[1]-sb,ln[2]),r.rotation.y=-.1*e,cr(r,!0)}),ni=ob(),ri=[c.tyre,c.rim,c.trim].map((e,t)=>{let n=new w(ni[t],e,4);return n.frustumCulled=!1,n.userData={inside:!1,only:!1},r.add(n),n}),ii=new ht,X=new n,ai=g6(1,1,1),oi=g6(0,0,0),si=new hr,ci=new hr;return r.traverse(e=>{let t=e;t.isMesh&&t!==ur&&!t.material.transparent&&(t.receiveShadow=!0)}),{group:r,shell:J,wheel:mn,dents:l,reflect(e,t){[e,t].forEach((e,t)=>{ei[t]=new ar({map:e,toneMapped:!1})})},pose(e){J.position.y=sb+e.heave,J.rotation.set(e.dive,0,-e.roll,`YXZ`),mn.rotation.z=-e.steer*13,c.glow.emissiveIntensity=e.brake?3.2:.4,c.red.emissiveIntensity=e.brake?.55:.06,c.rev.emissiveIntensity=e.reverse?1.6:0,e.inside&&(or(e.kmh,e.rpm,e.gear),ir(e.map??null)),ti.forEach((t,n)=>{t.material=e.inside&&e.mirrors&&ei[n]||_r});for(let t of[r,J])t.children.forEach(t=>{t.visible=e.inside?t.userData.inside:!t.userData.only});if(!e.inside){for(let t=0;t<4;t++){let n=t&1?1:-1,r=t<2,i=.775*n,a=r?e.steer:0;if(r&&Math.abs(a)>.001){let e=2.6/Math.tan(a);a=Math.atan(2.6/(e-i))}oi.set(i,f3,ny[+!r]),si.setFromEuler(X.set(0,-a+(n<0?Math.PI:0),0)),ri[2].setMatrixAt(t,ii.compose(oi,si,ai)),si.multiply(ci.setFromAxisAngle(g6(1,0,0),-e.rolled/f3*n)),ri[0].setMatrixAt(t,ii.compose(oi,si,ai)),ri[1].setMatrixAt(t,ii)}ri.forEach(e=>{e.instanceMatrix.needsUpdate=!0})}}}}var lb=class{on=!0;volume=.2;rain=!1;cave=0;ctx=null;osc=[];g=null;f=null;next=0;noise=null;quiet=0;constructor(){let e=()=>{for(let t of[`pointerdown`,`keydown`])removeEventListener(t,e);try{this.start()}catch{}};for(let t of[`pointerdown`,`keydown`])addEventListener(t,e);document.addEventListener(`visibilitychange`,()=>{document.hidden?this.ctx?.suspend().catch(()=>{}):this.ctx?.resume().catch(()=>{})})}start(){let e=this.ctx=new AudioContext,t=(t,n=0)=>{let r=e.createGain();return r.gain.value=n,r.connect(t),r},n=(t,n,r,i=.7)=>{let a=e.createBiquadFilter();return a.type=n,a.frequency.value=r,a.Q.value=i,a.connect(t),a},r=t(e.destination),i=n(r,`lowpass`,6e3),a=t(i),o=t(i),s=t(i),c=n(a,`lowpass`,400),l=n(o,`lowpass`,300),u=n(s,`bandpass`,1300,5);this.g={out:r,engine:a,road:o,tyre:s},this.f={cabin:i,engine:c,road:l,tyre:u};for(let[n,r,i,a]of[[1,`sawtooth`,.42,0],[.5,`sawtooth`,.26,3],[2,`triangle`,.22,-4],[1.5,`triangle`,.1,6]]){let o=e.createOscillator();o.type=r,o.detune.value=a,o.connect(t(c,i)),o.start(),this.osc.push({o,k:n})}let d=e.createBuffer(1,e.sampleRate*2,e.sampleRate),f=d.getChannelData(0),p=0;for(let e=0;e<f.length;e++)p=p*.6+(Math.random()*2-1)*.4,f[e]=p;this.noise=d;let m=e.createBufferSource();m.buffer=d,m.loop=!0,m.connect(l),m.connect(u),this.fall=t(i),m.connect(n(this.fall,`highpass`,1800)),m.start()}knock(e){let t=this.ctx,n=t.currentTime,r=Math.min(1,e/9);if(n<this.quiet)return;this.quiet=n+.18;let i=(e,r)=>{let i=t.createGain();return i.gain.setValueAtTime(e,n),i.gain.exponentialRampToValueAtTime(.001,n+r),i.connect(this.f.cabin),i},a=t.createOscillator();a.frequency.setValueAtTime(95+30*r,n),a.frequency.exponentialRampToValueAtTime(38,n+.16),a.connect(i(.5+1.3*r,.22)),a.start(n),a.stop(n+.25);let o=t.createBufferSource(),s=t.createBiquadFilter();o.buffer=this.noise,s.type=`lowpass`,s.frequency.value=500+2200*r,o.connect(s),s.connect(i(.4+1.8*r,.1+.25*r)),o.start(n,Math.random()),o.stop(n+.4)}horn(e){let t=this.ctx,n=t.currentTime,r=t.createGain(),i=t.createBiquadFilter(),a=.35+Math.random()*.7,o=.92+Math.random()*.16;i.type=`lowpass`,i.frequency.value=2400,r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.16*e,n+.02),r.gain.setValueAtTime(.16*e,n+a),r.gain.linearRampToValueAtTime(0,n+a+.05),i.connect(r),r.connect(this.f.cabin);for(let e of[400,505]){let r=t.createOscillator();r.type=`sawtooth`,r.frequency.value=e*o,r.connect(i),r.start(n),r.stop(n+a+.06)}}rung=0;fall=null;clang([e,t]){let n=this.ctx,r=n.currentTime;if(r<this.rung)return;this.rung=r+.06;let i=(e,t)=>{let i=n.createGain();return i.gain.setValueAtTime(e,r),i.gain.exponentialRampToValueAtTime(.001,r+t),i.connect(this.f.cabin),i},a=(620-380*t)*(.88+Math.random()*.24);[1,2.32,3.81,5.43,7.9].forEach((o,s)=>{let c=n.createOscillator(),l=(.75+t*.7)/(1+s*.55);c.type=s?`sine`:`triangle`,c.frequency.value=a*o,c.connect(i((.1+.34*e)/(1+s*.5),l)),c.start(r),c.stop(r+l)});let o=n.createBufferSource(),s=n.createBiquadFilter();o.buffer=this.noise,s.type=`bandpass`,s.Q.value=.8,s.frequency.value=2600-1200*t,o.connect(s),s.connect(i(.5+2.2*e,.12+.22*e)),o.start(r,Math.random()),o.stop(r+.5)}hear(e){let t=this.ctx;if(!t||t.state!==`running`||(e.thud&&this.on&&this.knock(e.thud),e.clang&&this.on&&this.clang(e.clang),e.horn&&this.on&&this.horn(e.horn),t.currentTime<this.next))return;let n=t.currentTime;this.next=n+.03;let r=(e,t,r=.05)=>e.setTargetAtTime(t,n,r),i=Math.abs(e.speed),a=this.g.out.gain;a.cancelScheduledValues(n),a.setTargetAtTime(this.on?this.volume:0,n,.08),a.setTargetAtTime(0,n+.3,.1);for(let{o:t,k:n}of this.osc)r(t.frequency,e.rpm/30*n,.03);r(this.f.engine.frequency,180+e.rpm*.09+e.load*900),r(this.g.engine.gain,.28+e.load*.4+e.rpm/22e3),r(this.f.road.frequency,180+i*26),r(this.fall.gain,this.rain?.22*(1-this.cave):0,.4),r(this.g.road.gain,Math.min(1.1,i*.035)),r(this.g.tyre.gain,i>4?Math.min(.9,Math.max(0,e.slip-.85)*1.4):0,.06),r(this.f.cabin.frequency,e.inside?1100:6500,.15)}},ub=-32768,db=-60;function fb(e,t,n,r){let i=Math.sqrt(e.length),a=n/5,o=r/5,s=Math.max(0,Math.min(i-2,Math.floor(a))),c=Math.max(0,Math.min(i-2,Math.floor(o))),l=a-s,u=o-c,d=0,f=0;for(let[t,n,r]of[[0,0,(1-l)*(1-u)],[1,0,l*(1-u)],[0,1,(1-l)*u],[1,1,l*u]]){let a=e[(c+n)*i+s+t];if(a===ub||a<=db){if(r>.3)return null}else d+=a/20*r,f+=r}if(!f)return null;if(f<.999)return d/f;let p=(n,r,s)=>{let c=e=>e%i+(t.length?t[e*2]/100:0),l=e=>Math.floor(e/i)+(t.length?t[e*2+1]/100:0),u=c(n),d=l(n),f=c(r)-u,p=l(r)-d,m=c(s)-u,h=l(s)-d,g=f*h-p*m;if(Math.abs(g)<1e-6)return null;let _=((a-u)*h-(o-d)*m)/g,v=(f*(o-d)-p*(a-u))/g;return _<-1e-4||v<-1e-4||_+v>1.0001?null:(e[n]+(e[r]-e[n])*_+(e[s]-e[n])*v)/20};for(let[n,r]of t.length?[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]:[[0,0]]){let t=s+n,a=c+r;if(t<0||a<0||t>i-2||a>i-2)continue;let o=a*i+t,l=o+1,u=o+i,d=u+1;if([o,l,u,d].some(t=>e[t]===ub||e[t]<=db))continue;let f=Math.abs(e[o]-e[d])<Math.abs(e[l]-e[u])?p(o,u,d)??p(o,d,l):p(o,u,l)??p(l,u,d);if(f!==null)return f}return d}X.tonemapping_pars_fragment=X.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`vec3 CustomToneMapping( vec3 color ) {
	float most = max( color.r, max( color.g, color.b ) ), vivid = most > 0. ? 1. - min( color.r, min( color.g, color.b ) ) / most : 0.; color *= toneMappingExposure; float l = max( 1e-4, dot( color, vec3( .2126, .7152, .0722 ) ) ), m = .2 * pow( l / .2, 1.13 ); m = m < .5 ? m : .5 + .5 * ( 1. - exp( ( .5 - m ) / .5 ) );
	color = max( vec3( 0. ), mix( vec3( m ), color * ( m / l ), 1.07 - .6 * smoothstep( .5, 1., m ) * ( 1. - smoothstep( .35, .7, vivid ) ) ) ); return min( color, vec3( 1. ) ); }`);function pb(e,t,n,r){let i=e.map.userData.panes;return e.onBeforeCompile=e=>{e.uniforms.panes={value:i},e.uniforms.shine={value:t},e.uniforms.cells={value:n},e.uniforms.deep={value:r},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSpot; varying vec3 vFace;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vSpot = ( vec4( mvPosition.xyz, 0. ) * viewMatrix ).xyz; vFace = mat3( modelMatrix ) * objectNormal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSpot; varying vec3 vFace; uniform sampler2D panes; uniform float shine; uniform float cells; uniform float deep;
float roll( vec2 p ) { return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }`).replace(`#include <map_fragment>`,`float pane = texture2D( panes, vMapUv ).r, reveal = 0.; vec2 spot = vMapUv, du = dFdx( vMapUv ), dv = dFdy( vMapUv );
	{ // Glass sits some way back in the wall: look further along the line of sight, and where that leaves the opening, its side shows.
		vec3 way = vSpot, N = normalize( vFace ), px = dFdx( vSpot ), py = dFdy( vSpot ); float far = length( way ), into = - dot( way, N ), fade = 1. - smoothstep( 60., 110., far );
		if ( pane > .5 && fade > 0. && into > 0. ) { vec3 d = ( way + N * into ) * min( deep / into, 1.1 / far ), cy = cross( py, N ), cx = cross( N, px ); float a = dot( px, cy ), b = dot( py, cx );
			if ( abs( a ) > 1e-9 && abs( b ) > 1e-9 ) { vec2 q = vMapUv + ( dot( d, cy ) / a * du + dot( d, cx ) / b * dv ) * fade; if ( textureGrad( panes, q, du, dv ).r > .5 ) spot = q; else reveal = fade; } }
	}
	diffuseColor *= textureGrad( map, spot, du, dv ); if ( reveal > 0. ) { diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .34, .33, .31 ), reveal ); pane *= 1. - reveal; }`).replace(`#include <color_fragment>`,`	diffuseColor.rgb *= mix( vColor.rgb, vec3( 1. ), pane * .85 );`).replace(`#include <opaque_fragment>`,`if ( pane > .01 ) {
		vec3 eye = normalize( vSpot ), face = inverseTransformDirection( normal, viewMatrix ); vec2 id = floor( vMapUv * cells );
		vec3 tilt = ( vec3( roll( id ), roll( id + 7.3 ), roll( id + 3.1 ) ) - .5 ) * .035, back = reflect( eye, normalize( face + tilt ) );
		float turn = 1. - clamp( - dot( eye, face ), 0., 1. ), part = shine + ( 1. - shine ) * pow( turn, 5. ) * .8;
		// the row of buildings opposite, then open sky above it
		float row = ( ( vSpot.x + cameraPosition.x ) * .8 + vSpot.z + cameraPosition.z ) * .02 + atan( back.z, back.x ) * 5., step1 = roll( vec2( floor( row ), 1. ) ), step2 = roll( vec2( floor( row ) + 1., 1. ) ), top = .16 + .42 * mix( step1, step2, smoothstep( .94, 1., fract( row ) ) );
		vec3 up = mix( vec3( .60, .71, .80 ), vec3( .13, .29, .52 ), clamp( back.y * 1.25, 0., 1. ) ), wall = mix( vec3( .10, .10, .105 ), vec3( .27, .25, .22 ), step1 ) * ( .75 + .5 * smoothstep( -.1, .4, back.y ) );
		outgoingLight = mix( outgoingLight, mix( wall, up, smoothstep( top - .03, top + .03, back.y ) ) * ( 1. - .95 * airSky.x ), clamp( pane * part, 0., 1. ) ); outgoingLight += airRoom( id + floor( face.xz * 5. + .5 ) * 17. ) * pane * airSky.x * .5;
	}
	#include <opaque_fragment>`)},e}var mb=e=>e>>>1^-(e&1);function hb(e){let t=new Int32Array(e,0,1)[0],n=new Int32Array(e,4,t*2),r=[],i=4+t*8;for(let a=0;a<t;a++){let t=n[a*2],o=n[a*2+1];r.push({P:new Int16Array(e,i,t*4),T:new Uint16Array(e,i+t*8,t*2),I:new Uint32Array(e,i+t*12,o)}),i+=t*12+o*4}return r}function gb(e){let t=new Int32Array(e,0,1)[0];if(t>=0)return e;let n=-t,r=new Int32Array(e,4,n*2),i=new Uint8Array(e),a=4+n*8;for(let e=0;e<n;e++)a+=r[e*2]*12+r[e*2+1]*4;let o=new ArrayBuffer(a),s=new Int32Array(o,0,1+n*2);s[0]=n,s.set(r,1);let c=hb(o),l=4+n*8,u=(e,t,n)=>{let r=e.length/n,a=0;for(let o=0,s=t;o<r;o++,s+=n)a+=mb(i[l+o]|i[l+r+o]<<8),e[s]=a;l+=r*2};for(let e of c)for(let t=0;t<3;t++)u(e.P,t,4);for(let e of c)for(let t=0;t<2;t++)u(e.T,t,2);for(let{I:e}of c){let t=e.length,n=0;for(let r=0;r<t;r++){let a=n-mb(i[l+r]|i[l+t+r]<<8|i[l+t*2+r]<<16);e[r]=a,a>=n&&(n=a+1)}l+=t*3}return o}var _b=250,e8=`vec3 pic = sampledDiffuseColor.rgb; {
	vec2 dots = vec2( textureSize( map, 0 ) ), step1 = fwidth( vMapUv ) * dots; float close = smoothstep( .8, .25, max( step1.x, step1.y ) );
	if ( close > 0. ) { vec2 d = .9 / dots; vec3 a = textureLod( map, vMapUv + vec2( d.x, 0. ), 0. ).rgb, b = textureLod( map, vMapUv - vec2( d.x, 0. ), 0. ).rgb, c = textureLod( map, vMapUv + vec2( 0., d.y ), 0. ).rgb, e = textureLod( map, vMapUv - vec2( 0., d.y ), 0. ).rgb;
		vec3 lo = min( pic, min( min( a, b ), min( c, e ) ) ), hi = max( pic, max( max( a, b ), max( c, e ) ) ); pic = mix( pic, clamp( pic + ( pic - ( a + b + c + e ) * .25 ) * 1.1, lo, hi ), close );
		vec2 g = vMapUv * dots; float n = airRoll( floor( g * 3. ) ) * .6 + airRoll( floor( g * 1.3 ) + 9. ) * .4 - .5; pic *= 1. + n * .12 * close; } }`,t8=`{ float low = smoothstep( 7.5, 5., airHigh( cameraPosition + ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz ) ) * ( 1. - airSky.x );
	if ( low > 0. ) { const vec3 grey = vec3( .3, .59, .11 ); float wide = max( .004, dot( textureLod( map, vMapUv, 5. ).rgb + textureLod( map, vMapUv, 6. ).rgb, grey ) * .5 ), t = max( .0005, dot( pic, grey ) ), goal = clamp( pow( wide, .45 ) * .26, wide, .3 ), tone = goal * pow( t / wide, 1.45 );
		tone = tone < .5 ? tone : 1. - .5 * exp( 1. - tone * 2. ); vec3 hue = pic / t; pic = mix( pic, clamp( mix( vec3( 1. ), hue, mix( .8, 1.12, smoothstep( .004, .03, t ) ) ) * tone, 0., 1. ), low ); } }`,n8=e=>(e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
${e8}
${t8}
	// Shops under a canopy were photographed in its shade. The game's own shadow falls on them too, so they are lifted further.
	float lift = mix( .74, .54, ( 1. - airSky.x ) * smoothstep( 6., 4., airHigh( cameraPosition + ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz ) ) );
diffuseColor.rgb = pow( diffuse * pic, vec3( lift ) );`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance = emissive * pow( pic, vec3( lift ) );
	if ( airSky.x > 0. ) { // After dark some rooms are lit, where the photo shows dark glass, and so are the shops at street level.
		vec3 shot = totalEmissiveRadiance / max( emissive, vec3( .001 ) ), at = cameraPosition + ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz, face = inverseTransformDirection( normal, viewMatrix ); totalEmissiveRadiance *= 1. - .95 * airSky.x;
		if ( abs( face.y ) < .5 ) { float tone = dot( shot, vec3( .3, .59, .11 ) ), high = airHigh( at ); vec2 cell = vec2( dot( at.xz, normalize( vec2( - face.z, face.x ) + 1e-5 ) ) / 2.9, at.y / 3.05 ); float blur = smoothstep( .3, 1., max( fwidth( cell.x ), fwidth( cell.y ) ) );
			vec2 in2 = abs( fract( cell ) - vec2( .5, .54 ) ), soft = fwidth( cell ) + .015; float frame = ( 1. - smoothstep( .36 - soft.x, .36 + soft.x, in2.x ) ) * ( 1. - smoothstep( .27 - soft.y, .27 + soft.y, in2.y ) );
			vec3 room = mix( frame * airRoom( floor( cell ) + floor( face.xz * 5. + .5 ) * 17. ), vec3( .07, .055, .042 ), blur ); totalEmissiveRadiance += airSky.x * room * smoothstep( .42, .16, tone ) * ( .35 + 1.6 * tone ) * ( .7 + .5 * fract( cell.y ) ) * smoothstep( 4.4, 6., high );
			totalEmissiveRadiance += airSky.x * shot * vec3( 1., .93, .8 ) * mix( .1, .75, smoothstep( .12, .4, 1. - min( shot.r, min( shot.g, shot.b ) ) / max( .02, max( shot.r, max( shot.g, shot.b ) ) ) ) ) * smoothstep( 5.2, 4.2, high ) * smoothstep( -2., -.5, high ); } }`)},e),r8=380,i8=new Uint8Array;function a8(){globalThis.keepShapes||(this.array=new this.array.constructor(0))}function o8(e){for(let t in e.attributes)e.attributes[t].onUpload(a8);e.index?.onUpload(a8)}var s8=150,c8=class{base;aniso;bc;changed;go;upload;group=new he;index=null;loaded=new Map;wait=new Set;failed=new Set;ax=0;az=0;x=1e9;z=1e9;workers=[];asks=new Map;n=0;constructor(e,t,n,r,i=()=>!0,a=()=>{}){this.base=e,this.aniso=t,this.bc=n,this.changed=r,this.go=i,this.upload=a,ei(`${e}b/index.json`).then(e=>e.ok?e.json():null).then(e=>{this.index=e,this.update(this.x,this.z)}).catch(()=>{})}picture(e,t,n=!0){let r=t?512:1024;if(!this.bc)return ei(e).then(e=>{if(!e.ok)throw Error(String(e.status));return e.blob()}).then(e=>createImageBitmap(e,{colorSpaceConversion:`none`,resizeWidth:r,resizeQuality:`medium`})).then(e=>{let t=new _e(e);return t.onUpdate=()=>e.close(),t});if(!this.workers.length)for(let e=0;e<Math.max(1,Math.min(3,(navigator.hardwareConcurrency||4)-2));e++){let e=new Worker(new URL(new URL(`pictures.worker-Bf94kZOR.js`,import.meta.url).href,``+import.meta.url),{type:`module`});this.workers.push(e),e.onmessage=e=>{let t=this.asks.get(e.data.id);if(this.asks.delete(e.data.id),this.rest(),e.data.error)return t[1](Error(e.data.error));let n=e.data.mips,r=new V(n,n[0].width,n[0].height,se);r.minFilter=fn,r.magFilter=at,r.onUpdate=()=>{for(let e of r.mipmaps)e.data=i8;r.onUpdate=null},t[0](r)}}return new Promise((t,r)=>{this.asks.set(++this.n,[t,r]),this.workers[this.n%this.workers.length].postMessage({id:this.n,url:e,half:n})})}nap=0;rest(){clearTimeout(this.nap),this.nap=window.setTimeout(()=>{if(this.asks.size)return this.rest();for(let e of this.workers)e.terminate();this.workers=[]},12e3)}get busy(){return this.wait.size+(this.index?Object.keys(this.index.tiles).filter(e=>!this.loaded.has(e)&&!this.failed.has(e)&&!this.wait.has(e)&&this.dist(e)<r8).length:0)}dist(e,t=this.x,n=this.z){let[r,i]=e.split(`_`).map(Number);return Math.hypot(Math.max(r*_b-t,0,t-(r+1)*_b),Math.max(i*_b-n,0,n-(i+1)*_b))}update(e,t){let n=Math.hypot(e-this.x,t-this.z);if(n>5){let r=n<200?110/n:0;this.ax=(e-this.x)*r,this.az=(t-this.z)*r}if(this.x=e,this.z=t,!this.index)return;for(let[e,t]of this.loaded)this.dist(e)>560&&(this.loaded.delete(e),this.group.remove(t),t.traverse(e=>{e instanceof I&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),this.changed(e));if(this.wait.size>=2||!this.go())return;let r=e+this.ax,i=t+this.az,a=Object.keys(this.index.tiles).filter(e=>!this.loaded.has(e)&&!this.failed.has(e)&&!this.wait.has(e)&&this.dist(e)<r8).sort((e,t)=>this.dist(e,r,i)-this.dist(t,r,i))[0];a?(this.wait.add(a),this.load(a).catch(e=>{this.failed.add(a),console.error(`Buildings ${a}: ${e}`)}).finally(()=>{this.wait.delete(a),this.update(this.x,this.z)}),this.wait.size<2&&this.update(e,t)):this.hone()}async load(e){let t=this.index.tiles[e],n=e=>{if(!e.ok)throw Error(String(e.status));return e},[r,...i]=await Promise.all([ei(`${this.base}b/${e}.bin`).then(e=>new Response(n(e).body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()).then(gb),...Array.from({length:t},(n,r)=>this.picture(`${this.base}b/${e}_${r}.avif`,t>3))]),a=new Int32Array(r,0,1+t*2),o=new he,[s,c]=e.split(`_`).map(Number),l=a.byteLength;for(let e=0;e<t;e++){let t=a[1+e*2],n=a[2+e*2],s=this.dress(i[e]),c=new on;c.setAttribute(`position`,new R(new Int16Array(r,l,t*4),4)),l+=t*8,c.setAttribute(`uv`,new R(new Uint16Array(r,l,t*2),2,!0)),l+=t*4,c.setIndex(new R(new Uint32Array(r,l,n),1)),l+=n*4,c.computeBoundingSphere(),o8(c);let u=new I(c,n8(new lr({flatShading:!0,map:s,side:2,emissiveMap:s,emissive:6974058})));u.castShadow=u.receiveShadow=!0,o.add(u),await new Promise(e=>requestAnimationFrame(e)),this.upload(s)}o.position.set(s*_b,0,c*_b),o.scale.setScalar(this.index.unit),o.updateMatrixWorld(!0),this.group.add(o),this.loaded.set(e,o),this.changed(e)}dress(e){return e.flipY=!1,e.colorSpace=g,e.anisotropy=this.aniso,e.needsUpdate=!0,e}honing=!1;async hone(){if(this.honing||!this.bc)return;this.honing=!0;let e=()=>{if(this.wait.size)return;let e=null,t=``,n=s8;for(let[r,i]of this.loaded){let a=this.dist(r);if(a>=n)continue;let o=i.children.find(e=>!e.userData.full);o&&(e=o,t=r,n=a)}return e&&{m:e,k:t}};try{for(let t=e();t;t=e()){let{m:e,k:n}=t,r=this.loaded.get(n);e.userData.full=!0;let i=this.dress(await this.picture(`${this.base}b/${n}_${r.children.indexOf(e)}.avif`,!1,!1));if(this.loaded.get(n)!==r){i.dispose();continue}await new Promise(e=>requestAnimationFrame(e)),this.upload(i);let a=e.material,o=a.map;a.map=a.emissiveMap=i,o?.dispose()}}catch(e){console.error(`Photo: ${e}`)}finally{this.honing=!1}}};function l8(e){let t=new lr({color:3105907,depthWrite:!1});return t.onBeforeCompile=t=>{t.uniforms.wave=e,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSea;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vSea = ( modelMatrix * vec4( transformed, 1. ) ).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSea; uniform float wave;
float rnd( vec2 p ) { return fract( sin( dot( mod( p, 289. ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
vec3 swell( vec2 p ) { vec2 i = floor( p ), f = fract( p ), u = f * f * ( 3. - 2. * f ), d = 6. * f * ( 1. - f ); float a = rnd( i ), b = rnd( i + vec2( 1., 0. ) ), c = rnd( i + vec2( 0., 1. ) ), e = rnd( i + 1. ); return vec3( a + ( b - a ) * u.x + ( c - a ) * u.y + ( a - b - c + e ) * u.x * u.y, d * ( vec2( b - a, c - a ) + ( a - b - c + e ) * u.yx ) ); }`).replace(`#include <opaque_fragment>`,`
vec3 eye = cameraPosition - vSea; float far = length( eye ); eye /= far; vec2 q = vSea.xz; float calm = 1. / ( 1. + far * .006 );
vec3 w1 = swell( q * .11 + vec2( wave * .16, wave * .07 ) ), w2 = swell( q * vec2( .42, .33 ) + vec2( - wave * .34, wave * .26 ) ), w3 = swell( q * 1.3 + vec2( wave * .5, - wave * .7 ) );
vec2 tilt = ( w1.yz * .10 + w2.yz * .13 + w3.yz * .09 * calm ) * mix( .35, 1., calm ); vec3 up = normalize( vec3( - tilt.x, 1., - tilt.y ) );
float shallow = .03 + .97 * pow( 1. - max( dot( up, eye ), 0. ), 5. ); vec3 back = reflect( - eye, up ); vec3 air = mix( vec3( .60, .72, .80 ), vec3( .16, .36, .62 ), smoothstep( .0, .55, back.y ) ); air = mix( air, fogColor * 1.1, max( airSky.x, airSky.y ) );
outgoingLight = outgoingLight * ( .86 + .28 * w1.x ) * .82; outgoingLight = mix( outgoingLight, air, min( shallow, .72 ) ); outgoingLight += vec3( 1., .86, .66 ) * pow( max( dot( back, normalize( vec3( - 230., 350., 230. ) ) ), 0. ), 260. ) * 1.4 * ( 1. - max( airSky.x, airSky.y ) );
#include <opaque_fragment>`)},t}X.fog_fragment=`#ifdef USE_FOG
	float fogFactor = 1. - exp( - max( 0., vFogDepth - fogNear ) / fogFar );
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;var u8=160,d8=30,f8=9500,p8=class{group=new he;mask=new i(new Uint8Array(25600),u8,u8,l);parts=new Map;boxes=new Map;d=null;ground;tower;cube;lx=1e9;lz=1e9;constructor(e){this.mask.magFilter=this.mask.minFilter=m,this.mask.needsUpdate=!0;let t=(e,t,n,r=!1)=>(e.onBeforeCompile=e=>{e.uniforms.near={value:this.mask},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt; varying vec3 vWall;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 at4 = vec4( position, 1. );
#ifdef USE_INSTANCING
at4 = instanceMatrix * at4;
#endif
vAt = ( modelMatrix * at4 ).xyz; vWall = vec3( 0. ); ${t}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt; varying vec3 vWall; uniform sampler2D near;
bool full( vec2 p ) { return texelFetch( near, ivec2( floor( p / 500. ) ) + ${u8/2}, 0 ).r > .5; }`).replace(`#include <color_fragment>`,`if ( ${r?`full( vAt.xz + vec2( 70., 0. ) ) && full( vAt.xz - vec2( 70., 0. ) ) && full( vAt.xz + vec2( 0., 70. ) ) && full( vAt.xz - vec2( 0., 70. ) )`:`full( vAt.xz )`} ) discard;
#include <color_fragment>
${n}`)},e);this.ground=t(new lr({vertexColors:!0}),``,`float patchy = sin( vAt.x * .021 + sin( vAt.z * .017 ) * 2. ) * sin( vAt.z * .026 + sin( vAt.x * .013 ) * 2. ); diffuseColor.rgb *= 1. + patchy * .09;`,!0),this.tower=t(new lr,`vec3 size = vec3( length( instanceMatrix[0] ), length( instanceMatrix[1] ), length( instanceMatrix[2] ) ); vWall = vec3( ( abs( normal.x ) > .5 ? position.z * size.z : position.x * size.x ) / 3.4, ( position.y * size.y ) / 3.1, abs( normal.y ) > .5 ? 0. : 1. );`,`float fine = clamp( 1.4 - 1.6 * max( fwidth( vWall.x ), fwidth( vWall.y ) ), 0., 1. ), pane = step( .3, fract( vWall.x ) ) * step( .42, fract( vWall.y ) ); diffuseColor.rgb *= mix( .8, 1. - .5 * mix( .4, pane, fine ), vWall.z ); if ( airSky.x > 0. ) totalEmissiveRadiance += airSky.x * vWall.z * .55 * mix( vec3( .05, .04, .028 ), airRoom( floor( vWall.xy ) + floor( vAt.xz * .02 ) * 7. ) * pane, fine );`),this.cube=new _n(1,1,1).translate(0,.5,0);{let e=[...this.cube.index.array];this.cube.setIndex(e.slice(0,18).concat(e.slice(24)))}ei(e+`far.bin`).then(e=>{if(!e.ok)throw 0;return new Response(e.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()}).then(e=>{let[t,n,r,i,a,o]=new Int32Array(e,0,6),s=new Int16Array(e,24,i*a),c=new Int16Array(e,24+i*a*2,o*7),l=new Uint8Array(e,24+i*a*2+o*14,i*a);this.d={X0:t,Z0:n,C:r,W:i,H:a,hs:s,b:c,kind:l};for(let e=0;e<o;e++){let i=`${Math.floor((c[e*7]-t)/r/d8)}_${Math.floor((c[e*7+1]-n)/r/d8)}`,a=this.boxes.get(i);a?a.push(e):this.boxes.set(i,[e])}this.lx=1e9}).catch(()=>{})}cut(e){let t=this.mask.image.data;t.fill(0);for(let n of e){let[e,r]=n.split(`_`).map(Number);t[(r+u8/2)*u8+e+u8/2]=255}this.mask.needsUpdate=!0}update(e,t){let n=this.d;if(!n||Math.hypot(e-this.lx,t-this.lz)<250)return;this.lx=e,this.lz=t;let r=n.C*d8,i=new Set;for(let a=Math.floor((e-f8-n.X0)/r);a<=(e+f8-n.X0)/r;a++)for(let o=Math.floor((t-f8-n.Z0)/r);o<=(t+f8-n.Z0)/r;o++)if(a>=0&&o>=0&&(a+1)*d8<n.W&&(o+1)*d8<n.H&&Math.hypot(n.X0+(a+.5)*r-e,n.Z0+(o+.5)*r-t)<f8){let e=`${a}_${o}`;if(i.add(e),!this.parts.has(e)){let t=this.make(a,o);this.parts.set(e,t),this.group.add(t)}}for(let[e,t]of this.parts)i.has(e)||(t.children.forEach(e=>{e instanceof w?e.dispose():e.geometry.dispose()}),this.group.remove(t),this.parts.delete(e))}make(e,t){let{X0:n,Z0:r,C:i,W:a,hs:o,b:s,kind:c}=this.d,l=new he,u=new Float32Array(2883),d=new Float32Array(2883),f=[],p=(e,t)=>{let n=o[Math.max(0,t)*a+Math.max(0,e)];return n===-60?-14:n/10-2.5};for(let o=0;o<31;o++)for(let s=0;s<31;s++){let l=e*d8+s,m=t*d8+o,h=(o*31+s)*3,g=p(l,m),_=((l*7919^m*104729)&15)/15,v=c[m*a+l];u[h]=n+l*i,u[h+1]=g,u[h+2]=r+m*i;let y=v?[.085+_*.03,.14+_*.04,.055+_*.02]:[.2+_*.05,.205+_*.05,.2+_*.05];if(d.set(y,h),s<d8&&o<d8){let e=o*31+s;Math.max(g,p(l+1,m),p(l,m+1),p(l+1,m+1))>-10&&f.push(e,e+31,e+1,e+1,e+31,e+31+1)}}if(f.length){let e=new on;e.setAttribute(`position`,new R(u,3)),e.setAttribute(`color`,new R(d,3)),e.setIndex(f),e.computeVertexNormals();let t=new I(e,this.ground);t.layers.set(1),l.add(t)}let m=this.boxes.get(`${e}_${t}`);if(m){let e=new w(this.cube,this.tower,m.length),t=new ht,n=new hr,r=new B(0,1,0),i=new G,a=[0xcfcac0,0xc3c7ca,0xd0c6b6,0xc6bfba,0xbcc2ba,0xd8d6d0,9676467,8230052];m.forEach((o,c)=>{let l=o*7,u=s[l]*31+s[l+1]*17>>>0;e.setMatrixAt(c,t.compose(new B(s[l],s[l+5],s[l+1]),n.setFromAxisAngle(r,-s[l+4]*Math.PI/180),new B(s[l+2],s[l+6]-s[l+5],s[l+3]))),e.setColorAt(c,i.set(a[u%(s[l+6]-s[l+5]>110?8:6)]).multiplyScalar(.86+u%7*.02))}),e.computeBoundingSphere(),e.layers.set(1),l.add(e)}return l.traverse(e=>{e.matrixAutoUpdate=!1}),l}},m8=new ar({colorWrite:!1,side:2}),h8=class{base;tiles;aniso;upload;group=new he;squares=new Map;wait=new Set;missing=new Set;workers=[0,1].map(()=>new Worker(new URL(new URL(`tile.worker-D8-H8dit.js`,import.meta.url).href,``+import.meta.url),{type:`module`}));turn=0;mats;sea;real;ready;clear={value:0};wave={value:0};far;radius=1e3;bldOn=!0;set showBuildings(e){if(e!==this.bldOn){this.bldOn=e,this.real.group.visible=e;for(let t of this.squares.values())t.bld.visible=e,this.plains(t)}}get showBuildings(){return this.bldOn}lx=1e9;lz=1e9;queue=[];constructor(e,t,n,r=!1,i=()=>{}){this.base=e,this.tiles=t,this.aniso=n,this.upload=i;let a=e=>new lr({vertexColors:!0,...e});this.mats={x:new ar({vertexColors:!0,map:uh(n),side:2,color:new G(1.5,1.5,1.5)}),t:a({map:ah(n)}),b:[[mm,.1,8,.18],[hm,.34,16,.06],[gm,.14,16,.22],[th,.07,8,.4],[_m,.08,8,.16],[eh,.09,16,.18]].map(([e,t,r,i])=>pb(a({map:e(n)}),t,r,i)),r:a({side:2,map:ih(n)}),w:a({side:2,map:oh(n)}),c:a({side:2,map:rh(n)}),f:a({map:ch(n),alphaTest:.3,alphaToCoverage:!0,side:2}),g:a({side:2}),z:a({side:2,transparent:!0,opacity:.4,depthWrite:!1}),q:a({map:this.signs(e,n),alphaTest:.45,alphaToCoverage:!0,emissive:3815994,side:2}),l:[lh(!0),lh(!1)].map(e=>new ar({map:e})),m:a({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:2})},this.sea=new I(new pt(16e3,48).rotateX(-Math.PI/2),l8(this.wave)),this.sea.position.y=1.1,this.sea.renderOrder=-5,this.blank.frustumCulled=!1,this.blank.count=0,this.far=new p8(e),this.group.add(this.sea,this.blank,this.far.group),this.pit=new I(new ot(400,1,60,24,1,!0).translate(0,-30,0),new ar({color:4868937,side:1,depthTest:!1,depthWrite:!1,fog:!1})),this.pit.renderOrder=-4,this.pit.visible=!1,this.pit.frustumCulled=!1,this.group.add(this.pit),this.real=new c8(new URL(e,location.href).href,n,r,e=>{let[t,n]=e.split(`_`).map(e=>Math.floor(Number(e)*_b/500)),r=this.squares.get(`${t}_${n}`);r&&this.plains(r),this.version++},()=>![...this.wait,...this.queue].some(e=>this.away(e)<450),i),this.group.add(this.real.group),this.mats.r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
      float worn = texture2D( map, vMapUv * .037 ).g * .6 + texture2D( map, vMapUv * .011 + .31 ).g * .4; diffuseColor.rgb *= clamp( 1. + ( worn - .85 ) * .7, .94, 1.05 );`)};let o=dh();o.wrapS=o.wrapT=rn,this.mats.t.onBeforeCompile=e=>{e.uniforms.pave={value:this.mats.w.map},e.uniforms.scrub={value:o},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
      vec3 face = abs( normalize( cross( dFdx( vLand ), dFdy( vLand ) ) ) ); float sheer = smoothstep( .8, .68, face.y ) * smoothstep( .11, .06, vColor.g - vColor.b ); if ( sheer > 0. ) { float along = face.x > face.z ? vLand.z : vLand.x; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .235, .25, .26 ) * ( .45 + .4 * texture2D( grass, vec2( along * .23, vLand.y * .03 ) ).g + .2 * texture2D( grass, vec2( along, vLand.y ) * .4 ).g ) * ( 1. - .35 * smoothstep( .02, .0, abs( fract( along / 6. ) - .5 ) ) ), sheer ); }`)};for(let e of[this.mats.g,this.mats.f,...this.mats.l])this.near(e);this.near(this.mats.q,!0);let s=this.workers.length,c;this.ready=new Promise(e=>{c=e});for(let e of this.workers)e.onmessage=e=>{let t=e.data;if(t.ready)return--s?void 0:c();this.wait.delete(t.key),t.error?(this.missing.add(t.key),console.error(`Map square ${t.key} failed: ${t.error}`),this.pump()):(this.add(t),this.pump(),this.real.update(this.lx,this.lz))};for(let t of this.workers)t.postMessage({init:new URL(e,location.href).href})}near(e,t=!1){e.customProgramCacheKey=()=>`near`+t,e.onBeforeCompile=e=>{e.uniforms.clear=this.clear,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vNear;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vNear = mvPosition.xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vNear; uniform float clear;`).replace(`#include <map_fragment>`,`#include <map_fragment>
      if ( clear > 0. ) { float show = max( smoothstep( clear - 1., clear + .6, - vNear.z ), smoothstep( 1.1, 1.45, abs( vNear.x ) ) ); if ( show < 1. && fract( 52.9829189 * fract( dot( floor( gl_FragCoord.xy ), vec2( .06711056, .00583715 ) ) ) ) >= show ) discard; }`),t&&(e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
      if ( ! gl_FrontFacing ) diffuseColor.rgb = vec3( .3, .31, .32 );`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      if ( ! gl_FrontFacing ) totalEmissiveRadiance = vec3( 0. );`))}}painter;asked=new Map;asks=0;draw(e,t){let n=this.painter??=new Worker(new URL(new URL(`boards.worker-KTuFirut.js`,import.meta.url).href,``+import.meta.url),{type:`module`});n.onmessage=e=>{let t=this.asked.get(e.data.id);this.asked.delete(e.data.id),e.data.error&&console.warn(`Signs: ${e.data.error}`),t?.(e.data.v)};let r=++this.asks;return new Promise(i=>{this.asked.set(r,i),n.postMessage({id:r,most:t,side:this.touch?4096:8192,url:new URL(`${this.base}s/board/${e}.bin`,location.href).href})})}touch=matchMedia(`(pointer:coarse)`).matches;board(e,t){let n=e.board,r=t?2:1;!n||n.busy||n.on>=r||(n.busy=!0,this.draw(n.key,t?this.touch?5e6:12e6:this.touch?6e5:15e5).then(t=>{if(n.busy=!1,!t){n.on=r;return}if(e.board!==n)return t.close();n.on=r;let i=new _e(t),a=n.mesh.material;if(i.flipY=!1,i.colorSpace=g,i.anisotropy=this.aniso,i.generateMipmaps=!0,i.minFilter=fn,i.needsUpdate=!0,this.upload(i),t.close(),n.mesh.visible&&a.map){a.map.dispose(),a.map=a.emissiveMap=i;return}let o=new lr({map:i,emissive:5921370,emissiveMap:i,side:2});this.near(o,!0),n.mesh.material=o,n.mesh.visible=!0}))}shut(e){let t=e.board?.mesh.material;t?.map&&(t.map.dispose(),t.dispose()),e.board=void 0}cave=0;lamps=[];dim(e,t,n,r,i){this.pit.visible=n<.2,this.pit.position.set(t,0,r),this.lamps.length||this.group.parent?.children.forEach(e=>{(e instanceof pe||e instanceof M)&&this.lamps.push({l:e,v:e.intensity})});let a=this.groundAt(t,r),o=e&&this.has(t,r)&&(a===null||a>n+1.5)?1:0;this.cave+=(o-this.cave)*Math.min(1,i*2.2),Math.abs(o-this.cave)<.004&&(this.cave=o);for(let{l:e,v:t}of this.lamps){let n=e instanceof M;e.intensity=t*(this.day[+n]*(1-this.cave)+(n?.08:.78)*this.cave)}return this.cave}day=[1,1];light(e,t){this.day=[e,t]}*posts(e,t,n){for(let r of this.squares.values())if(!(Math.abs(r.cx-e)>n+250||Math.abs(r.cz-t)>n+250)){for(let i of r.things??[])if(i.kind===5&&!i.gone&&Math.abs(i.x-e)<n&&Math.abs(i.z-t)<n){let e=i.r.length-3,t=r.shape?.[i.r[e]]?.geometry.attributes.position.array,n=i.r[e+2];if(!t?.length)continue;let a=0,o=0,s=0;for(let e=n-4;e<n;e++)a+=t[e*3]/4,o+=t[e*3+1]/4,s+=t[e*3+2]/4;yield[i.x,i.y,i.z,a,o,s]}}}pit;plains(e){e.plain.forEach((t,n)=>{t.visible=this.bldOn&&!this.real.loaded.has(`${Math.round((e.cx-250)/_b)+(n&1)}_${Math.round((e.cz-250)/_b)+(n>>1)}`)})}away(e){let[t,n]=e.split(`_`).map(Number);return Math.hypot((t+.5)*500-this.lx,(n+.5)*500-this.lz)}blank=new w(new N(500,500).rotateX(-Math.PI/2),new lr({color:8749435}),60);ly=0;blanks(){let e=new ht,t=0;for(let n of[...this.wait,...this.queue])if(t<60&&!this.squares.has(n)){let[r,i]=n.split(`_`).map(Number);this.blank.setMatrixAt(t++,e.makeTranslation((r+.5)*500,this.ly-.06,(i+.5)*500))}this.blank.count=t,this.blank.instanceMatrix.needsUpdate=!0,this.blank.visible=t>0&&this.bldOn}signs(e,t){let n=new tt().load(`${e}s/signs.webp`,void 0,void 0,()=>{});return n.flipY=!1,n.colorSpace=g,n.anisotropy=t,n}phase=0;tick(e){this.wave.value=e;let t=Math.floor(e/18)%2;if(t!==this.phase){this.phase=t;for(let e of this.squares.values())this.lights(e)}}heads=new Map;red(e,t){let n=e.pose(t,e.edges[t>>1].len);return this.signal(e.endOf(t),n.x,n.z)&&(Math.abs(n.fx)>Math.abs(n.fz)?0:1)!==this.phase}signal(e,t,n){let r=this.heads.get(e);if(r!==void 0&&r>>1===this.version)return!!(r&1);let i=!1;for(let e of this.squares.values())if(!(Math.abs(e.cx-t)>500||Math.abs(e.cz-n)>500))for(let r=0;r<e.sig.length&&!i;r+=2)i=Math.hypot(e.sig[r]-t,e.sig[r+1]-n)<20;return this.heads.set(e,this.version*2+ +!!i),i}lights(e){e.kit.children.forEach(e=>{let t=e.userData.light;t!==void 0&&(e.material=this.mats.l[(t+this.phase)%2])})}geo(e,t=!1,n=!1){let r=new on;return r.setAttribute(`position`,new R(e.p,3)),r.setAttribute(`normal`,new R(e.n,3,!0)),r.setAttribute(`color`,new R(e.c,3,!0)),t&&r.setAttribute(`uv`,new R(e.u,2)),r.setIndex(new R(e.p.length/3<65536?new Uint16Array(e.i):e.i,1)),r.computeBoundingSphere(),n||o8(r),r}leaf=ph();leafFar=fh(!0);trunk=mh();bush=fh().translate(0,-3.5,0);palm=gh();frond=new lr({map:hh(),alphaTest:.4,side:2});wood=[new lr({map:dh(!0),alphaTest:.4,side:2,onBeforeCompile:e=>{e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,X.normal_fragment_begin.replace(/float faceDirection = .*;/,`float faceDirection = 1.;`)).replace(`#include <opaque_fragment>`,`outgoingLight += diffuseColor.rgb * vec3( .1, .11, .05 ) * ( 1. - .95 * airSky.x );
#include <opaque_fragment>`)}}),new lr({color:8550764})];sx=1e9;sz=1e9;version=0;onBays=null;has(e,t){return this.squares.has(`${Math.floor(e/500)}_${Math.floor(t/500)}`)}share(){let e=[...this.squares.values()].filter(e=>Math.abs(e.cx-this.lx)<550&&Math.abs(e.cz-this.lz)<550);this.onBays?.(e.map(e=>e.bays),e.flatMap(e=>e.foot))}add(e){let[t,n]=e.key.split(`_`).map(Number),r=new he,i=(e,t,n=!1,i=r,a=!1)=>{let o=new I(this.geo(e,!0,a),t);return o.matrixAutoUpdate=!1,o.receiveShadow=!0,o.castShadow=n,i.add(o),o},a=(e,t,n=!1,i=r,a=!1)=>{let o=this.geo(e,!0,a),s=new he,c=o.index.array;for(let r=0;r<e.s.length;r+=6){let i=new on;for(let e in o.attributes)i.setAttribute(e,o.attributes[e]);i.setIndex(new R(c.subarray(e.s[r],e.s[r]+e.s[r+1]),1)),a||o8(i),i.boundingSphere=new me(new B(e.s[r+2],e.s[r+3],e.s[r+4]),e.s[r+5]);let l=new I(i,t);l.matrixAutoUpdate=!1,l.receiveShadow=!0,l.castShadow=n,s.add(l)}return i.add(s),s},o=new he,s=[0,1,2,3].map(()=>new he),c=new he,l=new he,u=e.tr.length/6,d=this.mats.b.length;for(let t=0;t<d;t++)e[`b`+t].i.length&&i(e[`b`+t],this.mats.b[t],!0,o);for(let t=d;t<d*5;t++)e[`b`+t].i.length&&i(e[`b`+t],this.mats.b[t%d],!0,s[Math.floor(t/d)-1]);let f=Array.from({length:12},()=>[]),p=e=>e<250?0:1;for(let r=0;r<u;r++)f[p(e.tr[r*6]-t*500)+2*p(e.tr[r*6+2]-n*500)+4*e.tr[r*6+5]].push(r);f.forEach((t,n)=>{if(!t.length)return;let r=n>3&&n<8,i=n>7;for(let[n,a]of(r?this.palm:i?[this.bush]:[this.leaf,this.trunk]).entries()){let o=new w(a,r&&!n?this.frond:this.wood[n],t.length),s=new ht,l=new hr,u=new B(0,1,0);t.forEach((t,a)=>{let c=e.tr[t*6+3]/(r?4.6:5.8),d=e.tr[t*6+4]/(r?8:i?4.6:7.2),f=r?Math.max(.7,d*.8):Math.sqrt(c*d);o.setMatrixAt(a,s.compose(new B(e.tr[t*6],e.tr[t*6+1],e.tr[t*6+2]),l.setFromAxisAngle(u,t*2.4),n?new B(f,d,f):new B(c,d,c))),n||o.setColorAt(a,new G().setHSL(.24+t%7*.01,.2+t%3*.06,.52+t%5*.05))}),o.computeBoundingSphere(),o.castShadow=!n&&!i,o.receiveShadow=i,o.userData.bush=i,o.userData.trunk=!!n&&!r,o.userData.palm=r,c.add(o)}}),r.add(o,...s,c,l);let m=[];e.f.i.length&&(m[0]=a(e.f,this.mats.f,!0,l,!0).children[0]),e.g.i.length&&(m[1]=a(e.g,this.mats.g,!0,l,!0).children[0]),e.z.i.length&&(i(e.z,this.mats.z,!1,l).renderOrder=2),e.q.i.length&&(m[2]=i(e.q,this.mats.q,!1,l,!0));for(let t of[0,1])e[`l`+t].i.length&&((m[4+t]=i(e[`l`+t],this.mats.l[t],!1,l,!0)).userData.light=t);let h={group:r,near:a(e.t,this.mats.t),far:i(e.t2,this.mats.t),marks:a(e.m,this.mats.m),walk:a(e.w,this.mats.w),bld:o,plain:s,trees:c,kit:l,sig:e.sig,bays:e.bays,foot:(e=>{let t=[];for(let n=0;n<e.length;n+=e[n]+1)t.push(e.subarray(n+1,n+1+e[n]));return t})(e.foot),hs:e.hs,sh:e.sh,prints:ti(e.fp),pave:e.pave,cx:(t+.5)*500,cz:(n+.5)*500};if(a(e.r,this.mats.r,!0),e.c.i.length&&a(e.c,this.mats.c,!0),e.x.i.length&&a(e.x,this.mats.x,!0),e.u.i.length&&a(e.u,m8).children.forEach(e=>{e.renderOrder=-4.5,e.castShadow=e.receiveShadow=!1}),e.n.i.length){let t=m[3]=i(e.n,this.mats.g,!1,l,!0);t.visible=!1,h.board={mesh:t,key:e.key,on:0}}let g=[...e.solid];for(let r=0;r<u;r++){let[i,a,o]=[e.tr[r*6],e.tr[r*6+1],e.tr[r*6+2]];e.tr[r*6+5]<2&&this.paved(e.pave,i-t*500,o-n*500)!==1&&g.push(i,o,i,o,a-1,a+3)}let _=[];for(let t=0,n=e.brk;t<n.length;t+=8+n[t+7]*3)_.push({kind:n[t],x:n[t+1],y:n[t+2],z:n[t+3],a:n[t+4],b:n[t+5],loose:!!n[t+6],r:n.subarray(t+8,t+8+n[t+7]*3),gone:!1});h.shape=m,h.things=_,h.ends=e.solid,this.solids.add(e.key,new Float32Array(g),_),this.squares.set(e.key,h),this.far.cut(this.squares.keys()),this.plains(h),this.lights(h),this.group.add(r),this.lod(h,this.lx,this.lz),this.version++,this.share()}lod(e,t,n){let r=Math.max(Math.abs(e.cx-t),Math.abs(e.cz-n));e.near.visible=r<760,e.far.visible=!e.near.visible,e.marks.visible=e.walk.visible=e.trees.visible=r<620,e.kit.visible=r<520,r<560&&this.board(e,r<330);for(let r of e.trees.children){let e=r,i=e.boundingSphere.center,a=Math.hypot(i.x-t,i.z-n)<300;r.userData.trunk||r.userData.bush?r.visible=a:r.userData.palm||(e.geometry=a?this.leaf:this.leafFar)}e.bld.visible=this.bldOn}pump(){for(;this.wait.size<4&&this.queue.length;){let e=this.queue.shift();this.squares.has(e)||this.wait.has(e)||(this.wait.add(e),this.workers[this.turn++%this.workers.length].postMessage({key:e}))}this.blanks()}update(e,t,n=!1,r=this.ly){if(this.sea.position.x=e,this.sea.position.z=t,this.far.update(e,t),!n&&Math.hypot(e-this.lx,t-this.lz)<40)return;this.lx=e,this.lz=t,this.ly=r,this.real.update(e,t),Math.hypot(e-this.sx,t-this.sz)>200&&(this.sx=e,this.sz=t,this.share());let i=this.radius,a=[];for(let n=Math.floor((e-i)/500);n<=Math.floor((e+i)/500);n++)for(let r=Math.floor((t-i)/500);r<=Math.floor((t+i)/500);r++){let o=`${n}_${r}`,s=Math.hypot((n+.5)*500-e,(r+.5)*500-t);s<i+250&&this.tiles.has(o)&&!this.missing.has(o)&&a.push([Math.hypot(Math.max(n*500-e,0,e-(n+1)*500),Math.max(r*500-t,0,t-(r+1)*500))+s/1e4,o])}this.queue=a.sort((e,t)=>e[0]-t[0]).map(e=>e[1]).filter(e=>!this.squares.has(e)&&!this.wait.has(e));for(let[n,r]of this.squares)Math.hypot(r.cx-e,r.cz-t)>i+700?(this.shut(r),r.group.traverse(e=>{e instanceof w?e.dispose():e instanceof I&&e.geometry.dispose()}),this.group.remove(r.group),this.squares.delete(n),this.solids.remove(n)):this.lod(r,e,t);this.far.cut(this.squares.keys()),this.ready.then(()=>this.pump())}take(e,t,n,r){let i=this.squares.get(e),a=i?.things?.[t];if(!i||!a||a.gone)return null;a.gone=!0,this.solids.drop(e,a.a,a.b);let o=[],s=Array.from(i.ends.subarray(a.a*6,a.a*6+4)),c=(e,t,n)=>{e.addUpdateRange(t*3,(n-t)*3),e.needsUpdate=!0};for(let e=0;e<a.r.length;e+=3){let[t,n,r]=a.r.subarray(e,e+3),s=i.shape[t];if(!s)continue;let l=s.geometry.attributes,u=l.position.array,d=[];if(t===3){let e=s.geometry.index.array;for(let t=0;t<e.length;t+=3)e[t]>=n&&e[t]<r&&d.push(e[t]-n,e[t+1]-n,e[t+2]-n)}else for(let e=0;e<r-n;e+=4)d.push(e,e+1,e+2,e,e+2,e+3);s.visible&&o.push({mat:s.material,p:u.slice(n*3,r*3),n:l.normal.array.slice(n*3,r*3),c:l.color.array.slice(n*3,r*3),u:l.uv.array.slice(n*2,r*2),i:d});for(let e=n+1;e<r;e++)u.copyWithin(e*3,n*3,n*3+3);c(l.position,n,r)}if(a.kind<2){let e=Math.hypot(n,r)||1,o=Math.min(.7,.15+e*.04);for(let l of[t-1,t+1]){let u=i.things[l];if(!u||u.gone||u.kind!==a.kind)continue;let d=i.ends.subarray(u.a*6,u.a*6+4),[f,p]=l<t?[s[0],s[1]]:[s[2],s[3]];if(!(Math.min(Math.hypot(d[0]-f,d[1]-p),Math.hypot(d[2]-f,d[3]-p))>.05))for(let t=0;t<u.r.length;t+=3){let[a,s,l]=u.r.subarray(t,t+3),d=i.shape[a]?.geometry.attributes.position;if(!d)continue;let m=d.array;for(let t=s;t<l;t++){if(Math.hypot(m[t*3]-f,m[t*3+2]-p)>.2)continue;let i=Math.max(0,m[t*3+1]-u.y);m[t*3]+=n/e*o*i,m[t*3+2]+=r/e*o*i,m[t*3+1]-=o*i*.3}c(d,s,l)}}}return this.version++,{kind:a.kind,x:a.x,y:a.y,z:a.z,ends:s,parts:o}}*prints(e,t,n){for(let r of this.squares.values())Math.abs(r.cx-e)<n+250&&Math.abs(r.cz-t)<n+250&&(yield r.prints)}solids=new l3;paved(e,t,n){let r=Math.sqrt(e.length);return e[Math.max(0,Math.min(r-1,Math.floor(n/500*r)))*r+Math.max(0,Math.min(r-1,Math.floor(t/500*r)))]}surface(e,t,n,r){let i=this.squares.get(`${Math.floor(e/500)}_${Math.floor(t/500)}`);if(!i){let i=r.at(e,t,n);return isNaN(i)?n:i}let a=e-i.cx+250,o=t-i.cz+250,s=this.paved(i.pave,a,o);if(s){let i=r.at(e,t,n);if(!isNaN(i))return i+(s===2?.13:0)}return fb(i.hs,i.sh,a,o)}get busy(){return this.queue.length+this.wait.size+this.real.busy}groundAt(e,t){let n=this.squares.get(`${Math.floor(e/500)}_${Math.floor(t/500)}`);if(!n)return null;let r=Math.sqrt(n.hs.length),i=n.hs[Math.round((t-n.cz+250)/5)*r+Math.round((e-n.cx+250)/5)];return i===-32768?null:i/20}},g8=e=>e.getClientRects().length>0,_8=class{list;scene=new O;ortho=new tn(0,1,1,0,-1,1);turn=0;enabled=!0;constructor(e){let t=(t,n,r,i,a,o,s)=>{let c=new mt(n,r,{samples:2});c.texture.colorSpace=g;let l=new N(1,1),u=l.attributes.uv;for(let e=0;e<u.count;e++)u.setX(e,1-u.getX(e));let d=new I(l,new ar({map:c.texture,depthTest:!1,toneMapped:!0}));return this.scene.add(d),{id:t,cam:new j(i,n/r,.5,420),rt:c,quad:d,yaw:a,off:o,up:s,el:e(t)}};this.list=[t(`rear`,420,120,17,0,0,1.45),t(`left`,240,170,30,-.17,-1,1.05),t(`right`,240,170,30,.17,1,1.05)]}aim(e,t){let n=-t.fz,r=t.fx,i=-t.fx*Math.cos(e.yaw)+n*Math.sin(e.yaw),a=-t.fz*Math.cos(e.yaw)+r*Math.sin(e.yaw);e.cam.position.set(t.x+n*e.off-t.fx*.4,t.y+e.up,t.z+r*e.off-t.fz*.4),e.cam.lookAt(e.cam.position.x+i*20,e.cam.position.y-Math.sin(t.pitch)*20-.5,e.cam.position.z+a*20)}shoot(e,t,n,r,i=!1){let a=r.visible;r.visible=!1;for(let r of i?this.list:[this.list[this.turn++%3]])(i||!r.el||g8(r.el))&&(this.aim(r,n),e.setRenderTarget(r.rt),e.render(t,r.cam));e.setRenderTarget(null),r.visible=a}draw(e){let t=e.domElement,n=t.clientWidth,r=t.clientHeight;this.ortho.right=n,this.ortho.top=r,this.ortho.updateProjectionMatrix();let i=!1;for(let e of this.list){let t=e.el&&g8(e.el)?e.el.getBoundingClientRect():null;e.quad.visible=!!t,t&&(i=!0,e.quad.scale.set(t.width,t.height,1),e.quad.position.set(t.left+t.width/2,r-t.top-t.height/2,0))}if(!i)return;let a=e.autoClear;e.autoClear=!1,e.render(this.scene,this.ortho),e.autoClear=a}read(e,t){let n=this.list.find(e=>e.id===t),r=n.rt.width,i=n.rt.height,a=new Uint8Array(r*i*4);return e.readRenderTargetPixels(n.rt,0,0,r,i,a),{w:r,h:i,at:(e,t)=>{let n=((i-1-t)*r+(r-1-e))*4;return[a[n],a[n+1],a[n+2]]}}}},ex=[.22,.3,.38,.46],tx=.5,nx=.16,rx=1.45,ix=e=>Math.min(rx,Math.max(1,Math.sqrt(nx/Math.max(.01,e)))),ax=class{gl;box=null;wait=null;t=0;w=0;shot=1;bytes=new Uint8Array;goal=1;seen=0;constructor(e){this.gl=e}look(e,t){let n=this.gl.getContext();if(this.wait){let e=n.clientWaitSync(this.wait,0,0);e!==n.TIMEOUT_EXPIRED&&(n.deleteSync(this.wait),this.wait=null,e!==n.WAIT_FAILED&&this.read(n))}this.t+=e,t&&!this.wait&&this.t>tx&&(this.t=0,this.ask(n));let r=this.gl.toneMappingExposure,i=t?this.goal:1;this.gl.toneMappingExposure=r+(i-r)*Math.min(1,e*1.1)}ask(e){let t=e.drawingBufferWidth,n=e.drawingBufferHeight,r=t*4*ex.length;this.box??=e.createBuffer(),e.bindBuffer(e.PIXEL_PACK_BUFFER,this.box),this.w!==t&&(this.w=t,this.bytes=new Uint8Array(r),e.bufferData(e.PIXEL_PACK_BUFFER,r,e.STREAM_READ)),ex.forEach((r,i)=>e.readPixels(0,Math.floor(n*r),t,1,e.RGBA,e.UNSIGNED_BYTE,i*t*4)),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),this.wait=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),this.shot=this.gl.toneMappingExposure}read(e){e.bindBuffer(e.PIXEL_PACK_BUFFER,this.box),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,this.bytes),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);let t=new Uint32Array(256),n=0;for(let e=0;e<this.bytes.length;e+=28)t[this.bytes[e]*54+this.bytes[e+1]*183+this.bytes[e+2]*19>>8]++,n++;let r=0,i=0;for(;r<255&&(i+=t[r])<n/2;)r++;this.seen=(r/255)**2.2/this.shot,this.goal=ix(this.seen)}},ox=70,sx=220,cx=700,lx=9.81,ux=e=>(Math.random()*2-1)*e,dx=class{floor;landed;knock;wall;group=new he;list=[];lines;sp=Array.from({length:sx},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,t:0,T:1,cold:!1}));next=0;live=0;smoke=[];nextPuff=0;skid;skids=0;last=[null,null];constructor(e,t,n,r=()=>null){this.floor=e,this.landed=t,this.knock=n,this.wall=r;let i=new on;for(let e of[`position`,`color`])i.setAttribute(e,new R(new Float32Array(1320),3).setUsage(nn));this.lines=new W(i,new un({vertexColors:!0,blending:2,transparent:!0,depthWrite:!1,fog:!1})),this.lines.frustumCulled=!1,this.lines.visible=!1,this.group.add(this.lines);let a=document.createElement(`canvas`);a.width=a.height=64;let o=a.getContext(`2d`),s=o.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,`rgba(255,255,255,.9)`),s.addColorStop(.45,`rgba(255,255,255,.4)`),s.addColorStop(1,`rgba(255,255,255,0)`),o.fillStyle=s,o.fillRect(0,0,64,64);let c=new ut(a);for(let e=0;e<48;e++){let e=new C(new et({map:c,transparent:!0,depthWrite:!1,opacity:0}));e.visible=!1,this.group.add(e),this.smoke.push({s:e,v:new B,t:0,T:1,r:1,a:1})}let l=new on,u=[];l.setAttribute(`position`,new R(new Float32Array(cx*12),3).setUsage(nn)),l.setAttribute(`color`,new R(new Float32Array(cx*16),4).setUsage(nn));for(let e=0;e<cx;e++)u.push(e*4,e*4+1,e*4+2,e*4+2,e*4+1,e*4+3);l.setIndex(u),this.skid=new I(l,new ar({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6})),this.skid.frustumCulled=!1,this.skid.visible=!1,this.skid.renderOrder=1,this.group.add(this.skid)}puff(e,t,n,r,i,a,o,s,c,l){let u=this.smoke[this.nextPuff=(this.nextPuff+1)%this.smoke.length];u.s.position.set(e,t,n),u.v.set(r,i,a),u.t=u.T=l,u.r=o,u.a=c,u.s.material.color.setScalar(s),u.s.material.rotation=Math.random()*6.3,u.s.visible=!0}track(e,t,n,r,i,a,o){if(o<=0){this.last[e]=null;return}let s=this.floor(t,n,r),c=(s===null||Math.abs(s-r)>.6?r:s)+.022,l=[t-i*.09,c,n-a*.09,t+i*.09,c,n+a*.09,o],u=this.last[e];if(!u){this.last[e]=l;return}let d=Math.hypot(l[0]-u[0],l[2]-u[2]);if(d<.22||(this.last[e]=l,d>4))return;let f=this.skids++%cx,p=this.skid.geometry.attributes.position,m=this.skid.geometry.attributes.color;[u,l].forEach((e,t)=>{for(let n of[0,1]){let r=f*4+t*2+n;p.setXYZ(r,e[n*3],e[n*3+1],e[n*3+2]),m.setXYZW(r,.012,.012,.013,e[6])}});for(let e of[p,m])e.addUpdateRange(f*4*e.itemSize,4*e.itemSize),e.needsUpdate=!0;this.skid.visible=!0}get count(){return this.list.length}add(e,t,n,r,i){let a=Math.hypot(r,i),o=a3[e.kind].fly;if(e.kind<2){let[s,c,l,u]=e.ends,d=l-s,f=u-c,p=Math.hypot(d,f)||1,m=Math.max(.25,Math.min(.75,((t-s)*d+(n-c)*f)/(p*p))),h=(e,t)=>((e[t]-s)*d+(e[t+2]-c)*f)/(p*p);for(let t of[0,1]){let n=e.parts.map(e=>{let n=e.p.slice(),r=e.u.slice();for(let e=0;e<n.length/3;e+=4){let i=[0,1,2,3].map(t=>h(n,(e+t)*3));if(Math.max(...i)-Math.min(...i)>.3)for(let[a,o]of[[0,3],[1,2]]){let[s,c]=t?[o,a]:[a,o],l=(m-i[s])/(i[c]-i[s]||1);for(let t=0;t<3;t++)n[(e+c)*3+t]=n[(e+s)*3+t]+(n[(e+c)*3+t]-n[(e+s)*3+t])*l;for(let t=0;t<2;t++)r[(e+c)*2+t]=r[(e+s)*2+t]+(r[(e+c)*2+t]-r[(e+s)*2+t])*l}else if(t)for(let t=1;t<4;t++)n.copyWithin((e+t)*3,e*3,e*3+3)}return{...e,p:n,u:r}}),s=this.piece(n);if(!s)continue;let c=o*(.8+Math.random()*.3);s.v.set(r*c+ux(.8),1+a*.13+Math.random(),i*c+ux(.8)),s.w.set(i*.22+ux(1),(t?-1:1)*(d*i-f*r>0?-1:1)*Math.min(7,a*.35)+ux(.6),-r*.22+ux(1))}}else{let t=this.piece(e.parts);if(t){let e=o*(.8+Math.random()*.25),n=Math.max(.5,t.r),s=a*e*.7/n;t.v.set(r*e+ux(.5),.8+a*.09*o,i*e+ux(.5)),t.w.set(-i/(a||1)*s+ux(.4),ux(1.2),r/(a||1)*s+ux(.4))}}for(e.kind!==3&&this.sparks(t,e.y+.5,n,r,i,Math.min(60,10+a*3));this.list.length>ox;)this.away(0)}piece(e){let t=new dn,n=new B;for(let r of e)for(let e=0;e<r.p.length;e+=3)t.expandByPoint(n.fromArray(r.p,e));if(t.isEmpty())return null;let r=t.getCenter(new B),i=t.getSize(new B).multiplyScalar(.5),a=new he;a.position.copy(r);for(let t of e){let e=new on,n=t.p.slice();for(let e=0;e<n.length;e+=3)n[e]-=r.x,n[e+1]-=r.y,n[e+2]-=r.z;e.setAttribute(`position`,new R(n,3)),e.setAttribute(`normal`,new R(t.n,3,!0)),e.setAttribute(`color`,new R(t.c,3,!0)),e.setAttribute(`uv`,new R(t.u,2)),e.setIndex(t.i);let i=new I(e,t.mat);i.receiveShadow=!0,a.add(i)}this.group.add(a);let o=[];for(let e of[-1,1])for(let t of[-1,1])for(let n of[-1,1])o.push(new B(i.x*e,i.y*t,i.z*n));let s={m:a,v:new B,w:new B,c:o,I:Math.max(.05,i.lengthSq()/3),r:i.length(),still:0,age:0};return this.list.push(s),s}away(e){let[t]=this.list.splice(e,1);this.group.remove(t.m);for(let e of t.m.children)e.geometry.dispose()}sparks(e,t,n,r,i,a,o=!1){for(let s=0;s<a;s++){let a=this.sp[this.next=(this.next+1)%sx],s=.25+Math.random()*.5;Object.assign(a,{x:e,y:t+ux(.2),z:n,vx:r*(.3+Math.random()*.6)+ux(3.5),vy:1+Math.random()*4,vz:i*(.3+Math.random()*.6)+ux(3.5),t:s,T:s,cold:o})}this.live=1}q=new hr;a=new B;b=new B;update(e,t){e=Math.min(e,.05);let{a:n,b:r,q:i}=this;for(let a=this.list.length-1;a>=0;a--){let o=this.list[a],s=o.m.position;o.age+=e;let c=s.x-t.x,l=s.z-t.z;if(Math.hypot(c,l)>260||o.age>180){this.away(a);continue}if(o.age>.8&&Math.abs(t.v)>2&&Math.abs(s.y-t.y)<1.2){let e=c*t.fx+l*t.fz,n=-c*t.fz+l*t.fx,r=Math.sign(t.v);e*r>0&&e*r<2.6&&Math.abs(n)<1.2&&(o.v.set(t.fx*t.v*.8-t.fz*n,.6+Math.abs(t.v)*.06,t.fz*t.v*.8+t.fx*n),o.w.set(ux(3),ux(4),ux(3)),o.age=0,o.still=0)}if(o.still>.5)continue;let u=Math.max(1,Math.ceil(e*120)),d=e/u,f=0;for(let e=0;e<u;e++){if(o.v.y-=lx*d,s.addScaledVector(o.v,d),o.v.x*o.v.x+o.v.z*o.v.z>.1){let e=this.wall(s.x,s.z,s.y);if(e){s.x-=e.x*e.g,s.z-=e.z*e.g;let t=o.v.x*e.x+o.v.z*e.z;t>0&&(o.v.x-=e.x*t*1.3,o.v.z-=e.z*t*1.3,f=Math.max(f,t),o.w.multiplyScalar(.7))}}let e=o.w.length();e>1e-4&&o.m.quaternion.premultiply(i.setFromAxisAngle(n.copy(o.w).divideScalar(e),e*d)).normalize();let t=0;if(s.y-o.r<(this.floor(s.x,s.z,s.y)??-5)+1)for(let e of o.c){n.copy(e).applyQuaternion(o.m.quaternion);let i=(this.floor(s.x+n.x,s.z+n.z,s.y)??-9)+.02-s.y-n.y;if(i<=0||i>3||(t=Math.max(t,i),r.crossVectors(o.w,n).add(o.v),r.y>=0))continue;f=Math.max(f,-r.y);let a=(n.x*n.x+n.z*n.z)/o.I,c=-r.y*(r.y<-1?1.3:1)/(1+a),l=Math.hypot(r.x,r.z),u=l>.001?Math.min(.55*c,l/(1+n.lengthSq()/o.I))/l:0;r.set(-r.x*u,c,-r.z*u),o.v.add(r),o.w.addScaledVector(n.cross(r),1/o.I)}s.y+=t,t&&(o.v.multiplyScalar(1-d*1.5),o.w.multiplyScalar(1-d*.8)),o.w.length()>22&&o.w.setLength(22)}if(f>2.2&&this.knock(f),o.v.length()<.45&&o.w.length()<.5){o.still+=e;let t=Math.max(...o.c.map(e=>n.copy(e).applyQuaternion(o.m.quaternion).y));if(o.still>.15&&o.age<15&&t>Math.min(o.c[7].x,o.c[7].y,o.c[7].z)+.45&&t>o.r*.5)o.w.set(ux(1.5),0,ux(1.5)),o.still=0;else if(o.still>.5){for(let e of o.m.children)e.castShadow=!0;this.landed()}}else o.still=0}for(let t of this.smoke){if(t.t<=0)continue;t.t-=e;let n=Math.max(0,t.t/t.T);n?(t.v.multiplyScalar(1-e*1.4),t.s.position.addScaledVector(t.v,e),t.s.scale.setScalar(t.r*(2.6-1.6*n)),t.s.material.opacity=t.a*n*Math.min(1,(1-n)*8)):t.s.visible=!1}if(this.live>0||this.lines.visible){let t=this.lines.geometry,n=t.attributes.position.array,r=t.attributes.color.array,i=!1;this.sp.forEach((t,a)=>{let o=a*6;if(t.t<=0){n.fill(0,o,o+6),r.fill(0,o,o+6);return}i=!0,t.t-=e,t.vy-=lx*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e;let s=Math.max(0,t.t/t.T),c=.022;if(n.set([t.x,t.y,t.z,t.x-t.vx*c,t.y-t.vy*c,t.z-t.vz*c],o),t.cold){let e=.35+.5*Math.abs(Math.sin(t.t*60+a));r.set([e,e*1.08,e*1.1,e*.5,e*.55,e*.55],o)}else r.set([2.6*s,1.7*s*s+.2*s,.7*s*s*s,.9*s,.35*s,0],o)}),this.lines.visible=i,this.live=+!!i,t.attributes.position.needsUpdate=t.attributes.color.needsUpdate=!0}}},fx=32e5,px=class{map;iris;gl;scene=new O;cam=new j(62,1,.3,14e3);car;city;mirrors;body;view=`chase`;bird={x:0,z:0,y:0,r:120,h:0,sx:0,sy:0};input=()=>({gas:0,brake:0,steer:0});onFrame=[];drive=!0;asleep=!1;fps=60;paused=!1;frames=[];sun=new M(0xffeedc,4.75);lit={x:1e9,z:1e9,v:-1,t:0};shade(){let e=this.view===`bird`?this.bird:this.car,t=this.city.version;Math.hypot(e.x-this.lit.x,e.z-this.lit.z)<30&&(t===this.lit.v||this.clock-this.lit.t<.7)||(this.lit={x:e.x,z:e.z,v:t,t:this.clock},this.sun.target.position.set(e.x,e.y,e.z),this.sun.position.set(e.x-230,e.y+350,e.z+230),this.gl.shadowMap.needsUpdate=!0)}weather;last=0;ratio;slow=0;shifted=!1;chase=new B;model;sound=new lb;rolled=0;eye={h:0,d:6.4,p:0,f:0,a:0,v:0,y:NaN,x:1e9,z:0};lands;traffic;people;level;lift=0;clock=0;constructor(e,t,n){this.map=t,this.gl=new fp({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.ratio=Math.min(devicePixelRatio,1.75),this.scene.background=sh(`#cfdde8`),this.scene.fog=new D(0xcfdde8,60,3600),this.gl.toneMapping=5,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.autoUpdate=!1,this.scene.add(new pe(0xd2dae4,9866624,2.15));let r=this.sun;r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.25,r.shadow.bias=-4e-4;let i=r.shadow.camera;i.left=i.bottom=-190,i.right=i.top=190,i.near=1,i.far=900,this.scene.add(r,r.target),this.gl.domElement.addEventListener(`webglcontextrestored`,()=>location.reload()),this.city=new h8(n,t.tiles,Math.min(8,this.gl.capabilities.getMaxAnisotropy()),this.gl.extensions.has(`WEBGL_compressed_texture_s3tc`)&&this.gl.extensions.has(`WEBGL_compressed_texture_s3tc_srgb`),e=>this.gl.initTexture(e)),this.scene.add(this.city.group,im(t)),this.car=new f6(t),this.level=new ng(t),this.car.world={street:(e,t)=>this.level.at(e,t),ground:(e,t,n)=>this.city.surface(e,t,n,this.level),hit:(e,t,n,r)=>this.city.solids.hit(e,t,n,r),smash:(e,t,n,r)=>this.smash(e,t,n,r)},this.scene.add(this.wreck.group),this.traffic=new n3(t,this.level,e=>this.city.red(t,e),this.scene.background),this.traffic.land=(e,t)=>this.city.surface(e,t,NaN,this.level),this.traffic.wall=(e,t,n)=>!!this.city.solids.block(e,t,n+.5,.15),this.traffic.onCrash=(e,t,n,r,i)=>{let{car:a}=this;this.ring(Math.min(1,r/13),.8),this.jolt=Math.max(this.jolt,Math.min(1,r/12)),r>3&&this.wreck.sparks(e,t,n,a.v*a.fx*.3,a.v*a.fz*.3,Math.min(40,r*3)),r>5&&this.wreck.sparks(e,t+.2,n,a.v*a.fx*.5,a.v*a.fz*.5,Math.min(60,r*4),!0),i&&r>1.2&&this.clock>this.honk&&(this.honk=this.clock+.7)},this.scene.add(this.traffic.group),fetch(n+`s/trams.json`).then(e=>e.ok?e.json():[]).then(e=>this.traffic.rails(e)).catch(()=>{}),fetch(n+`curves.bin`).then(e=>e.ok?new Response(e.body.pipeThrough(new DecompressionStream(`gzip`))).json():null).then(e=>e&&this.traffic.bends(e)).catch(()=>{}),fetch(n+`s/routes.bin`).then(e=>e.ok?new Response(e.body.pipeThrough(new DecompressionStream(`gzip`))).json():null).then(e=>e&&this.traffic.lines(e)).catch(()=>{}),fetch(n+`s/taxis.json`).then(e=>e.ok?e.json():[]).then(e=>{this.traffic.cabs=new Float32Array(e)}).catch(()=>{}),fetch(n+`b/pillars.json`).then(e=>e.ok?e.json():[]).then(e=>this.traffic.pillars(e)).catch(()=>{}),this.people=new f0(this.level,t,n,(e,t,n)=>this.city.surface(e,t,n,this.level),(e,t,n)=>this.city.solids.block(e,t,n,.2),{hit:e=>{this.jolt=Math.max(this.jolt,Math.min(.6,e/26))},over:e=>{this.jolt=Math.max(this.jolt,Math.min(.5,.15+e*.06))}}),this.scene.add(this.people.group),this.city.onBays=(e,t)=>{this.traffic.bays(e,this.car),this.people.paths(t)},this.mirrors=new _8(e=>document.querySelector(`[data-mirror=${e}]`)),this.model=cb(this.scene.background),this.model.reflect(this.mirrors.list[1].rt.texture,this.mirrors.list[2].rt.texture),this.body=this.model.group,this.scene.add(this.body),this.drag(),this.weather=new rm(this.scene,this.city),this.cam.layers.enable(1),addEventListener(`resize`,()=>this.size()),this.size(),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&fetch(`/landsd/status`).then(e=>e.ok?e.json():null).then(async e=>{if(!e?.key)return;let{LandsTiles:t}=await ni(async()=>{let{LandsTiles:e}=await import(`./landsd-DcHrmKb3.js`);return{LandsTiles:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url);this.lands=new t(this.cam,this.gl),this.scene.add(this.lands.group)}).catch(()=>{})}wreck=new dx((e,t,n)=>this.city.surface(e,t,n,this.level),()=>{this.city.version++},e=>this.ring(Math.min(.35,e/25),.2),(e,t,n)=>this.city.solids.block(e,t,n));rang=null;jolt=0;calm=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;honk=-1;mended=0;fume=0;fumes=0;batter(e){let{car:t,wreck:n}=this;t.mended!==this.mended&&(this.mended=t.mended,this.fumes=0,this.model.dents.clear(),n.track(0,0,0,0,0,0,0),n.track(1,0,0,0,0,0,0));let r=-t.fz,i=t.fx,a=(e,n)=>[t.x+r*e+t.fx*n,t.z+i*e+t.fz*n];for(let e of t.marks){e.hard>6&&t.wear>.65&&(this.fumes=5),this.model.dents.add(e,.6-sb);let[r,i]=a(e.x,e.f);if(e.hard>4)for(let e=0;e<4;e++)n.puff(r,t.y+.5+Math.random()*.4,i,(Math.random()-.5)*2,.5+Math.random(),(Math.random()-.5)*2,.5,.62,.3,.8+Math.random()*.6);e.hard>6&&n.sparks(r,t.y+.8,i,t.v*t.fx*.4,t.v*t.fz*.4,e.hard*2.5,!0)}if(t.marks.length=0,this.fumes-=e,this.fumes>0&&Math.abs(t.v)<5&&(this.fume-=e)<0&&this.view!==`driver`){this.fume=.3;let[e,r]=a((Math.random()-.5)*.7,1.35);n.puff(e,t.y+.98,r,t.fx*t.v,.7+Math.random()*.3,t.fz*t.v,.35,.85,.22*Math.min(1,this.fumes/3),1.3)}let o=Math.abs(t.v),s=o<2?0:Math.max(t.slip>1.02?Math.min(.6,.2+(t.slip-1)*.5):0,t.brake>.92&&o>5&&!t.reversing?.3:0);for(let o of[0,1]){let[c,l]=a(o?.76:-.76,-1.3);n.track(o,c,l,t.y,r,i,s),s>.45&&Math.random()<e*14&&n.puff(c,t.y+.15,l,t.fx*t.v*.2,.5,t.fz*t.v*.2,.4,.8,.12,.8)}}ring(e,t){(!this.rang||e>this.rang[0])&&(this.rang=[e,t])}smash(e,t,n,r){let i=e.thing,a=this.city.take(i.set,i.id,t,n),{car:o}=this;if(!a)return;this.wreck.add(a,o.x+e.x*.8+o.fx*Math.sign(o.v||1)*1.2,o.z+e.z*.8+o.fz*Math.sign(o.v||1)*1.2,t,n);let s=[.25,.6,.4,.9,.1,1,.75,.3,.35][i.kind],c=Math.min(1,.12+r/16);this.ring(c,s),this.jolt=Math.min(1,this.jolt+c*(.35+s*.6))}pic=`auto`;quality(e){this.pic=e,this.ratio=e===`low`?.8:Math.min(devicePixelRatio,e===`high`?2:1.75),this.slow=0,this.size()}still(){this.view!==`bird`&&this.city.has(this.car.x,this.car.z)&&(this.traffic.update(0,this.car),this.people.update(0,this.car.x,this.car.z,this.cam,this.car)),this.gl.render(this.scene,this.cam)}smooth=0;wait=8;tried=-1e9;sharpen(e){if(this.pic!==`auto`)return;let t=Math.min(devicePixelRatio,1.75),n=this.gl.getPixelRatio();this.slow=e>.026?this.slow+1:Math.max(0,this.slow-.5),this.smooth=e<.0185?this.smooth+e:Math.max(0,this.smooth-e*3),this.slow>60&&n>.8?(this.clock-this.tried<10&&(this.wait=Math.min(240,this.wait*2)),this.ratio=Math.max(.8,n*.8),this.slow=this.smooth=0,this.size()):this.smooth>this.wait&&this.ratio<t&&(this.ratio=Math.min(t,this.ratio*1.12),this.smooth=0,this.tried=this.clock,this.size())}size(){let e=this.gl.domElement,t=e.clientWidth||innerWidth,n=e.clientHeight||innerHeight;this.gl.setPixelRatio(Math.min(this.ratio,Math.max(1,Math.sqrt(fx*(this.pic===`high`?2:1)/(t*n))))),this.gl.setSize(t,n,!1),this.cam.aspect=t/n,this.cam.fov=t<n?74:62,this.cam.updateProjectionMatrix()}start(){let e=t=>{requestAnimationFrame(e);let n=Math.min(.1,(t-this.last)/1e3||.016);this.last=t,document.hidden||this.asleep||this.step(n)};requestAnimationFrame(e)}step(e){this.drive&&!this.paused&&this.traffic.drive(this.car,e,this.input());let t=this.city.has(this.car.x,this.car.z);this.traffic.group.visible=this.people.group.visible=t&&this.view!==`bird`,!this.paused&&this.view!==`bird`&&t&&(this.traffic.update(e,this.car),this.people.update(e,this.car.x,this.car.z,this.cam,this.car));for(let t of this.onFrame)t(e);let{car:n,cam:r}=this;this.place(e),this.city.tick(this.clock+=e);let i=this.city.dim(n.map.edges[n.edge]?.st===2&&this.view!==`bird`,n.x,n.y,n.z,e);this.sound.cave=i,this.weather.update(e,n,i,this.weather.hour===`day`||!this.traffic.group.visible?[]:this.traffic.lamps()),this.city.group.userData.bird=this.view===`bird`,this.city.showBuildings=!this.lands&&this.view!==`bird`,this.city.update(this.view===`bird`?this.bird.x:n.x,this.view===`bird`?this.bird.z:n.z,!1,n.y),this.lands?.update(n.x,n.z),this.shade(),this.mirrors.enabled&&this.view!==`bird`&&this.mirrors.shoot(this.gl,this.scene,n,this.body),this.gl.render(this.scene,r),(this.iris??=new ax(this.gl)).look(e,this.weather.hour===`day`&&!i&&this.view!==`bird`),this.mirrors.enabled&&this.view!==`bird`&&this.mirrors.draw(this.gl),this.fps+=(1/Math.max(e,.001)-this.fps)*.05,this.frames.push(e),this.frames.length>600&&this.frames.shift(),this.sharpen(e)}look={a:0,p:0,held:!1,t:0};drag(){let e=this.gl.domElement,t=this.look,n=-1,r=0,i=0;e.style.cursor=`grab`,e.addEventListener(`pointerdown`,a=>{if(!(n>=0||a.button||this.view===`bird`)){n=a.pointerId,r=a.clientX,i=a.clientY,t.held=!0,e.style.cursor=`grabbing`;try{e.setPointerCapture(n)}catch{}}}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==n)return;let a=3.6/Math.min(900,Math.max(360,innerWidth));t.a=Math.atan2(Math.sin(t.a+(e.clientX-r)*a),Math.cos(t.a+(e.clientX-r)*a)),t.p=Math.max(-.6,Math.min(1.1,t.p+(e.clientY-i)*a*.7)),r=e.clientX,i=e.clientY});for(let r of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(r,r=>{r.pointerId===n&&(n=-1,t.held=!1,t.t=0,e.style.cursor=`grab`)})}ahead(){this.look.a=this.look.p=0}near=6.6;place(e){let{car:t,cam:n}=this,r=t.map.edges[t.edge]?.st,i=r===0?(this.city.surface(t.x,t.z,t.y,this.level)??NaN)-t.y:r===1?t.map.rise(t.x,t.z,t.y)-t.y:0;this.lift+=((isNaN(i)?0:i)-this.lift)*Math.min(1,e*12);let a=t.y+this.lift;this.body.position.set(t.x,a,t.z),this.body.rotation.set(t.pitch,-t.h,0,`YXZ`),this.body.visible=this.view!==`bird`;let o=this.view===`driver`,s=this.paused?0:e,c=this.drive?t.rpm:1300+Math.abs(t.v)%9*220;this.rolled+=t.v*s,this.model.pose({map:o?document.querySelector(`#mini canvas`):null,mirrors:this.mirrors.enabled,steer:t.steer,rolled:this.rolled,roll:t.roll,dive:t.dive,heave:t.heave,brake:t.brake>.04,reverse:t.reversing,inside:o,kmh:Math.abs(t.v)*3.6,rpm:c,gear:t.reversing?`R`:`D`+t.gear}),s&&this.view!==`bird`&&this.sound.hear({rpm:c,load:t.gas,speed:t.v,slip:t.slip,inside:o,thud:t.thud,clang:this.rang,horn:this.honk>0&&this.clock>this.honk?.8:0}),this.rang=null,this.honk>0&&this.clock>this.honk&&(this.honk=-1),s&&this.batter(s),t.thud>2.5&&(this.jolt=Math.max(this.jolt,Math.min(1,t.thud/14))),t.thud=0,s&&this.wreck.update(s,t);let l=this.gl.domElement;if(this.view===`bird`){let e=this.bird;n.up.set(0,1,0),n.position.set(e.x-Math.sin(e.h)*e.r*.6,e.y+e.r*1.5,e.z+Math.cos(e.h)*e.r*.6),n.lookAt(e.x,e.y,e.z),this.shifted||(this.shifted=!0,n.setViewOffset(l.clientWidth,l.clientHeight,e.sx,e.sy,l.clientWidth,l.clientHeight));return}this.shifted&&(this.shifted=!1,n.clearViewOffset());let u=this.eye,d=n.aspect<1?74:62,f=t=>1-Math.exp(-e*t),p=Math.abs(t.v),m=(e,t=o?.2:.3)=>{(Math.abs(n.fov-e)>.02||Math.abs(n.near-t)>.02)&&(n.fov=e,n.near=t,n.updateProjectionMatrix())},h=this.look;if(!h.held&&(h.a||h.p)&&(h.t=p>3?h.t+e:0,h.t>1.2&&(h.a-=h.a*f(2.5),h.p-=h.p*f(2.5),Math.abs(h.a)+Math.abs(h.p)<.004&&this.ahead())),o)this.body.updateMatrixWorld(),n.position.set(.36,1.21-sb,.07),this.model.shell.localToWorld(n.position),this.chase.set(.36+Math.sin(h.a)*3,1.1-Math.tan(h.p*.7)*3,-Math.cos(h.a)*3),this.body.localToWorld(this.chase),n.lookAt(this.chase),m(d),u.x=1e9;else{let e=e=>Math.atan2(Math.sin(e),Math.cos(e)),r=t.h+Math.atan2(t.u,Math.max(6,t.v))*.5,i=Math.hypot(t.x-u.x,t.z-u.z)>12;i&&Object.assign(u,{h:r,d:6.6,p:t.pitch,f:0,a:0,v:t.v,y:NaN}),u.x=t.x,u.z=t.z,s&&(u.a+=(Math.max(-8,Math.min(4,(t.v-u.v)/s))-u.a)*f(3),u.v=t.v),u.h=e(u.h+e(r-u.h)*f(3+p*.06)),u.p+=(t.pitch-u.p)*f(3.5),u.d+=(6.6+Math.min(1.5,p*.045)+u.a*.13-u.d)*f(4);let o=Math.max(0,Math.min(1,(p-7)/28));u.f+=(o*o*(3-2*o)*9-u.f)*f(2);let c=u.h+h.a,l=Math.max(0,h.p),g=Math.sin(u.p)*Math.cos(h.a),_=u.d*this.city.solids.sight(t.x,t.z,a+1.4,t.x-Math.sin(c)*(u.d+.5),t.z+Math.cos(c)*(u.d+.5),a+2.75+Math.sin(l)*u.d),v=Math.max(2.8,Math.min(u.d,_<u.d-.01?_-.1:u.d));this.near=i||v<this.near?v:this.near+(v-this.near)*f(2.5);let y=Math.min(u.d,this.near),b=y*Math.cos(l),x=t.x-Math.sin(c)*b,S=t.z+Math.cos(c)*b,C=t.map.near(x,S,12,a-g*y,3)[0],w=a-g*y+2.75,T=Math.max(w,(C?C.y:-1e9)+1.7);u.y=isNaN(u.y)?T-a:u.y+(T-a-u.y)*f(8);let E=5*Math.cos(l);n.position.set(x,a+u.y+Math.sin(l)*y,S),n.lookAt(t.x+Math.sin(c)*E,a+1.15+g*5+Math.max(0,-h.p)*9,t.z-Math.cos(c)*E);let D=Math.min(1,Math.max(Math.abs(h.a)*3,l*3));m(d+u.f,.3+D*Math.max(0,Math.min(2.6,y-2.7)-.3))}if(this.jolt>.01&&!this.calm){let e=this.jolt*this.jolt*(o?.5:1),t=this.clock;n.position.x+=Math.sin(t*71)*.12*e,n.position.y+=Math.sin(t*83+1)*.14*e,n.position.z+=Math.sin(t*67+2)*.12*e,n.rotateZ(Math.sin(t*59)*.022*e)}this.jolt*=Math.exp(-s*5),this.city.clear.value=this.view===`chase`?6:0,this.traffic.hideNear(this.view===`chase`?n.position:null,t)}};export{px as Engine};