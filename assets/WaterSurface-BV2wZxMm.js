import{aF as Z,a6 as dt,c as H,u as pt,t as mt,b as A,a2 as ft,a0 as ht,aS as gt,aK as vt,P as $,e as q,h as _,M as xt,ak as wt,aT as J,aR as Mt,Y as F,aa as O,aN as Y,am as yt,Z as j,W as tt,H as et,an as St,k as bt,I as L,C as At,Q as V,s as z}from"./three-vendor-BZZvaRIc.js";class It extends Z{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const a=new dt;a.deleteAttribute("uv");const t=new H({side:pt}),s=new H,r=new mt(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const l=new A(a,t);l.position.set(-.757,13.219,.717),l.scale.set(31.713,28.305,28.591),this.add(l);const n=new ft(a,s,6),o=new ht;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),n.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),n.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),n.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),n.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),n.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),n.setMatrixAt(5,o.matrix),this.add(n);const d=new A(a,k(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const c=new A(a,k(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const m=new A(a,k(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const u=new A(a,k(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const g=new A(a,k(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const x=new A(a,k(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){const a=new Set;this.traverse(t=>{t.isMesh&&(a.add(t.geometry),a.add(t.material))});for(const t of a)t.dispose()}}function k(e){return new gt({color:0,emissive:16777215,emissiveIntensity:e})}const X={arenaAlbedo:"/wenjian-play/textures/arena_platform_albedo.webp",arenaNormal:"/wenjian-play/textures/arena_platform_normal.webp",arenaEmissive:"/wenjian-play/textures/arena_platform_emissive.webp",xuanPaper:"/wenjian-play/textures/xuan_paper_256.webp"},at=new Map;function Dt(e){return new Promise((a,t)=>{const s=new Image;s.decoding="async",s.onload=()=>a(s),s.onerror=()=>t(new Error(`baked texture missing: ${e}`)),s.src=e})}async function Nt(e=Object.keys(X)){await Promise.all(e.map(async a=>{try{const t=await Dt(X[a]),s=new vt(t);s.name=`baked:${a}`,s.needsUpdate=!0,at.set(a,s)}catch{}}))}function Ut(e){const a=at.get(e);if(!a)return;const t=a.image;return t&&t.naturalWidth>0?a:void 0}const ot=`
  varying vec2 vLocal;
  void main() {
    vLocal = position.xz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,nt=`
  uniform float uOpacity;
  uniform vec3 uInk;
  varying vec2 vLocal;
  void main() {
    float r = length(vLocal);
    // 1.0 inside r < 0.30 (the feet), then a long penumbra that reaches 0 at the disc rim.
    float a = 1.0 - smoothstep(0.30, 1.0, r);
    a = pow(a, 1.35);
    gl_FragColor = vec4(uInk, a * uOpacity);
  }
`,st=new $(2,2);st.rotateX(-Math.PI/2);function Lt(e,a=.6){const t=new q({uniforms:{uOpacity:{value:a},uInk:{value:new _(.012,.022,.028)}},vertexShader:ot,fragmentShader:nt,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),s=new A(st,t);return s.name="StaticContactShadow",s.scale.set(e,1,e),s.renderOrder=1,s.frustumCulled=!1,s}class Et{constructor(a){this.scene=a,this.geometry=new $(2,2),this.geometry.rotateX(-Math.PI/2),this.material=new q({uniforms:{uOpacity:{value:.8},uInk:{value:new _(.012,.022,.028)}},vertexShader:ot,fragmentShader:nt,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1})}discs=[];geometry;material;acquire(a){for(;this.discs.length<=a;){const t=new A(this.geometry,this.material.clone());t.name=`ContactShadow_${this.discs.length}`,t.renderOrder=1,t.frustumCulled=!1,this.scene.add(t),this.discs.push(t)}return this.discs[a]}sync(a){for(let t=0;t<a.length;t++){const s=a[t],r=this.acquire(t),l=1+Math.min(1.6,Math.max(0,s.lift)*.38),n=xt.clamp(1-Math.max(0,s.lift)/3.4,.22,1);r.visible=!0,r.position.set(s.x,s.groundY+.022,s.z),r.rotation.y=s.yaw,r.scale.set(s.radius*l,1,s.radius*l*s.aspect),r.material.uniforms.uOpacity.value=s.strength*n}for(let t=a.length;t<this.discs.length;t++)this.discs[t].visible=!1}dispose(){for(const a of this.discs)this.scene.remove(a),a.material.dispose();this.discs.length=0,this.geometry.dispose(),this.material.dispose()}}const Tt=256;let E=null;function Rt(e){const a=new Float32Array(e*e),t=[{period:8,amp:1},{period:16,amp:.55},{period:32,amp:.3},{period:64,amp:.16}];let s=1337;const r=()=>(s=s*1664525+1013904223>>>0,s/4294967296);let l=0;for(const{period:n,amp:o}of t){const d=new Float32Array(n*n);for(let c=0;c<d.length;c++)d[c]=r();for(let c=0;c<e;c++){const m=c/e*n,u=Math.floor(m),g=m-u,x=g*g*(3-2*g),W=u%n,M=(u+1)%n;for(let f=0;f<e;f++){const i=f/e*n,D=Math.floor(i),y=i-D,S=y*y*(3-2*y),b=D%n,w=(D+1)%n,v=d[W*n+b],T=d[W*n+w],P=d[M*n+b],C=d[M*n+w];a[c*e+f]+=o*(v+(T-v)*S+(P-v+(v-T-P+C)*S)*x)}}l+=o}for(let n=0;n<a.length;n++)a[n]/=l;return a}function Q(e,a){const t=new wt(e,a,a,J,Mt);return t.wrapS=F,t.wrapT=F,t.magFilter=O,t.minFilter=Y,t.generateMipmaps=!0,t.colorSpace=yt,t.needsUpdate=!0,t}function Pt(){if(E)return E;const e=Tt,a=Rt(e),t=new Uint8Array(e*e*4);for(let n=0;n<e*e;n++){const o=Math.max(0,Math.min(255,Math.round(a[n]*255)));t[n*4]=o,t[n*4+1]=o,t[n*4+2]=o,t[n*4+3]=255}const s=new Uint8Array(e*e*4),r=(n,o)=>a[(o+e)%e*e+(n+e)%e],l=2.4;for(let n=0;n<e;n++)for(let o=0;o<e;o++){const d=(r(o+1,n)-r(o-1,n))*l,c=(r(o,n+1)-r(o,n-1))*l,m=1/Math.sqrt(d*d+c*c+1),u=(n*e+o)*4;s[u]=Math.round((-d*m*.5+.5)*255),s[u+1]=Math.round((-c*m*.5+.5)*255),s[u+2]=Math.round((m*.5+.5)*255),s[u+3]=255}return E={albedo:Q(t,e),normal:Q(s,e)},E}function Ft(e,a={}){const{albedo:t,normal:s}=Pt(),r=a.scale??16,l=a.albedoStrength??.16,n=a.normalStrength??.55;e.onBeforeCompile=o=>{o.uniforms.uDetailAlbedo={value:t},o.uniforms.uDetailNormal={value:s},o.uniforms.uDetailScale={value:r},o.uniforms.uDetailAlbedoStrength={value:l},o.uniforms.uDetailNormalStrength={value:n},o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uDetailAlbedo;
uniform sampler2D uDetailNormal;
uniform float uDetailScale;
uniform float uDetailAlbedoStrength;
uniform float uDetailNormalStrength;`).replace("#include <map_fragment>",`#include <map_fragment>
#ifdef USE_MAP
{
  float detailA = texture2D( uDetailAlbedo, vMapUv * uDetailScale ).r;
  diffuseColor.rgb *= 1.0 + ( detailA - 0.5 ) * 2.0 * uDetailAlbedoStrength;
}
#endif`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#if defined( USE_NORMALMAP_TANGENTSPACE ) && defined( USE_NORMALMAP )
{
  vec3 detailN = texture2D( uDetailNormal, vNormalMapUv * uDetailScale ).xyz * 2.0 - 1.0;
  detailN.xy *= uDetailNormalStrength;
  normal = normalize( normal + tbn * vec3( detailN.xy, 0.0 ) );
}
#endif`)},e.customProgramCacheKey=()=>"wenjian-ground-detail-v1",e.needsUpdate=!0}const B=8,_t=9.81,G=10,rt=14,Wt=G+rt;function Ct(e){let a=e>>>0;return()=>{a|=0,a=a+1831565813|0;let t=Math.imul(a^a>>>15,1|a);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ot(e,a=512){const t=Ct(11),s=2*Math.PI/B,r=new Set,l=[],n=.55,o=1.15,d=(i,D,y)=>{for(let S=0;S<400;S++){const b=i+(D-i)*t(),w=n+(t()+t()+t()-1.5)*o+(t()<.18?Math.PI:0),v=Math.round(b*Math.cos(w)),T=Math.round(b*Math.sin(w)),P=`${v},${T}`;if(v===0&&T===0||r.has(P)||r.has(`${-v},${-T}`))continue;r.add(P);const C=v*s,I=T*s,h=Math.hypot(C,I);l.push({kx:C,kz:I,amp:y*(.65+.7*t())/h,omega:Math.sqrt(_t*h*Math.tanh(h*2.2)),phase:t()*Math.PI*2});return}};for(let i=0;i<G;i++)d(1.4,6.6,.034);for(let i=0;i<rt;i++)d(7,30,.04);const c=l.map(i=>new j(i.kx,i.kz,i.amp,i.omega)),m=l.map(i=>i.phase),u=new tt(a,a,{type:et,format:J,depthBuffer:!1,wrapS:F,wrapT:F,minFilter:Y,magFilter:O,generateMipmaps:!0});u.texture.anisotropy=4;const g=new q({depthTest:!1,depthWrite:!1,uniforms:{uW:{value:c},uP:{value:m},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      precision highp float;
      #define NW ${Wt}
      #define NL ${G}
      uniform vec4 uW[NW]; uniform float uP[NW]; uniform float uTime; varying vec2 vUv;
      void main(){
        vec2 p = vUv * ${B.toFixed(1)};
        vec2 gl = vec2(0.0), gs = vec2(0.0);
        for (int i = 0; i < NW; i++) {
          vec4 w = uW[i];
          float c = w.z * cos(dot(w.xy, p) - w.w * uTime + uP[i]);
          if (i < NL) gl += w.xy * c; else gs += w.xy * c;
        }
        gl_FragColor = vec4(gl, gs);
      }`}),x=new A(new $(2,2),g);x.frustumCulled=!1;const W=new Z;W.add(x);const M=new St(-1,1,1,-1,0,1);function f(i){g.uniforms.uTime.value=i;const D=e.getRenderTarget();e.setRenderTarget(u),e.render(W,M),e.setRenderTarget(D)}return{tex:u.texture,update:f,dispose(){u.dispose(),x.geometry.dispose(),g.dispose()}}}const jt=`
  uniform sampler2D uWaves;
  uniform float uChop;
  vec4 waveAt(vec2 p) { return texture2D(uWaves, p / ${B.toFixed(1)}); }
  // 两次采样：一张贴图两个周期（8 m 与 27.6 m）+ 一次旋转，把平铺感打散。
  // shortK 是短波（0.25~1.2 m）权重：1 = 长短波各半；调小则只剩长波的宽光带，不会把高光打碎成满屏白点。
  vec2 waveSlope(vec2 p, float shortK, out vec4 w1) {
    w1 = waveAt(p);
    vec4 w2 = waveAt(mat2(0.83, -0.56, 0.56, 0.83) * p * 0.29 + 3.7);
    return (w1.xy + w1.zw * shortK + w2.xy * 0.7) * uChop;
  }
`,Bt=`
  uniform sampler2D uRefl;
  uniform mat4 uReflMat;
  vec3 sampleMirror(vec3 P, vec2 slope, float dist, vec3 sky) {
    vec4 rc = uReflMat * vec4(P, 1.0);
    vec2 ruv = rc.xy / rc.w;
    float nearK = 1.0 / (1.0 + dist * 0.035);
    ruv += vec2(slope.x * 0.022, slope.y * 0.075) * (0.2 + 0.8 * nearK);
    vec4 rt = texture2D(uRefl, clamp(ruv, 0.001, 0.999));
    // 密排的灯叠在一起会把倒影烧成一片白：只对倒影做一次软压缩
    float peak = max(max(rt.r, rt.g), rt.b);
    rt.rgb *= 1.0 / (1.0 + 0.5 * max(peak - 1.0, 0.0));
    return mix(sky, rt.rgb, clamp(rt.a, 0.0, 1.0));
  }
`;function Gt(e,a,t=0){const s=new tt(4,4,{type:et,minFilter:O,magFilter:O,depthBuffer:!0}),r=new bt;r.userData.waterReflection=!0;const l=new _,n=new V,o=new V,d=new L,c=t>0?1e3/t:0;let m=-1/0;const u=[];function g(h){h.visible&&(h.visible=!1,u.push(h))}const x=new L,W=new z(new _(0,1,0),-(a+.014)),M=new z,f=new j,i=new j,D={uRefl:{value:s.texture},uReflMat:{value:x}},y=new _,S=new _,b=new _,w=new _,v=new L,T=new L().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),P=new At;function C(h,R){const N=Math.max(2,Math.round(h/2)),U=Math.max(2,Math.round(R/2));N===s.width&&U===s.height||(s.setSize(N,U),m=-1/0)}function I(h,R,N){if(R.updateMatrixWorld(),w.setFromMatrixPosition(R.matrixWorld),v.extractRotation(R.matrixWorld),c){const p=performance.now();if(o.setFromRotationMatrix(v),p-m<c&&w.distanceToSquared(l)<.035*.035&&Math.abs(o.dot(n))>.999998&&d.equals(R.projectionMatrix))return;m=p,l.copy(w),n.copy(o),d.copy(R.projectionMatrix)}y.copy(w),y.y=2*a-y.y,S.set(0,0,-1).applyMatrix4(v).add(w),S.y=2*a-S.y,b.set(0,1,0).applyMatrix4(v),b.y=-b.y,r.position.copy(y),r.up.copy(b),r.lookAt(S),r.projectionMatrix.copy(R.projectionMatrix),r.projectionMatrixInverse.copy(R.projectionMatrixInverse),r.updateMatrixWorld(!0),x.copy(T).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);const U=e.getRenderTarget();M.copy(W).applyMatrix4(r.matrixWorldInverse),f.set(M.normal.x,M.normal.y,M.normal.z,M.constant),i.set(Math.sign(f.x),Math.sign(f.y),1,1).applyMatrix4(r.projectionMatrixInverse);const K=f.dot(i);if(K>1e-5&&w.y>a+.016){f.multiplyScalar(2/K);const p=r.projectionMatrix.elements;p[2]=f.x-p[3],p[6]=f.y-p[7],p[10]=f.z-p[11],p[14]=f.w-p[15],r.projectionMatrixInverse.copy(r.projectionMatrix).invert()}const it=e.getClearAlpha();e.getClearColor(P);for(const p of N)g(p);if(c)for(const p of h.children)(p.name==="InkDamageNumbers"||p.name==="AwakenProjection"||p.name.startsWith("ContactShadow_"))&&g(p);const ct=h.background;h.background=null;const lt=e.shadowMap.autoUpdate,ut=e.shadowMap.needsUpdate;e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1;try{e.setClearColor(0,0),e.setRenderTarget(s),e.clear(),e.render(h,r)}finally{e.shadowMap.autoUpdate=lt,e.shadowMap.needsUpdate=ut,h.background=ct;for(const p of u)p.visible=!0;u.length=0,e.setRenderTarget(U),e.setClearColor(P,it)}}return{uniforms:D,update:I,setSize:C,dispose(){s.dispose()}}}export{X as B,Et as C,Bt as M,It as R,jt as W,Pt as a,Lt as b,Gt as c,Ot as d,Ft as e,Ut as g,Nt as p};
