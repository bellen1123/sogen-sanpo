import{$ as a,A as g,An as b,Bn as ye,Cn as i,D as e,Dn as o,E as s,En as c,Fn as l,G as u,Gt as d,H as f,I as p,In as m,J as h,Jt as t,K as _,Kt as v,L as y,Ln as n,M as x,Mn as S,N as C,Nn as w,O as T,On as E,P as ee,Pn as D,Q as te,R as O,Rn as ne,S as re,Sn as ie,T as k,Tn as ae,U as oe,V as se,W as ce,Wt as le,X as A,Xt as j,Y as ue,Yt as de,Z as fe,Zt as pe,_ as me,_n as he,a as ge,an as _e,at as ve,b as r,bn as be,c as xe,cn as Se,dn as Ce,et as we,f as Te,fn as Ee,g as et,h as M,hn as tt,in as nt,it as rt,j as it,jn as at,k as ot,kn as st,l as ct,ln as lt,lt as ut,m as dt,mn as ft,mt as pt,nn as mt,nt as ht,ot as gt,p as _t,pn as vt,pt as yt,q as N,qt as bt,rn as xt,rt as St,s as Ct,sn as P,st as wt,t as F,tt as Tt,u as I,un as Et,v as L,w as en,wn as R,x as tn,xn as nn,y as rn,yn as an,z as on,zn as sn}from"./sound-C7fsJjOs.js";function cn(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ln(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var z={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},un=class extends o{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new rn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xe(5,5,5),i=new _e({name:`CubemapFromEquirect`,uniforms:st(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new A(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=f),new me(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},dn=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new me(1,10,null),this._boxMesh=new A(new xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=hn(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mn(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hn(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mn(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fn(e,t,n){return new un(e,{minFilter:oe,generateMipmaps:t,type:y,colorSpace:u,depthBuffer:n})}function pn(e,t,n){return new _e({name:e,uniforms:t,vertexShader:z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function mn(e){return pn(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function hn(e){return pn(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gn=256,_n=256,vn=512,yn=class{constructor(e){this._cubeMapGenerator=new dn(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(w(6/i),16),gn),o=Math.min(2*a,_n),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fn(a,!1,!1),n.texture.minFilter=f);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pn(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(w(n),_n),vn);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fn(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},B={common:{diffuse:{value:new M(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new h},alphaMap:{value:null},alphaMapTransform:{value:new h},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new h}},envmap:{envMap:{value:null},envMapRotation:{value:new h},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new h}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new h}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new h},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new h},normalScale:{value:new i(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new h},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new h}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new h}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new h}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new M(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new M(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new h},alphaTest:{value:0},uvTransform:{value:new h}},sprite:{diffuse:{value:new M(0xffffff)},opacity:{value:1},center:{value:new i(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new h},alphaMap:{value:null},alphaMapTransform:{value:new h},alphaTest:{value:0}}},bn={basic:{uniforms:n([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:z.meshbasic_vert,fragmentShader:z.meshbasic_frag},lambert:{uniforms:n([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new M(0)},envMapIntensity:{value:1}}]),vertexShader:z.meshlambert_vert,fragmentShader:z.meshlambert_frag},phong:{uniforms:n([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new M(0)},specular:{value:new M(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:z.meshphong_vert,fragmentShader:z.meshphong_frag},standard:{uniforms:n([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new M(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:z.meshphysical_vert,fragmentShader:z.meshphysical_frag},toon:{uniforms:n([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new M(0)}}]),vertexShader:z.meshtoon_vert,fragmentShader:z.meshtoon_frag},matcap:{uniforms:n([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:z.meshmatcap_vert,fragmentShader:z.meshmatcap_frag},points:{uniforms:n([B.points,B.fog]),vertexShader:z.points_vert,fragmentShader:z.points_frag},dashed:{uniforms:n([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:z.linedashed_vert,fragmentShader:z.linedashed_frag},depth:{uniforms:n([B.common,B.displacementmap]),vertexShader:z.depth_vert,fragmentShader:z.depth_frag},normal:{uniforms:n([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:z.meshnormal_vert,fragmentShader:z.meshnormal_frag},sprite:{uniforms:n([B.sprite,B.fog]),vertexShader:z.sprite_vert,fragmentShader:z.sprite_frag},background:{uniforms:{uvTransform:{value:new h},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:z.background_vert,fragmentShader:z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new h}},vertexShader:z.backgroundCube_vert,fragmentShader:z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:z.cube_vert,fragmentShader:z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:z.equirect_vert,fragmentShader:z.equirect_frag},distance:{uniforms:n([B.common,B.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:z.distance_vert,fragmentShader:z.distance_frag},shadow:{uniforms:n([B.lights,B.fog,{color:{value:new M(0)},opacity:{value:1}}]),vertexShader:z.shadow_vert,fragmentShader:z.shadow_frag}};bn.physical={uniforms:n([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new h},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new h},clearcoatNormalScale:{value:new i(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new h},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new h},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new h},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new h},sheen:{value:0},sheenColor:{value:new M(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new h},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new h},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new h},transmissionSamplerSize:{value:new i},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new h},attenuationDistance:{value:0},attenuationColor:{value:new M(0)},specularColor:{value:new M(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new h},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new h},anisotropyVector:{value:new i},anisotropyMap:{value:null},anisotropyMapTransform:{value:new h}}]),vertexShader:z.meshphysical_vert,fragmentShader:z.meshphysical_frag};var xn={r:0,b:0,g:0},Sn=new ue,Cn=new h;Cn.set(-1,0,0,0,1,0,0,0,1);function wn(e,t,n,r,i,a){let o=new M(0),s=i===!0?0:1,c,u,d=null,f=0,p=null,m=new WeakMap,h=null;function g(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=m.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},m.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;h===null&&(h=new yn(e)),r.renderTarget=h.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function _(t,r){t.getRGB(xn,l(e)),n.buffers.color.setClear(xn.r,xn.g,xn.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=g(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=g(n);i&&i.isCubeTexture?(u===void 0&&(u=new A(new xe(1,1,1),new _e({name:`BackgroundCubeMaterial`,uniforms:st(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Sn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Cn),u.material.toneMapped=et.getTransfer(i.colorSpace)!==xt,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new A(new gt(2,2),new _e({name:`BackgroundMaterial`,uniforms:st(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=et.getTransfer(i.colorSpace)!==xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,h!==null&&(h.dispose(),h=null)}}}function Tn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function En(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function er(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(sn(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&sn(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&sn(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function tr(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ve,s=new h,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var nr=256,rr=3,ir=20,ar=256,or=16,sr=3,cr=new R,lr=new M,ur=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dn(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cr}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(lr));let h=new me(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nr,w(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?nr:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fn(e,!1,!1),n=Math.log2(e)-rr;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fn(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ar}u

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
	`),this._integrationMaterial=pn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:or}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/or);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sr)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ar*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ir}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function dr(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ur(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ur(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new un(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ye(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pr(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?vt:Ee)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function mr(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:S(`WebGLInfo: Unknown draw mode:`,r)}}}}function gr(e,t,n){let r=new WeakMap,a=new ae;return{update:function(o,s,c){let l=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,o=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),o===!0&&(p=3);let m=s.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new tn(g,m,h,d);_.type=x,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=c[t],i=l[t],s=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let c=t*v;e===!0&&(a.fromBufferAttribute(r,t),g[d+c+0]=a.x,g[d+c+1]=a.y,g[d+c+2]=a.z,g[d+c+3]=0),n===!0&&(a.fromBufferAttribute(i,t),g[d+c+4]=a.x,g[d+c+5]=a.y,g[d+c+6]=a.z,g[d+c+7]=0),o===!0&&(a.fromBufferAttribute(s,t),g[d+c+8]=a.x,g[d+c+9]=a.y,g[d+c+10]=a.z,g[d+c+11]=s.itemSize===4?a.w:1)}}function y(){_.dispose(),r.delete(s),s.removeEventListener(`dispose`,y)}f={count:d,texture:_,size:new i(m,h)},r.set(s,f),s.addEventListener(`dispose`,y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,o.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function _r(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var vr={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yr(e,t,n,r,i,a){let c=new o(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,d=null,f=new I;f.setAttribute(`position`,new it([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute(`uv`,new it([0,2,0,0,2,0],2));let p=new v({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new A(f,p),h=new St(-1,1,1,-1,0,1),g=null,_=null,b=!1,x,S=null,C=[],w=!1,T=performance.now();this.setSize=function(e,t){c.setSize(e,t),l!==null&&l.setSize(e,t),u!==null&&u.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=c.width,n=c.height;C.length>0&&l===null&&(l=new o(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),u=new o(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(c.depthTexture!==null)&&(r===!0&&d===null&&(d=new s(t,n),a===!0&&(d.format=k,d.type=he)),c.dispose(),c.depthTexture=r?d:null,c.resolveDepthBuffer=r,c.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(d)}},this.begin=function(e,t){if(b||e.toneMapping===0&&C.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(c.width!==e||c.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(c),x=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e){e.toneMapping=x,b=!0;let t=performance.now(),n=(t-T)/1e3;T=t;let r=c,i=l;for(let t=0;t<C.length;t++){let a=C[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===l?u:l))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},et.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=vr[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(S),e.render(m,h),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),p.dispose()}}var br=new lt,xr=new s(1,1),Sr=new L(1),Cr=new tn,wr=new r,Tr=new rn,Er=[],ei=[],ti=new Float32Array(16),ni=new Float32Array(9),ri=new Float32Array(4);function ii(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Er[i];if(a===void 0&&(a=new Float32Array(i),Er[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ai(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function oi(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function si(e,t){let n=ei[t];n===void 0&&(n=new Int32Array(t),ei[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ci(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function li(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ai(n,t))return;e.uniform2fv(this.addr,t),oi(n,t)}}function ui(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ai(n,t))return;e.uniform3fv(this.addr,t),oi(n,t)}}function di(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ai(n,t))return;e.uniform4fv(this.addr,t),oi(n,t)}}function fi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ai(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),oi(n,t)}else{if(ai(n,r))return;ri.set(r),e.uniformMatrix2fv(this.addr,!1,ri),oi(n,r)}}function pi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ai(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),oi(n,t)}else{if(ai(n,r))return;ni.set(r),e.uniformMatrix3fv(this.addr,!1,ni),oi(n,r)}}function mi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ai(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),oi(n,t)}else{if(ai(n,r))return;ti.set(r),e.uniformMatrix4fv(this.addr,!1,ti),oi(n,r)}}function hi(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function gi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ai(n,t))return;e.uniform2iv(this.addr,t),oi(n,t)}}function _i(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ai(n,t))return;e.uniform3iv(this.addr,t),oi(n,t)}}function vi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ai(n,t))return;e.uniform4iv(this.addr,t),oi(n,t)}}function yi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function bi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ai(n,t))return;e.uniform2uiv(this.addr,t),oi(n,t)}}function xi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ai(n,t))return;e.uniform3uiv(this.addr,t),oi(n,t)}}function Si(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ai(n,t))return;e.uniform4uiv(this.addr,t),oi(n,t)}}function Ci(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function wi(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Ci(xr):br,n.setTexture2D(t||a,i)}function Ti(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wr,i)}function Ei(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Ci(Sr):Tr,n.setTextureCube(t||a,i)}function ea(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cr,i)}function ta(e,t){e.uniform1fv(this.addr,t)}function na(e,t){let n=ii(t,this.size,2);e.uniform2fv(this.addr,n)}function ra(e,t){let n=ii(t,this.size,3);e.uniform3fv(this.addr,n)}function ia(e,t){let n=ii(t,this.size,4);e.uniform4fv(this.addr,n)}function aa(e,t){let n=ii(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function oa(e,t){let n=ii(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sa(e,t){let n=ii(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ca(e,t){e.uniform1iv(this.addr,t)}function la(e,t){e.uniform2iv(this.addr,t)}function ua(e,t){e.uniform3iv(this.addr,t)}function da(e,t){e.uniform4iv(this.addr,t)}function fa(e,t){e.uniform1uiv(this.addr,t)}function pa(e,t){e.uniform2uiv(this.addr,t)}function ma(e,t){e.uniform3uiv(this.addr,t)}function ha(e,t){e.uniform4uiv(this.addr,t)}function ga(e,t,n){let r=this.cache,i=t.length,a=si(n,i),o;ai(r,a)||(e.uniform1iv(this.addr,a),oi(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Ci(xr):br;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _a(e,t,n){let r=this.cache,i=t.length,a=si(n,i);ai(r,a)||(e.uniform1iv(this.addr,a),oi(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wr,a[e])}function va(e,t,n){let r=this.cache,i=t.length,a=si(n,i),o;ai(r,a)||(e.uniform1iv(this.addr,a),oi(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Ci(Sr):Tr;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ya(e,t,n){let r=this.cache,i=t.length,a=si(n,i);ai(r,a)||(e.uniform1iv(this.addr,a),oi(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cr,a[e])}var ba=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ci;case 35664:return li;case 35665:return ui;case 35666:return di;case 35674:return fi;case 35675:return pi;case 35676:return mi;case 5124:case 35670:return hi;case 35667:case 35671:return gi;case 35668:case 35672:return _i;case 35669:case 35673:return vi;case 5125:return yi;case 36294:return bi;case 36295:return xi;case 36296:return Si;case 35678:case 36198:case 36298:case 36306:case 35682:return wi;case 35679:case 36299:case 36307:return Ti;case 35680:case 36300:case 36308:case 36293:return Ei;case 36289:case 36303:case 36311:case 36292:return ea}}(t.type)}},xa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ta;case 35664:return na;case 35665:return ra;case 35666:return ia;case 35674:return aa;case 35675:return oa;case 35676:return sa;case 5124:case 35670:return ca;case 35667:case 35671:return la;case 35668:case 35672:return ua;case 35669:case 35673:return da;case 5125:return fa;case 36294:return pa;case 36295:return ma;case 36296:return ha;case 35678:case 36198:case 36298:case 36306:case 35682:return ga;case 35679:case 36299:case 36307:return _a;case 35680:case 36300:case 36308:case 36293:return va;case 36289:case 36303:case 36311:case 36292:return ya}}(t.type)}},Sa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ca=/(\w+)(\])?(\[|\.)?/g;function wa(e,t){e.seq.push(t),e.map[t.id]=t}function Ta(e,t,n){let r=e.name,i=r.length;for(Ca.lastIndex=0;;){let a=Ca.exec(r),o=Ca.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){wa(n,l===void 0?new ba(s,e,t):new xa(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Sa(s),wa(n,e)),n=e}}}var Ea=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ta(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function eo(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var to=37297,no=0,ro=new h;function io(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ao={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},oo=new R;function so(e){return e!==``}function co(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lo(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uo=/^[ \t]*#include +<([\w\d./]+)>/gm;function fo(e){return e.replace(uo,po)}function po(e,t){let n=z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fo(n)}var mo=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ho(e){return e.replace(mo,go)}function go(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _o(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var vo={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},yo={302:`ENVMAP_MODE_REFRACTION`},bo={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xo(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vo[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:yo[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:bo[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(so).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(so).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(so).join(`
`)).length>0&&(g+=`
`)):(h=[_o(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(so).join(`
`),g=[_o(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ao[t];return n===void 0?(sn(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,z.colorspace_pars_fragment,function(e,t){let n=function(e){et._getMatrix(ro,et.workingColorSpace,e);let t=`mat3( ${ro.elements.map(e=>e.toFixed(4))} )`;switch(et.getTransfer(e)){case _:return[t,`LinearTransferOETF`];case xt:return[t,`sRGBTransferOETF`];default:return sn(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(et.getLuminanceCoefficients(oo),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${oo.x.toFixed(4)}, ${oo.y.toFixed(4)}, ${oo.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(so).join(`
`)),o=fo(o),o=co(o,n),o=lo(o,n),s=fo(s),s=co(s,n),s=lo(s,n),o=ho(o),s=ho(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let y=v+h+o,b=v+g+s,x=eo(i,i.VERTEX_SHADER,y),C=eo(i,i.FRAGMENT_SHADER,b);i.attachShader(m,x),i.attachShader(m,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,x,C);else{let e=io(i,x,`vertex`),n=io(i,C,`fragment`);S(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):sn(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(x),i.deleteShader(C),T=new Ea(i,m),E=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let ee=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=i.getProgramParameter(m,to)),ee},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=no++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=C,this}var So=0,Co=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wo(e),t.set(e,n)),n}},wo=class{constructor(e){this.id=So++,this.code=e,this.usedTimes=0}};function To(e,t,n,r,i,a){let o=new se,s=new Co,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&sn(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,ee,D,te,O;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=bn[S];ee=e.vertexShader,D=e.fragmentShader}else{ee=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),te=e.id,O=t.id}let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),ie=m.isInstancedMesh===!0,k=m.isBatchedMesh===!0,ae=!!i.map,oe=!!i.matcap,se=!!x,ce=se&&x.isPMREMTexture===!0,le=!!i.aoMap,A=!!i.lightMap,j=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,M=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,pt=!!i.alphaHash,mt=!!i.extensions,ht=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ht=e.toneMapping);let gt=ce?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,_t={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:D,defines:i.defines,customVertexShaderID:te,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:k,batchingColor:k&&m._colorsTexture!==null,instancing:ie,instancingColor:ie&&m.instanceColor!==null,instancingMorph:ie&&m.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ae,matcap:oe,envMap:se,envMapMode:se&&x.mapping,envMapPMREM:ce,envMapMaxLod:ce?gt.length-1:null,envMapSize:ce?gt[0].width:null,aoMap:le,lightMap:A,bumpMap:j,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:M,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:pt,combine:i.combine,mapUv:ae&&p(i.map.channel),aoMapUv:le&&p(i.aoMap.channel),lightMapUv:A&&p(i.lightMap.channel),bumpMapUv:j&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:M&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ae||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:ae&&i.map.isVideoTexture===!0&&et.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&et.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:mt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(mt&&i.extensions.multiDraw===!0||k)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=bn[t];n=ft.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xo(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Eo(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function es(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ts(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ns(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||es),r.length>1&&r.sort(t||ts),i.length>1&&i.sort(t||ts)}}}function rs(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ns,e.set(t,[i])):n>=r.length?(i=new ns,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function is(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new M};break;case`SpotLight`:n={position:new R,direction:new R,color:new M,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new M,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new M,groundColor:new M};break;case`RectAreaLight`:n={color:new M,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}var as=0;function os(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ss(e){let t=new is,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new R,o=new ue,s=new ue;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(os);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=as++)},setupView:function(e,t){let n=0,i=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[i];e.direction.setFromMatrixPosition(p.matrixWorld),a.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(f),i++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),a.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),s.identity(),o.copy(p.matrixWorld),o.premultiply(f),s.extractRotation(o),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function cs(e){let t=new ss(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ls(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new cs(e),t.set(n,[a])):r>=i.length?(a=new cs(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var us=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ds=`uniform sampler2D shadow_pass;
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
}`,fs=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],ps=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],ms=new ue,hs=new R,gs=new R;function _s(e,t,n){let r=new C,a=new i,c=new i,l=new ae,u=new fe,d=new te,p={},m=n.maxTextureSize,h={0:1,1:0,2:2},g=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i},radius:{value:4}},vertexShader:us,fragmentShader:ds}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let v=new I;v.setAttribute(`position`,new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new A(v,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,i){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||t.length===0)return;this.type===2&&(sn(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.state;h.setBlending(0),h.buffers.depth.getReversed()===!0?h.buffers.color.setClear(0,0,0,0):h.buffers.color.setClear(1,1,1,1),h.buffers.depth.setTest(!0),h.setScissorTest(!1);let g=w!==this.type;g&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){sn(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let _=p.getFrameExtents();a.multiply(_),c.copy(p.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(c.x=Math.floor(m/_.x),a.x=c.x*_.x,p.mapSize.x=c.x),a.y>m&&(c.y=Math.floor(m/_.y),a.y=c.y*_.y,p.mapSize.y=c.y));let v=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=v,p.map===null||g===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){sn(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new o(a.x,a.y,{format:le,type:y,minFilter:f,magFilter:f,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new s(a.x,a.y,x),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=en,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=we,p.map.depthTexture.magFilter=we}else d.isPointLight?(p.map=new un(a.x),p.map.depthTexture=new L(a.x,an)):(p.map=new o(a.x,a.y),p.map.depthTexture=new s(a.x,a.y,an)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=en,this.type===1?(p.map.depthTexture.compareFunction=v?518:515,p.map.depthTexture.minFilter=f,p.map.depthTexture.magFilter=f):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=we,p.map.depthTexture.magFilter=we);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let b=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,i);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:i.layers;for(let t=0;t<b;t++){let a=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),hs.setFromMatrixPosition(d.matrixWorld),e.position.copy(hs),gs.copy(e.position),gs.add(fs[t]),e.up.copy(ps[t]),e.lookAt(gs),e.updateMatrixWorld(),n.makeTranslation(-hs.x,-hs.y,-hs.z),ms.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ms,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);l.set(c.x*n.x,c.y*n.y,c.x*n.z,c.y*n.w),h.viewport(l)}r=p.getFrustum(t),ee(n,i,a,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&T(p,i),p.needsUpdate=!1}w=this.type,S.needsUpdate=!1,e.setRenderTarget(u,d,p)};function T(n,r){let i=t.update(b);g.defines.VSM_SAMPLES!==n.blurSamples&&(g.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new o(a.x,a.y,{format:le,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),g.uniforms.shadow_pass.value=n.map.depthTexture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,g,b,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,_,b,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?d:u,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=p[e];r===void 0&&(r={},p[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?h[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function ee(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)ee(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in p){let n=p[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function vs(e,t){let n=new function(){let t=!1,n=new ae,r=null,i=new ae(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?de(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?de(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new M(0,0,0),C=0,w=!1,T=null,E=null,ee=null,D=null,te=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,re=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),ne=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(ie)[1]),ne=re>=1);let k=null,oe={},se=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),le=new ae().fromArray(se),A=new ae().fromArray(ce);function j(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=j(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=j(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=j(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=j(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),de(e.DEPTH_TEST),r.setFunc(3),_e(!1),ve(1),de(e.CULL_FACE),ge(0);function de(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function fe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(fe(e.BLEND),p=!1);else if(p===!1&&(de(e.BLEND),p=!0),t!==5){if(t!==m||u!==w){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:S(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:S(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:S(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:S(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),C=0,m=t,w=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(me[n],me[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),C=l),m=t,w=!1}function _e(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function ve(t){t===0?fe(e.CULL_FACE):(de(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function ye(t,n,i){t?(de(e.POLYGON_OFFSET_FILL),(D!==n||te!==i)&&(D=n,te=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):fe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:de,disable:fe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ge,setMaterial:function(t,a){t.side===2?fe(e.CULL_FACE):de(e.CULL_FACE);let o=t.side===1;a&&(o=!o),_e(o),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:_e,setCullFace:ve,setLineWidth:function(t){t!==ee&&(ne&&e.lineWidth(t),ee=t)},setPolygonOffset:ye,setScissorTest:function(t){t?de(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),k!==t&&(e.activeTexture(t),k=t)},bindTexture:function(t,n,r){r===void 0&&(r=k===null?e.TEXTURE0+O-1:k);let i=oe[r];i===void 0&&(i={type:void 0,texture:void 0},oe[r]=i),(i.type!==t||i.texture!==n)&&(k!==r&&(e.activeTexture(r),k=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=oe[k];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){S(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){S(`WebGLState:`,e)}},scissor:function(t){le.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),le.copy(t))},viewport:function(t){A.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),A.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},k=null,oe={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new M(0,0,0),C=0,w=!1,T=null,E=null,ee=null,D=null,te=null,le.set(0,0,e.canvas.width,e.canvas.height),A.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ys(e,t,n,r,o,s,c){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new i,p=new WeakMap,m=new Set,h,g=new WeakMap,v=new Set,y=new FinalizationRegistry(e=>v.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return b?new OffscreenCanvas(e,t):at(`canvas`)}function C(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=x(n,a));let o=t?x(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),sn(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&sn(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];sn(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||sn(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_:et.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,sn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);r.get(e).__ref=t,v.add(t),y.register(e,t,t)}function re(e){let t=r.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function ie(e){se(e.target)}function ae(e){le(e.target)}function se(e){e.removeEventListener(`dispose`,ie),re(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=g.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&A(e),Object.keys(i).length===0&&g.delete(n)}r.remove(e)}(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function le(t){t.removeEventListener(`dispose`,ae),re(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&se(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),c.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function A(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=g.get(i);delete a[n.__cacheKey],c.memory.textures--}let ue=0;function de(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=c.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)sn(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)sn(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let c=_e(t,i),l=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+a);let t=et.getPrimaries(et.workingColorSpace),r=i.colorSpace===``?null:et.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,o.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=nt(i,m[e]);let h=m[0],g=s.convert(i.format,i.colorSpace),_=s.convert(i.type),v=ee(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=O(i,h),E;if(ge(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=te(i.format===k,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){E=m[t].mipmaps;for(let r=0;r<E.length;r++){let a=E[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?sn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(E=i.mipmaps,y&&b){E.length>0&&S++;let t=rt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<E.length;r++){let i=E[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<E.length;r++){let i=E[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),u.__version=l.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let pe={[j]:e.REPEAT,[dt]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},me={[we]:e.NEAREST,[ht]:e.NEAREST_MIPMAP_NEAREST,[Tt]:e.NEAREST_MIPMAP_LINEAR,[f]:e.LINEAR,[ce]:e.LINEAR_MIPMAP_NEAREST,[oe]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,i){let a=i.magFilter,s=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((a!==1003||s!==1003&&s!==1004)&&ye(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),a=we,s=s!==1003&&s!==1006&&i.mipmaps.length>0?ht:we),e.texParameteri(n,e.TEXTURE_WRAP_S,pe[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,pe[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,pe[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[a]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[s]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,o.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),ne(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&A(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,i,a){let c=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(c=e.TEXTURE_3D);let l=_e(t,i),u=i.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+a);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=et.getPrimaries(et.workingColorSpace),r=i.colorSpace===``?null:et.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,o.maxTextureSize);r=nt(i,r);let f=s.convert(i.format,i.colorSpace),p=s.convert(i.type),h=ee(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ge(c,i);let g,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||l===!0,b=u.dataReady,x=O(i,r);if(i.isDepthTexture)h=te(i.format===k,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,f,p,g.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(g=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=D(g.width,g.height,i.format,i.type);for(let a of i.layerUpdates){let i=g.data.subarray(a*r/g.data.BYTES_PER_ELEMENT,(a+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,g.width,g.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else sn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,f,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,f,p,g.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,p,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,f,p,g.data):f===null?sn(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,f,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=D(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),m.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=rt(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,g):n.texImage2D(e.TEXTURE_2D,t,h,f,p,g);i.generateMipmaps=!1}else if(v){if(y){let t=rt(r);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,h,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(c),d.__version=u.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function xe(t,i,a,o,c,u){let d=s.convert(a.format,a.colorSpace),f=s.convert(a.type),p=ee(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),tt(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,c,h.__webglTexture,0,M(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;tt(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,M(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,M(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),u=ee(a.internalFormat,o,c,a.normalized,a.colorSpace);tt(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,M(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,M(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?fe(i.depthTexture,0):de(i.depthTexture,0);let u=s.__webglTexture,d=M(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)tt(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)tt(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(i.__webglFramebuffer[0],t,0):Ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function M(e){return Math.min(o.maxSamples,e.samples)}function tt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(et.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&sn(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):S(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=function(){let e=ue;return e>=o.maxTextures&&sn(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+o.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=de,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=fe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&xe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Te(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ae),ne(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,c.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),c.memory.textures++)}if(t.samples>0&&tt(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=s.convert(r.format,r.colorSpace),o=s.convert(r.type),c=ee(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=M(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ge(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)xe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else xe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ge(c,o),xe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),w(o)&&T(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ge(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)xe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else xe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=E(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(tt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=tt,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?le(t):se(t))}v.clear(),m.clear()}}function bs(e,t){return{convert:function(n,r=``){let i,a=et.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var xs=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ss=`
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

}`,Cs=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new g(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _e({vertexShader:xs,fragmentShader:Ss,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new A(new gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ws=class extends ot{constructor(e,t){super();let n=this,r=null,a=1,c=null,l=`local-floor`,u=1,d=null,f=null,p=null,m=null,h=null,_=null,v=typeof XRWebGLBinding<`u`,y=new Cs,b={},x=t.getContextAttributes(),S=null,C=null,w=[],T=[],ee=new i,D=null,te=null,O=new rt;O.viewport=new ae;let ne=new rt;ne.viewport=new ae;let re=[O,ne],ie=new Ct,oe=null,se=null;function ce(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||c),n.dispatchEvent({type:e.type,data:e.inputSource}))}function le(){r.removeEventListener(`select`,ce),r.removeEventListener(`selectstart`,ce),r.removeEventListener(`selectend`,ce),r.removeEventListener(`squeeze`,ce),r.removeEventListener(`squeezestart`,ce),r.removeEventListener(`squeezeend`,ce),r.removeEventListener(`end`,le),r.removeEventListener(`inputsourceschange`,A);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}oe=null,se=null,y.reset();for(let e in b)delete b[e];if(e.setRenderTarget(S),h=null,m=null,p=null,r=null,C=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(ee.width,ee.height,!1),te!==null){let e=te.camera;e.fov=te.fov,e.zoom=te.zoom,e.updateProjectionMatrix(),te=null}n.dispatchEvent({type:`sessionend`})}function A(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function j(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new E,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new E,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new E,w[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&sn(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){l=e,n.isPresenting===!0&&sn(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||c},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(i){if((r=i)!==null){if(S=e.getRenderTarget(),r.addEventListener(`select`,ce),r.addEventListener(`selectstart`,ce),r.addEventListener(`selectend`,ce),r.addEventListener(`squeeze`,ce),r.addEventListener(`squeezestart`,ce),r.addEventListener(`squeezeend`,ce),r.addEventListener(`end`,le),r.addEventListener(`inputsourceschange`,A),x.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(ee),v&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,i=null,c=null;x.depth&&(c=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=x.stencil?k:en,i=x.stencil?he:an);let l={colorFormat:t.RGBA8,depthFormat:c,scaleFactor:a};p=this.getBinding(),m=p.createProjectionLayer(l),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new o(m.textureWidth,m.textureHeight,{format:yt,type:tt,depthTexture:new s(m.textureWidth,m.textureHeight,i,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new o(h.framebufferWidth,h.framebufferHeight,{format:yt,type:tt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(u),d=null,c=await r.requestReferenceSpace(l),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),ie.near=ne.near=O.near=t,ie.far=ne.far=O.far=n,(oe!==ie.near||se!==ie.far)&&(r.updateRenderState({depthNear:ie.near,depthFar:ie.far}),oe=ie.near,se=ie.far),ie.layers.mask=e.layers.mask|6,O.layers.mask=ie.layers.mask&-5,ne.layers.mask=ie.layers.mask&-3;let i=e.parent,a=ie.cameras;j(ie,i);for(let e=0;e<a.length;e++)j(a[e],i);ie.projectionMatrix.copy(O.projectionMatrix),ie.projectionMatrixInverse.copy(O.projectionMatrixInverse),te===null&&e.isPerspectiveCamera&&(te={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ut*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,ie,i)},this.getCamera=function(){return ie},this.getFoveation=function(){if(m!==null||h!==null)return u},this.setFoveation=function(e){u=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ie)},this.getCameraTexture=function(e){return b[e]};let ue=null,de=new cn;de.setAnimationLoop(function(t,i){if(f=i.getViewerPose(d||c),_=i,f!==null){let t=f.views;h!==null&&(e.setRenderTargetFramebuffer(C,h.framebuffer),e.setRenderTarget(C));let i=!1;t.length!==ie.cameras.length&&(ie.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(h!==null)a=h.getViewport(r);else{let t=p.getViewSubImage(m,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let o=re[n];o===void 0&&(o=new rt,o.layers.enable(n),o.viewport=new ae,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(ie.matrix.copy(o.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),i===!0&&ie.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&v){p=n.getBinding();let e=p.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&y.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&v){e.state.unbindTexture(),p=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=b[n];e||(e=new g,b[n]=e);let t=p.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,d||c)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),_=null}),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},Ts=new ue,Es=new h;Es.set(-1,0,0,0,1,0,0,0,1);function ec(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ts.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Es),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,l(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function tc(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?sn(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):sn(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var nc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rc=null,ic=class{constructor(e={}){let{canvas:t=b(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:_=tt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=a;let x=_,w=new Set([pt,d,de]),T=new Set([tt,an,ie,he,be,nn]),E=new Uint32Array(4),D=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,se=[],ce=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,fe=!1,pe=null,me=null,ge=null,_e=null;this._outputColorSpace=mt;let ve=0,ye=0,xe=null,Se=-1,Ce=null,we=new ae,Te=new ae,Ee=null,nt=new M(0),rt=0,it=t.width,at=t.height,ot=1,st=null,ct=null,lt=new ae(0,0,it,at),ut=new ae(0,0,it,at),ft=!1,ht=new C,gt=new ee,_t=!1,vt=!1,yt=new ue,N=new R,bt=new ae,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Ct(){return xe===null?ot:1}let P=n;function wt(e,n){return t.getContext(e,n)}let F,Tt,I,Et,L,en,tn,rn,on,z,un,dn,fn,pn,mn,hn,gn,_n,vn,yn,B,bn,xn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,nr,!1),t.addEventListener(`webglcontextrestored`,rr,!1),t.addEventListener(`webglcontextcreationerror`,ir,!1),P===null){let t=`webgl2`;if((P=wt(t,e))===null)throw wt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,nr,!1),t.removeEventListener(`webglcontextrestored`,rr,!1),t.removeEventListener(`webglcontextcreationerror`,ir,!1),S(`WebGLRenderer: `+e.message),e}function Sn(){F=new fr(P),F.init(),B=new bs(P,F),Tt=new er(P,F,e,B),I=new vs(P,F),Tt.reversedDepthBuffer&&g&&I.buffers.depth.setReversed(!0),me=P.createFramebuffer(),ge=P.createFramebuffer(),_e=P.createFramebuffer(),Et=new hr(P),L=new Eo,en=new ys(P,F,I,L,Tt,B,Et),tn=new dr(j),rn=new ln(P),bn=new Tn(P,rn),on=new pr(P,rn,Et,bn),z=new _r(P,on,rn,bn,Et),_n=new gr(P,Tt,en),mn=new tr(L),un=new To(j,tn,F,Tt,bn,mn),dn=new ec(j,L),fn=new rs,pn=new ls(F),gn=new wn(j,tn,I,z,v,l),hn=new _s(j,z,Tt),xn=new tc(P,Et,Tt,I),vn=new En(P,F,Et),yn=new mr(P,F,Et),Et.programs=un.programs,j.capabilities=Tt,j.extensions=F,j.properties=L,j.renderLists=fn,j.shadowMap=hn,j.state=I,j.info=Et}x!==1009&&(A=new yr(x,t.width,t.height,s,r,i));let Cn=new ws(j,P);function nr(e){e.preventDefault(),m(`WebGLRenderer: Context Lost.`),fe=!0}function rr(){m(`WebGLRenderer: Context Restored.`),fe=!1;let e=Et.autoReset,t=hn.enabled,n=hn.autoUpdate,r=hn.needsUpdate,i=hn.type;Sn(),Et.autoReset=e,hn.enabled=t,hn.autoUpdate=n,hn.needsUpdate=r,hn.type=i}function ir(e){S(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ar(e){let t=e.target;t.removeEventListener(`dispose`,ar),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){un.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&un.releaseShaderCache(e)})(e),L.remove(e)}(t)}function or(e,t,n,r){pe!==null&&e.isNodeMaterial&&pe.setObject(r,e),_t===!0&&mn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tr(e,t,r),e.side=0,e.needsUpdate=!0,Tr(e,t,r),e.side=2):Tr(e,t,r)}this.xr=Cn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=F.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=F.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(e){e!==void 0&&e!==ot&&(ot=e,this.setSize(it,at,!1))},this.getSize=function(e){return e.set(it,at)},this.setSize=function(e,n,r=!0){Cn.isPresenting?sn(`WebGLRenderer: Can't change size while VR device is presenting.`):(it=e,at=n,t.width=Math.floor(e*ot),t.height=Math.floor(n*ot),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(it*ot,at*ot).floor()},this.setDrawingBufferSize=function(e,n,r){it=e,at=n,ot=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(x===1009)S(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){sn(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}A.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(we)},this.getViewport=function(e){return e.copy(lt)},this.setViewport=function(e,t,n,r){e.isVector4?lt.set(e.x,e.y,e.z,e.w):lt.set(e,t,n,r),I.viewport(we.copy(lt).multiplyScalar(Ct()).round())},this.getScissor=function(e){return e.copy(ut)},this.setScissor=function(e,t,n,r){e.isVector4?ut.set(e.x,e.y,e.z,e.w):ut.set(e,t,n,r),I.scissor(Te.copy(ut).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(e){I.setScissorTest(ft=e)},this.setOpaqueSort=function(e){st=e},this.setTransparentSort=function(e){ct=e},this.getClearColor=function(e){return e.copy(gn.getClearColor())},this.setClearColor=function(){gn.setClearColor(...arguments)},this.getClearAlpha=function(){return gn.getClearAlpha()},this.setClearAlpha=function(){gn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(xe!==null){let t=xe.texture.format;e=w.has(t)}if(e){let e=xe.texture.type,t=T.has(e),n=gn.getClearColor(),r=gn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),pe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nr,!1),t.removeEventListener(`webglcontextrestored`,rr,!1),t.removeEventListener(`webglcontextcreationerror`,ir,!1),A!==null&&A.dispose(),gn.dispose(),fn.dispose(),pn.dispose(),en.dispose(),L.dispose(),tn.dispose(),z.dispose(),on.dispose(),bn.dispose(),xn.dispose(),un.dispose(),Cn.dispose(),Cn.removeEventListener(`sessionstart`,cr),Cn.removeEventListener(`sessionend`,lr),ur.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=xt),en.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=xe===null?j.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:et.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(g=j.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,b=L.get(r),x=k.state.lights;if(_t===!0&&(vt===!0||e!==Ce)){let t=e===Ce&&r.id===Se;mn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===l?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==mn.numPlanes||b.numIntersection!==mn.numIntersection)?S=!0:b.vertexAlphas===u&&b.vertexTangents===d&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===v&&b.numLightProbeGrids===wr(k.state.lightProbeGridArray)?(b.outputColorSpace!==s||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):Tr(r,t,i),pe&&r.isNodeMaterial&&pe.onUpdateProgram(r,w,b));let T=!1,E=!1,ee=!1,D=w.getUniforms(),O=b.uniforms;if(I.useProgram(w.program)&&(ee=E=T=!0),r.id!==Se&&(Se=r.id,E=!0),T||Ce!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(P,`projectionMatrix`,e.projectionMatrix),D.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(P,N.setFromMatrixPosition(e.matrixWorld)),Tt.logarithmicDepthBuffer&&D.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),Ce!==e&&(Ce=e,ee=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&D.setValue(P,`sunShadowMap`,x.state.sunShadowMap,en),x.state.directionalShadowMap.length>0&&D.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,en),x.state.spotShadowMap.length>0&&D.setValue(P,`spotShadowMap`,x.state.spotShadowMap,en),x.state.pointShadowMap.length>0&&D.setValue(P,`pointShadowMap`,x.state.pointShadowMap,en)),i.isSkinnedMesh){D.setOptional(P,i,`bindMatrix`),D.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(P,`boneTexture`,e.boneTexture,en))}i.isBatchedMesh&&(D.setOptional(P,i,`batchingTexture`),D.setValue(P,`batchingTexture`,i._matricesTexture,en),D.setOptional(P,i,`batchingIdTexture`),D.setValue(P,`batchingIdTexture`,i._indirectTexture,en),D.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(P,`batchingColorTexture`,i._colorsTexture,en));let ne=n.morphAttributes;if((ne.position!==void 0||ne.normal!==void 0||ne.color!==void 0)&&_n.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,D.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=(rc===null&&(rc=new re(nc,16,16,le,y),rc.name=`DFG_LUT`,rc.minFilter=f,rc.magFilter=f,rc.wrapS=dt,rc.wrapT=dt,rc.generateMipmaps=!1,rc.needsUpdate=!0),rc)),E){if(D.setValue(P,`toneMappingExposure`,j.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(O,ee),a&&r.fog===!0&&dn.refreshFogUniforms(O,a),dn.refreshMaterialUniforms(O,r,ot,at,k.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=te,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}Ea.upload(P,Er(b),O,en)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ea.upload(P,Er(b),O,en),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(P,`center`,i.center),D.setValue(P,`modelViewMatrix`,i.modelViewMatrix),D.setValue(P,`normalMatrix`,i.normalMatrix),D.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];xn.update(n,w),xn.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=on.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,p=u.start*l,m=(u.start+u.count)*l;a!==null&&(p=Math.max(p,a.start*l),m=Math.min(m,(a.start+a.count)*l)),c===null?d!=null&&(p=Math.max(p,0),m=Math.min(m,d.count)):(p=Math.max(p,0),m=Math.min(m,c.count));let h=m-p;if(h<0||h===1/0)return;bn.setup(i,r,s,n,c);let g,_=vn;if(c!==null&&(g=rn.get(c),(_=yn).setIndex(g)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ct()),_.setMode(P.LINES)):_.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ct()),i.isLineSegments?_.setMode(P.LINES):i.isLineLoop?_.setMode(P.LINE_LOOP):_.setMode(P.LINE_STRIP)}else i.isPoints?_.setMode(P.POINTS):i.isSprite&&_.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(F.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rn.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),pe!==null&&pe.renderStart(e,t,n),k=pn.get(n),k.init(t),ce.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),pe!==null&&pe.updateLights(k.state.lightsArray),vt=this.localClippingEnabled,(_t=mn.init(this.clippingPlanes,vt))===!0&&mn.setGlobalState(this.clippingPlanes,t),pe!==null&&hn.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];or(o,n,t,e),r.add(o)}else or(i,n,t,e),r.add(i)}}),k=ce.pop(),pe!==null&&pe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}F.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let sr=null;function cr(){ur.stop()}function lr(){ur.start()}let ur=new cn;function vr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?gt:ht;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&bt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(yt);let i=z.update(e),a=e.material;a.visible&&O.push(e,i,a,n,bt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?gt:ht;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=z.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),bt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),bt.copy(e.boundingSphere.center)),bt.applyMatrix4(e.matrixWorld).applyMatrix4(yt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,bt.z,s,t)}}else a.visible&&O.push(e,i,a,n,bt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vr(i[e],t,n,r)}function br(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),_t===!0&&mn.setGlobalState(j.clippingPlanes,n),r&&I.viewport(we.copy(r)),i.length>0&&Sr(i,t,n),a.length>0&&Sr(a,t,n),o.length>0&&Sr(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function xr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=F.has(`EXT_color_buffer_half_float`)||F.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new o(1,1,{generateMipmaps:!0,type:e?y:tt,minFilter:oe,samples:Math.max(4,Tt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],s=r.viewport||we;a.setSize(s.z*j.transmissionResolutionScale,s.w*j.transmissionResolutionScale);let c=j.getRenderTarget(),l=j.getActiveCubeFace(),u=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(nt),(rt=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),St&&gn.render(n);let d=j.toneMapping;j.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),_t===!0&&mn.setGlobalState(j.clippingPlanes,r),Sr(e,n,r),en.updateMultisampleRenderTarget(a),en.updateRenderTargetMipmap(a),F.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(en.updateMultisampleRenderTarget(a),en.updateRenderTargetMipmap(a))}j.setRenderTarget(c,l,u),j.setClearColor(nt,rt),f!==void 0&&(r.viewport=f),j.toneMapping=d}function Sr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cr(o,t,n,s,l,c)}}function Cr(e,t,n,r,i,a){pe!==null&&i.isNodeMaterial&&pe.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function wr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tr(e,t,n){t.isScene!==!0&&(t=xt);let r=L.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=un.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=un.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ar),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ei(e,s),d}else s.uniforms=un.getUniforms(e),pe!==null&&e.isNodeMaterial&&pe.build(e,n,s),e.onBeforeCompile(s,j),d=un.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=mn.uniform),ei(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wr(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ea.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ei(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ti(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Tt.textureFormatReadable(e.format),t.__typeReadable=Tt.textureTypeReadable(e.type)),t}ur.setAnimationLoop(function(e){sr&&sr(e)}),typeof self<`u`&&ur.setContext(self),this.setAnimationLoop=function(e){sr=e,Cn.setAnimationLoop(e),e===null?ur.stop():ur.start()},Cn.addEventListener(`sessionstart`,cr),Cn.addEventListener(`sessionend`,lr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){S(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(fe===!0)return;pe!==null&&pe.renderStart(e,t);let n=Cn.enabled===!0&&Cn.isPresenting===!0,r=A!==null&&(xe===null||n)&&A.begin(j,xe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Cn.enabled===!0&&Cn.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Cn.cameraAutoUpdate===!0&&Cn.updateCamera(t),t=Cn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,xe),k=pn.get(e,ce.length),k.init(t),k.state.textureUnits=en.getTextureUnits(),ce.push(k),yt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?gt.setFromArrayCamera(t):ht.setFromProjectionMatrix(yt,c,t.reversedDepth),vt=this.localClippingEnabled,_t=mn.init(this.clippingPlanes,vt),O=fn.get(e,se.length),O.init(),se.push(O),this.info.render.frame++,Cn.enabled===!0&&Cn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&vr(e,t,-1/0,j.sortObjects)}vr(e,t,0,j.sortObjects),O.finish(),pe!==null&&pe.updateLights(k.state.lightsArray),j.sortObjects===!0&&O.sort(st,ct),(St=Cn.enabled===!1||Cn.isPresenting===!1||Cn.hasDepthSensing()===!1)&&gn.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),_t===!0&&mn.beginShadows();let i=k.state.shadowsArray;if(hn.render(i,e,t),_t===!0&&mn.endShadows(),(r&&A.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xr(n,r,e,i[t]);St&&gn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];br(O,e,n,n.viewport)}}else r.length>0&&xr(n,r,e,t),St&&gn.render(e),br(O,e,t)}xe!==null&&ye===0&&(en.updateMultisampleRenderTarget(xe),en.updateRenderTargetMipmap(xe)),r&&A.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),bn.resetDefaultState(),Se=-1,Ce=null,ce.pop(),ce.length>0?(k=ce[ce.length-1],en.setTextureUnits(k.state.textureUnits),_t===!0&&mn.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,se.pop(),O=se.length>0?se[se.length-1]:null,pe!==null&&pe.renderEnd()},this.getActiveCubeFace=function(){return ve},this.getActiveMipmapLevel=function(){return ye},this.getRenderTarget=function(){return xe},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){xe=e,ve=t,ye=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),we.copy(e.viewport),Te.copy(e.scissor),Ee=e.scissorTest,I.viewport(we),I.scissor(Te),I.setScissorTest(Ee),Se=-1;return}if(o.__webglFramebuffer===void 0)en.setupRenderTarget(e);else if(o.__hasExternalTextures)en.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);en.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&en.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,we.copy(e.viewport),Te.copy(e.scissor),Ee=e.scissorTest}else we.copy(lt).multiplyScalar(ot).round(),Te.copy(ut).multiplyScalar(ot).round(),Ee=ft;if(n!==0&&(r=me),I.bindFramebuffer(P.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(we),I.scissor(Te),I.setScissorTest(Ee),i){let r=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}Se=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){S(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(P.READ_FRAMEBUFFER);I.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ti(o);if(u.__formatReadable===!1){S(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){S(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,B.convert(c),B.convert(l),a)}finally{I.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(P.READ_FRAMEBUFFER);I.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=ti(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,B.convert(u),B.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ne(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;en.setTexture2D(e,0),I.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=B.convert(t.format),_=B.convert(t.type),v;t.isData3DTexture?(en.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(en.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(en.setTexture2D(t,0),v=P.TEXTURE_2D),I.activeTexture(P.TEXTURE0),I.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(P.UNPACK_ROW_LENGTH),b=I.getParameter(P.UNPACK_IMAGE_HEIGHT),x=I.getParameter(P.UNPACK_SKIP_PIXELS),S=I.getParameter(P.UNPACK_SKIP_ROWS),C=I.getParameter(P.UNPACK_SKIP_IMAGES);I.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(P.UNPACK_SKIP_PIXELS,l),I.pixelStorei(P.UNPACK_SKIP_ROWS,u),I.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(P.READ_FRAMEBUFFER,ge),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,_e);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);I.bindFramebuffer(P.READ_FRAMEBUFFER,null),I.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(P.UNPACK_ROW_LENGTH,y),I.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(P.UNPACK_SKIP_PIXELS,x),I.pixelStorei(P.UNPACK_SKIP_ROWS,S),I.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&en.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?en.setTextureCube(e,0):e.isData3DTexture?en.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?en.setTexture2DArray(e,0):en.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ve=0,ye=0,xe=null,I.reset(),bn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return c}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}},ac=485;function oc(e,t,n,r){let i=e*n,a=t*n,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=c*c*(3-2*c),d=l*l*(3-2*l),f=(e,t)=>function(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,982451653)>>>0;return(((r=Math.imul(r^r>>>13,0x4bf19f61)>>>0)^r>>>16)&65535)/65535}((e%n+n)%n,(t%n+n)%n,r);return(f(o,s)*(1-u)+f(o+1,s)*u)*(1-d)+(f(o,s+1)*(1-u)+f(o+1,s+1)*u)*d}var sc=new Uint8Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=(oc(t/256,e/256,14,1)-.5)*.5/8,r=t/256+n,i=e/256+n,a=Math.min(1,Math.max(0,(oc(r,i,8,2)*.66+oc(r,i,20,3)*.25+oc(r,i,50,4)*.09-.42)/.26));sc[e*256+t]=Math.round(a*a*(3-2*a)*255)}var cc=new re(sc,256,256,t);cc.wrapS=cc.wrapT=j,cc.magFilter=f,cc.minFilter=oe,cc.generateMipmaps=!0,cc.needsUpdate=!0;var lc=function(){let e=new i,t=1e9;for(let n=0;n<256;n+=6)for(let r=0;r<256;r+=6){let a=0;for(let e=-8;e<=8;e+=2)for(let t=-14;t<=8;t+=2)a+=sc[(n+e+256)%256*256+(r+t+256)%256];a<t&&(t=a,e=new i(r/256,n/256))}return e}(),uc={uCloudMap:{value:cc},uCloudGo:{value:lc.clone()},uScreen:{value:new i(1,1)}},dc=`
uniform sampler2D uCloudMap;
uniform vec2 uCloudGo;
uniform vec2 uScreen;
/** 強い光は色を保ったままなだらかに抑え、四隅を少し暗くする。 */
vec3 lens(vec3 c) {
    float peak = max(c.r, max(c.g, c.b));
    if (peak > 0.65) c *= (0.65 + 0.50 * (1.0 - exp((0.65 - peak) / 0.90))) / peak;
    vec2 mid = gl_FragCoord.xy * uScreen - 0.5;
    return c * (1.0 - dot(mid, mid) * 0.45);
}
/** カメラのすぐ前に来た幹や岩は、細かい点に散らして透かす。画面いっぱいの幹で主人公が見えなくなるのを防ぐ。 */
void thinNear(vec3 world) {
    float d = distance(cameraPosition, world);
    if (d < 1.15 && d < 0.35 + 0.80 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))) discard;
}
/** 主人公の仕上げ。セル画の平らな色を保ち、雲の影だけを受ける。最後の明るさ変換が暗い色を削るので、その分を先に足し、指定した色のまま画面に出す。 */
vec3 portrayed(vec3 c, vec3 world) {
    float cloud = texture2D(uCloudMap, (world.xz - uSun.xz / uSun.y * world.y) / ${ac.toFixed(1)} + uCloudGo).r;
    vec2 mid = gl_FragCoord.xy * uScreen - 0.5;
    c *= mix(vec3(1.0), vec3(0.62, 0.72, 0.86), cloud * 0.8) * (1.0 - dot(mid, mid) * 0.45);
    float low = max(0.0, min(c.r, min(c.g, c.b)));
    return (c + (low < 0.04 ? 0.4 * sqrt(low) : low + 0.04) - low) / 1.05;
}
vec3 graded(vec3 c, vec3 world) {
    vec3 ray = world - cameraPosition; float far = length(ray), toward = max(0.0, dot(ray / max(far, 0.001), uSun)), light = dot(c, vec3(0.30, 0.59, 0.11));
    vec3 rich = c * clamp(pow(max(light, 0.002) / 0.34, 0.26), 0.55, 1.18);
    float top = max(rich.r, max(rich.g, rich.b)) + 0.0001, green = smoothstep(0.02, 0.22, (rich.g - rich.r) / top) * smoothstep(0.55, 0.90, 1.0 - min(rich.r, min(rich.g, rich.b)) / top);
    rich = mix(vec3(dot(rich, vec3(0.30, 0.59, 0.11))), rich, 0.96 - 0.12 * green) * mix(vec3(0.90, 1.00, 1.14), vec3(1.05, 1.00, 0.95), smoothstep(0.05, 0.42, light));
    c = mix(c, rich, 1.0 - 0.5 * smoothstep(60.0, 320.0, far));
    float cloud = texture2D(uCloudMap, (world.xz - uSun.xz / uSun.y * world.y) / ${ac.toFixed(1)} + uCloudGo).r * mix(0.45, 1.0, smoothstep(0.03, 0.22, light));
    c *= mix(vec3(1.0), vec3(0.36, 0.51, 0.66), cloud * mix(0.85, 0.72, smoothstep(80.0, 320.0, far)));
    c = mix(c, vec3(0.98, 0.92, 0.70), pow(toward, 4.0) * 0.36 * (1.0 - exp(-far / 55.0)));
    return lens(c);
}
`,V=.6,fc=128,pc=new Uint8Array(65536),mc=new re(pc,fc,fc,yt);mc.magFilter=mc.minFilter=we,mc.needsUpdate=!0;var hc={uWorks:{value:mc}},gc=`
uniform sampler2D uWorks;
vec4 worksAt(vec2 p) { return textureLod(uWorks, p / ${(fc*V).toFixed(1)} + 0.5, 0.0); }
`,_c={uCut:{value:new ae(0,.5,0,0)},uCutWide:{value:.62}},vc=`
uniform vec4 uCut;
uniform float uCutWide;
float hides(vec3 w) {
    vec3 ray = uCut.xyz - cameraPosition; float far = length(ray); ray /= far;
    float t = dot(w - cameraPosition, ray);
    if (w.y < uCut.w + 0.08 || t > far - 0.32 || t < 0.0) return 9.0;
    return length(w - cameraPosition - ray * t) / (uCutWide * t / far);
}
/** 縁は細かい点に散らす。 */
bool cleared(vec3 w) { float k = hides(w); return k < 1.0 && k < 0.80 + 0.30 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); }
`,yc=new nt,bc=document.querySelector(`#game`),xc=bc.getContext(`webgl2`,{alpha:!1,antialias:!0,depth:!0,stencil:!1,powerPreference:`high-performance`});if(xc===null)throw Error(`WebGL2 が使えません`);var Sc=new ic({canvas:bc,context:xc});Sc.toneMapping=7,Sc.toneMappingExposure=1.05;var Cc=`./`,wc=new Et,Tc={texture:e=>wc.load(Cc+e),gltf:e=>ge.get(e)},Ec=`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
{
    mat3 back = transpose(mat3(viewMatrix));
    vec3 spot1 = back * (mvPosition.xyz - viewMatrix[3].xyz) + back * transformedNormal * directionalLightShadows[0].shadowNormalBias;
    vDirectionalShadowCoord[0] = directionalShadowMatrix[0] * vec4(spot1, 1.0);
}
#endif
`,el=class extends _e{constructor(e){e?.lights&&(e={...e,uniforms:{...e.uniforms,...ft.clone(B.lights)},vertexShader:e.vertexShader.replace(`#include <shadowmap_vertex>`,Ec)}),e?.fragmentShader?.includes(`uCloudMap`)&&(e={...e,uniforms:{...e.uniforms,...uc}});for(let[t,n]of[[`uWorks`,hc],[`uCut`,_c]])`${e?.vertexShader}${e?.fragmentShader}`.includes(t)&&(e={...e,uniforms:{...e?.uniforms,...n}});super(e)}},tl=`void main() { gl_FragColor = vec4(1.0); }`,nl=new Map;function rl(e){if(!(e instanceof A)||!e.castShadow||!(e.material instanceof _e))return;let t=e.material;nl.has(t)||nl.set(t,function(e,t){let n=e=>e.replace(`#include <lights_pars_begin>`,``).replace(`#include <shadowmap_pars_vertex>`,``).replace(`#include <shadowmap_pars_fragment>`,``).replace(`#include <shadowmask_pars_fragment>`,`float getShadowMask() { return 1.0; }`).replace(Ec,``);return new _e({uniforms:e.uniforms,vertexShader:n(e.vertexShader),fragmentShader:t?n(e.fragmentShader):tl,side:e.side})}(t,t.alphaToCoverage)),e.customDepthMaterial=nl.get(t)}function il(e){let t=new M(e);return`vec3(${t.r.toFixed(4)}, ${t.g.toFixed(4)}, ${t.b.toFixed(4)})`}var al=new R(-.6,.7,.38).normalize(),ol=new M().setRGB(.34,.6,.72),sl=new M().setRGB(.62,.85,.95),H={uSun:{value:al},uSunTint:{value:new M().setRGB(1.06,1,.9)},uShade:{value:new M().setRGB(.15,.27,.38)},uHaze:{value:ol},uMist:{value:sl}},cl=`
uniform vec3 uSun;
uniform vec3 uSunTint;
uniform vec3 uShade;
uniform vec3 uHaze;
/** light: 0 full shade, 1 full sun. */
vec3 sunlit(vec3 paint, float light) { return paint * mix(uShade, uSunTint, light); }
/** Haze lies low, so far hills stand clear at the top and melt at the foot. */
vec3 inHaze(vec3 c, vec3 world) {
    vec3 ray = world - cameraPosition; float d = length(ray);
    float thick = 1.0 - exp(-pow(d / 150.0, 1.35) * mix(0.55, 1.25, exp(-max(0.0, world.y) / 26.0)));
    float glow = pow(max(0.0, dot(ray / max(d, 0.001), uSun)), 6.0);
    c = mix(c, uHaze + vec3(0.30, 0.22, 0.10) * glow, clamp(thick, 0.0, 1.0));
    // The last of the land melts into the mist on the horizon.
    return mix(c, vec3(${sl.r}, ${sl.g}, ${sl.b}) + vec3(0.30, 0.22, 0.10) * glow, smoothstep(165.0, 228.0, length(world.xz)) * 0.9);
}
${dc}`,ll=`
vec3 lamplight(vec3 at, vec3 n) { return vec3(0.0); }
`,ul={uWave:{value:1e3},uFrom:{value:new R(0,0,8.4)}},dl=`
float hash1(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash1(i), hash1(i + vec2(1.0, 0.0)), f.x), mix(hash1(i + vec2(0.0, 1.0)), hash1(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm2(vec2 p) { return noise2(p) * 0.533 + noise2(p * 2.03 + 17.1) * 0.267 + noise2(p * 4.1 + 5.3) * 0.133 + noise2(p * 8.3 + 29.7) * 0.067; }
`,fl=`
uniform float uWave;
uniform vec3 uFrom;
/** Seconds since the wave passed this spot (world xz). Large once the field has settled, negative before it arrives. */
float wakeAge(vec2 at) {
    if (uWave > 60.0) return uWave;
    if (uWave < 0.0) return uWave - 1.0;
    vec2 d = at - uFrom.xz; float r = length(d), a = atan(d.y, d.x) + r * 0.055;
    float tongue = sin(a * 3.0 + 0.9) * 0.55 + sin(a * 7.0 + 2.1) * 0.28 + sin(a * 13.0) * 0.17;
    float rough = (noise2(at * 0.24 + 3.7) - 0.5) * 4.6 + (noise2(at * 0.95) - 0.5) * 1.5;
    float reach = max(0.0, r + (r * 0.17 * tongue + rough) * min(1.0, r / 3.0));
    return uWave - ${2.9.toFixed(2)} * (1.0 - exp(-reach / ${26 .toFixed(1)}));
}
/** 0 to 1 with an overshoot, for things that spring out of the ground. */
float sprout(float t) { return t <= 0.0 ? 0.0 : t > 3.0 ? 1.0 : 1.0 - exp(-4.6 * t) * cos(7.6 * t); }
`,pl=0;function ml(){return ul.uWave.value>=0||pl<6}function hl(e){return 2.6*Math.sin(e*.11+.9)+.9*Math.sin(e*.27+2)}function gl(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function _l(e,t){let n=Math.hypot(e,t);if(n<25)return 0;let r=Math.atan2(t,e),i=gl(25,52,n),a=gl(48,135,n),o=2.3+1.5*Math.sin(e*.085+1.1)*Math.cos(t*.075-.4)+.9*Math.sin(e*.05-t*.07+2),s=.22+.78*gl(4,19,Math.abs(e-hl(t)));return i*o*s+a*(9+5*Math.sin(r*3+.8)+3.5*Math.sin(r*5+2)+2*Math.sin(r*11+.3))*(.35+.65*s)}var vl=`
float pathX(float z) { return 2.6 * sin(z * 0.11 + 0.9) + 0.9 * sin(z * 0.27 + 2.0); }
float landHeight(vec2 p) {
    float r = length(p);
    if (r < 25.0) return 0.0;
    float a = atan(p.y, p.x), near = smoothstep(25.0, 52.0, r), far = smoothstep(48.0, 135.0, r);
    float roll = 2.3 + 1.5 * sin(p.x * 0.085 + 1.1) * cos(p.y * 0.075 - 0.4) + 0.9 * sin(p.x * 0.05 - p.y * 0.07 + 2.0);
    float vale = 0.22 + 0.78 * smoothstep(4.0, 19.0, abs(p.x - pathX(p.y)));
    return near * roll * vale + far * (9.0 + 5.0 * sin(a * 3.0 + 0.8) + 3.5 * sin(a * 5.0 + 2.0) + 2.0 * sin(a * 11.0 + 0.3)) * (0.35 + 0.65 * vale);
}
`,yl={uCover:{value:function(e){return e.colorSpace=``,e.flipY=!1,e.wrapS=j,e.wrapT=j,e}(Tc.texture(`assets/textures/field/cover.webp`))}},bl=`
uniform vec4 uCut;
uniform float uCutWide;
bool overHole(vec2 p) {
    if (uCut.w > -0.3) return false;
    vec3 ray = uCut.xyz - cameraPosition; float far = length(ray); ray /= far;
    for (int i = 0; i < 2; i++) { vec3 w = vec3(p.x, float(i) * 0.34, p.y) - cameraPosition; float t = dot(w, ray); if (t > 0.0 && t < far && length(w - ray * t) < uCutWide * t / far * 1.12) return true; }
    return false;
}
`,xl=`
uniform sampler2D uCover;
${gc}
${bl}
vec3 coverAt(vec2 p) {
    // Beyond the painted square the map fades into plain turf.
    float out1 = smoothstep(54.0, 63.0, max(abs(p.x), abs(p.y)));
    vec3 c = mix(textureLod(uCover, p / 128.0 + 0.5, 0.0).rgb, vec3(0.0, 0.55, 0.7), out1);
    // 物を置いた所と掘った所には何も生えない。刈った所は短い。
    vec4 made = worksAt(p);
    return vec3(max(c.x, max(made.r, made.g)), c.y, mix(c.z, -0.36, made.b));
}
vec3 greenAt(vec2 p, float tone) {
    vec3 c = mix(${il(`#6CAD42`)}, ${il(`#AAD152`)}, smoothstep(0.28, 0.72, tone));
    return c;
}
`,Sl=new el({uniforms:{uWave:ul.uWave,uFrom:ul.uFrom,uSun:H.uSun,uSunTint:H.uSunTint,uShade:H.uShade,uHaze:H.uHaze,uCover:yl.uCover},lights:!0,side:0,vertexShader:`
#include <shadowmap_pars_vertex>
${dl}
${fl}
${vl}
varying vec3 vWorld;
varying vec3 vUp;
varying vec3 vView;
void main() {
    vec2 p = position.xz; float grown = smoothstep(0.0, 1.0, wakeAge(p)), e = 0.6;
    vec3 up = normalize(vec3(landHeight(p - vec2(e, 0.0)) - landHeight(p + vec2(e, 0.0)), 2.0 * e, landHeight(p - vec2(0.0, e)) - landHeight(p + vec2(0.0, e))));
    // A hair below the graybox floor, so the two never fight while both are there.
    vWorld = vec3(p.x, landHeight(p) * grown - 0.012, p.y); vUp = up;
    vec3 transformedNormal = normalize((viewMatrix * vec4(up, 0.0)).xyz);
    vec4 mvPosition = viewMatrix * vec4(vWorld, 1.0);
    vView = mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
    #include <shadowmap_vertex>
}`,fragmentShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${dl}
${fl}
${cl}
${ll}
${xl}
${vc.replace(`uniform vec4 uCut;
uniform float uCutWide;
`,``)}
${vl}

/** How much of something "size" metres large can still be seen. */
float seenAt(float size, float sees) { return 1.0 - smoothstep(0.35, 1.10, sees / size); }
/** Tongues of turf at the border, and islets of it a little way out on the sand. Added to "edge". */
float frayAt(vec2 p, float edge, float fleck, float fine, float sees) {
    float islet = noise2(p * 1.9 + vec2(61.0, 17.0));
    return (fine - 0.5) * 0.10 * seenAt(0.10, sees) - 0.24 * smoothstep(0.66, 0.80, islet + (fleck - 0.5) * 0.22) * (1.0 - smoothstep(0.62, 0.86, edge));
}

/** The outline of a small stone: below 1 inside. One corner is knocked off. */
float stoneAt(vec2 o, vec2 turn, float slim) {
    vec2 q = vec2(dot(o, turn), (o.y * turn.x - o.x * turn.y) * slim), a = abs(q);
    return max(pow(a.x * a.x * a.x + a.y * a.y * a.y + 0.000001, 0.33333), abs(q.x * 0.62 + q.y * 0.79) * 1.02);
}
/** Small stones, "s" places to a metre, on a grid turned by "way" so that no rows show. x: 0 on the shaded side to 1 on the lit one; y: the stone; z: the shade beside it; w: a number of its own. */
vec4 pebbleAt(vec2 p, float s, vec2 way, float seed, float some, float least, float most) {
    vec2 q = vec2(p.x * way.x - p.y * way.y, p.x * way.y + p.y * way.x) * s, cell = floor(q);
    float h = hash1(cell + vec2(seed, seed * 1.7));
    if (h > some) return vec4(0.0);
    vec2 r2 = hash2(cell + vec2(seed + 3.0, seed)), sun1 = vec2(-0.845 * way.x - 0.535 * way.y, 0.535 * way.x - 0.845 * way.y);
    float r = mix(least, most, fract(h * 57.3)), turn = h * 913.0;
    vec2 o = (fract(q) - 0.5 - (r2 - 0.5) * (1.0 - 3.0 * r * s)) / (s * r), t = vec2(cos(turn), sin(turn));
    float slim = 1.15 + 0.5 * r2.y, d = stoneAt(o, t, slim), side = clamp(0.5 + 0.62 * dot(o, sun1) * min(1.0, d), 0.0, 1.0);
    return vec4(side, 1.0 - smoothstep(0.84, 1.0, d), (1.0 - smoothstep(0.75, 1.35, stoneAt(o + sun1 * 0.42, t, slim))) * smoothstep(0.8, 1.0, d), r2.x);
}
vec3 pebbled(vec3 c, vec4 k, float fleck, float much) {
    c *= mix(vec3(1.0), vec3(0.60, 0.55, 0.52), k.z * 0.75 * much);
    vec3 body = k.w > 0.75 ? vec3(0.470, 0.500, 0.500) : mix(vec3(0.560, 0.535, 0.470), vec3(0.700, 0.590, 0.400), k.w);
    body *= mix(vec3(0.62, 0.62, 0.70), vec3(1.22, 1.17, 1.05), smoothstep(0.22, 0.80, k.x + (fleck - 0.5) * 0.15));
    return mix(c, body, k.y * much);
}

/** The sand: worn and damp patches, two faint ruts along the path, grain, and stones in drifts. "border" is above 0.5 on sand. */
vec3 sandPaint(vec3 c, vec2 p, float edge, float border, float fleck, float fine, float near, float sees) {
    if (near <= 0.0) return c;
    float worn = noise2(p * 0.75 + vec2(80.0, 3.0)) * 0.7 + fleck * 0.3 + (fine - 0.5) * 0.13 * seenAt(0.10, sees);
    vec3 was = c;
    c = mix(c, vec3(0.900, 0.785, 0.480), 0.42 * smoothstep(0.535, 0.580, worn));
    c *= mix(vec3(1.0), vec3(0.80, 0.77, 0.74), 0.55 * (1.0 - smoothstep(0.325, 0.380, worn)));
    float off = abs(p.x - pathX(p.y) + (noise2(vec2(p.y * 0.6, 7.0)) - 0.5) * 0.35), here = noise2(vec2(p.y * 0.33 + 9.0, p.x * 0.2)) + (fleck - 0.5) * 0.3, a = (off - 0.46) / 0.11, b = (off - 0.68) / 0.07;
    c *= mix(vec3(1.0), vec3(0.80, 0.77, 0.72), 0.75 * exp(-a * a) * smoothstep(0.25, 0.55, here));
    c *= 1.0 + 0.08 * exp(-b * b) * smoothstep(0.35, 0.60, here);
    c *= 1.0 + (noise2(p * 31.0) - 0.5) * 0.13 * seenAt(0.032, sees) + (fine - 0.5) * 0.10 * seenAt(0.10, sees);
    // Stones of three sizes, thickest beside the turf.
    float drift = 0.10 + 0.75 * smoothstep(0.42, 0.72, noise2(p * 0.38 + 50.0)) + 0.35 * (1.0 - smoothstep(0.60, 0.80, edge));
    float s1 = seenAt(0.022, sees), s2 = seenAt(0.054, sees), s3 = seenAt(0.128, sees);
    if (s1 > 0.0) c = pebbled(c, pebbleAt(p, 13.0, vec2(0.0044, -1.0), 11.0, 0.42 * drift, 0.006, 0.014), fleck, 0.65 * s1);
    if (s2 > 0.0) c = pebbled(c, pebbleAt(p, 5.2, vec2(-0.5328, -0.8462), 23.0, 0.40 * drift, 0.014, 0.034), fleck, 0.90 * s2);
    if (s3 > 0.0) c = pebbled(c, pebbleAt(p, 1.9, vec2(0.7654, -0.6435), 37.0, 0.24 * drift, 0.038, 0.080), fleck, s3);
    // Right beside the turf the sand lies in its shade.
    c *= mix(vec3(1.0), vec3(0.66, 0.70, 0.52), 0.70 * (1.0 - smoothstep(0.53, 0.60, border)));
    return mix(was, c, near);
}

/** The turf: dark clover, sunnier patches, larger ones on the hills, and a dark rim where it ends at sand ("rim"). */
vec3 turfPaint(vec3 c, vec2 p, float rim, float fleck, float fine, float near, float sees) {
    float clover = noise2(p * 0.30 + vec2(70.0, 12.0)) * 0.62 + noise2(p * 0.95 + vec2(5.0, 31.0)) * 0.38 + (fleck - 0.5) * 0.10 * near;
    c = mix(c, c * vec3(0.62, 0.80, 1.05), 0.75 * smoothstep(0.54, 0.60, clover));
    c = mix(c, c * vec3(1.22, 1.10, 0.90), 0.55 * (1.0 - smoothstep(0.33, 0.40, clover)));
    if (near < 1.0) {
        float broad = noise2(p * 0.075 + 31.0) * 0.6 + noise2(p * vec2(0.17, 0.21) + 9.0) * 0.4;
        c = mix(c, c * vec3(0.66, 0.84, 1.00), 0.60 * (1.0 - near) * smoothstep(0.53, 0.59, broad));
        c = mix(c, c * vec3(1.20, 1.10, 0.92), 0.50 * (1.0 - near) * (1.0 - smoothstep(0.38, 0.45, broad)));
    }
    c *= 1.0 + (fine - 0.5) * 0.34 * seenAt(0.10, sees);
    return c * mix(vec3(1.0), vec3(0.72, 0.84, 0.80), rim * 0.8);
}

/** Petals that have come down, most of them beside the turf. */
vec3 petalled(vec3 c, vec2 p, float edge, float much) {
    if (much <= 0.0) return c;
    vec2 q = p * 3.1, cell = floor(q); float h = hash1(cell + vec2(7.0, 91.0));
    if (h > 0.02 + 0.30 * (1.0 - smoothstep(0.60, 0.95, edge))) return c;
    vec2 r2 = hash2(cell + vec2(17.0, 5.0)), o = (fract(q) - 0.25 - 0.5 * r2) / 3.1; float turn = h * 431.0, wide = 0.017 + 0.012 * r2.y;
    o = vec2(o.x * cos(turn) + o.y * sin(turn), o.y * cos(turn) - o.x * sin(turn)) / wide;
    float k = abs(o.x), d = max(k, abs(o.y) / (0.62 * sqrt(max(0.02, 1.0 - k * k))));
    vec3 petal = r2.x > 0.95 ? vec3(0.44, 0.60, 0.88) : r2.x > 0.68 ? vec3(0.95, 0.70, 0.18) : vec3(0.93, 0.90, 0.80);
    return mix(c, petal * (0.86 + 0.20 * r2.y), (1.0 - smoothstep(0.8, 1.0, d)) * much);
}

varying vec3 vWorld;
varying vec3 vUp;
varying vec3 vView;
void main() {
    if (uWave < 0.0 || worksAt(vWorld.xz).g > 0.5 || (uCut.w < -0.3 && cleared(vWorld))) discard;
    // While the wave runs, the ground is laid square by square, each from its middle, at the moment the square of the graybox floor there lets go.
    // It is worked out for each spot: taken from the corners of these long triangles, the edge would be a row of spikes. Far off the squares would be single pixels, so there it is a plain edge.
    float age = uWave, hot = 0.0;
    if (uWave < 60.0) {
        vec2 square = floor(vWorld.xz * 2.0), q = abs(fract(vWorld.xz * 2.0) - 0.5); float side = max(q.x, q.y), plain = smoothstep(32.0, 46.0, length(vView));
        age = mix(wakeAge((square + 0.5) * 0.5) - hash1(square + 3.1) * 0.34, wakeAge(vWorld.xz), plain);
        if (age < 0.0 || (plain < 0.5 && side > 0.5 * smoothstep(-0.02, 0.13, age))) discard;
        hot = (1.0 - plain) * (0.34 * exp(-age * 9.0) + 0.95 * smoothstep(0.38, 0.49, side) * exp(-age * 6.0));
    }
    vec2 p = vWorld.xz; vec3 cover = coverAt(p);
    float near = 1.0 - smoothstep(25.0, 60.0, length(vView));
    // Dabs of a flat brush laid three ways, each way in its own patches. Turning the brush itself would wind the strokes into whorls.
    vec2 q0 = mat2(0.94, 0.34, -0.34, 0.94) * p, q1 = mat2(0.42, -0.91, 0.91, 0.42) * p;
    float lay = smoothstep(0.40, 0.60, noise2(p * 0.42 + 21.0));
    float dab = mix(noise2(q0 * vec2(0.9, 2.3)), noise2(q1 * vec2(0.9, 2.1) + 7.0), lay);
    float fleck = mix(noise2(q0 * vec2(3.0, 7.0) + 11.0), noise2(q1 * vec2(2.8, 6.4) + 3.0), lay), wide = noise2(p * 0.55 + 4.0);
    // The fine paint of soil.ts fades where it would be smaller than a pixel.
    float sees = 0.5 * max(length(dFdx(p)), length(dFdy(p))), fine = noise2(p * 9.0 + vec2(q0.x * 3.0, 0.0));
    vec3 green = greenAt(p, cover.y + (dab - 0.5) * 0.30 * near + (wide - 0.5) * 0.22);
    green *= 0.90 + 0.20 * fleck * near;
    float edge = cover.x + (wide - 0.5) * 0.20 + (dab - 0.5) * 0.26 + (fleck - 0.5) * 0.20 * near;
    float border = edge + frayAt(p, edge, fleck, fine, sees), soil = smoothstep(0.500, 0.545, border);
    vec3 earth = mix(${il(`#DAC388`)}, ${il(`#ECDAA2`)}, smoothstep(0.22, 0.68, wide * 0.50 + dab * 0.50));
    earth = mix(earth, ${il(`#F3E7BA`)}, smoothstep(0.60, 0.85, fleck) * 0.40 * near);
    earth *= 1.0 - 0.13 * smoothstep(0.64, 0.80, noise2(q1 * vec2(1.6, 2.6) + 40.0)) * near;
    // Worn turf shows through at the rim, and flat pale stones sit in the soil.
    earth = mix(earth, vec3(0.420, 0.480, 0.130), (1.0 - smoothstep(0.58, 0.71, edge)) * 0.30);
    vec2 cell = floor(p * 0.85), spot = hash2(cell), out1 = fract(p * 0.85) - 0.25 - spot * 0.5;
    float size = 0.10 + 0.13 * hash1(cell + 19.0), lie = hash1(cell + 5.0) * 3.1416; vec2 off = mat2(cos(lie), sin(lie), -sin(lie), cos(lie)) * out1;
    float slab = pow(pow(abs(off.x), 2.6) + pow(abs(off.y) * 1.6, 2.6), 0.385) + (fleck - 0.5) * 0.05 - size + 0.18;
    // Stones lie in drifts, not everywhere.
    float has = step(0.93 - 0.34 * smoothstep(0.55, 0.75, noise2(p * 0.16 + 50.0)), hash1(cell + 7.0)) * smoothstep(0.38, 0.52, cover.x);
    float stone = has * smoothstep(0.19, 0.168, slab) * near;
    if (soil > 0.0) earth = sandPaint(earth, p, edge, border, fleck, fine, near, sees);
    if (soil < 1.0) green = turfPaint(green, p, smoothstep(0.44, 0.505, border) * (1.0 - soil), fleck, fine, near, sees);
    vec3 c = petalled(mix(green, earth, soil), p, edge, near * seenAt(0.05, sees));
    // The large stones: worn round at the rim, pale where that looks to the sun and dark where it looks away, with a crack or a stain here and there.
    float rim = smoothstep(0.075, 0.165, slab + (fleck - 0.5) * 0.03) * dot(out1 / max(length(out1), 0.001), vec2(-0.845, 0.535));
    vec3 pale = vec3(0.60, 0.62, 0.50) * (0.86 + 0.28 * dab) * (1.0 - 0.24 * smoothstep(0.62, 0.74, noise2(q1 * vec2(3.2, 9.0) + 60.0))) * (1.0 + (fine - 0.5) * 0.16);
    pale = mix(pale, rim > 0.0 ? vec3(0.830, 0.800, 0.640) : pale * vec3(0.52, 0.55, 0.64), min(1.0, abs(rim)) * 0.85);
    c = mix(c, pale, stone);
    c *= 1.0 - 0.28 * has * smoothstep(0.24, 0.19, slab) * (1.0 - stone) * near;
    vec3 up = normalize(vUp); float light = getShadowMask() * smoothstep(0.05, 0.62, dot(up, uSun));
    c = sunlit(c, light) + c * lamplight(vView, normalize((viewMatrix * vec4(up, 0.0)).xyz));
    // Colour floods in hot behind the wave.
    c += vec3(0.80, 0.92, 0.30) * exp(-age * 4.6) * 0.75 + vec3(1.00, 0.95, 0.34) * hot;
    gl_FragColor = vec4(graded(inHaze(c, vWorld), vWorld), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),Cl=new A(function(){let e=[];for(let t=2;t<25;t+=2.3)e.push(t);for(let t=25;t<230;t*=1.055)e.push(t);let t=[0,0,0],n=[];for(let n of e)for(let e=0;e<144;e++){let r=e/144*Math.PI*2;t.push(Math.cos(r)*n,0,Math.sin(r)*n)}for(let e=0;e<144;e++)n.push(0,1+(e+1)%144,1+e);for(let t=0;t+1<e.length;t++){let e=1+t*144,r=e+144;for(let t=0;t<144;t++){let i=(t+1)%144;n.push(e+t,e+i,r+t,r+t,e+i,r+i)}}let r=new I;return r.setAttribute(`position`,new ct(new Float32Array(t),3)),r.setIndex(n),r}(),Sl);Cl.name=`Land`,Cl.frustumCulled=!1,Cl.receiveShadow=!0,yc.add(Cl);var wl=new URLSearchParams(location.search),Tl=matchMedia(`(pointer: coarse)`).matches||navigator.maxTouchPoints>1,El={rich:wl.has(`rich`)||!wl.has(`light`)&&!Tl,density:1},eu={uTime:{value:0},uShake:{value:new ae(1e4,1e4,0,0)},uMid:{value:new R},uWalker:{value:new R},uWave:ul.uWave,uFrom:ul.uFrom,uSun:H.uSun,uSunTint:H.uSunTint,uShade:H.uShade,uHaze:H.uHaze,uCover:yl.uCover},tu=eu;function nu(e,t,n){let r=[],i=[],a=[];for(let o=0;o<e;o++){let s=o*2.399+.4,c=n*Math.sqrt((o+.35)/e),l=r.length/3,u=(o*.618+.13)%1,d=Math.cos(s)*c,f=Math.sin(s)*c;for(let e=0;e<=t;e++){let n=e/t;for(let a of e===t?[0]:[-1,1])r.push(a,n,0),i.push(d,f,s*1.7,u)}for(let e=0;e<t-1;e++){let t=l+e*2;a.push(t,t+1,t+2,t+2,t+1,t+3)}let p=l+(t-1)*2;a.push(p,p+1,p+2)}let o=new I;return o.setAttribute(`position`,new ct(new Float32Array(r),3)),o.setAttribute(`aBlade`,new ct(new Float32Array(i),4)),o.setIndex(a),o}var ru=(e,t,n,r,i)=>`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_vertex>
attribute vec4 aBlade;
attribute vec4 aTuft; // offset xz in the patch, turn, seed
uniform float uTime;
uniform vec3 uMid;
uniform vec3 uWalker;
${dl}
${fl}
${vl}
${xl}
${ll}
varying float vUp;
varying vec3 vRoot;
varying vec3 vTip;
varying vec3 vWorld;
varying vec3 vMagic;
varying float vThin;
void main() {
    vUp = position.y; vRoot = vec3(0.0); vTip = vec3(0.0); vWorld = vec3(0.0); vMagic = vec3(0.0); vThin = 0.0;
    vec4 mvPosition = vec4(0.0); vec3 transformedNormal = vec3(0.0, 1.0, 0.0);
    vec4 gone = vec4(2.0, 2.0, 2.0, 1.0);
    vec2 mid = aTuft.xy + floor((uMid.xz - aTuft.xy) / ${e.toFixed(1)} + 0.5) * ${e.toFixed(1)};
    float c0 = cos(aTuft.z), s0 = sin(aTuft.z);
    vec2 at = mid + mat2(c0, s0, -s0, c0) * aBlade.xy;
    float seed = fract(aTuft.w + aBlade.w * 7.31), away = distance(cameraPosition.xz, at), border = max(abs(at.x - uMid.x), abs(at.y - uMid.z)) / ${(e/2).toFixed(1)};
    float age = wakeAge(at) - seed * 0.28;
    if (overHole(at)) { gl_Position = gone; return; }
    vec3 cov = coverAt(at);
    // Sparse on soil, thick on turf. Heights fall away at the rim of the patch and of the soil.
    float grows = smoothstep(0.55, 0.42, cov.x + (seed - 0.5) * 0.16);
    float size = grows * sprout(age * 1.15) * smoothstep(1.0, 0.86, border) * smoothstep(${(t*.72).toFixed(1)}, ${t.toFixed(1)}, away + seed * 3.0) * (1.0 - smoothstep(${(n*.8).toFixed(1)}, ${n.toFixed(1)}, away + seed * 4.0));
    // Blades against the lens sink instead of filling the screen.
    size *= smoothstep(0.35, 1.5, distance(cameraPosition, vec3(at.x, 0.25, at.y)));
    if (size < 0.03 || age < 0.0) { gl_Position = gone; return; }
    float high = ${i.toFixed(2)} * (0.30 + 0.62 * cov.z) * (0.72 + 0.56 * seed) * size;
    vec3 base = vec3(at.x, landHeight(at) * smoothstep(0.0, 1.5, age) - 0.02, at.y);

    // Long slow gusts roll across the field; each blade also trembles on its own.
    float roll = noise2(at * 0.085 - vec2(uTime * 0.62, uTime * 0.24)), gust = smoothstep(0.42, 0.86, roll);
    vec2 push = vec2(0.86, 0.34) * (0.10 + gust * 0.62) + vec2(sin(uTime * 2.3 + at.x * 1.3 + seed * 6.0), cos(uTime * 2.0 + at.y * 1.5 + seed * 5.0)) * (0.05 + 0.07 * gust);
    vec2 off = at - uWalker.xz; float step1 = length(off);
    push += off / max(step1, 0.05) * smoothstep(0.95, 0.10, step1) * 1.25 * smoothstep(0.7, 0.2, uWalker.y);
    // The wave itself lays the grass over as it runs through.
    vec2 out1 = at - uFrom.xz; push += out1 / max(length(out1), 0.1) * exp(-age * 2.4) * 1.1 * step(uWave, 60.0);
    float turn = aBlade.z + aTuft.z, t = position.y;
    vec3 side = vec3(cos(turn), 0.0, sin(turn)), front = vec3(-side.z, 0.0, side.x);
    push += front.xz * (0.16 + 0.34 * fract(seed * 5.7));
    float bent = length(push); push *= min(1.0, 1.25 / max(bent, 0.01)); bent = min(bent, 1.25);
    float width = ${r.toFixed(4)} * (0.75 + 0.5 * fract(seed * 3.3)) * (1.0 - pow(t, 1.6));
    vec3 p = base + side * position.x * width + vec3(push.x, 0.0, push.y) * t * t * high + vec3(0.0, t * high * (1.0 - 0.36 * bent * bent * t), 0.0);

    // The whole blade takes the shadow at its foot, which keeps the field in clean painted masses.
    vec3 up = vec3(0.0, 1.0, 0.0);
    transformedNormal = normalize((viewMatrix * vec4(up, 0.0)).xyz);
    mvPosition = viewMatrix * vec4(base + vec3(0.0, 0.06, 0.0), 1.0);
    #include <shadowmap_vertex>
    vMagic = lamplight(mvPosition.xyz, transformedNormal);
    float wide = noise2(at * 0.55 + 4.0);
    vRoot = greenAt(at, cov.y + (wide - 0.5) * 0.22) * 0.90;
    vTip = mix(${il(`#95CE4D`)}, ${il(`#C5EF65`)}, clamp(cov.y * 0.7 + (seed - 0.5) * 0.7 + 0.12, 0.0, 1.0));
    // Bent blades show their pale side: this is what makes a gust visible.
    vTip = mix(vTip, vec3(0.780, 0.980, 0.330), clamp(gust * 0.50 + bent * 0.10, 0.0, 0.7) * (0.6 + 0.4 * seed));
    vMagic += vec3(0.95, 0.95, 0.28) * exp(-age * 3.8) * step(uWave, 60.0);
    vThin = smoothstep(18.0, 60.0, away);
    vWorld = p;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,iu=`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${cl}
varying float vUp;
varying vec3 vRoot;
varying vec3 vTip;
varying vec3 vWorld;
varying vec3 vMagic;
varying float vThin;
void main() {
    float up = clamp(vUp, 0.0, 1.0);
    vec3 paint = mix(vRoot, vTip, smoothstep(0.05, 0.95, up) * (1.0 - vThin * 0.55));
    float light = getShadowMask();
    // Sun shines through the tips, so looking toward it the field glows.
    float through = pow(max(0.0, dot(normalize(vWorld - cameraPosition), uSun)), 3.0) * up;
    vec3 c = sunlit(paint, light) + paint * vMagic * (0.5 + up) + vec3(0.42, 0.55, 0.06) * through * light;
    gl_FragColor = vec4(graded(inHaze(c, vWorld), vWorld), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`;function au(e,t,n,r,i,a,o,s){let c=new Float32Array(n*4),l=Math.ceil(Math.sqrt(n)),u=r/l;for(let e=0;e<n;e++){let t=e*7919%(l*l);c[e*4]=(t%l+Math.random())*u,c[e*4+1]=(Math.floor(t/l)+Math.random())*u,c[e*4+2]=Math.random()*Math.PI*2,c[e*4+3]=Math.random()}t.setAttribute(`aTuft`,new O(c,4));let d=new on(t,new el({uniforms:eu,lights:!0,side:2,blending:0,vertexShader:ru(r,i,a,o,s),fragmentShader:iu}),n);return d.name=e,d.frustumCulled=!1,d.receiveShadow=!0,yc.add(d),d}var ou=11e3,su=9e3,cu=au(`Grass near`,nu(7,3,.17),ou,34,0,19,.021,.62),lu=au(`Grass far`,nu(6,1,.42),su,96,13,54,.06,.66),uu=new R,du=class{seed;constructor(e){this.seed=e}next(){let e=this.seed*16807+11,t=e-Math.floor(e/0x7fffffff)*0x7fffffff;return this.seed=t<0?t+0x7fffffff:t>=0x7fffffff?t-0x7fffffff:t,this.seed/0x7fffffff}range(e,t){return e+(t-e)*this.next()}},fu=class{data=new Float32Array(32768);length=0;room(e){if(this.length+e<=this.data.length)return;let t=new Float32Array(this.data.length*2);t.set(this.data),this.data=t}put3(e,t,n){this.room(3);let r=this.data,i=this.length;r[i]=e,r[i+1]=t,r[i+2]=n,this.length=i+3}put4(e,t,n,r){this.room(4);let i=this.data,a=this.length;i[a]=e,i[a+1]=t,i[a+2]=n,i[a+3]=r,this.length=a+4}full(){return this.data.slice(0,this.length)}},pu=`
vec2 windAt(vec2 at) {
    float gust = smoothstep(0.42, 0.86, noise2(at * 0.085 - vec2(uTime * 0.62, uTime * 0.24)));
    return vec2(0.86, 0.34) * (0.10 + gust * 0.62);
}
/** How far a point \`high\` metres up a plant is carried when the wind at its foot is \`wind\`. */
uniform vec4 uShake; // 叩かれて揺れている木の根もと xz と、今の揺れ
vec2 leaning(vec2 wind, float high, vec2 foot) {
    return (wind + vec2(sin(uTime * 0.9 + foot.x), cos(uTime * 0.7 + foot.y)) * 0.06) * high * high * 0.0046 + uShake.zw * step(distance(foot, uShake.xy), 0.05) * high;
}
`,mu=Tc.texture(`assets/textures/field/leaves.webp`);mu.colorSpace=``,mu.anisotropy=4;var hu={value:1},gu=new el({uniforms:{uTime:tu.uTime,uShake:tu.uShake,uWalker:tu.uWalker,uWave:ul.uWave,uFrom:ul.uFrom,uSun:H.uSun,uSunTint:H.uSunTint,uShade:H.uShade,uHaze:H.uHaze,uLeaves:{value:mu},uFuller:hu},lights:!0,side:2,blending:0,alphaToCoverage:!0,vertexShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_vertex>
attribute vec4 aFoot;  // foot of the plant, and how far toward the sun to look for shadows cast by others
attribute vec4 aMass;  // middle of its mass from the foot, and seconds after the wave that it opens
attribute vec4 aSpray; // from the middle of the mass, and size
attribute vec4 aSkin;  // way the mass faces here, and how much sun gets through to it
attribute vec4 aPaint; // colour, seed
uniform float uTime;
uniform float uFuller;
${gc}
uniform vec3 uWalker;
uniform vec3 uSun;
${dl}
${fl}
${pu}
${ll}
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vPaint;
varying vec3 vMagic;
varying vec4 vLight; // sun on the mass, how near its outline, how far off, how newly opened
void main() {
    vUv = vec2(0.0); vWorld = vec3(0.0); vPaint = vec3(0.0); vMagic = vec3(0.0); vLight = vec4(0.0);
    vec4 mvPosition = vec4(0.0); vec3 transformedNormal = vec3(0.0, 1.0, 0.0);
    vec4 gone = vec4(2.0, 2.0, 2.0, 1.0);
    float seed = aPaint.w;
    vec3 mass = aMass.xyz, spray = aSpray.xyz, n = aSkin.xyz;
    float woke = wakeAge(aFoot.xz), age = woke - aMass.w, own = age - 0.05 - fract(seed * 7.31) * 0.24;
    vec3 foot = vec3(aFoot.x, aFoot.y * smoothstep(0.0, 1.5, woke), aFoot.z);
    // The sun's view has a flat projection. It draws every third spray, larger, and leaves holes that let flecks of light through.
    bool casting = projectionMatrix[3][3] > 0.5;
    // 茂みの根もとに物を置くと、茂みは消える。
    if (own <= 0.0 || (casting && seed > 0.40) || worksAt(aFoot.xz).r > 0.5) { gl_Position = gone; return; }

    float swell = mix(smoothstep(0.0, 0.5, age), sprout(age * 1.15), 0.75), open = mix(1.0, sprout(own * 1.25), 0.85) * smoothstep(0.0, 0.12, own);
    vec3 local = mass * mix(vec3(0.35, 0.62, 0.35), vec3(1.0), swell) + spray * swell;
    vec2 wind = windAt(foot.xz + local.xz), toss = vec2(sin(uTime * 2.3 + seed * 41.0), cos(uTime * 1.9 + seed * 67.0));
    vec3 p = foot + local;
    p.xz += leaning(windAt(foot.xz), local.y, foot.xz);
    p.xz += wind * 0.13 + toss * (0.012 + 0.035 * length(wind));
    p.y -= dot(wind, n.xz) * 0.10 - toss.x * 0.012;
    float size = aSpray.w * open * uFuller * (casting ? 1.30 : 1.0);

    vec3 look = casting ? vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) : normalize(cameraPosition - p);
    if (!casting) {
        // Leaves against the lens draw in instead of filling the picture.
        size *= smoothstep(0.55, 1.7, distance(cameraPosition, p) - size * 0.3);
        // Bushes part round whoever walks through them.
        vec2 off = p.xz - uWalker.xz; float brush = smoothstep(1.05, 0.25, length(off)) * smoothstep(1.7, 0.9, p.y - uWalker.y);
        p.xz += off / max(length(off), 0.05) * brush * 0.34; p.y -= brush * 0.10;
        if (size < 0.02) { gl_Position = gone; return; }
    }
    // Turn the card from the way its mass faces to the way it is looked at by the shortest road. It never spins as the view moves.
    vec3 from = normalize(n + (vec3(fract(seed * 13.7), fract(seed * 29.3), fract(seed * 53.9)) - 0.5) * 0.9), f = normalize(mix(from, look, 0.95) + look * 0.03);
    vec3 side = normalize(cross(from, vec3(0.36, 0.48, 0.80) + 0.001)), rise = cross(from, side), v = cross(from, f); float c = dot(from, f), k = 1.0 / max(1.0 + c, 0.06);
    side = side * c + cross(v, side) + v * dot(v, side) * k; rise = rise * c + cross(v, rise) + v * dot(v, rise) * k;
    float turn = seed * 91.0 + toss.y * (0.05 + 0.16 * length(wind)), c0 = cos(turn), s0 = sin(turn);
    vec3 out1 = (side * c0 + rise * s0) * position.x + (rise * c0 - side * s0) * position.y;

    // Each spray bulges a little of its own.
    vec3 facing = normalize(n + out1 * 0.32);
    vLight = vec4(smoothstep(-0.30, 0.92, dot(facing, uSun)) * aSkin.w, 1.0 - abs(dot(n, look)), casting ? -1.0 : smoothstep(14.0, 60.0, distance(cameraPosition, p)), exp(-own * 4.2) * step(uWave, 60.0));
    vPaint = aPaint.rgb;
    vec2 cell = vec2(floor(fract(seed * 17.3) * 2.0), floor(fract(seed * 31.7) * 2.0));
    vUv = (cell + position.xy * 0.5 + 0.5) * 0.5;
    vec3 anchor = p + n * 0.25 + uSun * aFoot.w * 1.9;
    p += out1 * size * 0.5;
    vWorld = p;
    transformedNormal = normalize((viewMatrix * vec4(uSun, 0.0)).xyz);
    mvPosition = viewMatrix * vec4(p, 1.0);
    vMagic = lamplight(mvPosition.xyz, normalize((viewMatrix * vec4(n, 0.0)).xyz));
    gl_Position = projectionMatrix * mvPosition;
    mvPosition = viewMatrix * vec4(anchor, 1.0);
    #include <shadowmap_vertex>
}`,fragmentShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${dl}
${cl}
uniform sampler2D uLeaves;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vPaint;
varying vec3 vMagic;
varying vec4 vLight;
void main() {
    vec4 t = texture2D(uLeaves, vUv);
    float a = clamp((t.a - 0.45) / max(fwidth(t.a), 0.001) + 0.5, 0.0, 1.0);
    if (a < 0.2) discard;
    if (vLight.z < 0.0) {
        // Drawing the shadow map. Holes line up with the sun, so flecks of light find their way through the whole crown.
        vec2 q = vWorld.xz - uSun.xz / uSun.y * vWorld.y;
        if (noise2(q * 2.1 + 3.0) * 0.60 + noise2(q * 5.1) * 0.40 + (texture2D(uLeaves, q * 0.31).r - 0.5) * 1.1 > 0.655) discard;
        gl_FragColor = vec4(1.0);
        return;
    }
    float mass = clamp(vLight.x, 0.0, 1.0), shadow = getShadowMask(), lit = mass * shadow;
    // Single leaves stand out where the sun strikes and melt together in the shade.
    float leaf = (t.r - 0.5) * mix(0.35, 1.5, smoothstep(0.10, 0.75, lit)) * (1.0 - vLight.z * 0.6);
    float light = clamp(lit + leaf * 0.62, 0.0, 1.0);
    // Golden leaves stay warm in the shade; green ones cool toward teal.
    float gold = smoothstep(0.45, 1.3, vPaint.r / max(vPaint.g, 0.001));
    vec3 c = vPaint * mix(mix(vec3(0.42, 0.78, 1.05), vec3(0.90, 0.74, 0.60), gold), vec3(1.0), smoothstep(0.0, 0.35, light + leaf * 0.2));
    c = mix(c, vPaint * mix(vec3(2.30, 1.46, 0.90), vec3(1.62, 1.75, 1.30), gold), smoothstep(0.45, 1.0, light) * (0.72 + 0.5 * (t.g - 0.5)));
    c = mix(sunlit(c, light), c * mix(vec3(0.54, 0.44, 0.30), uSunTint, light), gold);
    // Looking toward the sun, the thin rim of the crown glows.
    float glow = pow(max(0.0, dot(normalize(vWorld - cameraPosition), uSun)), 3.0);
    c += vPaint * vec3(1.9, 1.5, 0.5) * glow * (0.10 + 0.90 * vLight.y * vLight.y) * (0.5 + t.r) * shadow * 0.7;
    c += vPaint * vMagic * 1.4 + (vPaint * 4.5 + vec3(0.42, 0.46, 0.08)) * vLight.w * (0.15 + 1.1 * t.r);
    gl_FragColor = vec4(graded(inHaze(c, vWorld), vWorld), a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),_u=new R,vu=class{data=[new fu,new fu,new fu,new fu,new fu];mesh=null;count=0;add(e){let t=e.masses.length,n=Math.min(t,e.heavy??t),r=[],i=new Float64Array(t),a=new Float64Array(t),o=new Float64Array(t),s=new Float64Array(t),c=new Float64Array(t);for(let n=0;n<t;n++){let t=e.masses[n];i[n]=t.x,a[n]=t.y,o[n]=t.z,s[n]=1/t.r,c[n]=1/t.h}let l=e.dice,u=e.masses.reduce((e,t)=>e+t.r*(t.r+t.h),0);for(let d=0;d<t;d++){let f=e.masses[d];r.length=0;for(let n=0;n<t;n++){let t=e.masses[n],i=t.x-f.x,a=t.y-f.y,o=t.z-f.z,s=(t.r+f.r)*1.2;n!==d&&i*i+a*a+o*o<s*s&&r.push(n)}let p=Math.round(e.count*f.r*(f.r+f.h)/u),m=l.range(0,6.28);for(let t=0;t<p;t++){let u=t%5==4,d=1-2*(t+l.range(.1,.9))/p,h=m+t*2.39996+l.range(-.25,.25),g=Math.sqrt(1-d*d),_=1+.1*Math.sin(h*3+m)*g+.09*Math.sin(h*5-d*6+m*2)*g,v=!u&&l.next()<.1,y=(u?l.range(.52,.72):v?l.range(1.05,1.16):l.range(.82,1.03))*_,b=Math.cos(h)*g*f.r*y,x=Math.sin(h)*g*f.r*y,S=d*f.h*y,C=f.x+b,w=f.y+S,T=f.z+x;if(e.floor!==void 0&&w<e.floor+e.spray*.18)continue;let E=!1,ee=0,D=0;for(let e of r){let t=(C-i[e])*s[e],n=(w-a[e])*c[e],r=(T-o[e])*s[e];if(t*t+n*n+r*r<.5476){E=!0;break}}if(E)continue;for(let e=0;e<n;e++){let t=s[e],n=c[e],r=(C-i[e])*t,l=(w-a[e])*n,u=(T-o[e])*t,d=r*r+l*l+u*u-.9,f=al.x*t,p=al.y*n,m=al.z*t,h=f*f+p*p+m*m,g=r*f+l*p+u*m,_=g*g-h*d;if(_>0){let e=Math.sqrt(_);ee+=(Math.max(0,e-g)-Math.max(0,-e-g))/h}let v=l*n,y=n*n,b=v*v-y*d;if(b>0){let e=Math.sqrt(b);D+=(Math.max(0,e-v)-Math.max(0,-e-v))/y}}_u.set(b/f.r,S/f.h,x/f.r).normalize().multiplyScalar(.72);let te=C-e.middle.x,O=w-e.middle.y,ne=T-e.middle.z,re=Math.sqrt(te*te+O*O+ne*ne)+.001;_u.x+=te/re*.38,_u.y+=O/re*.38+.06,_u.z+=ne/re*.38,_u.normalize();let ie=e.clear,k=(.52+.48*Math.exp(-D*.9/ie))*(e.floor===void 0?1:.66+.34*Math.min(1,w/(e.clear*.55)))*l.range(.9,1.1);this.data[0].put4(e.x,e.y,e.z,ie),this.data[1].put4(f.x,f.y,f.z,e.wake(f.y)+l.range(0,.05)),this.data[2].put4(b,S,x,e.spray*(u?1.15:v?l.range(.55,.72):l.range(.72,1.16))),this.data[3].put4(_u.x,_u.y,_u.z,Math.exp(-ee*1.5/ie)),this.data[4].put4(e.tint.r*k*l.range(.92,1.08),e.tint.g*k,e.tint.b*k,l.next())}}}get next(){return this.data[0].length/4}copy(e,t,n,r,i,a,o,s,c,l){let[u,d,f,p,m]=this.data,[h,g,_,v,y]=e.data,b=o*s,x=o/Math.sqrt(l),S=g.data,C=_.data,w=v.data,T=y.data,E=c.r,ee=c.g,D=c.b,te=r*7.31+1e3-Math.floor(r*7.31+1e3);for(let e=t;e<n;e++){let t=e*4,n=e*.618034;if(l<1&&n-Math.floor(n)>=l)continue;let s=T[t+3]+te;u.put4(r,i,a,h.data[t+3]*o),d.put4(S[t]*o,S[t+1]*b,S[t+2]*o,S[t+3]),f.put4(C[t]*o,C[t+1]*b,C[t+2]*o,C[t+3]*x),p.put4(w[t],w[t+1],w[t+2],w[t+3]),m.put4(T[t]*E,T[t+1]*ee,T[t+2]*D,s<1?s:s-1)}}build(e,t){let n=this.data[0].length/4,r=new I,i=new du(5),a=[];for(let e=0;e<n;e++)a.push(e);for(let e=n-1;e>0;e--){let t=Math.floor(i.next()*(e+1)),n=a[e];a[e]=a[t],a[t]=n}r.setAttribute(`position`,new ct(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),[`aFoot`,`aMass`,`aSpray`,`aSkin`,`aPaint`].forEach((e,t)=>{let i=this.data[t].data,o=new Float32Array(n*4);for(let e=0;e<n;e++){let t=a[e]*4,n=e*4;o[n]=i[t],o[n+1]=i[t+1],o[n+2]=i[t+2],o[n+3]=i[t+3]}r.setAttribute(e,new O(o,4)),this.data[t]=new fu});let o=new on(r,gu,n);return o.name=e,o.frustumCulled=!1,o.castShadow=t,o.receiveShadow=!0,yc.add(o),this.mesh=o,this.count=n,o}thin(){let e=El.rich;this.mesh!==null&&(this.mesh.count=e?this.count:Math.round(this.count*.5),this.mesh.visible=ml()),hu.value=e?1:1.32}},yu=[.4,.4,.4,.29,.3,.17],bu=[{x:-12.6,z:-8.8,size:1.05,turn:.4,kind:0},{x:12.4,z:-11.8,size:1.15,turn:2.1,kind:1},{x:2.6,z:-21,size:.95,turn:4,kind:2},{x:-16.8,z:5.6,size:1.12,turn:1.2,kind:4},{x:17,z:4.2,size:1,turn:5.2,kind:0},{x:13.2,z:16.4,size:1.1,turn:3.3,kind:5},{x:-11.4,z:17.6,size:1,turn:.9,kind:0},{x:-8.2,z:-20.4,size:.86,turn:2.7,kind:3}],xu=[{x:9.4,z:8.2,r:1.5,h:.75,turn:.5,kind:0},{x:11.9,z:6.4,r:1.9,h:1.45,turn:2.2,kind:1},{x:-10.4,z:.6,r:1.6,h:.9,turn:4.1,kind:0},{x:-14.6,z:-14.6,r:2.3,h:1.6,turn:1.3,kind:1},{x:7.2,z:-13.6,r:1.7,h:1.05,turn:3,kind:0},{x:-5.6,z:14.2,r:1.4,h:.6,turn:5.4,kind:0}],Su=Math.PI*2,Cu=new R,wu=new R,Tu=class{position=new fu;normal=new fu;foot=new fu;stem=new fu;bark=new fu;index=[];root=new R;leaves=[];kind=0;bare(e){let t=9;for(let n of this.leaves){let r=(e.x-n.x)/n.r,i=(e.y-n.y)/n.h,a=(e.z-n.z)/n.r;t=Math.min(t,r*r+i*i+a*a)}return N.smoothstep(Math.sqrt(t),.86,1.3)}tube(e,t,n,r,i,a,o,s,c=null){let l=this.position.length/3,u=new R,d=new R(1,0,0),f=new R,p=s.range(0,Su),m=s.range(0,40),h=m,g=Math.max(.55,t[0]*6.5);for(let s=0;s<e.length;s++){u.copy(e[Math.min(e.length-1,s+1)]).sub(e[Math.max(0,s-1)]).normalize(),d.addScaledVector(u,-d.dot(u)).normalize(),f.crossVectors(u,d),s>0&&(h+=e[s].distanceTo(e[s-1]));let _=s/(e.length-1),v=Math.max(0,e[s].y),y=(t[Math.max(0,s-1)]-t[Math.min(e.length-1,s+1)])/Math.max(.05,e[Math.max(0,s-1)].distanceTo(e[Math.min(e.length-1,s+1)])),b=c===null?0:.9*(1-N.smoothstep(h-m,g*.1,g*.75));for(let m=0;m<=n;m++){let x=m/n*Su,S=o*Math.exp(-v/.42),C=Math.cos(x*5+p)*.6+Math.cos(x*3-p)*.4,w=t[s]*(1+S*(.62+.55*C)+o*.055*C),T=Math.cos(x),E=Math.sin(x),ee=d.x*T+f.x*E,D=d.y*T+f.y*E,te=d.z*T+f.z*E;this.position.put3(e[s].x+ee*w,e[s].y+D*w,e[s].z+te*w);let O=N.clamp(y+S*.9,-.6,1.2),ne=Math.hypot(1,O);if(Cu.set((ee+u.x*O)/ne,(D+u.y*O)/ne,(te+u.z*O)/ne),c!==null&&b>0&&(wu.set(e[s].x+ee*w-c.x,0,e[s].z+te*w-c.z).normalize(),Cu.lerp(wu,b).normalize()),this.normal.put3(Cu.x,Cu.y,Cu.z),this.foot.put4(this.root.x,this.root.y,this.root.z,this.kind),this.stem.put4(ee*w,D*w,te*w,r+(i-r)*_),this.bark.put4(T*g,E*g,h,a[s]),s>0&&m>0){let e=l+s*(n+1)+m,t=e-n-1;this.index.push(t-1,t,e-1,e-1,t,e)}}}}limb(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=[],m=[],h=[];for(let s=-1;s<=i;s++){let c=s<0?0:s===0?.05:s/i,l=1-c,g=new R().addScaledVector(e,l*l*l).addScaledVector(t,3*l*l*c).addScaledVector(n,3*l*c*c).addScaledVector(r,c*c*c);s>0&&s<i&&(g.x+=f.range(-.5,.5)*a,g.y+=f.range(-.4,.4)*a,g.z+=f.range(-.5,.5)*a),p.push(g),m.push(s<0||s===i?.004:N.lerp(a,o,c**.7)*(1+u*Math.exp(-c*7)*N.smoothstep(c,.03,.16))),h.push(d*(this.leaves.length>0?this.bare(g):1-N.smoothstep(c,.4,.85)))}this.tube(p,m,s,c,l,h,0,f,u>0?e:null)}mark(){return[this.position.length/3,this.index.length]}copy(e,t,n,r,i,a){let o=this.position.length/3-t[0],s=r*i,c=r*a,l=e.position.data,u=e.normal.data,d=e.stem.data,f=e.bark.data;for(let e=t[0];e<n[0];e++){let t=e*3,n=e*4,i=d[n],a=d[n+1],o=d[n+2];this.position.put3((l[t]-i)*r+i*c,(l[t+1]-a)*s+a*c,(l[t+2]-o)*r+o*c),this.normal.put3(u[t],u[t+1],u[t+2]),this.foot.put4(this.root.x,this.root.y,this.root.z,this.kind),this.stem.put4(i*c,a*c,o*c,d[n+3]),this.bark.put4(f[n],f[n+1],f[n+2],f[n+3])}for(let r=t[1];r<n[1];r++)this.index.push(e.index[r]+o)}build(){let e=new I,t=(t,n,r)=>{e.setAttribute(t,new ct(n.full(),r))};t(`position`,this.position,3),t(`normal`,this.normal,3),t(`aFoot`,this.foot,4),t(`aStem`,this.stem,4),t(`aBark`,this.bark,4),e.setIndex(this.index);let n=new A(e,Eu);return n.name=`Field wood`,n.frustumCulled=!1,n.castShadow=!0,n.receiveShadow=!0,yc.add(n),n}},Eu=new el({uniforms:{uTime:tu.uTime,uShake:tu.uShake,uWave:ul.uWave,uFrom:ul.uFrom,uSun:H.uSun,uSunTint:H.uSunTint,uShade:H.uShade,uHaze:H.uHaze},lights:!0,side:0,vertexShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_vertex>
attribute vec4 aFoot; // foot of the plant, kind of bark
attribute vec4 aStem;
attribute vec4 aBark;
uniform float uTime;
${dl}
${fl}
${pu}
${ll}
varying vec3 vWorld;
varying vec3 vUp;
varying vec4 vBark;
varying vec3 vMagic;
varying vec2 vAge; // seconds since the wave, height
varying float vKind;
void main() {
    float woke = wakeAge(aFoot.xz), front = woke / 0.95 * 1.25 - aStem.w;
    vKind = aFoot.w; vBark = aBark; vAge = vec2(woke, position.y); vUp = normal; vWorld = vec3(0.0); vMagic = vec3(0.0);
    vec4 mvPosition = vec4(0.0); vec3 transformedNormal = vec3(0.0, 1.0, 0.0);
    if (woke <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    // The growing tip is thin and thickens behind it. Ahead of it the tube has no width yet, so nothing shows.
    float thick = smoothstep(0.0, 0.34, front), rise = mix(0.62, 1.0, smoothstep(0.0, 0.8, woke));
    vec3 p = position - aStem.xyz * (1.0 - thick);
    p *= vec3(mix(0.45, 1.0, rise), rise, mix(0.45, 1.0, rise));
    p.xz += leaning(windAt(aFoot.xz), max(0.0, p.y), aFoot.xz);
    vWorld = vec3(aFoot.x, aFoot.y * smoothstep(0.0, 1.5, woke), aFoot.z) + p;
    transformedNormal = normalize((viewMatrix * vec4(normal, 0.0)).xyz);
    mvPosition = viewMatrix * vec4(vWorld, 1.0);
    vMagic = lamplight(mvPosition.xyz, transformedNormal);
    gl_Position = projectionMatrix * mvPosition;
    #include <shadowmap_vertex>
}`,fragmentShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${dl}
${cl}
varying vec3 vWorld;
varying vec3 vUp;
varying vec4 vBark;
varying vec3 vMagic;
varying vec2 vAge;
varying float vKind;
void main() {
    thinNear(vWorld);
    float near = 1.0 - smoothstep(12.0, 40.0, distance(cameraPosition, vWorld));
    // Long strokes run up the wood, twisting a little. The pattern is read across the grain, so it closes round the trunk.
    vec2 q = vBark.xy + vec2(vBark.z * 0.17, vBark.z * -0.21) + 20.0; float high = vAge.y;
    float broken = smoothstep(0.30, 0.70, noise2(vec2(vBark.z * 1.1, (q.x + q.y) * 0.9)));
    float ridge = mix(noise2(q * 1.25), noise2(q * 1.55 + 7.0), broken), fine = mix(noise2(q * 4.2 - vBark.z * 0.7), noise2(q * 4.8 + 3.0 + vBark.z * 0.5), broken);
    vec3 up = normalize(vUp);
    float grey = step(0.5, vKind) * step(vKind, 1.5), pine = step(1.5, vKind) * step(vKind, 2.5), birch = step(2.5, vKind);
    vec3 dark = ${il(`#6E5A48`)} + grey * vec3(0.040, 0.058, 0.060) + pine * vec3(0.010, -0.026, -0.022) + birch * vec3(0.385, 0.405, 0.375);
    vec3 pale = ${il(`#9E866B`)} + grey * vec3(0.070, 0.110, 0.125) + pine * vec3(0.060, -0.045, -0.040) + birch * vec3(0.450, 0.520, 0.530);
    vec3 c = mix(dark, pale, smoothstep(0.22, 0.78, ridge + (fine - 0.5) * 0.34 * near));
    c = mix(c, vec3(0.070, 0.050, 0.044), smoothstep(0.36, 0.20, ridge) * 0.55 * near * (1.0 - birch));
    // Birch peels in short dark dashes that lie across the trunk.
    float dash = noise2(vec2((q.x - q.y) * 1.05, vBark.z * 9.0)) * 0.74 + noise2(vec2((q.x + q.y) * 0.80, vBark.z * 1.7 + 9.0)) * 0.40;
    c = mix(c, vec3(0.075, 0.062, 0.058), birch * smoothstep(0.70, 0.78, dash) * mix(0.55, 0.92, near));
    // Moss climbs a little way up from the roots, and lies along the tops of the limbs.
    float moss = smoothstep(0.62, 0.05, high + (ridge - 0.5) * 1.1) * 0.75 + smoothstep(0.45, 0.95, up.y) * 0.35 * step(1.0, high);
    c = mix(c, vec3(0.150, 0.260, 0.045), clamp(moss, 0.0, 0.8) * (1.0 - birch * 0.6) * (0.55 + 0.45 * fine));
    // Where a limb goes in among the leaves it takes their colour, so it melts into them.
    c = mix(vec3(0.030, 0.120, 0.055), c, smoothstep(0.0, 0.55, vBark.w));
    float light = getShadowMask() * smoothstep(-0.08, 0.70, dot(up, uSun) + (ridge - 0.5) * 0.30 * near) * (0.35 + 0.65 * vBark.w);
    // Shade is not flat: the sky lights it from above and the grass from below.
    float round1 = 0.80 + 0.34 * smoothstep(-0.7, 0.7, up.x * -0.5 + up.y * 0.6 + up.z * 0.3) + (ridge - 0.5) * 0.35;
    c = sunlit(c, light) * mix(mix(vec3(2.05, 1.20, 0.84), vec3(1.55, 1.10, 0.92), birch) * round1, vec3(1.0), light) + c * vMagic * 1.3;
    c += vec3(0.020, 0.034, 0.006) * smoothstep(1.8, 0.0, high) * (1.0 - light);
    c += vec3(0.85, 0.88, 0.32) * exp(-max(0.0, vAge.x) * 3.4) * 0.75;
    gl_FragColor = vec4(graded(inHaze(c, vWorld), vWorld), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),ed=new Tu,td=Math.PI*2,nd=[new M().setRGB(.118,.29,.038),new M().setRGB(.085,.35,.05),new M().setRGB(.052,.32,.105)];function rd(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263)>>>0;return(((n=Math.imul(n^n>>>13,0x4bf19f61)>>>0)^n>>>16)&65535)/65535}function id(e,t){let n=Math.floor(e),r=Math.floor(t),i=N.smoothstep(e-n,0,1),a=N.smoothstep(t-r,0,1);return N.lerp(N.lerp(rd(n,r),rd(n+1,r),i),N.lerp(rd(n,r+1),rd(n+1,r+1),i),a)}function ad(e,t){let n=1.3+.4*Math.sin(t*.23)-Math.abs(e-hl(t)),r=4.7-Math.hypot((e-.4)*.86,t+1.2),i=e>0?1.15-Math.abs(t+2-3.2*Math.sin(e*.085)):-9;return Math.max(n,r,i,(id(e*.115+31,t*.115+17)-.735)*15-9*N.smoothstep(Math.hypot(e,t),24,34))}var od=new vu,sd=new du(90210),cd=[];function ld(e,t,n,r,i){if(Math.hypot(e,t)<11||ad(e,t)>-n*.75-.35||bu.some(r=>Math.hypot(r.x-e,r.z-t)<.45+n*.55)||cd.some(r=>Math.hypot(r[0]-e,r[1]-t)<(r[2]+n)*.62)||xu.some(r=>Math.hypot(r.x-e,r.z-t)<r.r+n*.35))return!1;cd.push([e,t,n]);let a=_l(e,t),o=[];if(i){let r=n*sd.range(1.9,2.5),i=sd.range(0,td);o.push({x:sd.range(-.12,.12)*n,y:r*.68,z:sd.range(-.12,.12)*n,r:n*.46,h:r*.27});for(let e=0;e<4;e++){let t=i+(e+sd.range(-.3,.3))/4*td,a=sd.range(.26,.54),s=n*sd.range(.4,.62);o.push({x:Math.cos(t)*s,y:r*a,z:Math.sin(t)*s,r:n*sd.range(.36,.48),h:r*sd.range(.15,.21)})}ed.root.set(e,a,t),ed.leaves=[];for(let e of o)ed.limb(new R(e.x*.12,-.2,e.z*.12),new R(e.x*.4,e.y*.3,e.z*.4),new R(e.x*.8,e.y*.6,e.z*.8),new R(e.x,e.y,e.z),3,.034*r,.01*r,5,0,.7,.3,.8,sd)}else{let e=n*sd.range(.72,.95),t=sd.range(0,td),r=n>.62?4:3;o.push({x:0,y:e*.5,z:0,r:n*.74,h:e*.62});for(let i=0;i<r;i++){let a=t+(i+sd.range(-.25,.25))/r*td,s=sd.range(.4,.58);o.push({x:Math.cos(a)*n*.6,y:e*sd.range(.26,.46),z:Math.sin(a)*n*.6,r:n*s,h:e*s*.95})}}let s=nd[r].clone().multiplyScalar(sd.range(.9,1.12)),c=sd.range(.02,.22);return od.add({x:e,y:a,z:t,clear:n*(i?1.1:.95),masses:o,middle:new R(0,i?o[0].y*.5:-.1,0),tint:s,spray:i?.6:.36+n*.34,count:Math.round((i?135:95)*(.55+n*.6)),wake:e=>c+e*.12,dice:sd,floor:.02}),!0}for(let e of bu){let t=sd.range(0,td),n=Math.floor(sd.next()*3);for(let r=0;r<5;r++){let i=t+r*.62+sd.range(-.2,.2),a=e.size*sd.range(1,2.3);ld(e.x+Math.cos(i)*a,e.z+Math.sin(i)*a,sd.range(.42,.82),(n+ +(sd.next()<.3))%3,!1)}}for(let e of xu){let t=sd.range(0,td),n=Math.floor(sd.next()*3);for(let r=0;r<4;r++){let i=t+r*.75+sd.range(-.2,.2),a=sd.range(.4,.72),o=e.r+a*sd.range(.45,.9);ld(e.x+Math.cos(i)*o,e.z+Math.sin(i)*o,a,(n+r%2)%3,!1)}}for(let e=0;e<300;e++){let t=e*2.39996,n=id(Math.cos(t)*3.1+20,Math.sin(t)*3.1+20),r=sd.range(23.4,30.5)+(n<.4?1.5:0);if(sd.next()>.25+n*1.05)continue;let i=Math.floor(id(Math.cos(t)*5+50,Math.sin(t)*5+9)*2.99),a=r>25.6&&sd.next()<.16;ld(Math.cos(t)*r,Math.sin(t)*r,a?sd.range(.62,.95):sd.range(.55,1.15)+(r>26?.25:0),sd.next()<.22?Math.floor(sd.next()*3):i,a)}od.build(`Bushes`,!0);var ud=4,dd=[[.44,.34,.2,0,.02],[.82,.1,.08,0,0],[.14,.78,.08,0,0],[.2,.06,.74,0,0],[0,0,0,0,1],[.16,0,.16,.66,.02]],fd=[[-4.2,9.3,1.2,1.2,.3,230,0],[-4,6,1.3,.7,-.1,90,1],[-5.4,7,.7,.8,.3,50,3],[-4.6,7.6,.6,.4,.8,8,4],[-4.2,11.8,1.3,1,.2,120,2],[-8.4,13.6,1.5,1.2,.4,80,0],[-3,17.4,1.5,1.8,0,90,1],[5,7.6,1,1.4,-.1,200,0],[5.6,10.4,1.2,1.2,0,70,3],[6.4,4.7,1.7,.7,.2,100,2],[9.6,4.3,1.4,.7,.1,60,1],[6.7,6.2,.6,.5,0,8,4],[7,12.4,1.9,1.3,.4,120,3],[4.8,16.2,1.3,1.9,.1,100,1],[9.4,15.6,1.4,1.6,0,70,5],[-8.2,-7.4,1.4,2.1,.2,130,1],[-11.6,-3,1.2,1.5,-.3,110,0],[-7,-10.7,1,1.2,0,60,2],[-10.6,-5.6,.8,.8,0,9,4],[-14.6,-3.4,1.8,1.4,.4,90,5],[-14.8,1.6,1.6,1.5,0,80,2],[-14,9.4,1.7,2,.2,90,0],[6.6,-8.4,1.8,1.2,-.5,130,0],[9.9,-6.6,1.7,.9,.1,100,2],[4.2,-12.4,1.2,1.7,.5,90,3],[9,-9.6,.9,.7,0,9,4],[3.1,-16.8,1.7,1.4,0,90,1],[10.4,-15.6,1.8,1.3,.3,80,5],[17.8,-1.9,2,.9,0,80,0],[19.6,6.6,1.5,1.9,.2,80,5],[-13,-17.8,1.9,1.3,.3,80,0],[-17.6,-9.4,1.6,2,0,80,5],[4.6,-24.6,2,1.3,.2,80,2]],pd=20241;function md(){pd=pd+0x6d2b79f5|0;let e=Math.imul(pd^pd>>>15,1|pd);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}function hd(e){let t=md(),n=0;for(;n<4&&t>=dd[e][n];)t-=dd[e][n],n+=1;return n}function gd(e,t,n){return xu.some(r=>Math.hypot(e-r.x,t-r.z)<r.r+n)||bu.some(r=>Math.hypot(e-r.x,t-r.z)<.75*r.size+n)}for(let e=0;e<40;e++){let t=e*2.39996+.7,n=21+25*Math.sqrt((e+.5)/40),r=Math.cos(t)*n,i=Math.sin(t)*n;fd.push([r,i,1.6+1.6*md(),1.1+1.2*md(),t,44+Math.floor(34*md()),[5,0,2,5,1,3][e%6]])}var _d=[];for(let[e,t,n,r,i,a,o]of fd){let s=Math.round(a*.63),c=Math.cos(i),l=Math.sin(i),u=_d.length,d=0,f=0,p=1,m=0,h=0;for(let i=0;i<s;i++){if(h<=0){let i=md()*Math.PI*2,a=Math.sqrt(md());d=e+Math.cos(i)*a*n*c-Math.sin(i)*a*r*l,f=t+Math.cos(i)*a*n*l+Math.sin(i)*a*r*c,h=8+Math.floor(16*md()),p=.11*Math.sqrt(h)*(.8+.6*md()),m=hd(o)}for(let e=0;e<6;e++){let t=md()*Math.PI*2,n=md()**.7*(md()<.12?2.4:1)*p*(1+e*.12),r=d+Math.cos(t)*n,i=f+Math.sin(t)*n,a=gd(r,i,.12);for(let e=u;e<_d.length&&!a;e++){let t=_d[e];a=Math.abs(t.x-r)<.085&&Math.abs(t.z-i)<.085}if(a)continue;let s=md()<.72?m:hd(o),c=[.054,.05,.046,.062,.1][s];_d.push({x:r,z:i,seed:md(),kind:s,clear:s===ud?.22+.16*md():.08+.15*md(),size:c*(.78+.45*md()),turn:md()*Math.PI*2,hue:md()});break}--h}}for(let e=_d.length-1;e>0;e--){let t=Math.floor(md()*(e+1)),n=_d[e];_d[e]=_d[t],_d[t]=n}var vd=_d.length,yd=new Float32Array(vd*4),bd=new Float32Array(vd*4);_d.forEach((e,t)=>{yd.set([e.x,e.z,e.seed,e.kind],t*4),bd.set([e.clear,e.size,e.turn,e.hue],t*4)});var xd=`
uniform float uTime;
uniform vec3 uWalker;
/** False where no flower grows or the wave has not passed. \`lean\` is how far the head is pushed, per metre of stem. */
bool stand(vec4 root, vec4 form, out vec3 base, out vec2 lean, out float high, out float age, out vec3 cov) {
    vec2 at = root.xy; float seed = root.z;
    base = vec3(at.x, 0.0, at.y); lean = vec2(0.0); high = 0.0;
    age = wakeAge(at) - 0.18 - fract(seed * 5.3) * 0.75;
    cov = coverAt(at);
    float grows = smoothstep(0.43, 0.37, cov.x + (fract(seed * 9.1) - 0.5) * 0.05);
    if (age < 0.0 || grows < 0.05 || overHole(at)) return false;
    float turf = 0.62 * (0.30 + 0.62 * cov.z) * smoothstep(0.55, 0.34, cov.x);
    high = (turf * (1.08 + 0.24 * fract(seed * 3.3)) + form.x) * grows * sprout(age * 0.95);
    base.y = landHeight(at) * smoothstep(0.0, 1.5, age) - 0.01;
    float roll = noise2(at * 0.085 - vec2(uTime * 0.62, uTime * 0.24)), gust = smoothstep(0.42, 0.86, roll);
    lean = vec2(0.86, 0.34) * (0.08 + gust * 0.50) + vec2(sin(uTime * 2.3 + at.x * 1.3 + seed * 6.0), cos(uTime * 2.0 + at.y * 1.5 + seed * 5.0)) * (0.05 + 0.06 * gust);
    vec2 off = at - uWalker.xz; float d = length(off);
    lean += off / max(d, 0.05) * smoothstep(0.95, 0.10, d) * 1.3 * smoothstep(0.7, 0.2, uWalker.y);
    vec2 out1 = at - uFrom.xz; lean += out1 / max(length(out1), 0.1) * exp(-age * 2.4) * 0.9 * step(uWave, 60.0);
    // Each stem has a lean of its own.
    lean += vec2(cos(form.z), sin(form.z)) * (0.06 + 0.16 * fract(seed * 7.7));
    float b = length(lean); lean *= min(1.0, 1.2 / max(b, 0.01));
    return true;
}
/** A point on the stem: t is 0 at the root and 1 at the head. */
vec3 stemAt(vec3 base, vec2 lean, float high, float t) {
    return base + vec3(lean.x, 0.0, lean.y) * t * t * high + vec3(0.0, t * high * (1.0 - 0.36 * dot(lean, lean) * t), 0.0);
}
/** Flowers look toward the sun, each a little its own way, and nod with the wind. */
vec3 faceAt(vec4 root, vec4 form, vec2 lean) {
    float a = form.z * 3.0 + root.z * 9.0;
    return normalize(vec3(0.0, 0.62, 0.0) + uSun * 0.85 + vec3(cos(a), 0.0, sin(a)) * (0.20 + 0.45 * fract(root.z * 3.7)) + vec3(lean.x, 0.0, lean.y) * 0.45);
}
`,Sd=`
void paints(float kind, float hue, out vec3 foot, out vec3 tip, out vec3 heart) {
    if (kind < 0.5) { foot = vec3(0.86, 0.94, 0.72); tip = mix(vec3(1.15, 1.15, 1.10), vec3(1.15, 1.09, 0.99), hue); heart = vec3(1.25, 0.66, 0.03); }
    else if (kind < 1.5) { foot = vec3(1.15, 0.66, 0.02); tip = mix(vec3(1.12, 0.84, 0.07), vec3(1.12, 0.94, 0.24), hue); heart = vec3(1.05, 0.58, 0.02); }
    else if (kind < 2.5) { foot = vec3(0.72, 0.90, 1.08); tip = mix(vec3(0.15, 0.46, 1.08), vec3(0.28, 0.64, 1.12), hue); heart = vec3(1.20, 0.90, 0.16); }
    else if (kind < 3.5) { foot = mix(vec3(1.10, 0.84, 0.26), vec3(1.10, 0.66, 0.17), hue); tip = mix(vec3(1.12, 1.02, 0.70), vec3(1.12, 0.88, 0.46), hue); heart = vec3(1.02, 0.56, 0.06); }
    else { foot = vec3(0.90, 0.07, 0.015); tip = mix(vec3(1.25, 0.28, 0.03), vec3(1.25, 0.46, 0.06), hue); heart = tip; }
}
`,Cd=5.6,wd=9,Td=e=>`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_vertex>
attribute vec2 aPart;
attribute vec4 aRoot;
attribute vec4 aForm;
uniform vec3 uSun;
${dl}
${fl}
${vl}
${xl}
${xd}
${Sd}
${ll}
varying vec2 vAt;      // petal: across and along. disc: the flat of the flower
varying float vPart;   // 0 stem, 1 petal, 2 heart
varying float vKind;
varying float vLit;
varying float vBlur;
varying vec3 vFoot;
varying vec3 vTip;
varying vec3 vHeart;
varying vec3 vWorld;
varying vec3 vMagic;
void main() {
    vAt = position.xy; vPart = aPart.x; vKind = aRoot.w; vLit = 1.0; vBlur = 0.0;
    vFoot = vec3(0.0); vTip = vec3(0.0); vHeart = vec3(0.0); vWorld = vec3(0.0); vMagic = vec3(0.0);
    vec4 mvPosition = vec4(0.0), gone = vec4(2.0, 2.0, 2.0, 1.0); vec3 transformedNormal = vec3(0.0, 1.0, 0.0);
    vec4 root = aRoot; float seed = root.z;
    float kind = root.w, away = distance(cameraPosition.xz, root.xy), swap = ${Cd.toFixed(1)} + 1.2 * seed + ${wd.toFixed(1)} * step(3.5, kind);
    vKind = kind;
    if (away ${e?`>`:`<=`} swap) { gl_Position = gone; return; }
    vec3 base, cov; vec2 lean; float high, age;
    if (!stand(root, aForm, base, lean, high, age, cov)) { gl_Position = gone; return; }
    vec3 head = stemAt(base, lean, high, 1.0), n = faceAt(root, aForm, lean), p = head;
    // Buds open after the stem is up. Against the lens they shrink away; far off they are drawn a little large so drifts stay bright.
    float open = smoothstep(0.35, 1.35, age), size = aForm.y * smoothstep(0.02, 0.6, age) * smoothstep(0.30, 0.95, distance(cameraPosition, head)) * (1.0 + 0.55 * smoothstep(8.0, 34.0, away));
    if (size < 0.002) { gl_Position = gone; return; }
    paints(kind, aForm.w, vFoot, vTip, vHeart);
    vec3 look = normalize(cameraPosition - head), sideways = normalize(cross(vec3(0.0, 1.0, 0.0), look));
    bool spike = kind > 3.5;
    if (aPart.x < 0.5) {
        float t = position.y * (spike ? 0.98 : 1.0);
        p = stemAt(base, lean, high, t) + sideways * position.x * (${e?`0.0034`:`0.0030 + 0.00032 * away`}) * (1.0 - 0.45 * t);
        vFoot = greenAt(root.xy, cov.y) * 0.85; vTip = vec3(0.30, 0.56, 0.09);
    } else {
${e?`
        vec3 u = normalize(cross(n, vec3(0.31, 0.12, 0.94))), w = cross(n, u);
        if (aPart.x > 1.5) {
            // The heart is a low dome.
            float r = length(position.xy), wide = kind < 0.5 ? 0.30 : kind < 1.5 ? 0.21 : 0.17;
            if (spike) { gl_Position = gone; return; }
            p = head + size * (wide * (u * position.x + w * position.y) + n * (0.10 + 0.13 * (1.0 - r * r)) * wide * 3.0);
            vLit = 0.80 + 0.20 * dot(normalize(n + (u * position.x + w * position.y) * 0.8), uSun);
        } else {
            // Ten slips: ten petals for a daisy, five broad ones in two halves, or florets up a spike.
            float slip = aPart.y, v = position.y, s = position.x, count = 10.0, k = slip;
            bool halves = kind > 0.5 && !spike;
            if (halves) { k = floor(slip * 0.5); float right = slip - k * 2.0; s = right > 0.5 ? (s + 1.0) * 0.5 : (s - 1.0) * 0.5; count = 5.0; }
            float own = fract(seed * 13.7 + k * 0.618), a = (k + (own - 0.5) * 0.22) / count * 6.28318 + aForm.z, prof, wide, cup, rim = 0.0, start = 0.13;
            if (spike) {
                float up = k / 9.0, e = mix(0.45, 1.32, up) + (own - 0.5) * 0.3; a = k * 2.39996 + aForm.z;
                vec3 axis = normalize(vec3(lean.x, 1.1, lean.y)), d = normalize(cross(axis, vec3(cos(a), 0.0, sin(a)))), e2 = cross(axis, d);
                float long1 = size * mix(1.0, 0.72, up) * (0.85 + 0.3 * own) * open; prof = 0.42 * sin(3.1416 * pow(clamp(v, 0.0, 1.0) * 0.96 + 0.02, 0.72)) * (1.0 - 0.2 * v);
                float curl = e + 0.55 * v * v;
                vec3 dir = d * cos(curl) + axis * sin(curl), back = axis * cos(curl) - d * sin(curl);
                p = stemAt(base, lean, high, mix(0.60, 0.985, up)) + dir * v * long1 + e2 * s * prof * long1 * 0.55 + back * abs(s) * prof * long1 * 0.25;
                vLit = 0.78 + 0.22 * dot(normalize(back + d * 0.4), uSun);
                vAt = vec2(s, v);
            } else {
                if (kind < 0.5) { wide = 0.20; cup = 0.10 + (own - 0.5) * 0.35; prof = mix(0.45, 1.0, smoothstep(0.0, 0.55, v)) * (v > 0.95 ? 0.50 : 1.0); }
                else if (kind < 1.5) { wide = 0.50; cup = 0.62; prof = mix(0.20, 1.0, smoothstep(0.0, 0.62, v)) * (v > 0.95 ? 0.62 : 1.0); }
                else if (kind < 2.5) { wide = 0.49; cup = 0.16; prof = mix(0.24, 1.0, smoothstep(0.0, 0.62, v)) * (v > 0.95 ? 0.55 : 1.0); }
                else { wide = 0.46; cup = 0.30; prof = mix(0.16, 1.0, smoothstep(0.0, 0.70, v)) * (v > 0.95 ? 0.80 : 1.0); rim = -0.16; }
                // Round the end of a broad petal: the middle reaches farthest, or dips where the petal is notched.
                float reach = v * (1.0 + (halves ? (rim < 0.0 ? rim * (1.0 - abs(s)) * v : -0.10 * s * s * v) : 0.0)) * (0.90 + 0.20 * own);
                float r = start + reach * (1.0 - start), shut = 1.42 * (1.0 - open);
                vec3 d = u * cos(a) + w * sin(a), e2 = cross(n, d);
                float flat1 = r * cos(shut), tall = r * sin(shut) + cup * r * r * (1.0 - 0.35 * r) + s * s * prof * wide * 0.24 - (kind < 0.5 ? 0.10 * v * v : 0.0);
                p = head + size * (d * flat1 + n * tall + e2 * s * prof * wide * mix(0.45, 1.0, open));
                vec3 bent = normalize(n - d * (2.0 * cup * r) - e2 * s * 0.45);
                vLit = 0.70 + 0.30 * dot(bent, uSun);
                vAt = vec2(s, v);
            }
        }`:`
        if (spike) {
            float t = 0.79 + position.y * 0.22;
            p = stemAt(base, lean, high, t) + sideways * position.x * size * (0.40 - 0.10 * position.y);
        } else {
            // Turned part way to the lens, or a drift would vanish edge on.
            n = normalize(n + look * (0.15 + 0.55 * smoothstep(9.0, 26.0, away)));
            vec3 u = normalize(cross(n, vec3(0.31, 0.12, 0.94))), w = cross(n, u);
            p = head + size * open * (u * position.x + w * position.y);
        }
        vLit = 0.72 + 0.28 * dot(n, uSun);
        vBlur = smoothstep(13.0, 24.0, away);`}
    }
    // The whole flower takes the shade at its foot, as the grass does.
    transformedNormal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
    mvPosition = viewMatrix * vec4(base + vec3(0.0, 0.06, 0.0), 1.0);
    #include <shadowmap_vertex>
    vMagic = lamplight(mvPosition.xyz, transformedNormal);
    vMagic += vec3(1.25, 1.10, 0.45) * exp(-age * 2.4) * step(uWave, 60.0);
    vWorld = p;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,Ed=e=>`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${cl}
varying vec2 vAt;
varying float vPart;
varying float vKind;
varying float vLit;
varying float vBlur;
varying vec3 vFoot;
varying vec3 vTip;
varying vec3 vHeart;
varying vec3 vWorld;
varying vec3 vMagic;
void main() {
    vec3 paint; float v = clamp(vAt.y, 0.0, 1.0);
    if (vPart < 0.5) { paint = mix(vFoot, vTip, v); }
${e?`
    else if (vPart < 1.5) {
        paint = mix(vFoot, vTip, smoothstep(0.0, vKind < 0.5 ? 0.45 : vKind > 1.5 && vKind < 2.5 ? 0.34 : 0.62, v));
        // Fine veins, a crease down the middle and a pale lip.
        float vein = abs(fract(vAt.x * 2.5 + 0.5) - 0.5) * 2.0;
        paint *= 1.0 - 0.10 * smoothstep(0.35, 0.0, vein) * (1.0 - v * 0.6) - 0.10 * smoothstep(0.16, 0.0, abs(vAt.x)) * (1.0 - v);
        paint = mix(paint, vec3(1.0, 0.98, 0.92), 0.16 * smoothstep(0.70, 1.0, v));
        if (vKind > 3.5) { paint = mix(paint, vec3(1.0, 0.66, 0.16), 0.55 * smoothstep(0.72, 1.0, v)); }
        // From behind, a petal is thinner in colour and greener at the foot.
        if (!gl_FrontFacing) { paint = mix(paint * 0.80, vec3(0.36, 0.52, 0.14), 0.45 * (1.0 - smoothstep(0.0, 0.45, v))); }
    } else {
        float r = length(vAt); paint = mix(vHeart * vec3(1.0, 1.12, 1.4), vHeart * 0.72, smoothstep(0.25, 1.0, r));
    }`:`
    else if (vKind > 3.5) {
        // Florets stand out on either side by turns.
        float y = clamp(vAt.y * 0.5 + 0.5, 0.0, 1.0), step1 = fract(y * 3.6 + step(0.0, vAt.x) * 0.5), w = (0.95 - 0.55 * y) * (0.42 + 0.58 * pow(max(0.0, sin(3.1416 * pow(step1, 1.6))), 0.8)) * smoothstep(1.0, 0.9, y);
        if (abs(vAt.x) > mix(w, 0.55, vBlur)) discard;
        paint = mix(vFoot, vTip, smoothstep(0.0, 0.55, y + abs(vAt.x) * 0.2)); paint = mix(paint, vec3(1.0, 0.66, 0.16), 0.4 * smoothstep(0.7, 1.0, y));
    } else {
        float r = length(vAt), a = atan(vAt.y, vAt.x), k = vKind < 0.5 ? 5.0 : 2.5, edge = 0.68 + 0.32 * pow(abs(cos(a * k)), 0.5);
        if (r > mix(edge, 0.92, vBlur)) discard;
        paint = mix(vFoot, vTip, smoothstep(0.15, vKind > 1.5 && vKind < 2.5 ? 0.42 : 0.55, r)) * mix(0.84 + 0.16 * edge, 0.93, vBlur);
        paint = mix(vHeart, paint, smoothstep(0.24, 0.32, r + vBlur * 0.06 - (vKind < 0.5 ? 0.04 : -0.06)));
    }`}
    // Petals are thin, so even in shade some light is left in them.
    float light = mix(vPart < 0.5 ? 0.0 : 0.20, 1.0, getShadowMask()) * clamp(vLit, 0.0, 1.0);
    // Light comes through petals held against the sun.
    float through = pow(max(0.0, dot(normalize(vWorld - cameraPosition), uSun)), 3.0) * getShadowMask() * step(0.5, vPart);
    vec3 c = sunlit(paint, light) + paint * vMagic + paint * through * 0.35;
    gl_FragColor = vec4(graded(inHaze(c, vWorld), vWorld), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`;function ef(e,t,n){let r=new I;return r.setAttribute(`position`,new ct(new Float32Array(e),3)),r.setAttribute(`aPart`,new ct(new Float32Array(t),2)),r.setIndex(n),r}function tf(e,t,n,r,i,a){t.setAttribute(`aRoot`,n),t.setAttribute(`aForm`,r);let o=new on(t,new el({uniforms:tu,lights:!0,side:2,blending:0,vertexShader:Td(a),fragmentShader:Ed(a)}),i);return o.name=e,o.frustumCulled=!1,o.receiveShadow=!0,yc.add(o),o}var nf=700,rf=new O(new Float32Array(nf*4),4),af=new O(new Float32Array(nf*4),4),of=tf(`Flowers near`,function(){let e=[],t=[],n=[],r=(r,i,a)=>{let o=e.length/3;for(let n of r)e.push(-1,n,0,1,n,0),t.push(i,a,i,a);for(let e=0;e+1<r.length;e++){let t=o+e*2;n.push(t,t+1,t+2,t+2,t+1,t+3)}};r([0,.45,.75,1],0,0);for(let e=0;e<10;e++)r([0,.4,.78,1],1,e);let i=e.length/3;e.push(0,0,0),t.push(2,0);for(let r=0;r<6;r++){let a=r/6*Math.PI*2;e.push(Math.cos(a),Math.sin(a),0),t.push(2,0),n.push(i,i+1+r,i+1+(r+1)%6)}return ef(e,t,n)}(),rf,af,nf,!0),sf=tf(`Flowers far`,function(){let e=[-1,0,0,1,0,0,0,1,0],t=[0,0,0,0,0,0],n=[0,1,2,3,4,5,3,5,6,3,6,7,3,7,8];for(let n=0;n<6;n++){let r=(n+.5)/6*Math.PI*2;e.push(Math.cos(r)*1.1,Math.sin(r)*1.1,0),t.push(1,0)}return ef(e,t,n)}(),new O(yd,4),new O(bd,4),vd,!1),cf=1.2,lf=new R(1e6,0,0),uf=!0,df=new Map,ff=300;function pf(e,t){yd[e*4]=t;let n=sf.geometry.getAttribute(`aRoot`);n.needsUpdate=!0,lf.set(1e6,0,0)}function mf(e,t,n,r){let i=-1,a=n;for(let n=0;n<sf.count;n++){let o=_d[n],s=Math.abs(o.x-e)>a?9:Math.hypot(o.x-e,o.z-t);s<a&&!df.has(n)&&r(o.x,o.z,o.seed)&&(a=s,i=n)}return i}function hf(e){return _d[e]}function gf(e){for(let[t,n]of df)n>e?df.set(t,n-e):(df.delete(t),pf(t,_d[t].x))}var _f=3,vf=Tc.texture(`assets/textures/field/life.webp`);vf.colorSpace=mt,vf.flipY=!1;var yf={uLife:{value:vf}},bf=[[-5.2,9.6,1,0],[-5.2,6.6,.9,4],[5.6,7.6,1,1],[6.8,4.7,1,0],[9.6,4.3,.9,2],[7,12.4,1.1,2],[-8.4,13.6,1.1,4],[-8.2,-7.4,1.2,2],[-11.6,-3,1.1,1],[6.6,-8.4,1.2,0],[9.9,-6.6,1.1,4],[4.2,-12.4,1.2,1],[-14.8,1.6,1.3,0],[-14,9.4,1.3,1],[17.8,-1.9,1.3,1],[-14.6,-3.4,1.3,_f],[10.4,-15.6,1.3,_f]];function xf(e,t,n,r){let i=t*6.2832,a=(Math.cos(e)+.16*Math.cos(2*e+i)+.05*Math.cos(3*e+i*2))*r,o=.84*Math.sin(e)+.16*Math.sin(2*e+i*1.7)+.05*Math.sin(3*e+i*.6),s=Math.cos(i*3),c=Math.sin(i*3);return[(a*s-o*c)*n,(a*c+o*s)*n]}var Sf=[],Cf=(e,t)=>(e*.618034+t*.7548777+.137)%1;bf.forEach(([e,t,n,r],i)=>{let a=function(e,t){let n=0,r=1e9;for(let i=0;i<vd>>1;i++){let a=_d[i],o=Math.hypot(a.x-e,a.z-t);o<r&&a.kind!==ud&&(r=o,n=i)}let i=_d[n];return{root:[i.x,i.z,i.seed,i.kind],form:[i.clear,i.size,i.turn,i.hue],x:i.x,z:i.z}}(e,t),o=i%2==0?1:-1,s=function(e,t,n,r,i){let a=i,o=-9;for(let s=0;s<24;s++){let c=(i+s*.381966)%1,[l,u]=xf(0,c,n,r),d=9;for(let i=0;i<20;i++){let[a,o]=xf(i/20*Math.PI*2,c,n,r),s=e+a-l,f=t+o-u;for(let e of bu)d=Math.min(d,Math.hypot(s-e.x,f-e.z)-.95);for(let e of xu)d=Math.min(d,Math.hypot(s-e.x,f-e.z)-e.r-.2)}if(d>o&&(o=d,a=c),d>0)break}return a}(a.x,a.z,n,o,Cf(i,1));Sf.push({home:[a.x,a.z,0,s],way:[n,7+n*(4.6+2.4*Cf(i,2)),o*(.08+.024*Cf(i,3)),r],seat:a.root,form:a.form})});var wf=[...Sf.filter((e,t)=>t%2==0),...Sf.filter((e,t)=>t%2==1)],Tf=wf.length,Ef={...tu,...yf},ep=`
attribute vec4 aHome;  // middle of the round xz, height, seed
attribute vec4 aWay;   // radius, seconds for a lap, way round and wing size, colours
attribute vec4 aSeat;  // the flower it visits, as BLOOM's root
attribute vec4 aSeatForm; // and form
vec2 turned(vec2 q) { float a = aHome.w * 18.8496, c = cos(a), n = sin(a); return vec2(q.x * c - q.y * n, q.x * n + q.y * c); }
vec2 roundAt(float u) {
    float s = aHome.w * 6.2832, way = sign(aWay.z);
    return turned(vec2((cos(u) + 0.16 * cos(2.0 * u + s) + 0.05 * cos(3.0 * u + s * 2.0)) * way, 0.84 * sin(u) + 0.16 * sin(2.0 * u + s * 1.7) + 0.05 * sin(3.0 * u + s * 0.6))) * aWay.x;
}
/** Which way the round runs there. Its length never comes near zero. */
vec2 headingAt(float u) {
    float s = aHome.w * 6.2832, way = sign(aWay.z);
    return normalize(turned(vec2((-sin(u) - 0.32 * sin(2.0 * u + s) - 0.15 * sin(3.0 * u + s * 2.0)) * way, 0.84 * cos(u) + 0.32 * cos(2.0 * u + s * 1.7) + 0.15 * cos(3.0 * u + s * 0.6))));
}
/** Seconds since it appeared; negative before. */
float bornAt() { return wakeAge(aHome.xy) - 1.1 - fract(aHome.w * 7.3) * 1.9; }
/** ahead, up: the way it faces. beat: phase of the wings. calm: 1 gliding. sit: 1 on a flower. */
void flight(float t, out vec3 at, out vec3 ahead, out vec3 up, out float beat, out float calm, out float sit) {
    // It rests for a third of each lap, then eases off and back on.
    float seed = aHome.w, s = seed * 6.2832, lap = aWay.y, k = fract(t / lap + seed * 3.7), f = 0.34, e = clamp((k - f) / (1.0 - f), 0.0, 1.0);
    float u = 6.2832 * e * e * e * (e * (e * 6.0 - 15.0) + 10.0), pace = 6.2832 * 30.0 * e * e * (1.0 - e) * (1.0 - e) / ((1.0 - f) * lap);
    sit = 1.0 - smoothstep(0.02, 0.30, pace * aWay.x);
    vec2 way = headingAt(u), lean, q = roundAt(u) - roundAt(0.0); vec3 base, cov; float high, age; up = vec3(0.0, 1.0, 0.0);
    bool grows = stand(aSeat, aSeatForm, base, lean, high, age, cov);
    vec3 head = grows ? stemAt(base, lean, high, 1.0) : vec3(aSeat.x, 0.8, aSeat.y), face = grows ? faceAt(aSeat, aSeatForm, lean) : up;
    // Once it is off, the flower's nodding no longer carries it.
    head.xz = mix(aSeat.xy, head.xz, sit);
    up = normalize(mix(up, face, sit * 0.75));
    // It keeps low over the bed.
    at = head + face * (0.012 + 0.10 * abs(aWay.z)) + vec3(q.x, (1.0 - cos(u)) * (0.24 + 0.08 * sin(2.0 * u + s)), q.y);
    float climb = sin(u) * 0.24 * pace;
    // Startled by whoever walks up, it swerves away, low over the grass.
    vec2 off = at.xz - uWalker.xz; float d = length(off), shy = smoothstep(2.0, 0.4, d);
    at.xz += off / max(d, 0.08) * 1.1 * shy; at.y += 0.25 * shy; sit *= 1.0 - smoothstep(0.0, 0.25, shy);
    beat = t * 6.2832 * (3.5 + 1.3 * fract(seed * 5.1)) + 0.8 * sin(t * 0.7 + s);
    calm = smoothstep(0.62, 0.90, sin(t * (0.75 + 0.5 * fract(seed * 9.7)) + s * 3.0)) * (1.0 - shy);
    float busy = (1.0 - calm) * (1.0 - sit);
    // The body rises as the wings come down, and the whole flight dithers.
    at.y += (-0.042 * sin(beat - 0.3) + 0.055 * sin(t * 3.1 + s * 2.0) + 0.030 * sin(t * 5.3 + s)) * busy;
    vec2 aside = vec2(-way.y, way.x); at.xz += aside * (0.060 * sin(t * 2.7 + s) + 0.030 * sin(t * 4.9 + s * 3.0)) * busy;
    // It leans into the bend.
    vec2 w0 = headingAt(u - 0.12), w1 = headingAt(u + 0.12); float bend = (w0.x * w1.y - w0.y * w1.x) / 0.24 * pace;
    up = normalize(up + vec3(aside.x, 0.0, aside.y) * clamp(bend * 0.42, -0.75, 0.75) * (1.0 - sit));
    ahead = normalize(vec3(way.x, clamp(climb * 0.45, -0.5, 0.5) * (1.0 - sit) + 0.30 * busy, way.y));
    ahead = normalize(ahead - up * dot(ahead, up) * mix(0.35, 1.0, sit));
    up = normalize(up - ahead * dot(ahead, up));
}
`,tp=`float clearOf(vec3 at) { return smoothstep(0.7, 1.9, distance(cameraPosition, at)); }
${dl}${fl}${vl}${xl}`,np=new el({uniforms:Ef,lights:!0,side:2,blending:0,vertexShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_vertex>
attribute vec3 aPart; // 0 body, 1 fore wing, 2 hind wing; side; how far it streams out in the tailed kind
uniform vec3 uSun;
${tp}
${xd}
${ep}
varying vec2 vUv;
varying vec3 vWorld;
varying float vLit;
varying float vSet;
varying float vWing;
varying float vThrough;
varying float vNew;
varying float vPulse;
void main() {
    vUv = vec2(0.0); vWorld = vec3(0.0); vLit = 1.0; vSet = aWay.w; vWing = aPart.x; vThrough = 0.0; vNew = 0.0; vPulse = 0.0;
    vec4 mvPosition = vec4(0.0); vec3 transformedNormal = vec3(0.0, 1.0, 0.0);
    float born = bornAt();
    if (born < 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    vec3 at, ahead, up; float beat, calm, sit;
    flight(uTime, at, ahead, up, beat, calm, sit);
    vec3 right = cross(ahead, up);
    float size = abs(aWay.z) * sprout(born * 1.1) * clearOf(at), s = aHome.w * 6.2832;
    vec3 q = position, n = vec3(0.0, 0.0, 1.0);
    if (aPart.x > 0.5) {
        // The tip trails the root, and the hind wing trails the fore wing, so the wing bends like paper.
        float side = aPart.y, x = abs(position.x), hind = step(1.5, aPart.x), lag = beat - x * 0.75 - hind * 0.35 + position.y * 0.25;
        float fly = 0.34 + 0.92 * cos(lag) + 0.10 * cos(2.0 * lag), glide = 0.30 + 0.05 * sin(uTime * 4.0 + s) + 0.10 * x;
        // At rest the wings open and close slowly, now and then all the way.
        float rest = 0.86 + 0.42 * sin(uTime * 1.5 + s) * (0.6 + 0.4 * sin(uTime * 0.43 + s * 2.0));
        float a = mix(mix(fly, glide, calm), rest, sit) - hind * 0.05;
        float y = position.y; if (abs(aWay.w - 3.0) < 0.5) { y -= aPart.z * 0.34; x -= aPart.z * 0.05; }
        // Fore wings sweep forward on the way down.
        y += (1.0 - hind) * x * 0.10 * sin(lag) * (1.0 - calm) * (1.0 - sit);
        q = vec3(side * x * cos(a), y, x * sin(a) + 0.02); n = vec3(-side * sin(a), 0.0, cos(a));
        vUv = uv + vec2((aWay.w > 3.5 ? 2.0 : floor(aWay.w + 0.5)) * 0.25, 0.0); // the yellow ones wear the white pattern, dyed
    } else { n = normal; q.z += 0.05 * sin(beat) * step(position.y, -0.1) * position.y * (1.0 - calm) * (1.0 - sit); }
    vec3 p = at + (right * q.x + ahead * q.y + up * q.z) * size, wn = right * n.x + ahead * n.y + up * n.z;
    float sun = dot(wn, uSun), eye = dot(wn, cameraPosition - p);
    // On the lit side the paint shows; from the other side the light glows through it.
    if (aPart.x > 0.5) { float seen = sun * sign(eye); vLit = 0.78 + 0.22 * clamp(seen * 1.6, -0.6, 1.0); vThrough = clamp(-seen, 0.0, 1.0); } else { vLit = 0.6 + 0.4 * clamp(sun, -1.0, 1.0); }
    vNew = exp(-born * 2.6) * step(uWave, 60.0); vPulse = 0.75 + 0.25 * sin(uTime * 2.1 + s);
    transformedNormal = normalize((viewMatrix * vec4(uSun, 0.0)).xyz);
    mvPosition = viewMatrix * vec4(at, 1.0);
    #include <shadowmap_vertex>
    vWorld = p;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,fragmentShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${cl}
uniform sampler2D uLife;
varying vec2 vUv;
varying vec3 vWorld;
varying float vLit;
varying float vSet;
varying float vWing;
varying float vThrough;
varying float vNew;
varying float vPulse;
void main() {
    vec3 paint = vSet < 0.5 ? vec3(0.030, 0.045, 0.12) : vSet < 1.5 ? vec3(0.10, 0.045, 0.02) : abs(vSet - 3.0) < 0.5 ? vec3(0.05, 0.26, 0.34) : vec3(0.22, 0.20, 0.19); float glow = 0.0;
    if (vWing > 0.5) { vec4 t = texture2D(uLife, vUv); paint = t.rgb * 1.18; glow = t.a; if (vSet > 3.5) { paint *= vec3(1.06, 0.80, 0.10); } }
    float light = mix(0.25, 1.0, getShadowMask()) * clamp(vLit, 0.0, 1.0);
    vec3 c = sunlit(paint, light) + paint * vThrough * 0.28;
    if (abs(vSet - 3.0) < 0.5) { c = c * 0.72 + vec3(0.10, 0.66, 0.68) * glow * glow * vPulse * 0.85; }
    c += vec3(1.1, 1.05, 0.7) * vNew * 0.9;
    gl_FragColor = vec4(graded(inHaze(c, vWorld), vWorld), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),rp=[[0,.07],[.26,.33],[.56,.6],[.82,.76],[.95,.76],[.97,.62],[.91,.42],[.87,.22],[.8,.04],[.64,-.06],[.34,-.06],[0,-.04]],ip=[[0,.05],[.3,.08],[.56,.04],[.74,-.1],[.79,-.3],[.71,-.5],[.56,-.64],[.4,-.7],[.25,-.6],[.13,-.38],[.05,-.16]];function ap(e,t){let n=e=>{let n=new Float32Array(t.length*4);return t.forEach((t,r)=>{n.set(e(t),r*4)}),new O(n,4)};e.setAttribute(`aHome`,n(e=>e.home)),e.setAttribute(`aWay`,n(e=>e.way)),e.setAttribute(`aSeat`,n(e=>e.seat)),e.setAttribute(`aSeatForm`,n(e=>e.form))}var op=function(){let e=[],t=[],n=[],r=[],i=[],a=(a,o,s,c,l)=>{let u=[],d=a.length,f=e.length/3;for(let e=0;e<d;e++){let t=a[(e+d-1)%d],n=a[e],r=a[(e+1)%d],i=a[(e+2)%d];for(let e of[0,.5])u.push([0,1].map(a=>.5*(2*n[a]+(r[a]-t[a])*e+(2*t[a]-5*n[a]+4*r[a]-i[a])*e*e+(3*n[a]-t[a]-3*r[a]+i[a])*e*e*e)))}let p=(i,a,u)=>{e.push(i*s,a,0),t.push(0,0,1),r.push(o,s,u),n.push((i+.03)/1.06*.25,(1-(a-c)/1.06)*.25+l)};p(0,0,0);let m=u.length;for(let e of[.52,1])for(let[t,n]of u)p(t*e,n*e,o===2?Math.exp(-(((t-.46)/.13)**2))*N.smoothstep(-n,.45,.7)*e:0);for(let e=0;e<m;e++){let t=f+1+e,n=f+1+(e+1)%m;i.push(f,t,n,t,t+m,n,n,t+m,n+m)}};for(let e of[-1,1])a(ip,2,e,-.9,.25),a(rp,1,e,-.17,0);let o=[[-.5,.008],[-.36,.04],[-.16,.046],[-.06,.036],[.06,.066],[.17,.046],[.21,.05],[.27,.01]],s=e.length/3;for(let[i,a]of o)for(let o=0;o<6;o++){let s=o/6*Math.PI*2,c=Math.cos(s),l=Math.sin(s);e.push(c*a,i,l*a),t.push(c,0,l),n.push(0,0),r.push(0,0,0)}for(let e=0;e+1<o.length;e++)for(let t=0;t<6;t++){let n=s+e*6+t,r=s+e*6+(t+1)%6;i.push(n,r,n+6,r,r+6,n+6)}for(let a of[-1,1]){let o=e.length/3;for(let[i,o,s,c]of[[.02,.24,.03,.007],[.09,.42,.1,.006],[.17,.56,.13,.008],[.2,.6,.13,.02],[.22,.63,.13,.004]])for(let l of[-1,1])e.push(a*(i+l*c*.8),o-l*c*.5,s),t.push(0,0,1),n.push(0,0),r.push(0,0,0);for(let e=0;e<4;e++){let t=o+e*2;i.push(t,t+1,t+2,t+2,t+1,t+3)}}let c=new I;return c.setAttribute(`position`,new ct(new Float32Array(e),3)),c.setAttribute(`normal`,new ct(new Float32Array(t),3)),c.setAttribute(`uv`,new ct(new Float32Array(n),2)),c.setAttribute(`aPart`,new ct(new Float32Array(r),3)),c.setIndex(i),c}();ap(op,wf);var sp=new on(op,np,Tf);sp.name=`Butterflies`,sp.frustumCulled=!1,sp.receiveShadow=!0,yc.add(sp);var cp=0,lp=1,up=2,dp=[],fp=[];wf.forEach((e,t)=>{let n=(n,r)=>{dp.push(e),fp.push(n,(r*.618034+t*.37)%1,(r*.7548777+t*.21)%1,(r*.5698403+t*.53)%1)};n(cp,0);for(let e=1;e<5;e++)n(lp,e);if(e.way[3]===_f)for(let e=0;e<11;e++)n(up,e)});var pp=new gt(1,1);ap(pp,dp),pp.setAttribute(`aGlint`,new O(new Float32Array(fp),4));var mp=new on(pp,new el({uniforms:Ef,transparent:!0,depthWrite:!1,blending:1,premultipliedAlpha:!0,vertexShader:`
attribute vec4 aGlint; // kind, three random numbers
uniform vec3 uSun;
${tp}
${xd}
${ep}
varying vec2 vAt;
varying vec3 vGlow;
void main() {
    vAt = position.xy * 2.0; vGlow = vec3(0.0); gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    float born = bornAt(), kind = aGlint.x, now = uTime, size, power, spin = (aGlint.y - 0.5) * 0.6; vec3 r = aGlint.yzw * 2.0 - 1.0;
    if (kind < 1.5 && (born < -0.25 || born > 1.1 || uWave > 60.0)) return;
    if (kind > 1.5 && born < 0.4) return;
    float life = 1.0 + 0.7 * aGlint.z, age = mod(uTime + aGlint.y * life, life);
    if (kind > 1.5) { now = uTime - age; }
    vec3 at, ahead, up; float beat, calm, sit;
    flight(now, at, ahead, up, beat, calm, sit);
    if (kind < 0.5) { float t = born + 0.25; size = 0.54 * smoothstep(0.0, 0.22, t) * smoothstep(0.95, 0.25, t); power = 1.5; spin += born * 0.9; }
    else if (kind < 1.5) { float t = max(0.0, born + 0.05); at += normalize(r + vec3(0.0, 0.3, 0.0)) * 0.42 * (1.0 - exp(-t * 3.6)) - vec3(0.0, 0.16 * t * t, 0.0); size = 0.15 * smoothstep(0.0, 0.10, t) * smoothstep(1.0, 0.35, t); power = 1.3; }
    else {
        float t = age / life; at += r * vec3(0.05, 0.03, 0.05) - ahead * 0.05 + vec3(0.05 * age, -0.10 * age - 0.05 * age * age, 0.02 * age);
        // Each flares once or twice on the way down.
        size = 0.085 * (0.6 + 0.6 * aGlint.w) * smoothstep(0.0, 0.12, t) * smoothstep(1.0, 0.45, t); power = 0.55 + 0.75 * pow(0.5 + 0.5 * sin(age * 11.0 + aGlint.w * 40.0), 3.0);
    }
    size *= clearOf(at);
    vGlow = (kind > 1.5 || abs(aWay.w - 3.0) < 0.5 ? vec3(0.45, 0.98, 1.0) : vec3(1.0, 0.92, 0.60)) * power;
    vec4 view = viewMatrix * vec4(at, 1.0); float c = cos(spin), s = sin(spin);
    view.xy += mat2(c, s, -s, c) * position.xy * size;
    gl_Position = projectionMatrix * view;
}`,fragmentShader:`
varying vec2 vAt;
varying vec3 vGlow;
void main() {
    // Four fine rays and a small hot heart.
    vec2 q = clamp(1.0 - abs(vAt), 0.0, 1.0); float d = length(vAt);
    float star = pow(q.x, 14.0) * pow(q.y, 1.8) + pow(q.y, 14.0) * pow(q.x, 1.8), heart = pow(max(0.0, 1.0 - d * 2.2), 2.0), halo = pow(max(0.0, 1.0 - d), 3.0) * 0.22;
    gl_FragColor = vec4(vGlow * (star * 1.3 + halo) + (vGlow * 0.4 + 0.6) * heart * 1.6, 0.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),dp.length);mp.name=`Butterfly glitter`,mp.frustumCulled=!1,mp.renderOrder=6,yc.add(mp);var hp=Math.ceil(Tf/2),gp=dp.findIndex(e=>e===wf[hp]),_p=Math.PI/180,vp=3.82;function yp(e,t){return tm.indexOf(e)*.13+Sp(t,13,40)*.1}function bp(e,t){let n=Math.imul(e*374761393+t*668265263,0x4bf19f61);return((n^n>>>15)>>>0)/4294967296}function xp(e,t){let n=Math.imul(e*374761393+t*668265263,0x4bf19f61);return n=Math.imul(n^n>>>13,0x41c64e6d),(((n=Math.imul(n^n>>>16,0x4bf19f61))^n>>>15)>>>0)/4294967296}function Sp(e,t,n){let r=(e/360%1+1)%1*t,i=Math.floor(r),a=r-i,o=a*a*(3-2*a);return bp(i%t,n)*(1-o)+bp((i+1)%t,n)*o}var Cp=[],wp=[],Tp=[],Ep=[];function em(e,t,n,r,i,a,o,s,c,l){Cp.push(e,t,n),wp.push(r,i,a),Tp.push(o,s,c,l)}var tm=[{r:262,low:14,high:40,deep:26,row:1},{r:306,low:18,high:60,deep:28,row:5},{r:344,low:20,high:84,deep:24,row:9}];function nm(e,t){let n=Sp(t,9,e.row),r=Sp(t,23,e.row+1),i=Sp(t,61,e.row+2),a=Sp(t,131,e.row+3),o=Math.min(1,Math.max(0,n*1.25-.14))*.62+r*.26+i*.09+a*.03,s=Math.abs((t+2+540)%360-180),c=Math.min(1,Math.max(0,(s-3)/13));return(e.low+(e.high-e.low)*o)*(.34+.66*c*c*(3-2*c))}var rm=[-1.1,-1,-.72,-.46,-.24,-.08,0,.12,.4];function im(e,t,n){if(n<-1)return{r:im(e,t,-1).r,y:-36};let r=(Sp(t+n*3,47,e.row+6)-.5)*2,i=Math.abs(n),a=(Sp(t,17,e.row+4)-.5)*16,o=n===-1||n>=0?0:(function(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(bp(n,r)*(1-o)+bp(n+1,r)*o)*(1-s)+(bp(n,r+1)*(1-o)+bp(n+1,r+1)*o)*s}(t*.9+e.row*31,n*4+50)-.5)*7*Math.sin(Math.PI*i);return{r:e.r+a+n*e.deep*(1+.35*r*Math.sin(Math.PI*Math.min(1,i))),y:-8+(nm(e,t)+8)*(n<0?(1-i)**1.35:1-i)+o}}function am(e,t){let n=-8;for(let r of tm){let i=(t-r.r)/r.deep;i>-1&&i<.4&&(n=Math.max(n,im(r,e,i).y))}return n}var om=[];function sm(e,t,n,r,i,a){let o=.55+.08*bp(i,2),s=r+24,c=n/t/_p*a,l=(a,l,u,d,f,p)=>{(function(e,t,n,r){for(let t of[-1,0,1])if(e.h<am(e.az,e.r+t*e.d)+Math.max(12,e.w*1.3))return;for(let t of tm)for(let n of[-1,0,1])if(t.r<e.r&&(e.h-3)/e.r<(nm(t,e.az+n*e.w/e.r/_p)-3)/t.r+.04)return;let i=[0,.2,.42,.63,.82,.945,1],a=[1.16,1.07,1,.955,.965,1.03,1],o=Math.sin(e.az*_p)*e.r,s=-Math.cos(e.az*_p)*e.r,c=Math.cos(e.az*_p),l=Math.sin(e.az*_p),u=[],d=[],f=[],p=bp(t,3)*6.283;for(let n=0;n<i.length;n++){let r=[],m=[],h=[];for(let u=0;u<13;u++){let d=(u+(bp(u,t)-.5)*.7)/13*Math.PI*2+p,f=(bp(u,t+7)-.5)*.34,g=(bp(u*7+n,t+11)-.5)*.09,_=a[n]*(1+f*(n<5?1:.75)+g),v=Math.cos(d)*e.w*_,y=Math.sin(d)*e.d*_;r.push(o+c*v-l*y),h.push(s+l*v+c*y),m.push(-10+(e.h+10)*i[n]+(n===0||n>4?0:(bp(u*5+n,t+17)-.5)*e.h*.1)+(n>4?(bp(u,t+23)-.5)*e.h*.055:0))}u.push(r),d.push(m),f.push(h)}let m=[];for(let i=0;i<13;i++){let a=u[1][i],o=f[1][i],s=Math.hypot(a,o),c=am(Math.atan2(a,-o)/_p,s);m.push(c),s<e.r&&bp(i,t+53)>.35&&om.push({x:a*(1-3/s),y:c-.8,z:o*(1-3/s),size:4.5+4*bp(i,t+59),seed:bp(i,t+61),late:n,sunk:r})}let h=e=>10+m[e],g=(e,t,i,a,o,s,c,l,u,d,f,p,m)=>{let h=a-e,g=o-t,_=s-i,v=c-e,y=l-t,b=u-i,x=g*b-_*y,S=_*v-h*b,C=h*y-g*v,w=Math.max(1e-6,Math.hypot(x,S,C)),T=Cp.length/3;em(e,t,i,x/w,S/w,C/w,d,m,n,r),em(a,o,s,x/w,S/w,C/w,f,m,n,r),em(c,l,u,x/w,S/w,C/w,p,m,n,r),Ep.push(T,T+1,T+2)};for(let e=0;e+1<i.length;e++)for(let n=0;n<13;n++){let r=(n+1)%13,i=t+n*.37;bp(n+e*3,t+29)>.5?(g(u[e][n],d[e][n],f[e][n],u[e+1][n],d[e+1][n],f[e+1][n],u[e][r],d[e][r],f[e][r],h(n),h(n),h(r),i),g(u[e][r],d[e][r],f[e][r],u[e+1][n],d[e+1][n],f[e+1][n],u[e+1][r],d[e+1][r],f[e+1][r],h(r),h(n),h(r),i)):(g(u[e][n],d[e][n],f[e][n],u[e+1][n],d[e+1][n],f[e+1][n],u[e+1][r],d[e+1][r],f[e+1][r],h(n),h(n),h(r),i),g(u[e][n],d[e][n],f[e][n],u[e+1][r],d[e+1][r],f[e+1][r],u[e][r],d[e][r],f[e][r],h(n),h(r),h(r),i))}let _=i.length-1,v=e.h+1.4;for(let e=0;e<13;e++){let i=(e+1)%13;if(g(u[_][e],d[_][e],f[_][e],o,v,s,u[_][i],d[_][i],f[_][i],0,0,0,t),bp(e,t+31)>.42)for(let a=0;a<2;a++){let c=bp(e*3+a,t+37),l=.1+.35*bp(e*3+a,t+41),p=u[_][e]+(u[_][i]-u[_][e])*c,m=f[_][e]+(f[_][i]-f[_][e])*c,h=d[_][e]+(d[_][i]-d[_][e])*c;om.push({x:p+(o-p)*l,y:h+(v-h)*l-.4,z:m+(s-m)*l,size:3.4+4.2*bp(e*3+a,t+43),seed:bp(e*3+a,t+47),late:n,sunk:r})}}})({az:e+c*a,r:t-n*l,w:n*u,d:n*d,h:r*f},i+p,o,s)};l(-.42,0,.56,.5,1,0),l(.16,.1,.46,.46,.9+.05*bp(i,5),1),l(.68,.02,.42,.44,.76+.08*bp(i,6),2),l(1.14,.3,.3,.32,.55,3),l(1.52,.42,.22,.24,.33,4),l(-1.16,.16,.15,.17,.72+.14*bp(i,7),5),l(-1.42,.3,.18,.2,.36,6),l(-.1,.62,.2,.18,.28,7)}(function(){let e=rm;for(let t of tm){let n=Cp.length/3,r=[],i=[],a=[];for(let n=0;n<288;n++){let o=n/288*360;for(let n of e){let e=im(t,o,n);i.push(Math.sin(o*_p)*e.r),a.push(-Math.cos(o*_p)*e.r),r.push(e.y)}}let o=e.length;for(let e=0;e<288;e++)for(let s=0;s<o;s++){let c=(e,t)=>(e+288)%288*o+Math.min(o-1,Math.max(0,t)),l=c(e-1,s),u=c(e+1,s),d=c(e,s-1),f=c(e,s+1),p=c(e,s),m=i[u]-i[l],h=r[u]-r[l],g=a[u]-a[l],_=i[d]-i[f],v=r[d]-r[f],y=a[d]-a[f],b=h*y-g*v,x=g*_-m*y,S=m*v-h*_,C=Math.hypot(b,x,S)*(x<0?-1:1);if(b/=C,x/=C,S/=C,em(i[p],r[p],a[p],b,x,S,0,t.row,yp(t,e/288*360),r[p]+14),s+1<o){let t=n+p,r=n+c(e+1,s);Ep.push(t,r,t+1,r,r+1,t+1)}}}})(),sm(13.5,292,36,74,100,1),sm(-4.5,352,20,38,110,-1),sm(-41,318,32,66,120,1),sm(47,326,26,50,130,-1),sm(81,296,32,60,140,1),sm(108,340,44,74,150,-1),sm(164,304,30,66,160,-1),sm(196,341,32,74,170,1),sm(-84,300,34,66,180,-1),sm(-112,346,28,48,190,1),sm(-141,322,32,58,200,1);for(let e=0;e<44;e++){let t=tm[xp(e,67)>.4?0:1],n=(e+xp(e,61)*.9)/44*360,r=3+Math.floor(xp(e,71)*3),i=4+Math.floor(xp(e,73)*9);for(let a=0;a<i;a++){let i=xp(e*16+a,79)-xp(e*16+a,83),o=n+i*5.5,s=xp(e*16+a,89),c=im(t,o,rm[r]),l=im(t,o,rm[r+1]),u=c.r+(l.r-c.r)*s;om.push({x:Math.sin(o*_p)*u,y:c.y+(l.y-c.y)*s-.6,z:-Math.cos(o*_p)*u,size:(4.2+4.4*xp(e*16+a,97))*(1.1-.4*Math.abs(i)),seed:xp(e*16+a,101),late:yp(t,o),sunk:nm(t,o)+14})}}var cm={uTime:tu.uTime,uWave:ul.uWave,uSun:H.uSun,uSunTint:H.uSunTint,uShade:H.uShade,uHaze:H.uHaze,uMist:H.uMist},lm=`
float around(float az, float fine, float drift, float other) {
    float n = noise2(vec2(az * fine + drift, other)), k = smoothstep(2.4, 3.0, abs(az));
    return k > 0.0 ? mix(n, noise2(vec2((az < 0.0 ? az + 6.2831853 : az) * fine + drift, other)), k) : n;
}
`,um=lm+`
uniform vec3 uMist;
uniform float uTime;
vec3 farAir(vec3 c, vec3 world, float born) {
    vec3 ray = world - cameraPosition; float d = length(ray), toward = pow(max(0.0, dot(ray / d, uSun)), 5.0);
    vec3 blue = vec3(0.150, 0.440, 0.670) + vec3(0.30, 0.22, 0.10) * toward;
    c = mix(c, blue, mix(0.34, 0.80, smoothstep(235.0, 365.0, d)) + 0.10 * toward);
    float az = atan(ray.x, -ray.z), roll = around(az, 9.0, uTime * 0.020, d * 0.03) * 0.65 + around(az, 26.0, -uTime * 0.035, d * 0.05 + world.y * 0.10) * 0.35;
    float deep = exp(-max(0.0, world.y - 4.0 - 14.0 * roll) / 15.0);
    c = mix(c, uMist + vec3(0.30, 0.22, 0.10) * toward, clamp(deep * mix(0.92, 1.0, smoothstep(250.0, 340.0, d)), 0.0, 1.0));
    return mix(uMist, c, born);
}
`,dm=`
uniform float uWave;
/** 0 before the spot starts to rise, 1 when it stands. */
float risen(float late) { float t = clamp((uWave - ${2.75.toFixed(2)} - late) / ${.65.toFixed(2)}, 0.0, 1.0); return 1.0 - (1.0 - t) * (1.0 - t) * (1.0 - t); }
`,fm=new I;fm.setAttribute(`position`,new ct(new Float32Array(Cp),3)),fm.setAttribute(`normal`,new ct(new Float32Array(wp),3)),fm.setAttribute(`aLook`,new ct(new Float32Array(Tp),4)),fm.setIndex(Ep);var pm=new A(fm,new el({uniforms:cm,side:0,vertexShader:`
attribute vec4 aLook;
${dm}
varying vec3 vWorld;
varying vec3 vUp;
varying vec2 vKind;
varying float vBorn;
varying float vHigh;
void main() {
    float up = risen(aLook.z); vBorn = up; vKind = aLook.xy; vUp = normal; vHigh = position.y;
    vWorld = position - vec3(0.0, (1.0 - up) * aLook.w, 0.0);
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}`,fragmentShader:`
${dl}
${cl}
${um}
varying vec3 vWorld;
varying vec3 vUp;
varying vec2 vKind;
varying float vBorn;
varying float vHigh;
void main() {
    vec3 n = normalize(vUp), c; float sun = dot(n, uSun);
    if (vKind.x > 0.5) {
        // Rock: long downward strokes of a dry brush over each flat face.
        float along = dot(vWorld.xz, normalize(vec2(-n.z, n.x) + 0.0001)), stroke = noise2(vec2(along * 0.55 + vKind.y * 9.0, vHigh * 0.045)), dry = noise2(vec2(along * 1.7 + vKind.y * 5.0, vHigh * 0.11));
        float light = smoothstep(-0.05, 0.42, sun + (stroke - 0.5) * 0.30 + (dry - 0.5) * 0.16);
        c = sunlit(mix(vec3(0.300, 0.360, 0.420), vec3(0.560, 0.590, 0.580), stroke * 0.6 + dry * 0.4), light);
        // Neighbouring faces differ in the shade too, by the light of the open sky to one side.
        c *= mix(0.92 + 0.42 * dot(n, vec3(0.535, 0.0, 0.845)) + 0.12 * n.y, 1.0, light * 0.7);
    } else {
        // Turf with darker woods in the folds.
        float r = length(vWorld.xz), a = atan(vWorld.x, -vWorld.z), wood = smoothstep(0.50, 0.58, around(a, r * 0.030, 0.0, vHigh * 0.11 + r) * 0.55 + around(a, r * 0.10, 0.0, vHigh * 0.24 + 5.0) * 0.30 + around(a, r * 0.42, 0.0, vHigh * 0.6) * 0.15);
        c = sunlit(mix(vec3(0.360, 0.600, 0.110), vec3(0.120, 0.360, 0.120), wood), smoothstep(-0.10, 0.62, sun));
    }
    // Mist gathers where a wall stands on the ground. Rock carries the height of that line, plus ten, in vKind.x.
    if (vKind.x > 0.5) c = mix(c, uMist, exp(-max(0.0, vHigh - vKind.x + 10.0) / 8.0) * 0.80);
    gl_FragColor = vec4(graded(farAir(c, vWorld, vBorn), vWorld), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}));pm.name=`Far country`,pm.frustumCulled=!1,yc.add(pm);var mm=om.filter((e,t)=>t%2==0).concat(om.filter((e,t)=>t%2==1)),hm=new gt(1,1);hm.translate(0,.5,0);var gm=new Float32Array(om.length*4),_m=new Float32Array(om.length*4);mm.forEach((e,t)=>{gm.set([e.x,e.y,e.z,e.size],t*4),_m.set([e.seed,e.late,e.sunk,0],t*4)}),hm.setAttribute(`aSpot`,new O(gm,4)),hm.setAttribute(`aWay`,new O(_m,4));var vm=new on(hm,new el({uniforms:cm,side:2,alphaToCoverage:!0,vertexShader:`
attribute vec4 aSpot;
attribute vec4 aWay;
${dm}
varying vec2 vUv;
varying vec3 vWorld;
varying vec4 vWay;
varying float vBorn;
void main() {
    float up = risen(aWay.y); vBorn = up; vWay = aWay; vUv = vec2(position.x, position.y);
    vec2 to = normalize(cameraPosition.xz - aSpot.xz); vec3 foot = aSpot.xyz - vec3(0.0, (1.0 - up) * aWay.z, 0.0);
    vWorld = foot + (vec3(to.y, 0.0, -to.x) * position.x * (aWay.x > 0.72 ? 0.62 : 1.05) + vec3(0.0, position.y, 0.0)) * aSpot.w;
    gl_Position = up <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}`,fragmentShader:`
${dl}
${cl}
${um}
varying vec2 vUv;
varying vec3 vWorld;
varying vec4 vWay;
varying float vBorn;
void main() {
    float s = vWay.x * 57.0, d = 9.0, light = 0.0; vec2 p = vUv;
    if (vWay.x > 0.72) {
        // A fir: a narrow cone with drooping tiers.
        float tier = fract(p.y * 4.5 + 0.2); d = abs(p.x) - (1.0 - p.y) * (0.30 + 0.20 * (1.0 - tier)); d = max(d, 0.08 - p.y);
        light = clamp(0.5 - p.x * 1.6 + (tier - 0.5) * 0.5, 0.0, 1.0);
    } else {
        for (int i = 0; i < 6; i++) {
            // One broad head with smaller ones round it, over a short trunk.
            float k = float(i), a = k * 1.7 + s, b = hash1(vec2(k, s + 3.0)), out1 = i == 0 ? 0.0 : 0.17 + 0.08 * b;
            vec2 o = vec2(cos(a) * out1 * 1.15, 0.55 + sin(a) * out1), q = p - o; float r = i == 0 ? 0.27 : 0.15 + 0.07 * hash1(vec2(s + k, 5.0)), e = length(q) - r;
            if (e < d) { d = e; light = clamp(0.52 + dot(q / r, vec2(-0.42, 0.60)), 0.0, 1.0); }
        }
    }
    d += (noise2(p * 17.0 + s) - 0.5) * 0.10;
    d = min(d, max(abs(p.x) - 0.035, p.y - 0.4));
    float a = clamp(0.5 - d / max(fwidth(d), 0.001), 0.0, 1.0);
    if (a < 0.2) discard;
    vec3 c = sunlit(mix(vec3(0.100, 0.320, 0.130), vec3(0.260, 0.540, 0.140), light), smoothstep(0.25, 0.75, light));
    gl_FragColor = vec4(graded(farAir(c, vWorld, vBorn), vWorld), a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),om.length),ym=new ue;for(let e=0;e<om.length;e++)vm.setMatrixAt(e,ym);vm.name=`Far trees`,vm.frustumCulled=!1,yc.add(vm);var bm=function(){let e=[],t=[],n=[],r=(r,i,a,o,s,c,l,u)=>{let d=e.length/3,f=[0,.3,.62,1];for(let p=0;p<=o;p++){let m=p/o,h=i+(a-i)*m,g=Math.sin(h*_p)*r,_=-Math.cos(h*_p)*r,v=r<232?_l(g,_):s,y=u?1:Math.sin(Math.PI*m);if(f.forEach((n,r)=>{e.push(g,v-.5+n*c,_),t.push([0,1,.62,0][r]*l*y,n)}),p<o)for(let e=0;e<3;e++){let t=d+p*4+e;n.push(t,t+1,t+4,t+4,t+1,t+5)}}};r(326,0,360,96,2,44,.75,!0),r(284,0,360,96,0,36,.7,!0),r(236,0,360,96,-2,30,.8,!0),r(176,-16,14,16,0,12,.55,!1),r(128,-11,12,14,0,8,.45,!1),r(170,164,197,16,0,12,.5,!1),r(150,60,104,18,0,9,.45,!1),r(150,-112,-66,18,0,9,.45,!1);let i=new I;return i.setAttribute(`position`,new ct(new Float32Array(e),3)),i.setAttribute(`aSoft`,new ct(new Float32Array(t),2)),i.setIndex(n),new A(i,new el({uniforms:cm,transparent:!0,depthWrite:!1,side:2,vertexShader:`
attribute vec2 aSoft;
varying vec3 vWorld;
varying vec2 vSoft;
void main() { vWorld = position; vSoft = aSoft; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`
uniform float uWave;
uniform float uTime;
uniform vec3 uMist;
uniform vec3 uSun;
${dl}
${lm}
varying vec3 vWorld;
varying vec2 vSoft;
void main() {
    float r = length(vWorld.xz), a = atan(vWorld.x, -vWorld.z);
    // Two sheets of noise sliding past each other, drawn out sideways, eat into the top of the bank.
    float puff = around(a, r * 0.018, uTime * 0.045, vWorld.y * 0.075 + r) * 0.6 + around(a, r * 0.052, -uTime * 0.07, vWorld.y * 0.16 - r) * 0.4;
    float thick = vSoft.x * smoothstep(vSoft.y * 0.85 - 0.15, vSoft.y * 0.85 + 0.30, puff) * smoothstep(${2.75.toFixed(2)}, ${4.25.toFixed(2)}, uWave);
    if (thick < 0.004) discard;
    float toward = pow(max(0.0, dot(normalize(vWorld - cameraPosition), uSun)), 5.0);
    gl_FragColor = vec4(uMist * 1.04 + vec3(0.30, 0.22, 0.10) * toward, thick);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}))}();bm.name=`Mist`,bm.frustumCulled=!1,bm.renderOrder=-8,yc.add(bm);var xm=new el({uniforms:{...tu,...yf},transparent:!0,depthWrite:!1,side:2,blending:1,premultipliedAlpha:!0,vertexShader:`
attribute vec4 aSpot; // place in the box, 0 to 1; seed
attribute vec2 aWhat; // kind, size
uniform float uTime;
uniform vec3 uMid;
uniform vec3 uSun;
${dl}
${fl}
${vl}
varying vec2 vUv;
varying vec3 vWorld;
varying float vKind;
varying float vLit;
varying float vShow;
varying vec3 vTint;
vec3 turn(vec3 v, vec3 k, float a) { float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
void main() {
    float kind = aWhat.x, seed = aSpot.w, s = seed * 6.2832, own = fract(seed * 7.31), t = uTime;
    vKind = kind; vUv = vec2(position.x + 0.5, 0.5 - position.y); vWorld = vec3(0.0); vLit = 1.0; vShow = 0.0;
    vTint = own < 0.4 ? vec3(1.0) : own < 0.7 ? vec3(1.0, 0.95, 0.80) : vec3(1.0, 0.90, 0.52);
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    bool pollen = kind > 3.5, seedling = kind > 2.5 && !pollen;
    // Each rides the wind at its own pace, curling as it goes.
    float pace = pollen ? 0.22 + 0.20 * own : seedling ? 0.55 + 0.35 * own : 1.05 + 0.75 * own, fall = pollen ? 0.0 : seedling ? -0.05 : 0.13 + 0.10 * own;
    float curl = t * (pollen ? 0.5 + 0.5 * own : 1.1 + 0.8 * own) + s, wide = pollen ? 0.30 : seedling ? 0.16 : 0.30;
    vec3 p = aSpot.xyz * vec3(${24 .toFixed(1)}, ${6.4.toFixed(1)}, ${24 .toFixed(1)}) + vec3(0.93, 0.0, 0.37) * (pace * t + 0.5 * sin(t * 0.43 + s)) + vec3(-0.37 * cos(curl), 0.0, 0.93 * cos(curl)) * wide;
    vec2 mid = cameraPosition.xz + (uMid.xz - cameraPosition.xz) * 0.72;
    vec2 in1 = fract((p.xz - mid) / ${24 .toFixed(1)} + 0.5) - 0.5; p.xz = mid + in1 * ${24 .toFixed(1)};
    float up = fract((p.y - fall * t) / ${6.4.toFixed(1)});
    float rim = smoothstep(0.5, 0.40, max(abs(in1.x), abs(in1.y))) * smoothstep(0.0, 0.10, up) * smoothstep(1.0, 0.86, up);
    // Pollen and seeds keep low, over the grass.
    p.y = landHeight(p.xz) + 0.30 + (pollen ? up * 0.42 : seedling ? up * 0.60 : up) * ${6.4.toFixed(1)} + sin(curl) * wide * 0.8;
    float away = distance(cameraPosition, p), show = rim * smoothstep(0.9, 2.4, away) * smoothstep(0.5, 1.7, wakeAge(p.xz) - own);
    if (show < 0.01) return;
    vShow = show;
    vec3 q;
    if (pollen) {
        // It catches the sun as it turns: mostly faint, now and then a bright wink.
        float wink = pow(0.5 + 0.5 * sin(t * (1.3 + 1.6 * own) + s * 5.0), 6.0), toward = pow(max(0.0, dot(normalize(p - cameraPosition), uSun)), 2.0);
        vLit = (0.26 + 1.15 * wink) * (0.75 + 1.1 * toward); vShow = show;
        vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), over = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        q = (right * position.x + over * position.y) * aWhat.y * (0.7 + 0.8 * wink) * (1.0 + 0.05 * away);
    } else if (seedling) {
        vec3 to = normalize(vec3(cameraPosition.x - p.x, 0.0, cameraPosition.z - p.z)), side = vec3(to.z, 0.0, -to.x);
        vec3 tall = normalize(vec3(0.0, 1.0, 0.0) + side * 0.30 * sin(t * 0.9 + s) + vec3(0.93, 0.0, 0.37) * 0.22);
        q = (normalize(cross(tall, to)) * position.x + tall * (position.y - 0.2)) * aWhat.y * show;
    } else {
        // The blade spins about its length while the length itself wheels and dips.
        float yaw = t * (0.5 + 0.5 * own) * (seed > 0.5 ? 1.0 : -1.0) + s * 3.0, dip = 0.55 * sin(t * 1.3 + s * 2.0);
        vec3 along = vec3(cos(yaw) * cos(dip), sin(dip), sin(yaw) * cos(dip)), n = turn(normalize(cross(along, vec3(-sin(yaw), 0.0, cos(yaw)))), along, t * (1.4 + 1.5 * own) + s), across = cross(along, n);
        float hollow = kind > 1.5 ? 0.55 : 0.30;
        q = (across * position.x + along * position.y + n * (hollow * position.y * position.y + abs(position.x) * 0.45 * hollow)) * aWhat.y * show;
        float sun = dot(n, uSun), eye = dot(n, cameraPosition - p);
        vLit = 0.72 + 0.34 * clamp(sun * sign(eye), -0.5, 1.0);
    }
    vWorld = p + q;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}`,fragmentShader:`
${cl}
uniform sampler2D uLife;
varying vec2 vUv;
varying vec3 vWorld;
varying float vKind;
varying float vLit;
varying float vShow;
varying vec3 vTint;
void main() {
    if (vKind > 3.5) {
        vec2 p = vUv * 2.0 - 1.0, q = clamp(1.0 - abs(p), 0.0, 1.0); float d = length(p);
        float star = (pow(q.x, 16.0) * pow(q.y, 2.0) + pow(q.y, 16.0) * pow(q.x, 2.0)) * clamp(vLit - 0.4, 0.0, 1.0), dot1 = pow(max(0.0, 1.0 - d * 1.9), 2.0);
        gl_FragColor = vec4(vec3(1.0, 0.95, 0.70) * (star * 0.9 + dot1 * 1.1) * vLit * vShow, 0.0);
    } else {
        vec4 c = texture2D(uLife, vec2((floor(vKind + 0.5) + clamp(vUv.x, 0.004, 0.996)) * 0.25, (2.0 + clamp(vUv.y, 0.004, 0.996)) * 0.25));
        // White, cream and pale yellow petals.
        if (abs(vKind - 2.0) < 0.5) { c.rgb *= vTint; }
        float a = vKind > 2.5 ? c.a * 0.9 * smoothstep(0.0, 0.5, vShow) : smoothstep(0.25, 0.75, c.a);
        if (a < 0.02) discard;
        // Leaves are lit from within when the sun is behind them.
        float through = pow(max(0.0, dot(normalize(vWorld - cameraPosition), uSun)), 2.0);
        vec3 lit = inHaze(sunlit(c.rgb * (vKind > 1.5 ? 1.15 : 1.0), clamp(vLit, 0.0, 1.0)) + c.rgb * through * 0.6, vWorld);
        gl_FragColor = vec4(lit * a, a);
    }
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),Sm=[[0,12,.12,.18],[1,9,.11,.16],[2,16,.065,.095],[3,9,.12,.17],[4,84,.03,.055]],Cm=[];for(let[e,t,n,r]of Sm)for(let i=0;i<t;i++)Cm.push([(i+Math.random())/t,Math.random(),Math.random(),Math.random(),e,n+(r-n)*Math.random(),(i+.5)/t]);Cm.sort((e,t)=>e[6]-t[6]);var wm=[...Cm.filter((e,t)=>t%2==0),...Cm.filter((e,t)=>t%2==1)],Tm=wm.length,Em=new gt(1,1,2,3);Em.setAttribute(`aSpot`,new O(new Float32Array(wm.map(e=>e.slice(0,4)).flat()),4)),Em.setAttribute(`aWhat`,new O(new Float32Array(wm.map(e=>e.slice(4,6)).flat()),2));var eh=new on(Em,xm,Tm);eh.name=`Drift`,eh.frustumCulled=!1,eh.renderOrder=5,yc.add(eh);var th=tu.uTime,nh={value:0},rh=11.7*Math.PI/180,ih=2.3,ah=[],oh=!1,sh=[[0,0,0,.13],[-2.4,-.9,3.6,.52],[-3,.9,-4.4,.84],[-5.9,-1.9,7.4,.31],[-6.4,.6,-8.6,.67],[-9.8,-.4,13,.95],[-15,2,-1,.42]],ch={value:new R},lh={value:new R(1,0,0)},uh=new gt(2,1,14,2),dh=new Float32Array(28);sh.forEach((e,t)=>{dh.set(e,t*4)}),uh.setAttribute(`aBird`,new O(dh,4));var fh=new on(uh,new el({uniforms:{uTime:th,uShown:nh,uAt:ch,uGo:lh},transparent:!0,depthWrite:!1,side:2,vertexShader:`
attribute vec4 aBird;
uniform float uTime;
uniform vec3 uAt;
uniform vec3 uGo;
varying float vTip;
void main() {
    // x runs along the wings, y from the hind to the front edge. They beat for a while and then glide.
    float far = abs(position.x), s = aBird.w * 43.0, beat = smoothstep(-0.25, 0.35, sin(uTime * 0.8 + s)), phase = uTime * (8.0 + 2.0 * aBird.w) + s;
    float chord = 0.20 * pow(max(0.0, 1.0 - far), 0.55) + 0.13 * exp(-far * far * 160.0), sweep = -0.20 * smoothstep(0.35, 1.0, far) + 0.05 * smoothstep(0.0, 0.35, far);
    float lift = (0.22 + beat * 0.55 * sin(phase)) * far - (0.18 + beat * 0.30 * sin(phase - 0.9)) * far * far;
    vec3 on = normalize(uGo), across = normalize(cross(on, vec3(0.0, 1.0, 0.0)));
    float body = 1.0 + 1.2 * exp(-far * far * 400.0);
    vec3 p = across * position.x * 0.98 + on * (position.y * chord * body + sweep) + vec3(0.0, lift, 0.0);
    vec3 spot = uAt + on * aBird.x + across * aBird.z + vec3(sin(uTime * 0.5 + s) * 0.5, aBird.y + sin(uTime * 0.7 + s * 2.0) * 0.45 - beat * 0.05 * sin(phase), cos(uTime * 0.4 + s) * 0.5);
    vTip = far;
    gl_Position = projectionMatrix * viewMatrix * vec4(spot + p * (1.45 + 0.3 * aBird.w), 1.0);
}`,fragmentShader:`
uniform float uShown;
varying float vTip;
void main() {
    // Slate, already a little blue with distance; the tips are darker.
    gl_FragColor = vec4(mix(vec3(0.115, 0.190, 0.290), vec3(0.050, 0.095, 0.170), smoothstep(0.55, 0.95, vTip)), uShown * 0.9);
    if (gl_FragColor.a < 0.004) discard;
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),7);fh.name=`Birds`,fh.frustumCulled=!1,fh.renderOrder=3,fh.visible=!1,yc.add(fh);var ph={x:-8,z:-96,r:46,high:27,pace:.1},mh={turf:[-182,-3592,-35,-3593,-7,-3591,-248,-3563,-213,-3566,-167,-3567,-159,-3564,-23,-3572,18,-3574,55,-3565,-257,-3555,-240,-3558,-44,-3559,-36,-3561,17,-3561,41,-3557,-213,-3538,-181,-3539,-117,-3543,-99,-3546,-26,-3540,-25,-3544,27,-3544,-115,-3532,-51,-3530,-215,-3515,-35,-3524,-219,-3502,-29,-3512,-9,-3504,-234,-3492,-96,-3488,-19,-3492,2,-3498,-239,-3484,-232,-3481,-110,-3487,-96,-3481,-38,-3481,-111,-3467,-29,-3464,-276,-3452,-260,-3460,-248,-3459,-229,-3454,-24,-3460,-216,-3438,-296,-3426,-247,-3430,-218,-3428,-205,-3433,-307,-3413,-285,-3417,-265,-3421,-326,-3408,-288,-3403,-26,-3391,-331,-3385,-344,-3359,-342,-3347,-28,-3347,-23,-3341,-29,-3330,-337,-3320,-25,-3314,-15,-3317,-320,-3306,-22,-3310,-40,-3297,-25,-3299,-3,-3297,17,-3294,-339,-3286,-328,-3276,-315,-3269,-276,-3273,-90,-3263,-54,-3269,-242,-3253,-99,-3252,-67,-3258,-56,-3262,-362,-3242,-326,-3245,-303,-3238,-292,-3241,-267,-3241,-65,-3248,-62,-3242,-331,-3235,-285,-3234,-240,-3234,-53,-3233,-352,-3221,-269,-3216,-93,-3219,-76,-3216,-63,-3214,-338,-3211,-256,-3210,-98,-3209,-87,-3202,-340,-3198,-311,-3192,-196,-3173,-316,-3156,-128,-3161,-116,-3152,-208,-3147,-163,-3149,-111,-3145,-85,-3147,-209,-3133,-180,-3129,-162,-3137,-134,-3137,-122,-3128,-112,-3128,-295,-3114,-273,-3113,-175,-3124,-123,-3115,-95,-3119,-274,-3104,-246,-3107,-171,-3101,-149,-3103,-117,-3100,-299,-3099,-248,-3089,-120,-3089,-105,-3097,-97,-3096,-240,-3083,-221,-3076,-128,-3084,-115,-3083,-112,-3078,-93,-3082,-81,-3075,-287,-3072,-244,-3065,-123,-3072,-84,-3074,-63,-3066,-309,-3053,-76,-3061,-305,-3042,-273,-3043,-150,-3047,-310,-3035,-283,-3030,-251,-3027,-231,-3036,-134,-3028,-95,-3029,-305,-3020,-279,-3015,-230,-3015,-93,-3018,-244,-3011,-103,-3005,-305,-2999,-146,-2991,-124,-2991,-274,-2987,-252,-2981,-246,-2987,-218,-2986,-197,-2977,-113,-2982,-103,-2983,-263,-2959,-223,-2960,-209,-2956,-118,-2960,-329,-2939,-276,-2943,-270,-2943,-246,-2948,-279,-2933,-255,-2932,-228,-2929,-200,-2937,-184,-2931,-106,-2931,-246,-2921,-88,-2924,-273,-2909,-132,-2904,-112,-2907,-62,-2905,-319,-2889,-300,-2893,-252,-2898,-245,-2897,-223,-2896,-105,-2899,-104,-2885,-339,-2859,-321,-2857,-68,-2858,-62,-2857,-303,-2844,-49,-2850,-88,-2835,-76,-2835,-70,-2830,-82,-2819,-17,-2813,-300,-2801,-289,-2810,-215,-2812,-105,-2804,-86,-2808,-55,-2804,-30,-2804,-18,-2810,-221,-2798,-103,-2791,-93,-2799,-38,-2796,-13,-2792,-301,-2786,-52,-2780,-34,-2786,-333,-2765,-54,-2771,-25,-2764,-316,-2753,-388,-2738,-25,-2745,-341,-2726,-300,-2736,-65,-2733,-49,-2731,-338,-2722,-328,-2723,-22,-2725,-238,-2701,-209,-2707,-55,-2701,-340,-2696,-206,-2700,-344,-2677,-333,-2676,-304,-2676,-292,-2676,-226,-2684,-201,-2683,-54,-2685,-61,-2669,-13,-2666,-351,-2659,-339,-2656,-264,-2661,-64,-2662,-40,-2656,-25,-2656,-291,-2644,-313,-2634,-275,-2630,-259,-2632,-284,-2625,-41,-2623,-364,-2608,-353,-2604,-298,-2603,-379,-2592,-338,-2592,-314,-2598,-265,-2597,-364,-2579,-352,-2584,-39,-2583,-17,-2583,-261,-2574,-226,-2570,-52,-2572,-20,-2570,-361,-2556,-324,-2559,-311,-2553,-50,-2555,-31,-2558,-35,-2546,-42,-2527,-32,-2524,3,-2521,-14,-2502,-6,-2506,0,-2496,6,-2495,-277,-2479,3,-2475,-271,-2474,-257,-2470,-22,-2466,-7,-2468,-298,-2450,-283,-2460,-271,-2453,-5,-2461,11,-2452,-310,-2442,-278,-2444,-269,-2439,-331,-2424,-324,-2413,-301,-2419,-28,-2421,-18,-2423,15,-2418,-344,-2409,8,-2408,18,-2408,-366,-2397,-239,-2390,-218,-2392,12,-2398,-348,-2378,-336,-2384,-312,-2378,-236,-2377,-59,-2383,-348,-2372,-336,-2371,-292,-2375,-257,-2370,-218,-2370,-61,-2368,-34,-2364,-13,-2365,-1,-2374,-341,-2354,-254,-2358,-249,-2360,-226,-2360,-67,-2352,-30,-2351,-8,-2354,16,-2353,-276,-2349,-275,-2344,-28,-2340,-22,-2343,9,-2341,-288,-2327,26,-2331,-322,-2315,-263,-2322,4,-2319,15,-2317,-7,-2308,5,-2311,19,-2303,-333,-2297,-277,-2289,-32,-2297,-5,-2295,8,-2300,13,-2297,33,-2290,-16,-2278,-12,-2279,-350,-2263,-57,-2270,-44,-2268,28,-2271,-22,-2253,-2,-2250,-304,-2241,6,-2244,-375,-2226,-324,-2235,-51,-2230,-47,-2231,-27,-2228,-369,-2218,-342,-2215,-303,-2225,-57,-2221,-39,-2224,-20,-2213,-365,-2210,-310,-2200,-58,-2211,-6,-2202,-376,-2193,-322,-2196,-3,-2189,1,-2197,-5,-2184,11,-2182,25,-2182,29,-2179,-323,-2173,29,-2167,-379,-2153,-342,-2158,-317,-2158,-328,-2146,-10,-2143,-352,-2126,-335,-2133,-11,-2133,-60,-2115,-25,-2117,-299,-2106,13,-2111,-361,-2097,-334,-2095,-291,-2089,-39,-2089,-979,-2081,-944,-2078,-937,-2078,-875,-2080,-351,-2078,-341,-2084,-331,-2078,14,-2083,-1003,-2067,-988,-2063,-978,-2069,-962,-2066,-906,-2069,-893,-2067,-876,-2070,-856,-2072,-352,-2070,-349,-2070,-14,-2073,-1010,-2059,-997,-2054,-981,-2060,-906,-2058,-875,-2058,-873,-2062,-849,-2054,-827,-2051,-362,-2059,-332,-2055,-7,-2057,1,-2060,-909,-2043,-858,-2050,-826,-2039,-820,-2049,-809,-2047,-782,-2047,-342,-2047,-335,-2038,-52,-2043,-40,-2040,-16,-2042,0,-2047,-1046,-2034,-827,-2037,-328,-2027,-3,-2031,-1058,-2023,-805,-2022,-800,-2018,-786,-2020,-767,-2025,-65,-2015,-37,-2014,-1100,-2007,-1082,-2007,-758,-2001,-345,-2009,-335,-2007,-764,-1990,-748,-1994,-367,-1991,-355,-1997,-341,-1993,-334,-1991,-71,-1991,-34,-1991,-1104,-1985,-749,-1987,-713,-1987,-712,-1982,-698,-1981,-343,-1978,-72,-1982,-55,-1983,-13,-1982,-7,-1983,-668,-1967,-651,-1966,-398,-1975,-40,-1971,-33,-1974,-677,-1962,-654,-1960,-639,-1958,-622,-1951,-604,-1957,-390,-1954,-385,-1962,-341,-1957,-47,-1953,-21,-1962,-1106,-1943,-617,-1948,-599,-1949,-401,-1942,-380,-1946,-63,-1947,-42,-1944,-1118,-1932,-635,-1927,-587,-1936,-570,-1928,-555,-1926,-430,-1932,-408,-1926,-1174,-1914,-626,-1921,-616,-1920,-598,-1923,-585,-1919,-536,-1916,-401,-1922,-391,-1914,-380,-1916,-103,-1921,-1149,-1912,-579,-1912,-531,-1902,-412,-1906,-107,-1907,-80,-1908,-1191,-1890,-1171,-1892,-619,-1897,-568,-1894,-81,-1899,-1194,-1886,-134,-1876,-555,-1870,-526,-1874,-509,-1871,-440,-1873,-415,-1873,-87,-1871,-69,-1864,-1207,-1858,-520,-1852,-452,-1851,-121,-1862,-87,-1862,-503,-1841,-493,-1843,-123,-1848,-92,-1838,-1218,-1837,-450,-1833,-447,-1835,-490,-1814,-487,-1823,-461,-1819,-100,-1824,-86,-1825,-1205,-1805,-1195,-1803,-472,-1811,-106,-1803,-82,-1808,-1199,-1795,-459,-1790,-442,-1794,-435,-1791,-125,-1791,-1220,-1777,-1212,-1779,-1198,-1787,-472,-1780,-459,-1776,-438,-1779,-1217,-1769,-1211,-1764,-433,-1770,-117,-1767,-1229,-1751,-439,-1759,-92,-1754,-1235,-1744,-83,-1743,-71,-1739,-1223,-1737,-443,-1725,-432,-1736,-106,-1729,-90,-1735,-1218,-1720,-419,-1716,-1234,-1710,-477,-1705,-441,-1703,-440,-1690,-421,-1696,-134,-1690,-109,-1689,-93,-1688,-115,-1686,-98,-1665,-1257,-1660,-1248,-1651,-1222,-1654,-153,-1660,-133,-1658,-113,-1662,-1252,-1638,-1240,-1641,-1229,-1644,-468,-1643,-115,-1648,-1236,-1628,-460,-1631,-150,-1633,-142,-1626,-98,-1634,-1265,-1619,-1227,-1619,-147,-1624,-101,-1623,-85,-1601,-1248,-1591,-1214,-1595,-1203,-1590,-1232,-1584,-1223,-1578,-1179,-1585,-72,-1580,-1227,-1563,-1236,-1551,-1181,-1562,-1155,-1556,-463,-1562,-83,-1562,-52,-1555,-1189,-1544,-1178,-1541,-1155,-1543,-507,-1543,-449,-1540,-45,-1544,-1174,-1537,-533,-1529,-496,-1525,-73,-1535,-61,-1537,-47,-1535,-1169,-1520,-454,-1515,-26,-1514,-1177,-1511,-1166,-1505,-1161,-1504,-577,-1510,-511,-1506,-479,-1502,-43,-1506,-1183,-1497,-580,-1498,-571,-1490,-558,-1499,-31,-1494,-1185,-1486,-576,-1478,-469,-1486,-41,-1487,-433,-1464,-420,-1464,-54,-1470,-41,-1470,-1155,-1451,-569,-1459,-558,-1454,-550,-1459,-428,-1453,-26,-1461,-1170,-1444,-1160,-1441,-431,-1444,-28,-1448,-20,-1450,-454,-1428,-426,-1434,-41,-1432,-23,-1432,-1156,-1415,-454,-1421,-41,-1417,-36,-1425,-28,-1412,-20,-1402,-1142,-1388,-693,-1389,-460,-1399,-439,-1390,-434,-1392,-424,-1395,-2,-1388,5,-1395,15,-1388,30,-1392,-1138,-1375,-676,-1379,-424,-1386,-19,-1376,10,-1387,21,-1375,-1120,-1368,-526,-1366,-20,-1373,0,-1374,12,-1364,-701,-1362,-696,-1356,-684,-1360,-18,-1358,21,-1359,2166,-1354,-1124,-1340,-693,-1346,-9,-1344,43,-1338,50,-1343,75,-1339,99,-1340,2147,-1343,-628,-1328,49,-1329,84,-1330,96,-1326,104,-1331,2144,-1331,-689,-1323,-686,-1325,-631,-1317,-619,-1322,2,-1319,48,-1322,107,-1314,2059,-1318,2106,-1314,2168,-1314,2220,-1315,2231,-1313,2255,-1315,2272,-1313,2308,-1315,-1101,-1306,-636,-1309,-620,-1311,21,-1307,49,-1312,61,-1307,91,-1301,107,-1309,113,-1303,1886,-1303,1892,-1304,2040,-1309,2083,-1309,2272,-1301,2299,-1306,-1113,-1293,-1106,-1294,-702,-1295,-667,-1290,-653,-1294,-646,-1290,-624,-1293,17,-1298,76,-1298,119,-1289,134,-1292,1901,-1297,2036,-1288,2145,-1300,2204,-1294,2227,-1295,2248,-1294,-1099,-1284,-1085,-1276,-670,-1285,-632,-1279,-309,-1276,86,-1280,97,-1278,125,-1276,140,-1283,1882,-1281,1905,-1276,1931,-1283,2012,-1282,2046,-1287,2246,-1282,2256,-1283,2267,-1281,2340,-1280,-1088,-1264,-1053,-1269,-664,-1266,-655,-1267,-638,-1269,-604,-1264,95,-1270,117,-1267,137,-1270,1922,-1274,1959,-1267,2004,-1263,2299,-1272,2324,-1267,2356,-1263,-1084,-1250,-1067,-1259,-713,-1256,-656,-1260,-646,-1253,-628,-1257,-622,-1251,-597,-1262,-451,-1251,99,-1259,121,-1253,137,-1260,151,-1261,1879,-1261,1896,-1254,1912,-1260,1920,-1256,1936,-1258,2026,-1251,2052,-1254,2345,-1262,-1046,-1247,-1021,-1241,-777,-1249,-757,-1243,-748,-1245,-736,-1248,-723,-1250,-712,-1238,-656,-1250,-640,-1248,-633,-1242,-619,-1248,-605,-1240,-589,-1250,-568,-1241,-519,-1246,-472,-1241,-458,-1248,-406,-1238,117,-1248,145,-1244,1867,-1240,1891,-1242,1926,-1250,2003,-1240,2017,-1241,2371,-1242,-1029,-1229,-1010,-1237,-982,-1228,-806,-1233,-762,-1228,-728,-1237,-713,-1231,-629,-1228,-617,-1229,-610,-1234,-529,-1229,-494,-1226,-447,-1232,-431,-1235,-419,-1231,-403,-1232,-399,-1233,1807,-1226,1832,-1236,1859,-1236,1873,-1235,1886,-1235,1897,-1229,2008,-1235,2395,-1235,-1001,-1220,-982,-1219,-974,-1216,-961,-1219,-938,-1220,-931,-1218,-888,-1217,-823,-1216,-779,-1223,-757,-1225,-732,-1215,-652,-1225,-639,-1223,-636,-1216,-624,-1220,-601,-1216,-589,-1216,-569,-1220,-561,-1213,-535,-1223,-522,-1213,-500,-1225,-484,-1222,-456,-1224,-433,-1216,-418,-1215,98,-1213,104,-1215,114,-1220,131,-1223,138,-1220,154,-1213,1816,-1217,1899,-1223,2403,-1214,-985,-1207,-958,-1205,-949,-1202,-936,-1206,-923,-1205,-904,-1206,-881,-1204,-824,-1204,-809,-1207,-774,-1205,-741,-1209,-654,-1212,-638,-1210,-630,-1209,-620,-1201,-555,-1212,-537,-1212,-497,-1203,-481,-1210,-468,-1205,-394,-1203,-379,-1208,97,-1205,104,-1202,113,-1212,135,-1207,169,-1205,1745,-1203,-994,-1195,-984,-1191,-936,-1191,-832,-1194,-812,-1200,-750,-1200,-614,-1190,-590,-1200,-561,-1191,-516,-1195,-457,-1195,-444,-1194,-433,-1195,-415,-1193,93,-1199,101,-1188,163,-1194,1639,-1199,1661,-1190,1735,-1191,1743,-1195,1773,-1190,1818,-1196,1831,-1190,-896,-1178,-810,-1179,-770,-1186,-623,-1187,-604,-1185,-587,-1178,-544,-1176,-536,-1187,-426,-1179,-413,-1184,118,-1181,129,-1180,235,-1179,1626,-1181,1648,-1186,1701,-1181,1729,-1184,1758,-1179,1776,-1181,1816,-1180,2470,-1177,-889,-1174,-818,-1166,-618,-1165,-609,-1169,-570,-1165,-534,-1175,-429,-1174,-415,-1164,185,-1170,195,-1166,246,-1164,254,-1168,1632,-1170,1640,-1169,2480,-1172,2504,-1167,-910,-1155,-613,-1153,-610,-1162,-585,-1151,-464,-1151,-449,-1160,180,-1154,212,-1153,234,-1154,246,-1155,253,-1156,1770,-1158,1800,-1154,2490,-1158,2501,-1151,-614,-1145,-602,-1138,-584,-1150,-563,-1139,-550,-1148,-419,-1143,-408,-1141,188,-1146,213,-1144,252,-1141,1559,-1144,1571,-1150,1579,-1139,1644,-1139,1659,-1144,1678,-1147,1750,-1149,-599,-1135,-490,-1130,-486,-1135,-415,-1131,-401,-1137,-396,-1127,257,-1136,1551,-1127,1580,-1128,1610,-1125,1634,-1126,1643,-1136,1655,-1132,1670,-1128,2504,-1126,-568,-1115,-516,-1118,-503,-1121,-491,-1120,-423,-1125,-406,-1117,-392,-1118,-373,-1113,249,-1116,1515,-1115,1548,-1113,1573,-1123,1628,-1119,2511,-1123,2517,-1119,2538,-1121,-538,-1107,-513,-1106,-498,-1105,-428,-1101,-418,-1100,-409,-1106,-396,-1101,-379,-1105,230,-1107,240,-1103,1557,-1103,1570,-1103,1580,-1112,1597,-1102,1631,-1111,1642,-1106,1665,-1102,1682,-1106,-478,-1093,-463,-1090,-448,-1095,-410,-1093,-392,-1094,-385,-1089,-333,-1097,249,-1098,1497,-1089,1533,-1099,1544,-1090,1557,-1098,1604,-1090,1646,-1090,1662,-1095,2526,-1099,2548,-1099,-436,-1086,-413,-1085,-390,-1086,-382,-1085,-350,-1076,252,-1083,1510,-1085,1557,-1084,1576,-1083,2544,-1084,2555,-1077,-441,-1074,-421,-1064,-402,-1064,-395,-1067,-386,-1073,-373,-1070,1494,-1065,1586,-1075,1598,-1071,1616,-1064,1643,-1072,1658,-1070,2554,-1068,2570,-1066,-433,-1057,-420,-1056,-399,-1059,-383,-1060,249,-1051,1485,-1060,1613,-1057,1650,-1058,2572,-1057,2578,-1057,-417,-1039,247,-1048,255,-1043,1643,-1041,2606,-1038,-414,-1035,-388,-1030,-384,-1036,-374,-1029,246,-1037,252,-1030,265,-1037,1623,-1025,1644,-1035,2615,-1028,-471,-1016,-445,-1016,-431,-1014,1485,-1016,1497,-1020,1502,-1024,-467,-1009,-442,-1011,-416,-1005,245,-1005,266,-1010,286,-1003,1487,-1003,-473,-1e3,-448,-999,-432,-992,257,-988,275,-990,291,-995,306,-998,1474,-989,1479,-999,1506,-991,2624,-988,-467,-985,-452,-986,-446,-978,-429,-982,291,-979,301,-978,1465,-978,1500,-980,1518,-975,-480,-969,-466,-967,-435,-970,1508,-967,1518,-971,-452,-952,-443,-962,-421,-953,-385,-951,-369,-954,290,-954,303,-955,316,-960,325,-954,1460,-962,1490,-955,2621,-954,-493,-942,-459,-941,-449,-941,-427,-943,-416,-940,-404,-944,-380,-943,301,-945,2616,-945,-496,-936,-481,-935,-473,-930,-460,-935,-448,-927,-430,-932,-421,-927,-403,-929,-387,-932,287,-936,305,-933,1467,-928,1484,-927,-502,-925,-497,-919,-485,-918,-459,-921,-446,-919,-412,-918,295,-924,323,-916,329,-913,2626,-917,-493,-911,-477,-906,-471,-912,-451,-904,-440,-904,-436,-902,-421,-910,294,-908,308,-903,316,-907,356,-903,1462,-903,1498,-905,1501,-909,-480,-899,-473,-892,-457,-895,-447,-899,-436,-899,285,-891,291,-895,325,-896,352,-894,1463,-896,1533,-892,1564,-898,1582,-892,-494,-880,-473,-876,-451,-887,305,-883,335,-877,342,-887,1455,-885,1478,-884,1490,-877,1507,-883,1522,-877,1526,-882,1573,-880,1592,-885,2650,-879,2659,-879,-478,-870,-472,-873,304,-871,317,-867,357,-863,1465,-874,1517,-864,1529,-873,1599,-865,2655,-869,-503,-854,-477,-859,-472,-853,-460,-853,352,-856,369,-855,1469,-853,1480,-858,1548,-857,1550,-851,1566,-861,2673,-850,-509,-840,-474,-844,360,-839,363,-840,379,-843,401,-850,1495,-841,1526,-845,1593,-844,2660,-847,-529,-826,-517,-826,-499,-825,-485,-827,357,-827,364,-836,386,-832,393,-826,1496,-831,1518,-835,1534,-834,1597,-829,1604,-833,1618,-833,2659,-833,2679,-830,-531,-820,-507,-819,-488,-814,387,-822,400,-815,1479,-818,1528,-816,1542,-815,1565,-818,1585,-813,1620,-821,2634,-818,2682,-823,-555,-802,-548,-806,-528,-800,-515,-801,-501,-802,-477,-802,-468,-803,376,-804,392,-806,1476,-805,1497,-811,1505,-803,1553,-803,1588,-810,2706,-810,-627,-789,-546,-793,-526,-796,-514,-798,-505,-793,-494,-792,1472,-793,1485,-794,1513,-792,1532,-800,1558,-796,1571,-788,1622,-791,2675,-796,2714,-795,-647,-776,-633,-782,-610,-776,-532,-784,-525,-786,382,-778,388,-782,405,-785,435,-777,538,-782,564,-782,622,-775,632,-779,665,-777,1436,-787,1497,-782,1501,-776,1523,-783,1548,-778,1552,-787,1576,-779,2637,-775,2678,-781,2721,-787,-653,-772,-643,-769,-623,-765,-604,-774,-589,-763,-585,-774,-560,-773,-538,-774,-532,-765,389,-774,406,-771,506,-769,528,-766,569,-766,599,-770,606,-766,619,-772,628,-766,1486,-765,1492,-764,1516,-768,1559,-774,1629,-772,2697,-763,2711,-770,-652,-760,-640,-755,-636,-756,-625,-761,-605,-761,-550,-762,-547,-762,422,-753,446,-751,472,-757,504,-761,528,-755,539,-759,571,-755,577,-758,595,-756,605,-759,616,-761,631,-752,1530,-761,1540,-754,1581,-752,1597,-750,1616,-760,2676,-755,2698,-758,2725,-761,2726,-754,-695,-744,-664,-746,-655,-747,-648,-744,422,-744,428,-747,440,-741,457,-742,478,-745,494,-738,516,-749,530,-743,540,-747,558,-738,569,-748,585,-738,601,-748,614,-739,1490,-740,1507,-739,1529,-744,1560,-743,1571,-750,1610,-740,1678,-739,1692,-745,2707,-740,-710,-729,-696,-733,-685,-737,-652,-736,432,-737,442,-737,460,-734,474,-728,477,-729,491,-732,547,-727,553,-737,563,-735,584,-726,609,-729,620,-733,641,-737,1506,-727,1537,-732,1587,-727,1590,-729,1611,-729,1626,-731,1641,-735,1699,-733,1712,-737,2706,-736,-733,-723,-709,-719,-684,-714,-671,-722,-656,-721,418,-715,448,-722,452,-721,469,-724,479,-721,493,-723,561,-718,569,-724,617,-718,626,-723,648,-721,659,-725,1516,-723,1530,-725,1601,-723,1641,-714,1681,-721,1692,-719,2673,-723,-737,-709,-724,-708,-687,-709,-670,-712,-655,-711,-643,-704,-628,-708,426,-709,442,-701,456,-711,541,-707,624,-708,628,-702,652,-712,705,-709,1516,-709,1564,-702,1583,-706,1661,-712,1667,-704,1689,-710,1701,-704,2647,-712,2671,-712,2684,-709,-748,-695,-715,-691,-693,-695,-684,-694,-673,-690,-636,-698,411,-688,430,-692,447,-697,452,-700,667,-689,697,-688,1499,-693,1508,-696,1544,-688,1562,-688,1572,-698,1603,-698,1684,-688,1700,-700,2688,-696,-722,-675,-665,-677,-649,-679,422,-683,433,-686,445,-684,656,-681,677,-680,709,-686,723,-679,734,-682,750,-685,774,-679,1513,-679,1535,-679,1544,-687,1553,-681,1567,-677,1584,-678,1605,-682,1635,-680,1653,-676,1663,-681,1686,-683,1692,-676,2666,-683,2683,-684,-789,-665,-784,-667,-768,-673,-735,-674,-722,-672,-690,-668,-678,-666,-667,-667,658,-665,669,-665,690,-668,710,-664,714,-669,727,-672,760,-669,766,-668,776,-670,795,-663,1495,-666,1511,-663,1522,-672,1532,-668,1545,-663,1641,-674,1667,-667,1700,-672,2636,-672,2644,-664,2659,-668,2712,-670,-737,-661,-686,-658,-628,-658,654,-661,681,-653,690,-656,708,-651,726,-657,762,-662,779,-655,799,-654,1479,-662,1493,-656,1525,-656,1527,-654,1541,-660,1559,-651,1669,-652,2637,-653,2644,-658,-812,-639,-794,-640,-786,-649,696,-650,708,-641,720,-638,736,-642,744,-639,754,-646,768,-645,806,-644,1538,-639,1569,-647,1584,-639,1593,-642,1620,-641,1649,-645,1723,-644,1765,-639,1797,-641,2690,-649,-824,-625,-806,-634,-795,-633,692,-637,704,-626,726,-637,738,-637,756,-632,768,-635,784,-637,1542,-633,1566,-632,1584,-628,1612,-637,1645,-633,1693,-632,1702,-633,1746,-633,1804,-629,-830,-614,-814,-616,-809,-623,733,-614,746,-617,755,-616,813,-624,1513,-615,1535,-616,1550,-622,1559,-616,1650,-621,1661,-622,1694,-619,1729,-617,1809,-613,1825,-620,2616,-617,2653,-619,-826,-601,-821,-606,-801,-606,742,-611,765,-610,787,-605,803,-600,1484,-610,1495,-603,1500,-609,1518,-603,1533,-602,1540,-602,1556,-612,1599,-610,1650,-608,1660,-607,1671,-603,1693,-605,1743,-607,1770,-600,1776,-609,1792,-603,2626,-612,-863,-598,-836,-596,-811,-596,739,-588,760,-595,796,-597,1496,-596,1510,-591,1529,-596,1581,-588,1594,-599,1606,-588,1632,-591,1648,-591,1651,-592,1693,-595,1836,-594,1845,-594,1918,-593,-842,-586,-820,-583,-794,-583,-785,-577,741,-581,799,-586,810,-585,815,-583,1545,-577,1569,-586,1612,-587,1636,-586,1645,-581,1656,-584,1670,-577,1686,-586,1785,-579,1799,-576,1847,-578,1905,-587,2636,-585,2639,-576,-866,-565,-858,-574,-848,-569,-832,-565,714,-569,790,-565,803,-566,1401,-567,1414,-565,1521,-567,1534,-573,1543,-569,1584,-574,1617,-570,1659,-575,1677,-570,1699,-571,1853,-567,1899,-563,1936,-573,1952,-570,2627,-565,2640,-574,-856,-557,-832,-554,-804,-560,791,-558,812,-559,813,-559,1417,-559,1512,-559,1553,-553,1614,-555,1652,-562,1685,-557,1705,-551,1837,-550,1843,-552,1870,-550,1879,-555,1896,-561,1928,-553,1955,-556,-853,-545,-836,-546,737,-541,815,-547,830,-542,838,-540,1408,-546,1422,-547,1436,-546,1445,-549,1499,-544,1512,-546,1547,-540,1631,-538,1657,-547,1672,-549,1692,-541,1808,-544,1901,-539,2113,-539,-925,-528,-875,-531,-861,-532,744,-531,753,-528,820,-537,834,-535,1406,-533,1446,-530,1452,-532,1511,-531,1645,-527,1658,-529,1666,-534,1684,-528,1698,-531,1822,-528,1837,-536,1869,-528,1878,-528,1930,-533,1942,-536,2103,-527,2588,-529,-914,-515,-902,-516,-889,-523,-874,-516,-856,-518,-850,-514,823,-520,849,-513,856,-517,879,-514,895,-517,1410,-513,1416,-513,1813,-522,1845,-514,1866,-517,1898,-517,1988,-515,2109,-518,2117,-517,2563,-514,-905,-512,-890,-511,-887,-509,-873,-505,854,-511,864,-508,895,-505,924,-502,1378,-509,1414,-501,1465,-501,1684,-501,1688,-508,1847,-505,1856,-505,1863,-506,1907,-511,1919,-501,1927,-504,1964,-502,2009,-501,2014,-507,2093,-505,2130,-510,2577,-507,-922,-495,-856,-494,826,-492,846,-488,867,-500,898,-497,930,-489,1348,-490,1364,-489,1385,-496,1396,-488,1405,-489,1426,-498,1448,-500,1468,-494,1846,-491,1886,-490,1917,-493,1979,-488,1988,-494,2006,-496,2045,-494,-929,-479,-913,-475,-906,-485,809,-480,854,-483,869,-487,880,-484,895,-476,900,-487,924,-483,933,-486,1334,-478,1383,-486,1389,-485,1411,-485,1420,-487,1452,-481,1826,-475,1839,-476,1863,-477,1878,-479,1924,-477,1931,-476,1948,-480,1985,-483,1992,-477,2001,-483,2037,-478,2047,-481,2084,-480,2119,-487,2137,-487,-964,-469,-929,-465,-922,-469,-903,-465,877,-470,925,-465,926,-466,945,-468,1241,-467,1256,-468,1263,-474,1323,-468,1341,-464,1372,-470,1378,-471,1398,-463,1403,-473,1428,-474,1455,-463,1465,-463,1486,-463,1798,-467,1853,-472,1893,-471,1906,-468,1921,-468,1934,-468,1990,-471,2019,-468,2054,-474,2130,-465,2155,-472,2170,-467,2554,-470,-922,-456,-896,-456,-867,-455,868,-458,878,-454,901,-459,920,-458,929,-454,949,-452,951,-462,1185,-457,1193,-455,1284,-452,1313,-460,1345,-458,1353,-460,1367,-453,1380,-453,1390,-457,1407,-454,1422,-461,1432,-457,1451,-450,1829,-460,1838,-454,1880,-457,1898,-455,1908,-461,1919,-450,1978,-452,2001,-459,2094,-460,2116,-459,2136,-455,2138,-461,2156,-457,2513,-454,2542,-452,-939,-439,-930,-446,866,-442,884,-441,915,-439,937,-443,948,-439,1197,-441,1202,-449,1226,-443,1297,-440,1309,-443,1323,-447,1341,-442,1353,-445,1367,-448,1376,-450,1405,-444,1415,-443,1469,-439,1840,-444,1910,-442,1934,-443,1954,-444,2025,-438,2028,-450,2062,-449,2091,-446,2115,-439,2144,-448,2152,-450,2304,-438,2322,-438,2505,-440,2514,-443,-1004,-432,-992,-426,-938,-428,-926,-434,-808,-428,921,-432,930,-436,949,-428,957,-426,965,-428,1178,-435,1195,-435,1205,-427,1308,-430,1318,-432,1347,-436,1363,-431,1379,-434,1420,-430,1466,-432,1878,-425,1908,-437,1914,-432,1936,-436,1950,-431,1964,-432,1978,-429,1992,-428,2010,-426,2032,-434,2047,-430,2135,-432,2148,-435,2298,-435,2354,-428,-1023,-413,-1e3,-414,-948,-421,-927,-414,-920,-419,922,-421,936,-424,938,-415,966,-418,983,-415,1201,-416,1308,-425,1324,-417,1328,-423,1353,-421,1416,-415,1456,-417,1871,-423,1900,-421,1904,-424,1937,-421,1961,-413,1997,-419,2018,-420,2029,-413,2052,-417,2082,-415,2102,-418,2137,-413,2151,-414,2286,-421,2288,-419,2323,-413,2337,-422,2355,-422,2509,-425,2515,-414,-1014,-411,-1006,-403,-942,-412,-935,-407,-924,-412,944,-401,1201,-412,1323,-403,1332,-406,1353,-412,1451,-410,1467,-401,1877,-401,1906,-410,1999,-403,2004,-403,2013,-405,2042,-404,2057,-409,2104,-404,2114,-408,2126,-405,2348,-402,2508,-411,-993,-393,-947,-388,-922,-394,-840,-389,933,-389,952,-388,964,-397,1254,-392,1299,-396,1309,-392,1356,-394,1461,-395,1469,-399,1875,-394,1876,-392,1906,-394,1927,-391,2018,-390,2026,-397,2047,-388,2052,-396,2064,-389,2079,-396,2095,-393,2168,-400,2358,-400,2512,-400,-985,-382,-971,-376,-955,-382,-950,-380,-930,-378,-882,-387,910,-378,947,-386,951,-378,1136,-386,1179,-382,1285,-377,1300,-386,1300,-380,1376,-377,1859,-381,1874,-382,1929,-385,2020,-376,2049,-387,2074,-378,2093,-381,2110,-377,2166,-382,2288,-376,2303,-380,2313,-384,2505,-387,-977,-364,-955,-371,-940,-367,-934,-374,-923,-374,-911,-368,-865,-365,-856,-368,926,-366,1141,-363,1183,-371,1192,-370,1207,-370,1219,-373,1231,-363,1259,-373,1265,-374,1277,-363,1886,-375,1893,-374,1918,-374,2024,-374,2085,-370,2098,-370,2157,-363,2266,-368,2306,-364,2377,-369,2488,-364,2507,-371,-991,-354,-965,-351,-955,-354,-947,-357,-936,-351,-913,-361,-911,-356,894,-358,904,-356,914,-350,928,-352,950,-351,1082,-355,1093,-351,1107,-357,1115,-360,1171,-359,1199,-353,1208,-352,1214,-359,1250,-359,1473,-355,1868,-359,1895,-353,2081,-357,2149,-353,2186,-353,2250,-361,2299,-351,2316,-361,2373,-350,2380,-362,2398,-354,2442,-353,-992,-340,-982,-346,-963,-338,-945,-345,-928,-345,-924,-340,-911,-338,-898,-349,897,-344,925,-342,944,-345,955,-338,1067,-340,1079,-349,1088,-346,1110,-338,1137,-343,1144,-340,1186,-343,1190,-347,1222,-340,1242,-349,1257,-338,1267,-339,1474,-342,1879,-342,1892,-342,1919,-340,1955,-340,2078,-346,2121,-346,2157,-340,2179,-346,2199,-342,2429,-338,-1012,-325,-998,-331,-984,-336,-966,-331,-940,-327,-933,-327,-916,-336,-894,-331,-860,-326,897,-326,902,-326,919,-334,935,-334,938,-334,1061,-329,1067,-333,1084,-337,1089,-333,1101,-333,1114,-334,1141,-330,1163,-336,1462,-336,1486,-326,1938,-331,2098,-331,2121,-334,2136,-336,2186,-329,2198,-326,2244,-334,2274,-328,2391,-326,2440,-333,-1012,-319,-989,-320,-979,-316,-969,-319,-951,-315,-937,-314,-923,-322,-907,-324,-894,-317,-856,-320,908,-321,921,-324,959,-325,967,-313,975,-323,1130,-314,1172,-319,1257,-321,1461,-315,1475,-314,1478,-314,1926,-325,2215,-323,-1086,-302,-1014,-305,-988,-306,-964,-308,-956,-305,-946,-308,-918,-301,-912,-302,-896,-311,-858,-306,932,-301,939,-308,961,-307,987,-303,1009,-309,1044,-302,1437,-303,1440,-308,1451,-306,1466,-305,1494,-303,-1093,-289,-1081,-291,-1026,-292,-1021,-293,-1010,-295,-996,-296,-987,-292,-970,-295,-927,-292,-918,-290,916,-291,962,-289,968,-289,986,-297,991,-298,1018,-292,1035,-289,1428,-298,1471,-292,1478,-295,1498,-296,-1025,-279,-1006,-275,-982,-276,-967,-283,-930,-286,-922,-282,937,-283,950,-286,952,-284,972,-286,977,-278,988,-281,1005,-277,1017,-277,1155,-286,1437,-280,1474,-278,-1001,-273,-979,-264,-966,-273,952,-268,996,-264,1137,-269,1350,-264,1352,-270,1453,-263,1469,-267,-1052,-260,-1042,-251,-1021,-258,-1012,-259,-993,-250,-984,-251,948,-254,1443,-251,1461,-260,1521,-259,-1059,-239,-1029,-245,-1022,-247,-1e3,-249,-988,-244,-982,-239,939,-240,953,-248,1498,-244,1512,-242,-1067,-233,-1061,-236,-1039,-232,-1026,-232,-993,-234,-982,-233,-964,-237,-902,-227,-858,-225,1446,-225,1474,-225,1498,-226,1515,-230,-992,-216,-978,-214,-969,-222,-916,-216,-908,-217,-885,-217,-868,-213,-854,-217,-848,-223,-835,-219,1467,-219,1475,-219,-985,-205,-967,-210,-918,-210,-901,-210,-890,-204,-853,-207,-841,-208,-836,-209,1468,-203,1487,-210,1498,-211,-1002,-197,-984,-195,-959,-190,-945,-193,-932,-189,-878,-192,-850,-188,-829,-192,1446,-193,1475,-195,1485,-193,-987,-179,-974,-184,-955,-179,-947,-181,-929,-183,-906,-180,-894,-183,-881,-179,-863,-180,1424,-182,1434,-181,1448,-179,1459,-182,1486,-185,-1007,-167,-938,-173,-913,-168,-908,-171,-890,-171,-880,-173,-863,-170,-861,-171,-841,-168,-829,-168,1445,-163,1454,-173,-941,-150,-937,-159,-921,-162,-894,-160,-870,-160,-857,-152,-847,-154,-813,-153,1428,-151,-970,-147,-946,-142,-906,-141,-866,-138,-862,-140,-845,-142,-818,-147,-812,-148,1428,-146,1449,-146,-966,-137,-924,-127,-912,-135,-900,-129,-875,-131,-850,-132,-849,-131,1424,-129,1431,-134,2624,-125,-966,-116,-960,-118,-941,-118,-936,-122,-882,-117,-858,-123,-849,-118,1406,-120,1426,-116,1438,-117,1453,-120,2684,-121,2708,-124,2767,-113,-965,-110,-948,-107,-936,-105,-877,-101,-867,-109,1430,-107,2679,-112,2729,-110,2758,-109,2773,-106,2777,-107,-952,-99,-933,-90,-908,-100,-870,-89,1423,-89,1447,-99,2653,-92,2697,-98,2706,-95,2757,-90,-1096,-86,-921,-78,-894,-81,-884,-79,-870,-80,1388,-79,1407,-79,1434,-82,1440,-86,1454,-78,1463,-84,1479,-81,1497,-87,1505,-79,1524,-84,2564,-80,2585,-85,2658,-79,2663,-80,2714,-80,2729,-87,2776,-85,2794,-83,-942,-63,-863,-63,-846,-75,1401,-64,1418,-72,1468,-63,1493,-72,1505,-67,1518,-73,1570,-71,1575,-63,1638,-67,2524,-65,2690,-66,-1084,-59,-941,-53,-928,-62,-885,-58,-868,-57,-858,-54,-843,-54,-826,-51,-817,-56,-811,-57,-794,-54,1361,-56,1373,-56,1383,-56,1484,-54,1516,-60,1535,-61,1581,-56,1632,-61,1701,-58,2445,-52,2541,-52,2739,-56,-1092,-47,-929,-48,-896,-49,-880,-42,-825,-45,-813,-46,-807,-41,1375,-45,1504,-43,1516,-41,1526,-40,1547,-45,1574,-46,1581,-39,1589,-39,1602,-38,1627,-41,1679,-44,1707,-46,1732,-41,1745,-43,1763,-45,2438,-40,-1110,-33,-1072,-35,-932,-30,-907,-26,-893,-30,-866,-36,-844,-29,-830,-30,1512,-26,1519,-32,1537,-30,1541,-34,1552,-34,1574,-28,1583,-31,1602,-37,1619,-29,1630,-36,1679,-32,1701,-29,1724,-34,1732,-29,1749,-28,1759,-37,1793,-28,2447,-37,2478,-26,2548,-32,2608,-36,-1138,-17,-1068,-22,-917,-20,-908,-22,-899,-21,-877,-24,-874,-13,-861,-13,-835,-16,-791,-25,1488,-24,1522,-14,1555,-14,1573,-24,1610,-18,1620,-21,1646,-24,1667,-19,1692,-17,1718,-17,1759,-19,1787,-19,2435,-14,2441,-22,2603,-23,-1076,-7,-1071,-9,-900,-5,-885,-6,-868,-1,-861,-2,-803,-4,1527,-11,1585,-7,1597,-12,1601,-2,1633,-1,1656,-2,1689,-5,1708,-5,1776,-10,1791,-5,1812,-12,2520,-10,2566,-8,-1078,9,-1068,6,-1013,9,-965,2,-956,1,-940,3,-893,0,-868,5,-850,11,-813,12,-805,9,1581,1,1609,2,1628,12,1644,2,1682,12,1783,7,1799,2,1810,0,1816,3,2430,10,2587,2,-1106,25,-1082,20,-1070,13,-1044,13,-954,24,-894,15,-887,21,-859,17,-835,24,1585,13,1589,13,1606,20,1622,18,1647,18,1666,20,1684,13,1742,21,1806,14,1830,17,2011,21,2294,20,2340,18,-1137,35,-1112,33,-1100,37,-1072,35,-1055,34,-1046,30,-879,25,-873,35,-857,34,-843,33,-824,30,-799,28,1741,36,1816,28,1847,30,1984,31,1995,28,2042,35,2306,36,2387,32,2397,28,2405,35,2413,28,-1136,44,-1114,47,-1104,38,-1096,42,-1066,40,-1054,45,-1041,38,-968,43,-949,49,-937,41,-872,45,-853,45,-840,45,-830,45,-816,50,-800,45,-792,41,-784,49,1748,39,1751,40,1825,44,1831,38,1872,40,1878,48,1939,49,1956,41,1971,47,1993,41,2060,49,2306,43,2332,42,2420,39,-1130,56,-1117,52,-1102,54,-1029,58,-931,55,-915,61,-901,56,-894,61,-865,59,-859,57,-850,59,-834,58,-813,61,-792,53,-784,60,1828,51,1891,60,1902,60,1923,62,1936,59,1983,58,2115,55,2135,57,2147,60,2162,60,2186,60,2280,60,2289,53,2344,57,2360,55,-1108,66,-1072,67,-990,64,-986,65,-971,65,-918,70,-908,69,-867,66,-855,74,-848,74,-829,66,-814,70,-779,69,1910,64,1935,70,1958,69,1997,66,2024,70,2030,71,2040,69,2070,66,2094,68,2112,66,2114,69,2144,64,2223,68,2241,72,2257,67,2337,63,2345,67,-1161,87,-1141,87,-1136,87,-1124,80,-1112,86,-1092,87,-992,84,-976,87,-974,82,-919,80,-906,82,-835,80,-813,81,-810,85,-779,82,1929,78,1944,75,1972,85,1980,78,2006,84,2021,84,2060,79,2158,76,2181,83,2192,80,2209,83,2219,83,2234,77,2249,80,-1185,97,-1155,99,-1141,88,-1132,90,-1117,92,-1108,95,-1099,95,-1058,90,-1006,89,-1e3,89,-977,90,-957,88,-934,89,-917,93,-910,88,-854,88,-808,88,-794,92,-787,92,1889,100,1953,97,1973,90,1987,99,1992,98,2022,92,2188,90,2206,99,2233,95,2252,100,-1187,103,-1167,104,-1152,105,-1117,105,-1109,102,-1098,108,-1075,103,-1063,107,-1057,109,-1040,105,-1032,104,-1e3,108,-986,108,-965,111,-959,108,-941,110,-933,105,-925,112,-905,106,-876,107,-864,106,-862,100,-837,108,-813,105,1895,106,1996,100,2012,107,2028,100,2217,103,2750,109,-1192,119,-1178,116,-1172,124,-1132,113,-1114,124,-1102,117,-1096,122,-1085,115,-1067,118,-1057,125,-1046,123,-1027,124,-1024,113,-980,123,-973,118,-954,124,-918,117,-905,114,-889,119,-886,123,-871,122,-862,118,-839,119,-817,120,2200,117,2213,115,2226,113,2525,122,2753,118,2774,118,-1199,128,-1181,137,-1170,134,-1159,130,-1109,135,-1097,126,-1082,125,-1062,126,-1042,133,-1034,136,-1009,132,-993,136,-978,134,-965,128,-952,127,-853,131,-838,132,-834,134,-813,130,-800,134,-791,126,-787,134,-740,134,2515,135,2623,125,2639,128,2721,127,2727,127,2784,134,-1183,140,-1152,145,-1142,141,-1126,149,-1125,143,-1104,140,-1076,143,-1071,148,-1046,140,-1026,144,-1021,149,-834,139,-822,139,-795,141,1103,146,1127,148,2260,146,2526,143,2576,142,2612,140,2630,148,2642,141,2653,139,2714,143,2773,144,2784,146,2788,147,-1199,158,-1174,159,-1138,159,-1121,151,-1104,155,-1090,159,-1066,154,-1057,152,-1045,157,-834,157,-824,154,-805,158,-799,150,-741,155,-737,156,1099,151,1110,161,1126,157,1361,155,1454,157,1471,154,1639,158,2e3,153,2002,158,2023,158,2027,152,2253,160,2527,153,2552,153,2593,159,2652,157,2684,150,2739,158,2757,152,-1176,173,-1160,167,-1142,170,-1133,170,-1107,164,-1068,168,-1035,163,-1020,164,-774,166,-760,163,-743,165,1094,171,1121,164,1128,170,1334,163,1338,173,1361,169,1401,172,1422,170,1429,169,1440,163,1458,174,1463,170,1629,172,1850,165,1988,165,2013,174,2029,175,2533,173,2561,172,2572,165,2647,166,2662,171,2683,164,-1176,179,-1172,180,-1147,183,-1132,179,-1122,183,-1110,177,1118,177,1144,182,1155,187,1172,187,1249,176,1252,187,1275,180,1283,184,1288,186,1328,182,1352,182,1366,175,1406,181,1424,187,1447,176,1457,184,1471,179,1486,181,1504,187,1521,179,1590,183,1947,181,1952,179,1983,182,1999,181,2027,176,2044,178,2053,180,2067,179,2083,183,2229,179,2511,186,2554,177,2699,184,2701,182,-1137,188,-1107,195,1139,199,1166,194,1180,193,1189,193,1212,193,1245,193,1272,188,1298,190,1308,191,1314,190,1336,194,1387,188,1452,197,1480,189,1488,200,1505,189,1524,196,1527,194,1570,192,1592,188,1941,199,1957,197,1995,192,2024,191,2027,194,2055,195,2074,191,2079,198,2102,194,2123,195,2126,194,2236,196,2607,196,-1170,208,-1132,201,610,207,623,207,630,202,1025,211,1030,212,1047,209,1110,206,1120,212,1139,207,1154,201,1165,201,1178,201,1188,209,1215,205,1297,200,1395,201,1453,208,1465,204,1491,210,1503,203,1517,201,1533,204,1550,205,1561,205,1567,205,1589,203,1722,205,1730,203,1871,212,1894,208,1921,205,1929,204,1938,209,2015,204,2029,209,2050,200,2074,206,2119,212,2130,210,2175,210,2199,206,2213,207,2486,210,2521,203,-1162,223,-1138,214,-1116,214,610,225,622,221,629,215,640,216,1045,225,1058,217,1068,215,1090,216,1119,222,1128,223,1141,222,1176,222,1194,213,1207,215,1217,213,1503,218,1555,223,1587,215,1588,214,1622,224,1633,225,1676,224,1864,214,1897,221,1911,224,1918,218,1973,216,1982,220,2018,219,2046,223,2061,217,2066,224,2096,215,2120,216,2148,215,2158,221,2178,223,2197,222,2310,222,2488,214,2556,220,2588,214,-1162,226,-1149,233,-1126,233,590,235,628,231,661,237,1038,229,1052,226,1082,237,1094,234,1104,231,1115,231,1135,234,1141,226,1150,225,1177,233,1196,232,1542,232,1581,226,1614,237,1634,230,1650,231,1670,232,1702,233,1738,233,1756,231,1858,230,1908,230,1937,235,1958,230,1992,227,2021,232,2034,235,2043,233,2058,232,2076,229,2118,228,2147,227,2158,228,2166,234,2198,231,2205,230,2220,231,2445,236,2457,229,-1185,249,570,247,584,248,599,240,661,245,1039,245,1095,244,1119,244,1129,248,1141,243,1160,242,1178,242,1543,243,1576,248,1599,246,1604,244,1613,239,1655,239,1687,248,1697,248,1712,239,1743,246,1861,243,1874,241,1877,245,2060,238,2085,242,2094,247,2103,247,2136,245,2183,246,2203,248,2236,241,2461,238,-1170,254,-1159,251,554,262,574,255,581,258,662,259,667,252,717,261,739,256,792,262,876,254,900,261,1039,257,1054,252,1074,257,1139,251,1158,255,1165,257,1570,256,1579,252,1648,260,1652,257,1663,251,1683,259,1703,254,1721,252,1830,260,1851,261,1933,258,2081,258,2115,258,2130,256,2152,251,2208,257,2268,261,2414,256,2439,258,2455,253,-1196,272,-1165,270,-1155,272,560,264,578,273,588,264,603,265,665,272,676,274,690,271,709,273,740,265,752,265,773,266,842,263,867,263,887,274,899,267,1042,274,1058,268,1070,271,1076,274,1618,272,1626,270,1657,263,1668,271,1686,267,1731,275,1741,264,1769,267,1795,270,1809,273,1818,269,1826,272,1847,268,1852,267,2075,275,2094,266,2115,265,2141,272,2167,263,2178,270,2195,264,2224,271,2236,266,2248,271,2406,275,2429,266,-1192,286,-1171,282,-1155,278,538,284,566,279,586,276,595,287,627,281,642,286,673,280,707,285,766,277,795,282,803,287,816,282,843,286,861,281,897,283,915,284,967,281,982,281,993,287,1074,278,1096,277,1616,278,1628,281,1646,278,1681,284,1691,284,1719,285,1746,283,1757,284,1781,280,1793,287,1804,279,2136,284,2149,277,2222,278,2250,282,-1176,288,-1155,289,-480,299,-453,294,-444,297,527,297,560,300,570,299,588,299,605,291,614,293,629,298,647,296,668,293,772,291,794,289,801,296,824,294,835,289,843,299,896,288,908,288,921,290,932,293,938,297,953,292,973,291,985,294,992,293,1030,298,1041,299,1579,300,1591,298,1603,298,1623,295,1660,298,1664,298,1704,299,1756,288,1791,290,2157,294,2227,295,2248,293,2257,294,2269,295,2375,291,2403,299,2421,293,-1187,312,-428,309,-424,310,540,304,574,302,576,308,591,310,601,307,615,305,723,303,811,304,885,300,924,306,943,307,951,302,1046,300,1102,312,1563,302,1593,302,1612,300,1708,312,1749,300,1759,311,1772,301,2230,304,2275,304,2393,311,-1166,313,-1151,322,-486,320,-473,315,-416,314,517,322,551,320,564,322,606,319,630,320,763,323,781,317,801,317,1018,319,1029,319,1620,318,1676,317,1718,325,1735,316,1754,314,1763,317,2129,321,2232,315,2248,316,2269,318,2282,313,-1193,332,-1183,329,-1170,331,-1161,332,-484,337,-463,327,-454,330,-438,329,-428,333,-413,326,538,329,566,334,591,328,610,333,629,327,813,328,1672,335,1677,334,1711,333,1720,325,2215,335,2230,337,2259,330,2367,336,2377,335,-1179,340,-1170,345,-1158,338,-1145,343,-1133,340,-1117,344,-482,340,-459,344,-441,345,-427,340,537,344,544,348,561,339,820,339,1651,346,1706,350,2206,349,-1188,352,-1182,360,-1157,360,-1127,355,-1123,352,-1111,352,-1091,361,-449,357,-425,353,-394,357,510,354,523,361,549,350,552,360,1672,354,1697,354,2259,361,2267,350,2325,360,2370,357,-1188,369,-1182,363,-1164,373,-1162,370,-1128,369,-1107,370,-1092,363,-454,367,-417,372,-397,374,436,375,511,365,521,368,534,371,550,370,556,371,2297,366,2338,367,-1148,387,-1113,379,-1101,386,-1093,377,-396,382,438,381,507,385,536,375,544,379,-1176,388,-1166,399,-1161,397,-1138,396,-1127,396,-1120,395,-1105,394,-1093,399,-478,399,-426,395,-422,398,-395,391,-386,388,432,397,501,398,526,398,543,398,2360,388,-1187,409,-1163,405,-1150,411,-1136,407,-472,408,-453,406,-435,402,-412,402,-384,405,-363,412,434,404,439,407,462,402,507,404,-1193,423,-1172,414,-1148,421,-1132,413,-1123,415,-480,424,-464,417,-451,422,-444,415,-409,423,-371,422,-354,422,434,418,443,414,453,419,471,419,482,416,490,419,-1198,432,-1181,431,-1175,429,-1154,433,-1140,428,-1134,428,-1124,427,-1105,433,-486,425,-468,425,-460,436,-448,432,-416,436,-403,428,-395,436,-365,435,-347,426,-329,432,-304,430,-248,432,434,435,-1192,439,-1174,444,-1105,441,-473,439,-461,441,-406,449,-399,440,-345,447,-333,444,-308,443,-296,440,-287,445,-264,444,440,446,452,439,-1171,453,-1161,456,-418,461,-412,451,-392,452,-306,453,-279,453,-273,452,-259,457,440,451,-1164,471,-1162,472,-439,465,-425,474,-421,464,-411,463,-269,473,-256,469,421,473,435,467,438,464,-1193,479,-1178,482,-1164,487,-1152,480,-1148,486,-440,487,-436,485,-423,484,-402,479,-281,483,-264,482,-261,483,430,477,448,479,456,477,-1177,493,-1165,496,-1161,488,-1138,496,-1136,499,-1111,498,-431,497,-388,494,-301,494,-291,488,443,493,-1179,504,-1170,500,-1151,503,-1138,511,-1131,510,-433,500,-301,510,-297,507,-264,512,390,508,405,501,419,504,429,512,443,510,451,510,-1194,514,-1163,519,-1160,514,-1136,515,-1112,518,-431,516,-292,518,-287,517,400,524,415,520,431,517,-1166,537,-1155,525,-1138,526,-1113,526,-1112,537,-549,529,-535,535,-519,526,-462,526,-438,535,-429,527,-410,529,-311,534,-297,530,-284,531,-274,529,-260,536,-231,537,397,529,412,526,-1184,549,-1175,546,-1156,543,-1121,538,-551,547,-541,538,-529,539,-515,543,-440,542,-430,547,-378,549,-292,542,-284,538,-267,549,-259,543,-240,544,-237,540,370,549,-1166,553,-1155,556,-1131,556,-1118,551,-1104,553,-549,555,-533,558,-525,555,-467,552,-441,555,-431,555,-373,560,-298,550,-283,553,-268,551,-248,556,-230,559,366,554,379,555,399,557,1729,559,-1151,564,-1114,565,-1106,563,-548,575,-533,567,-468,571,-456,572,-445,563,-370,565,-289,571,-268,568,-228,566,-214,570,367,575,382,563,397,568,-1148,578,-1136,587,-1106,585,-536,579,-506,578,-498,584,-459,586,-340,586,-306,576,-294,578,-278,581,-260,583,-249,581,368,585,385,580,-1155,598,-1138,590,-1115,592,-1107,595,-477,599,-465,592,-459,590,-342,588,-307,588,-300,592,-242,597,371,591,376,592,-1137,611,-1124,612,-477,607,-474,606,-361,611,-344,608,-334,608,-321,603,-299,601,-278,608,-264,607,-256,604,-238,604,-230,609,311,606,344,610,356,605,374,604,-1158,624,-1138,621,-1133,624,-1120,613,-478,623,-326,614,-313,619,-291,619,-282,616,-255,613,-235,621,315,622,346,621,354,614,-1137,636,-348,637,-327,630,-323,631,-309,630,-288,632,-240,629,278,635,307,631,320,631,326,625,342,636,352,635,-1163,647,-506,639,-488,645,-352,640,-342,641,-333,643,-314,649,-312,641,-298,641,-247,638,279,644,290,643,311,641,321,649,328,646,340,642,-1168,660,-1162,662,-497,659,-354,660,-347,652,-335,652,-322,650,-266,653,-260,661,283,658,288,652,309,655,313,659,-501,671,-483,671,-346,671,-329,672,-321,672,-310,667,-261,664,287,674,289,663,310,672,314,668,333,666,-1168,679,-517,680,-501,685,-484,682,-359,686,-344,683,-330,676,-320,682,-310,687,304,676,328,676,-1185,692,-527,694,-524,692,-510,691,-354,692,-331,699,-317,688,-310,697,-298,689,-251,690,298,695,310,688,315,691,-1181,700,-501,712,-330,704,-319,712,-292,710,-1182,723,-1173,719,-513,725,-512,714,-338,720,-305,718,271,713,281,714,288,723,310,718,316,716,-1182,730,-1168,733,-517,733,-325,733,-285,730,-270,734,-258,734,296,735,329,732,341,732,-318,747,-306,738,-292,738,-278,740,-267,743,-262,739,-249,743,309,750,327,742,341,747,-1186,752,-1172,761,-1159,751,-1147,753,-523,757,-508,756,-305,758,-294,758,-287,756,-269,755,-245,761,297,751,325,750,325,751,-1163,769,-512,769,-289,771,-277,774,-275,774,-255,768,-248,763,-232,772,313,764,330,767,346,768,367,769,431,773,-1179,787,-1160,783,-529,781,-275,787,-264,779,-259,778,-247,780,-234,784,342,781,395,783,-1173,792,-1155,793,-536,789,-306,788,-273,791,-247,788,-229,791,-225,792,272,796,337,794,349,788,352,799,374,798,396,797,404,799,-1160,801,-531,804,-275,805,-239,810,274,812,337,800,347,810,355,806,373,806,411,807,420,803,-1166,816,-1156,814,-536,817,-291,814,-273,817,-257,814,-226,818,365,824,383,814,399,821,414,814,436,823,-1157,830,-274,835,-219,831,-211,833,346,836,350,832,383,828,403,833,-1150,840,-1150,849,-537,839,-265,845,362,845,385,838,390,847,401,850,-1159,859,-1146,854,-556,858,-269,851,-251,855,409,855,-1142,866,-557,866,-289,874,-279,869,-255,865,385,874,394,869,410,870,421,870,-1161,883,-1146,887,-574,882,-559,880,-283,880,-266,877,-258,885,383,885,410,887,421,883,-1165,896,-1150,889,-1146,896,-591,897,-578,890,-570,900,-288,889,-279,893,-271,892,378,898,411,898,414,890,427,898,-1157,911,-1149,910,-582,906,-303,911,-262,900,349,903,350,904,368,904,385,911,394,902,409,910,433,910,-1150,915,-597,922,-584,924,-572,918,-279,920,-271,915,368,920,399,917,412,922,414,916,-1137,937,-616,934,-604,932,-588,933,-580,928,-285,930,368,936,384,926,396,935,-1152,947,-1134,942,-631,942,-625,938,-610,948,368,942,383,943,-1155,957,-1147,950,-1129,961,-1120,961,-618,959,-603,959,-292,958,-287,950,-268,961,366,962,384,960,-1144,966,-1126,971,-1125,965,-1111,964,-614,974,-611,973,-595,963,-279,963,-263,966,-252,969,-243,967,390,963,-1121,987,-616,986,-297,984,-285,983,-269,987,-260,982,357,985,366,982,377,987,388,976,-1072,997,-622,999,-612,999,-599,995,-291,989,-287,998,-266,998,355,999,382,995,388,994,-1114,1002,-1107,1003,-1066,1011,-625,1010,-618,1005,-605,1005,-599,1e3,-286,1012,-267,1010,-260,1008,-250,1010,-237,1005,330,1012,353,1012,370,1005,383,1001,-1120,1020,-1096,1020,-1069,1014,-633,1024,-616,1014,-604,1018,-252,1014,-242,1020,333,1021,339,1016,360,1021,366,1023,377,1025,396,1022,-1133,1033,-1124,1037,-1100,1036,-1093,1037,-1086,1027,-671,1034,-636,1032,-620,1031,-608,1029,-598,1030,-248,1032,-235,1028,330,1033,340,1028,356,1025,385,1026,390,1027,-1089,1048,-1084,1050,-651,1041,-634,1043,-579,1049,-214,1045,357,1039,366,1040,376,1045,389,1044,-1131,1058,-1098,1052,-1087,1058,-685,1055,-674,1057,-630,1057,-613,1061,-588,1056,-273,1058,-257,1055,296,1061,315,1056,336,1057,350,1061,365,1050,382,1062,-1080,1066,-654,1069,-626,1067,-605,1068,-594,1064,-265,1065,-247,1071,-233,1071,314,1063,330,1072,350,1063,365,1067,-1107,1083,-1094,1081,-1061,1082,-1048,1080,-643,1081,-603,1076,-594,1081,-287,1080,-268,1085,-249,1076,-227,1082,323,1080,345,1086,-1110,1096,-1099,1096,-1043,1089,-695,1099,-673,1096,-660,1098,-632,1098,-601,1092,-289,1094,-276,1089,-267,1098,-238,1091,-231,1091,362,1098,402,1095,-1097,1109,-1080,1110,-1065,1102,-1039,1104,-702,1105,-690,1104,-640,1103,-633,1110,-624,1111,-272,1104,-226,1112,-221,1100,-209,1102,-196,1111,327,1112,344,1111,-1038,1121,-1037,1121,-717,1117,-704,1122,-679,1113,-658,1122,-649,1114,-634,1115,-216,1125,-198,1114,340,1114,358,1114,-1050,1128,-1031,1136,-1019,1129,-967,1137,-738,1136,-736,1134,-722,1130,-232,1129,-220,1131,-212,1130,337,1131,358,1135,366,1128,-1026,1146,-1018,1146,-978,1147,-973,1140,-740,1140,-242,1138,-235,1143,-216,1138,333,1145,341,1149,357,1146,410,1140,-997,1162,-967,1160,-772,1158,-760,1154,-209,1150,-189,1158,-185,1153,337,1151,346,1159,355,1151,-989,1170,-967,1172,-791,1173,-755,1166,-219,1170,-210,1168,-194,1167,-182,1174,336,1166,342,1165,357,1174,363,1167,1622,1169,1668,1168,-990,1175,-978,1180,-970,1180,-958,1183,-810,1185,-788,1183,-787,1180,-766,1181,-752,1176,-241,1184,-216,1180,-193,1186,-185,1177,293,1183,319,1181,333,1186,339,1186,356,1186,1621,1179,1645,1184,1687,1184,1690,1182,-943,1192,-884,1199,-841,1198,-811,1188,-791,1195,-767,1199,-263,1199,-231,1188,-215,1197,-202,1196,-196,1193,258,1199,267,1195,286,1196,307,1192,319,1196,352,1192,1626,1190,1653,1194,1685,1199,1688,1198,1715,1199,1728,1197,-953,1205,-942,1211,-922,1210,-907,1208,-894,1207,-871,1204,-861,1210,-838,1209,-831,1201,-272,1208,-226,1207,-223,1203,-204,1208,-189,1204,-183,1211,242,1210,260,1206,276,1202,288,1205,313,1206,333,1208,1630,1201,1644,1200,1672,1201,1681,1203,1723,1210,1745,1210,-926,1217,-920,1214,-901,1215,-895,1215,-876,1213,-864,1216,-852,1217,-844,1217,-811,1219,-240,1223,-217,1216,-210,1219,245,1217,257,1216,277,1216,288,1222,301,1214,318,1222,1627,1214,1641,1213,1654,1217,1678,1213,1723,1219,1734,1213,1786,1216,-225,1232,253,1236,282,1235,306,1231,319,1226,1608,1226,1640,1233,1658,1235,1702,1227,1736,1227,1772,1234,1793,1227,-260,1244,-241,1247,-222,1240,-212,1243,-197,1250,245,1244,257,1248,312,1238,1595,1243,1609,1247,1631,1248,1653,1239,1732,1247,1746,1243,1817,1241,-243,1253,-229,1253,-219,1260,-196,1251,246,1257,268,1256,295,1258,1604,1253,1741,1253,1761,1255,1770,1257,1779,1253,1795,1253,-227,1263,-196,1270,221,1272,254,1274,267,1275,276,1266,292,1263,1633,1274,1763,1269,1776,1270,1824,1266,-189,1281,258,1278,274,1277,281,1281,1586,1287,1602,1279,1616,1281,1630,1280,1775,1281,1818,1285,-175,1290,-172,1296,-152,1297,249,1288,259,1300,272,1294,1606,1299,1615,1298,1647,1296,1651,1296,1734,1299,1749,1297,1752,1292,1794,1290,1842,1289,-156,1308,256,1310,275,1300,1583,1310,1593,1306,1606,1300,1650,1309,1738,1303,1755,1308,1838,1304,-139,1316,233,1324,245,1319,1650,1315,1736,1317,1795,1324,1802,1322,1836,1313,1856,1317,1863,1313,-161,1332,195,1325,200,1328,221,1328,227,1333,247,1328,1597,1327,1748,1333,1798,1329,1828,1330,1861,1328,1864,1337,-181,1346,-173,1339,-155,1341,-150,1341,220,1343,229,1343,238,1343,1597,1344,1845,1347,1858,1338,-193,1354,-186,1356,-154,1359,-144,1362,170,1362,210,1353,215,1350,226,1360,1559,1356,1572,1359,1760,1352,1769,1350,1800,1362,-182,1372,194,1375,212,1367,1577,1372,1775,1366,1820,1366,1831,1363,-150,1375,-132,1378,176,1385,192,1377,211,1376,1563,1376,1667,1376,1777,1375,1803,1379,1857,1386,-141,1395,-131,1388,-121,1396,3,1394,17,1395,180,1396,189,1394,1548,1397,1564,1399,1578,1398,1687,1396,1699,1396,1705,1397,1798,1397,1811,1391,1820,1388,1835,1393,1842,1391,-142,1403,-19,1404,-11,1400,146,1402,169,1406,196,1402,200,1408,1540,1408,1554,1405,1571,1409,1597,1409,1611,1402,1667,1406,1681,1408,1701,1402,1714,1412,1749,1412,1797,1410,1821,1407,-150,1414,-129,1419,-120,1423,-105,1417,-92,1419,-83,1421,5,1424,142,1417,187,1421,189,1415,1538,1422,1554,1417,1567,1420,1577,1415,1609,1414,1681,1424,1707,1418,1714,1414,1741,1419,1786,1422,1790,1419,1802,1417,1841,1424,-151,1434,-145,1426,-131,1428,-115,1429,-93,1427,-17,1429,-6,1436,24,1430,146,1436,180,1431,202,1426,1564,1432,1609,1433,1693,1427,1700,1434,1800,1426,-135,1438,-106,1448,-96,1443,-32,1445,-22,1449,-1,1440,149,1439,156,1441,171,1444,176,1446,190,1440,200,1442,220,1445,1535,1447,1546,1443,1609,1438,1832,1447,1846,1445,-148,1455,-70,1454,-27,1460,-13,1451,-9,1459,176,1461,196,1461,206,1455,217,1461,1505,1460,1524,1461,1535,1454,1724,1456,1736,1452,1806,1454,1835,1462,1840,1457,1858,1454,1871,1453,-25,1472,187,1468,209,1473,223,1471,1502,1464,1520,1472,1529,1468,1541,1473,1725,1464,1750,1464,1847,1463,-34,1478,15,1482,211,1484,230,1487,262,1477,277,1480,1524,1476,1732,1478,1837,1476,1866,1484,1897,1482,-31,1489,-21,1498,10,1489,252,1495,279,1489,1516,1498,1904,1499,-92,1505,-48,1505,-32,1500,-17,1509,1,1512,207,1510,228,1506,249,1505,258,1512,273,1501,1527,1502,1633,1510,1884,1504,1888,1501,1905,1510,-58,1516,-35,1515,-3,1516,10,1522,223,1513,249,1515,250,1524,264,1522,276,1518,1521,1520,1594,1525,1621,1517,1643,1516,1664,1523,1850,1525,1874,1524,1887,1523,1908,1520,-48,1531,-2,1529,242,1529,256,1529,266,1533,281,1529,1499,1531,1503,1537,1517,1530,1531,1531,1644,1530,1678,1530,1850,1534,1855,1525,1883,1536,-44,1540,-33,1542,-25,1541,11,1539,232,1543,244,1546,254,1548,273,1545,281,1549,1480,1543,1500,1545,1535,1545,1547,1547,1573,1540,1587,1540,1593,1543,1608,1549,1673,1547,1876,1540,1896,1539,1942,1539,-38,1560,-1,1562,8,1551,246,1552,255,1557,266,1560,1471,1553,1511,1560,1515,1551,1540,1554,1551,1553,1566,1550,1584,1555,1596,1554,1613,1553,1649,1561,1684,1556,1696,1550,1799,1554,1836,1557,1846,1551,1882,1556,1951,1558,-20,1569,-10,1574,5,1571,254,1570,1560,1566,1580,1570,1606,1573,1613,1574,1628,1573,1646,1571,1670,1565,1681,1565,1761,1573,1782,1568,1834,1574,1866,1566,1895,1567,-38,1581,0,1579,11,1577,247,1581,251,1577,1565,1580,1579,1585,1604,1581,1633,1587,1644,1575,1655,1577,1664,1576,1683,1576,1707,1582,1719,1577,1735,1576,1747,1581,1759,1582,1767,1587,1785,1577,1800,1585,1820,1584,1826,1587,1849,1580,1932,1585,-64,1592,-53,1592,-46,1598,-37,1594,218,1592,249,1595,264,1591,1550,1588,1583,1592,1591,1590,1660,1589,1698,1589,1704,1594,1732,1588,1778,1588,1793,1591,1894,1597,1934,1599,1948,1588,-57,1608,205,1602,219,1602,234,1600,248,1604,253,1602,1601,1608,1618,1612,1640,1600,1659,1606,1665,1607,1687,1609,1696,1606,1750,1606,1796,1603,1817,1612,1923,1612,-70,1618,222,1623,229,1623,256,1623,1670,1621,1681,1618,1689,1620,1724,1614,1727,1621,1805,1613,1825,1617,1905,1622,1956,1615,-53,1634,-43,1626,221,1637,255,1635,1648,1635,1671,1637,1681,1629,1689,1627,1704,1636,1798,1630,1818,1634,1903,1626,1925,1632,1946,1627,-86,1641,-70,1639,-47,1641,214,1644,227,1640,252,1638,265,1644,1615,1643,1634,1645,1648,1645,1732,1646,1746,1645,1769,1645,1787,1642,1789,1643,1916,1644,1935,1640,-120,1661,254,1660,1611,1658,1624,1651,1680,1660,1692,1660,1799,1659,1808,1659,1819,1659,1829,1654,1935,1662,1948,1656,-58,1669,246,1668,258,1670,264,1664,1648,1669,1657,1674,1687,1668,1713,1664,1748,1673,1751,1665,1764,1670,1779,1666,1791,1672,1806,1664,1831,1674,1936,1672,-65,1683,-41,1676,235,1679,250,1678,265,1682,1635,1681,1646,1680,1654,1683,1671,1686,1701,1681,1722,1686,1727,1679,1795,1683,1823,1684,-52,1690,227,1692,238,1694,252,1689,1610,1691,1630,1696,1651,1696,1666,1697,1707,1690,1830,1695,-66,1710,-50,1708,245,1703,1602,1710,1620,1706,1700,1707,1720,1706,1736,1703,1741,1703,1783,1704,1826,1710,1918,1704,-106,1721,-94,1720,-63,1713,-52,1714,-38,1725,217,1725,1613,1723,1634,1717,1649,1716,1697,1714,1703,1719,1741,1722,1787,1718,1789,1724,1809,1720,1819,1723,1838,1724,1915,1723,-101,1736,-94,1727,-87,1727,201,1726,218,1733,234,1736,252,1737,1676,1725,1698,1730,1731,1725,1744,1727,1753,1729,1770,1731,1810,1731,1836,1727,1838,1737,1854,1732,-88,1744,-45,1745,237,1743,1537,1749,1549,1744,1559,1748,1658,1740,1679,1747,1690,1742,1722,1745,1745,1748,1752,1742,1769,1745,1833,1742,1857,1740,1864,1747,1882,1741,-106,1752,-56,1757,210,1753,228,1757,250,1758,1531,1759,1562,1761,1565,1761,1576,1755,1677,1753,1743,1756,1842,1759,1894,1751,-82,1763,-63,1769,202,1765,236,1768,258,1770,1518,1768,1547,1773,1559,1767,1698,1769,1713,1769,1816,1763,1845,1770,1859,1773,1865,1765,1889,1769,-106,1778,-82,1779,-64,1787,-58,1777,4,1787,238,1781,1495,1776,1509,1777,1723,1783,1746,1781,1759,1784,1815,1779,1877,1781,-92,1794,-84,1794,-75,1789,-59,1790,-48,1790,-10,1795,241,1789,260,1793,264,1793,1490,1793,1544,1799,1567,1794,1733,1793,1739,1791,1755,1789,1764,1796,1787,1795,1815,1790,1829,1793,1850,1792,-106,1800,-90,1802,-80,1807,-60,1803,-38,1805,-28,1805,-17,1811,6,1803,262,1808,270,1803,1499,1812,1504,1806,1539,1806,1560,1806,1572,1806,1598,1812,1618,1803,1633,1810,1650,1812,1667,1810,1704,1806,1758,1804,1787,1805,1809,1804,1852,1802,-109,1815,-82,1813,-69,1822,-55,1821,-38,1822,-36,1819,-14,1824,235,1818,271,1819,1611,1814,1624,1820,1649,1823,1669,1824,1684,1824,1716,1821,1731,1823,1747,1814,1754,1823,1791,1824,1803,1813,1832,1825,1864,1821,-72,1832,-61,1829,-38,1830,-28,1833,-24,1829,235,1831,247,1828,259,1830,269,1837,1484,1834,1493,1826,1521,1831,1539,1830,1572,1825,1583,1833,1588,1834,1632,1834,1644,1832,1671,1829,1723,1828,1775,1830,1800,1828,1808,1826,1871,1836,1878,1834,-35,1840,220,1847,234,1840,262,1846,274,1840,1507,1850,1537,1843,1573,1840,1577,1845,1650,1846,1681,1847,1697,1843,1704,1846,1747,1842,1751,1845,1764,1838,1775,1844,1826,1846,1854,1838,-64,1860,-31,1860,244,1859,293,1851,1501,1861,1529,1853,1538,1855,1575,1860,1621,1853,1630,1859,1646,1852,1668,1857,1675,1856,1709,1853,1739,1857,1755,1861,1787,1855,1789,1861,1801,1851,1857,1858,1896,1857,-79,1871,-72,1863,-11,1872,241,1873,258,1864,278,1863,302,1868,1472,1869,1500,1868,1534,1873,1562,1872,1616,1867,1629,1863,1638,1865,1699,1864,1708,1866,1718,1872,1761,1871,1772,1872,1786,1865,1855,1867,1863,1865,-110,1886,-91,1886,-80,1879,-35,1880,1,1886,18,1881,221,1885,255,1880,273,1887,286,1881,293,1878,302,1877,1458,1879,1485,1882,1532,1877,1540,1879,1560,1878,1563,1877,1605,1876,1628,1882,1645,1878,1695,1880,1719,1876,1752,1879,1765,1884,1777,1882,1865,1876,1900,1877,-135,1892,-103,1894,-91,1888,-81,1896,-52,1895,-33,1899,-18,1895,23,1891,25,1891,205,1896,227,1888,242,1891,272,1889,281,1896,1476,1891,1573,1897,1596,1895,1630,1896,1653,1898,1680,1892,1699,1891,1707,1897,1721,1895,1733,1895,1742,1893,1784,1892,1844,1899,1855,1891,1867,1893,-155,1901,-139,1901,-114,1908,-110,1903,-96,1910,-47,1907,-16,1905,3,1902,25,1908,231,1910,275,1908,275,1907,294,1900,308,1907,1458,1909,1479,1904,1568,1911,1589,1901,1606,1910,1624,1907,1640,1905,1709,1902,1765,1906,1782,1908,1832,1912,1852,1902,1864,1902,-71,1916,-54,1914,-40,1924,-26,1915,-15,1913,12,1918,32,1924,285,1913,1450,1924,1472,1917,1482,1924,1606,1919,1620,1919,1637,1917,1649,1918,1653,1922,1682,1919,1745,1915,1752,1923,1770,1923,1785,1915,1816,1924,1835,1925,-102,1935,-88,1933,-80,1935,-67,1931,-51,1928,-18,1934,17,1931,284,1937,292,1937,312,1929,313,1936,1432,1933,1441,1929,1453,1926,1463,1931,1478,1933,1530,1937,1540,1934,1600,1930,1604,1935,1618,1926,1634,1936,1640,1927,1753,1926,1773,1936,1824,1928,-108,1944,-86,1949,-62,1939,-43,1946,-30,1940,-13,1947,7,1942,28,1944,317,1941,1358,1949,1415,1942,1433,1944,1456,1945,1532,1943,1548,1947,1569,1950,1597,1950,1610,1945,1624,1950,1635,1947,1772,1950,1787,1950,1803,1943,-116,1954,-92,1950,-84,1953,-71,1957,-54,1952,-41,1954,-16,1956,-5,1958,7,1952,18,1957,221,1960,299,1956,308,1955,318,1955,335,1958,1385,1951,1390,1962,1409,1961,1418,1958,1444,1960,1456,1957,1527,1961,1540,1951,1554,1954,1587,1961,1653,1953,1730,1951,-148,1965,-119,1972,-110,1963,-63,1970,-54,1968,-39,1968,-32,1970,-3,1967,9,1971,42,1972,226,1966,239,1973,307,1969,315,1968,327,1965,340,1966,373,1967,1335,1966,1353,1967,1364,1964,1378,1969,1521,1968,1526,1969,1581,1968,1589,1964,1627,1969,-96,1981,-75,1984,-70,1982,-52,1976,-40,1983,-14,1981,-8,1977,2,1977,222,1980,228,1978,244,1984,320,1975,1322,1986,1339,1976,1355,1976,1373,1986,1479,1985,1531,1983,1539,1981,1576,1976,1590,1985,1607,1975,1632,1976,1659,1982,-166,1989,-159,1990,-131,1997,-83,1990,-68,1989,47,1989,54,1989,233,1993,244,1993,251,1994,369,1997,390,1994,1248,1996,1253,1997,1362,1996,1458,1993,1466,1990,1505,1999,1516,1994,1532,1991,1561,1997,1575,1993,1578,1996,1591,1992,1603,1989,1616,1992,1639,1991,-153,2011,-116,2007,-111,2007,-93,2001,50,2004,236,2008,243,2004,368,2011,379,2008,1234,2011,1294,2008,1438,2003,1455,2003,1483,2012,1507,2006,1583,2006,1589,2012,-184,2020,-150,2018,-148,2025,-137,2020,-118,2024,-106,2024,-99,2019,-85,2015,224,2014,228,2013,393,2019,400,2018,419,2025,1230,2014,1268,2016,1286,2024,1290,2017,1308,2016,1334,2024,1351,2018,1461,2023,1486,2025,1488,2016,1511,2021,1519,2023,1569,2013,1587,2016,1602,2018,1621,2015,-229,2035,-216,2028,-192,2034,-176,2028,-174,2036,-162,2029,-121,2026,-89,2029,-81,2029,8,2031,408,2034,1263,2025,1322,2027,1338,2035,1582,2036,1626,2027,-246,2043,-237,2049,-217,2043,-188,2041,-110,2039,-84,2044,-66,2046,-57,2038,-50,2042,6,2045,209,2041,221,2048,421,2043,429,2047,471,2043,1196,2047,1221,2044,1232,2041,1258,2048,1279,2039,1309,2048,1345,2043,1541,2042,1569,2047,-259,2057,-245,2059,-221,2052,-204,2051,-105,2061,-99,2056,-79,2054,7,2058,419,2058,432,2057,454,2057,1223,2057,1238,2062,1312,2054,1337,2052,1483,2060,1551,2053,1576,2055,1589,2060,-287,2064,-268,2072,-258,2065,-249,2073,-235,2075,-215,2069,-109,2064,10,2070,13,2069,458,2070,486,2075,499,2071,511,2068,1221,2066,1232,2066,1267,2067,1282,2063,1337,2075,1461,2066,1489,2066,1507,2065,1522,2067,1529,2067,1538,2073,1552,2074,-301,2083,-288,2083,-277,2081,-271,2086,-255,2080,-241,2080,-211,2075,-14,2087,12,2076,22,2076,467,2087,516,2078,1227,2083,1246,2077,1262,2075,1264,2086,1298,2087,1308,2085,1469,2083,1483,2076,1490,2086,1500,2081,1524,2078,1540,2081,-321,2098,-305,2094,-258,2095,-11,2097,36,2090,477,2098,504,2088,1174,2092,1248,2093,1263,2091,1311,2095,1329,2099,1477,2096,1489,2096,1505,2100,1536,2090,1555,2088,1567,2088,-324,2102,-8,2105,490,2109,510,2105,523,2102,535,2102,1147,2102,1259,2112,1275,2106,1325,2108,1328,2106,1470,2110,1501,2102,1522,2111,1530,2103,-334,2115,-325,2123,52,2124,495,2123,503,2123,516,2123,529,2116,1183,2125,1244,2121,1255,2116,1327,2116,1491,2119,1503,2122,1520,2114,1532,2119,1547,2121,-316,2135,67,2133,503,2127,517,2132,531,2127,538,2133,1163,2130,1218,2135,1228,2135,1242,2137,1254,2127,1500,2135,1506,2134,-325,2148,423,2150,457,2142,562,2146,577,2145,1139,2148,1169,2147,1180,2147,1198,2142,1211,2145,1218,2138,1492,2146,1527,2147,1549,2146,-344,2158,397,2157,402,2157,431,2152,1143,2161,1190,2152,1202,2151,1219,2159,1226,2153,1485,2160,1500,2150,1508,2156,1517,2161,-347,2175,-332,2170,421,2165,564,2171,579,2172,620,2172,1133,2171,1145,2172,1152,2168,1196,2167,1209,2168,1226,2168,1284,2166,1311,2174,1466,2173,1483,2173,-343,2185,578,2178,589,2180,605,2183,1139,2182,1162,2187,1163,2177,1195,2184,1231,2181,1275,2182,1278,2184,1348,2175,1441,2182,-359,2191,-332,2199,-316,2197,607,2197,634,2193,673,2196,677,2194,688,2192,712,2198,738,2199,983,2189,1151,2193,1258,2194,1267,2188,1280,2196,1297,2192,1304,2198,1324,2192,1335,2191,1347,2196,1391,2198,1408,2192,1446,2191,1458,2193,1497,2195,-363,2202,-355,2212,-340,2209,-328,2203,-5,2212,579,2208,599,2205,605,2212,632,2211,677,2204,691,2204,703,2208,721,2212,921,2200,963,2212,975,2206,1123,2200,1143,2210,1182,2202,1198,2200,1211,2209,1217,2204,1231,2209,1264,2204,1313,2212,1350,2207,1382,2207,-370,2214,-361,2217,-314,2220,-299,2215,601,2224,662,2218,667,2223,737,2220,760,2216,838,2221,960,2213,977,2216,1095,2217,1119,2213,1259,2216,1273,2220,1284,2217,1369,2214,-405,2236,-383,2230,-368,2231,-362,2230,608,2233,720,2235,726,2233,750,2234,758,2225,773,2233,795,2235,816,2229,840,2226,852,2234,864,2228,884,2237,895,2228,903,2234,963,2229,975,2235,993,2233,1027,2230,1069,2233,1084,2235,1088,2233,1110,2234,1117,2227,1199,2234,1208,2234,1272,2236,1282,2230,1299,2237,1326,2230,-381,2249,-363,2238,-346,2247,745,2241,758,2249,773,2244,806,2241,836,2240,839,2239,908,2249,927,2246,1021,2249,1135,2249,1173,2243,1195,2239,1231,2239,1260,2242,1291,2242,1313,2250,-398,2259,-378,2260,-357,2252,795,2260,808,2261,830,2254,881,2257,902,2254,957,2254,982,2257,990,2253,1017,2252,1038,2251,1052,2253,1065,2252,1086,2254,1109,2253,1115,2256,1126,2262,1168,2262,1193,2255,1222,2259,1232,2253,1268,2255,1301,2260,1316,2252,1330,2262,-396,2268,-371,2269,-355,2267,772,2271,790,2266,849,2267,875,2270,904,2268,915,2271,930,2265,956,2266,987,2272,1023,2266,1044,2264,1054,2272,1071,2273,1082,2267,1116,2270,1139,2274,1166,2264,1198,2265,1217,2266,1241,2263,1262,2273,1266,2274,1312,2274,-407,2284,-387,2283,717,2286,749,2282,756,2281,831,2286,956,2280,1018,2283,1027,2286,1046,2280,1057,2284,1091,2281,1101,2277,1137,2276,1147,2278,1152,2285,1174,2281,1179,2275,1208,2286,1219,2287,1262,2281,-425,2292,-417,2297,-393,2288,698,2295,729,2299,962,2297,982,2296,991,2288,1037,2291,1040,2290,1058,2288,1097,2296,1118,2296,1156,2291,1185,2299,1207,2288,1219,2299,1237,2293,1249,2289,715,2302,725,2311,748,2308,859,2307,978,2306,989,2310,1022,2307,1031,2309,1043,2306,1053,2305,1068,2311,1106,2308,1125,2302,1146,2303,1152,2305,1196,2302,1237,2307,-410,2320,696,2317,936,2322,1024,2323,1037,2313,1056,2318,1111,2313,1124,2323,1145,2317,1159,2322,1172,2314,979,2336,993,2329,1009,2327,1039,2327,1051,2329,1067,2330,1084,2329,1163,2327,934,2344,950,2344,1009,2343,1028,2339,1039,2348,1051,2346,1087,2343,1181,2343,1188,2343,-424,2352,968,2351,1005,2353,1046,2357,1072,2356,1082,2360,1095,2354,1190,2359,1201,2351,1219,2355,1233,2360,-441,2367,-436,2365,1031,2365,1043,2373,1061,2367,1090,2364,1162,2374,1182,2364,1192,2364,1207,2367,-449,2376,976,2378,1069,2375,1143,2384,1193,2381,1203,2387,1213,2380,1079,2392,1189,2388,1204,2398,1225,2398,1240,2397,1262,2391,1263,2392,1328,2394,-475,2406,1077,2404,1123,2408,1213,2404,1275,2409,1093,2421,1132,2414,1141,2419,1261,2422,1289,2413,1339,2420,-466,2431,1084,2433,1093,2436,1121,2433,1131,2431,1249,2428,1254,2436,1310,2432,1325,2427,-460,2448,1037,2450,1043,2448,1069,2445,1089,2444,1109,2449,1113,2446,1131,2438,1250,2439,1254,2438,1275,2439,1324,2448,1326,2448,1033,2456,1047,2455,1056,2462,1079,2461,1101,2454,1259,2457,1266,2461,1321,2454,1328,2454,-459,2475,1033,2467,1073,2465,1079,2472,1094,2473,1110,2467,1135,2464,1138,2463,1222,2468,1276,2463,1317,2471,-453,2478,1047,2481,1183,2481,1202,2480,1220,2476,1267,2483,1316,2477,-452,2497,-441,2497,1036,2496,1039,2497,1053,2491,1189,2497,1206,2499,1250,2491,1298,2495,1302,2495,1319,2488,-456,2510,1008,2506,1043,2503,1055,2501,1068,2504,1091,2502,1113,2501,1131,2509,1189,2505,1204,2506,1222,2505,1256,2507,1272,2502,1282,2511,-415,2521,1006,2516,1037,2522,1064,2518,1092,2518,1123,2519,1154,2513,1171,2524,1235,2521,1255,2514,-476,2525,-457,2528,-441,2527,-422,2527,1037,2528,1081,2536,1112,2528,1146,2527,1240,2529,-441,2541,965,2544,1045,2549,1061,2540,1074,2541,1120,2546,1169,2546,1178,2547,1198,2541,-441,2562,1112,2555,1123,2552,1129,2562,1143,2552,1156,2561,-372,2574,-356,2565,-348,2570,925,2566,957,2565,974,2565,1055,2564,1073,2566,1079,2574,1097,2565,1137,2565,1148,2569,-413,2582,-387,2582,-364,2577,-351,2582,-347,2578,-325,2582,877,2582,945,2584,999,2577,1054,2582,1085,2586,1093,2580,1111,2581,-376,2597,-374,2594,839,2598,855,2588,872,2589,883,2596,913,2592,929,2596,948,2595,971,2600,998,2591,1026,2599,1059,2595,1074,2591,1078,2599,-338,2605,-318,2602,789,2605,856,2602,897,2602,902,2602,919,2605,941,2602,968,2603,1007,2609,1020,2607,1036,2611,-379,2613,-356,2623,-341,2614,711,2619,749,2621,788,2613,800,2622,825,2622,842,2624,888,2618,902,2615,917,2618,-352,2631,-345,2629,734,2633,748,2636,775,2632,795,2629,808,2626,825,2627,853,2630,907,2629,924,2626,926,2634,980,2635,-309,2647,690,2646,766,2645,861,2641,890,2645,926,2647,-332,2655,-316,2659,-311,2662,691,2650,725,2658,748,2653,795,2655,817,2660,879,2662,897,2660,916,2658,984,2656,995,2651,1003,2651,-328,2674,-324,2673,-301,2665,715,2668,767,2673,799,2674,863,2665,884,2672,898,2670,929,2663,967,2663,986,2668,656,2687,666,2679,725,2684,932,2681,-317,2694,632,2694,643,2688,668,2692,678,2691,698,2696,969,2699,-344,2707,-313,2711,583,2702,595,2701,-325,2716,566,2722,-323,2730,-312,2733,-293,2727,-285,2737,253,2728,401,2735,507,2732,549,2727,-368,2745,-323,2742,-301,2748,-280,2747,250,2749,273,2743,284,2742,371,2742,400,2748,423,2748,444,2744,453,2738,498,2738,522,2748,-333,2752,-283,2752,185,2760,192,2756,204,2761,263,2756,370,2757,377,2753,421,2760,482,2760,-316,2763,-295,2773,-263,2766,-260,2774,179,2773,214,2767,314,2770,370,2770,-355,2778,-320,2777,-279,2778,-263,2776,-253,2779,11,2785,21,2782,46,2780,114,2778,156,2787,174,2785,189,2777,214,2780,239,2777,285,2783,289,2778,321,2780,338,2775,-356,2799,-329,2798,-306,2794,-284,2795,-264,2797,-39,2791,-14,2789,22,2796,40,2791,79,2797,88,2797,100,2794,129,2789,292,2791,-344,2809,-314,2811,-303,2806,-269,2812,-38,2801,-335,2824,-308,2816,-297,2819,-271,2818,-50,2816,-63,2837,-55,2829,-336,2849,-275,2844,-82,2846,-68,2841,-55,2848,-561,2852,-326,2861,-265,2862,-136,2855,-55,2856,-570,2863,-308,2873,-277,2868,-143,2864,-105,2868,-589,2886,-568,2879,-560,2882,-534,2880,-483,2882,-461,2876,-449,2885,-294,2876,-118,2877,-564,2889,-530,2892,-521,2897,-503,2889,-290,2890,-274,2888,-260,2888,-176,2899,-95,2896,-66,2890,-592,2904,-584,2911,-527,2909,-493,2907,-467,2905,-343,2900,-332,2908,-320,2907,-178,2900,-175,2903,-616,2922,-601,2922,-588,2921,-567,2914,-562,2924,-543,2920,-510,2924,-489,2914,-460,2924,-444,2924,-433,2915,-320,2920,-299,2913,-286,2919,-191,2920,-165,2915,-588,2930,-587,2936,-556,2936,-538,2927,-535,2934,-503,2927,-471,2931,-408,2929,-338,2934,-293,2927,-193,2935,-153,2935,-631,2947,-610,2944,-596,2938,-535,2949,-522,2939,-478,2946,-443,2950,-432,2944,-408,2941,-341,2942,-306,2944,-295,2947,-226,2938,-224,2947,-188,2948,-164,2948,-552,2961,-529,2961,-499,2960,-435,2958,-424,2958,-407,2960,-393,2952,-360,2961,-343,2956,-322,2961,-311,2959,-222,2951,-190,2953,-187,2958,-616,2966,-611,2969,-555,2974,-508,2965,-467,2971,-439,2964,-416,2974,-403,2966,-387,2973,-375,2964,-361,2963,-324,2964,-301,2971,-193,2968,-608,2984,-550,2983,-490,2983,-486,2986,-474,2976,-393,2984,-369,2986,-226,2986,-221,2982,-630,2996,-609,2990,-594,2992,-541,2998,-500,2997,-469,2989,-453,2995,-421,2998,-407,2989,-379,2997,-358,2996,-308,2994,-257,2997,-236,2990,-182,2997,-172,2999],sand:[-217,-3399,-316,-3341,-238,-3046,-178,-3019,-158,-2906,-307,-2711,-99,-2707,-282,-2528,-86,-2193,-99,-2014,-1039,-1995,-76,-1969,-73,-1972,-684,-1944,-667,-1917,-381,-1863,-397,-1850,-136,-1843,-491,-1759,-475,-1747,-459,-1722,-456,-1680,-461,-1465,-492,-1456,-442,-1363,-664,-1345,-352,-1317,-843,-1273,-979,-1250,-492,-1249,2102,-1246,-500,-1235,-332,-1233,-260,-1235,1959,-1227,1894,-1203,2395,-1175,-274,-1161,1832,-1148,1889,-1096,222,-1085,194,-1062,2560,-1034,2549,-1021,-357,-1003,1624,-1001,1536,-983,239,-956,1659,-935,1552,-907,325,-825,1660,-799,2658,-753,2650,-748,-599,-730,1555,-702,2631,-710,516,-699,576,-697,-541,-557,699,-551,2119,-552,813,-492,-791,-485,2538,-478,-893,-475,-839,-452,2246,-449,1251,-428,1283,-436,2345,-432,864,-415,-860,-409,-801,-364,2239,-367,2206,-340,-873,-308,1280,-301,1140,-299,1078,-282,1347,-280,-830,-264,1191,-268,1099,-244,982,-234,1376,-207,964,-199,-793,-174,1399,-128,-806,-118,-759,-109,2624,-60,-786,-37,1471,-17,-760,19,1757,16,-809,30,-781,29,-733,53,2300,71,2382,71,-772,105,-759,111,1863,103,-757,113,2168,121,-865,137,-590,136,2215,130,2562,133,1216,146,1500,147,2393,160,-1089,167,2210,164,-599,184,1877,200,2385,191,2421,189,2449,219,-1135,251,542,252,971,253,-496,273,1018,266,-1145,285,-455,286,-415,284,940,276,-424,297,417,321,436,328,516,329,-348,343,-280,353,446,360,495,382,-186,400,-1073,402,-195,407,-1125,449,-220,478,-216,498,-226,507,-550,592,-524,621,176,624,-268,635,-216,647,-280,660,228,661,251,687,-274,700,-157,748,-216,781,-173,810,-156,810,288,820,315,853,-238,923,251,973,329,969,-635,976,-1050,1001,-214,1005,318,1006,301,1025,-1050,1056,-223,1061,-704,1097,-1014,1119,-990,1125,303,1139,202,1211,1667,1220,206,1258,-41,1340,1606,1362,1634,1358,-110,1366,-87,1378,1769,1387,32,1430,1659,1428,-78,1443,0,1478,202,1488,1540,1537,1779,1549,194,1587,1843,1603,19,1692,1866,1693,-23,1780,31,1866,176,1870,232,1941,351,1982,-26,2012,1428,2020,289,2047,349,2059,-155,2067,126,2064,-234,2086,-140,2080,-87,2079,-56,2093,1381,2108,54,2131,156,2137,217,2148,1350,2151,368,2171,455,2172,543,2167,847,2288,779,2312,814,2319,868,2325,1102,2340,929,2359,1019,2386,-412,2402,1007,2405,970,2421,966,2429,1169,2430,1151,2486,869,2548,893,2551,-394,2579,-315,2590,-294,2707,432,2708,341,2721,212,2741,-248,2760,-221,2916],stones:[-253,-3145,-210,-3099,-205,-2324,-233,-2280,-247,-2264,-81,-2033,-62,-1969,-127,-1891,-405,-1842,-439,-1604,-521,-1400,-635,-1362,-600,-1302,-235,-1276,-852,-1205,2394,-1202,2335,-1190,-328,-1175,-466,-1133,173,-1130,165,-1088,2023,-839,1657,-827,1614,-781,1904,-625,1863,-592,687,-579,-673,-568,496,-575,-740,-510,-835,-498,-725,-482,-892,-373,1292,-302,1197,-291,-897,-282,1006,-250,1142,-241,1417,-245,1097,-236,905,-201,1382,-183,-526,-118,-76,181,-709,206,-1096,214,-648,256,-170,264,-342,335,-211,357,-280,390,-193,393,-225,459,-242,517,358,543,-84,567,300,578,-195,621,-246,682,-191,679,283,683,-904,693,-730,747,-244,855,-1092,901,-211,1e3,-227,1021,-207,1075,193,1277,228,1304,162,1344,-117,1377,79,1395,1793,1518,-14,1647,203,1962,279,2e3,159,2048,277,2078,145,2125,264,2120,473,2117,265,2125,404,2168,53,2222,833,2297,923,2365,1187,2412,928,2442,1176,2444,1194,2447,1001,2462]},hh=40503;function gh(){hh=hh+0x6d2b79f5|0;let e=Math.imul(hh^hh>>>15,1|hh);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}var _h=(e,t)=>e+(t-e)*gh(),vh=Math.PI*2,yh=[],bh=[];function xh(e,t,n,r,i){yh.push(e,t,n,gh()),bh.push(r,i,_h(0,vh))}function Sh(e,t){return!xu.some(n=>Math.hypot(n.x-e,n.z-t)<n.r*.95)&&!bu.some(n=>Math.hypot(n.x-e,n.z-t)<.45*n.size)}for(let e=0;e<mh.turf.length;e+=2){let t=mh.turf[e]/100,n=mh.turf[e+1]/100;Sh(t,n)&&xh(t,0,n,_h(.07,.17),_h(.03,.075))}for(let e=0;e<mh.sand.length;e+=2){let t=mh.sand[e]/100,n=mh.sand[e+1]/100;Sh(t,n)&&xh(t,0,n,_h(.05,.11),_h(.02,.045))}function Ch(e,t){return .5+.25*(Math.sin(e*.11+1.3)*Math.cos(t*.13-.7)+Math.sin(e*.047-t*.061+2))}var wh=new Float32Array(26e3);for(let e=0;e<6500;e++){let t=0,n=0;for(let e=0;e<5;e++){let e=_h(0,vh),r=40+118*gh()**.85;if(t=Math.cos(e)*r,n=Math.sin(e)*r,gh()<.12+1.1*N.smoothstep(Ch(t,n),.42,.72))break}wh.set([t,n,_h(0,vh),gh()],e*4)}var Th=nu(6,1,.85);Th.setAttribute(`aTuft`,new O(wh,4));var Eh=new on(Th,new el({uniforms:tu,lights:!0,side:2,blending:0,vertexShader:ru(400,54,175,.105,.85),fragmentShader:iu}),6500);Eh.name=`Grass on the hills`,Eh.frustumCulled=!1,Eh.receiveShadow=!0,yc.add(Eh);var eg=[];for(let e=0;e<110;e++){let t=e*2.39996+.4,n=50+85*Math.sqrt((e+.5)/110),r=Math.cos(t)*n,i=Math.sin(t)*n,a=_h(1.4,4.2),o=gh(),s=8+Math.floor(20*gh());for(let e=0;e<s;e++){let e=_h(0,vh),t=a*gh()**.8,n=gh()<.8?o:gh();eg.push(r+Math.cos(e)*t,i+Math.sin(e)*t*.7,gh(),n)}}var tg=new I,ng=[0,0,0],rg=[];for(let e=0;e<6;e++)ng.push(Math.cos(e/6*vh),Math.sin(e/6*vh),0),rg.push(0,1+e,1+(e+1)%6);tg.setAttribute(`position`,new ct(new Float32Array(ng),3)),tg.setIndex(rg),tg.setAttribute(`aSpot`,new O(new Float32Array(eg),4));var ig=new on(tg,new el({uniforms:{uWave:ul.uWave,uFrom:ul.uFrom,uSun:H.uSun,uSunTint:H.uSunTint,uShade:H.uShade,uHaze:H.uHaze},side:2,blending:0,vertexShader:`
attribute vec4 aSpot; // xz, seed, hue
${dl}
${fl}
${vl}
varying vec3 vWorld;
varying vec3 vPetal;
varying vec2 vAt;
void main() {
    vAt = position.xy;
    vec2 at = aSpot.xy; float age = wakeAge(at) - fract(aSpot.z * 5.3) * 0.75, away = distance(cameraPosition.xz, at);
    float size = sprout(age * 0.95) * smoothstep(38.0, 48.0, away) * (0.075 + 0.075 * fract(aSpot.z * 3.7)) * (1.0 + away * 0.006);
    vWorld = vec3(at.x, landHeight(at) + 0.42 + 0.30 * aSpot.z, at.y);
    vPetal = aSpot.w < 0.50 ? vec3(0.93, 0.92, 0.84) : aSpot.w < 0.84 ? vec3(0.96, 0.74, 0.12) : vec3(0.36, 0.58, 0.95);
    if (size < 0.002) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    vec3 look = normalize(cameraPosition - vWorld), across = normalize(cross(vec3(0.0, 1.0, 0.0), look)), up = cross(look, across);
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld + (across * position.x + up * position.y * 0.72) * size, 1.0);
}`,fragmentShader:`
${cl}
varying vec3 vWorld;
varying vec3 vPetal;
varying vec2 vAt;
void main() {
    // Five petals round a yellow heart, once a flower is more than a few pixels large.
    float r = length(vAt), large = 1.0 - smoothstep(0.10, 0.22, fwidth(r));
    if (r > mix(0.86, 0.56 + 0.32 * abs(cos(2.5 * atan(vAt.y, vAt.x + 0.0001))), large)) discard;
    vec3 c = mix(vPetal * (0.84 + 0.18 * r), vec3(0.92, 0.60, 0.10), (1.0 - smoothstep(0.20, 0.28, r)) * large);
    gl_FragColor = vec4(graded(inHaze(sunlit(c, 0.92), vWorld), vWorld), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),eg.length/4);ig.name=`Flowers on the hills`,ig.frustumCulled=!1,yc.add(ig);var ag=[];function og(e){Math.hypot(e.x,e.z)-e.r<56&&ag.push(e)}var sg=Math.PI*2,cg=Tc.gltf(`assets/models/rocks.glb`).scene,lg=Tc.gltf(`assets/models/scree.glb`).scene,ug=new Map;function dg(e,t,n=!0){let r=ug.get(e);if(r!==void 0)return r;let i=e.startsWith(`Pebble`),a=(i?lg:cg).getObjectByName(e),o=i?a:cg.getObjectByName(`Rough${e}`);if(!(a instanceof A)||!(o instanceof A))throw Error(`no baked rock ${e}`);let s=new I,c=a.geometry,l=o.geometry.getAttribute(`position`),u=o.geometry.getAttribute(`normal`),d=[];s.setAttribute(`position`,c.getAttribute(`position`)),s.setAttribute(`normal`,c.getAttribute(`normal`)),s.setAttribute(`aLook`,c.getAttribute(`color`)),s.setAttribute(`aLayer`,c.getAttribute(`uv`)),s.setIndex(c.getIndex());for(let e=0;e<l.count;e++)d.push([l.getX(e),l.getY(e),l.getZ(e),u.getY(e)]);let f={shape:{fine:s,rough:o.geometry,spots:d,high:t,outline:function(e,t){let n=Array(32).fill(0);for(let r of e){if(r[1]<-.2*t||r[1]>.14*t)continue;let e=Math.floor((Math.atan2(r[2],r[0])/sg+1)*32+.5)%32;n[e]=Math.max(n[e],Math.hypot(r[0],r[2]))}let r=n.map((e,t)=>e>0?e:Math.max(n[(t+1)%32],n[(t+31)%32],n[(t+2)%32],n[(t+30)%32]));return r.map((e,t)=>.5*e+.25*(r[(t+1)%32]+r[(t+31)%32]))}(d,t)},shades:n,puts:[]};return ug.set(e,f),f}var fg=new du(1618),pg=[];function mg(e,t,n,r,i,a,o,s){let c=dg(e,n),l=a/t,u=o/n,d=Math.cos(s),f=Math.sin(s),p=c.shape.outline,m=_l(r,i),h=m;for(let e=0;e<32;e+=4){let t=e/32*sg,n=p[e]*l;h=Math.min(h,_l(r+Math.cos(t)*n,i+Math.sin(t)*n))}if(m=m*.55+h*.45,c.puts.push({x:r,y:m,z:i,r:l,h:u,turn:s,late:fg.range(0,.12),high:o}),a<.4)return;o>=.42&&og({x:r,z:i,r:a*.92,top:m+o,kind:`rock`});for(let e of c.shape.spots)e[3]>.92&&e[1]>.3*n&&fg.next()<.4&&pg.push([(e[0]*d+e[2]*f)*l+r,e[1]*u+m,(e[2]*d-e[0]*f)*l+i,1,1]);let g=Math.hypot(r,i)>25?N.clamp(a*.8,1.1,2):1;for(let e=0;e<32;e++){if(fg.next()>.8)continue;let t=(e+fg.range(-.4,.4))/32*sg,n=p[e]*l+fg.range(-.02,.1),a=Math.cos(t)*n,o=Math.sin(t)*n,s=a*d+o*f+r,c=o*d-a*f+i;pg.push([s,_l(s,c),c,0,g])}}function hg(e,t,n,r){mg(`Stone${Math.floor(fg.next()*6)}`,1,.75,e,t,n,r,fg.range(0,sg))}function gg(e,t,n){mg(`Pebble${Math.floor(fg.next()*6)}`,1,.62,e,t,n,n*fg.range(.45,.85),fg.range(0,sg))}function _g(e,t,n,r,i,a,o){let s=dg(n,r).shape.outline,c=fg.range(0,sg),l=Math.cos(a),u=Math.sin(a);for(let n=0;n<o;n++){let r=n%3==0?fg.range(0,sg):c+fg.range(-1,1)*fg.range(.2,1.5),a=Math.floor((r/sg+2)*32)%32,o=.035+.13*fg.next()**2.2*Math.sqrt(i),d=s[a]*i+o*fg.range(.2,.9)+.55*fg.next()**2.4,f=Math.cos(r)*d,p=Math.sin(r)*d,m=e+f*l+p*u,h=t+p*l-f*u,g=ad(m,h)<-.35;g&&(o<.07||n%2==0)||gg(m,h,g?o*1.4:o)}}xu.forEach((e,t)=>{mg(`Near${t}`,e.r,e.h,e.x,e.z,e.r,e.h,0),_g(e.x,e.z,`Near${t}`,e.h,1,0,26);let n=3+Math.floor(fg.next()*2),r=fg.range(0,sg),i=dg(`Near${t}`,e.h).shape.outline;for(let t=0;t<n;t++){let n=r+t*fg.range(.55,.95),a=e.r*(t===0?fg.range(.36,.46):fg.range(.14,.27)),o=i[Math.floor((n/sg+1)*32)%32]+a*(t===0?.35:fg.range(.45,1.3));hg(e.x+Math.cos(n)*o,e.z+Math.sin(n)*o,a,Math.min(e.h*.7,a*fg.range(.6,.95)))}}),[[-128,29.5,2.7],[-62,29,2.4],[-20,30,3],[24,28.6,2.2],[66,29.6,2.6],[118,29,2.3],[160,30,3],[201,28.6,2.1],[-108,44,3.4],[-48,47,4],[150,52,4.2],[40,50,3.8]].forEach(([e,t,n],r)=>{let i=e/180*Math.PI,a=Math.cos(i)*t,o=Math.sin(i)*t;if(Math.abs(a-hl(o))<n+2.2)return;let s=`Great${r%6}`,c=fg.range(0,sg);mg(s,3,2.8,a,o,n,n*fg.range(.78,1.05),c),t<32&&_g(a,o,s,2.8,n/3,c,14);for(let e=0;e<4;e++){let t=i+Math.PI/2+e*1.57+fg.range(-.5,.5),s=n*fg.range(.26,.66),c=n*fg.range(.95,1.2)+s*.45,l=a+Math.cos(t)*c,u=o+Math.sin(t)*c,d=s*fg.range(.6,1);s>1.25?mg(`Great${(r+e*2+1)%6}`,3,2.8,l,u,s,d,fg.range(0,sg)):hg(l,u,s,d)}});for(let e=0;e<46;e++){let t=e*2.39996,n=12+34*Math.sqrt(fg.next()),r=Math.cos(t)*n,i=Math.sin(t)*n,a=ad(r,i);if(a>-.2||xu.some(e=>Math.hypot(e.x-r,e.z-i)<e.r+1))continue;let o=a<-1.1;if(o&&e%3!=0)continue;let s=o?fg.range(.52,.74):fg.range(.16,.42);hg(r,i,s,s*(o?fg.range(.85,1.05):fg.range(.45,.8)))}for(let e=0;e<mh.stones.length;e+=2){let t=mh.stones[e]/100,n=mh.stones[e+1]/100;xu.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+.3)||gg(t,n,.022+.06*fg.next()**2)}xu.forEach((e,t)=>{_g(e.x,e.z,`Near${t}`,e.h,1,0,18)});function vg(e){return e.colorSpace=``,e.wrapS=j,e.wrapT=j,e.anisotropy=4,e}var yg=vg(Tc.texture(`assets/textures/field/rock.webp`)),bg=vg(Tc.texture(`assets/textures/field/rockface.webp`)),xg=`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_vertex>
attribute vec2 aBase; // height of the whole rock, and how much later it comes
attribute vec4 aLook; // worn, hollow, open to the sky
attribute vec2 aLayer; // the layer it lies in, the tone of its flake
${gc}
${dl}
${fl}
${vl}
${bl}
${ll}
varying vec3 vWorld;
varying vec3 vRest;
varying vec3 vUp;
varying vec3 vMagic;
varying vec4 vFoot; // height above the ground, age, layer, height of the whole rock
varying vec4 vLook; // worn, hollow, open, tone
void main() {
    vec3 foot = instanceMatrix[3].xyz, rest = (instanceMatrix * vec4(position, 1.0)).xyz;
    mat3 m = mat3(instanceMatrix); vec3 up1 = normalize(m * (normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2]))));
    float age = wakeAge(foot.xz) - 0.10 - aBase.y, high = aBase.x;
    vRest = rest; vUp = up1; vFoot = vec4(rest.y - landHeight(rest.xz), age, aLayer.x, high); vLook = vec4(aLook.xyz, aLayer.y); vMagic = vec3(0.0); vWorld = rest;
    vec4 mvPosition = vec4(0.0); vec3 transformedNormal = vec3(0.0, 1.0, 0.0);
    // 小石は、上に物を置いたり下を掘ったりすると消える。
    vec4 made = worksAt(foot.xz);
    if (age <= 0.0 || (high < 0.42 && (max(made.r, made.g) > 0.5 || overHole(foot.xz)))) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    // It heaves up through the soil in two pushes, rocking as it comes, and settles.
    float up = mix(smoothstep(0.0, 0.55, age), sprout(age * 0.95), 0.6), rock1 = exp(-age * 3.4) * sin(age * 13.0) * 0.16;
    vec3 p = rest - foot;
    p.y += p.x * rock1; p.x -= p.y * rock1;
    p.y -= (high + 0.35) * (1.0 - up);
    vWorld = vec3(foot.x, foot.y * smoothstep(0.0, 1.5, age + 0.10), foot.z) + p;
    transformedNormal = normalize((viewMatrix * vec4(up1, 0.0)).xyz);
    mvPosition = viewMatrix * vec4(vWorld, 1.0);
    vMagic = lamplight(mvPosition.xyz, transformedNormal);
    gl_Position = projectionMatrix * mvPosition;
    #include <shadowmap_vertex>
}`,Sg=`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${dl}
${cl}
${xl}
uniform sampler2D uStrokes;
varying vec3 vWorld;
varying vec3 vRest;
varying vec3 vUp;
varying vec3 vMagic;
varying vec4 vFoot;
varying vec4 vLook;
uniform sampler2D uFace;
void main() {
    thinNear(vWorld);
    vec3 flat1 = normalize(vUp), p = vRest; float worn = vLook.x, hollow = vLook.y, open = mix(vLook.z, max(vLook.z, 0.72), smoothstep(0.18, 0.04, vFoot.x)), tone = vLook.w;
    // Brush strokes laid on from the side a spot looks to.
    vec3 w = pow(abs(flat1), vec3(6.0)); w /= w.x + w.y + w.z;
    const float size = 0.33;
    vec3 t = texture2D(uStrokes, p.zy * size).rgb * w.x + texture2D(uStrokes, p.xz * size).rgb * w.y + texture2D(uStrokes, p.xy * size + 0.37).rgb * w.z;
    float away = distance(cameraPosition, vWorld), near = 1.0 - smoothstep(12.0, 55.0, away), broad = t.r - 0.5, fine = (t.b - 0.5) * near, wide = noise2(p.xz * 0.8 + p.y * 0.6);
    // The chiselled face, laid on in the same way: how it leans turns the light, facet by facet; its cracks and a few of its crests are painted.
    const float tile = 0.38462;
    vec3 r1 = texture2D(uFace, p.zy * tile).rgb - 0.5, r2 = texture2D(uFace, p.xz * tile).rgb - 0.5, r3 = texture2D(uFace, p.xy * tile + vec2(0.37, 0.21)).rgb - 0.5;
    vec3 lean = vec3(0.0, r1.y, r1.x) * w.x + vec3(r2.x, 0.0, r2.y) * w.y + vec3(r3.x, r3.y, 0.0) * w.z;
    // The same face once more, much smaller: grain and pits, which only a near lens sees.
    const float small1 = 1.41;
    vec3 g1 = texture2D(uFace, p.zy * small1 + 0.31).rgb - 0.5, g2 = texture2D(uFace, p.xz * small1 + 0.57).rgb - 0.5, g3 = texture2D(uFace, p.xy * small1 + 0.13).rgb - 0.5;
    lean += (vec3(0.0, g1.y, g1.x) * w.x + vec3(g2.x, 0.0, g2.y) * w.y + vec3(g3.x, g3.y, 0.0) * w.z) * 0.30;
    float grain = g1.z * w.x + g2.z * w.y + g3.z * w.z;
    vec3 n = normalize(flat1 - lean * 2.5); float line = r1.z * w.x + r2.z * w.y + r3.z * w.z, crest = clamp(line * 2.2, 0.0, 1.0), crack = clamp(-line * 2.1, 0.0, 1.0);
    float level = smoothstep(0.35, 0.85, flat1.y), foot = vFoot.x / clamp(vFoot.w * 0.9, 0.06, 1.0); // foot: 0 on the ground, 1 a metre up on a large rock and at the top of a pebble
    // Every flake has a tone of its own, from cool grey to warm sand.
    float k = clamp(tone * 0.95 + broad * 0.9 + (wide - 0.5) * 0.5 + level * 0.25, 0.0, 1.0);
    vec3 c = mix(${il(`#9B9F9F`)}, ${il(`#CDC3AD`)}, k);
    c *= 1.0 + broad * 0.34 + fine * 0.26 + clamp(grain, -0.30, 0.04) * 0.8;
    // Thin layers: here and there a dark line with a pale one under it.
    float s = vFoot.z * 3.0 + (wide - 0.5) * 0.9 + fine * 0.12 + broad * 0.10, row = floor(s), f = s - row, a = (f - 0.5) / 0.07, b = (f - 0.33) / 0.08;
    float some = smoothstep(0.50, 0.68, hash1(vec2(row, 5.0)) * 0.55 + noise2(vec2(p.x + p.z, p.z - p.x) * 0.8 + row * 3.0) * 0.55) * (1.0 - level) * near;
    c *= (1.0 - 0.24 * some * exp(-a * a)) * (1.0 + 0.16 * some * exp(-b * b));
    // Hollows and cracks.
    c *= mix(vec3(1.0), vec3(0.46, 0.45, 0.52), clamp(hollow * 1.3, 0.0, 1.0) * 0.85);
    c *= mix(vec3(1.0), vec3(0.40, 0.39, 0.46), crack * 0.9);
    // At the foot it takes the colour of the ground it stands in.
    vec3 ground = coverAt(p.xz); float soil = smoothstep(0.42, 0.56, ground.x);
    c = mix(c, mix(vec3(0.330, 0.400, 0.150), vec3(0.560, 0.440, 0.230), soil), 0.60 * smoothstep(0.34, 0.0, foot + broad * 0.3 + (wide - 0.5) * 0.3) * smoothstep(0.05, 0.40, vFoot.w));
    // Moss where it looks up, in cushions with a clear edge; under that edge the rock is damp.
    float edge = (wide - 0.5) * 0.50 + broad * 0.42 + fine * 0.34, look = flat1.y + (n.y - flat1.y) * 0.5 + edge * 0.5 + (noise2(p.xz * 0.8 + 5.0) - 0.5) * 0.55 - 0.25 * worn + 0.30 * smoothstep(0.30, 0.0, vFoot.x + edge * 0.4) * (1.0 - soil) - 0.6 * smoothstep(0.32, 0.18, vFoot.w);
    float moss = smoothstep(0.86, 0.86 + max(0.04, fwidth(look)), look), damp = smoothstep(0.76, 0.86, look) * (1.0 - moss);
    vec3 green = mix(${il(`#4B8033`)}, ${il(`#88B64C`)}, clamp(0.5 + broad * 1.3 + fine * 1.2 + (tone - 0.5) * 0.5, 0.0, 1.0));
    green = mix(green, vec3(0.370, 0.560, 0.105), (1.0 - smoothstep(0.88, 0.99, look)) * 0.5);
    float rubbed = max(worn * smoothstep(-0.30, 0.20, fine + broad + (wide - 0.5) * 0.6), crest * 0.24);
    c = mix(c, vec3(0.860, 0.785, 0.610), rubbed * (0.45 + 0.40 * smoothstep(-0.2, 0.6, n.y)));
    c *= mix(vec3(1.0), vec3(0.62, 0.68, 0.55), damp);
    c = mix(c, green, moss);

    // Planes in warm light and in cool shade, with a short, brushed border between them.
    float d = dot(n, uSun), cast1 = getShadowMask(), light = cast1 * smoothstep(0.08, 0.28, d + broad * 0.08 + fine * 0.06), up = n.y * 0.5 + 0.5;
    vec3 lit = sunlit(c, 1.0) * mix(0.62, 1.10, smoothstep(0.08, 0.92, d + broad * 0.06)) * mix(0.70, 1.0, open);
    // Shade is the cool teal of the shade under the trees, never darker than that: a rock must not be a hole in the picture.
    vec3 shade = sunlit(c, 0.0) * vec3(1.42, 1.26, 1.06) * mix(0.92, 1.62, up * up) * mix(0.66, 1.06, open);
    // The ground throws some of its warmth back up, and the sky a pale line along worn edges.
    shade += c * vec3(0.100, 0.080, 0.030) * (1.0 - up) * (1.0 - smoothstep(0.0, 1.0, vFoot.x)) * open + c * vec3(0.07, 0.10, 0.12) * rubbed * 1.8 * up;
    // Round a small stone the bright ground lies on all sides, so its shaded side is never far from the light one. In the shade of something else it is as dark as the rest.
    shade = mix(shade, shade * mix(0.80, 1.20, cast1) + c * vec3(0.200, 0.165, 0.095) * (0.4 + 0.6 * soil) * cast1, smoothstep(0.40, 0.10, vFoot.w));
    // Darker where it meets the ground, softly.
    c = mix(shade, lit, light) * mix(0.62, 1.0, smoothstep(-0.02, 0.24, foot + broad * 0.08)) + c * vMagic;
    c += vec3(0.85, 0.88, 0.32) * exp(-max(0.0, vFoot.y) * 3.6) * 0.75;
    gl_FragColor = vec4(graded(inHaze(c, vWorld), vWorld), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`,Cg=new el({uniforms:{uWave:ul.uWave,uFrom:ul.uFrom,uSun:H.uSun,uSunTint:H.uSunTint,uShade:H.uShade,uHaze:H.uHaze,uCover:yl.uCover,uStrokes:{value:yg},uFace:{value:bg}},lights:!0,side:0,vertexShader:xg,fragmentShader:Sg}),wg=new el({uniforms:{uWave:ul.uWave,uFrom:ul.uFrom},transparent:!0,depthWrite:!1,side:0,vertexShader:`
attribute vec2 aBase;
attribute float aSoft; // 1 under the rock to 0 at the rim of the collar
${gc}
${dl}
${fl}
${vl}
${bl}
varying float vDark;
void main() {
    vec2 foot = instanceMatrix[3].xz, at = (instanceMatrix * vec4(position, 1.0)).xz; float age = wakeAge(foot) - 0.10 - aBase.y;
    // A little farther out on the side away from the sun.
    at += vec2(0.845, -0.535) * (1.0 - aSoft) * 0.10 * min(1.0, aBase.x);
    // A few millimetres over the ground, which itself lies 0.012 low: whatever of a rock is lower than this is darkened too. On the hills the ground is made of large triangles, so there it needs more.
    vec3 p = vec3(at.x, landHeight(at) - 0.008 + 0.0004 * distance(cameraPosition.xz, at) + 0.05 * smoothstep(25.0, 34.0, length(at)), at.y);
    vDark = aSoft * (0.45 + 0.55 * smoothstep(0.05, 0.30, aBase.x)) * smoothstep(0.1, 0.7, age) * mix(1.0, 0.45, smoothstep(25.0, 34.0, length(at))) * (1.0 - smoothstep(60.0, 90.0, distance(cameraPosition.xz, at)));
    if (overHole(at)) vDark = 0.0;
    vec4 made = worksAt(foot);
    gl_Position = age <= 0.1 || (aBase.x < 0.42 && max(made.r, made.g) > 0.5) ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,fragmentShader:`
varying float vDark;
void main() { float k = clamp(vDark, 0.0, 1.0); gl_FragColor = vec4(0.006, 0.016, 0.018, 0.62 * k * k * (3.0 - 2.0 * k)); }`}),Tg=[],Eg=new ue,e_=new R,t_=new wt,n_=new R,r_=new R(0,1,0);ug.forEach((e,t)=>{let n=e.puts.length,r=new Float32Array(n*2);if(n===0)return;e.puts.forEach((e,t)=>{r[t*2]=e.high,r[t*2+1]=e.late});let i=new O(r,2),a=function(e,t){let n=new I,r=[],i=[],a=[];for(let[n,a,o]of[[.7,0,1],[1,0,.95],[1,.35,.5],[1,1,0]])for(let s=0;s<32;s++){let c=s/32*sg,l=e[s]*n+t*a;r.push(Math.cos(c)*l,0,Math.sin(c)*l),i.push(o)}for(let e=0;e<3;e++)for(let t=0;t<32;t++){let n=e*32+t,r=e*32+(t+1)%32;a.push(n,r,n+32,r,r+32,n+32)}return n.setAttribute(`position`,new ct(new Float32Array(r),3)),n.setAttribute(`aSoft`,new ct(new Float32Array(i),1)),n.setIndex(a),n}(e.shape.outline,t.startsWith(`Near`)?.42:t.startsWith(`Great`)?.75:.45);e.shape.fine.setAttribute(`aBase`,i),a.setAttribute(`aBase`,i);let o=new on(e.shape.fine,Cg,n),s=new on(a,wg,n);e.puts.forEach((e,t)=>{Eg.compose(e_.set(e.x,e.y,e.z),t_.setFromAxisAngle(r_,e.turn),n_.set(e.r,e.h,e.r)),o.setMatrixAt(t,Eg),s.setMatrixAt(t,Eg)}),o.name=`Rock ${t}`,s.name=`Shade of ${t}`,o.castShadow=!t.startsWith(`Pebble`),o.receiveShadow=!0,s.frustumCulled=!1,s.renderOrder=1,yc.add(o),yc.add(s),Tg.push(o,s)}),function(e){for(let[t,n,r,i,a]of e){if(i>.5){gh()<.62&&xh(t,n,r,-_h(.05,.12),_h(.03,.07));continue}let e=Math.hypot(t,r)<45?ad(t,r):-9;if(gh()<(e>0?.5:.92)){let i=(e>0?1:1.6)*a;xh(t,n-(a>1?.04:0),r,_h(.08,.2)*i,_h(.03,.07)*i)}}let t=El.rich?nu(7,2,1):nu(5,1,1);t.setAttribute(`aSpot`,new O(new Float32Array(yh),4)),t.setAttribute(`aForm`,new O(new Float32Array(bh),3));let n=new on(t,new el({uniforms:tu,lights:!0,side:2,blending:0,fragmentShader:iu,vertexShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_vertex>
attribute vec4 aBlade;
attribute vec4 aSpot; // where, seed
attribute vec3 aForm; // height, width, turn
uniform float uTime;
uniform vec3 uWalker;
${dl}
${fl}
${xl}
${ll}
varying float vUp;
varying vec3 vRoot;
varying vec3 vTip;
varying vec3 vWorld;
varying vec3 vMagic;
varying float vThin;
void main() {
    vUp = position.y; vThin = 0.0; vRoot = vec3(0.0); vTip = vec3(0.0); vWorld = vec3(0.0); vMagic = vec3(0.0);
    vec4 mvPosition = vec4(0.0); vec3 transformedNormal = vec3(0.0, 1.0, 0.0);
    float c0 = cos(aForm.z), s0 = sin(aForm.z), top = step(aForm.x, 0.0), seed = fract(aSpot.w + aBlade.w * 7.31);
    vec2 at = aSpot.xz + mat2(c0, s0, -s0, c0) * aBlade.xy * aForm.y;
    float away = distance(cameraPosition.xz, at), age = wakeAge(aSpot.xz) - seed * 0.28 - 0.6 * top;
    float size = sprout(age * 1.15) * (1.0 - smoothstep(40.0, 58.0, away / max(1.0, abs(aForm.x) * 4.5))) * smoothstep(0.30, 1.1, distance(cameraPosition, vec3(at.x, aSpot.y, at.y)));
    vec4 made = worksAt(aSpot.xz); size *= 1.0 - 0.55 * made.b;
    if (size < 0.03 || age < 0.0 || max(made.r, made.g) > 0.5 || overHole(at)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    float high = abs(aForm.x) * (0.70 + 0.60 * seed) * size, t = position.y, turn = aBlade.z + aForm.z;
    vec3 base = vec3(at.x, aSpot.y * smoothstep(0.0, 1.5, age) - 0.012, at.y), side = vec3(cos(turn), 0.0, sin(turn));
    // They lean outward from the middle of the tuft, and stir in the same gusts as the grass.
    float gust = smoothstep(0.42, 0.86, noise2(at * 0.085 - vec2(uTime * 0.62, uTime * 0.24)));
    vec2 off = at - uWalker.xz, push = (at - aSpot.xz) / max(aForm.y, 0.01) * 0.75 + vec2(0.86, 0.34) * gust * 0.35 + vec2(sin(uTime * 2.3 + at.x * 1.3 + seed * 6.0), cos(uTime * 2.0 + at.y * 1.5 + seed * 5.0)) * 0.06;
    float close1 = length(off); push += off / max(close1, 0.05) * smoothstep(0.7, 0.10, close1) * smoothstep(0.7, 0.2, uWalker.y);
    vec3 p = base + side * position.x * (0.10 * high + 0.004) * (1.0 - pow(t, 1.6)) + vec3(push.x, 0.0, push.y) * t * t * high + vec3(0.0, t * high * (1.0 - 0.22 * min(1.6, dot(push, push)) * t), 0.0);
    transformedNormal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); mvPosition = viewMatrix * vec4(base + vec3(0.0, 0.05, 0.0), 1.0);
    #include <shadowmap_vertex>
    vMagic = lamplight(mvPosition.xyz, transformedNormal);
    float tone = coverAt(at).y;
    vRoot = mix(greenAt(at, tone) * 0.80, vec3(0.110, 0.270, 0.035), top);
    vTip = mix(mix(vec3(0.300, 0.620, 0.075), vec3(0.560, 0.860, 0.130), clamp(tone * 0.7 + (seed - 0.5) * 0.7 + 0.12, 0.0, 1.0)), vec3(0.420, 0.620, 0.110), top);
    vWorld = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`}),yh.length/4);n.name=`Grass sprigs`,n.frustumCulled=!1,n.receiveShadow=!0,yc.add(n)}(pg);var i_=vp-.1,a_=i_+1.9,o_=Tc.texture(`assets/textures/field/clouds.webp`);o_.colorSpace=``;var s_={uClouds:{value:o_},uFine:{value:0},uRich:{value:1},uTime:tu.uTime,uWave:ul.uWave,uSun:H.uSun,uMist:H.uMist},c_=new el({uniforms:s_,transparent:!0,depthTest:!0,depthWrite:!1,vertexShader:`
varying vec3 vRay;
void main() {
    vRay = transpose(mat3(viewMatrix)) * vec3(position.x / projectionMatrix[0][0], position.y / projectionMatrix[1][1], -1.0);
    gl_Position = vec4(position.xy, 1.0, 1.0); // The far plane.
}`,fragmentShader:`
uniform sampler2D uClouds;
uniform float uFine;
uniform float uRich;
uniform float uTime;
uniform float uWave;
uniform vec3 uSun;
uniform vec3 uMist;
varying vec3 vRay;
${dc}
${dl}
/** Tone and coverage of the painted clouds along an azimuth (0 ahead, turning right) and elevation, in radians. */
vec2 cloudAt(float az, float el, float fine) {
    float back = step(1.5708, abs(az));
    vec2 uv = vec2((az - back * sign(az) * 3.14159265) / 3.17649924 + 0.5, (el * 57.29578 + 1.0) / 48.0);
    vec4 t = textureLod(uClouds, uv, fine);
    return mix(t.rg, t.ba, back);
}
/** How far the clouds hereabouts have formed, 0 to 1. Neighbours are a little apart. */
float formed(float az, float el) {
    float t = clamp((uWave - ${i_.toFixed(2)}) / ${1.9.toFixed(2)} * 1.3 - 0.3 * noise2(vec2(az * 2.4 + 9.0, el * 3.0)), 0.0, 1.0);
    return t * (2.0 - t) * 0.6 + t * t * (3.0 - 2.0 * t) * 0.4;
}
/** Where the clouds are thick, blurred so far that only their mass is left. */
float massAt(float az, float el) { return cloudAt(az, el, 5.0).y; }
void main() {
    vec3 d = normalize(vRay); float up = max(d.y, 0.0), toward = max(0.0, dot(d, uSun));
    float el = asin(clamp(d.y, -1.0, 1.0)), az = atan(d.x, -d.z);

    // Deep blue overhead, cyan lower down, bright mist on the horizon, all of it paler toward the sun.
    vec3 c = mix(vec3(0.020, 0.225, 0.640), vec3(0.090, 0.470, 0.870), exp(-up * 2.8));
    c = mix(c, uMist, exp(-up * 5.2) * 0.95);
    float glow = pow(toward, 5.0);
    c = mix(c, vec3(1.02, 0.99, 0.88), pow(toward, 7.0) * 0.52 + pow(toward, 60.0) * 0.45);
    c = mix(c, vec3(3.2, 2.9, 2.3), smoothstep(0.99930, 0.99965, toward));

    float come = uWave > ${a_.toFixed(2)} ? 1.0 : formed(az, el);
    // Thin brushed wisps, high up and flat, so nothing pinches overhead. They fade in last.
    if (uRich > 0.5 && d.y > 0.22) {
        vec2 q = d.xz / (d.y + 0.12); q = mat2(0.82, 0.57, -0.57, 0.82) * q + vec2(uTime * 0.0016, 0.0);
        q.x += (noise2(q * 0.9) - 0.5) * 0.42;
        float strand = noise2(q * vec2(8.0, 0.9) + 4.0) * 0.55 + noise2(q * vec2(26.0, 1.7) + 9.0) * 0.45, patchy = noise2(q * vec2(1.7, 1.0) + 7.7);
        c = mix(c, vec3(1.0, 1.02, 1.04), smoothstep(0.34, 0.90, strand) * smoothstep(0.52, 0.86, patchy) * smoothstep(0.22, 0.60, d.y) * 0.5 * come * come);
    }

    // The painted clouds. They drift to and fro over many minutes, which keeps their light side toward the sun.
    float a = az + 0.10 * sin(uTime * 0.012), t = uTime;
    if (a > 3.14159265) a -= 6.2831853;
    if (a < -3.14159265) a += 6.2831853;
    vec2 swell = vec2(sin(el * 47.0 + a * 19.0 + t * 0.13) + 0.6 * sin(el * 96.0 - a * 57.0 + t * 0.21), sin(a * 41.0 - el * 23.0 + t * 0.11) + 0.6 * sin(a * 88.0 + el * 61.0 - t * 0.19)) * 0.0016;
    vec2 look = vec2(a, el) + swell; float body1 = 1.0;
    if (come < 1.0) {
        // While a cloud forms, each spot shows what lies farther out from its heart. The cloud is smaller for it, with the same crisp edge.
        vec2 inward = vec2(massAt(a + 0.035, el) - massAt(a - 0.035, el), massAt(a, el + 0.035) - massAt(a, el - 0.035));
        look -= inward / (length(inward) + 0.12) * 0.17 * (1.0 - come) * (1.0 - come);
        float heart = massAt(a, el) + (noise2(vec2(a, el) * 26.0 + t * 0.4) - 0.5) * 0.30, need = mix(1.12, -0.25, sqrt(come));
        body1 = smoothstep(need - 0.12, need + 0.12, heart) * smoothstep(0.0, 0.40, come);
    }
    vec2 cloud = cloudAt(look.x, look.y, uFine);
    // It starts as plain white vapour; its folds deepen as it fills.
    cloud.x = mix(0.68, cloud.x, smoothstep(0.10, 0.95, come));
    float cover = smoothstep(0.15, 0.85, cloud.y) * smoothstep(0.0, 0.06, el) * body1;
    vec3 body = mix(vec3(0.360, 0.520, 0.790), vec3(0.640, 0.810, 0.950), smoothstep(0.0, 0.5, cloud.x));
    body = mix(body, vec3(1.08, 1.10, 1.10), smoothstep(0.50, 0.78, cloud.x)); body = mix(body, vec3(1.38, 1.33, 1.22), smoothstep(0.74, 1.0, cloud.x));
    body += vec3(0.50, 0.38, 0.20) * glow * (0.3 + cloud.x);
    // Their feet sink into the mist.
    c = mix(c, mix(body, uMist, exp(-up * 13.0) * 0.95), cover);
    c += vec3(0.30, 0.33, 0.26) * pow(toward, 4.0);
    gl_FragColor = vec4(lens(c), 1.0);

    // Blue climbs from the horizon into the grey behind a broad, soft front, with a pale band of morning along it.
    if (uWave < ${3.2.toFixed(2)}) {
        float x = max(0.0, uWave - ${1.3.toFixed(2)}) / ${1.9.toFixed(2)}, drift = noise2(vec2(az * 2.6, el * 4.0 - uTime * 0.15)) * 0.6 + noise2(vec2(az * 6.5 + 3.0, el * 9.0 - uTime * 0.25)) * 0.4;
        float front = 1.75 * x * (0.45 + 0.55 * x) - 0.02, open = smoothstep(0.42, 0.0, max(el, 0.0) - front + (drift - 0.5) * 0.20) * smoothstep(0.0, 0.10, x);
        gl_FragColor = vec4(mix(c, vec3(0.98, 0.96, 0.84), open * (1.0 - open) * 1.1), open);
    }
    // Breaks up the bands that 8 bits would show in a smooth sky.
    gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 160.0;
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),l_=new A(new gt(2,2),c_);l_.name=`Sky`,l_.frustumCulled=!1,l_.renderOrder=-9,yc.add(l_);var u_=Math.PI*2,d_=[[[.1,5.7,0,2,1.55],[2.35,4.85,.35,1.55,1.08],[1,4.7,2.15,1.5,1],[-1.45,4.95,1.85,1.45,1.1],[-2.5,4.75,-.35,1.55,1.02],[-.95,5,-2.2,1.45,1.1],[1.45,4.8,-1.9,1.5,1.05],[1.2,6.55,.95,1.35,1.1],[-1.25,6.6,.55,1.4,1.15],[.15,6.5,-1.3,1.35,1.05],[.05,7.35,.05,1.3,.95]],[[-.3,6.1,.1,1.9,1.7],[1.75,5.35,.75,1.5,1.1],[.25,5.1,1.95,1.45,1.05],[-1.95,5.3,1,1.45,1.1],[-1.7,5.05,-1.35,1.45,1],[.75,5.25,-1.8,1.5,1.1],[3.15,4.55,-.45,1.25,.86],[.75,7.15,.7,1.35,1.1],[-1.15,7.3,-.2,1.35,1.1],[.2,7.25,-1,1.25,1],[-.15,8.1,.15,1.15,.85]],[[.8,5.5,.1,1.85,1.45],[2.7,5.25,.55,1.5,1.1],[3.9,4.75,-.35,1.15,.85],[1.55,4.8,2,1.4,1],[-.75,4.8,1.55,1.4,.95],[-1.85,5.05,-.25,1.35,1],[.05,4.85,-1.95,1.45,1],[2.2,5.05,-1.65,1.35,1],[1.75,6.5,.45,1.4,1.1],[-.15,6.45,.25,1.4,1.1],[.95,6.45,-1.05,1.25,.95],[.75,7.2,.05,1.1,.8]],[[0,5.15,0,1.55,1.9],[1,4.05,.25,1.1,.9],[-.2,4.1,1.05,1.1,.88],[-1.02,3.95,-.15,1.12,.9],[.15,4.15,-1.02,1.08,.88],[.72,5.45,.75,1.1,1],[-.78,5.6,.62,1.08,1.02],[-.62,5.4,-.8,1.1,1],[.8,5.65,-.62,1.08,1.02],[.35,6.75,.42,.92,.95],[-.45,6.9,-.05,.92,.95],[.28,6.7,-.48,.9,.95],[.02,7.85,0,.66,.9]],[],[[.05,6.25,0,.92,1.35],[1,4.7,.35,.86,.62],[-.8,5.05,.7,.88,.66],[.1,5.25,-1,.86,.66],[-1.2,4.1,-.35,.62,.44],[-.8,6.2,-.5,.82,.7],[.8,6.45,.25,.8,.72],[-.1,7.1,.6,.78,.72],[.05,8.2,0,.64,.88]]];for(let e=0;e<7;e++){let t=e/6;d_[4].push([0,3.55+5.75*t**.94,0,N.lerp(1.08,.24,t),N.lerp(.48,.78,t)])}for(let e=0;e<6;e++){let[,t,,n]=d_[4][e],r=e<2?7:e<4?6:5;for(let i=0;i<r;i++){let a=e*1.9+(i+.22*Math.sin(e*5+i*3.7))/r*u_,o=n*(1.46+.22*Math.sin(i*2.3+e));d_[4].push([Math.cos(a)*o,t-.38-.1*Math.sin(i*4.1+e*2),Math.sin(a)*o,n*.58,.25])}}var f_=[[.1,2.75,.05],[-.1,2.95,0],[.42,2.6,.05],[.04,2.4,0],[0,9.2,0],[.12,3.35,.05]],p_=[new M(`#569E40`),new M(`#4D9A49`),new M(`#61A33C`),new M(`#D1A724`),new M(`#2F7658`),new M(`#85AC2D`)],m_=[0,0,0,1,2,3],h_=[new M(`#569E40`),new M(`#4D9A49`),new M(`#61A33C`),new M(`#3D8846`),new M(`#3F905B`),new M(`#6EAA3A`)],g_=[new M(`#D1A724`),new M(`#D49D1F`),new M(`#CDB129`)],__=[new M(`#89AB2A`),new M(`#7DAA30`)],v_=[new M(`#2F7658`),new M(`#35714C`),new M(`#296E5E`)],y_=new vu,b_=new vu,x_=new vu,S_=new Tu;function C_(e,t,n,r,i,a,o,s,c,l,u){let d=_l(n,r),f=Math.cos(a),p=Math.sin(a),m=s>.5,h=(e,t,n)=>new R((e*f+n*p)*i,t*i,(n*f-e*p)*i),g=d_[o].map(e=>{let t=h(e[0],e[1],e[2]),n=i*u.range(.94,1.06);return{x:t.x,y:t.y+(m?0:-.5*i),z:t.z,r:e[3]*n,h:e[4]*n}}),_=g.slice();if(m&&o!==4)for(let e of g)for(let t=0;t<3;t++){let t=u.range(0,u_),n=u.range(-.25,.85),r=Math.sqrt(1-n*n)*.74,i=u.range(.4,.56);_.push({x:e.x+Math.cos(t)*r*e.r,y:e.y+n*.74*e.h,z:e.z+Math.sin(t)*r*e.r,r:e.r*i,h:e.h*i*1.1})}let v=new R(0,g[0].y-.4*i,0),y=p_[o].clone().multiplyScalar(u.range(.92,1.1));for(let e of g)v.x+=e.x/g.length,v.z+=e.z/g.length;let b=Math.max(...g.map(e=>e.y));if(e.add({x:n,y:d,z:r,clear:(o>2?2.4:3.3)*i,masses:_,middle:v,tint:y,spray:l*i,count:c,heavy:o===4?14:g.length,wake:e=>.34+.4*e/b,dice:u}),t.root.set(n,d,r),t.kind=m_[o],t.leaves=m?g:[],o===4){{let e=[],n=[],r=[],a=m?10:4,o=9.6*i,s=u.range(-.1,.1)*i;for(let t=0;t<=a;t++){let c=t/a,l=N.lerp(-.45,o,c);e.push(new R(s*Math.sin(c*Math.PI),l,0)),n.push(t===a?.004:yu[4]*i*(1-c)**.85),r.push(1-N.smoothstep(l,2.6*i,4.2*i)*.75)}t.leaves=[],t.tube(e,n,m?12:6,0,.85,r,.65,u);for(let e=7;e<(m?g.length:11);e++){let n=g[e],r=new R(0,n.y+.34*i,0),a=new R(n.x*.9,n.y,n.z*.9),o=r.clone().lerp(a,.5);o.y+=.16*i,t.limb(r,o,o,a,m?3:2,.075*i,.02*i,m?5:3,.4+.045*n.y/i,.7+.045*n.y/i,0,.7,u)}for(let e=0;e<(m?5:2);e++){let e=u.range(0,u_),n=u.range(1.5,3)*i,r=new R(0,n,0),a=new R(Math.cos(e),.22,Math.sin(e)).multiplyScalar(u.range(.5,.95)*i);a.y+=n,t.limb(r,r.clone().lerp(a,.4),r.clone().lerp(a,.7),a,2,.055*i,.02*i,m?5:3,.35,.5,0,1,u)}}return}let x=f_[o],S=h(x[0],x[1]-(m?0:.5),x[2]),C=h(u.range(-.12,.12),0,u.range(-.12,.12)),w=new R(g[0].x,g[0].y,g[0].z),T=yu[o]*i,E=[],ee=[],D=m?9:4;for(let e=0;e<=D;e++){let t=e/D,n=t*t*.35+t*.65,r=new R().copy(S).multiplyScalar(n);r.y=N.lerp(-.45,S.y,n),r.addScaledVector(C,Math.sin(n*Math.PI)*1.2),E.push(r),ee.push(T*(1-.26*n))}let te=m?3:1;for(let e=1;e<=te;e++){let t=e/te;E.push(S.clone().lerp(w,t*.9)),ee.push(t===1?.004:T*N.lerp(.66,.2,t))}t.tube(E,ee,m?15:6,0,.72,E.map(e=>m?t.bare(e):1-N.smoothstep(e.y,S.y+.3*i,w.y-.2*i)),.85,u);let O=m?g.length:5;for(let e=1;e<O;e++){let n=g[e],r=n.y<w.y,a=new R(n.x,n.y-n.h*.15,n.z),o=Math.hypot(a.x-S.x,a.z-S.z),s=r?S.clone().multiplyScalar(u.range(.68,1)):S.clone().lerp(w,u.range(.25,.55)),c=new R((a.x-s.x)/Math.max(.1,o),0,(a.z-s.z)/Math.max(.1,o)),l=s.clone().addScaledVector(c,o*.34);l.y+=(a.y-s.y)*.22;let d=a.clone().addScaledVector(c,-o*.3);d.y-=(a.y-s.y)*.3;let f=T*(r?e%2==0?u.range(.46,.58):u.range(.28,.36):.28),p=r?.42:.55;if(t.limb(s,l,d,a,m?7:3,f,f*.2,m?8:4,p,p+.34,.55,1,u),m&&r)for(let e of[-1,1]){let r=u.range(.42,.68),o=1-r,m=new R().addScaledVector(s,o*o*o).addScaledVector(l,3*o*o*r).addScaledVector(d,3*o*r*r).addScaledVector(a,r*r*r),h=new R(n.x-c.z*e*n.r*.62,n.y+u.range(-.15,.35)*n.h,n.z+c.x*e*n.r*.62),g=m.clone().lerp(h,.5);g.y-=.12*i,t.limb(m,g,g,h,3,f*.34,f*.1,5,p+.24,p+.44,0,.6,u)}}}var w_=new du(4711),T_=[[1500,1.2],[1500,1.2],[1500,1.2],[1250,1.05],[1500,.92],[900,.92]];function E_(e,t,n){return[(e<3?2.5:1.5)*t,n+5*t]}for(let e of bu)og({x:e.x,z:e.z,r:(yu[e.kind]+.06)*e.size,top:4,kind:`tree`,crown:E_(e.kind,e.size,0)}),C_(y_,ed,e.x,e.z,e.size,e.turn,e.kind,1,T_[e.kind][0],T_[e.kind][1],w_);var e1=[{x:-31,z:-20,wide:5,trees:`OELOE`},{x:-24,z:-37,wide:6,trees:`PPOPE`},{x:-43,z:-44,wide:8,trees:`OOBEOLE`},{x:-30,z:-66,wide:9,trees:`PPOEPLP`},{x:-62,z:-58,wide:11,trees:`OOEGLOEE`},{x:27,z:-27,wide:5,trees:`OELOB`},{x:36,z:-45,wide:7,trees:`PEOPEPO`},{x:24,z:-62,wide:6,trees:`OEBE`},{x:52,z:-62,wide:10,trees:`OOGOEGOE`},{x:36,z:-92,wide:11,trees:`EOOEOLO`},{x:-38,z:-98,wide:11,trees:`OELPOGL`},{x:38,z:-4,wide:6,trees:`GEgOG`},{x:58,z:-22,wide:9,trees:`OGEPOP`},{x:35,z:22,wide:6,trees:`OBlEG`},{x:56,z:30,wide:9,trees:`POGPOE`},{x:-38,z:6,wide:6,trees:`OLEGG`},{x:-60,z:-12,wide:9,trees:`PLOOEP`},{x:-34,z:28,wide:6,trees:`BGBlB`},{x:-58,z:38,wide:9,trees:`OGELO`},{x:14,z:38,wide:6,trees:`PEPO`},{x:-14,z:42,wide:7,trees:`OGEG`},{x:40,z:58,wide:10,trees:`OEOGG`},{x:-30,z:66,wide:10,trees:`OOLEO`}],t1=new Map([[`O`,{kinds:[0,1,2],barks:[0,0,1],leaves:h_}],[`E`,{kinds:[3],barks:[1,0],leaves:h_}],[`B`,{kinds:[5],barks:[3],leaves:[h_[2],h_[5]]}],[`P`,{kinds:[4],barks:[2],leaves:v_}],[`L`,{kinds:[3,0],barks:[1,0],leaves:__}],[`l`,{kinds:[5],barks:[3],leaves:__}],[`G`,{kinds:[3,3,0],barks:[1,0],leaves:g_}],[`g`,{kinds:[5],barks:[3],leaves:g_}]]),n1=e=>e[Math.floor(w_.next()*e.length)],r1=[],i1=new Map,a1=new M;function o1(e,t,n,r){let i=t1.get(r);if(i===void 0)return;let a=i.kinds[Math.floor(w_.next()*i.kinds.length)],o=Math.floor(w_.next()*(a<3?3:2)),s=a*4+o,c=i1.get(s);if(c===void 0){let e=x_.next,t=S_.mark();C_(x_,S_,0,0,1,o*2.1+a,a,0,a===4?420:a===5?250:330,a===4||a===5?1.35:a===3?1.65:2,w_),c={leaves:[e,x_.next],wood:[t,S_.mark()]},i1.set(s,c)}let l=n1(i.leaves),u=p_[a],d=w_.range(.9,1.1),f=w_.range(.88,1.16),p=_l(e,t);a1.setRGB(l.r/u.r*d*w_.range(.92,1.08),l.g/u.g*d,l.b/u.b*d),b_.copy(x_,c.leaves[0],c.leaves[1],e,p,t,n,f,a1,Math.hypot(e,t)<50?1:.42),ed.root.set(e,p,t),ed.kind=i.barks[Math.floor(w_.next()*i.barks.length)],ed.copy(S_,c.wood[0],c.wood[1],n,f,N.lerp(.72,1.15,(n-.6)/.9)*w_.range(.85,1.2)),r1.push([e,t,n*(a<3?2.4:1.6)]),og({x:e,z:t,r:(yu[a]+.1)*n,top:p+4,kind:`tree`,crown:E_(a,n,p)})}for(let e of e1){let t=e.trees;for(let n=0;n<t.length;n++){let r=1-n/(t.length-1),i=N.clamp(N.lerp(.68,1.28,r)+w_.range(-.14,.2),.58,1.5),a=i*(`OL`.includes(t[n])?2.4:1.6);for(let r=0;r<14;r++){let r=w_.range(0,u_),o=e.wide*Math.sqrt(w_.next())*w_.range(.6,1.25),s=e.x+Math.cos(r)*o,c=e.z+Math.sin(r)*o;if(!(Math.hypot(s,c)<31||Math.abs(s-hl(c))<(c<0?13:8)||r1.some(e=>Math.hypot(e[0]-s,e[1]-c)<(e[2]+a)*.86))){o1(s,c,i,t[n]);break}}}}for(let e of[{x:-9.5,z:-60,size:.62,sort:`G`},{x:-12.6,z:-65,size:.9,sort:`G`},{x:13.6,z:-49,size:.6,sort:`P`},{x:16.4,z:-53,size:.8,sort:`P`},{x:-20.5,z:-52,size:1.05,sort:`P`},{x:-17.6,z:-49,size:.72,sort:`P`}])o1(e.x,e.z,e.size,e.sort);ed.kind=0,y_.build(`Crowns`,!0),b_.build(`Groves`,!0);var s1=new R;ed.build();var U={plain:0,plank:1,bark:2,rings:3,stone:4,brick:5,soil:6,turfSide:7,turf:8,sand:9,thatch:10,straw:11,glass:12,coal:13,iron:14,crystal:15,hard:16,painted:17,grain:18,cloth:19,shingle:20},W={air:0,turf:1,soil:2,sand:3,stone:4,coal:5,iron:6,crystal:7,hard:8,log:9,logX:10,logZ:11,plank:12,white:13,yellow:14,blue:15,orange:16,apricot:17,brick:18,thatch:19,glass:20,lawn:21,strawRoof:24,orangeRoof:28,blueRoof:32},G=U,c1=[];c1[W.air]=null,c1[W.turf]={item:`soil`,tiles:[G.turf,G.turfSide,G.soil],tool:`spade`,need:2},c1[W.soil]={item:`soil`,tiles:[G.soil,G.soil,G.soil],tool:`spade`,need:2},c1[W.sand]={item:`sand`,tiles:[G.sand,G.sand,G.sand],tool:`spade`,need:2},c1[W.stone]={item:`stone`,tiles:[G.stone,G.stone,G.stone],tool:`pick`,need:3},c1[W.coal]={item:`coal`,tiles:[G.coal,G.coal,G.coal],tool:`pick`,need:3,firm:!0},c1[W.iron]={item:`iron`,tiles:[G.iron,G.iron,G.iron],tool:`pick`,need:4,firm:!0},c1[W.crystal]={item:`crystal`,tiles:[G.crystal,G.crystal,G.crystal],tool:`pick`,need:4,firm:!0},c1[W.hard]={item:``,tiles:[G.hard,G.hard,G.hard],tool:`pick`,need:1/0,firm:!0};for(let e of[W.log,W.logX,W.logZ])c1[e]={item:`log`,tiles:[G.rings,G.bark,G.rings],tool:`axe`,need:2};c1[W.plank]={item:`plank`,tiles:[G.plank,G.plank,G.plank],tool:`axe`,need:2},[[W.white,`white`,`#FFF6E4`],[W.yellow,`yellow`,`#F4C552`],[W.blue,`blue`,`#6FB3DC`],[W.orange,`orange`,`#EA8048`],[W.apricot,`apricot`,`#F7CBA0`]].forEach(([e,t,n])=>{c1[e]={item:`${t}Plank`,tiles:[G.painted,G.painted,G.painted],tint:n,tool:`axe`,need:2}}),c1[W.brick]={item:`brick`,tiles:[G.brick,G.brick,G.brick],tool:`pick`,need:3},c1[W.thatch]={item:`thatch`,tiles:[G.straw,G.thatch,G.straw],tool:`axe`,need:1},c1[W.glass]={item:`glass`,tiles:[G.glass,G.glass,G.glass],tool:`pick`,need:1,clear:!0},c1[W.lawn]={item:`lawn`,tiles:[G.turf,G.turfSide,G.soil],tool:`spade`,need:2};for(let e=0;e<4;e++)c1[W.strawRoof+e]={item:`strawRoof`,tiles:[G.thatch,G.straw,G.straw],tool:`axe`,need:1,slope:e},c1[W.orangeRoof+e]={item:`orangeRoof`,tiles:[G.shingle,G.painted,G.painted],tint:`#E27A45`,tool:`axe`,need:2,slope:e},c1[W.blueRoof+e]={item:`blueRoof`,tiles:[G.shingle,G.painted,G.painted],tint:`#5F93BE`,tool:`axe`,need:2,slope:e};var l1=e=>c1[e],u1={log:{name:`丸太`,sort:`ブロック`,note:`木をたたくと手に入る。木の板のもと。`,block:W.log},stone:{name:`石`,sort:`ブロック`,note:`つるはしで岩をたたくと手に入る。`,block:W.stone},soil:{name:`土`,sort:`ブロック`,note:`スコップで地面をほると手に入る。`,block:W.soil},sand:{name:`砂`,sort:`ブロック`,note:`道の地面をほると手に入る。ガラスのもと。`,block:W.sand},hay:{name:`草のたば`,sort:`素材`,note:`草むらをかると手に入る。わらや屋根のもと。`},coal:{name:`石炭`,sort:`素材`,note:`岩や地面の下から、ときどき出る。明かりのもと。`},iron:{name:`鉄のもと`,sort:`素材`,note:`深くほると見つかる、赤茶色の石。`},crystal:{name:`水晶`,sort:`素材`,note:`いちばん深い所にある、すきとおった石。`},whiteFlower:{name:`白い花`,sort:`素材`,note:`つんだ花。植えることも、板を染めることもできる。`,thing:`whiteFlower`},yellowFlower:{name:`黄色い花`,sort:`素材`,note:`つんだ花。植えることも、板を染めることもできる。`,thing:`yellowFlower`},blueFlower:{name:`青い花`,sort:`素材`,note:`つんだ花。植えることも、板を染めることもできる。`,thing:`blueFlower`},apricotFlower:{name:`あんず色の花`,sort:`素材`,note:`つんだ花。植えることも、板を染めることもできる。`,thing:`apricotFlower`},orangeFlower:{name:`だいだい色の花`,sort:`素材`,note:`背の高い、めずらしい花。植えることも、板を染めることもできる。`,thing:`orangeFlower`},plank:{name:`木の板`,sort:`ブロック`,note:`家のかべにも、家具にもなる。`,block:W.plank},whitePlank:{name:`白い板`,sort:`ブロック`,note:`白い花で染めた板。`,block:W.white},yellowPlank:{name:`黄色い板`,sort:`ブロック`,note:`黄色い花で染めた板。`,block:W.yellow},bluePlank:{name:`青い板`,sort:`ブロック`,note:`青い花で染めた板。`,block:W.blue},orangePlank:{name:`だいだい色の板`,sort:`ブロック`,note:`だいだい色の花で染めた板。`,block:W.orange},apricotPlank:{name:`あんず色の板`,sort:`ブロック`,note:`あんず色の花で染めた板。`,block:W.apricot},brick:{name:`石レンガ`,sort:`ブロック`,note:`切りそろえた石。`,block:W.brick},thatch:{name:`わらのブロック`,sort:`ブロック`,note:`草のたばを固めたもの。`,block:W.thatch},glass:{name:`ガラス`,sort:`ブロック`,note:`向こうが見える。まどに。`,block:W.glass},lawn:{name:`しばふ`,sort:`ブロック`,note:`草の生えた土。`,block:W.lawn},strawRoof:{name:`わらの屋根`,sort:`ブロック`,note:`ななめの屋根。低いほうが手前になる。`,block:W.strawRoof},orangeRoof:{name:`だいだいの屋根`,sort:`ブロック`,note:`ななめの屋根。低いほうが手前になる。`,block:W.orangeRoof},blueRoof:{name:`青い屋根`,sort:`ブロック`,note:`ななめの屋根。低いほうが手前になる。`,block:W.blueRoof},bench:{name:`作業台`,sort:`家具`,note:`そばにいると、道具や家具を作れる。`,thing:`bench`},chair:{name:`いす`,sort:`家具`,note:`すわって、ひと休み。`,thing:`chair`},table:{name:`テーブル`,sort:`家具`,note:`いすと並べて。`,thing:`table`},bed:{name:`ベッド`,sort:`家具`,note:`ふかふか。2ます使う。`,thing:`bed`},lantern:{name:`ランタン`,sort:`家具`,note:`あたたかい明かり。`,thing:`lantern`},fence:{name:`さく`,sort:`家具`,note:`となりのさくと、自動でつながる。`,thing:`fence`},door:{name:`ドア`,sort:`家具`,note:`近づくと、ひとりでに開く。高さは2だん。`,thing:`door`},fire:{name:`たき火`,sort:`家具`,note:`ぱちぱち燃える。`,thing:`fire`},axe:{name:`木のおの`,sort:`どうぐ`,note:`木を早く切れる。持っているだけで使う。`},axe2:{name:`石のおの`,sort:`どうぐ`,note:`木をもっと早く切れる。持っているだけで使う。`},pick:{name:`木のつるはし`,sort:`どうぐ`,note:`岩から石を取れる。持っているだけで使う。`},pick2:{name:`石のつるはし`,sort:`どうぐ`,note:`岩をもっと早くくだける。持っているだけで使う。`},spade:{name:`スコップ`,sort:`どうぐ`,note:`手に持つと、地面をほれる。`}},d1=e=>u1[e].block!==void 0||u1[e].thing!==void 0||e===`spade`,f1=[`whiteFlower`,`yellowFlower`,`blueFlower`,`apricotFlower`,`orangeFlower`],p1=[{gives:`plank`,many:4,needs:[[`log`,1]]},{gives:`bench`,many:1,needs:[[`plank`,4]]},{gives:`axe`,many:1,needs:[[`log`,1],[`plank`,3]],bench:!0},{gives:`pick`,many:1,needs:[[`log`,1],[`plank`,3]],bench:!0},{gives:`spade`,many:1,needs:[[`log`,1],[`plank`,1]],bench:!0},{gives:`axe2`,many:1,needs:[[`log`,1],[`stone`,3]],bench:!0},{gives:`pick2`,many:1,needs:[[`log`,1],[`stone`,3]],bench:!0},{gives:`thatch`,many:2,needs:[[`hay`,3]]},{gives:`strawRoof`,many:4,needs:[[`hay`,4],[`log`,1]]},{gives:`whitePlank`,many:4,needs:[[`plank`,4],[`whiteFlower`,1]]},{gives:`yellowPlank`,many:4,needs:[[`plank`,4],[`yellowFlower`,1]]},{gives:`bluePlank`,many:4,needs:[[`plank`,4],[`blueFlower`,1]]},{gives:`apricotPlank`,many:4,needs:[[`plank`,4],[`apricotFlower`,1]]},{gives:`orangePlank`,many:4,needs:[[`plank`,4],[`orangeFlower`,1]]},{gives:`orangeRoof`,many:4,needs:[[`plank`,4],[`orangeFlower`,1]],bench:!0},{gives:`blueRoof`,many:4,needs:[[`plank`,4],[`blueFlower`,1]],bench:!0},{gives:`brick`,many:4,needs:[[`stone`,4]],bench:!0},{gives:`glass`,many:4,needs:[[`sand`,4],[`coal`,1]],bench:!0},{gives:`lawn`,many:1,needs:[[`soil`,1],[`hay`,1]]},{gives:`chair`,many:1,needs:[[`plank`,3]],bench:!0},{gives:`table`,many:1,needs:[[`plank`,4]],bench:!0},{gives:`fence`,many:4,needs:[[`log`,1],[`plank`,2]],bench:!0},{gives:`door`,many:1,needs:[[`plank`,5]],bench:!0},{gives:`bed`,many:1,needs:[[`plank`,5],[`hay`,4]],bench:!0},{gives:`fire`,many:1,needs:[[`log`,2],[`stone`,4]],bench:!0},{gives:`lantern`,many:1,needs:[[`plank`,1],[`coal`,1],[`stone`,2]],bench:!0}],m1=7056,h1=new Uint8Array(m1*34),g1=new Uint8Array(m1*8),_1=new Uint8Array(m1*34),v1=new Set,K=e=>Math.floor(e/V)+42,y1=e=>Math.floor(e/V+1e-4),b1=e=>(e-42+.5)*V;function x1(e,t,n){return e<0||n<0||e>=84||n>=84||t<-8||t>=26?-1:(t+8)*m1+n*84+e}function S1(e,t,n){let r=x1(e,t,n);return r<0?t<0?W.hard:W.air:h1[r]}function C1(e,t,n){let r=x1(e,t,n);return r<0?0:_1[r]}function w1(e,t,n){let r=c1[S1(e,t,n)];return r!=null&&!r.clear&&r.slope===void 0}function T1(e,t,n){let r=x1(e,t,n);return t<0&&(r<0||h1[r]===g1[r])}function E1(e,t){return Math.hypot(b1(e),b1(t))<24}function e0(e,t,n){let r=S1(e,t,n);if(r!==W.air)return l1(r).slope===void 0?10:5;let i=C1(e,t,n);return i===255?0:i}function t0(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,982451653)>>>0;return(((r=Math.imul(r^r>>>13,0x4bf19f61)>>>0)^r>>>16)&65535)/65535}function n0(e,t,n){let r=Math.floor(e/5),i=Math.floor((t+64)/3),a=Math.floor(n/5),o=t0(r,i*7+3,a),s=1+t0(r+9,i,a+4)*.9,c=o<.3?W.coal:o<.52&&t<-3?W.iron:o<.72&&t<-5?W.crystal:0;if(c===0)return W.stone;let l=r*5+1+t0(r,i,a+50)*3,u=i*3-64+.5+t0(r+50,i,a)*1.5,d=a*5+1+t0(r,i+50,a)*3;return Math.hypot(e-l,(t-u)*1.2,n-d)<s?c:W.stone}var r0=null;function i0(e,t){let{red:n,w:r,h:i}=r0??=function(){let e=yl.uCover.value.image,t=document.createElement(`canvas`),n=t.width=e.width,r=t.height=e.height,i=t.getContext(`2d`);i.drawImage(e,0,0);let{data:a}=i.getImageData(0,0,n,r),o=new Uint8Array(n*r);for(let e=0;e<o.length;e++)o[e]=a[e*4];return{red:o,w:n,h:r}}();return n[Math.floor((t/128+.5)*i)*r+Math.floor((e/128+.5)*r)]/255}var a0=new Map,o0=0,s0=240,c0=(e,t)=>S1(e,0,t)!==W.air||C1(e,0,t)!==0||!T1(e,-1,t);function l0(e,t){if(e<0||t<0||e>=84||t>=84)return;let n=a0.has(t*84+e);for(let r=-1;r<=1&&!n;r++)for(let i=-1;i<=1;i++)if(c0(e+r,t+i)&&C1(e+r,0,t+i)!==255){n=!0;break}{let r=e-42,i=t-42,a=S1(e,0,t)!==W.air||C1(e,0,t)!==0,o=!T1(e,-1,t),s=n,c=((i+fc/2)*fc+r+fc/2)*4,l=a?255:0,u=o?255:0,d=s?255:0;(pc[c]!==l||pc[c+1]!==u||pc[c+2]!==d)&&(pc[c]=l,pc[c+1]=u,pc[c+2]=d,mc.needsUpdate=!0)}}function u0(e,t,n){for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=e+r,o=n+i;a>=0&&o>=0&&a<84&&o<84&&v1.add(Math.floor(o/14)*6+Math.floor(a/14)),t>=-1&&t<=0&&l0(a,o)}}function d0(e,t,n,r){let i=x1(e,t,n);i<0||h1[i]===r||(h1[i]=t<0&&r===W.lawn&&g1[i]===W.turf?g1[i]:r,u0(e,t,n))}function f0(e,t,n,r){let i=x1(e,t,n);i>=0&&(_1[i]=r,u0(e,t,n))}function p0(e,t){if(e<1||t<1||e>=83||t>=83||a0.has(t*84+e)||S1(e,-1,t)!==W.turf)return!1;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)if(c0(e+n,t+r))return!1;return!0}function m0(e,t,n,r,i){let a=K(e-r),o=K(e+r),s=K(n-r),c=K(n+r),l=y1(t-V),u=y1(t+i);for(let e=l;e<=u;e++)for(let n=s;n<=c;n++)for(let r=a;r<=o;r++){let a=e0(r,e,n);if(a>0&&(e+a/10)*.6>t+.02&&e*.6<t+i)return!0}return!1}function h0(e,t,n,r,i){let a=K(e-r),o=K(e+r),s=K(n-r),c=K(n+r),l=y1(t-V),u=y1(t+i),d=-1/0;for(let e=l;e<=u;e++)for(let n=s;n<=c;n++)for(let r=a;r<=o;r++){let a=e0(r,e,n),o=(e+a/10)*V;if(!(a===0||o<=t+.02||e*.6>=t+i)){if(S1(r,e,n)===W.air)return 1/0;d=Math.max(d,o)}}return d}var q={x:0,y:0,turnX:0,turnY:0,zoom:0,looking:!1,jump:!1,off:!1,taps:[],hold:null},g0=document.querySelector(`#stick`),_0=document.querySelector(`#knob`),v0=56,y0=360,b0=9,x0=new Map,S0=new Set,C0={x:0,y:0},w0={x:0,y:0},T0=()=>[...x0.values()].filter(e=>e.role===`look`),E0=e=>Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);function ev(e){let t=x0.get(e.pointerId);x0.delete(e.pointerId),t?.role===`hold`&&(q.hold=null),t!==void 0&&t.still&&t.role!==`hold`&&e.type===`pointerup`&&performance.now()-t.since<300&&!q.off&&q.taps.push({x:t.x,y:t.y,right:t.right}),t?.role===`move`&&(w0={x:0,y:0},g0.classList.remove(`on`))}bc.addEventListener(`pointerdown`,e=>{let t=[...x0.values()].some(e=>e.role===`move`),n=e.pointerType!==`mouse`&&!t&&e.clientX<innerWidth*.5?`move`:`look`;x0.set(e.pointerId,{x:e.clientX,y:e.clientY,role:n,from:{x:e.clientX,y:e.clientY},since:performance.now(),still:!0,right:e.button===2});try{bc.setPointerCapture(e.pointerId)}catch{}n===`move`&&(C0={x:e.clientX,y:e.clientY},w0={x:0,y:0},g0.style.transform=`translate(${C0.x}px, ${C0.y}px)`,_0.style.transform=``,g0.classList.add(`on`))}),bc.addEventListener(`pointermove`,e=>{let t=x0.get(e.pointerId);if(t===void 0)return;let n=e.clientX-t.x,r=e.clientY-t.y,i=T0(),a=i.length>1?E0(i):0;if(t.x=e.clientX,t.y=e.clientY,Math.hypot(t.x-t.from.x,t.y-t.from.y)>b0&&(t.still=!1),t.role===`hold`)q.hold={x:t.x,y:t.y};else if(t.role===`move`){let e=t.x-C0.x,n=t.y-C0.y,r=Math.hypot(e,n);r>v0&&(C0.x+=e*(1-v0/r),C0.y+=n*(1-v0/r),e*=v0/r,n*=v0/r,g0.style.transform=`translate(${C0.x}px, ${C0.y}px)`),w0={x:e/v0,y:n/v0},_0.style.transform=`translate(${e}px, ${n}px)`}else i.length>1?q.zoom+=(a-E0(i))*.02:(q.turnX+=n,q.turnY+=r)}),bc.addEventListener(`pointerup`,ev),bc.addEventListener(`pointercancel`,ev),bc.addEventListener(`wheel`,e=>{e.preventDefault(),q.zoom+=e.deltaY*.005},{passive:!1}),bc.addEventListener(`contextmenu`,e=>e.preventDefault());for(let e of[`gesturestart`,`gesturechange`,`touchmove`])document.addEventListener(e,t=>{e===`touchmove`&&t.target instanceof Element&&t.target.closest(`.scroll`)!==null||t.preventDefault()},{passive:!1});function tv(){S0.clear(),x0.clear(),q.hold=null,q.taps.length=0,w0={x:0,y:0},g0.classList.remove(`on`)}addEventListener(`keydown`,e=>{q.off||e.target instanceof Element&&e.target.closest(`button, input`)!==null&&(e.code===`Space`||e.code===`Enter`)||(e.code===`Space`&&!e.repeat&&(q.jump=!0),S0.add(e.code),(e.code.startsWith(`Arrow`)||e.code===`Space`)&&e.preventDefault())}),addEventListener(`keyup`,e=>S0.delete(e.code)),addEventListener(`blur`,tv),document.addEventListener(`visibilitychange`,()=>{document.hidden&&tv()});var nv=(...e)=>+!!e.some(e=>S0.has(e)),rv={wide:1536,tall:1024},iv={wide:.27,tall:.10125,top:.7666,cellWide:768,cellTall:288},av={x:.0705,y:.7131,wide:.066,tall:.0475},ov=`#3B2A2E`;function sv(e,t,n,r,i,a,o){e.save(),e.translate(t,n),e.scale(1,i);let s=e.createRadialGradient(0,0,0,0,0,r);s.addColorStop(0,`rgba(${a},${o})`),s.addColorStop(.5,`rgba(${a},${o*.55})`),s.addColorStop(1,`rgba(${a},0)`),e.fillStyle=s,e.beginPath(),e.arc(0,0,r,0,7),e.fill(),e.restore()}function cv(e,t,n){if(e.save(),e.translate(t*av.x*1e3,av.y*1e3),e.scale(t*2.2,2.2),e.lineCap=e.lineJoin=`round`,sv(e,1,0,24,.8,`206,112,92`,.26),n<.1){e.strokeStyle=ov,e.lineWidth=2.7,e.beginPath(),e.moveTo(-16.5,-4),e.quadraticCurveTo(1,-14.5,19,-4),e.stroke(),e.lineWidth=1.5,e.beginPath(),e.moveTo(16.5,-6),e.lineTo(21,-7.6),e.moveTo(12.5,-8.6),e.lineTo(16,-11.4),e.stroke(),e.restore();return}if(n>1.5){e.strokeStyle=ov,e.lineWidth=3,e.beginPath(),e.moveTo(-17,-5),e.quadraticCurveTo(1,14,19,-4.5),e.stroke(),e.restore();return}let r=15.4*n,i=new Path2D;i.moveTo(-18.5,-2.5),i.bezierCurveTo(-15.5,r*.82,-8,r,.5,r),i.bezierCurveTo(10,r,17.5,r*.72,19.8,-.5),i.bezierCurveTo(17.4,-10.5,10.5,-15.7,.8,-15.8),i.bezierCurveTo(-9,-15.8,-16,-11,-18.5,-2.5),e.fillStyle=`#FFFDF9`,e.fill(i),e.save(),e.clip(i),e.fillStyle=`#1E3350`,e.beginPath(),e.arc(-.9,-.6,15.4,0,7),e.fill();let a=e.createLinearGradient(0,13.4,0,-14.6);a.addColorStop(0,`#1C5478`),a.addColorStop(.42,`#2C8BAE`),a.addColorStop(.75,`#56C0D0`),a.addColorStop(1,`#B4F2E4`),e.fillStyle=a,e.beginPath(),e.arc(-.9,-.6,14,0,7),e.fill();for(let t=0;t<40;t++){let n=t/40*Math.PI*2,r=12.2+1.3*Math.sin(t*7.3);e.strokeStyle=t%2?`rgba(255,255,255,0.16)`:`rgba(14,40,74,0.20)`,e.lineWidth=.7,e.beginPath(),e.moveTo(-.9+Math.cos(n)*7.6,-.6+Math.sin(n)*7.6),e.lineTo(-.9+Math.cos(n)*r,-.6+Math.sin(n)*r),e.stroke()}e.fillStyle=`#121A2C`,e.beginPath(),e.arc(-.9,0,7.9,0,7),e.fill(),sv(e,-.9+t*3.3,-8.799999999999999,8.6,.62,`214,255,244`,.75);let o=e.createLinearGradient(0,r,0,r-14);o.addColorStop(0,`rgba(46,38,72,0.58)`),o.addColorStop(1,`rgba(46,38,72,0)`),e.fillStyle=o,e.fillRect(-24,r-14,50,17),e.fillStyle=`#FFFFFF`,e.beginPath(),e.ellipse(-.9-t*4.8,Math.min(6,r*.39),4.5,4.9*Math.max(.55,n),.25*t,0,7),e.fill(),e.beginPath(),e.arc(-.9+t*5.9,-6.8999999999999995,2,0,7),e.fill(),e.restore(),e.fillStyle=ov,e.beginPath(),e.moveTo(-20,-4),e.bezierCurveTo(-17,r*.9,-9,r+3,.5,r+3),e.bezierCurveTo(11.5,r+3,19,r*.8,21.4,1),e.lineTo(24.4,2.6),e.quadraticCurveTo(22.6,-1,19.6,-2.4),e.bezierCurveTo(16.6,r*.58,9.5,r-.7,.5,r-.6),e.bezierCurveTo(-7.5,r-.6,-14.6,r*.7,-20,-4),e.fill(),e.strokeStyle=`rgba(96,52,50,0.55)`,e.lineWidth=1,e.beginPath(),e.moveTo(18.6,-3.6),e.bezierCurveTo(16.2,-11.2,10,-16.3,.8,-16.5),e.bezierCurveTo(-7.4,-16.5,-13.2,-13.4,-16.2,-8),e.stroke(),e.restore()}function lv(e,t,n){let r=t.length,i=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2];e.beginPath(),e.moveTo(...i(t[r-1],t[0])),t.forEach((a,o)=>{let s=i(a,t[(o+1)%r]);e.arcTo(a[0],a[1],s[0],s[1],n),e.lineTo(...s)}),e.closePath()}function uv(e){e.lineCap=`round`,e.setLineDash([]),e.strokeStyle=`rgba(24,96,98,0.35)`,e.lineWidth=3.2,e.stroke(),e.setLineDash([4.6,4.6]),e.strokeStyle=`#FFF1CF`,e.lineWidth=1.7,e.stroke(),e.setLineDash([])}var dv={hem:{stiff:.32,drag:.34,weight:.12,wind:.22,legs:!0},ear:{stiff:.42,drag:.16,weight:.05,wind:.2}},fv=1/60,pv=new R,mv=new R,hv=new R,gv=new R,_v=new R,vv=new wt,yv=new wt,bv=new wt,xv=new R,Sv=new R,Cv=class{rows;left=0;constructor(e){this.rows=e.map(e=>{let t=e.to.clone().sub(e.from),n=t.length();return{...e,links:[{bone:e.bone,axis:t.normalize(),long:n,now:new R,was:new R}]}})}settle(){for(let e of this.rows)for(let t of e.links)t.bone.quaternion.identity();for(let e of this.rows)for(let t of e.links)t.bone.updateWorldMatrix(!0,!1),t.now.copy(t.axis).multiplyScalar(t.long).applyMatrix4(t.bone.matrixWorld),t.was.copy(t.now)}update(e,t,n,r){this.left=Math.min(this.left+e,fv*4);let i=Math.floor(this.left/fv);this.left-=i*fv,xv.copy(n).multiplyScalar(.55);for(let e of this.rows){for(let t of e.links)t.now.add(xv),t.was.add(xv);e.links.forEach((n,a)=>{let o=n.bone.parent;a===0&&o.updateWorldMatrix(!1,!1),o.matrixWorld.decompose(_v,vv,Sv),pv.copy(n.bone.position).applyMatrix4(o.matrixWorld),gv.copy(n.axis).applyQuaternion(vv);let s=n.long*10;for(let a=0;a<i;a++){if(hv.copy(n.now).sub(n.was).multiplyScalar(1-e.drag).add(n.now),hv.addScaledVector(gv,e.stiff*.055*s).addScaledVector(t,e.wind*.00115*s),hv.y-=e.weight*.004*s,mv.copy(gv).multiplyScalar(n.long).add(pv),hv.lerp(mv,e.stiff*.55),e.legs)for(let e of r)this.push(hv,e);mv.copy(hv).sub(pv).normalize();let i=mv.dot(gv);i<.1&&mv.addScaledVector(gv,.1-i).normalize(),n.was.copy(n.now),n.now.copy(mv).multiplyScalar(n.long).add(pv)}mv.copy(n.now).sub(pv).normalize(),bv.setFromUnitVectors(gv,mv),n.bone.quaternion.copy(yv.copy(vv).invert()).multiply(bv).multiply(vv),n.bone.updateWorldMatrix(!1,!1)})}}push(e,t){mv.copy(t.b).sub(t.a);let n=Math.min(1,Math.max(0,_v.copy(e).sub(t.a).dot(mv)/mv.lengthSq()));_v.copy(t.a).addScaledVector(mv,n),mv.copy(e).sub(_v);let r=mv.length();r<t.r&&r>1e-4&&e.copy(_v).addScaledVector(mv,t.r/r)}},wv=Tc.texture(`assets/textures/hero.webp`);wv.flipY=!1,wv.colorSpace=mt,wv.minFilter=oe,wv.magFilter=f,wv.anisotropy=4;var Tv={uSun:H.uSun,uSunTint:H.uSunTint,uShade:H.uShade,uHaze:H.uHaze,uSkin:{value:wv},uArt:{value:function(){let e=document.createElement(`canvas`),t=e.getContext(`2d`),n=iv.cellWide/(iv.wide*1e3);e.width=rv.wide,e.height=rv.tall,t.fillStyle=`#FFD8C1`,t.fillRect(0,0,rv.wide,rv.tall),[1,.45,0,2].forEach((e,r)=>{let i=r%2*iv.cellWide,a=Math.floor(r/2)*iv.cellTall;t.save(),t.beginPath(),t.rect(i,a,iv.cellWide,iv.cellTall),t.clip(),t.setTransform(n,0,0,-n,i+iv.cellWide/2,a+iv.top*1e3*n);for(let n of[-1,1])cv(t,n,e);t.restore()}),function(e){let t=(t,n,r,i,a,o,s,c)=>{e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.fillStyle=s,e.fillRect(t,n,r,i),function(e,t,n,r,i){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.lineWidth=1;for(let a=0;a<r;a+=3)e.strokeStyle=a%6?`rgba(255,255,255,0.05)`:`rgba(10,60,70,0.06)`,e.beginPath(),e.moveTo(t+a,n),e.lineTo(t+a,n+i),e.stroke();for(let a=0;a<i;a+=3)e.strokeStyle=a%6?`rgba(255,255,255,0.05)`:`rgba(10,60,70,0.06)`,e.beginPath(),e.moveTo(t,n+a),e.lineTo(t+r,n+a),e.stroke();e.restore()}(e,t,n,r,i),e.translate(t-a*2.4,n+o*2.4),e.scale(2.4,-2.4),c(),e.restore()};t(8,584,672,372,-140,572,`#5FC4B6`,()=>{let t=e.createLinearGradient(0,560,0,428);t.addColorStop(0,`rgba(24,96,104,0.42)`),t.addColorStop(.45,`rgba(24,96,104,0)`),t.addColorStop(1,`rgba(255,255,255,0.10)`),e.fillStyle=t,e.fillRect(-140,415,280,160),lv(e,[[-113,445.5],[0,437.5],[113,445.5],[92,590],[-92,590]],40),uv(e),function(e,t,n,r){let i=new Path2D;i.moveTo(-9.5,-3),i.bezierCurveTo(-13,-12,-5.5,-14.5,0,-11.5),i.bezierCurveTo(5.5,-14.5,13,-12,9.5,-3),i.bezierCurveTo(7,5.5,-7,5.5,-9.5,-3);for(let[e,t,n,r]of[[-11.8,5.6,3.3,.45],[-4.5,11,3.6,.12],[4.5,11,3.6,-.12],[11.8,5.6,3.3,-.45]])i.moveTo(e+n,t),i.ellipse(e,t,n,n*1.28,r,0,7);e.save(),e.translate(t,n),e.scale(r,r),e.save(),e.translate(0,-1.1),e.fillStyle=`rgba(20,88,92,0.42)`,e.fill(i),e.restore(),e.fillStyle=`#FFF3D6`,e.fill(i),e.restore()}(e,0,505,1.45)}),t(700,584,432,240,-90,428,`#4DB6AB`,()=>{lv(e,[[-68,342],[68,342],[63,411],[-63,411]],19),uv(e),e.strokeStyle=`rgba(24,96,98,0.45)`,e.lineWidth=1.6,e.beginPath(),e.moveTo(-80,399),e.lineTo(80,399),e.stroke()}),t(1150,584,64,260,-13,480,`#C98C55`,()=>{e.strokeStyle=`rgba(108,58,40,0.55)`,e.lineWidth=.9;for(let t of[-8.2,8.2])e.setLineDash([3.2,2.6]),e.beginPath(),e.moveTo(t,480),e.lineTo(t,380),e.stroke();e.setLineDash([]),e.fillStyle=`#6E4030`;for(let t of[436,448,460])e.beginPath(),e.arc(0,t,1.5,0,7),e.fill()}),e.fillStyle=`#FFD25E`,e.fillRect(1226,576,64,64)}(t);let r=new Te(e);return r.flipY=!1,r.colorSpace=mt,r.minFilter=oe,r.magFilter=f,r.anisotropy=4,r}()},uMood:{value:new i(0,0)}},Ev=e=>e.toFixed(5),ey=new el({uniforms:Tv,lights:!0,vertexShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
attribute vec4 aLook; // 肌、つや、uArt を使う部分、まわりの開け具合
uniform vec3 uSun;
varying vec4 vLook;
varying vec2 vAt;
varying vec3 vRest;
varying vec3 vOut;
varying vec3 vWorld;
void main() {
    vLook = aLook; vAt = uv; vRest = position;
    #include <skinbase_vertex>
    mat4 skinMatrix = bindMatrixInverse * (skinWeight.x * boneMatX + skinWeight.y * boneMatY + skinWeight.z * boneMatZ + skinWeight.w * boneMatW) * bindMatrix;
    vOut = mat3(modelMatrix) * mat3(skinMatrix) * normal;
    vWorld = (modelMatrix * skinMatrix * vec4(position, 1.0)).xyz;
    vec3 transformedNormal = vec3(0.0);
    // 自分の影でまだらにならないよう、少し太陽側の場所で日なたか日陰かを見る。
    vec4 mvPosition = viewMatrix * vec4(vWorld + uSun * 1.1, 1.0);
    #include <shadowmap_vertex>
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}`,fragmentShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${cl}
uniform sampler2D uSkin;
uniform sampler2D uArt;
uniform vec2 uMood;
varying vec4 vLook;
varying vec2 vAt;
varying vec3 vRest;
varying vec3 vOut;
varying vec3 vWorld;
void main() {
    vec3 n = normalize(vOut), look = normalize(cameraPosition - vWorld);
    float skin = smoothstep(0.3, 0.7, vLook.x), gloss = vLook.y, own = step(0.5, vLook.z), open = vLook.w;
    // 目は、顔の正面から貼る。表情ごとの絵から選ぶ。
    vec2 eye = (uMood + clamp(vec2(vRest.x / ${Ev(iv.wide)} + 0.5, (${Ev(iv.top)} - vRest.y) / ${Ev(iv.tall)}), 0.004, 0.996)) * vec2(${Ev(iv.cellWide/rv.wide)}, ${Ev(iv.cellTall/rv.tall)});
    vec3 base = texture2D(uSkin, vAt).rgb, art = texture2D(uArt, mix(eye, vAt, own)).rgb;
    float here = (1.0 - smoothstep(0.90, 1.0, length((vec2(abs(vRest.x), vRest.y) - vec2(${Ev(av.x)}, ${Ev(av.y)})) / vec2(${Ev(av.wide)}, ${Ev(av.tall)})))) * step(0.10, vRest.z) * skin * (1.0 - own);
    base = mix(base, art, max(own, here));
    // 日陰の色：同じ絵の具を、赤紫へ少し寄せて暗くする。肌は血の色を残す。
    float bright = dot(base, vec3(0.30, 0.55, 0.15));
    vec3 dark = base * mix(mix(vec3(0.50, 0.42, 0.62), vec3(0.66, 0.56, 0.78), smoothstep(0.05, 0.75, bright)), vec3(0.70, 0.46, 0.47), skin * (1.0 - here));
    float seen = getShadowMask(), facing = dot(n, uSun);
    // 日なたと日陰の境目を少しだけ締め、絵の具で塗り分けたように見せる。
    float light = smoothstep(-0.16, 0.46, facing) * seen * mix(0.45, 1.0, open);
    vec3 lit = base * uSunTint * mix(0.92, 1.10, smoothstep(0.2, 1.0, facing));
    // 日陰は空の青と、地面から返る暖かい光を受ける。木陰ではまわりの草と同じ青緑へ沈む。
    vec3 shade = dark * mix(vec3(0.80, 0.66, 0.60), vec3(1.16, 1.24, 1.32), n.y * 0.5 + 0.5) * mix(vec3(0.54, 0.71, 0.83), vec3(1.0), seen);
    vec3 c = mix(shade, lit, light);
    // 肌は、明暗の境目に赤みがにじむ。
    c += base * vec3(0.26, 0.045, 0.0) * skin * (1.0 - here) * light * (1.0 - light) * 2.0;
    c *= mix(vec3(0.40, 0.31, 0.38), vec3(1.0), open);
    // やわらかいつやと、縁に回り込む光。太陽を背にしたときは、輪郭が明るく縁取られる。
    float behind = smoothstep(-0.1, 0.9, -dot(look, uSun)), away = 1.0 - max(0.0, dot(n, look)), shine = pow(max(0.0, dot(n, normalize(uSun + look))), 26.0);
    c += vec3(1.0, 0.95, 0.84) * shine * gloss * seen * open;
    c += (base * 0.6 + 0.06) * mix(vec3(0.42, 0.62, 0.78), vec3(1.10, 0.96, 0.70), smoothstep(-0.1, 0.6, facing) * seen) * pow(away, 3.0) * (0.55 + 0.85 * behind) * mix(0.55, 1.0, seen) * open;
    gl_FragColor = vec4(portrayed(inHaze(c, vWorld), vWorld), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),ty=e=>Math.sin(e*Math.PI*2),ny=.15,ry=class{low=[];shift=[];constructor({body:e,bones:t,bone:n}){let r=e.getAttribute(`position`),i=e.getAttribute(`skinIndex`),a=e.getAttribute(`skinWeight`),o=t.indexOf(n(`footL`)),s=new R,c=[];for(let e=n(`footL`);e.isBone;e=e.parent)s.add(e.position);for(let e=0;e<r.count;e++)i.getX(e)===o&&a.getX(e)>.9&&r.getY(e)<.06&&c.push([r.getY(e)-s.y,r.getZ(e)-s.z]);for(let e=0;e<=48;e++){let t=e*.05-1||.001,n=Math.cos(t),r=Math.sin(t),i=9,a=0,o=0;for(let[e,t]of c){let s=e*n-t*r;s<i&&(i=s,a=e*r+t*n,o=t)}this.low.push(i),this.shift.push(a-o)}}read(e,t){let n=N.clamp((t+1)/.05,0,47.999),r=Math.floor(n);return N.lerp(e[r],e[r+1],n-r)}height(e){return-this.read(this.low,e)}ahead(e){return-this.read(this.shift,e)}},iy=class{root=new p;rig=function(){let e=Tc.gltf(`assets/models/hero.glb`).scene.getObjectByProperty(`isSkinnedMesh`,!0),{bones:t,boneInverses:n}=e.skeleton,r=new Map(t.map(e=>[e.name,e])),i=e=>{let t=new R;for(let n=e;n!==null&&n.isBone;n=n.parent)t.add(n.position);return t},a=[];for(let e of t){let t=e.name.startsWith(`hem`)?dv.hem:e.name.startsWith(`ear`)?dv.ear:null,n=e.children.find(e=>e.name.endsWith(`_tip`));if(t===null||n===void 0)continue;let r=i(e);a.push({bone:e,from:r,to:n.position.clone().add(r),...t})}let o=e=>i(r.get(e)).y;return{body:e.geometry,bones:t,inverses:n,bone:e=>r.get(e),chains:a,hips:o(`hips`),leg:{thigh:o(`thighL`)-o(`shinL`),shin:o(`shinL`)-o(`footL`),ankle:o(`footL`)}}}();sole=new ry(this.rig);springs;poles=[0,1,2,3].map(e=>({a:new R,b:new R,r:e<2?.066:.056}));was=new R;moved=new R;wind=new R;phase=0;clock=0;blink=2;go=0;run=0;lean=0;glance=0;glanceGoal=0;nextGlance=3;aloft=0;land=0;sat=0;lain=0;deed=null;deedAt=0;carries=!1;flying=null;rest=null;constructor(){let{rig:e}=this;this.root.name=`Traveller`,this.root.add(this.bone(`hips`)),this.root.updateMatrixWorld(!0),e.body.setAttribute(`aLook`,e.body.getAttribute(`color`)),e.body.deleteAttribute(`color`);let t=new Se(e.body,ey);t.name=`Body`,t.frustumCulled=!1,t.castShadow=t.receiveShadow=!0,this.root.add(t),t.bind(new P(e.bones,e.inverses),new ue),this.springs=new Cv(e.chains),yc.add(this.root)}bone(e){return this.rig.bone(e)}get hand(){return this.bone(`handR`)}settle(){this.root.updateMatrixWorld(!0),this.was.copy(this.root.position),this.springs.settle()}thump(e){this.land=Math.max(this.land,e)}stand(e,t,n,r,i){let{thigh:a,shin:o}=this.rig.leg,s=i-n,c=N.clamp(Math.hypot(t,s),.075,a+o-.001),l=Math.PI-Math.acos(N.clamp((a*a+o*o-c*c)/(2*a*o),-1,1)),u=Math.acos(N.clamp((a*a+c*c-o*o)/(2*a*c),-1,1)),d=-(Math.atan2(t,s)+u);this.bone(`thigh${e}`).rotation.x=d,this.bone(`shin${e}`).rotation.x=l,this.bone(`foot${e}`).rotation.x=r-d-l}act(){if(this.deed===null)return;let e=this.deedAt,t=e<.3?-N.smoothstep(e,0,.3):e<.48?N.lerp(-1,1,((e-.3)/.18)**2):1-N.smoothstep(e,.58,1),n=Math.min(1,e*9,(1-e)*5),[r,i,a,o,s]=[`armR`,`foreR`,`handR`,`armL`,`foreL`].map(e=>this.bone(e)),c=this.bone(`spine`),l=this.bone(`chest`),u=(e,t,r,i)=>{e.rotation.set(N.lerp(e.rotation.x,t,n),N.lerp(e.rotation.y,r,n),N.lerp(e.rotation.z,i,n))};if(this.deed===`chop`)u(r,-1.35-.1*t,.95*t,-.75+.55*t),u(i,-.75+.6*t,0,.1),u(a,.55*t,0,0),u(o,-.7,0,.2-.1*t),u(s,-.9,0,0),c.rotation.y+=.42*t*n,l.rotation.y+=.3*t*n,c.rotation.x+=.12*(t+1)*n;else if(this.deed===`dig`)u(r,-.75-.4*t,0,-.1),u(i,-.95+.75*t,0,0),u(a,.35,0,0),u(o,-.95-.25*t,0,.05),u(s,-.85+.45*t,0,0),c.rotation.x+=(.22+.22*t)*n;else if(this.deed===`pluck`){let t=Math.sin(Math.min(1,e*1.15)*Math.PI);for(let[e,n,a]of[[r,i,-1],[o,s,1]])u(e,-1.05*t,0,a*-.06),u(n,-.25,0,0);c.rotation.x+=.62*t,l.rotation.x+=.26*t,this.bone(`neck`).rotation.x-=.2*t}else if(this.deed===`put`){let t=Math.sin(e**.7*Math.PI);u(r,-.5-.8*t,0,-.1),u(i,-.8+.7*t,0,0),c.rotation.x+=.18*t,c.rotation.y+=.22*t}else{let t=Math.sin(Math.min(1,e*2.4)*Math.PI/2)*Math.min(1,(1-e)*4);for(let[e,n,a]of[[r,i,-1],[o,s,1]])e.rotation.set(-.35*t,0,a*2*t),n.rotation.x=-.35*t;l.rotation.x-=.1*t}}update(e,t,n){this.clock+=n;let{clock:r}=this,{hips:i,leg:a}=this.rig;this.go=N.damp(this.go,N.smoothstep(e,.08,.7),12,n),this.run=N.damp(this.run,N.smoothstep(e,1.1,2.9),8,n),this.lean=N.damp(this.lean,N.clamp(t*.045,-.2,.2)*this.go,7,n),this.aloft=N.damp(this.aloft,this.flying===null?0:1,this.flying===null?22:16,n),this.land=N.damp(this.land,0,9,n),this.sat=N.damp(this.sat,+(this.rest===`sit`),14,n),this.lain=N.damp(this.lain,+(this.rest===`lie`),12,n);let{go:o,run:s,lean:c,aloft:l,sat:u,lain:d}=this,f=N.lerp(.56,.24,s),p=Math.max(N.lerp(1.5,3.4,N.clamp((e-.4)/4,0,1)),e*f/(2*ny)),m=e/p*f/2;this.phase=(this.phase+p*n*+(o>.02))%1;let h=this.phase,g=1-o,_=Math.sin(r*1.9),v=o*N.lerp(-.008-.007*ty(h*2+.1),-.014+.026*ty(h*2-.42),s)*(1-l)-g*(.005-_*.0018)-this.land*.075,y=this.bone(`hips`),b=a.thigh+a.shin+a.ankle+v,x=ty(h+.1)*o,S=.035*g;y.position.set(Math.sin(h*Math.PI*2+.9)*.01*o*(1-s*.4)+g*(.006+.003*Math.sin(r*.55)),i+v,0),y.rotation.set(0,ty(h+.22)*.16*o,x*N.lerp(.07,.045,s)+c*.4+S);for(let[e,t,n]of[[`L`,1,0],[`R`,-1,.5]]){let i=(h+n)%1,a,c=0,p;if(i<f){let e=i/f;a=N.lerp(m,-m,e),p=-.26*(1-N.smoothstep(e,0,.22))*(1-s*.7)+N.lerp(.55,.8,s)*N.smoothstep(e,.58,1)}else{let e=(i-f)/(1-f),t=e*e*(3-2*e);a=N.lerp(-m,m,N.lerp(e,t,.7))+s*.02*Math.sin(e*Math.PI),c=Math.sin(e**.72*Math.PI)*N.lerp(.032,.082,s),p=N.lerp(N.lerp(.55,.95,s),-.26*(1-s*.7),N.smoothstep(e,.15,.85))}let _=N.lerp(p*o,.45,l),v=l*(t>0?.075:.035);if(this.stand(e,N.lerp(N.lerp(t>0?-.004:.02,a,o),t>0?.055:-.045,l)+this.sole.ahead(_),this.sole.height(_)+c*o*(1-l)+v,_,b),u>.01){let n=.16*Math.sin(r*2.1+t*.9);for(let[t,r]of[[`thigh`,-1.42],[`shin`,1.25+n],[`foot`,.1-n*.4]]){let n=this.bone(t+e);n.rotation.x=N.lerp(n.rotation.x,r,u)}}this.bone(`thigh${e}`).rotation.z=t*.05*g-S,this.bone(`foot${e}`).rotation.y=t*(.2+.25*d)*g}let C=this.bone(`spine`),w=this.bone(`chest`),T=this.bone(`neck`),E=this.bone(`head`),ee=ty(h+.22)*o;C.rotation.set(o*.03+s*.12+g*.012*_,-ee*.13,c*.5-S*1.2-x*.03),w.rotation.set(s*.05-g*(.02+.016*_),-ee*.14,0),this.nextGlance-=n,this.nextGlance<0&&(this.glanceGoal=this.glanceGoal===0?(Math.random()<.5?-1:1)*N.randFloat(.25,.5):0,this.nextGlance=this.glanceGoal===0?N.randFloat(3,6.5):N.randFloat(1.2,2.4)),this.glance=N.damp(this.glance,this.rest===`lie`?0:this.glanceGoal*g,4,n),T.rotation.set(-s*.06,ee*.06+this.glance*.35,0),E.rotation.set(-o*.02-s*.07+o*.03*ty(h*2-.15)+g*.015*Math.sin(r*1.9-.5),ee*.06+this.glance*.65+c*1.1,(Math.sin(r*.8)*.025+this.glance*.1)*g-c*.5-x*.035);for(let[e,t,n]of[[`L`,1,0],[`R`,-1,.5]]){let r=Math.cos((h+n)*Math.PI*2-.25),i=this.bone(`arm${e}`),a=this.bone(`fore${e}`),c=this.bone(`hand${e}`);i.rotation.set(r*o*N.lerp(.5,.8,s)+s*.1+g*.02*_,0,t*(.02+s*.12+g*.014*_)),a.rotation.set(-(.14+o*.16+s*.8)+r*(.14*o+.26*s),-t*s*.2,-t*.1),c.rotation.set(-s*.1,0,t*.05),l>.01&&(i.rotation.z+=t*l*N.clamp(.85-(this.flying??0)*.07,.5,1.3),i.rotation.x=N.lerp(i.rotation.x,-.25,l)),u>.01&&(i.rotation.x=N.lerp(i.rotation.x,-.42,u),a.rotation.x=N.lerp(a.rotation.x,-.55,u)),d>.01&&(i.rotation.x+=.2*d,i.rotation.z+=t*.16*d,this.bone(`thigh${e}`).rotation.x+=.2*d),this.carries&&t<0&&d<.5&&(i.rotation.x=i.rotation.x*.45-.42,a.rotation.x=-.75,i.rotation.z-=.1)}this.act(),this.bone(`pack`).scale.setScalar(1-.97*d),this.bone(`pack`).rotation.x=o*N.lerp(.025,.085,s)*ty(h*2-.3),this.blink-=n,this.blink<-.17&&(this.blink=Math.random()<.16?.12:N.randFloat(1.8,5));let D=-this.blink,te=this.rest===`lie`?2:this.deed===`cheer`&&o<.2?3:D>0?D<.045||D>.125?1:2:0;Tv.uMood.value.set(te%2,Math.floor(te/2)),this.root.updateMatrixWorld(!0),this.moved.copy(this.root.position).sub(this.was),this.was.copy(this.root.position),[`L`,`R`].forEach((e,t)=>{let[n,r,i]=[`thigh`,`shin`,`foot`].map(t=>this.bone(t+e));this.poles[t].a.setFromMatrixPosition(n.matrixWorld),this.poles[t].b.setFromMatrixPosition(r.matrixWorld),this.poles[t+2].a.copy(this.poles[t].b),this.poles[t+2].b.setFromMatrixPosition(i.matrixWorld)});let O=.55+.45*Math.sin(r*.83)*Math.sin(r*.37+1)+.18*Math.sin(r*3.1);this.wind.set(.86,.1+.1*Math.sin(r*2.3),.34).multiplyScalar(O),this.springs.update(n,this.wind,this.moved,this.poles)}},ay=4.4,oy=44,sy=.26,cy=.2,ly=.98,uy=4.85,dy=15,fy=.11,py=.66,my=3.9,hy=new rt(48,1,.1,480);yc.add(hy);var J=new R(.6,0,9.5),gy=new R,_y=new iy,vy=new R,yy=new R,by=new R,xy=new R,Sy={yaw:.06,pitch:.24,far:my,yawGoal:.06,pitchGoal:.24,farGoal:my},Cy=-.38,wy=Cy,Ty=9,Ey=99,e2=0,t2=0,n2=0,Y={y:0,fall:0,aloft:!1,ease:0,steady:0,wish:0,hop:!1},r2=null,i2=null,a2=null,o2=[];for(let e of[0,.25,.5,.75])for(let t of[0,.2,-.2,.4,-.4,.65,-.65,.95,-.95,1.3,-1.3])o2.push([t,e]);o2.sort((e,t)=>Math.abs(e[0])+e[1]*.8-Math.abs(t[0])-t[1]*.8),xy.set(J.x,_l(J.x,J.z)+py,J.z),_y.root.position.set(J.x,_l(J.x,J.z),J.z),_y.root.rotation.y=Cy,_y.settle();function s2({x:e,z:t,r:n,top:r}){if(Y.y>r-.05)return;let i=J.x-e,a=J.z-t,o=Math.hypot(i,a);o<n+sy&&o>.001&&(J.x=e+i/o*(n+sy),J.z=t+a/o*(n+sy))}function c2(e,t){let n=0;for(let r of ag)Y.y<=r.top-.05&&(n=Math.max(n,r.r+sy-Math.hypot(e-r.x,t-r.z)));return n}function l2(e,t,n,r,i=.3,a=1/0){let o=e*e+n*n,s=r;if(o<1e-4)return r;for(let c of ag){let l=c.r+i,u=xy.x-c.x,d=xy.z-c.z,f=u*e+d*n,p=u*u+d*d-l*l,m=f*f-o*p;if(f>=0||m<=0)continue;let h=Math.max(0,(-f-Math.sqrt(m))/o);c.r<.75&&(-f+Math.sqrt(m))/o<r-a||h<s&&xy.y+t*h<c.top+.25&&(s=h)}return s}function u2(e,t){return yy.set(Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t))}function d2(e,t,n){let r=u2(e,t);return l2(r.x,r.y,r.z,n)}var f2=e=>Math.atan2(Math.sin(e),Math.cos(e));function p2(e,t,n,r=fy){let i=Math.hypot(e,n)<24.9?function(e,t,n,r){let i=K(e-r),a=K(e+r),o=K(n-r),s=K(n+r),c=-8*V;for(let e=o;e<=s;e++)for(let n=i;n<=a;n++)for(let r=y1(t+.05);r>=-8;r--){let i=e0(n,r,e),a=(r+i/10)*V;if(i>0&&a<=t+.05){c=Math.max(c,a);break}}return c}(e,t,n,r):_l(e,n);for(let r of ag)t>=r.top-.05&&r.top>i&&Math.hypot(e-r.x,n-r.z)<r.r+.1&&(i=r.top);return i}function m2(e,t,n){let r=J[e],i=e===`x`?t:J.x,a=e===`z`?t:J.z;if(t===r)return;if(!m0(i,Y.y,a,cy,ly)){J[e]=t;return}let o=h0(i,Y.y,a,cy,ly),s=o-Y.y;if(!Y.aloft&&s<.33&&!m0(i,o,a,cy,ly))Y.ease-=s,Y.y=o,J[e]=t;else{if(n){let n=e===`x`?`z`:`x`,i=t+Math.sign(t-r)*cy,a=t=>e===`x`?!m0(i,Y.y+(Y.aloft?0:.33),J.z+t,0,.6499999999999999):!m0(J.x+t,Y.y+(Y.aloft?0:.33),i,0,.6499999999999999);if(a(0)&&a(-.2)!==a(cy)){let e=(a(cy)?1:-1)*Math.abs(t-r)*.9,i=n===`x`?J.x+e:J.x,o=n===`z`?J.z+e:J.z;m0(i,Y.y,o,cy,ly)||(J.x=i,J.z=o)}}J[e]=t>r?Math.max(r,Math.floor((t+cy)/V)*V-cy-.001):Math.min(r,Math.ceil((t-cy)/V)*V+cy+.001),n&&!Y.aloft&&s<.63&&!m0(i,o+.02,a,cy,ly)&&!m0(J.x,o+.02,J.z,cy,ly)&&(Y.hop=!0)}}function h2(e){for(let t=.02;t<.13;t+=.02)for(let n=0;n<8;n++){let r=n*Math.PI/4,i=J.x+Math.sin(r)*t,a=J.z+Math.cos(r)*t;if(!m0(i,e,a,cy,ly))return J.x=i,J.z=a,!0}return!1}function g2(){if(m0(J.x,Y.y,J.z,cy,ly)&&h2(Y.y))return!0;for(let e=0;e<4&&m0(J.x,Y.y,J.z,cy,ly);e++){let e=h0(J.x,Y.y,J.z,cy,ly);if(!Number.isFinite(e))return!1;Y.ease-=e-Y.y,Y.y=e,Y.fall=Math.max(0,Y.fall)}return!0}function _2(e,t,n,r=1){let i=cy+V/2,a=t*V;return Math.abs(J.x-b1(e))<i&&Math.abs(J.z-b1(n))<i&&Y.y+ly>a&&Y.y<a+.6*r-.02}function v2(){Y.wish=.14}var y2=()=>Y.aloft,b2=()=>Y.y,x2=()=>Cy;function S2(e,t){i2=Math.atan2(e-J.x,t-J.z)}function C2(e,t,n,r){E2(),r2={x:e,z:t,near:n,best:1/0,stuck:0,then:r}}var w2=()=>a2?.pose??null;function T2(e){r2=null,a2=e,_y.rest=e.pose,vy.set(0,0,0),Y.aloft=!1,Y.fall=0,Sy.yawGoal+=f2(e.yaw+(e.pose===`sit`?.5:.9)-Sy.yawGoal)}function E2(){if(a2===null)return;let{x:e,y:t,z:n,yaw:r}=a2;a2=null,_y.rest=null,_y.root.rotation.x=0;for(let i of[0,.8,-.8,1.57,-1.57,2.4,-2.4,3.14]){let a=e+Math.sin(r+i)*.62,o=n+Math.cos(r+i)*.62;if(!m0(a,t,o,cy,ly)){J.x=a,J.z=o,Y.y=t;return}}J.x=e,J.z=n,Y.y=t,g2()}function e4(e,t,n,r=.24,i=my,a=_l(e,t)){J.set(e,0,t),vy.set(0,0,0),i2=a2=r2=null,_y.rest=null,_y.root.rotation.x=0,Object.assign(Y,{y:a,fall:0,aloft:!1,ease:0,steady:a,wish:0}),Object.assign(Sy,{yaw:n,yawGoal:n,pitch:r,pitchGoal:r,far:i,farGoal:i}),xy.set(e,a+py,t),Ey=99,e2=n2=0,gy.set(e,a,t),_y.root.position.copy(gy),_y.settle()}function t4(e,t,n){(function(e,t){let n=K(J.x),r=K(J.z),i=y1(Y.y+ly+.05),a=t<-.5;for(let e=i;e<i+9&&!a;e++)a=S1(n,e,r)!==0;_c.uCut.value.set(gy.x,t+.5,gy.z,t),_c.uCutWide.value=N.damp(_c.uCutWide.value,a?2.3:.62,5,e)})(e,Y.y+Y.ease),Ty>1.2&&n>.1&&(Sy.yawGoal-=q.x*.85*e),Sy.yaw=N.damp(Sy.yaw,Sy.yawGoal,14,e),Sy.pitch=N.damp(Sy.pitch,Sy.pitchGoal,14,e),Sy.far=N.damp(Sy.far,Sy.farGoal,8,e),by.set(J.x,Y.steady+(a2?.pose===`lie`?.1:py),J.z),xy.x=N.damp(xy.x,by.x,11,e),xy.y=N.damp(xy.y,by.y,6,e),xy.z=N.damp(xy.z,by.z,11,e);let r=N.smoothstep(1.2-t,0,.7),i=Sy.far*(1+.22*r);t2=0;let a=Math.min(i,2.5);if(d2(Sy.yawGoal,Sy.pitchGoal,i)<a){let t=o2.find(([e,t])=>(e===0||!q.looking)&&d2(Sy.yawGoal+e,Math.min(1.25,Sy.pitchGoal+t),i)>=a);t!==void 0&&(t2=t[1],Sy.yawGoal+=Math.sign(t[0])*Math.min(Math.abs(t[0]),2.4*e))}e2=N.damp(e2,t2,t2>e2?7:2,e);let{x:o,y:s,z:c}=u2(Sy.yaw,Math.min(1.25,Sy.pitch+e2)),l=l2(o,s,c,i,.3,.15),u=l2(o,s,c,i,.12);n2=u<l-.01?n2+e:0;let d=Math.max(.5,n2>.3?u:l);Ey=d<Ey?N.damp(Math.min(Ey,i),d,13,e):N.damp(Ey,d,2.8,e),Ey=Math.max(.12,l2(o,s,c,Math.min(Ey,i),.12,-1/0));let f=Ey;hy.position.set(xy.x+o*f,xy.y+s*f,xy.z+c*f),_y.root.visible=f>.85,hy.position.y=Math.max(hy.position.y,_l(hy.position.x,hy.position.z)+.35),hy.lookAt(xy.x,xy.y+Math.min(.18,.046*f),xy.z),hy.fov=N.lerp(46,60,r),hy.aspect=t,hy.updateProjectionMatrix(),hy.updateMatrixWorld()}var X={items:new Map,slots:[null,null,null,null],hand:0,seen:new Set},n4=[];function r4(e){n4.push(e)}function i4(){for(let e of n4)e()}var a4=new Map,o4=[];function s4(e){o4.push(e)}function c4(e,t=1){a4.set(e,(a4.get(e)??0)+t);for(let t of o4)t(e)}var l4=e=>X.items.get(e)??0,u4=()=>X.hand===0?null:X.slots[X.hand-1];function d4(e,t){if(X.items.set(e,l4(e)+t),X.seen.add(e),d1(e)&&!X.slots.includes(e)){let t=X.slots.indexOf(null);t>=0&&(X.slots[t]=e)}i4()}function f4(e){let t=X.slots.indexOf(e);if(t>=0)X.hand=t+1;else{let t=X.slots.indexOf(null),n=X.hand>0?X.hand-1:t>=0?t:0;X.slots[n]=e,X.hand=n+1}i4()}function p4(e){X.hand=e,i4()}function m4(e){return l4(`${e}2`)>0?{id:`${e}2`,power:2}:l4(e)>0?{id:e,power:1}:{id:null,power:0}}function h4(e,t){return e.needs.some(([e,t])=>l4(e)<t)?`素材がたりません`:e.bench===!0&&!t?`作業台のそばで作れます`:``}function g4(e,t){if(h4(e,t)!==``)return!1;for(let[t,n]of e.needs){let e=l4(t)-n;e===0?X.items.delete(t):X.items.set(t,e)}return d4(e.gives,e.many),X.slots.forEach((e,t)=>{e!==null&&l4(e)===0&&(X.slots[t]=null)}),i4(),c4(`made:${e.gives}`,e.many),!0}var _4=()=>p1.filter(e=>X.seen.has(e.gives)||e.needs.some(([e])=>X.seen.has(e))),v4=e=>Object.keys(u1).indexOf(e),Z=128,y4=document.createElement(`canvas`);y4.width=y4.height=Z;var Q=y4.getContext(`2d`,{willReadFrequently:!0}),b4=7;function x4(){b4=b4+0x6d2b79f5|0;let e=Math.imul(b4^b4>>>15,1|b4);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}var $=(e,t)=>e+(t-e)*x4(),S4=e=>e[Math.floor(x4()*e.length)],C4=!1;function w4(e,t,n,r){for(let i of[-128,0,Z])for(let a of C4?[0]:[-128,0,Z])e+i<-n||e+i>Z+n||t+a<-n||t+a>Z+n||(Q.save(),Q.translate(e+i,t+a),r(),Q.restore())}function T4(e){Q.globalAlpha=1,Q.fillStyle=e,Q.fillRect(0,0,Z,Z)}function E4(e,t,n,r,i,a,o){w4(e,t,Math.max(n,r),()=>{Q.rotate(i),Q.globalAlpha=o,Q.fillStyle=a,Q.beginPath(),Q.ellipse(0,0,n,r,0,0,7),Q.fill()})}function e3(e,t,n,r,i,a,o,s=0){w4(e,t,n,()=>{Q.rotate(r),Q.globalAlpha=o,Q.strokeStyle=a,Q.lineWidth=i,Q.lineCap=`round`,Q.beginPath(),Q.moveTo(-n/2,0),Q.quadraticCurveTo(0,s,n/2,0),Q.stroke()})}function t3(e,t,n,r,i,a=.7){for(let o=0;o<e;o++){let e=$(t,n);E4($(0,Z),$(0,Z),e,e*$(a,1),$(0,3),S4(r),i)}}function n3(e,t,n,r){let i=$(0,3);E4(e+1,t+1.6,n,n*.8,i,`#3A2C22`,.35),E4(e,t,n,n*.8,i,r,1),E4(e-n*.25,t-n*.3,n*.5,n*.32,i,`#FFFFFF`,.35)}function r3(e,t,n,r){for(let i=0;i<4;i++){let a=i*32;Q.globalAlpha=1,Q.fillStyle=e[i],Q.fillRect(0,a,Z,32),Q.save(),Q.beginPath(),Q.rect(0,a,Z,32),Q.clip();for(let t=0;t<5;t++)E4($(0,Z),a+$(4,28),$(18,40),$(3,7),0,S4(e),.45);for(let e=0;e<6;e++){let n=a+5+e*4.4+$(-1,1),i=$(.4,1.8),o=$(0,6),s=S4([1,1,2]);Q.globalAlpha=r*$(.5,1),Q.strokeStyle=t,Q.lineWidth=$(.8,1.9),Q.beginPath();for(let e=0;e<=Z;e+=8)Q.lineTo(e,n+Math.sin(e/Z*Math.PI*2*s+o)*i);Q.stroke()}Q.restore(),Q.globalAlpha=.55,Q.fillStyle=n,Q.fillRect(0,a+1.5,Z,2.2),Q.globalAlpha=.2,Q.fillStyle=t,Q.fillRect(0,a+25,Z,7),Q.globalAlpha=.8,Q.fillRect(0,a+29.8,Z,2.2);let o=[18,82,50,114][i];Q.fillRect(o,a,2,31);for(let[e,n]of[[-7,9],[-7,22],[8,9],[8,22]])E4(o+e,a+n,1.7,1.7,0,t,.85)}}function i3(){T4(`#AEB0A8`),t3(46,9,26,[`#BFC0B6`,`#9A9C97`,`#B6B4A6`,`#A3A8A6`],.3);for(let e=0;e<13;e++){let e=$(0,Z),t=$(0,Z),n=$(8,20),r=$(-.35,.35);E4(e,t+2.5,n,n*.48,r,`#85888A`,.38),E4(e,t,n,n*.46,r,S4([`#BABBB1`,`#B0B1A9`,`#C4C3B7`]),.85),e3(e,t-n*.4,n*1.1,r,1.6,`#DAD9CC`,.75,-2)}for(let e=0;e<4;e++){let e=$(0,Z),t=$(0,Z),n=$(0,6);for(let r=0;r<4;r++){let r=$(7,14);e3(e+Math.cos(n)*r/2,t+Math.sin(n)*r/2,r,n,1.5,`#74777A`,.65),e+=Math.cos(n)*r,t+=Math.sin(n)*r,n+=$(-.8,.8)}}}function a3(){T4(`#A9794C`),t3(60,5,16,[`#976840`,`#B98A59`,`#A06F45`,`#8C5F3A`],.35);for(let e=0;e<9;e++)n3($(0,Z),$(0,Z),$(2.5,5.5),S4([`#C7AB82`,`#96928A`,`#BDA27A`]));t3(40,.8,1.8,[`#6E4A2C`,`#D2AE7C`],.55)}function o3(e){i3();for(let[t,n,r]of[[34,38,4],[92,30,3],[66,84,5],[112,100,3],[22,104,3]])for(let i=0;i<r;i++){let r=i*2.4+t,a=i===0?0:$(7,11);e(t+Math.cos(r)*a,n+Math.sin(r)*a,$(4.5,8))}}var s3=[[U.plain,()=>T4(`#FFFFFF`)],[U.plank,()=>r3([`#D8AC70`,`#CB9C60`,`#DDB57C`,`#C99559`],`#7E5530`,`#F3D9A6`,.34)],[U.painted,()=>r3([`#F6F6F6`,`#EDEDED`,`#FBFBFB`,`#F0F0F0`],`#8D8790`,`#FFFFFF`,.2)],[U.bark,()=>{T4(`#8C6A4B`);for(let e=0;e<90;e++)e3($(0,Z),$(0,Z),$(22,70),Math.PI/2+$(-.05,.05),$(3,8),S4([`#A17C59`,`#775A3F`,`#94714F`,`#AD8A64`]),.55,$(-3,3));for(let e=0;e<20;e++)e3(e*6.4+$(-2,2),$(0,Z),$(30,80),Math.PI/2+$(-.06,.06),$(1.2,2.6),`#543C29`,.65,$(-4,4));for(let[e,t]of[[36,46],[94,98]])E4(e,t,9,13,0,`#5B422E`,.85),E4(e,t,6,9,0,`#8A6849`,1),E4(e,t,2.6,4.5,0,`#4C3625`,.9)}],[U.rings,()=>{T4(`#7C5D42`),Q.globalAlpha=1,Q.fillStyle=`#E0BC87`,Q.beginPath(),Q.roundRect(9,9,110,110,26),Q.fill(),Q.save(),Q.clip();for(let e=74;e>4;e-=$(6,9)){Q.globalAlpha=.75,Q.strokeStyle=S4([`#BC8F59`,`#C89C66`,`#B38450`]),Q.lineWidth=$(1.6,3.2),Q.beginPath();for(let t=0;t<6.4;t+=.2){let n=e*(1+.035*Math.sin(t*3+1)+.02*Math.sin(t*5+e));Q.lineTo(62+Math.cos(t)*n,65+Math.sin(t)*n)}Q.stroke()}Q.restore();for(let e=0;e<5;e++){let t=e*1.27+.4;e3(62+Math.cos(t)*24,65+Math.sin(t)*24,$(14,30),t,1.5,`#9A6E40`,.6)}E4(62,65,4,4,0,`#A87843`,.9)}],[U.stone,i3],[U.brick,()=>{T4(`#8E9089`);for(let e=0;e<4;e++)for(let t=0;t<2;t++){let n=t*64+e%2*32,r=e*32,i=S4([`#B9BAB0`,`#ABADA5`,`#C5C4B8`,`#B1B0A2`,`#A4AAA8`]),a=x4();for(let e of[0,-128])Q.save(),Q.translate(n+e,r),Q.globalAlpha=1,Q.fillStyle=`#7C7F7D`,Q.beginPath(),Q.roundRect(2,3,60,28,6),Q.fill(),Q.fillStyle=i,Q.beginPath(),Q.roundRect(2,1.5,60,27,6),Q.fill(),Q.clip(),Q.globalAlpha=.6,Q.fillStyle=`#E3E1D4`,Q.fillRect(2,1.5,60,2.6),Q.globalAlpha=.25,Q.fillStyle=a<.5?`#8E918E`:`#D8D6C8`,Q.beginPath(),Q.ellipse(18+a*28,15,17,6,a,0,7),Q.fill(),Q.restore()}}],[U.soil,a3],[U.turfSide,()=>{a3(),C4=!0,Q.globalAlpha=.35,Q.fillStyle=`#5B3F22`,Q.fillRect(0,26,Z,9);for(let e=0;e<44;e++){let t=e*Z/44+$(-1.5,1.5),n=$(24,46);e3(t,n/2-8,n,Math.PI/2+$(-.12,.12),$(4,6.5),S4([`#7DBA47`,`#8FCB52`,`#68A63B`]),1,$(-3,3))}for(let e=0;e<30;e++)e3($(0,Z),$(0,14),$(10,24),Math.PI/2+$(-.2,.2),$(1.8,3),S4([`#A6D762`,`#5F9C36`]),.8,$(-2,2));Q.globalAlpha=1,Q.fillStyle=`#93CD55`,Q.fillRect(0,0,Z,5),C4=!1}],[U.turf,()=>{T4(`#86C04B`),t3(26,8,20,[`#95CC55`,`#78B343`],.4),function(e){for(let t=0;t<e;t++)e3($(0,Z),$(0,Z),$(7,15),$(-2.1,-1),$(1.8,3.4),S4([`#9CD058`,`#73AE3F`,`#B2DC6C`,`#83BE4A`]),.7,$(-3,3))}(230)}],[U.sand,()=>{T4(`#E5D39C`),t3(40,8,24,[`#EEDFB0`,`#DAC58A`,`#E9D8A4`],.4,.4);for(let e=0;e<9;e++)e3($(0,Z),$(0,Z),$(24,50),$(-.12,.12),2,S4([`#CDB67A`,`#F4E9C2`]),.45,$(-5,5));t3(90,.7,1.6,[`#BFA76C`,`#FBF3D6`],.55)}],[U.thatch,()=>{T4(`#CBA850`);for(let e=0;e<210;e++)e3($(0,Z),$(0,Z),$(26,60),Math.PI/2+$(-.07,.07),$(1.6,3.4),S4([`#E9CE80`,`#B8923F`,`#DDBE68`,`#F1DC98`,`#A98439`]),.75,$(-3,3));for(let e of[34,96]){Q.globalAlpha=.35,Q.fillStyle=`#6F5324`,Q.fillRect(0,e+3,Z,6),Q.globalAlpha=1,Q.fillStyle=`#9B7434`,Q.fillRect(0,e-3,Z,7);for(let t=0;t<Z;t+=8)e3(t+4,e+.5,8,-.9,2,`#C39A52`,.9)}}],[U.straw,()=>{T4(`#C9A64E`);for(let e=0;e<260;e++)e3($(0,Z),$(0,Z),$(14,34),$(0,3.1),$(1.6,3),S4([`#E9CE80`,`#B8923F`,`#DDBE68`,`#F1DC98`,`#A98439`]),.75,$(-2,2))}],[U.glass,()=>{Q.clearRect(0,0,Z,Z),Q.globalAlpha=1,Q.strokeStyle=`#C9B793`,Q.lineWidth=20,Q.strokeRect(0,0,Z,Z),Q.strokeStyle=`#F4EAD2`,Q.lineWidth=13,Q.strokeRect(0,0,Z,Z),Q.fillStyle=`#F4EAD2`,Q.fillRect(60,0,8,Z),Q.fillRect(0,60,Z,8);for(let[e,t,n]of[[34,34,26],[42,40,12],[94,92,24],[102,98,10]])e3(e,t,n,-.8,3.4,`#F4FCFF`,1)}],[U.coal,()=>o3((e,t,n)=>{E4(e,t+1.5,n,n*.8,e,`#5B5E60`,1),E4(e,t,n,n*.8,e,`#3B3D45`,1),E4(e-n*.3,t-n*.3,n*.4,n*.22,e,`#8C93A3`,.9)})],[U.iron,()=>o3((e,t,n)=>{E4(e,t+1.5,n,n*.8,e,`#7A5140`,1),E4(e,t,n,n*.8,e,`#D38A5C`,1),E4(e-n*.3,t-n*.3,n*.45,n*.25,e,`#FBD3AE`,.95)})],[U.crystal,()=>o3((e,t,n)=>{let r=$(-.6,.6);E4(e,t+1.5,n*.62,n*1.25,r,`#4B93A8`,1),E4(e,t,n*.55,n*1.15,r,`#8FE0EA`,1),E4(e-n*.15,t-n*.2,n*.18,n*.75,r,`#F2FFFF`,.95)})],[U.hard,()=>{T4(`#6F7278`),t3(50,8,24,[`#7D8086`,`#5F6268`,`#83848A`],.4);for(let e=0;e<26;e++)e3($(0,Z),$(0,Z),$(10,30),.8+$(-.2,.2),$(2,4),S4([`#54575D`,`#8D9096`]),.6)}],[U.grain,()=>{T4(`#F3EEE8`);for(let e=0;e<30;e++)E4($(0,Z),$(0,Z),$(20,46),$(2,6),0,S4([`#FFFFFF`,`#E6DCD0`,`#EDE4DA`]),.45);for(let e=0;e<26;e++)e3($(0,Z),$(0,Z),$(30,80),$(-.03,.03),$(.8,1.8),`#9C7F66`,.32,$(-4,4))}],[U.cloth,()=>{T4(`#F7F5F2`);for(let e=0;e<Z;e+=4)Q.globalAlpha=.1,Q.fillStyle=`#6E6A78`,Q.fillRect(e,0,1.4,Z),Q.fillRect(0,e,Z,1.4);t3(18,10,24,[`#FFFFFF`,`#E8E4E4`],.35)}],[U.shingle,()=>{T4(`#BDB8BC`);for(let e=0;e<4;e++)for(let t=-1;t<5;t++){let n=t*32+e%2*16,r=(3-e)*32,i=[`#F4F1F1`,`#E6E1E2`,`#FDFBFA`,`#ECE8E8`][(t+8+e*3)%4];Q.globalAlpha=1,Q.fillStyle=`#8F878E`,Q.beginPath(),Q.roundRect(n+.5,r-8,31,43,[0,0,13,13]),Q.fill(),Q.fillStyle=i,Q.beginPath(),Q.roundRect(n+1.5,r-8,29,39.5,[0,0,12,12]),Q.fill(),Q.globalAlpha=.18,Q.fillStyle=`#7C747E`,Q.fillRect(n+1.5,r-8,29,13),e3(n+11,r+14,14,1.57,1.4,`#A9A2A8`,.6),e3(n+21,r+11,10,1.57,1.4,`#A9A2A8`,.6)}}]],c3=Math.max(...s3.map(([e])=>e))+1,l3=new Uint8Array(65536*c3);for(let[e,t]of s3)b4=7+e*131,t(),l3.set(Q.getImageData(0,0,Z,Z).data,e*Z*Z*4);var u3=new tn(l3,Z,Z,c3);u3.format=yt,u3.colorSpace=mt,u3.wrapS=u3.wrapT=j,u3.magFilter=f,u3.minFilter=oe,u3.generateMipmaps=!0,u3.anisotropy=4,u3.needsUpdate=!0;var d3={uBad:{value:0}},f3=e=>new el({uniforms:{uSun:H.uSun,uSunTint:H.uSunTint,uShade:H.uShade,uHaze:H.uHaze,uTime:tu.uTime,uTiles:{value:u3},...d3},lights:!0,defines:{[e]:1},vertexShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_vertex>
attribute vec3 aTile;  // 面の中の場所（右、上）と、絵柄の番号
attribute vec4 aRim;   // 左、右、下、上の縁が角になっているか
attribute vec3 aTint;
attribute vec2 aShade; // すみの暗さ（1 が明るい）と、自分で光る強さ（1 をこえると炎）
uniform float uTime;
varying vec3 vTile;
varying vec4 vRim;
varying vec3 vTint;
varying vec2 vShade;
varying vec3 vOut;
varying vec3 vWorld;
void main() {
    // 明るさが負の面は、影だけを落とす（穴のすみに光がもれないように）。
    if (aShade.x < 0.0 && !isOrthographic) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    vTile = aTile; vRim = aRim; vTint = aTint; vShade = aShade; vOut = mat3(modelMatrix) * normal;
    vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    if (aShade.y > 1.0) { float k = aShade.y - 1.0; vWorld.x += sin(uTime * 9.0 + vWorld.y * 14.0) * 0.05 * k; vWorld.z += cos(uTime * 7.3 + vWorld.y * 11.0) * 0.04 * k; vWorld.y += sin(uTime * 11.0 + vWorld.x * 9.0) * 0.04 * k; }
    vec3 transformedNormal = normalize(mat3(viewMatrix) * vOut);
    vec4 mvPosition = viewMatrix * vec4(vWorld, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <shadowmap_vertex>
}`,fragmentShader:`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${dl}
${cl}
${vc}
uniform sampler2DArray uTiles;
uniform float uBad;
varying vec3 vTile;
varying vec4 vRim;
varying vec3 vTint;
varying vec2 vShade;
varying vec3 vOut;
varying vec3 vWorld;
void main() {
#ifdef BLOCKS
    if (cleared(vWorld)) discard;
#endif
#ifdef GHOST
    if (mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 0.5) discard;
#endif
    vec4 t = texture(uTiles, vec3(vTile.x, 1.0 - vTile.y, floor(vTile.z + 0.5)));
    if (t.a < 0.5) discard;
    vec3 n = normalize(vOut), u = abs(n.y) > 0.5 ? vec3(1.0, 0.0, 0.0) : vec3(n.z, 0.0, -n.x), v = abs(n.y) > 0.5 ? vec3(0.0, 0.0, -sign(n.y)) : vec3(0.0, 1.0, 0.0);
    vec4 e = vRim * (1.0 - smoothstep(0.0, 0.10, vec4(vTile.x, 1.0 - vTile.x, vTile.y, 1.0 - vTile.y)));
    n = normalize(n + (u * (e.y - e.x) + v * (e.w - e.z)) * 0.80);
    vec3 base = t.rgb * vTint;
    float open = vShade.x, glow = min(vShade.y, 1.0), facing = dot(n, uSun);
#ifdef ICON
    float seen = 1.0;
#else
    float seen = getShadowMask();
    base *= 0.93 + 0.14 * noise2(vWorld.xz * 0.9 + vWorld.y * 0.7 + 7.0);
#endif
    // 角はすり減って、少し明るい。
    base = mix(base, base * 1.12 + 0.015, max(max(e.x, e.y), max(e.z, e.w)) * 0.8);
    float light = smoothstep(-0.04, 0.48, facing) * seen * mix(0.5, 1.0, open);
    vec3 lit = base * uSunTint * mix(0.88, 1.10, smoothstep(0.15, 0.95, facing));
    vec3 shade = base * mix(vec3(0.47, 0.43, 0.40), vec3(0.47, 0.57, 0.69), n.y * 0.5 + 0.5) * mix(0.84, 1.0, seen);
    vec3 c = mix(shade, lit, light) * mix(vec3(0.50, 0.46, 0.55), vec3(1.0), open);
    c = mix(c, base * 1.55, glow);
#ifdef ICON
    gl_FragColor = vec4(pow(clamp(c * 1.12, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
#else
#ifdef GHOST
    c = mix(base * 1.15 + 0.10, vec3(1.0, 0.16, 0.10), uBad * 0.7);
#endif
    c = graded(inHaze(c, vWorld), vWorld);
    gl_FragColor = vec4(mix(c, base * 1.5, glow * 0.6), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
#endif
}`}),p3=f3(`BLOCKS`),m3=f3(`CARRY`),h3=f3(`GHOST`),g3=f3(`ICON`),_3=new M(1,1,1),v3=new Map;function y3(e){if(e===void 0)return _3;let t=v3.get(e);return t===void 0&&(t=new M(e),v3.set(e,t)),t}var b3=class e{position=[];normal=[];tile=[];rim=[];tint=[];shade=[];index=[];layer=U.plain;color=_3;glow=0;place=new ue;turn=new h;p=new R;n=new R;use(e,t,n=0){return this.layer=e,this.color=y3(t),this.glow=n,this}at(e,t,n,r,i,a,o){let s=this.place.clone();return this.place.multiply(new ue().compose(new R(e,t,n),new wt().setFromEuler(new T(r,i,a)),new R(1,1,1))),this.turn.setFromMatrix4(this.place),o(),this.place.copy(s),this.turn.setFromMatrix4(s),this}point(e,t,n,r,i=1){return this.p.set(...e).applyMatrix4(this.place),this.n.set(...t).applyMatrix3(this.turn).normalize(),this.position.push(this.p.x,this.p.y,this.p.z),this.normal.push(this.n.x,this.n.y,this.n.z),this.tile.push(n,r,this.layer),this.rim.push(0,0,0,0),this.tint.push(this.color.r,this.color.g,this.color.b),this.shade.push(i,this.glow),this.position.length/3-1}face(e,t,n){let r=(e,t)=>[e[t*3],e[t*3+1],e[t*3+2]],[i,a,o]=[r(this.position,e),r(this.position,t),r(this.position,n)],s=[a[0]-i[0],a[1]-i[1],a[2]-i[2]],c=[o[0]-i[0],o[1]-i[1],o[2]-i[2]],l=[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]],u=[0,1,2].map(r=>this.normal[e*3+r]+this.normal[t*3+r]+this.normal[n*3+r]);l[0]*u[0]+l[1]*u[1]+l[2]*u[2]>=0?this.index.push(e,t,n):this.index.push(e,n,t)}box(e,t,n,r,i,a,o=.012,s=r>=i&&r>=a?0:i>=a?1:2){let c=[r/2,i/2,a/2],l=[e,t,n],u=Math.min(o,...c.map(e=>e*.9)),d=(e,t)=>{let[n,r]=[0,1,2].filter(e=>e!==t),[i,a]=r===s?[r,n]:[n,r];return[e[i]/V+.13*t,e[a]/V+.29]},f=(e,t,n=t)=>{let r=((e,t)=>[0,1,2].map(n=>l[n]+e[n]*(c[n]-(n===t?0:u))))(e,t);return this.point(r,((e,t)=>[0,1,2].map(n=>n===t?e[n]:0))(e,t),...d(r,n))};for(let e=0;e<3;e++){let[t,n]=[0,1,2].filter(t=>t!==e);for(let r of[-1,1]){let i=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,a])=>{let o=[0,0,0];return o[e]=r,o[t]=i,o[n]=a,f(o,e)});this.face(i[0],i[1],i[2]),this.face(i[0],i[2],i[3])}for(let r of[-1,1])for(let i of[-1,1]){let a=[-1,1].map(a=>{let o=[0,0,0];return o[e]=a,o[t]=r,o[n]=i,o}),o=[f(a[0],t),f(a[1],t),f(a[1],n,t),f(a[0],n,t)];this.face(o[0],o[1],o[2]),this.face(o[0],o[2],o[3])}}for(let e of[-1,1])for(let t of[-1,1])for(let n of[-1,1])this.face(f([e,t,n],0),f([e,t,n],1,0),f([e,t,n],2,0));return this}rod(e,t,n,r,i,a,o,s=o,c=8,l=!0){let u=new R(e,t,n),d=new R(r,i,a),f=d.clone().sub(u),p=f.length();f.divideScalar(p);let m=new R().crossVectors(Math.abs(f.y)>.9?new R(1,0,0):new R(0,1,0),f).normalize(),h=new R().crossVectors(f,m),g=[],_=(o-s)/p;[[u,o,0],[d,s,1]].forEach(([e,t,n])=>{let r=[];for(let i=0;i<=c;i++){let a=i/c*Math.PI*2,l=m.clone().multiplyScalar(Math.cos(a)).addScaledVector(h,Math.sin(a)),u=e.clone().addScaledVector(l,t);l.addScaledVector(f,_),r.push(this.point(u.toArray(),l.toArray(),n*p/V,i/c*Math.max(o,s)*6.3/V))}g.push(r)});for(let e=0;e<c;e++)this.face(g[0][e],g[0][e+1],g[1][e+1]),this.face(g[0][e],g[1][e+1],g[1][e]);return l&&[[u,o,-1],[d,s,1]].forEach(([e,t,n])=>{if(t<.004)return;let r=f.clone().multiplyScalar(n).toArray(),i=this.point(e.toArray(),r,.5,.5),a=[];for(let n=0;n<=c;n++){let i=n/c*Math.PI*2,o=e.clone().addScaledVector(m,Math.cos(i)*t).addScaledVector(h,Math.sin(i)*t);a.push(this.point(o.toArray(),r,.5+Math.cos(i)*t/V,.5+Math.sin(i)*t/V))}for(let e=0;e<c;e++)this.face(i,a[e],a[e+1])}),this}ball(e,t,n,r,i=r,a=r,o=10,s=7,c=0){let l=[];for(let u=0;u<=s;u++){let d=u/s*Math.PI,f=[];for(let l=0;l<=o;l++){let p=l%o/o*Math.PI*2,m=[Math.cos(p)*Math.sin(d),Math.cos(d),Math.sin(p)*Math.sin(d)],h=1+c*Math.sin(m[0]*5+e*40+m[1]*4)*Math.cos(m[2]*6+m[1]*5+n*30);f.push(this.point([e+m[0]*r*h,t+m[1]*i*h,n+m[2]*a*h],[m[0]/r,m[1]/i,m[2]/a],l/o*r*6/V,u/s*i*3/V))}l.push(f)}for(let e=0;e<s;e++)for(let t=0;t<o;t++)e>0&&this.face(l[e][t],l[e][t+1],l[e+1][t+1]),e<s-1&&this.face(l[e][t],l[e+1][t+1],l[e+1][t]);return this}leaf(e,t,n,r,i,a,o,s=0){let c=Math.cos(r),l=Math.sin(r),u=(r,u)=>[e+l*i*r+c*a*u,t+o*r-s*r*r,n+c*i*r-l*a*u];for(let e of[1,-1]){let t=[-l*o/i*e,e,-c*o/i*e],n=[u(0,0),u(.55,.5),u(1,0),u(.55,-.5)].map(e=>this.point(e,t,.5,.5));this.face(n[0],n[1],n[2]),this.face(n[0],n[2],n[3])}return this}copy(e,t,n,r,i){let a=this.position.length/3,o=[1,0,-1,0][t&3],s=[0,1,0,-1][t&3];for(let t=0;t<e.position.length;t+=3){let a=e.position[t],c=e.position[t+2],l=e.normal[t],u=e.normal[t+2];this.position.push(a*o+c*s+n,e.position[t+1]+r,c*o-a*s+i),this.normal.push(l*o+u*s,e.normal[t+1],u*o-l*s)}for(let[t,n]of[[this.tile,e.tile],[this.rim,e.rim],[this.tint,e.tint],[this.shade,e.shade]])for(let e of n)t.push(e);for(let t of e.index)this.index.push(t+a)}build(){let e=new I,t=(t,n,r)=>{e.setAttribute(t,new ct(new Float32Array(n),r))};return t(`position`,this.position,3),t(`normal`,this.normal,3),t(`aTile`,this.tile,3),t(`aRim`,this.rim,4),t(`aTint`,this.tint,3),t(`aShade`,this.shade,2),e.setIndex(this.index),e.computeBoundingSphere(),e}lid(e,t,n){let r=this.position.length/3,i=V/2;for(let[r,a]of[[-1,1],[1,1],[1,-1],[-1,-1]])this.position.push(e+r*i,t,n+a*i),this.normal.push(0,-1,0),this.tile.push(0,0,0),this.rim.push(0,0,0,0),this.tint.push(1,1,1),this.shade.push(-1,0);this.index.push(r,r+2,r+1,r,r+3,r+2)}side(e,t,n,r,i,a,o,s,c=!1){let l=this.position.length/3,u=V/2;for(let l=0;l<4;l++){let d=l===1||l===2?1:-1,f=l>1?1:-1;this.position.push(e+(r.n[0]+r.u[0]*d+r.v[0]*f)*u,t+(r.n[1]+r.u[1]*d+r.v[1]*f)*u,n+(r.n[2]+r.u[2]*d+r.v[2]*f)*u),this.normal.push(...r.n),this.tile.push(d>0===c?0:1,+(f>0),i),c?this.rim.push(s[1],s[0],s[2],s[3]):this.rim.push(s[0],s[1],s[2],s[3]),this.tint.push(a.r,a.g,a.b),this.shade.push(o[l],0)}o[0]+o[2]>=o[1]+o[3]?this.index.push(l,l+1,l+2,l,l+2,l+3):this.index.push(l+1,l+2,l+3,l+1,l+3,l)}veil(e,t,n,r){let i=this.position.length/3,a=V/2,o=a-.12;for(let[i,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])this.position.push(e+r.n[0]*o+(r.u[0]*i+r.v[0]*s)*a,t+r.n[1]*o+(r.u[1]*i+r.v[1]*s)*a,n+r.n[2]*o+(r.u[2]*i+r.v[2]*s)*a),this.normal.push(...r.n),this.tile.push(0,0,0),this.rim.push(0,0,0,0),this.tint.push(1,1,1),this.shade.push(-1,0);this.index.push(i,i+1,i+2,i,i+2,i+3)}veilRoof(e,t,n,r){let i=V/2,a=.12-i;this.at(e,t,n,0,r*Math.PI/2,0,()=>{let e=[[-i,a,-i],[i,a,-i],[i,a,i-.16],[-i,a,i-.16]].map(e=>this.point(e,[0,-1,0],0,0,-1));this.face(e[0],e[1],e[2]),this.face(e[0],e[2],e[3])})}roof(t,n,r,i,a,o=[!0,!0,!0,!0]){let s=l1(i),c=new e,l=V/2,u=s.tint,d=(e,t,n)=>{let r=e.map((e,r)=>c.point(e,t,n[r][0],n[r][1]));c.face(r[0],r[1],r[2]),r.length>3&&c.face(r[0],r[2],r[3])},f=[[0,0],[1,0],[1,1],[0,1]];c.use(s.tiles[0],u),d([[-l,-l,l],[l,-l,l],[l,l,-l],[-l,l,-l]],[0,1,1],f),c.use(s.tiles[1],u),o[0]&&d([[l,-l,-l],[-l,-l,-l],[-l,l,-l],[l,l,-l]],[0,0,-1],f),o[1]&&d([[l,-l,l],[l,-l,-l],[l,l,-l]],[1,0,0],f),o[2]&&d([[-l,-l,-l],[-l,-l,l],[-l,l,-l]],[-1,0,0],[[0,0],[1,0],[0,1]]),c.use(s.tiles[2],u),o[3]&&d([[-l,-l,-l],[l,-l,-l],[l,-l,l],[-l,-l,l]],[0,-1,0],f),this.copy(c,a,t,n,r)}},x3=[{n:[1,0,0],u:[0,0,-1],v:[0,1,0]},{n:[-1,0,0],u:[0,0,1],v:[0,1,0]},{n:[0,0,1],u:[1,0,0],v:[0,1,0]},{n:[0,0,-1],u:[-1,0,0],v:[0,1,0]},{n:[0,1,0],u:[1,0,0],v:[0,0,-1]},{n:[0,-1,0],u:[1,0,0],v:[0,0,1]}];function S3(e,t){let{tiles:n}=l1(e),r=e===10?0:e===11?1:2;return Math.floor(t/2)===r?n[t===5?2:0]:n[1]}var C3=`#DDB07A`,w3=`#A87748`,T3=`#FFF4DE`,E3=`#4DB3AB`,e6=`#F2965A`,t6=`#DB4A3E`,n6=`#7F8896`,r6=`#6FAE3E`;function i6(e,t,n,r,i,a,o=1){let[s,c,l,u,d]=[[`#FFFDF6`,`#F5B32B`,8,.05,.03],[`#FBCB3B`,`#E48F1E`,5,.046,.05],[`#5FA4EC`,`#FFE07A`,5,.044,.046],[`#FFD9A8`,`#F0A03A`,5,.052,.054],[`#F0662E`,`#FFB347`,6,.04,.034]][i],f=u*o,p=d*o,m=Math.sin(a*5)*.03,h=n+Math.cos(a*7)*.03;e.use(U.plain,r6).rod(t,0,n,t+m,r,h,.0075*o,.006*o,5,!1);for(let i=0;i<2;i++)e.leaf(t+m*.3,r*(.1+i*.16),n,a*3+i*2.6,.11*Math.sqrt(o),.045*Math.sqrt(o),.08,.04);for(let n=0;n<(i===4?5:1);n++){let u=r+n*.036*o,d=1-n*.13;e.use(U.plain,s);for(let r=0;r<l;r++)e.leaf(t+m,u,h,r/l*Math.PI*2+a+n,f*d,p*d,(i===4?.022:.012)*o,.01*o);e.use(U.plain,c).ball(t+m,u+.004*o,h,.015*d*o,.01*o,.015*d*o,8,5)}}function a6(e){let t=new b3().use(U.grain,C3);t.box(0,.31,0,.085,.62,.085,.014).box(0,.635,0,.11,.035,.11,.014);for(let[n,r,i]of[[1,1,0],[2,-1,0],[4,0,1],[8,0,-1]])if((e&n)!==0)for(let e of[.22,.46])t.box(r*.165,e,i*.165,r===0?.045:.29,.075,i===0?.045:.29,.01);return t}function o6(e,t,n,r,i){for(let a of[-1,1])for(let o of[-1,1])e.box(a*t,r/2,o*n,i,r,i,.01)}var s6={bench:{size:[1,1,1],rise:8,use:`craft`,draw:()=>{let e=new b3().use(U.grain,w3);return o6(e,.225,.185,.4,.075),e.box(0,.15,0,.44,.03,.36).use(U.grain,C3).box(0,.44,0,.58,.085,.52,.018,0),e.use(U.grain,`#F2D3A2`).box(-.13,.215,.02,.15,.09,.26,.008).box(.1,.195,-.03,.2,.05,.24,.008),e.at(-.13,.495,.05,0,.5,0,()=>{e.use(U.grain,C3).rod(-.12,.012,0,.09,.012,0,.011).use(U.plain,n6).box(.1,.018,0,.045,.045,.11,.01)}),e.at(.1,.49,.12,0,-.25,0,()=>{e.use(U.plain,`#C9CFD6`).box(-.02,.005,0,.19,.007,.055,.003).use(U.plain,t6).box(.1,.012,0,.065,.022,.065,.01)}),e.use(U.plain,n6).box(.17,.535,-.14,.12,.1,.035,.01).box(.17,.535,-.205,.12,.1,.035,.01).rod(.17,.525,-.25,.17,.525,-.09,.012)}},chair:{size:[1,1,1],rise:5,use:`sit`,draw:()=>{let e=new b3().use(U.grain,C3);o6(e,.145,.135,.2,.05),e.box(0,.215,0,.36,.045,.34,.014);for(let t of[-1,1])e.box(t*.145,.42,-.145,.05,.4,.045,.012);return e.box(0,.575,-.145,.35,.085,.045,.018).box(0,.43,-.145,.27,.05,.03,.01),e.use(U.cloth,E3).box(0,.255,.012,.3,.05,.27,.022)}},table:{size:[1,1,1],rise:7,draw:()=>{let e=new b3().use(U.grain,w3).rod(0,.05,0,0,.38,0,.045,.04,10);for(let t=0;t<4;t++)e.at(0,0,0,0,t*Math.PI/2+.78,0,()=>e.box(.1,.028,0,.2,.05,.055,.012));return e.use(U.grain,C3).rod(0,.375,0,0,.42,0,.285,.29,22),e.use(U.cloth,T3).rod(0,.415,0,0,.427,0,.15,.15,18)}},bed:{size:[1,1,2],rise:6,use:`sleep`,draw:()=>{let e=new b3().use(U.grain,C3);for(let t of[-1,1])for(let[n,r]of[[.26,.34],[-.86,.56]])e.box(t*.26,r/2,n,.06,r,.06,.014).ball(t*.26,r+.02,n,.036);return e.box(0,.15,-.3,.52,.1,1.08,.014).box(0,.24,.262,.48,.13,.035,.012).box(0,.38,-.862,.48,.26,.035,.012),e.use(U.cloth,T3).box(0,.245,-.3,.5,.11,1.05,.04),e.use(U.cloth,E3).box(0,.285,-.06,.54,.1,.6,.045).use(U.cloth,e6).box(0,.292,-.35,.545,.1,.09,.04),e.use(U.cloth,`#FFFFFF`).box(0,.335,-.66,.36,.09,.21,.04)}},lantern:{size:[1,1,1],rise:9,draw:()=>{let e=new b3().use(U.stone).rod(0,0,0,0,.07,0,.13,.11,10).use(U.grain,w3).rod(0,.06,0,0,.28,0,.032,.028);e.use(U.plain,n6).rod(0,.28,0,0,.305,0,.095,.095,8).use(U.plain,`#FFD98A`,1).rod(0,.305,0,0,.45,0,.066,.066,8);for(let t=0;t<4;t++){let n=t*Math.PI/2+.785;e.use(U.plain,n6).rod(Math.cos(n)*.076,.3,Math.sin(n)*.076,Math.cos(n)*.076,.455,Math.sin(n)*.076,.009,.009,5)}return e.rod(0,.45,0,0,.53,0,.115,.022,8).ball(0,.545,0,.022,.022,.022,8,5)}},fence:{size:[1,1,1],rise:14,draw:a6},door:{size:[1,2,1],rise:10,draw:e=>function(e){let t=new b3().use(U.grain,T3);for(let e of[-1,1])t.box(e*.275,.6,0,.05,1.2,.12,.01);return t.box(0,1.175,0,.6,.05,.13,.01),t.at(-.25,0,0,0,e?-1.45:0,0,()=>{t.use(U.grain,`#F0A25C`);for(let e=0;e<4;e++)t.box(.0625+e*.125,.575,0,.121,1.14,.045,.01,1);t.use(U.grain,w3).box(.25,.2,0,.49,.07,.062,.01).box(.25,.74,0,.49,.07,.062,.01),t.use(U.plain,`#F6C64A`).ball(.44,.52,.04,.026).ball(.44,.52,-.04,.026),t.use(U.plain,`#FFF1C2`,.35).rod(.25,.94,-.027,.25,.94,.027,.085,.085,14),t.use(U.grain,w3).box(.25,.94,0,.17,.016,.062,.004).box(.25,.94,0,.016,.17,.062,.004)})}(e>0)},fire:{size:[1,1,1],rise:3,draw:()=>{let e=new b3().use(U.stone);for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.ball(Math.cos(n)*.205,.035,Math.sin(n)*.205,.068,.052,.06,8,5,.1)}e.use(U.bark);for(let t=0;t<3;t++){let n=t*1.05+.3;e.rod(Math.cos(n)*.16,.045+t*.022,Math.sin(n)*.16,-Math.cos(n)*.16,.045+t*.022,-Math.sin(n)*.16,.034,.03,8)}for(let[t,n,r,i,a]of[[0,0,.085,.36,`#FF8A2B`],[.055,.04,.055,.24,`#FF9E38`],[-.05,.045,.05,.22,`#FF9E38`],[.01,.05,.042,.2,`#FFE08A`]])e.use(U.plain,a,1.6).rod(t,.07,n,t,.07+i*.35,n,r*.75,r,8,!1).rod(t,.07+i*.35,n,t,.07+i,n,r,.003,8,!1);return e}}};[`whiteFlower`,`yellowFlower`,`blueFlower`,`apricotFlower`,`orangeFlower`].forEach((e,t)=>{s6[e]={size:[1,1,1],rise:0,draw:()=>function(e){let t=new b3;return[[.02,.05],[-.17,-.1],[.16,-.14],[-.13,.17],[.19,.15]].forEach(([n,r],i)=>i6(t,n,r,.24+.05*Math.sin(i*2.4),e,i*1.7+.4)),t}(t)}});var c6={coal:[`#3E4049`,`#555966`],iron:[`#C9835A`,`#E8B088`]},l6=new Map,u6=new Map;function d6(e){let t=u6.get(e);return t===void 0&&((t=function(e){let t=l6.get(e);if(t===void 0){let n=u1[e];t=e.endsWith(`Flower`)?function(e){let t=new b3;return t.at(0,0,0,e===4?.1:.55,-.5,0,()=>i6(t,0,0,e===4?.1:.16,e,.5,e===4?1.9:2.3)),t}([`whiteFlower`,`yellowFlower`,`blueFlower`,`apricotFlower`,`orangeFlower`].indexOf(e)):n.block===void 0?n.thing===void 0?n.sort===`どうぐ`?function(e){let t=new b3,n=e.endsWith(`2`)?[`#A9AFB3`,`#D5DADB`]:[`#B98A5C`,`#E3BD8A`],r=e.endsWith(`2`)?U.stone:U.grain;if(t.use(U.grain,w3).rod(0,-.09,0,0,.3,0,.015,.0135),e.startsWith(`axe`)){t.use(r,n[0]).box(0,.262,.012,.04,.085,.07,.01);let e=(e,t,n)=>[e,t,n];t.use(r,n[1]);for(let n of[-1,1]){let r=[n,0,.25],i=[e(n*.018,.225,.045),e(n*.018,.298,.045),e(0,.325,.135),e(0,.19,.135)].map(e=>t.point(e,r,e[2]/V,e[1]/V));t.face(i[0],i[1],i[2]),t.face(i[0],i[2],i[3])}for(let[n,r,i]of[[.298,.325,1],[.225,.19,-1]]){let a=[e(-.018,n,.045),e(.018,n,.045),e(0,r,.135)].map(e=>t.point(e,[0,i,0],0,0));t.face(a[0],a[1],a[2])}}else if(e.startsWith(`pick`)){t.use(r,n[0]).box(0,.268,0,.044,.052,.062,.01).use(r,n[1]);for(let e of[-1,1])t.rod(0,.27,e*.025,0,.262,e*.095,.02,.016,7).rod(0,.262,e*.095,0,.222,e*.165,.016,.002,7)}else t.use(U.grain,w3).rod(-.045,-.095,0,.045,-.095,0,.014).use(U.plain,`#8E99A3`).rod(0,.215,0,0,.27,0,.019,.026).box(0,.325,.006,.125,.135,.016,.007).at(0,.392,.006,0,0,Math.PI/4,()=>t.box(0,0,0,.088,.088,.014,.006));return t}(e):function(e){let t=new b3;if(e===`hay`){for(let e=0;e<26;e++){let n=e*2.4,r=.022*Math.sqrt(e);t.use(U.plain,e%3==0?`#F0DB92`:e%3==1?`#A8CF62`:`#D6C16C`).rod(Math.cos(n)*r*1.9,-.2,Math.sin(n)*r*1.9,Math.cos(n)*r*1.9*1.15,.22+.03*Math.sin(e*3),Math.sin(n)*r*1.9*1.15,.013,.007,5)}return t.use(U.plain,`#B5823F`).rod(0,-.045,0,0,.015,0,.215,.215,14)}if(e===`crystal`){for(let[e,n,r,i,a,o]of[[0,0,.36,.075,0,0],[.11,.05,.22,.055,.35,-.4],[-.11,.04,.25,.058,.25,.45],[.02,.12,.17,.048,.6,0]])t.at(e,-.18,n,a,0,o,()=>{t.use(U.plain,`#8FE3EE`,.25).rod(0,0,0,0,r*.7,0,i,i,6).use(U.plain,`#D8FBFF`,.25).rod(0,r*.7,0,0,r,0,i,.004,6)});return t.use(U.stone).ball(0,-.19,.03,.19,.06,.16,10,6,.08)}let[n,r]=c6[e]??[`#999999`,`#BBBBBB`];return t.use(U.stone,n).ball(-.05,-.03,0,.17,.14,.15,9,6,.12).use(U.stone,r).ball(.13,-.09,.08,.1,.085,.1,8,5,.12).ball(.02,.09,.05,.1,.08,.09,8,5,.1)}(e):n.thing===`fence`?a6(3):s6[n.thing].draw(0):function(e){let t=new b3,n=l1(e);return n.slope===void 0?x3.forEach((r,i)=>t.side(0,0,0,r,S3(e,i),y3(n.tint),[1,1,1,1],[1,1,1,1])):t.roof(0,0,0,e,n.slope),t}(n.block),l6.set(e,t)}return t}(e).build()).computeBoundingBox(),u6.set(e,t)),t}var f6=140,p6=Array.from({length:f6},()=>({p:new R,v:new R,turn:new R,size:0,life:0,floor:0,light:1})),m6=new on(new xe(1,.7,.8),new el({uniforms:{uSun:H.uSun,uSunTint:H.uSunTint,uShade:H.uShade,uHaze:H.uHaze},vertexShader:`
#include <common>
varying vec3 vColor;
varying vec3 vOut;
varying vec3 vWorld;
void main() {
    vColor = instanceColor; vOut = normalize(mat3(instanceMatrix) * normal);
    vWorld = (instanceMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}`,fragmentShader:`
#include <common>
${cl}
varying vec3 vColor;
varying vec3 vOut;
varying vec3 vWorld;
void main() {
    vec3 c = vColor * (0.58 + 0.62 * smoothstep(-0.2, 0.8, dot(normalize(vOut), uSun)));
    gl_FragColor = vec4(graded(inHaze(c, vWorld), vWorld), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}),f6);m6.name=`Bits`,m6.frustumCulled=!1,m6.count=0;var h6=new M;for(let e=0;e<f6;e++)m6.setColorAt(e,h6);yc.add(m6);var g6=0,_6=e=>(Math.random()-.5)*2*e;function v6(e,t,n,r,i=.1,a=1){for(let o=0;o<n;o++){let n=p6[g6],o=g6;g6=(g6+1)%f6,n.p.set(e.x+_6(i),e.y+_6(i),e.z+_6(i)),n.v.set(_6(1.5),1.2+Math.random()*1.9,_6(1.5)).multiplyScalar(a<1?.35:1),n.turn.set(_6(9),_6(9),_6(9)),Object.assign(n,{size:.026+Math.random()*.036,life:a<1?2.2:.75+Math.random()*.35,floor:r,light:a}),m6.setColorAt(o,h6.set(t[Math.floor(Math.random()*t.length)]))}m6.instanceColor.needsUpdate=!0}var y6=new ue,b6=new wt,x6=new R,S6=new R,C6=e=>u1[e].block===void 0?u1[e].sort===`どうぐ`?.8:u1[e].sort===`素材`?.55:.42:.34,w6=[];function T6(e,t,n,r){let i=new A(d6(e),m3);i.castShadow=!0,i.visible=!1,rl(i),yc.add(i),w6.push({mesh:i,size:C6(e),time:-n,from:t.clone(),side:new R(_6(.35),.35+Math.random()*.2,_6(.35)),then:r})}var E6=new R,eb=new A(new I,m3);eb.name=`In hand`,eb.castShadow=!0,eb.visible=!1,rl(eb),_y.hand.add(eb);var tb=null;function nb(e){if(e===tb||(tb=e,eb.visible=_y.carries=e!==null,e===null))return;let t=u1[e],n=d6(e),r=n.boundingBox;if(eb.geometry=n,t.sort===`どうぐ`){eb.scale.setScalar(1),eb.rotation.set(Math.PI/2,0,0),eb.position.set(-.012,-.045,.02);return}let i=.21/Math.max(r.max.x-r.min.x,r.max.y-r.min.y,r.max.z-r.min.z);eb.scale.setScalar(i),eb.rotation.set(1.15,.5,0),eb.position.set(0,-.07-(r.max.z+r.min.z)/2*i,.075)}var rb={tree:6,rock:8},ib=150,ab=new Map,ob=e=>ab.get(e)?.left??rb[e.kind];function sb(e){ab.set(e,{left:ob(e)-1,wait:ib})}var cb={time:9,x:0,z:0},lb=new Set,ub=new Map,db=new Map,fb=(e,t)=>{let n=`${e}${t}`,r=db.get(n);return r===void 0&&(r=e===`fence`?a6(t):s6[e].draw(t),db.set(n,r)),r};function pb(e,t,n,r,i){let[a,o,s]=s6[e].size,c=[1,0,-1,0][i],l=[0,1,0,-1][i],u=[];for(let e=0;e<o;e++)for(let i=0;i<s;i++)for(let o=0;o<a;o++)u.push([t+o*c-i*l,n+e,r-o*l-i*c]);return u}function mb(e,t,n){return ub.get(x1(e,t,n))}function hb(e,t,n,r,i){for(let[a,o,s]of pb(e,t,n,r,i)){if(!E1(a,s)||x1(a,o,s)<0)return`ここには置けません`;if(S1(a,o,s)!==W.air||C1(a,o,s)!==0)return`ほかの物があります`;if(o===n&&!w1(a,o-1,s))return`平らな所に置いてください`;if(e.endsWith(`Flower`)&&![W.turf,W.soil,W.lawn].includes(S1(a,o-1,s)))return`花は、草か土の上に植えられます`}return``}function gb(e){let{rise:t}=s6[e.id];return t===0||e.open?255:t}function _b(e,t,n,r,i){let a={id:e,ix:t,iy:n,iz:r,turn:i,open:!1};lb.add(a);for(let[o,s,c]of pb(e,t,n,r,i))ub.set(x1(o,s,c),a),f0(o,s,c,gb(a));return a}var vb=()=>[...lb],yb=(e,t,n)=>mb(e,t,n)?.id===`fence`||w1(e,t,n),bb={say:e=>{},got:(e,t)=>{},craft:()=>{},sleep:()=>{},changed:()=>{}},xb=3.4,Sb=[`#C69A60`,`#E0BC87`,`#8C6A4B`],Cb=[`#B4B6AE`,`#CDCDC3`,`#8E9089`],wb=[`#7DBB45`,`#9CD058`,`#5F9C36`],Tb={soil:[`#A9794C`,`#8C5F3A`,`#C7AB82`],sand:[`#E5D39C`,`#CDB67A`],thatch:[`#E9CE80`,`#B8923F`],glass:[`#DDF4FB`,`#F4EAD2`],coal:[`#3B3D45`,`#AEB0A8`],iron:[`#D38A5C`,`#AEB0A8`],crystal:[`#8FE0EA`,`#AEB0A8`]},Eb=e=>{let{item:t,tool:n}=l1(e);return Tb[t]??(t===`lawn`?Tb.soil:t===`strawRoof`?Tb.thatch:n===`axe`?Sb:Cb)},e8={axe:`chop`,pick:`pick`,spade:`dig`},t8=(e,t,n)=>i0(e,t)+(n*9.1%1-.5)*.05<.4&&!(E1(K(e),K(t))&&c0(K(e),K(t))),n8=0,r8=null,i8=e=>e!==null&&(e===`log`||e.endsWith(`Roof`)||[`chair`,`bed`,`door`,`bench`,`fence`].includes(e)),a8=e=>e!==0&&l1(e).tool===`spade`,o8=(e,t,n,r)=>ag.some(i=>i.top>t*.6&&Math.hypot(i.x-b1(e),i.z-b1(n))<i.r+r);function s8(e,t,n,r,i=1){let a=((Math.round((x2()+Math.PI)/(Math.PI/2))+n8)%4+4)%4,{block:o,thing:s}=u1[e],c=o??0,l=``;return e===`log`?c=[W.log,W.logX,W.logZ][(i+2+n8)%3]:e.endsWith(`Roof`)&&(c+=a),E1(t,r)?n>=25?l=`これより高くは積めません`:o8(t,n,r,.22)?l=`木や岩があります`:s===void 0?S1(t,n,r)!==W.air||C1(t,n,r)!==0?l=`ほかの物があります`:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].some(([e,i,a])=>S1(t+e,n+i,r+a)!==W.air)?_2(t,n,r)&&m0(J.x,(n+1)*.6,J.z,.2,.98)&&(l=`ここには置けません`):l=`となりに何もないと置けません`:(l=hb(s,t,n,r,a))===``&&s6[s].rise>0&&pb(s,t,n,r,a).some(([e,t,n])=>_2(e,t,n))&&(l=`そこには自分が立っています`):l=`広場の外には置けません`,{do:`put`,id:e,ix:t,iy:n,iz:r,turn:a,kind:c,why:l}}function c8(){let{x:e,z:t}=J,n=Math.sin(x2()),r=Math.cos(x2()),i=b2(),a=y1(i+.05),o=u4()===`spade`,s=null,c=1e9,l=(e,t)=>{t<c&&(c=t,s=e)};for(let a of ag){let o=a.x-e,s=a.z-t,c=Math.hypot(o,s),u=c-a.r,d=(o*n+s*r)/Math.max(.01,c);u<.95&&d>.35&&i<a.top&&l({do:a.kind,o:a},u+(1-d)*.5+(ob(a)>0?0:.7))}for(let i of[.42,.72,1]){let s=K(e+n*i),c=K(t+r*i);for(let e of[a,a+1]){let t=mb(s,e,c),n=S1(s,e,c);t===void 0?n===W.air||n===W.hard||T1(s,e,c)&&a8(n)&&!o||l({do:`break`,ix:s,iy:e,iz:c},i*.5+.12+(e-a)*(a<0&&o?-.05:.15)):l({do:s6[t.id].use===void 0?`take`:`use`,t},i*.5+(e-a)*.15)}}if(Math.min(Math.abs(n),Math.abs(r))>.38)for(let[i,s]of[[K(e)+Math.sign(n),K(t)],[K(e),K(t)+Math.sign(r)]])for(let e of[a,a+1]){let t=S1(i,e,s);t!==W.air&&t!==W.hard&&T1(i,e,s)&&(!a8(t)||o)&&l({do:`break`,ix:i,iy:e,iz:s},.4+(e-a)*-.05)}if(o){let i=[.62,.74,.88].find(i=>K(e+n*i)!==K(e)||K(t+r*i)!==K(t))??.88,o=K(e+n*i),s=K(t+r*i);S1(o,a,s)===W.air&&C1(o,a,s)===0&&E1(o,s)&&![W.air,W.hard].includes(S1(o,a-1,s))&&l({do:`break`,ix:o,iy:a-1,iz:s},a<0?.55:.9)}if(Math.abs(i-_l(e,t))<.25){let i=mf(e+n*.42,t+r*.42,.55,t8);if(i>=0){let a=hf(i);l({do:`flower`,i},.6+Math.hypot(a.x-e-n*.4,a.z-t-r*.4))}let a=K(e+n*.5),o=K(t+r*.5);p0(a,o)&&i0(b1(a),b1(o))<.3&&l({do:`grass`,ix:a,iz:o},1.4)}return s}function l8(e){if(e.do===`tree`)return ob(e.o)>0?``:`この木はお休み中です。少し待つと、また取れます`;if(e.do===`rock`)return ob(e.o)<=0?`この岩はお休み中です。少し待つと、また取れます`:m4(`pick`).power===0?`つるはしがいります。作業台のそばで作れます`:``;if(e.do===`put`)return e.why;if(e.do!==`break`)return``;let{ix:t,iy:n,iz:r}=e,i=S1(t,n,r),a=c1[i];return a==null?`ここには何もありません`:i===W.hard?`これより下は、かたくてほれません`:E1(t,r)?mb(t,n+1,r)===void 0?n<0&&o8(t,n,r,.3)?`木の根や岩があって、ほれません`:T1(t,n,r)&&a8(i)&&u4()!==`spade`?`スコップを手に持つと、ほれます`:(a.firm===!0||T1(t,n,r)&&a.tool===`pick`)&&m4(`pick`).power===0?`つるはしがいります。作業台のそばで作れます`:``:`先に、上の物をしまってください`:`広場の外はほれません`}var u8={sit:[`すわる`,`chair`],sleep:[`ねる`,`bed`],craft:[`つくる`,`bench`]},d8=null,f8={key:``,hits:0},p8=null,m8=0,h8=0,g8=!1,_8=0,v8=null,y8=0,b8=0,x8=[`tree`,`rock`,`flower`,`grass`],S8=[...x8,`break`,`put`],C8=(e,t)=>(t===null?x8.includes(e.do):e.do===t&&S8.includes(e.do))&&l8(e)===``,w8=new R,T8=new R;function E8(e,t){switch(e.do){case`tree`:case`rock`:{let{x:n,z:r,r:i,top:a}=e.o,o=Math.hypot(J.x-n,J.z-r)||1;return t.set(n+(J.x-n)/o*i,Math.min(a-.08,b2()+.5),r+(J.z-r)/o*i)}case`flower`:{let n=hf(e.i);return t.set(n.x,_l(n.x,n.z)+.25,n.z)}case`grass`:return t.set(b1(e.ix),.2,b1(e.iz));case`use`:case`take`:return t.set(b1(e.t.ix),(e.t.iy+.5)*V,b1(e.t.iz));case`rise`:return t.copy(J);default:return t.set(b1(e.ix),(e.iy+.5)*V,b1(e.iz))}}function ex(e){if(e.do===`tree`)return m4(`axe`).id;if(e.do===`rock`)return m4(`pick`).id;if(e.do!==`break`)return null;let{tool:t}=l1(S1(e.ix,e.iy,e.iz)||W.soil);return t===`spade`?u4()===`spade`?`spade`:null:m4(t).id}function tx(e){bb.say(e),F(`no`)}function nx(e){let t=l8(e);if(t!==``){tx(t),g8=!1;return}if(e.do===`rise`){E2();return}if(E8(e,w8),S2(w8.x,w8.z),e.do===`use`){{let t=e.t,n=s6[t.id].use,r=t.turn*Math.PI/2,i=b1(t.ix),a=b1(t.iz),o=t.iy*V;g8=!1,n===`craft`?(c4(`did:craft`),bb.craft()):n===`sit`?(T2({x:i+Math.sin(r)*.05,y:o+.045,z:a+Math.cos(r)*.05,yaw:r,pose:`sit`}),F(`put`),c4(`did:sit`)):(T2({x:i+Math.sin(r)*.2,y:o+.4,z:a+Math.cos(r)*.2,yaw:r,pose:`lie`}),F(`sleep`),bb.sleep())}return}let[n,r]=function(e){switch(e.do){case`tree`:return[`chop`,[.46,.44,.38][m4(`axe`).power]];case`rock`:return[`chop`,[.46,.46,.38][m4(`pick`).power]];case`break`:return T1(e.ix,e.iy,e.iz)&&a8(S1(e.ix,e.iy,e.iz))?[`dig`,.42]:[`chop`,.38];case`put`:return[`put`,.26];default:return[`pluck`,.5]}}(e);d8={aim:e,time:0,long:r,struck:!1},_y.deed=n,_y.deedAt=0,h8=0,ex(e)!==null&&nb(ex(e))}function rx(e,t,n){fx=null,d4(e,t),c4(`got:${e}`,t),e.endsWith(`Flower`)&&c4(`got:flower`,t);for(let r=0;r<Math.min(3,t);r++)T6(e,n,r*.07,()=>{F(`pop`),r===0&&bb.got(e,t)});bb.changed()}function ix(e,t){return f8.key!==e&&(f8={key:e,hits:0}),f8.hits+=1,f8.hits<t?!1:(f8={key:``,hits:0},!0)}function ax(e){g8=e,e&&(_8=0,d8===null?(v8=p8===null?null:p8.do,p8===null?bb.say(`木や岩、花のそばで押してください`):nx(p8)):(v8=d8.aim.do,y8=.3))}var ox=()=>p8!==null&&p8.do===`use`,sx=new R,cx=new R,lx=new R;function ux(e,t,n){let r=_c.uCut.value;lx.set(r.x-sx.x,r.y-sx.y,r.z-sx.z);let i=lx.length(),a=((e-sx.x)*lx.x+(t-sx.y)*lx.y+(n-sx.z)*lx.z)/i;return t<r.w+.08||a>i-.32||a<0?!1:(lx.multiplyScalar(a/i),Math.hypot(e-sx.x-lx.x,t-sx.y-lx.y,n-sx.z-lx.z)<_c.uCutWide.value*a/i*.95)}function dx(e,t){sx.copy(hy.position),cx.set(e.x/innerWidth*2-1,1-e.y/innerHeight*2,.5).unproject(hy).sub(sx).normalize();let n=function(e,t,n,r){let i=K(e.x),a=Math.floor(e.y/V),o=K(e.z),s=0,c=0,l=0,u=0,d=Math.sign(t.x),f=Math.sign(t.y),p=Math.sign(t.z),m=V/Math.abs(t.x),h=V/Math.abs(t.y),g=V/Math.abs(t.z),_=(e,t,n)=>{if(t===0)return 1/0;let r=e/V-Math.floor(e/V);return(t>0?1-r:r)*n},v=_(e.x,d,m),y=_(e.y,f,h),b=_(e.z,p,g);for(let _=0;_<220&&u<n;_++){if((S1(i,a,o)!==W.air||C1(i,a,o)!==0)&&_>0&&!r?.(e.x+t.x*u,e.y+t.y*u,e.z+t.z*u))return{ix:i,iy:a,iz:o,nx:s,ny:c,nz:l,far:u};s=c=l=0,v<y&&v<b?(i+=d,u=v,v+=m,s=-d):y<b?(a+=f,u=y,y+=h,c=-f):(o+=p,u=b,b+=g,l=-p)}return null}(sx,cx,70,ux),r=u4(),i=r!==null&&r!==`spade`&&!t,a=n?.far??70,o=null;for(let e of ag){let t=e.r+(e.kind===`tree`?.22:.05),n=sx.x-e.x,r=sx.z-e.z,i=cx.x*cx.x+cx.z*cx.z,s=n*cx.x+r*cx.z,c=s*s-i*(n*n+r*r-t*t);if(c>0){let t=(-s-Math.sqrt(c))/i,n=sx.y+cx.y*t;t>0&&t<a&&n>-.2&&n<e.top+.05&&(a=t,o=e)}if(e.crown!==void 0&&Math.hypot(n,r)<40){let[t,n]=e.crown,r=(e.x-sx.x)*cx.x+(n-sx.y)*cx.y+(e.z-sx.z)*cx.z;r>0&&r<a+t*2&&o===null&&Math.hypot(sx.x+cx.x*r-e.x,sx.y+cx.y*r-n,sx.z+cx.z*r-e.z)<t*.9&&(a=Math.min(a,r),o=e)}}if(o!==null)return{aim:{do:o.kind,o},ground:null,cell:null,side:1};if(n===null)return{aim:null,ground:null,cell:null,side:1};let{ix:s,iy:c,iz:l,nx:u,ny:d,nz:f}=n,p=new R().copy(sx).addScaledVector(cx,n.far),m=[s+u,c+d,l+f],h=u===0?+(f===0):2,g=mb(s,c,l);if(i)return{aim:null,ground:p,cell:m,side:h};if(g!==void 0)return{aim:t?{do:`take`,t:g}:s6[g.id].use===void 0?null:{do:`use`,t:g},ground:p,cell:m,side:h};if(T1(s,c,l)&&c===-1&&d===1&&r!==`spade`){let e=mf(p.x,p.z,.42,t8);return e>=0?{aim:{do:`flower`,i:e},ground:p,cell:m,side:h}:p0(s,l)&&i0(p.x,p.z)<.3&&(t||Math.hypot(p.x-J.x,p.z-J.z)<1.6)?{aim:{do:`grass`,ix:s,iz:l},ground:p,cell:m,side:h}:{aim:null,ground:p,cell:m,side:h}}return{aim:t||r===`spade`||T1(s,c,l)?{do:`break`,ix:s,iy:c,iz:l}:null,ground:p,cell:m,side:h}}var fx=null,px=null;function mx(e,t){fx=t&&(e.do===`tree`||e.do===`rock`||e.do===`break`)?e:null,nx(e)}function hx(e,t){E8(e,w8);let{x:n,z:r}=w8,i=Math.hypot(n-J.x,r-J.z),a=e.do===`tree`||e.do===`rock`?.75:e.do===`put`||e.do===`break`?xb:e.do===`use`?1:.72,o=l8(e);o===``?i<=a?mx(e,t):C2(n,r,a*.9,i=>{E8(e,w8),i||Math.hypot(n-J.x,r-J.z)<a+.5?mx(e,t):bb.say(`そこまで行けません`)}):(S2(n,r),tx(o))}function gx(e){if(w2()!==null){E2();return}if(d8!==null)return;fx=null;let t=u4(),n=dx(e,e.right);if(n.aim!==null)hx(n.aim,!0);else if(!e.right){if(n.cell!==null&&t!==null&&t!==`spade`){let[e,r,i]=n.cell;if(Math.hypot(b1(e)-J.x,b1(i)-J.z)>14){C2(b1(e),b1(i),xb*.8,()=>{});return}hx(s8(t,e,r,i,n.side),!1)}else n.ground!==null&&C2(n.ground.x,n.ground.z,.15,()=>{})}}var _x=new A(d6(`log`),h3),vx=new A(function(){let e=new b3().use(0,`#FFF8DC`,.95),t=V/2,n=.016;for(let r of[-1,1])for(let i of[-1,1])e.box(0,r*t,i*t,V+n,n,n,.004).box(r*t,0,i*t,n,V+n,n,.004).box(r*t,i*t,0,n,n,V+n,.004);return e.build()}(),m3),yx=new A(new b3().use(0,`#FFC83D`,.9).rod(0,0,0,0,.13,0,.002,.075,10).build(),m3);for(let e of[_x,vx,yx])e.visible=!1,yc.add(e);rl(_x);var bx=0,xx={offer:null},Sx=[];for(let e=0;e<36;e++){let t=new A(new I,p3);t.name=`Blocks ${e}`,t.castShadow=t.receiveShadow=!0,t.visible=!1,yc.add(t),Sx.push(t)}var Cx=[.4,.66,.84,1],wx=H.uSun.value,Tx=new Set([W.turf,W.soil,W.sand,W.stone,W.coal,W.iron,W.crystal,W.hard,W.lawn,W.thatch]);function Ex(e){let t=new b3,n=e%6*14,r=Math.floor(e/6)*14,i=[0,0,0,0],a=[0,0,0,0];for(let e=-8;e<26;e++)for(let o=r;o<r+14;o++)for(let r=n;r<n+14;r++){let n=S1(r,e,o);if(n===W.air)continue;let s=l1(n),c=b1(r),l=(e+.5)*V,u=b1(o);if(s.slope!==void 0){let[i,a]=[[0,1],[1,0],[0,-1],[-1,0]][s.slope];t.roof(c,l,u,n,s.slope,[!w1(r-i,e,o-a),!w1(r+a,e,o-i),!w1(r-a,e,o+i),!w1(r,e-1,o)]),w1(r,e-1,o)||t.veilRoof(c,l,u,s.slope);continue}let d=T1(r,e,o);for(let f=0;f<6;f++){let{n:p,u:m,v:h}=x3[f],g=r+p[0],_=e+p[1],v=o+p[2];if(w1(g,_,v)||d&&e===-1&&f===4||d&&_<0&&T1(g,_,v)||s.clear&&S1(g,_,v)===n)continue;let y=(e,t)=>w1(g+m[0]*e+h[0]*t,_+m[1]*e+h[1]*t,v+m[2]*e+h[2]*t),[b,x,S,C]=[y(-1,0),y(1,0),y(0,-1),y(0,1)];i[0]=Cx[b&&S?0:3-b-S-y(-1,-1)],i[1]=Cx[x&&S?0:3-x-S-y(1,-1)],i[2]=Cx[x&&C?0:3-x-C-y(1,1)],i[3]=Cx[b&&C?0:3-b-C-y(-1,1)];let w=(t,i)=>{let a=r+m[0]*t+h[0]*i,c=e+m[1]*t+h[1]*i,l=o+m[2]*t+h[2]*i;return w1(a,c,l)||s.clear&&S1(a,c,l)===n?0:1};a[0]=w(-1,0),a[1]=w(1,0),a[2]=w(0,-1),a[3]=w(0,1),t.side(c,l,u,x3[f],S3(n,f),y3(s.tint),i,a,Tx.has(n)&&(r*7+e*13+o*5&3)<2),s.clear!==!0&&p[0]*wx.x+p[1]*wx.y+p[2]*wx.z<-.05&&t.veil(c,l,u,x3[f])}}for(let e=r;e<r+14;e++)for(let r=n;r<n+14;r++){if(!T1(r,-1,e))continue;let n=!1;for(let t=-1;t<=1&&!n;t++)for(let i=-1;i<=1;i++)if(!w1(r+t,-1,e+i)){n=!0;break}n&&t.lid(b1(r),-.02,b1(e))}for(let n of lb){if(Math.floor(n.iz/14)*6+Math.floor(n.ix/14)!==e)continue;let{ix:r,iy:i,iz:a}=n;if(n.id===`fence`){let e=+yb(r+1,i,a)+2*yb(r-1,i,a)+4*yb(r,i,a+1)+8*yb(r,i,a-1);e===0&&(e=n.turn%2==0?3:12),t.copy(fb(`fence`,e),0,b1(r),i*V,b1(a))}else t.copy(fb(n.id,+n.open),n.turn,b1(r),i*V,b1(a))}let o=Sx[e];o.geometry.dispose(),o.visible=t.index.length>0,o.geometry=o.visible?t.build():new I}var e5=new A(new _t(48,32).rotateX(-Math.PI/2),new el({uniforms:{uSun:H.uSun,uSunTint:H.uSunTint,uShade:H.uShade,uHaze:H.uHaze},side:0,vertexShader:`varying vec3 vWorld;
void main() { vWorld = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0); }`,fragmentShader:`
#include <common>
${dl}
${cl}
varying vec3 vWorld;
void main() {
    float wide = noise2(vWorld.xz * 0.55 + 4.0), fine = noise2(vWorld.xz * 2.6 + 9.0);
    vec3 c = mix(${il(`#7A5B44`)}, ${il(`#94704F`)}, smoothstep(0.30, 0.70, wide * 0.65 + fine * 0.35));
    gl_FragColor = vec4(graded(c, vWorld), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}));e5.name=`Under the ground`,e5.position.y=-8*V-.05,e5.visible=!1,yc.add(e5);function t5(e=3){e5.visible=_c.uCut.value.w<-.3;for(let t of v1){if(e--<=0)break;v1.delete(t),Ex(t)}}var n5=[{text:`丸太を集める`,icon:`log`,what:`got:log`,many:3,hint:`木のそばで、右下のボタンを押す`},{text:`木の板を作る`,icon:`plank`,what:`made:plank`,many:4,hint:`かばんの「つくる」を開く`},{text:`作業台を置く`,icon:`bench`,what:`put:bench`,many:1,hint:`「つくる」で作り、手に持って置く`},{text:`つるはしを作る`,icon:`pick`,what:`made:pick`,many:1,hint:`作業台のそばで「つくる」を開く`},{text:`石を集める`,icon:`stone`,what:`got:stone`,many:5,hint:`岩のそばで、右下のボタンを押す`},{text:`花をつむ`,icon:`whiteFlower`,what:`got:flower`,many:3,hint:`花のそばで、右下のボタンを押す`},{text:`ブロックを置く`,icon:`orangePlank`,what:`put:block`,many:20,hint:`板や石を手に持って、家のかべを作る`},{text:`いすにすわる`,icon:`chair`,what:`did:sit`,many:1,hint:`いすを作って置き、そばでボタンを押す`},{text:`ベッドでねる`,icon:`bed`,what:`did:sleep`,many:1,hint:`草のたばと板で、ベッドを作る`},{text:`ランタンをともす`,icon:`lantern`,what:`put:lantern`,many:1,hint:`石炭は、岩や地面の下から出る`}],r5={at:0},i5=e=>Math.min(e.many,a4.get(e.what)??0),a5=[];function o5(){for(let e of a5)e(null)}s4(e=>{let t=n5[r5.at];if(t!==void 0&&t.what===e){if(i5(t)<t.many)o5();else{for(r5.at+=1;n5[r5.at]!==void 0&&i5(n5[r5.at])>=n5[r5.at].many;)r5.at+=1;for(let e of a5)e(t)}}});var s5=128,c5=new nt,l5=new St(-1,1,1,-1,.1,20),u5=new Map,d5=null,f5=new R,p5=new R,m5={hand:`<svg viewBox="0 0 24 24"><path d="M7 11V6.5a1.5 1.5 0 0 1 3 0V11V4.5a1.5 1.5 0 0 1 3 0V11V5.5a1.5 1.5 0 0 1 3 0V12V8a1.5 1.5 0 0 1 3 0v6.5c0 4-2.5 6.500-6.500 6.500-3 0-4.500-1.200-6-3.700L3.700 13.700a1.500 1.500 0 0 1 2.500-1.600L7 13z"/></svg>`,bag:`<svg viewBox="0 0 24 24"><path d="M5 10a7 5 0 0 1 14 0v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM9 5.500V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1.500M5 13h14M10 13v3h4v-3"/></svg>`,jump:`<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M5 20h14"/></svg>`,turn:`<svg viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2.200-5.100M19 3v4.500h-4.500"/></svg>`,down:`<svg viewBox="0 0 24 24"><path d="M12 4v10M8 10l4 4 4-4M4 14v5h16v-5"/></svg>`,close:`<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>`},h5=e=>e===`hand`?m5.hand:`<img src="${function(e){let t=u5.get(e);if(t!==void 0)return t;d5??=new o(s5,s5,{samples:4});let n=d6(e),r=new A(n,g3),i=n.boundingBox;e===`spade`?r.rotation.set(0,-.5,-.75,`ZYX`):u1[e].sort===`どうぐ`&&r.rotation.set(0,-Math.PI/2,.75,`ZYX`),c5.add(r),r.updateMatrixWorld(),i.getCenter(f5).applyMatrix4(r.matrixWorld),l5.position.set(-.72,.62,1).normalize().multiplyScalar(6).add(f5),l5.lookAt(f5),l5.updateMatrixWorld();let a=0;for(let e=0;e<8;e++)p5.set(e&1?i.max.x:i.min.x,e&2?i.max.y:i.min.y,e&4?i.max.z:i.min.z).applyMatrix4(r.matrixWorld).applyMatrix4(l5.matrixWorldInverse),a=Math.max(a,Math.abs(p5.x),Math.abs(p5.y));l5.left=l5.bottom=-a*1.04,l5.right=l5.top=a*1.04,l5.updateProjectionMatrix();let s=Sc.getRenderTarget(),c=new Uint8Array(65536);Sc.setRenderTarget(d5),Sc.setClearColor(0,0),Sc.clear(),Sc.render(c5,l5),Sc.readRenderTargetPixels(d5,0,0,s5,s5,c),Sc.setRenderTarget(s),c5.remove(r);let l=document.createElement(`canvas`),u=l.getContext(`2d`),d=u.createImageData(s5,s5);l.width=l.height=s5;for(let e=0;e<s5;e++)for(let t=0;t<s5;t++){let n=((127-e)*s5+t)*4,r=(e*s5+t)*4,i=c[n+3];for(let e=0;e<3;e++)d.data[r+e]=i===0?0:Math.min(255,c[n+e]*255/i);d.data[r+3]=i}u.putImageData(d,0,0);let f=l.toDataURL();return u5.set(e,f),f}(e)}" alt="">`;function g5(e,t,n,r){let i=document.createElement(e);return i.className=t,i.innerHTML=n,r.append(i),i}var _5=document.createElement(`div`),v5=document.createElement(`div`),y5=document.createElement(`div`);_5.id=`hud`,v5.id=`sheet`,y5.id=`night`,_5.hidden=v5.hidden=!0,document.querySelector(`#cover`).before(_5,v5,y5);var b5=g5(`div`,`goal`,`<div class="icon"></div><div><b></b><span class="num"></span></div><small></small>`,_5);b5.setAttribute(`role`,`status`);var x5=0;function S5(){let e=n5[r5.at];b5.classList.remove(`done`),b5.hidden=e===void 0,e!==void 0&&(b5.querySelector(`.icon`).innerHTML=h5(e.icon),b5.querySelector(`b`).textContent=e.text,b5.querySelector(`.num`).textContent=`${i5(e)} / ${e.many}`,b5.querySelector(`small`).textContent=e.hint)}(function(e){a5.push(e)})(e=>{e===null?x5<=0&&S5():(x5=2.2,b5.classList.add(`done`),b5.querySelector(`b`).textContent=`できた！ ${e.text}`,b5.querySelector(`.num`).textContent=`${e.many} / ${e.many}`,b5.querySelector(`small`).textContent=n5[r5.at]===void 0?`目標はこれで全部です。あとは自由にどうぞ`:`次の目標へ進みます`,F(`goal`),d8===null&&w2()===null&&(_y.deed=`cheer`,_y.deedAt=0,h8=1.15))});var C5=g5(`div`,`got`,``,_5),w5=g5(`div`,`say`,``,_5),T5=new Map;w5.setAttribute(`role`,`status`);var E5=0;bb.say=e=>{w5.textContent=e,w5.classList.add(`on`),E5=1.6+e.length*.07},bb.got=(e,t)=>{let n=T5.get(e),r=(n?.many??0)+t,i=`${h5(e)}`;if(n!==void 0){n.many=r,n.left=2.2,n.row.lastElementChild.textContent=`${u1[e].name} +${r}`;return}let a=g5(`div`,``,`<span class="icon">${i}</span><span>${u1[e].name} +${r}</span>`,C5);T5.set(e,{row:a,many:r,left:2.2})};var e7=g5(`div`,`bar`,``,_5),t7=[];e7.setAttribute(`role`,`toolbar`),e7.setAttribute(`aria-label`,`手に持つもの`);for(let e=0;e<5;e++){let t=g5(`button`,`slot`,``,e7);t.addEventListener(`click`,()=>{p4(e),F(`tick`),t.blur()}),t7.push(t)}var n7=g5(`button`,`bag`,`${m5.bag}<span class="key">E</span>`,e7);n7.setAttribute(`aria-label`,`かばんを開く`),n7.addEventListener(`click`,()=>C7(r7?`make`:`bag`));var r7=!1,i7=new Set;function a7(){t7.forEach((e,t)=>{let n=t===0?null:X.slots[t-1],r=[`pick2`,`axe2`,`pick`,`axe`].find(e=>l4(e)>0),i=t===0?`道具と素手`:n===null?`空き`:`${u1[n].name} ${l4(n)}こ`;e.innerHTML=`${t===0?h5(r??`hand`):n===null?``:h5(n)}${n!==null&&l4(n)>1?`<span class="many">${l4(n)}</span>`:``}<span class="key">${t+1}</span>`,e.classList.toggle(`empty`,t>0&&n===null),e.setAttribute(`aria-pressed`,String(X.hand===t)),e.setAttribute(`aria-label`,i)});let e=new Set(_4().filter(e=>h4(e,!0)===``&&l4(e.gives)===0).map(e=>e.gives));for(let t of e)!i7.has(t)&&!a4.has(`made:${t}`)&&(r7=!0);i7=e,n7.querySelector(`.new`)?.remove(),r7&&g5(`span`,`new`,``,n7),n7.setAttribute(`aria-label`,r7?`かばんを開く（新しく作れるものがあります）`:`かばんを開く`)}var o7=g5(`div`,`acts`,``,_5),s7=g5(`button`,`do`,`<span class="icon"></span><span class="label"></span><span class="key">F</span>`,o7),c7=g5(`button`,`jump`,`${m5.jump}<span class="key">Space</span>`,o7),l7=g5(`button`,`more`,`<span class="icon"></span><span class="label"></span><span class="key">R</span>`,o7);function u7(e,t,n=()=>{}){e.addEventListener(`pointerdown`,n=>{n.preventDefault();try{e.setPointerCapture(n.pointerId)}catch{}e.classList.add(`on`),t()});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,()=>{e.classList.remove(`on`),n()});e.addEventListener(`click`,e=>{e.detail===0&&(t(),n())}),e.addEventListener(`contextmenu`,e=>e.preventDefault())}c7.setAttribute(`aria-label`,`ジャンプ`),u7(s7,()=>ax(!0),()=>ax(!1)),u7(c7,v2),u7(l7,d7);function d7(){ox()?d8===null&&p8!==null&&p8.do===`use`&&nx({do:`take`,t:p8.t}):i8(u4())&&(n8+=1,F(`tick`))}var f7=``,p7=g5(`div`,`pin`,`<div class="face"></div><i></i>`,_5),m7=new R,h7=``,g7=`bag`,_7=null,v7=!1;v5.setAttribute(`role`,`dialog`),v5.setAttribute(`aria-modal`,`true`),v5.setAttribute(`aria-label`,`かばん`);var y7=g5(`div`,`page`,`<div class="tabs" role="tablist"><button role="tab" data-tab="bag">もちもの</button><button role="tab" data-tab="make">つくる</button><button role="tab" data-tab="help">あそび方</button><button class="close" aria-label="とじる">${m5.close}</button></div><div class="top"></div><div class="scroll"></div>`,v5),b7=y7.querySelector(`.scroll`),x7=y7.querySelector(`.top`),S7=[...y7.querySelectorAll(`[data-tab]`)];for(let e of S7)e.addEventListener(`click`,()=>{g7=e.dataset.tab,v7=!1,F(`tick`),e9(),b7.scrollTop=0});function C7(e){_5.hidden||(g7=e,v7=!1,tv(),ax(!1),v5.hidden=!1,q.off=!0,_5.inert=!0,_5.style.opacity=`0`,F(`tick`),e9(),b7.scrollTop=0,S7.find(e=>e.dataset.tab===g7).focus())}function w7(){v5.hidden||(v5.hidden=!0,q.off=!1,_5.inert=!1,_5.style.opacity=``,F(`tick`),document.activeElement?.blur())}y7.querySelector(`.close`).addEventListener(`click`,w7),v5.addEventListener(`pointerdown`,e=>{e.target===v5&&w7()}),bb.craft=()=>C7(`make`);var T7=()=>function(e,t,n){for(let r of lb)if(r.id===e&&Math.hypot(b1(r.ix)-t.x,r.iy*.6-t.y,b1(r.iz)-t.z)<n)return!0;return!1}(`bench`,E7.set(J.x,J.y,J.z),2.4),E7=new R;function e9(){if(v5.hidden)return;let e=document.activeElement?.dataset.key,t=b7.scrollTop;for(let e of S7){let t=e.dataset.tab===g7;e.setAttribute(`aria-selected`,String(t)),e.tabIndex=t?0:-1}x7.innerHTML=b7.innerHTML=``,g7===`bag`?function(){let e=[...X.items.keys()].sort((e,t)=>v4(e)-v4(t));if(_7!==null&&X.items.has(_7)||(_7=e[0]??null),_7===null){g5(`p`,`hint`,`かばんは空っぽです。木のそばで右下のボタンを押すと、丸太が手に入ります。`,b7);return}let t=_7,n=u1[t],r=g5(`div`,`about`,`<div class="icon">${h5(t)}</div><div><b>${n.name}</b> × ${l4(t)}<p>${n.note}</p></div>`,x7);d1(t)&&t9(`go`,`hold`,u4()===t?`持っています`:`手に持つ`,r,()=>{f4(t),F(`pop`),w7()});let i=g5(`div`,`grid`,``,b7);for(let t of e){let e=t9(`tile`,`item-${t}`,`${h5(t)}<span class="many">${l4(t)}</span>`,i,()=>{_7=t,F(`tick`),e9()});e.setAttribute(`aria-label`,`${u1[t].name} ${l4(t)}こ`),e.setAttribute(`aria-pressed`,String(t===_7))}}():g7===`make`?function(){r7=!1,n7.querySelector(`.new`)?.remove();let e=T7(),t=_4(),n=t=>{let n=h4(t,e);return n===``?0:n.startsWith(`作業台`)?1:2};if(t.length===0){g5(`p`,`hint`,`素材を手に入れると、作れるものがここに出ます。まずは木をたたいて、丸太を集めましょう。`,b7);return}for(let r of[...t].sort((e,t)=>n(e)-n(t))){let t=h4(r,e),n=r.needs.map(([e,t])=>`<span class="need${l4(e)<t?` short`:``}"><span class="icon">${h5(e)}</span>${u1[e].name} ${l4(e)}/${t}</span>`).join(``),i=g5(`div`,`recipe`,`<div class="icon">${h5(r.gives)}</div><div><b>${u1[r.gives].name}</b>${r.many>1?` × ${r.many}`:``}<div class="needs">${n}</div>${t.startsWith(`作業台`)?`<div class="why">${t}</div>`:``}</div>`,b7),a=t9(`go`,`make-${r.gives}`,t===``?`つくる`:t.startsWith(`作業台`)?`作業台へ`:`たりない`,i,()=>{g4(r,T7())&&(F(`craft`),bb.got(r.gives,r.many),u1[r.gives].thing!==void 0&&u4()===null&&f4(r.gives))});a.disabled=t!==``,a.setAttribute(`aria-label`,`${u1[r.gives].name}を作る`)}let r=p1.length-t.length;r>0&&g5(`p`,`hint`,`まだ見つけていない作り方が${r}こあります。いろいろな素材を集めてみましょう。`,b7)}():function(){g5(`ul`,`tips`,`
<li><b>歩く</b><span><span class="touch">左側を押したまま動かす。地面を短く触ってもよい</span><span class="pc">WASDか矢印、Shiftで走る。地面をクリックしてもよい</span></span></li>
<li><b>見回す</b><span><span class="touch">右側をなぞる。2本指でつまむと近づく</span><span class="pc">ドラッグ。ホイールで近づく</span></span></li>
<li><b>集める、使う</b><span>そばで右下のボタンを押す<span class="pc">（F）</span>。木や花に直接触ってもよい</span></li>
<li><b>置く</b><span>下の帯から選び、右下のボタンを押す。置きたい所に触ってもよい</span></li>
<li><b>こわす</b><span>ブロックや家具を長く押す<span class="pc">（右クリックでもよい）</span>。こわした物は、かばんに戻る</span></li>
<li><b>ほる</b><span>スコップを手に持つと、地面をほれる</span></li>
<li><b>ねる</b><span>朝になり、木も岩も草花も元気になる</span></li>`,b7),g5(`p`,`hint`,n9.saved(),b7);let e=g5(`div`,`row`,``,b7);if(t9(`plain`,`home`,`広場の真ん中へもどる`,e,()=>{n9.home(),w7()}),!v7){t9(`plain`,`ask`,`はじめからやり直す`,e,()=>{v7=!0,e9()});return}g5(`p`,`hint`,`作った物も、持ち物も、すべて消えます。元には戻せません。`,b7);let t=g5(`div`,`row`,``,b7);t9(`plain`,`no`,`やめる`,t,()=>{v7=!1,e9()}).focus(),t9(`plain bad`,`yes`,`消してやり直す`,t,()=>n9.restart())}(),b7.scrollTop=t,e!==void 0&&v5.querySelector(`[data-key="${e}"]`)?.focus()}function t9(e,t,n,r,i){let a=g5(`button`,e,n,r);return a.dataset.key=t,a.addEventListener(`click`,i),a}var n9={saved:()=>``,home:()=>{},restart:()=>{}};function r9(e,t=``){t!==``&&(y5.textContent=t),y5.classList.toggle(`on`,e)}r4(()=>{a7(),e9()}),addEventListener(`keydown`,e=>{if(!(_5.hidden||e.ctrlKey||e.metaKey||e.altKey)){if(v5.hidden)e.repeat||(e.code===`KeyE`?(e.preventDefault(),C7(r7?`make`:`bag`)):e.code===`KeyF`?ax(!0):e.code===`KeyR`?d7():/^Digit[1-5]$/.test(e.code)&&(p4(Number(e.code[5])-1),F(`tick`)));else if((e.code===`Escape`||e.code===`KeyE`)&&(e.preventDefault(),w7()),e.code===`Tab`&&function(e){let t=[...y7.querySelectorAll(`button:not(:disabled)`)].filter(e=>e.tabIndex>=0),n=t[0],r=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}(e),e.code===`ArrowLeft`||e.code===`ArrowRight`){let t=S7.indexOf(document.activeElement);if(t>=0){let n=S7[(t+(e.code===`ArrowRight`?1:2))%3];n.click(),n.focus()}}}}),addEventListener(`keyup`,e=>{e.code===`KeyF`&&ax(!1)}),addEventListener(`blur`,()=>ax(!1));var i9=`meadow.save`,a9=`meadow.save.old`;function o9(e){let t=[],n=0;for(let r of e.split(`,`)){if(r===``)continue;let[e,i,a]=r.split(`.`).map(e=>parseInt(e,36)),o=a??1;if(!Number.isInteger(e)||!Number.isInteger(i)||!Number.isInteger(o)||n+e+o>239904)throw Error(`ブロックの記録がこわれています`);for(let r=0;r<o;r++)t.push([n+e+r,i]);n+=e+o-1}return t}var s9=!1,c9=()=>s9,l9=(e,t,n)=>typeof e==`number`&&Number.isInteger(e)&&e>=t&&e<=n,u9=e=>typeof e==`number`&&Number.isFinite(e);function d9(e){if(e===null)return null;try{let t=JSON.parse(e);if(!l9(t.version,1,1e6))return null;if(t.version>1)return`newer`;let{who:n}=t;return!u9(n.x)||!u9(n.y)||!u9(n.z)||!u9(n.yaw)||!Array.isArray(t.things)||!Array.isArray(t.items)||!Array.isArray(t.slots)||!Array.isArray(t.seen)||!Array.isArray(t.tally)?null:(o9(t.blocks),t)}catch{return null}}var f9=1,p9=0,m9=0,h9=!1,g9=!1;function _9(){h9=!0,_5.hidden=!1,a7(),S5()}function v9(){if(!h9||c9())return;p9=0;let e=w2()!==null;(function(e){if(s9)return!1;try{let t=localStorage.getItem(i9);return t!==null&&d9(t)!==null&&localStorage.setItem(a9,t),localStorage.setItem(i9,JSON.stringify(e)),!0}catch(e){return console.warn(`保存できませんでした`,e),!1}})(function(e,t){return{version:1,at:Date.now(),day:t,who:e,blocks:function(e){let t=0,n=``,r=0;for(;r<e.length;){let[i,a]=e[r],o=1;for(;r+o<e.length&&e[r+o][0]===i+o&&e[r+o][1]===a;)o+=1;n+=`${(i-t).toString(36)}.${a.toString(36)}${o>1?`.${o.toString(36)}`:``},`,t=i+o-1,r+=o}return n}(function(){let e=[];for(let t=0;t<h1.length;t++)h1[t]!==(t<g1.length?g1[t]:0)&&e.push([t,h1[t]]);return e}()),things:vb().map(e=>[e.id,e.ix,e.iy,e.iz,e.turn]),items:[...X.items],slots:[...X.slots],hand:X.hand,seen:[...X.seen],tally:[...a4],goal:r5.at}}({x:J.x,y:b2()+(e?.3:0),z:J.z,yaw:x2()},f9))?(m9=Date.now(),y9=!1):y9||(y9=!0,bb.say(`保存できませんでした。空き容量を確かめてください`))}var y9=!1,b9=0;bb.sleep=()=>{b9=3.4};var x9={y:0,up:!1,tries:0};n9.saved=()=>m9===0?`変わったことは、自動で保存されます。`:`自動で保存しています（最後の保存 ${new Date(m9).toLocaleTimeString(`ja-JP`,{hour:`2-digit`,minute:`2-digit`})}、${f9}日目）。この端末の、このブラウザに残ります。`,n9.home=()=>{e4(.6,9.5,.06)},n9.restart=()=>{h9=!1,localStorage.removeItem(i9),localStorage.removeItem(a9),location.reload()},Sc.shadowMap.enabled=!0,Sc.shadowMap.type=1,yc.background=new M().copy(ol);var S9=new e(0xffffff,1),C9=El.rich?34:26,w9=El.rich?3072:1536;S9.castShadow=!0,S9.shadow.mapSize.set(w9,w9),S9.shadow.bias=-6e-4,S9.shadow.normalBias=.04,S9.shadow.radius=1.5,Object.assign(S9.shadow.camera,{left:-C9,right:C9,top:C9,bottom:-C9,near:1,far:130}),yc.add(S9,S9.target);var T9=new R().crossVectors(new R(0,1,0),al).normalize(),E9=new R().crossVectors(al,T9),eS=C9*2/w9,tS=Math.min(devicePixelRatio,El.rich?1.5:1.75),nS=Math.min(devicePixelRatio,.85),rS={ratio:Math.min(tS,El.rich?tS:1.5),ms:16.7},iS=0,aS=0,oS=0,sS=0,cS=0,lS=0,uS=0,dS=null,fS=0;yc.traverse(rl);var pS=new Ce;pS.connect(document);function mS(e){iS===innerWidth&&aS===innerHeight&&oS===rS.ratio||(iS=innerWidth,aS=innerHeight,oS=rS.ratio,Sc.setPixelRatio(oS),Sc.setSize(iS,aS,!1)),function(e){(function(){let e=nv(`KeyD`,`ArrowRight`)-nv(`KeyA`,`ArrowLeft`),t=nv(`KeyS`,`ArrowDown`)-nv(`KeyW`,`ArrowUp`),n=Math.hypot(e,t);if(n>0){let r=(nv(`ShiftLeft`,`ShiftRight`)>0?1:.55)/n;e*=r,t*=r}else{let n=Math.hypot(w0.x,w0.y),r=n<.12?0:(n-.12)/.88/n;e=w0.x*r,t=w0.y*r}q.off&&(e=t=0),q.x=e,q.y=t;let r=[...x0.values()],i=T0().length===1?T0()[0]:r.length===1&&r[0].role===`move`&&r[0].from.y<innerHeight*.6?r[0]:void 0;i!==void 0&&!i.right&&i.still&&performance.now()-i.since>(i.role===`move`?480:y0)&&!q.off&&(i.role===`move`&&(w0={x:0,y:0},g0.classList.remove(`on`)),i.role=`hold`,q.hold={x:i.x,y:i.y}),q.looking=T0().length>0})(),q.jump&&(q.jump=!1,v2());let t=innerWidth/Math.max(1,innerHeight),n=2.6/Math.max(320,Math.min(innerWidth,innerHeight));Ty=q.looking?0:Ty+e,Sy.yawGoal-=q.turnX*n,Sy.pitchGoal=N.clamp(Sy.pitchGoal+q.turnY*n*.8,-.12,1.15),Sy.farGoal=N.clamp(Sy.farGoal+q.zoom,2,9),q.turnX=q.turnY=q.zoom=0;let r=Math.min(1,Math.hypot(q.x,q.y)),i=Math.cos(Sy.yaw),a=Math.sin(Sy.yaw);if(yy.set(i*q.x+a*q.y,0,-a*q.x+i*q.y).multiplyScalar(ay),a2!==null){if(r>.3||Y.wish>0)Y.wish=0,E2();else{{let n=a2,r=1-Math.exp(-12*e);J.x+=(n.x-J.x)*r,J.z+=(n.z-J.z)*r,Y.y+=(n.y-Y.y)*r,Y.ease=0,wy=Cy+=f2(n.yaw-Cy)*r,gy.set(J.x,Y.y,J.z),_y.root.rotation.order=`YXZ`,_y.root.rotation.y=Cy,_y.root.rotation.x+=((n.pose===`lie`?-Math.PI/2:0)-_y.root.rotation.x)*r,_y.root.position.copy(gy),_y.flying=null,_y.update(0,0,e),Y.steady=Y.y,t4(e,t,0)}return}}r>.02&&(i2=r2=null),r2!==null&&function(e){let t=r2,n=t.x-J.x,r=t.z-J.z,i=Math.hypot(n,r);i<=t.near?(r2=null,i2=Math.atan2(n,r),t.then(!0)):(i<t.best-.05?(t.best=i,t.stuck=0):t.stuck+=e,t.stuck>.9?(r2=null,t.then(!1)):yy.set(n/i,0,r/i).multiplyScalar(i>2.5?ay*.9:ay*.55))}(e);let o=yy.length();vy.x=N.damp(vy.x,yy.x,Y.aloft?5:o>0?9:13,e),vy.z=N.damp(vy.z,yy.z,Y.aloft?5:o>0?9:13,e);let s=J.x,c=J.z;J.addScaledVector(vy,e);for(let e=0;e<4;e++){for(let e of ag)s2(e);let e=Math.hypot(J.x,J.z);e>oy&&(J.x*=oy/e,J.z*=oy/e)}c2(J.x,J.z)>Math.max(.005,c2(s,c))&&(J.x=s,J.z=c);let l=J.x,u=J.z;J.x=s,J.z=c,m0(s,Y.y,c,cy,ly)&&!g2()?(J.x=l,J.z=u):(m2(`x`,l,Math.abs(yy.x)>o*.5),m2(`z`,u,Math.abs(yy.z)>o*.5),c2(J.x,J.z)>Math.max(.005,c2(s,c))&&(J.x=s,J.z=c)),Y.wish-=e,!Y.aloft&&(Y.wish>0||Y.hop)&&(Y.wish>0&&F(`jump`),Y.aloft=!0,Y.fall=uy,Y.wish=0),Y.hop=!1,function(e){if(Y.aloft||Y.y-p2(J.x,Y.y,J.z,0)<.33)return;let t=0,n=0;for(let e=0;e<8;e++){let r=e*Math.PI/4,i=Math.sin(r),a=Math.cos(r);Y.y-p2(J.x+i*fy*1.4,Y.y,J.z+a*fy*1.4,0)<.33&&(t-=i,n-=a)}let r=Math.hypot(t,n);if(r<.01)return;let i=J.x+t/r*1.5*e,a=J.z+n/r*1.5*e;m0(i,Y.y,a,cy,ly)||(J.x=i,J.z=a)}(e),function(e){let t=p2(J.x,Y.y,J.z),n=Y.y-t;if(!Y.aloft){if(n<.33){Math.abs(n)>.05&&(Y.ease+=n),Y.y=t;return}Y.aloft=!0,Y.fall=0}Y.fall=Math.max(-11,Y.fall-dy*e);let r=Y.y+Y.fall*e;Y.fall>0&&m0(J.x,r,J.z,cy,ly)&&(Y.fall=0,r=Y.y),r<=t?(_y.thump(N.clamp(-Y.fall/8,0,1)),r=t,Y.aloft=!1,Y.fall=0):Y.fall<=0&&m0(J.x,r,J.z,cy,ly)&&h2(r),Y.y=r}(e),Y.ease=N.damp(Y.ease,0,13,e);let d=Math.hypot(J.x-s,J.z-c)/Math.max(e,1e-4);o>.02?Cy+=f2(Math.atan2(yy.x,yy.z)-Cy)*(1-Math.exp(-12*e)):i2!==null&&(Cy+=f2(i2-Cy)*(1-Math.exp(-14*e)));let f=Y.y+Y.ease;J.y=Math.max(0,f-_l(J.x,J.z)),gy.set(J.x,f,J.z),_y.root.position.copy(gy),_y.root.rotation.y=Cy,_y.flying=Y.aloft?Y.fall:null;let p=f2(Cy-wy)/Math.max(e,1e-4);wy=Cy,_y.update(d,p,e),Y.steady=Y.aloft?Math.min(Y.steady,f):f,t4(e,t,r)}(e),function(e){(function(e){for(let[t,n]of ab)n.wait-=e,n.wait<=0&&ab.delete(t);if(cb.time>2)return;cb.time+=e;let t=.013*Math.exp(-cb.time*4.5)*Math.sin(cb.time*23);tu.uShake.value.z=cb.x*t,tu.uShake.value.w=cb.z*t})(e),function(e){o0+=e;for(let[e,t]of a0){if(o0-t<s0)break;a0.delete(e),l0(e%84,Math.floor(e/84))}}(e),gf(e),function(e){bx+=e,u4()!==r8&&(r8=u4(),n8=0),d8===null?h8>0&&(h8-=e,_y.deedAt=1-Math.max(0,h8)/1.15,h8<=0&&(_y.deed=null)):(d8.time+=e/d8.long,_y.deedAt=Math.min(1,d8.time),function(e){tb===`spade`&&(eb.rotation.x=Math.PI/2+e*(Math.PI/2-.12))}(_y.deed===`dig`?N.smoothstep(Math.min(d8.time*6,(1-d8.time)*5),0,1):0),!d8.struck&&d8.time>=.48&&(d8.struck=!0,function(e){if(l8(e)===``){if(E8(e,w8),e.do===`tree`){let{o:t}=e;F(`chop`),v6(w8,Sb,7,_l(w8.x,w8.z)),T8.set(t.x-J.x,0,t.z-J.z).normalize(),function(e,t,n){tu.uShake.value.set(e.x,e.z,0,0),Object.assign(cb,{time:0,x:t,z:n})}(t,T8.x,T8.z),v6(T8.set(t.x,t.crown===void 0?3:t.crown[1]-t.crown[0]*.7,t.z),wb,5,_l(t.x,t.z),1.5,.14),ix(`${t.x},${t.z}`,[4,2,1][m4(`axe`).power])&&(sb(t),rx(`log`,1,w8))}else if(e.do===`rock`){let{o:t}=e;F(`pick`),v6(w8,Cb,8,_l(w8.x,w8.z)),ix(`${t.x},${t.z}`,m4(`pick`).power>1?1:2)&&(sb(t),rx(`stone`,1,w8),Math.random()<.18&&rx(`coal`,1,w8))}else if(e.do===`flower`){let{kind:t}=hf(e.i),n=function(e,t){let{x:n,z:r,kind:i}=_d[e],a=0;for(let o=-1;o<sf.count&&a<3;o++){let s=o<0?e:o,c=_d[s];c.kind!==i||df.has(s)||Math.hypot(c.x-n,c.z-r)>.36||!t(c.x,c.z,c.seed)||(df.set(s,ff),pf(s,1e4),a+=1)}return a}(e.i,t8);F(`pluck`),n>0&&rx(f1[t],n,w8)}else if(e.do===`grass`){F(`pluck`),v6(w8,wb,14,0,.5);let t=function(e,t){let n=0;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++)p0(e+r,t+i)&&(a0.set((t+i)*84+e+r,o0),n+=1);for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)l0(e+n,t+r);return n}(e.ix,e.iz);t>0&&rx(`hay`,t>4?2:1,w8)}else if(e.do===`take`)F(`pluck`),function(e){lb.delete(e);for(let[t,n,r]of pb(e.id,e.ix,e.iy,e.iz,e.turn))ub.delete(x1(t,n,r)),f0(t,n,r,0)}(e.t),rx(e.t.id,1,w8);else if(e.do===`break`){let{ix:t,iy:n,iz:r}=e,i=S1(t,n,r),a=l1(i),o=a.tool===`spade`?u4()===`spade`?2:0:m4(a.tool).power;F(e8[a.tool]),v6(w8,Eb(i),8,n*V,.22),ix(`${t},${n},${r}`,o===2?1:o===1?Math.ceil(a.need/2):a.need)&&(d0(t,n,r,W.air),v6(w8,Eb(i),8,n*V,.26),rx(a.item,1,w8),b8=.36)}else if(e.do===`put`){if(!function(e,t){let n=l4(e)-t;if(n<0)return!1;if(n===0){X.items.delete(e);let t=X.slots.indexOf(e);t>=0&&(X.slots[t]=null)}else X.items.set(e,n);return i4(),!0}(e.id,1))return;let t=u1[e.id].thing;t===void 0?(d0(e.ix,e.iy,e.iz,e.kind),c4(`put:block`),_2(e.ix,e.iy,e.iz)&&g2()):(_b(t,e.ix,e.iy,e.iz,e.turn),c4(`put:${e.id}`)),F(`put`),v6(w8.setY(e.iy*V+.05),[`#EADFC4`,`#D8CBA8`],5,e.iy*V,.3),bb.changed()}}}(d8.aim),(m8=d8.aim.do===`put`?0:.5)==0&&nb(u4())),d8.time>=1&&(d8=null,_y.deed=null)),p8=function(){if(w2()!==null)return{do:`rise`};let e=u4();if(e===null||e===`spade`)return c8();let t=function(e){let t=Math.sin(x2()),n=Math.cos(x2()),r=y1(b2()+.05),i=u1[e].thing===void 0?[r-1,r,r+1,r+2]:[r,r-1,r+1],a=null;if(r<0&&u1[e].block!==void 0&&S1(K(J.x+t*.74),r,K(J.z+n*.74))!==W.air){let t=s8(e,K(J.x),r,K(J.z));if(t.why===``)return t}for(let o of[.74,.98]){let s=K(J.x+t*o),c=K(J.z+n*o);for(let t of i){if(_2(s,t,c))continue;let n=s8(e,s,t,c);if(n.why===``)return n;a===null&&t===r&&(a=n)}}return a??s8(e,K(J.x+t*.74),r,K(J.z+n*.74))}(e);if(t.why===``)return t;let n=c8();return n!==null&&n.do!==`break`&&n.do!==`take`&&n.do!==`grass`?n:t}(),fx!==null&&(q.x!==0||q.y!==0||l8(fx)!==``)&&(fx=null),d8===null&&fx!==null&&nx(fx),_8+=e,y8-=e,b8-=e,d8===null&&p8!==null&&(y8>0||g8&&_8>.45&&b8<=0)&&C8(p8,v8)&&(v8=p8.do,y8=0,nx(p8));for(let e of q.taps.splice(0))gx(e);if(q.hold===null&&(px=null),q.hold!==null&&d8===null&&w2()===null&&b8<=0){let e=dx(q.hold,!0);e.aim!==null&&px!==null&&(px===`take`||e.aim.do!==px)&&(e.aim=null),e.aim!==null&&!(e.aim.do===`break`&&T1(e.aim.ix,e.aim.iy,e.aim.iz)&&l8(e.aim)!==``)&&(fx=r2=null,px=e.aim.do,hx(e.aim,!1),l8(e.aim)!==``&&(q.hold=null))}if(xx.offer=function(e){if(e===null)return null;let t=l8(e),n=t.includes(`お休み中`);switch(e.do){case`tree`:return{label:n?`お休み中`:`木をたたく`,icon:m4(`axe`).id??`hand`,why:t};case`rock`:return{label:n?`お休み中`:`岩をたたく`,icon:m4(`pick`).id??`pick`,why:t};case`flower`:return{label:`つむ`,icon:f1[hf(e.i).kind],why:t};case`grass`:return{label:`草をかる`,icon:`hay`,why:t};case`break`:{let n=T1(e.ix,e.iy,e.iz),{tool:r,item:i}=l1(S1(e.ix,e.iy,e.iz));return{label:n?`ほる`:`こわす`,icon:n?r===`spade`?`spade`:m4(`pick`).id??`pick`:i,why:t}}case`use`:{let[n,r]=u8[s6[e.t.id].use];return{label:n,icon:r,why:t}}case`take`:return{label:`しまう`,icon:e.t.id,why:t};case`put`:return{label:`おく`,icon:e.id,why:t};case`rise`:return{label:`立つ`,icon:`hand`,why:t}}}(p8),function(e){let t=e!==null&&e.do===`put`?e:null,n=e!==null&&e.do===`break`?e:null,r=e!==null&&[`tree`,`rock`,`flower`,`use`,`take`].includes(e.do);if(_x.visible=t!==null,vx.visible=n!==null||t!==null&&u1[t.id].block!==void 0,yx.visible=r&&d8===null,t!==null){let e=u1[t.id].block!==void 0;_x.geometry=function(e){if(!e.endsWith(`Flower`))return d6(e);let t=`${e}bed`,n=u6.get(t);return n===void 0&&(n=s6[e].draw(0).build(),u6.set(t,n)),n}(t.id),_x.position.set(b1(t.ix),(t.iy+(e?.5:0))*V,b1(t.iz)),_x.rotation.set(t.kind===W.logZ&&t.id===`log`?Math.PI/2:0,e&&!t.id.endsWith(`Roof`)?0:t.turn*Math.PI/2,t.kind===W.logX&&t.id===`log`?Math.PI/2:0),_x.scale.setScalar(.97+.02*Math.sin(bx*5)),d3.uBad.value=t.why===``?0:1}if(vx.visible){let e=n??t;vx.position.set(b1(e.ix),(e.iy+.5)*V,b1(e.iz))}if(yx.visible){E8(e,w8);let t=e.do===`flower`?.42:.55;yx.position.set(w8.x,w8.y+t+.04*Math.sin(bx*6),w8.z),yx.rotation.y=bx*2}}(p8),m8-=e,d8===null&&m8<=0){let e=u4();nb(w2()===null?e:null)}}(e),function(e){(function(e){let t=!1;p6.forEach((n,r)=>{if(n.life<=0){y6.makeScale(0,0,0),m6.setMatrixAt(r,y6);return}t=!0,n.life-=e,n.v.y-=9.5*n.light*e,n.light<1&&(n.v.y=Math.max(n.v.y,-.9),n.p.x+=Math.sin(n.life*5+r)*.35*e),n.p.addScaledVector(n.v,e),n.p.y<n.floor+.015&&(n.p.y=n.floor+.015,n.v.multiplyScalar(.35),n.v.y=Math.abs(n.v.y),n.turn.multiplyScalar(.4));let i=n.turn.length();b6.setFromAxisAngle(S6.copy(n.turn).divideScalar(i||1),i*(3-n.life)),y6.compose(n.p,b6,x6.setScalar(n.size*Math.min(1,Math.max(0,n.life)*5))),m6.setMatrixAt(r,y6)}),m6.count=t?f6:0,m6.instanceMatrix.needsUpdate=t})(e),function(e){for(let t=w6.length-1;t>=0;t--){let n=w6[t],r=n.mesh;if(n.time+=e,n.time<0)continue;r.visible=!0;let i=Math.min(1,n.time/.34),a=Math.max(0,(n.time-.3)/.26),o=a*a;r.position.copy(n.from).addScaledVector(n.side,i),r.position.y+=Math.sin(i*Math.PI)*.18,r.position.lerp(E6.set(gy.x,gy.y+.5,gy.z),Math.min(1,o)),r.rotation.y=n.time*5,r.scale.setScalar(n.size*Math.min(1,n.time*8)*(1-.65*Math.min(1,o))),a>=1&&(yc.remove(r),w6.splice(t,1),n.then())}}(e)}(e),function(e){let t=!1;for(let n of lb){if(n.id!==`door`)continue;let r=Math.hypot(b1(n.ix)-e.x,n.iy*V-e.y,b1(n.iz)-e.z),i=n.open?r<1.15:r<.95;if(i!==n.open){n.open=i,t=!0;for(let[e,t,r]of pb(n.id,n.ix,n.iy,n.iz,n.turn))f0(e,t,r,gb(n))}}return t}(gy)&&F(`door`),function(e){if(b9<=0)return;let t=b9;b9-=e,w2()===`lie`?(t>2.5&&b9<=2.5&&r9(!0,`おやすみなさい`),t>1.2&&b9<=1.2&&(f9+=1,ab.clear(),function(){let e=[...a0.keys()];a0.clear();for(let t of e)l0(t%84,Math.floor(t/84))}(),gf(1e9),r9(!0,`${f9}日目の朝です`),F(`morning`)),b9<=0&&(r9(!1),E2(),c4(`did:sleep`),v9())):(b9=0,r9(!1))}(e),function(){let e=y2(),t=b2();if(!e&&x9.up){x9.tries=t<-.7&&Math.abs(t-x9.y)<.1?x9.tries+1:0;let e=[...X.items].some(([e,t])=>t>0&&u1[e].block!==void 0);x9.tries===4&&e?bb.say(`ブロックを手に持って「おく」を押すと、上がれます`):x9.tries===(e?8:4)&&bb.say(`かばんの「あそび方」から、広場へもどれます`)}e||(x9.y=t),x9.up=e}(),t5(),function(e){if(!_5.hidden){x5>0&&(x5-=e)<=0&&S5(),E5>0&&(E5-=e)<=0&&w5.classList.remove(`on`);for(let[t,n]of T5)n.left-=e,n.left<=0&&(n.row.remove(),T5.delete(t));(function(){let{offer:e}=xx,t=ox()?`しまう`:i8(u4())?`まわす`:``,n=`${e?.label}|${e?.icon}|${e?.why===``}|${t}`;n!==f7&&(f7=n,s7.classList.toggle(`off`,e===null||e.why!==``),s7.querySelector(`.icon`).innerHTML=h5(e?.icon??`hand`),s7.querySelector(`.label`).textContent=e?.label??`さがす`,s7.setAttribute(`aria-label`,e?.label??`近くに使えるものはありません`),l7.hidden=t===``,l7.querySelector(`.icon`).innerHTML=t===`しまう`?m5.down:m5.turn,l7.querySelector(`.label`).textContent=t)})(),function(){let e=n5[r5.at],t=e?.what??``,n=0,r=0,i=0,a=1e9;if(v5.hidden&&i5(e??n5[0])===0&&[`got:log`,`got:stone`,`got:flower`].includes(t)){if(t===`got:flower`){let e=mf(J.x,J.z,40,(e,t,n)=>i0(e,t)+(n*9.1%1-.5)*.05<.4&&!(E1(K(e),K(t))&&c0(K(e),K(t))));if(e>=0){let t=hf(e);n=t.x,i=t.z,r=.7,a=Math.hypot(t.x-J.x,t.z-J.z)}}else for(let e of ag){let o=Math.hypot(e.x-J.x,e.z-J.z)-e.r;e.kind===(t===`got:log`?`tree`:`rock`)&&ob(e)>0&&o<a&&(a=o,n=e.x,i=e.z,r=Math.min(e.top,2.2)+.3)}}if(p7.hidden=a>1e8||a<1.1,p7.hidden)return;h7!==e.icon&&(h7=e.icon,p7.querySelector(`.face`).innerHTML=h5(e.icon)),m7.set(n,r,i).project(hy);let o=m7.z>1,s=o?-1:1,c=Math.min(.8,Math.max(-.8,o?Math.sign(m7.x*s||1)*.8:m7.x)),l=Math.min(.62,1-276/innerHeight,Math.max(-.35,m7.y*s));p7.style.transform=`translate(${(c+1)/2*innerWidth}px, ${(1-l)/2*innerHeight}px)`}()}}(e),p9>0&&(p9-=e)<=0&&v9()}(e),function(e){let t=Math.round(e.dot(T9)/eS)*eS,n=Math.round(e.dot(E9)/eS)*eS,r=e.dot(al);S9.target.position.set(0,0,0).addScaledVector(T9,t).addScaledVector(E9,n).addScaledVector(al,r),S9.position.copy(S9.target.position).addScaledVector(al,65)}(gy),function(e,t,n){pl+=1,e.getWorldDirection(s1),function(e,t,n,r){eu.uTime.value+=r,eu.uWalker.value.copy(n),uu.set(t.x,0,t.z).normalize(),eu.uMid.value.set(e.x+uu.x*13,0,e.z+uu.z*13);let i=El.rich;cu.count=Math.round((i?ou:ou*.5)*El.density),lu.count=Math.round((i?su:su*.5)*El.density)}(e.position,s1,t,n),y_.thin(),b_.thin(),od.thin(),function(){let e=ml();for(let t of Tg)t.visible=e}(),function(e){let t=El.rich,n=e.x-lf.x,r=e.z-lf.z;if(t===uf&&n*n+r*r<cf*cf)return;uf=t,lf.copy(e);let i=t?vd:vd>>1,a=0;for(let t=0;t<i&&a<nf;t++){let n=t*4,r=yd[n]-e.x,i=yd[n+1]-e.z,o=yd[n+3]===ud?17:8;r*r+i*i>o*o||(rf.setXYZW(a,yd[n],yd[n+1],yd[n+2],yd[n+3]),af.setXYZW(a,bd[n],bd[n+1],bd[n+2],bd[n+3]),a+=1)}rf.needsUpdate=!0,af.needsUpdate=!0,of.count=Math.max(1,a),sf.count=i}(e.position),function(){let e=El.rich;sp.count=e?Tf:hp,mp.count=e?dp.length:gp}(),eh.count=El.rich?Tm:Tm>>1,function(e,t){l_.visible=ml(),s_.uRich.value=+!!El.rich;let n=t/2/Math.tan(e*Math.PI/360)*Math.PI/180;s_.uFine.value=Math.max(0,Math.log2(22.5/n)-.25)}(e.fov,window.innerHeight*Sc.getPixelRatio()),function(){let e=ul.uWave.value>2.7;pm.visible=e,vm.visible=e,bm.visible=e,vm.count=El.rich?om.length:om.length>>1}(),function(){nh.value=N.smoothstep(ul.uWave.value,vp+.2,vp+1.7),oh||function(){oh=!0;let e=function(){let e=yc.getObjectByName(`Far country`),t=[];if(e==null)return t;let n=new bt,r=new R,i=new R(Math.sin(rh),0,-Math.cos(rh)),a=999;for(let o=84;o>4;o-=2){n.set(r.set(0,o,0),i);let s=n.intersectObject(e,!1);s.length!==0&&(a=Math.min(a,s[0].distance-.9-Math.min(2.5,t.length*.1)),t.push([a,o]))}return t}();if(e.length<6)return;let t=[],n=[],r=[],i=Math.sin(rh),a=Math.cos(rh),o=e[0][1];e.forEach((e,s)=>{let c=e[0],l=e[1],u=ih*(.55+.75*Math.min(1,(o-l)/50));for(let e of[-1,1])t.push(i*c+a*u*e,l,-a*c+i*u*e),n.push(e,o-l);if(s>0){let e=s*2;r.push(e-2,e,e-1,e-1,e,e+1)}});let s=new I;s.setAttribute(`position`,new ct(new Float32Array(t),3)),s.setAttribute(`aLook`,new ct(new Float32Array(n),2)),s.setIndex(r);let c=new A(s,new el({uniforms:{uTime:th,uShown:nh,uMist:H.uMist},transparent:!0,depthWrite:!1,side:2,vertexShader:`
attribute vec2 aLook;
varying vec2 vLook;
varying float vHigh;
void main() { vLook = aLook; vHigh = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
${dl}
uniform float uTime;
uniform float uShown;
uniform vec3 uMist;
varying vec2 vLook;
varying float vHigh;
void main() {
    // It falls faster the longer it falls; strands that part and join, and puffs of spray that sink with them.
    float run = sqrt(vLook.y + 1.0) * 3.4 - uTime * 2.1;
    float strand = noise2(vec2(vLook.x * 3.2 + 4.0, run * 0.55)) * 0.6 + noise2(vec2(vLook.x * 7.0, run * 1.1 + 9.0)) * 0.4;
    float rim = 1.0 - smoothstep(0.45, 1.0, abs(vLook.x + (noise2(vec2(run * 0.8, 2.0)) - 0.5) * 0.35));
    float body = rim * smoothstep(0.18, 0.55, strand + 0.25 * rim) * smoothstep(0.0, 1.5, vLook.y);
    vec3 c = mix(vec3(0.40, 0.66, 0.84), vec3(0.93, 0.98, 1.0), smoothstep(0.30, 0.75, strand));
    // Toward the foot it goes up in the mist that lies there.
    float foot = exp(-max(0.0, vHigh - 9.0) / 11.0); c = mix(c, uMist, foot);
    gl_FragColor = vec4(c, body * 0.88 * (1.0 - 0.75 * foot) * uShown);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}`}));c.name=`Waterfall`,c.frustumCulled=!1,c.renderOrder=2,yc.add(c),ah.push(c)}();let e=th.value*ph.pace+1.2,t=nh.value>0||ml();ch.value.set(ph.x+Math.cos(e)*ph.r,ph.high+3*Math.sin(e*1.7),ph.z+Math.sin(e)*ph.r*.6),lh.value.set(-Math.sin(e),0,Math.cos(e)*.6);for(let e of ah)e.visible=t;fh.visible=t}()}(hy,J,e),function(e,t,n){uc.uCloudGo.value.set(lc.x-2*e/ac,lc.y-.8*e/ac),uc.uScreen.value.set(1/t,1/n)}(tu.uTime.value,Sc.domElement.width,Sc.domElement.height),Sc.render(yc,hy)}function hS(){return function(){for(let e=0;e<84;e++)for(let t=0;t<84;t++){let n=i0(b1(t),b1(e))>.5;for(let r=-8;r<0;r++){let i=n?W.sand:W.soil;g1[(r+8)*m1+e*84+t]=r===-8?W.hard:r===-1?n?W.sand:W.turf:r===-2||r===-3&&t0(t,5,e)<.6?i:n0(t,r,e)}}h1.set(g1);let{data:e,note:t}=function(){let e=null,t=null;try{e=localStorage.getItem(i9),t=localStorage.getItem(a9)}catch{return{data:null,note:`このブラウザでは保存できません`}}let n=d9(e);if(n===`newer`)return s9=!0,{data:null,note:`新しい版の記録があります。ページを開き直してください`};if(n!==null)return{data:n,note:``};let r=d9(t);return r!==null&&r!==`newer`?{data:r,note:`1つ前の記録から始めます`}:{data:null,note:e===null?``:`記録を読めませんでした`}}();e!==null&&(function(e){{let t=o9(e.blocks);for(let[e,n]of t)e<0||e>=h1.length||n!==0&&c1[n]===void 0||(h1[e]=n,u0(e%84,Math.floor(e/m1)-8,Math.floor(e%m1/84)))}for(let[t,n,r,i,a]of e.things)t in s6&&l9(a,0,3)&&[n,r,i].every(e=>Number.isInteger(e))&&hb(t,n,r,i,a)===``&&_b(t,n,r,i,a);X.items=new Map(e.items.filter(([e,t])=>e in u1&&l9(t,1,1e6))),X.slots=[0,1,2,3].map(t=>{let n=e.slots[t];return typeof n==`string`&&X.items.has(n)&&d1(n)?n:null}),X.hand=l9(e.hand,0,4)?e.hand:0,X.seen=new Set(e.seen.filter(e=>e in u1)),a4.clear();for(let[t,n]of e.tally)typeof t==`string`&&l9(n,0,1e9)&&a4.set(t,n);r5.at=l9(e.goal,0,n5.length)?e.goal:0,i4()}(e),f9=Math.max(1,e.day|0),m9=e.at,g9=!0,e4(e.who.x,e.who.z,e.who.yaw+Math.PI,void 0,void 0,Math.max(-5,e.who.y)),function(e){Cy=wy=e,_y.root.rotation.y=e,_y.settle()}(e.who.yaw)),t!==``&&setTimeout(()=>bb.say(t),1200);let n=()=>{p9<=0&&(p9=1.5)};r4(n),s4(n),bb.changed=n,o5(),addEventListener(`pagehide`,v9),document.addEventListener(`visibilitychange`,()=>{document.hidden&&v9()})}(),Sc.setAnimationLoop(()=>{pS.update();let e=Math.max(0,pS.getDelta());(function(e){if((uS+=e)<2||e>.2||(sS+=e,cS+=1,sS<1.5))return;let t=rS.ms=sS/cS*1e3;if(cS=sS=0,dS!==null&&t>dS.ms*.93)rS.ratio=dS.ratio,El.density=dS.density,dS=null,fS=20;else if(dS=null,fS>0)--fS;else if(t>21){lS=0;let e={ratio:rS.ratio,density:El.density,ms:t};if(rS.ratio>nS+.01)rS.ratio=Math.max(nS,rS.ratio*(t>32?.78:.88));else if(El.density>.4)El.density=Math.max(.35,El.density-.2);else return;dS=e}else t<17.5&&++lS>6&&rS.ratio<tS&&(lS=0,rS.ratio=Math.min(tS,rS.ratio*1.08))})(e),mS(Math.min(.05,e))}),g9}export{_9 as beginLife,mS as frame,hS as run};