import{a as Ee,m as at,c as nt}from"./CourtLight-DBrnTqT_.js";import{b as De,c as Ke,M as Ye,d as rt,W as lt,g as ct,B as ht,e as pt}from"./WaterSurface-BV2wZxMm.js";import{ac as ce,X as he,e as B,C as A,u as Fe,b as D,S as Ze,ak as pe,aM as Te,Y as ue,aN as fe,aa as E,M as F,B as Je,F as J,D as O,P as N,a2 as ae,w as qe,z as de,h as C,r as ut,I as Ae,v as Qe,c as G,G as W,a as Xe,V as P,aF as _e,an as $e,W as oe,_ as ft,$ as et,Z as me,al as tt,a8 as Ce,aH as st,aI as ne,t as ot,Q as dt,m as Pe,a7 as it,A as ve,a1 as mt,g as vt,T as gt,L as yt,j as ye,N as wt,a0 as xt,aO as bt,x as kt,aP as Mt,ab as St,aG as zt,aQ as Ct,am as Pt,aK as We,aB as Dt,H as Ft,aR as Tt,aC as At}from"./three-vendor-BZZvaRIc.js";const we="青绿卷",X="人间卷",H=[{key:"peak",title:"云台问剑",book:we,eye:[[-.24,6.35,23.18],[0,1.89,-1.7],41.8],close:[[-2.38,1.56,8.33],[-.07,1.069,4.75],36.9],near:2.2,far:32,haze:15129797,density:.012,sky:16772559,ambient:.84,keyLight:[[11,20,-12],16768940,2.16],hero:[.15,.015,5.816],direction:-2.87,music:"ch1",wind:"wind",voice:["O1"],exposure:.988},{key:"river",title:"秋江照影",book:we,eye:[[-2.63,5.54,27.26],[.15,3.63,-2.72],39.1],close:[[-4.66,6.85,.014],[-.96,6.26,-2.13],33.4],near:3.2,far:31,haze:14857360,density:.0091,sky:16767938,ambient:.86,keyLight:[[9,11,-13],16760964,2.35],hero:[-1.19,5.056,-2.17],direction:1.48,music:"ch2",wind:"wind",voice:["O2"],exposure:.95},{key:"snow",title:"雪落幽篁",book:we,eye:[[-2.226,3.354,14.01],[1.608,2.136,-3.81],41.3],close:[[-.74,1.43,6.79],[1.965,.963,3.64],37.3],near:2.5,far:23.6,haze:14213335,density:.023,sky:13427198,ambient:.83,keyLight:[[-4,14,-9],16771260,1.86],hero:[1.19,-.042,4.056],direction:2.83,music:"ch3",wind:"snow",voice:["O3","O4"],exposure:.89},{key:"market",title:"临渊夜市",book:X,eye:[[-.974,2.718,10.064],[1.431,1.982,-6.409],46.441],close:[[.26,1.574,4.126],[0,1.315,-1.976],32.9],near:2,far:20,haze:2440252,density:.017,sky:8498889,ambient:.57,keyLight:[[-9,17,-13],12442111,.72],hero:[-.435,.065,2.051],other:["liu",[.908,.065,-2.37]],music:"menu",wind:"rain",exposure:.99},{key:"shop",title:"赝丹青堂",book:X,eye:[[2.574,3.018,6.429],[-.04,2.762,-10.214],48.84],close:[[1.68,1.775,-1.927],[.147,1.395,-8.59],24.62],near:2,far:18.5,haze:7684907,density:.009,sky:16768167,ambient:.68,keyLight:[[4,7,3],16757094,.79],hero:[.739,0,-3.895],other:["jia",[.861,0,-8.66]],music:"menu_b",wind:"wind",exposure:.98},{key:"pass",title:"雁回关",book:X,eye:[[2.954,2.072,1.982],[-.43,4.26,-22.48],41.28],close:[[-1.23,1.53,-5.21],[.375,1.524,-12.231],32.98],near:2.1,far:26,haze:14132356,density:.012,sky:16768960,ambient:.84,keyLight:[[-14,9,-7],16759425,2.58],hero:[-.165,0,-7.456],other:["huo",[-.089,0,-12.777]],music:"ch2",wind:"wind",exposure:.98},{key:"isle",title:"丹青海市",book:X,eye:[[.71,5.077,20.161],[-.178,7.156,-23.043],43.64],close:[[-2.461,1.467,-6.374],[-1.937,1.412,-13.91],30.14],near:2.05,far:35,haze:12834506,density:.009,sky:14151410,ambient:.97,keyLight:[[-18,24,-6],16772541,2.22],hero:[-2.909,0,-8.735],other:["mo",[-.71,0,-13.474]],music:"ending",wind:"wind",voice:["E4"],exposure:.921},{key:"town",title:"纸灯集",book:"画中卷",eye:[[-.384,2.296,7.896],[-.186,1.825,-3.2],46.9],close:[[.583,1.39,3.715],[-.84,1.27,.62],39.2],near:1.14,far:16.2,haze:14928041,density:.0325,sky:16772823,ambient:1.238,keyLight:[[-8.4,13.72,-7.11],16768945,2.894],hero:[-.59,.005,1.27],direction:2.751,music:"menu_b",wind:"wind",exposure:1.035}],ks=m=>H.find(t=>t.key===m)??H[3],Ms=(m,t)=>H[(H.indexOf(m)+t+H.length)%H.length];function R(m){return()=>(m=1664525*m+1013904223>>>0,m/4294967296)}const _t={peak:["s2c3",4614763,14145223,.875,2.08,.584,.82],river:["s2c2",8671826,14268059,1.08,1.89,.43,0],snow:["s2c3",4282712,12504517,.72,2.14,.5,.71],market:["s2c1",1058355,2375491,.252,2.15,.281,0],pass:["s2c2",10774349,15054228,.99,2.12,.34,0],isle:["s2c3",11520451,14476501,1.01,2.2,.36,0]},jt=m=>m==="market"?-.054:m==="pass"||m==="river"?-.155:.045;function Ut(){const t=new Uint8Array(65536),s=R(791);for(let o=0;o<t.length;o++)t[o]=Math.floor(255*s());const e=new pe(t,256,256,Te);return e.wrapS=e.wrapT=ue,e.generateMipmaps=!0,e.minFilter=fe,e.magFilter=E,e.needsUpdate=!0,e}const je=`
uniform sampler2D uNoise;
float inkCloud(vec2 p) {
  mat2 twist=mat2(1.67,1.17,-1.17,1.67);
  float r=.51*texture2D(uNoise,p).r;
  p=twist*p+.057;
  r+=.27*texture2D(uNoise,p).r;
  p=twist*p+.27;
  r+=.14*texture2D(uNoise,p).r;
  p=twist*p+.53;
  r+=.08*texture2D(uNoise,p).r;
  return r;
}`;async function Bt(m,t,s){if(t.key==="shop"||t.key==="town")return;const e=t.key,[o,i,a,n,r,c,u]=_t[e],l=await new ce().loadAsync("/wenjian-play/sets/renjian/"+o+"_horizon.webp");l.colorSpace=he,l.anisotropy=4;const p=Ut(),g=new B({side:Fe,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uT:s,uPainting:{value:l},uNoise:{value:p},uColour:{value:new A(i)},uFog:{value:new A(a)},uMoon:{value:u},uArc:{value:r},uGain:{value:n},uHorizon:{value:c},uAngle:{value:jt(e)},uCold:{value:e==="snow"?.44:0}},vertexShader:`varying vec3 vDirection;
      void main(){
        vDirection=position;
        gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);
        gl_Position.z=gl_Position.w*.9999;
      }`,fragmentShader:je+`
      varying vec3 vDirection;
      uniform sampler2D uPainting;
      uniform vec3 uColour,uFog;
      uniform float uT,uMoon,uArc,uGain,uHorizon,uAngle,uCold;
      void main(){
        vec3 d=normalize(vDirection);
        float az=atan(d.x,-d.z)-uAngle;
        float longitude=atan(sin(az),cos(az));
        float y=asin(d.y)*2.6/uArc+uHorizon;
        float raw=longitude/uArc;
        // Two views of the handscroll. The front uses the source once, with its precise
        // composition. The returning arc keeps the same reading direction, raised and misted
        // to turn the roofs into cloud strata. Cross-fade in an overlapping valley on each side.
        float u=abs(raw);
        float turn=smoothstep(.326,.498,u);
        vec2 faceUV=vec2(clamp(raw+.5,.001,.999),clamp(y,.004,.996));
        vec3 front=texture2D(uPainting,faceUV).rgb*uGain;
        float span=6.2831853-.64*uArc;
        float away=(mod(longitude+6.2831853,6.2831853)-.32*uArc)/span;
        vec2 angle=vec2(sin(longitude),cos(longitude));
        float veil=inkCloud(angle*.039+d.y*vec2(.011,.052));
        float canopy=.211+.019*angle.x-.016*angle.y;
        vec2 sideUV=vec2(clamp(.03+.94*away,.003,.997),clamp(.795*y+canopy,.005,.979));
        vec3 sidePaint=texture2D(uPainting,sideUV,1.2).rgb*uGain;
        // Keep one disc in the panorama. Blend in adjacent sky on the back half.
        vec2 q=(sideUV-vec2(.635,.55))*vec2(1.65,1.);
        float cloud=1.-smoothstep(.131,.202,length(q));
        sidePaint=mix(sidePaint,texture2D(uPainting,sideUV+vec2(-.103,.072),1.6).rgb*uGain,cloud);
        sidePaint=mix(sidePaint,uFog,clamp(.38+.27*veil-.26*d.y,.25,.73));
        vec3 paint=mix(front,sidePaint,turn);
        paint=mix(paint,vec3(dot(paint,vec3(.27,.62,.11)))*vec3(.73,.91,1.03),uCold);
        float end=1.-.198*smoothstep(.51,1.17,abs(raw));
        float cover=smoothstep(-.02,.2,y)*(1.-smoothstep(.82,1.,y))*end;
        vec3 c=mix(uFog,uColour,smoothstep(.061,.89,y));
        float silk=inkCloud(angle*.027+vec2(uT*.00012,d.y*.051+uT*.000102));
        c*=.77+.43*silk;
        c=mix(c,paint,cover);
        if(uMoon>.0){
          float a=length(vec2(d.x-.133,d.y-.089));
          float craters=inkCloud(d.xy*.179+vec2(.33,.29));
          float disk=(1.-smoothstep(.043,.044,a))*(1.-smoothstep(.03,.68,silk)*.31)*(.61+.56*craters);
          c+=vec3(1.,.842,.56)*uMoon*(disk*1.74+.24*exp(-a*10.))*step(d.z,0.);
        }
        c+=vec3(.077,.068,.049)*smoothstep(.5,.85,silk)*smoothstep(.17,.49,y);
        c=mix(c,uFog,1.-smoothstep(-.062,.079,d.y));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new D(new Ze(1,96,48),g);h.frustumCulled=!1,h.renderOrder=-50,h.name="远岫",m.add(h),Ge(m,t,p,0),Ge(m,t,p,1),(e==="peak"||e==="isle"||e==="snow"||e==="pass")&&Lt(m,t,s,p)}function Ge(m,t,s,e){const o=[],i=[],a=[],c=e===0?65:43,u=t.key==="market",l=new A(u?1124133:t.key==="river"||t.key==="pass"?6506554:4876388),p=new A(t.haze),g=(t.key.charCodeAt(0)*.43+e)*4.23,h=(b,k)=>.49*Math.sin(b*4+g+k*1.1)+.25*Math.cos(b*11+k*.7)+.14*Math.sin(b*23+g*4.1+k)+.064*Math.cos(b*37-k*1.2)+.045*Math.cos(b*61+k*.5);for(let b=0;b<=692;b++){const k=b/692*Math.PI*2,f=1-F.smoothstep(Math.cos(k),.24,.84),S=e===0?16.1:12.5,d=(8.73+h(k,.2)*8.12)*(e?.742:1.07);for(let w=0;w<=17;w++){const v=w/17,z=h(k,v),T=c+3.6*z+6*v-6.1+Math.sin(5.1*v+k*36)*.45,q=-S+d*f+f*(6.04+.32*Math.sin(k*91)+.3*Math.sin(k*124+e)+.16*Math.cos(k*213))+(1-f)*2.68,_=-15+v*(q+15)+1.2*Math.sin(k*27+v*6.2)*Math.sin(v*Math.PI);o.push(Math.sin(k)*T,_,-Math.cos(k)*T);const j=l.clone().lerp(p,e?.22:.48).multiplyScalar(.964+z*.156+Math.sin(k*49+v*1.2)*.064);if(i.push(j.r,j.g,j.b),b&&w){const U=b*18+w;a.push(U-17-2,U-17-1,U-1,U-1,U-17-1,U)}}}const y=new Je;y.setAttribute("position",new J(o,3)),y.setAttribute("color",new J(i,3)),y.setIndex(a);const M=new B({side:O,vertexColors:!0,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{uNoise:{value:s},uFog:{value:p}},vertexShader:`varying vec3 vLocal,vColor;
      void main(){ vLocal=position; vColor=color;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:je+`
      varying vec3 vLocal,vColor; uniform vec3 uFog;
      void main(){
        float n=inkCloud(vLocal.xz*.0009+vLocal.y*vec2(.0013,-.00091));
        vec3 c=vColor*(.716+n*.536);
        float mist=smoothstep(-1.58,8.76,vLocal.y+5.1*(n-.5));
        // Lose the foothills into the same air as the water before the water plane cuts them.
        float depth=smoothstep(.72,6.6,vLocal.y+(n-.5)*3.6);
        gl_FragColor=vec4(mix(uFog,c,.048+.56*mist),depth);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),x=new D(y,M);x.name="岚嶂",x.renderOrder=-15+e,m.add(x)}function Lt(m,t,s,e){const o=t.key==="peak",i=new B({uniforms:{uT:s,uNoise:{value:e},uFog:{value:new A(t.haze)},uHigh:{value:o?1:.26}},transparent:!0,depthWrite:!1,side:O,vertexShader:`varying vec3 vWorld;
    void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,fragmentShader:je+`
      varying vec3 vWorld; uniform float uT,uHigh;uniform vec3 uFog;
      void main(){
        vec2 q=vWorld.xz*vec2(.00066,.00187)+vec2(uT*.00024,vWorld.y*.043);
        float a=inkCloud(q), b=inkCloud(q*.49+vec2(.4,.02));
        float opacity=smoothstep(.17,.78,a*.61+b*.39);
        opacity*=smoothstep(9.,27.,length(vWorld.xz))*uHigh;
        vec3 c=uFog*(.79+.32*b);
        gl_FragColor=vec4(c,opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),a=o?3:1;for(let n=0;n<a;n++){const r=new D(new N(172,172),i);r.rotation.x=-Math.PI*.5,r.position.y=o?-4.04+n*1.58:.18,r.renderOrder=10+n,r.name="云脚",m.add(r)}}const xe=144,$=new C,be=new C,ke=new C,K=new C,qt=new Ae,Y=new ut;class Wt{constructor(t){this.all=t;for(const s of t){const e=s.geometry;if(this.groups.has(e)||!e.index||e.index.count<xe*2||e.morphAttributes.position||s instanceof ae||s instanceof qe||Array.isArray(s.material))continue;const o=e.getAttribute("position");if(!o)continue;const i=e.index,a=[],n=Math.min(i.count,e.drawRange.start+e.drawRange.count);for(let r=e.drawRange.start;r<n;r+=xe){const c=new de,u=Math.min(r+xe,n);for(let l=r;l<u;l++)c.expandByPoint($.fromBufferAttribute(o,i.array[l]));a.push({start:r,stop:u,box:c})}e.boundingBox||e.computeBoundingBox(),this.groups.set(e,a)}}groups=new Map;result=[];nearest(t){let s,e=t.far;const o=new C;e:for(const i of this.all){for(let l=i;l;l=l.parent)if(!l.visible)continue e;const a=i.geometry,n=this.groups.get(a);if(!n||Array.isArray(i.material)||i instanceof ae||i instanceof qe){this.result.length=0,i.raycast(t,this.result);for(const l of this.result)l.distance<e&&(o.copy(l.point),s=i,e=l.distance);continue}if(Y.copy(t.ray).applyMatrix4(qt.copy(i.matrixWorld).invert()),!Y.intersectsBox(a.boundingBox))continue;const r=i.material.side,c=a.index.array,u=a.getAttribute("position");for(const l of n)if(Y.intersectsBox(l.box))for(let p=l.start;p<l.stop;p+=3){if($.fromBufferAttribute(u,c[p]),be.fromBufferAttribute(u,c[p+1]),ke.fromBufferAttribute(u,c[p+2]),!(r===Fe?Y.intersectTriangle(ke,be,$,!0,K):Y.intersectTriangle($,be,ke,r===Qe,K)))continue;K.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(K);h<e&&h>=t.near&&(o.copy(K),s=i,e=h)}}return s?{object:s,point:o,distance:e}:void 0}}function Gt(){const t=R(6749445),s=new Uint8Array(512*512);for(let o=0;o<s.length;o++)s[o]=Math.floor(t()*256);const e=new pe(s,512,512,Te);return e.wrapS=e.wrapT=ue,e.generateMipmaps=!0,e.magFilter=E,e.minFilter=fe,e.anisotropy=4,e.needsUpdate=!0,e}const Ot=`
  varying vec3 py;
  uniform sampler2D uDust,uPaper,uEarth,uN;
  uniform float uDay,uDusk,uNight,uPulse,uSecs;
  float perlin(vec2 v){return texture2D(uDust,(v+.5)/512.).r;}
  float speck(vec2 v){
    float a=perlin(v*3.)*.49+perlin(v*9.16)*.29;
    return a+perlin(v*34.)*.14+perlin(v*111.)*.08;
  }
`,It=`
  vec2 q=py.xz;
  vec2 r=q*vec2(3.1,.593);
  float tooth=perlin(r*.47+1.73);
  float dust=speck(q*.447+tooth*.39);
  float sand=perlin(q*85.);
  float path=abs(abs(q.x+.099*sin(.367*q.y))-.739-.062*cos(q.y*.82)-tooth*.1);
  float trail=(1.-smoothstep(.006,.086,path))*.177*tooth+(.5-.5*smoothstep(.03,.282,path))*.21;
  float berm=smoothstep(1.817,4.255,abs(q.x)+.65*(dust-.39));
  float mottled=perlin(q*vec2(1.2,.54)+.098*tooth);
  vec2 fissure=q*2.28+vec2(tooth,dust)*.195;
  float line=abs(perlin(fissure+vec2(17.,81.))-.5);
  float h=max(fwidth(line),.013);
  float cracks=(1.-smoothstep(.0,h,line))*.247*smoothstep(.35,.63,mottled);
  vec2 tile=q*vec2(.122,.135)+vec2(.505,.183);
  float earthTone=texture2D(uEarth,tile).x;
  float grit=texture2D(uEarth,q*.43+vec2(.04,.67)).r;
  float albedo=(.648+.395*dust+.225*tooth+.066*mottled+.296*(sand-.5))*(1.-trail-berm*.224-cracks);
  albedo*=pow(clamp(.924+2.413*(earthTone-.511)+1.55*(grit-.493),.377,1.44),1.424);
  diffuseColor.rgb=mix(vec3(.631,.433,.272),vec3(.416,.315,.231),dust)*albedo;
  diffuseColor.rgb+=vec3(.063,.041,.026)*smoothstep(.65,.844,sand);
`,Vt=`
  vec2 wooden=vec2(py.x+py.z*.663,py.y);
  float broad=perlin(wooden*1.723);
  float fibre=speck(wooden*vec2(6.4,.95)+broad*.39);
  float ridges=sin(61.*wooden.x+.897*sin(wooden.y*11.)+23.*broad);
  float worn=smoothstep(.39,.832,fibre+.081*ridges);
  diffuseColor.rgb*=(.533+.62*fibre+ .27*broad+.092*ridges)*mix(.613,1.,smoothstep(.02,.87,py.y));
  diffuseColor.rgb+=vec3(.061,.051,.035)*worn;
`,Rt=`
  vec2 wall=vec2(py.z+py.x*.789,py.y);
  float erosion=speck(wall*.827);
  float soot=perlin(wall*vec2(9.,.91)+erosion*.337);
  float scale=speck(wall*7.);
  float stain=smoothstep(.52,.71,erosion*.69+soot*.31);
  float fade=.52+.473*smoothstep(.104,1.32,py.y-.68*erosion);
  diffuseColor.rgb*=(.732+.28*scale+.233*erosion)*(1.-.37*stain)*fade;
`,Nt=`
  vec2 cloth=vec2(py.z+.661*py.x,py.y+.42*py.x);
  float weft=perlin(cloth*vec2(164.,48.));
  float wheel=perlin(cloth*.961);
  diffuseColor.rgb*=.593+.272*speck(cloth*1.533)+.276*weft+.163*wheel;
  diffuseColor.rgb*=.926+.08*smoothstep(.2,.951,weft*wheel);
`,Ht=`
  vec2 sheet=vec2(py.x*.104+.48,py.y*.235-.67);
  float fibre=texture2D(uPaper,sheet).r;
  diffuseColor.rgb*=(.467+.664*fibre+.211*perlin(py.xy*89.));
  diffuseColor.rgb*=.83+.158*smoothstep(.04,.873,(py.y-3.86)*1.7);
`,Et=`
  float aging=speck(py.xy*2.147);
  float scrape=perlin(py.xy*46.);
  float valley=1.-smoothstep(.18,.57,aging);
  diffuseColor.rgb=mix(diffuseColor.rgb*(.546+.811*aging+.204*scrape),vec3(.075,.183,.126),.49*valley);
  float edge=length(py.xy-vec2(2.624,2.286))/1.108;
  float peak=smoothstep(.418,.485,edge)*(1.-smoothstep(.538,.559,edge));
  float a=uSecs-uPulse;
  float strike=exp(-3.*a)*(.337+.663*cos(36.*edge-a*17.));
  float pulse=.5+.5*sin(2.69*uSecs);
  totalEmissiveRadiance+=vec3(1.,.568,.169)*(.114+.38*peak*pulse+1.56*max(.0,strike));
`,Kt=`
  float fibre=speck(py.xy*15.4+py.z*2.);
  vec3 tint=diffuseColor.r>3.*diffuseColor.g?vec3(1.,.137,.023):vec3(1.,.432,.123);
  float rib=.753+.237*smoothstep(-.79,.28,sin(py.y*197.+.022*sin(py.z*81.))); 
  float lamp=rib*(.14+.768*pow(clamp(abs(dot(normalize(vNormal),normalize(vViewPosition))),0.,1.),2.));
  float flutter=1.+.052*sin(uSecs*4.6+8.*py.z+py.x);
  totalEmissiveRadiance+=tint*lamp*(1.31+fibre)*flutter*(1.-uDay)*.97;
  diffuseColor.rgb*=.67+.497*fibre;
`,Yt=`
  uniform float uSecs;
  uniform vec4 uHand;
  uniform vec3 uAir;
  vec3 pulse(vec3 p){
    float a=max(0.,uSecs-uHand.w);
    float d=distance(p,uHand.xyz);
    float v=max(0.,a-.123*d);
    return (uAir+vec3(.22,.08,.24))*sin(11.*v)*exp(-2.17*v-d*.73)*uAir.y;
  }
`,Oe={BlankGate:`
    float loose=pow(clamp((6.73-p.y)/2.77,0.,1.),1.74);
    vec3 d=loose*(.619*pulse(p)+vec3(.056*cos(uSecs+p.x),.083*sin(2.11*p.x+.683*uSecs),
        .117*sin(1.723*p.x+1.72*uSecs)+.231*cos(p.x*.85+uSecs*.923)));
    d.y+=max(.0,p.x-2.876)*loose*(.093+.095*cos(2.*uSecs));`,Awning:`
    float loose=1.-smoothstep(2.53,3.291,p.y);
    vec3 d=loose*(.197*pulse(p)+vec3(.013*cos(uSecs+p.z),.023*sin(3.1*p.z+2.*uSecs),.005));
    d.y*=smoothstep(.003,.267,abs(sin(p.z*1.69)));`,Drape:`
    vec3 d=(1.-smoothstep(.94,5.52,p.y))*(.37*pulse(p)+vec3(.118*sin(2.*p.y+1.981*uSecs),.017,
      .086*cos(p.x*4.+1.69*uSecs)));`};class Zt{constructor(t,s,e){this.pulp=t,this.soil=s,this.norm=e;for(const o of[s,e])o.wrapS=o.wrapT=ue,o.anisotropy=12}sand=Gt();apply(t,s,e,o){const i=new Map,a=new Set;t.traverse(n=>{if(!(n instanceof D)||!(n.material instanceof G))return;const r=n.material,c=r.name,u=n.name+" "+n.parent?.name,l=Object.keys(Oe).find(v=>u.includes(v))??"",p=c==="Dun";n.castShadow=!p&&!/Straw|Petals|Broth|Festoon|FrontLantern|FallenLantern|FloorCord|Gutter/.test(u),n.receiveShadow=!/Festoon|FrontLantern|GateLight|FallenLantern|Lifeline/.test(u);const g=/LampPaper|Ginger/.test(c)&&/Festoon|Lantern|GateLight/.test(u),h=c==="GongAlloy"||c==="GongRim",y=/^(Pine|Poles|OldPine|Window|Lattice|Reed|Soot|PaleWicker)$/.test(c),M=/Plaster|StoneFleck|Tile|Pavers|Eave/.test(c),x=/Ginger|Canvas|Fringe|Hyacinth|Carmine|Twine|OldSack|Card|Xuan|PaperMan/.test(c),b=p?"ground":g?"lamp":h?"alloy":y?"wood":M?"wall":x?"silk":"plain",k=/Gable|Petals|Hemp|Swag|Wicker/.test(u)||!!l||x,f=/FallenLantern|FloorCord/.test(u),S=[c,b,l,k,f].join("-");if(i.has(S)){n.material=i.get(S);return}const d=r.clone();i.set(S,d),a.add(r),n.material=d,f&&(d.transparent=!0,d.forceSinglePass=!0,n.castShadow=!1),d.envMapIntensity=h?.67:.338,h&&(d.roughness=.473,d.metalness=.632,d.color.multiplyScalar(1.24)),k&&(d.side=O),c==="Wick"&&(d.emissiveIntensity=.811);const w=p?It:g?Kt:h?Et:y?Vt:M?Rt:l==="BlankGate"?Ht:x?Nt:"";d.onBeforeCompile=v=>{v.uniforms.uEarth={value:this.soil},v.uniforms.uN={value:this.norm},v.uniforms.uDust={value:this.sand},v.uniforms.uPaper={value:this.pulp},v.uniforms.uSecs=e.time,v.uniforms.uHand=e.source,v.uniforms.uAir=e.impulse,v.uniforms.uDay=o.light,v.uniforms.uNight=o.night,v.uniforms.uDusk=o.dusk,v.uniforms.uPulse=o.last,v.vertexShader=`varying vec3 py;
`+(l?Yt:"")+v.vertexShader.replace("#include <project_vertex>",`
          vec3 p=(modelMatrix*vec4(transformed,1.)).xyz;
        `+(l?Oe[l]+`
          p+=d;
          transformed+=inverse(mat3(modelMatrix))*d;
        `:"")+`
          py=p;
          #include <project_vertex>`),v.fragmentShader=Ot+v.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+w).replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec2 coords=py.xz+vec2(.668,.811)*py.y;
          vec3 ray=vec3(perlin(coords*49.),perlin(coords*33.),perlin(coords*12.29))-.5;
          `+(p?`
            vec3 micro=texture2D(uN,py.xz*vec2(.122,.135)+vec2(.505,.183)).xyz*2.-1.;
            normal=normalize(normal+mat3(viewMatrix)*vec3(micro.x,0.,-micro.y)*1.87);
          `:"")+`
          normal=normalize(normal+ray*`+(y?".121":h?".072":p?".161":".093")+");"),p&&(v.fragmentShader=v.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 rim=mix(mix(vec3(.514,.379,.246),vec3(.169,.095,.057),uDusk),vec3(.042,.031,.028),uNight);
          outgoingLight=mix(outgoingLight,rim,smoothstep(14.37,23.71,py.z));
          #include <opaque_fragment>
        `))},d.customProgramCacheKey=()=>"paper-v2-"+b+"-"+l,p&&Ee(d,s,.229,o.light)}),a.forEach(n=>n.dispose())}dispose(){this.sand.dispose(),this.pulp.dispose(),this.soil.dispose(),this.norm.dispose()}}class Jt{constructor(t,s,e,o,i){this.r=t,this.state=i,this.backdrop=o,o.colorSpace=he,o.anisotropy=8,this.eye.position.z=7,s.updateMatrixWorld(!0);for(const[n,r]of["Swordsman","Peak","River","Snow"].entries()){const c=s.getObjectByName(r),u=new W;this.stage.add(u);const l=new de().setFromObject(c);l.getCenter(this.stencil),c.position.x-=this.stencil.x,c.position.y-=l.min.y,c.position.z-=this.stencil.z,u.add(c);const p={value:0},g={value:0};c.traverse(y=>{if(!(y instanceof D))return;this.actorSurfaces.add(y.material);const M=new Xe({color:n===0?16711680:65280,side:O,toneMapped:!1,fog:!1}),x=y===c?c.position.y:c.position.y+y.position.y,b=y.scale.y;M.onBeforeCompile=k=>{k.uniforms.place={value:new P(x,b)},k.uniforms.beat=p,k.uniforms.lean=g,k.vertexShader=`uniform vec2 place; uniform float beat,lean;
`+k.vertexShader.replace("#include <project_vertex>",`
            float h=place.x+transformed.y*place.y;
            float k=smoothstep(.48,1.44,h);
            float b=beat*smoothstep(.11,.94,h)*.043;
            transformed.y-=b/place.y;
            transformed.z+=(lean*k*k+beat*k*.024)/place.y;
            #include <project_vertex>
          `)},M.customProgramCacheKey=()=>"shadow-projection",y.material=M,this.actorSurfaces.add(M)});const h=[1.057,1.145,.897,1.224][n];u.scale.setScalar(h),this.cast.push({obj:u,beat:p,lean:g,yaw:[1.047,1.16,-1.128,-.819][n]})}e.getObjectByName("Screen").traverse(n=>{if(!(n instanceof D)||!(n.material instanceof G))return;const r=n.material,c=r.clone();n.material=c;const u=r.onBeforeCompile;c.onBeforeCompile=(l,p)=>{u.call(r,l,p),l.uniforms.inkMask={value:this.paper.texture},l.uniforms.inkHills={value:o},l.uniforms.roots={value:this.feet},l.uniforms.lamp=this.lamp,l.uniforms.playAge=this.age,l.uniforms.impact=this.center,l.fragmentShader=`uniform sampler2D inkMask,inkHills; uniform float lamp,playAge; uniform vec2 impact; uniform vec2 roots[4];
`+l.fragmentShader.replace("#include <opaque_fragment>",`
          vec2 t=(py.xy-vec2(-.593,2.766))/vec2(6.113,3.799)+.5;
          float paperGrain=speck(t*167.)-.52;
          float fibre=speck(t*vec2(44.,128.))-.5;
          vec2 edge=min(1.-t,t);
          float limit=smoothstep(.006,.12,min(edge.x,edge.y)+.023*fibre);
          float reach=length((t-impact)*vec2(1.56,1.));
          float pulse=1.-smoothstep(0.,.058,abs(reach-playAge*.451));
          vec2 v=t+vec2(.0015*paperGrain,.0011*fibre);
          vec2 shade=texture2D(inkMask,v).rg;
          vec2 ping=texture2D(inkMask,v+vec2(.0017,-.0021)).rg;
          vec2 shadow=texture2D(inkMask,v+vec2(-.0041,.006)).rg;
          float behind=dot(shadow,vec2(.174));
          vec2 figures=shade*.766+ping*.234;
          vec3 original=texture2D(inkHills,t*.947+.027).rgb;
          float l=dot(original,vec3(.26,.609,.131));
          vec3 rice=mix(vec3(.017,.084,.068),vec3(.92,.723,.476),pow(clamp(l*1.26,0.,1.),.581));
          rice=mix(rice,original*.961,.406);
          rice=mix(rice,vec3(.889,.709,.479),.119+smoothstep(.67,1.1,t.y)*.279);
          for(int i=0;i<4;i++){
            vec2 c=(v-roots[i])*vec2(13.77,83.6);
            c.x+=c.y*.13;
            behind+=.41*exp(-dot(c,c));
          }
          vec3 pigment=rice*(1.-behind);
          pigment=mix(pigment,vec3(.018,.015,.012)+.042*rice,figures.y*.986);
          pigment=mix(pigment,vec3(.359,.023,.011)+.092*rice,figures.x);
          float oil=1.32-1.49*dot(t-.5,t-.5)+.027*sin(uSecs*7.16)+.019*sin(uSecs*2.93);
          pigment*=oil*(1.+.31*fibre+.34*paperGrain);
          pigment+=vec3(.138,.097,.035)*pulse*exp(-2.81*playAge);
          outgoingLight=mix(outgoingLight,pigment,limit*lamp);
          #include <opaque_fragment>
        `)},c.customProgramCacheKey=()=>"woven-screen-and-projection"}),this.update(.001,this.eye),this.project()}stage=new _e;eye=new $e(-3.0565,3.0565,1.8995,-1.8995,.1,15);paper=new oe(1280,796,{depthBuffer:!0,magFilter:E,minFilter:fe,generateMipmaps:!0,samples:4});cast=[];lamp={value:0};center={value:new P(.5,.5)};age={value:18};feet=[new P,new P,new P,new P];drift=0;speed=0;elapsed=0;shown=0;last=-1;dark=new A(0);saved=new A;stencil=new C;backdrop;actorSurfaces=new Set;call(t,s){this.age.value=0,this.center.value.set(F.clamp((t.x+.593)/6.113+.5,0,1),F.clamp((t.y-2.766)/3.799+.5,0,1)),this.speed+=F.clamp((t.x+.593)*s,-.514,.514),this.shown=16}reset(){this.shown=0,this.age.value=100}update(t,s){this.elapsed+=t,this.shown=Math.max(0,this.shown-t),this.age.value+=t;const e=this.state.night.value,o=Math.max(F.smoothstep(this.shown,0,1.28),F.smoothstep(e,.44,.96));if(this.lamp.value+=(o-this.lamp.value)*(1-Math.exp(-t*3.26)),this.lamp.value<.002||this.elapsed-this.last<(s.position.z>-.5?1/33:1/60))return;const i=Math.min(.093,this.elapsed-this.last);this.last=this.elapsed,this.speed=(this.speed-19.77*this.drift*i)*Math.exp(-3.38*i),this.drift=F.clamp(this.drift+this.speed*i,-.119,.119);const a=this.elapsed;for(const[n,r]of this.cast.entries()){const{obj:c,lean:u,beat:l,yaw:p}=r,g=this.center.value.x-[.44,.213,.654,.813][n],h=this.age.value-Math.abs(g)*.753,y=h<=0?0:Math.exp(-h*2.13)*Math.sin(6.17*h),M=n<2?1:-1,x=.087*Math.sin(1.513*a+n*1.948)+.039*Math.sin(a*2.43+n*2.82),b=.165*Math.sin(a*.722+n*.73)+y*g,k=n===0?Math.sin(a*1.13)*.166:0;c.position.set([-.358,-1.714,.718,1.924][n]+b+k+this.drift,[-1.24,-.88,-.764,-1.18][n],[.93,0,-.679,.17][n]),this.feet[n].set(.5+c.position.x/6.113,.499+c.position.y/3.799),c.rotation.y=p+.214*Math.sin(a*.978+n*1.423)-y*M*.436,c.rotation.z=-M*(.073+x*.741+.112*y)-this.drift*.622,c.rotation.x=x*.531,l.value=.73*Math.cos(2.649*a+1.322*n)+.211+1.64*y,u.value=.041+x*.516+.114*y}this.project()}project(){const t=this.r,s=t.getRenderTarget(),e=t.getClearAlpha(),o=t.autoClear;t.getClearColor(this.saved);const i=t.shadowMap.needsUpdate;t.shadowMap.needsUpdate=!1;try{t.setRenderTarget(this.paper),t.setClearColor(this.dark,1),t.autoClear=!1,t.clear(!0,!0,!0),t.render(this.stage,this.eye)}finally{t.setRenderTarget(s),t.setClearColor(this.saved,e),t.autoClear=o,t.shadowMap.needsUpdate=i}}dispose(){this.stage.traverse(t=>{t instanceof D&&t.geometry.dispose()});for(const t of this.actorSurfaces)t.dispose();this.backdrop.dispose(),this.paper.dispose()}}const V=F.smoothstep,Me=F.clamp,re=new C(1.848,.004,-3.496),le=new C(.672,.004,-1.126),Qt=re.distanceTo(le),Xt=Math.atan2(le.x-re.x,le.z-re.z);class $t{constructor(t,s,e,o){this.object=t,this.pulp=o;const i=(n,r,c,u,l)=>{const p=t.getObjectByName(r);if(!p)throw new Error("缺少纸骨 "+r);const g=new W;return g.position.set(c,u,l),s.add(g),s.updateMatrixWorld(!0),g.attach(p),n.attach(g),g};s.add(t),this.waist=i(t,"Robe",0,.796,0),this.neck=i(this.waist,"Mask",0,1.277,0),this.arms=i(this.waist,"Sleeves",0,1.166,.03),this.invitation=i(this.arms,"Playbill",0,1.124,.443),this.ribbon=i(t,"Tail",.133,.793,.089),this.left=i(t,"FootL",.095,.2,0),this.right=i(t,"FootR",-.095,.2,0);const a=new Set;t.traverse(n=>{if(!(n instanceof D)||!(n.material instanceof G))return;n.userData.touch="notice",n.userData.parentTouch=t,n.castShadow=!0,n.receiveShadow=!0;const r=n.material;if(a.has(r))return;a.add(r),r.side=O;const c=/Cinnabar|RougeEdge/.test(r.name),u=r.name==="Bill";r.roughness=.95,r.envMapIntensity=.32,c?r.emissive.set(14752010).multiplyScalar(.43):(r.emissive.copy(r.color).multiplyScalar(u?.318:.077),r.color.multiplyScalar(u?1.178:1.268)),r.onBeforeCompile=l=>{l.uniforms.woven={value:this.pulp},l.uniforms.unroll=this.veil,l.vertexShader=`varying vec3 fibrePoint;
`+l.vertexShader.replace("#include <project_vertex>",`
          fibrePoint=position;
          #include <project_vertex>
        `),l.fragmentShader=`varying vec3 fibrePoint; uniform sampler2D woven; uniform float unroll;
`+l.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          vec2 fibre=fract((fibrePoint.xy+fibrePoint.z*vec2(.173,.287))*1.253+.291);
          float grit=texture2D(woven,.018+.964*fibre).r;
          if(unroll<.999 && (.75*gl_FragCoord.z*.029+grit*.728)>unroll)discard;
          diffuseColor.rgb*=.366+grit*.804;
          float fringe=texture2D(woven,.018+.964*fract(fibre*vec2(5.327,2.427))).r;
          diffuseColor.rgb*=.26+.977*fringe;
        `)},r.customProgramCacheKey=()=>"cane-holder"}),s.add(this.foot),e.set("notice",this.invitation),e.set("mask",this.neck)}waist;neck;arms;invitation;ribbon;left;right;approach=0;bend=0;v=0;torque=0;tilt=0;present=-10;tip=-10;fold=0;veil={value:0};foot=De(.559,.849);pulp;invite(t,s,e,o,i,a){this.v+=.77*e,this.torque+=Me((o-this.object.position.x)*1.63+s.x,-1,1)*e,this.tip=t,i&&(this.present=t,a.frame([[-.367,1.579,.955],[.565,1.214,-.92],37.1],!1))}update(t,s,e,o,i){const a=V(e,.31,.82);if(this.object.visible=this.foot.visible=a>.005,!this.object.visible){this.approach=this.bend=this.v=this.torque=this.tilt=0,this.fold=0;return}this.veil.value=a,o&&(this.approach=Math.min(1,this.approach+s*.394));const n=this.approach,r=V(n,0,1),c=10,u=c*r,l=V(n,0,.092)*(1-V(n,.89,1));this.object.position.lerpVectors(re,le,r),this.foot.position.copy(this.object.position),this.foot.position.y+=.013,this.foot.scale.set(.91*a,1,.648*a),this.object.rotation.y=Xt-.019*V(n,.671,1)+Math.sin(u*Math.PI)*.024*l,this.object.position.y+=.018*Math.abs(Math.sin(u*Math.PI))*l,this.object.rotation.z=.021*Math.sin(u*Math.PI)*l;const p=(x,b)=>{const k=(u+b)%2,f=k<1?F.smootherstep(k,0,1):1;x.position.z=(2*f-k-.5)*l*Qt/c,x.position.y=.2+.064*Math.sin(f*Math.PI)*l,x.rotation.x=-.23*Math.sin(f*Math.PI*2)*l};p(this.left,0),p(this.right,1);const g=Math.max(0,t-this.present),h=V(n,.7,1),y=.107*h+.263*Math.exp(-5.5*g)*V(g,0,.11)+.009*Math.sin(1.678*t);this.v+=(y-this.bend)*s*65,this.v*=Math.exp(-s*8.44),this.bend=Me(this.bend+this.v*s,-.042,.438),this.waist.rotation.x=this.bend,this.waist.rotation.y=.019*Math.cos(t*1.817),this.neck.rotation.x=.099*h+this.bend*.878+.03*Math.sin(t*1.486+.86),this.neck.rotation.z=.041+.013*Math.sin(t*1.694),this.torque=(this.torque-this.tilt*39*s)*Math.exp(-4.662*s),this.tilt=Me(this.tilt+this.torque*s,-.204,.204),this.fold+=((t-this.tip<3?.292:0)-this.fold)*(1-Math.exp(-s*6.17)),this.arms.rotation.x=.303*(1-h)-.948*this.bend+.055*h-this.fold*.14,this.invitation.rotation.x=.025*Math.sin(t*1.691)+this.tilt*.14+this.fold*.202,this.invitation.rotation.z=this.tilt*.143,this.ribbon.rotation.x=-.226-.09*Math.cos(t*2.126)-.287*l,this.ribbon.rotation.z=.162-.116*Math.sin(2.638*t)-this.tilt;const M=Math.hypot(i.position.x-this.object.position.x,i.position.z-this.object.position.z);M<.964&&(i.position.y+=Math.max(0,1.89-i.position.y)*(1-V(M,.375,.964))*a)}}function es(m,t,s,e){const o=new D(new Ze(82,72,42),new B({side:Fe,depthWrite:!1,fog:!1,uniforms:{uSky:{value:t},uSecs:s.time,uDusk:e.dusk,uNight:e.night},vertexShader:`varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
      }`,fragmentShader:`
      varying vec3 direction;
      uniform sampler2D uSky;
      uniform float uDusk,uNight,uSecs;
      void main(){
        vec3 p=normalize(direction);
        float dx=atan(p.x,p.z);
        vec2 uv=vec2(.52+sin(dx)*.417-.032*sin(uSecs*.057),.238+.941*p.y);
        vec3 a=texture2D(uSky,uv).rgb;
        float luma=dot(a,vec3(.27,.6,.13));
        float edge=smoothstep(.0,.395,p.y);
        float rim=pow(max(.0,dot(p,normalize(vec3(-.13,.343,-1.)))),7.);
        vec3 sky=mix(vec3(1.016,.742,.469),vec3(.821,.739,.562),edge)*(.667+1.154*luma);
        vec3 copper=mix(vec3(.643,.326,.177),vec3(.195,.136,.137),edge)*(.333+1.145*luma);
        vec3 charcoal=mix(vec3(.092,.067,.077),vec3(.021,.024,.035),edge)*(.393+1.3*luma);
        sky=mix(mix(sky,copper,uDusk),charcoal,uNight);
        sky+=vec3(1.,.679,.428)*rim*(.759-.373*uDusk-.379*uNight)*luma;
        if(p.z>.0){
          float k=smoothstep(.013,.215,p.z);
          vec3 land=a*vec3(.984,.844,.681);
          land*=mix(1.,.394,uDusk)*mix(1.,.19,uNight);
          sky=mix(sky,land,k*(1.-smoothstep(.003,.164,p.y)));
        }
        gl_FragColor=vec4(sky,1.);
        #include <colorspace_fragment>
      }`}));o.name="寒渊原",o.renderOrder=-50,o.frustumCulled=!1,m.add(o)}class ts{mirror;centre=new C(-2.82,1.03,2.265);bounds=new ft(this.centre,.65);cull=new et;clip=new Ae;mask;knock={value:new me(0,0,-8,0)};liquid;cloud;constructor(t,s,e,o,i){const a=this.liquid=s.getObjectByName("Broth");this.mirror=Ke(t,1.027),this.mirror.setSize(972,588),a.userData.touch="broth";const n=a.material;a.material=new B({uniforms:{...this.mirror.uniforms,uKnock:this.knock,uSecs:o.time,uDay:i.light},vertexShader:`varying vec3 vPlace;
        void main(){vec4 p=modelMatrix*vec4(position,1.);vPlace=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:Ye+`
        varying vec3 vPlace;
        uniform vec4 uKnock;
        uniform float uSecs,uDay;
        void main(){
          vec2 v=vPlace.xz-vec2(-2.82,2.265);
          float k=length(v);
          float t=uSecs;
          vec2 d=v-uKnock.xy;
          float age=t-uKnock.z;
          float wave=sin(length(d)*48.-age*14.)*exp(-8.*abs(length(d)-age*.49)-1.41*age);
          vec2 n=vec2(sin(v.y*35.+t*2.)+.78*sin(v.x*23.-t),cos(v.x*25.+v.y*14.-t*1.77));
          n*=.034+.036*smoothstep(.27,.61,k);
          n+=d/(.001+length(d))*.427*wave*uKnock.w;
          vec3 look=cameraPosition-vPlace;
          vec3 reflection=sampleMirror(vPlace,n,length(look),vec3(.53,.39,.21));
          float edge=smoothstep(.46,.625,k);
          float fresnel=pow(1.-max(0.,normalize(look).y),2.);
          vec3 amber=vec3(.314,.108,.033)*(1.-.829*edge);
          vec3 c=mix(amber,reflection,.414+fresnel*.41);
          c+=vec3(1.,.741,.31)*(.716*wave*wave+.38*edge);
          c*=.35+.65*uDay;
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}),n.dispose();const r=new tt,c=new N(1,1);r.setIndex(c.index);for(const g of["position","uv"])r.setAttribute(g,c.getAttribute(g));const u=R(92341);r.instanceCount=36;const l=new Ce(new Float32Array(Array.from({length:108},()=>u())),3);r.setAttribute("vStart",l);const p=new B({transparent:!0,depthWrite:!1,uniforms:{uSecs:o.time,uDay:i.light,uHand:o.source,uBreath:o.impulse},vertexShader:`
        varying vec2 vUV;varying float opacity;
        uniform float uSecs,uDay;
        uniform vec4 uHand; uniform vec3 uBreath;
        attribute vec3 vStart;
        void main(){
          float age=fract(vStart.r+uSecs*(.314+.185*vStart.g));
          float seed=83.*vStart.g+age*4.38;
          vec3 p=vec3(-2.82,1.044,2.265);
          float k=exp(-length(p-uHand.xyz)-1.84*(uSecs-uHand.w));
          p.x+=.386*(vStart.z-.5)+.113*sin(seed)+age*(.286+.156*sin(uSecs*1.291));
          p.z+=.512*(vStart.y-.5)+.072*cos(seed);
          p.y+=age*(1.027+vStart.z*.334);
          p+=uBreath*k*age;
          vec4 e=viewMatrix*vec4(p,1.);
          e.xy+=position.xy*vec2(.394,.643)*(.471+1.31*age);
          opacity=.171*uDay*smoothstep(0.,.188,age)*(1.-smoothstep(.371,1.,age));
          vUV=uv-.5;gl_Position=projectionMatrix*e;
        }`,fragmentShader:`
        varying vec2 vUV;varying float opacity;
        void main(){
          float g=1.-smoothstep(.01,.484,length(vUV));
          gl_FragColor=vec4(1.,.918,.769,opacity*g*g);
          #include <colorspace_fragment>
        }`});this.cloud=new D(r,p),this.cloud.frustumCulled=!1,this.cloud.name="浮烟",this.cloud.renderOrder=11,s.add(this.cloud),this.mask=[a,e,this.cloud,o.root]}hit(t,s,e){this.knock.value.set(t.x-this.centre.x,t.z-this.centre.z,s,e)}update(t,s,e){this.liquid.visible=this.cloud.visible=e>.081,!(!this.liquid.visible||s.position.y<1.046)&&(this.cull.setFromProjectionMatrix(this.clip.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),this.cull.intersectsSphere(this.bounds)&&this.mirror.update(t,s,this.mask))}dispose(){this.mirror.dispose()}}const ss=new C,ge=(m,t,s)=>[new A(m),new A(t),new A(s)],os=ge(14928301,9856850,4798259),is=ge(16773339,13607303,11713227),as=ge(12226151,8808025,4076339),ns=ge(16769716,16752724,9152728);function ee(m,t,s,e){const o=m.getObjectByName(t);if(!o)throw new Error("纸灯集缺少部件 "+t);const i=new W;return i.name=t+" · 悬点",i.position.copy(e),m.add(i),m.updateMatrixWorld(!0),i.attach(o),o.traverse(a=>{a instanceof D&&(a.userData.touch=s,a.userData.parentTouch=i)}),{mesh:o,mount:i}}class Ue{constructor(t,s,e,o,i,a,n,r,c,u,l,p){this.scene=s,this.air=o;const[g,h,y,M,x]=u;g.colorSpace=he,g.anisotropy=4,h.anisotropy=4,this.finish=new Zt(h,y,M),this.finish.apply(e,i,o,this.state),this.play=new Jt(t,p,e,x,this.state),this.guest=new $t(l,e,r,h),this.fallenFoot.scale.z*=.658,e.add(this.fallenFoot),this.soup=new ts(t,e,a,o,this.state),es(s,g,o,this.state),this.shade=s.children.find(f=>f instanceof st),this.sky=s.children.find(f=>f instanceof ne&&f.castShadow),this.fill=s.children.find(f=>f instanceof ne&&!f.castShadow),this.gong=ee(e,"Gong","gong",new C(2.624,3.288,-16.524)).mount,this.fallen=ee(e,"FallenLantern","fallen",new C(1.155,.264,2.174)).mount,this.tie=ee(e,"FloorCord","fallen",new C(1.155,.264,2.174)).mount;for(const f of[this.tie,this.fallen])f.traverse(S=>{S instanceof D&&S.material instanceof G&&this.groundLight.add(S.material)});r.set("gong",this.gong),r.set("fallen",this.fallen);const b=(f,S)=>{const d=e.getObjectByName(f);d&&(d.traverse(w=>{w instanceof D&&(w.userData.touch=S,w.userData.parentTouch=d)}),r.set(S,d))};b("Hemp","awning"),b("Broth","broth"),b("Stove","stove"),b("Swag","curtain"),b("BlankGate","gate"),b("PaperHorses","horses");for(const f of["Theatre","GongFrame","Festoon","GateLight","TheatreLantern"])b(f,f==="Theatre"?"curtain":f==="GongFrame"?"gongframe":"festoon");b("Screen","curtain");for(let f=0;f<10;f++)b("Awning"+f,"awning");for(const[f,S]of[["SaleDay",.45],["Bowls",.49],["PaperHorses",.53],["Wine",.569]]){const d=e.getObjectByName(f);d&&this.wares.push({target:d,position:d.position.clone(),edge:S})}const k=(f,S,d,w)=>{const v=new Pe(new it({map:c,color:16760185,transparent:!0,opacity:0,depthWrite:!1,blending:ve}));v.renderOrder=14,v.scale.setScalar(d*5.07),this.lampshades.push({sprite:v,home:f,mount:w,phase:S,offset:d}),this.scene.add(v)};n.forEach(([f,S,d,w],v)=>{const z=new C(f,S,d);if(v<8){const{mesh:T,mount:q}=ee(e,"FrontLantern0"+v,"cord",new C(f,w,d));this.lamps.push({mesh:T,mount:q,speed:new P,base:z,seed:3.79*v}),k(new C(0,S-w,0),v,.299,q),r.set("cord"+v,q)}else k(z,v,.279)}),k(new C,3,.306,this.fallen);for(const[f,S,d,w]of[[-2.374,2.92,.37,16],[2.162,2.97,.32,14],[.04,3.1,-5.24,21],[-1.7,3.17,-11.48,19],[1.17,3.36,-15.867,39],[1.155,.527,2.174,1.46],[-.91,3.292,9.11,23],[3.329,2.4,13.59,8],[-3.213,2.59,13.49,8],[-2.88,2.673,-16.28,16.9]]){const v=new ot(16759669,0,w>10?9.83:3.32,1.793);v.position.set(f,S,d),v.userData.lit=w,this.fire.push(v),s.add(v)}this.intro(1.51)}state={dusk:{value:0},night:{value:0},light:{value:1},last:{value:-9}};gong;lamps=[];fallen;tie;groundLight=new Set;axle=new C(.942967,.080708,-.32299).normalize();zenith=new C(0,1,0);spin=new dt;fallenFoot=De(.628,.694);guest;play;lampshades=[];wares=[];fire=[];falling=new P;speed=new P;finish;soup;shade;sky;fill;now=0;phase=0;from=new P;cue=[];stirring=0;gateTurn=!1;focus=new C(2.624,2.286,-16.524);pos=new C;static async make(t,s,e,o,i,a,n,r,c,u,l){const p=await Promise.all(["/wenjian-play/sets/youjuan/waste.webp","/wenjian-play/sets/youjuan/pulp.webp","/wenjian-play/textures/s2c2_rammed_earth_albedo.webp","/wenjian-play/textures/s2c2_rammed_earth_normal.webp","/wenjian-play/story/environments/ch1_phase1.webp"].map(g=>new ce().loadAsync(g)));return new Ue(t,s,e,o,i,a,n,r,c,p,u,l)}intro(t=.29){this.line([["他们看不见我。","问剑"],["因为这幅画上，没有他这一笔。"]],t)}get time(){return this.now}get verse(){return this.cue.find(t=>this.now>=t.at&&this.now<t.until)}get glow(){return .073+.044*(1-this.state.light.value)}line(t,s=.13){let e=this.now+s;this.cue=t.map(([o,i])=>{const a={words:o,speaker:i,at:e,until:e+Math.max(2.21,.952+o.length*.166)};return e=a.until+.18,a})}advance(t){this.now-this.state.last.value<.776||(this.phase=(this.phase+1)%3,this.phase||this.play.reset(),this.state.last.value=this.now,this.from.set(this.state.dusk.value,this.state.night.value),this.air.disturb(this.focus,new P(-.89,-.83),t),this.phase===1?this.line([["什么锣。","问剑"],["巷尾的更夫说，班主敲三下，镇子就过一天。"],["他不打，镇子就停在昨天。"]],.43):this.phase===2?this.line([["这位客官，是要站着看，还是要入戏？","孟玉箫"]],.636):this.line([["这座镇子只有一天。"],["太阳升到正中，再落回原处。"]],.71))}ring(t){this.now-this.state.last.value<.78||(this.advance(.817),this.speed.x+=1.126,t.hit("gong",.864,.21))}interact(t,s,e,o,i,a,n,r){const c=2*a.x/innerWidth-1;if(t==="notice")this.guest.invite(this.now,o,i,e.x,a.first,n),a.first&&(r.hit("paper",i,c),this.line([["纸人双手递来一张戏单。"],["该写戏名的地方，一片空白。"]]));else if(t==="gong"||t==="gongframe"){a.first&&this.now-this.state.last.value>.78&&(this.advance(i+.19),r.hit("gong",i*1.29,c));const u=F.clamp(3.31-e.y,.16,1.25);this.speed.x+=i*u*(a.first?1.93:o.y*1.63),this.speed.y+=i*((e.x-this.focus.x)*.77+o.x*.52),this.speed.clampLength(0,2.1)}else if(t==="cord"||t==="festoon"){for(const u of this.lamps){const l=(s===u.mount?1:Math.exp(-1.43*e.distanceTo(u.base)))*i;u.speed.x+=(o.y+.23)*l*3.22,u.speed.y+=(o.x+.531)*l*3.51,u.speed.clampLength(0,2.19)}a.first&&r.hit("lamp",i,c)}else if(t==="fallen")this.falling.x+=i*(o.x+.47)*1.73,this.falling.y+=i*(o.y-.294)*1.91,this.falling.clampLength(0,1.33),a.first&&(this.line([["今夜封镇。","孟玉箫"],["你想看什么，我给你演什么——","孟玉箫"],["总得有人看。","孟玉箫"]]),r.hit("paper",i,c));else if(t==="broth"||t==="stove")this.soup.hit(e,this.now,i),a.first&&(r.hit("water",i,c),this.phase===0&&(n.frame([[-.611,2.495,3.566],[-2.823,1.01,2.256],35.9],!1),this.line([["这座镇子只有一天。"],["太阳升到正中，再落回原处。"]])));else if(t==="gate"||t==="curtain"||t==="horses"||t==="awning")a.first&&(r.hit(t==="curtain"?"show":"paper",i,c),t==="curtain"&&(this.play.call(e,i),this.line([["画布上的红衣人，戴着和他一样的斗笠。"],["这位客官，是要站着看，还是要入戏？","孟玉箫"]],.86),n.frame([[.265,1.763,-12.22],[-.271,2.692,-19.21],37.6],!1)),t==="gate"&&(this.gateTurn=!this.gateTurn,this.line([["他们看不见我。","问剑"],["因为这幅画上，没有他这一笔。"]]),this.gateTurn&&n.frame([[-.858,1.413,5.61],[.413,3.994,14.21],51.7],!1)),t==="horses"&&(this.stirring=this.now,this.line([["这座镇子只有一天。"]])));else return!1;return this.air.disturb(e,o,i),!0}update(t,s){const e=this.now+=t,{dusk:o,night:i,light:a,last:n}=this.state,r=e-n.value,c=F.smootherstep(r,.051,1.871);o.value=F.lerp(this.from.x,this.phase===0?0:1,c),i.value=F.lerp(this.from.y,this.phase===2?1:0,c),a.value=1-.714*o.value-.286*i.value;const u=o.value,l=i.value,p=(d,w)=>d.copy(w[0]).lerp(w[1],u).lerp(w[2],l),g=this.scene.fog;p(g.color,os),g.density=.0265-.005*u+.006*l,p(this.shade.color,is),p(this.shade.groundColor,as),p(this.sky.color,ns),this.sky.intensity=3.012-2.077*u-.795*l,this.shade.intensity=.896-.573*u-.119*l,this.fill.intensity=.295-.161*u-.064*l,this.scene.environmentIntensity=.169-.08*u-.036*l;const h=1-a.value,y=F.smootherstep(l,.012,.965);for(const[d,w]of this.fire.entries())w.intensity=w.userData.lit*h*(1+.05*Math.sin(e*2.92+4.9*d)+.034*Math.cos(e*6.3+d)),d===5&&(w.intensity*=y,w.position.x=this.fallen.position.x,w.position.z=this.fallen.position.z);const M=(d,w,v,z,T,q)=>{const _=d.rotation,j=Math.exp(-z*t);w.x=(w.x+(T-_.x*v)*t)*j,w.y=(w.y+(q-_.z*v)*t)*j,_.x=F.clamp(_.x+w.x*t,-.497,.497),_.z=F.clamp(_.z+w.y*t,-.439,.439)};M(this.gong,this.speed,28,1.986,0,0);for(const d of this.lamps){const w=.528*Math.sin(1.49*e+.519*d.base.x)+.292*Math.cos(e*.762+d.seed),v=r-d.base.distanceTo(this.focus)*.094,z=v>0?5.53*Math.sin(9.17*v)*Math.exp(-3.4*v):0;M(d.mount,d.speed,19.12,1.491,.364*Math.sin(d.seed+e*1.72),w+z),d.mount.rotation.y=.086*Math.sin(d.seed+e*.627)}const x=this.fallen.position,b=Math.exp(-t*2.52);this.falling.x=(this.falling.x+(1.155-x.x)*t*3.9)*b,this.falling.y=(this.falling.y+(2.174-x.z)*t*3.9)*b,x.x+=t*this.falling.x,x.z+=t*this.falling.y;const k=(x.x-1.155)*.85,f=((x.z-2.174)*.946+(x.x-1.155)*.324)/.256;this.fallen.quaternion.setFromAxisAngle(this.zenith,k).multiply(this.spin.setFromAxisAngle(this.axle,f)),this.tie.position.copy(x),this.tie.rotation.y=k,this.fallen.visible=this.tie.visible=y>.001;for(const d of this.groundLight)d.opacity=y;this.fallenFoot.material.uniforms.uOpacity.value=.694*y,this.fallenFoot.visible=this.fallen.visible,this.fallenFoot.position.copy(x),this.fallenFoot.position.y=.013,this.fallenFoot.rotation.y=k+.33,this.guest.update(e,t,l,this.phase===2,s),this.play.update(t,s);for(const d of this.lampshades){const w=d.mount===this.fallen;d.sprite.visible=!w||this.fallen.visible;const v=ss.copy(d.home);d.mount&&d.mount.localToWorld(v),d.sprite.position.copy(this.pos.copy(s.position).sub(v).setLength(d.offset)).add(v),d.sprite.material.opacity=(w?y:h)*(.318+.043*Math.sin(e*4+d.phase))}const S=F.smoothstep(u,.123,.871);for(const{target:d,position:w,edge:v}of this.wares){const z=Math.abs(S-v);d.visible=S<v,d.visible&&(d.position.y=w.y+.042*Math.exp(-5.94*(e-this.stirring))*Math.sin(16*(e-this.stirring)),d.position.z=w.z+(1-F.smoothstep(z,0,.216))*.079)}this.soup.update(this.scene,s,Math.max(0,1-1.182*u))}dispose(){this.play.dispose(),this.soup.dispose(),this.finish.dispose()}}const Ie={market:{height:.033,size:[52,7.616],sky:3758172,deep:729898,sun:16758123,chop:1.05},peak:{height:.037,size:[9.115,9.115],sky:14080183,deep:2182471,sun:16772030,chop:.44},river:{height:.03,size:[119,119],sky:14268059,deep:4215888,sun:16759412,chop:1.33},isle:{height:-.396,size:[126,126],sky:14476501,deep:4817011,sun:16772564,chop:.94}},Se=7,rs=lt+Ye+`
  uniform float uT;
  uniform vec3 uDeep,uSky,uGlint,uSun;
  uniform int uKind;
  uniform vec4 uHits[7];
  uniform vec2 uDirs[7];
  varying vec3 vWorld;
  uniform sampler2D uBounce;
  float ring(vec2 local,vec2 dir,float age,float amp){
    vec2 origin=dir*min(.45,age*.456);
    vec2 q=local-origin;
    float r=length(q);
    float band=r-age*(.94+.32*amp);
    float lead=1.-smoothstep(.07,.49,abs(band));
    float asym=1.+.31*dot(q/max(.001,r),dir);
    return sin(band*29.-age*1.6)*lead*asym*amp*exp(-1.32*age)/(1.+.5*r);
  }
  void main(){
    vec2 p=vWorld.xz;
    vec3 view=normalize(cameraPosition-vWorld);
    float dist=length(cameraPosition-vWorld);
    vec4 longWave;
    vec4 capillary;
    vec2 slip=vec2(.041,-.073)*uT;
    vec2 slope=waveSlope(p + slip, .45,longWave);
    slope=.68*slope+.48*waveSlope(mat2(.72,-.82,.82,.72)*p*.724 - slip*.69, .34,capillary);
    slope+=.046*vec2(sin(1.71*p.x+uT*.8+p.y),cos(p.y*2.12+p.x+uT*1.13));
    float ripple=0.;
    for (int i=0;i<7;i++){
      float age=uT-uHits[i].z;
      if(age<3.1 && age>=.0){
        vec2 q=p-uHits[i].xy;
        float v=ring(q,uDirs[i],age,uHits[i].w);
        slope+=.208*q/max(.01,length(q))*v;
        ripple+=abs(v);
      }
    }
    float distanceFade=1.-smoothstep(4.,65.,dist);
    vec3 n=normalize(vec3(-slope.x*.8,1.,-slope.y*.8));
    float fresnel=.13+.75*pow(1.-max(.0,dot(view,n)),3.8);
    vec3 reflection=sampleMirror(vWorld,slope*(.8+.84*distanceFade),dist,uSky);
    float f=smoothstep(.07,.55,longWave.g*.56+.25);
    vec3 body=mix(uDeep,uSky,.05+.13*f);
    vec3 col=mix(body,reflection,max(fresnel,.27));
    vec3 halfV=normalize(view+uSun);
    float ndoth=clamp(dot(n,halfV),.0,1.);
    float variance=dot(fwidth(n),fwidth(n));
    float rough=.004+.36*min(.04,variance);
    float spot=rough/(3.14159*pow(max(.001,ndoth*ndoth*(rough-1.)+1.),2.));
    col+=.045*uGlint*min(5.,spot)*(.31+.69*distanceFade);
    if (uKind==0) {
      // Tidal gaps between the granite parapets. Bounce responds to real lamp positions.
      vec4 field=texture2D(uBounce,p*vec2(1.,-1.)/52.+.5);
      vec3 lit=field.rgb*field.rgb;
      float shimmer=clamp(.31+slope.y*4.16+longWave.z*1.8,0.,1.);
      float lamps=exp(-pow(abs(abs(p.x+slope.x*3.15)-3.195),1.5)*1.8);
      col=mix(uDeep,reflection,clamp(.63+.24*fresnel,.0,.95))+lit*(.24+.82*shimmer);
      col+=vec3(1.,.54,.145)*lamps*.34*shimmer;
    } else if(uKind==1){
      vec2 q=p/4.56;
      // Inlaid, submerged Taiji. The division line follows two tangent arcs.
      q+=slope*.063;
      float base=length(q);
      float d=abs(length(q-vec2(0.,q.y<0.?-.5:.5))-.5);
      float fillet=1.-smoothstep(.016,.031,d);
      float bead=min(length(q-vec2(0.,.5)),length(q+vec2(0.,.5)));
      float dash=1.-smoothstep(.10,.12,bead);
      float gold=max(dash,fillet*step(.0,q.x*sign(q.y)));
      vec3 pool=mix(uDeep,vec3(.10,.22,.174),smoothstep(-.1,.1,q.x+.27*sin(q.y*3.14)));
      col=mix(pool,reflection,.19+fresnel*.32);
      col+=vec3(.76,.48,.12)*gold*(1.-smoothstep(.98,1.,base));
      col+=vec3(.41,.28,.08)*(1.-smoothstep(.004,.012,abs(base-.955)));
    } else if(uKind==2){
      float track=exp(-.33*pow(abs(p.x-3.47+p.y*.026+2.*slope.x),2.));
      col+=uGlint*track*max(0.,.05+3.6*slope.y+2.6*longWave.z)*.93;
    }
    col+=uGlint*.246*ripple;
    col=mix(col,uSky,smoothstep(26.,53.,dist));
    gl_FragColor=vec4(col,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;class Be{mesh;mirror;field;impacts=Array.from({length:Se},()=>new me(0,0,-10,0));directions=Array.from({length:Se},()=>new P);cursor=0;cull=new et;clip=new Ae;bounds=new de;level;t=0;static create(t,s,e,o){return s in Ie?new Be(t,s,e,o):null}constructor(t,s,e,o){const i=Ie[s];this.level=i.height,this.mirror=Ke(t,i.height),this.field=rt(t,384);const a=new B({uniforms:{...this.mirror.uniforms,uWaves:{value:this.field.tex},uChop:{value:i.chop},uBounce:{value:e},uHits:{value:this.impacts},uDirs:{value:this.directions},uT:{value:0},uDeep:{value:new A(i.deep)},uSky:{value:new A(i.sky)},uGlint:{value:new A(i.sun)},uKind:{value:["market","peak","river","isle"].indexOf(s)},uSun:{value:new C(...o).normalize()}},vertexShader:`varying vec3 vWorld;
      void main(){
        vWorld=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
      }`,fragmentShader:rs});this.mesh=new D(s==="peak"?new mt(i.size[0]*.5,144):new N(...i.size),a),this.mesh.name="流水",this.mesh.userData.touch="water",this.mesh.rotation.x=-Math.PI/2,this.mesh.position.y=this.level,this.bounds.setFromObject(this.mesh)}hit(t,s,e){this.impacts[this.cursor].set(t.x,t.z,this.t,e),this.directions[this.cursor].copy(s),this.cursor=(this.cursor+1)%Se}waveHeight(t){let s=.008*Math.sin(this.t*2.7+t.x*1.43)+.004*Math.sin(this.t*4.08+t.z*3.14);for(const e of this.impacts){const o=this.t-e.z;if(o>3.1)continue;const a=Math.hypot(t.x-e.x,t.z-e.y)-o*(.94+.32*e.w);s+=e.w*.064*Math.sin(a*26)*Math.exp(-1.12*o-13*a*a)}return s}resize(t,s){this.mirror.setSize(t,s)}update(t,s,e,o){this.t=t,this.mesh.material.uniforms.uT.value=t,this.cull.setFromProjectionMatrix(this.clip.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.cull.intersectsBox(this.bounds)&&(this.field.update(t),this.mirror.update(s,e,[this.mesh,...o]))}dispose(){this.field.dispose(),this.mirror.dispose()}}function ls(m){const t=new Map;m.traverse(o=>{if(!(o instanceof D))return;const i=o.material?.name||o.name;t.has(i)||t.set(i,o)});const s=new W;s.name="城外",m.add(s);function e(o,i,a,n,r,c,u=1){const l=[...t.entries()].find(([x])=>x.includes(o))?.[1];if(!l)return;const p=l.clone(!1);p.position.set(0,0,0),p.quaternion.identity(),p.updateMatrixWorld(!0);const g=new de().setFromObject(p),h=g.getCenter(new C),y=g.max.y-g.min.y;if(y<.001)return;p.position.set(-h.x,-g.min.y,-h.z);const M=new W;if(M.add(p),M.name="街景_"+o,M.position.set(i,a,n),M.rotation.y=c,M.scale.set(u*r/y,r/y,r/y),s.add(M),o==="海礁"||o==="军帐"||o==="夜市铺面"||o==="夜市牌楼"){const x=g.getSize(new C).multiplyScalar(r/y),b=x.x*.83*u,k=x.z*.95,f=new D(new N(Math.max(1,b),Math.max(1,k)),new B({vertexShader:"varying vec2 c;void main(){c=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 c;void main(){float k=1.-smoothstep(.18,1.,length(c));gl_FragColor=vec4(.013,.009,.007,.56*k);}",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));f.rotation.x=-Math.PI*.5,f.rotation.z=c,f.position.set(i,.014,n),a>-.7&&Math.abs(i)<21&&Math.abs(n)<21&&s.add(f)}}return e}function te(m,t,s,e){if(!m.length)return;const o=at(m,!1);m.forEach(a=>a.dispose());const i=new D(o,t);return i.name=s,e.add(i),i}function cs(m,t,s){const e=[],o=[],i=[],a=[],n=R(93),r=new C,c=new A;for(const[p,g,h,y]of t){const M=new C(...p),x=new C(...g),b=f=>M.clone().lerp(x,f).add(new C(0,-4*y*f*(1-f),0)),k=new vt(Array.from({length:19},(f,S)=>b(S/18)));o.push(new gt(k,26,.014,6,!1));for(let f=0;f<h;f++){const S=b((f+.58)/(h+.16)),d=.97+n()*.25,w=(f%3===1?.174:.148)*d,v=new yt([new P(w*.59,-.232),new P(w*.853,-.191),new P(w,-.121),new P(w*1.03,.016),new P(w,.109),new P(w*.84,.188),new P(w*.57,.221)],24);v.scale(1,d,1);const z=[];for(let T=0;T<v.attributes.position.count;T++){r.fromBufferAttribute(v.attributes.position,T);const q=Math.abs(Math.cos(12*Math.atan2(r.x,r.z))),_=Math.pow(Math.max(.07,1-Math.abs(r.y)*3.05),.48);c.setRGB(1,f%5===0?.25:.606,f%5===0?.09:.228).multiplyScalar((.44+.59*_)*(.74+.26*q)),z.push(c.r,c.g,c.b)}v.setAttribute("color",new J(z,3)),v.translate(S.x,S.y-.351,S.z),e.push(v);for(const T of[S.y-.352-.224*d,S.y-.351+.218*d])i.push(new ye(w*.666,w*.69,.041,14).translate(S.x,T,S.z));o.push(new ye(.009,.009,.159,6).translate(S.x,S.y-.067,S.z)),a.push(new ye(.008,.029,.235,6).translate(S.x,S.y-.474-.22*d,S.z))}}const u=new Xe({vertexColors:!0,side:O}),l=te(e,u,"绢灯",m);l&&(l.userData.touch="lamp"),te(o,new G({color:3678230,roughness:.88}),"系绳",m),te(i,new G({color:5583905,metalness:.42,roughness:.46}),"铜盖",m),te(a,new G({color:9844e3,roughness:.78}),"灯穗",m);for(const p of m.children){if(!(p instanceof D))continue;const g=p.material,h=p.name==="灯穗"?1.26:p.name==="系绳"?.42:1;g.onBeforeCompile=y=>{y.uniforms.wWind=s.time,y.uniforms.wStrength={value:h},y.vertexShader=`uniform float wWind,wStrength;
`+y.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float phase=wWind*1.61+position.x*.84+position.z*.56;
        transformed.x+=.034*wStrength*(sin(phase)+.31*cos(1.67*phase));
        transformed.z+=.019*wStrength*cos(1.19*phase);`)}}}function hs(m,t,s){const e=t.key,o=ls(m);if(e==="market"){for(const a of[-1,1]){for(const[n,r]of[7.9,13.8,19.5].entries())o("夜市铺面",a*(11.84+.56*Math.sin(r)),.002,r,4.09+n%2*.48,-a*1.45);for(const n of[-.31,8.41,16.44,22.35])o("夜市铺面",a*22.21,0,n,5.27,-a*1.54);o("画院主殿",a*12.14,-.08,27.21,8.2,Math.PI+a*.42)}o("夜市牌楼",0,.003,20.1,6.9,Math.PI),o("画院主殿",0,-.08,32.75,11.5,Math.PI),o("临水灯架",.55,0,15.31,4.08,Math.PI);const i=new W;i.name="灯河",m.add(i),cs(i,[[[-13.45,4.49,-5.4],[-2.51,4.43,-11.49],9,1.14],[[2.63,4.55,-11.46],[13.41,4.41,-5.4],9,1.25],[[-9.6,4.31,10.38],[-.36,4.83,20.18],10,1.14],[[9.6,4.31,10.38],[.36,4.83,20.18],10,1.29],[[-10.6,4.062,15.33],[10.6,4.062,15.33],18,.68]],s)}if(e==="pass"){for(const i of[-1,1]){for(const[a,n]of[1.24,7.35,16.2,23.26].entries())o("海礁",i*(21.82+a%2*3.8),-2.34,n,6.29+2.5*Math.sin(n*.593),a*.67+i,1.63);for(const[a,n]of[-4.18,4.84,12.72].entries())o("军帐",i*(14.1+1.74*Math.sin(n)),.008,n,3.26+.44*a,-i*1.14);o("烽燧台",i*6.8,0,11.82,3.76,-.18*i),o("军帐",i*9.42,0,16.36,3.55,-2.64*i),o("战鼓",i*11.45,0,10.34,1.63,-1.21*i),o("瓮城",i*16.66,-.25,29.37,7.62,-2.76*i);for(let a=0;a<3;a++)o("城墙模块",i*(3.27+5.92*a),0,23.01,4.97-.42*a,Math.PI+i*.036)}o("城楼",0,-.32,26.16,9.65,Math.PI)}if(e==="isle"){for(const i of[-1,1]){for(let a=0;a<5;a++)o("海礁",i*(23.9+Math.sin(a*1.42)*3.51),-1.54,15+6.71*a,4.7+2.48*Math.sin(a*2.18+i),a*2.7,1.37);o("海礁",i*15.63,-1.21,34.04,7.33,1.02,1.23),o("海礁",i*10.23,-1.653,38.4,6.82,1.26,2.41)}o("渡口栈桥",-15.16,-.466,21.3,3.44,-.42),o("画院主殿",-16.58,2.89,37.23,8.25,2.58),o("画院主殿",21.27,2.55,31.98,6.58,-2.55),o("小渔舟",5.19,-.57,29.4,1.74,.42),o("小渔舟",-9.11,-.59,25.56,1.47,-.16)}}function ps(m,t){const s=new W,e=new N(1,1),o=`
    varying vec2 vUV;
    void main(){
      vUV=uv;
      vec4 eye=modelViewMatrix*vec4(0.,0.,0.,1.);
      vec3 s=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),1.);
      eye.xy+=position.xy*s.xy;
      gl_Position=projectionMatrix*eye;
    }`,i=`
    varying vec2 vUV;uniform float t,phase;
    float hash(vec2 p){return fract(sin(dot(p,vec2(21.17,63.37)))*7423.117);}
    float n(vec2 p){
      vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
    }
    float fbm(vec2 q){return n(q)*.61+n(q*2.07+.7)*.26+n(q*4.2+1.3)*.13;}
  `;return m.forEach(([a,n,r],c)=>{const u={t,phase:{value:c*1.78}},l=new B({uniforms:u,vertexShader:o,transparent:!0,depthWrite:!1,blending:ve,fragmentShader:i+`
      void main(){
        vec2 p=vec2(vUV.x-.5,vUV.y);
        float h=t*1.75+phase;
        float q=fbm(vec2(p.x*5.,p.y*3.36-2.51*h));
        p.x+=p.y*(.11*sin(p.y*9.-h*4.5)+.135*(q-.14));
        float core=smoothstep(.0,.164,p.y)*(1.-smoothstep(.48,.98,p.y+abs(p.x)*1.62+(q-.52)*.64));
        float taper=1.-smoothstep(.1,.43,abs(vUV.x-.5));
        float halo=clamp(1.-length(vec2(vUV.x-.5,(p.y-.27)*.72))*2.3,0.,1.);
        vec3 c=mix(vec3(.93,.091,.013),vec3(1.9,.92,.186),core*(.41+.59*q));
        gl_FragColor=vec4(c,(core*1.61+.18*halo)*taper);
        #include <colorspace_fragment>
      }`}),p=new D(e,l);p.position.set(a,n+.22,r),p.scale.set(1.21,1.73,1.21),p.renderOrder=12;const g=new B({uniforms:u,vertexShader:o,transparent:!0,depthWrite:!1,fragmentShader:i+`
        void main(){
          float h=t*.598+phase;
          vec2 p=vec2(vUV.x-.49,vUV.y);
          float r=fbm(vec2(p.x*4.,p.y*4.1-h));
          float width=.047+p.y*.31;
          float k=abs(p.x+p.y*.196+(r-.5)*.26+.064*p.y*cos(h*2.91+p.y*9.02));
          float alpha=(1.-smoothstep(.0,width,k))*smoothstep(.01,.146,p.y)*(1.-smoothstep(.23,.91,p.y));
          gl_FragColor=vec4(mix(vec3(.076,.062,.053),vec3(.43,.306,.18),r),alpha*(.21+.29*r));
          #include <colorspace_fragment>
        }`}),h=new D(e,g);h.position.set(a,n+2.181,r),h.scale.set(3.26,4.938,3.26),h.renderOrder=9,p.frustumCulled=h.frustumCulled=!1,s.add(h,p)}),s}class us{constructor(t){this.leaf=t,this.root.name="岚气",this.seed=R(391+t.key.length*27),this.motes()}root=new W;time={value:0};source={value:new me(0,0,0,-21)};impulse={value:new C};buffets=new P;seed;drift=.34;home=new C;disturb(t,s,e){this.source.value.set(t.x,t.y,t.z,this.time.value),this.impulse.value.set(s.x*e,e,s.y*e),this.buffets.x+=e*(s.x||.24)*1.2,this.buffets.y+=e*.91}tick(t,s){return this.time.value=t,this.buffets.multiplyScalar(Math.exp(-s*1.21)),this.drift=.33+.23*Math.sin(t*.94)+.15*Math.sin(t*.62+1.55)+this.buffets.x,this.drift}motes(){const t=this.leaf.key,s=t==="snow",e=t==="river"||t==="pass",o=t==="market"||t==="shop"||t==="town",i=s?1340:t==="pass"?103:e?171:o?128:78,a=[],n=[];this.home.set(...this.leaf.hero);const r=this.seed;for(let g=0;g<i;g++)a.push(r()-.5,r(),r()-.5),n.push(r(),r(),r());const c=new tt,u=new N(1,1);c.index=u.index;for(const g of["position","uv"])c.setAttribute(g,u.attributes[g]);c.setAttribute("start",new Ce(new Float32Array(a),3)),c.setAttribute("aux",new Ce(new Float32Array(n),3)),c.instanceCount=i;const l=new B({uniforms:{uT:this.time,uOrigin:this.source,uImpulse:this.impulse,uSize:{value:s?.038:e?.086:o?.035:.049},uCentre:{value:this.home},uRate:{value:s?.079:e?.067:o?-.067:.032},uReach:{value:o?15:26},uH:{value:t==="shop"?5.17:9.7},uTint:{value:new A(s?16774883:e?12406300:o?16761958:16772533)}},defines:{FROST:s?1:0,AUTUMN:e?1:0,FIREFLY:o?1:0},depthWrite:!1,transparent:!0,side:O,blending:o?ve:wt,vertexShader:`
        uniform float uT,uRate,uSize,uReach,uH;
        uniform vec4 uOrigin;
        uniform vec3 uImpulse,uCentre;
        attribute vec3 start,aux;
        varying vec2 vUV;varying float vLight,vAlpha;
        void main(){
          float t=uT*.86+aux.z*6.2832;
          vec3 p=vec3(start.x*uReach,fract(start.y-uT*uRate*(.61+.74*aux.y))*uH,start.z*uReach)+vec3(uCentre.x,0.,uCentre.z);
          p.x+=sin(t*.61+4.*aux.y)*.82+sin(t*1.21+p.y)*.34;
          p.z+=cos(t*.82+start.y)*.54;
          #if FIREFLY==1
            p.y+=.26*sin(t*1.89);
          #endif
          float age=max(0.,uT-uOrigin.w);
          vec3 gap=p-uOrigin.xyz;
          float power=exp(-.42*length(gap)-.64*age)*smoothstep(.0,.29,age);
          p+=(uImpulse*2.21+vec3(gap.x,.43,gap.z)*1.23)*power;
          vec4 eye=modelViewMatrix*vec4(p,1.);
          float a=t*(1.+aux.x*1.88)+aux.x*3.6;
          vec2 xy=position.xy;
          #if AUTUMN==1
            xy.y*=.34+.5*abs(cos(2.1*t)); xy.x*=.77+.4*aux.y;
          #endif
          xy=mat2(cos(a),sin(a),-sin(a),cos(a))*xy;
          eye.xy+=xy*uSize*(.66+1.17*aux.x);
          vLight=aux.x+(1.-aux.x)*(.42+.41*sin(t*2.8));
          vAlpha=smoothstep(.8,2.9,-eye.z)*(1.-smoothstep(14.,31.,-eye.z))*smoothstep(.02,.43,p.y)*(1.-smoothstep(uH-.76,uH,p.y));
          vUV=uv-.5;
          gl_Position=projectionMatrix*eye;
        }`,fragmentShader:`
        varying vec2 vUV;varying float vLight,vAlpha;
        uniform vec3 uTint;
        void main(){
          float shape=length(vUV);
          float opacity=1.-smoothstep(.065,.47,shape);
          vec3 colour=uTint;
          #if AUTUMN==1
            float a=atan(vUV.y,vUV.x);
            float edge=.22+.102*cos(a*5.)+.036*cos(a*10.)+.09*sin(a)+.036*sin(2.*a);
            opacity=1.-smoothstep(edge-.035,edge+.008,shape);
            colour=mix(uTint,vec3(.96,.53,.062),vLight*.73);
          #elif FIREFLY==1
            opacity=.31*opacity+.84*(1.-smoothstep(.026,.17,shape));
            colour*=1.4;
          #endif
          gl_FragColor=vec4(colour,opacity*vAlpha*(.44+.53*vLight));
          #include <colorspace_fragment>
        }`}),p=new D(c,l);p.name="流光",p.renderOrder=18,p.frustumCulled=!1,this.root.add(p)}grove(t){const s=R(873),e=[],o=[],i=[],a=(h,y,M,x)=>(e.push(h,y,M),o.push(x.r,x.g,x.b),e.length/3-1),n=new A(4613969),r=new A(15199459),c=new A(1387813);for(let h=0;h<18;h++){const y=h/18,M=.0066*(1-.64*y),x=9;for(const[b,k,f]of[[0,1,.19],[.004,1.1,.37],[.006,1,.24],[.054,.958,.051],[.056,1.13,.135]]){const S=e.length/3;for(let d=0;d<x;d++){const w=d/x*2*Math.PI,v=n.clone().lerp(c,.53-.27*Math.sin(w)).lerp(r,f),z=a((y+b)**2*.114+Math.sin(w)*M*k,y+b,Math.cos(w)*M*k,v);if(b!==0){const T=S+(d+1)%x;i.push(z-x,T-x,T,T,z,z-x)}}}if(!(h<7))for(let b=0;b<(h>10?2:1);b++){const k=2.38*h+Math.PI*b,f=.065+.14*s(),S=new C(y*y*.114,y+.01,0);let d;for(let w=0;w<7;w++){const v=w/6,z=S.clone().add(new C(Math.cos(k)*v*f,.058*v-.092*v*v,Math.sin(k)*v*f)),T=a(z.x,z.y,z.z,c);if(a(z.x,z.y+.0031,z.z,n),d!==void 0&&i.push(d,T,T+1,d,T+1,d+1),d=T,!!w)for(const q of[-1,1]){const _=k+q*(.54+s()*.76),j=Math.cos(_),U=Math.sin(_),I=.027+.044*s(),Q=n.clone().lerp(c,s()*.42),Le=s()<.272?r:Q.clone().lerp(r,.112),L=a(z.x,z.y,z.z,Q);a(z.x+j*I*.43-U*.008,z.y+.004,z.z+U*I*.43+j*.008,Q),a(z.x+j*I*.49,z.y+.008,z.z+U*I*.49,Le),a(z.x+j*I*.43+U*.007,z.y+.003,z.z+U*I*.43-j*.007,Le),a(z.x+j*I,z.y-.023-s()*.022,z.z+U*I,Q),i.push(L,L+1,L+2,L,L+2,L+3,L+1,L+4,L+2,L+2,L+4,L+3)}}}}const u=new Je;u.setAttribute("position",new J(e,3)),u.setAttribute("color",new J(o,3)),u.setIndex(i),u.computeVertexNormals();const l=new G({side:O,roughness:.81,vertexColors:!0,transparent:!0,forceSinglePass:!0});l.onBeforeCompile=h=>{h.uniforms.uTime=this.time,h.fragmentShader=`varying float clearVeil;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
        float clearAlpha=clearVeil*smoothstep(2.7,5.35,length(vViewPosition));
        if(clearAlpha<.012)discard;
        diffuseColor.a*=clearAlpha;
        #include <opaque_fragment>`),h.vertexShader=`varying float clearVeil; uniform float uTime;
`+h.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec2 root=(modelMatrix*instanceMatrix[3]).xz;
        vec2 hall=vec2(4.,-5.22);
        vec2 arm=cameraPosition.xz-hall;
        float d=dot(root-hall,arm)/max(1.,dot(arm,arm));
        float edge=distance(root,hall+arm*clamp(d,0.,1.));
        clearVeil=smoothstep(2.75,5.,distance(cameraPosition.xz,root))*
             mix(1.,smoothstep(2.8,5.5,edge),smoothstep(.03,.29,d));
        float phase=instanceMatrix[3].x*.8+instanceMatrix[3].z*.42;
        transformed.x+=position.y*position.y*(.018*sin(uTime+phase)+.006*sin(uTime*2.4+phase*1.8));
        transformed.z+=position.y*.004*sin(uTime*2.+phase*1.3);`)};const p=new ae(u,l,t.length),g=new xt;t.forEach(([h,y,M,x,b],k)=>{g.position.set(h,y,M),g.rotation.set(0,b,0),g.scale.set(x,x,x),g.updateMatrix(),p.setMatrixAt(k,g.matrix)}),p.name="积雪幽篁",p.castShadow=!0,p.receiveShadow=!0,this.root.add(p)}}function fs(){const m=R(1117),t=256,s=new Uint8Array(t*t);for(let o=0;o<s.length;o++)s[o]=Math.floor(255*m());const e=new pe(s,t,t,Te);return e.wrapS=e.wrapT=ue,e.generateMipmaps=!0,e.minFilter=fe,e.magFilter=E,e.needsUpdate=!0,e}function se(m,t,s){const e=m.onBeforeCompile,o=m.customProgramCacheKey();m.onBeforeCompile=function(i,a){e.call(this,i,a),s(i)},m.customProgramCacheKey=()=>o+"-"+t}class Ve{marks={value:new me(0,0,-100,0)};life={value:1};grain=fs();set=new Set;field;s;wind;constructor(t,s,e){this.s=t,this.wind=s,this.field=e}static async prepare(t){if(t.key!=="peak")return[];const s=new ce,e=await Promise.all(["arenaAlbedo","arenaNormal"].map(o=>ct(o)?.clone()??s.loadAsync(ht[o])));for(const o of e)o.wrapS=o.wrapT=bt,o.center.set(.5,.5),o.repeat.set(2.176,2.176),o.flipY=!1;return e[0].colorSpace=he,e}finish(t,s){const e=this.grain;t.updateMatrixWorld(!0),t.traverse(o=>{if(!(o instanceof D)||!(o.material instanceof G))return;/MoonCourt|SnowHills/.test(o.name+" "+o.parent?.name)&&(o.material=o.material.clone());const i=o.material,a=o.name+" "+(o.parent?.name??"")+" "+i.name,n=/01_临渊夜市|03_雁回关|04_丹青海市|榆木地坪|接铺|SnowHills|MoonCourt/.test(a),r=/InkActor/.test(a);if(this.s.key==="town"&&!r)return;const c=/四样纸扎/.test(a),u=/暮色旌旗|水际与引风幡/.test(a),l=/未竟临渊夜市/.test(a),p=/Mat_Leaves/.test(a),g=/Mat_Leaves|Mat_Bark/.test(a),h=this.s.key==="snow"&&/海礁|Steps|听雪亭|StepSnow|Terrace/.test(a),y=this.s.key==="pass"&&/城墙模块|合扇门|Portal|Gatehouse|CutStone|Cornice|Ashlar|Grout|Reveal/.test(a),M=/Masonry|Keystones|RailPosts|StoneRail|BridgePaving|ArchBead|ArchedMass|Buttress|DripEdge|Barrel|CyanStone|RimDark|Shale|Slate|Cliff|Rock|Cornice/.test(a),x=/Shale|Slate|RimDark|Rock|Melted|Weathered|Snow|Frost|CyanStone|Bronze|Rosewood|Patina|OldGold|纸人替身|旧木与矿色|Frost/.test(i.name);if(/素壁底色|前相/.test(a)){o.visible=!1;return}if(l&&(o.userData.touch="ink"),c&&(o.userData.touch="paper"),u&&(o.userData.touch="silk"),/青石莲花灯|铜盏与搁扇|丹青海市_纱灯|临渊夜市_临水灯架|夜市铺面|夜市牌楼/.test(a)&&(o.userData.touch="lamp"),/画匣|青绿柜台|木托与铜嵌边/.test(a)&&(o.userData.touch="wood"),o.castShadow=!n&&!l&&!u&&!/四幅方胜|Joints|TidalMarks|纸挂|库架|JadeCourt|丹青海市_纱灯|接铺/.test(a),o.receiveShadow=!c&&!l&&!/LotusLight|Wick|Light|Joints/.test(a),this.set.has(i))return;if(this.set.add(i),/MoonCourt/.test(a)){const f=o.geometry.getAttribute("position"),S=new Float32Array(f.count*2),d=new C;for(let w=0;w<f.count;w++)d.fromBufferAttribute(f,w).applyMatrix4(o.matrixWorld),S[w*2]=.5+d.x/52,S[w*2+1]=.5+d.z/52;o.geometry.setAttribute("uv",new kt(S,2)),i.map=s[0],i.normalMap=s[1],i.normalScale.set(.71,.71),i.color.setHex(16777215)}for(const f of[i.map,i.normalMap,i.emissiveMap,i.roughnessMap,i.aoMap])f&&(f.anisotropy=f===i.map?8:4,f.needsUpdate=!0);if(p&&(i.transparent=!1,i.depthWrite=!0,i.alphaTest=.38,i.alphaToCoverage=!0,i.emissiveIntensity=.09,i.color.multiplyScalar(.627),i.alphaToCoverage=!1),g&&this.s.key==="river"&&(i.transparent=!0,i.depthWrite=!0,se(i,"river-clear",f=>{f.vertexShader=`varying float wUncover;
`+f.vertexShader.replace("#include <project_vertex>",`
            vec3 cen=modelMatrix[3].xyz;
            vec3 target=vec3(0.,4.98,-2.);
            vec3 arm=cameraPosition-target;
            float along=dot(cen-target,arm)/max(1.,dot(arm,arm));
            float dx=length(cen-target-arm*clamp(along,0.,1.));
            wUncover=mix(1.,smoothstep(7.1,10.6,dx),smoothstep(.05,.31,along));
            #include <project_vertex>`),f.fragmentShader=`varying float wUncover;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
            if(wUncover<.025)discard;
            diffuseColor.a*=wUncover;
            #include <opaque_fragment>`)})),(h||y)&&se(i,h?"frost-bed":"ashlar-shadow",f=>{f.uniforms.wGrain={value:e},f.vertexShader=`varying vec3 wPoint,wNormal;
`+f.vertexShader.replace("#include <project_vertex>",`
          wPoint=(modelMatrix*vec4(transformed,1.)).xyz;
          wNormal=inverseTransformDirection(transformedNormal,viewMatrix);
          #include <project_vertex>`),f.fragmentShader=`varying vec3 wPoint,wNormal; uniform sampler2D wGrain;
`+f.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+(h?`
          vec2 chisel=wPoint.xz+wPoint.y*vec2(.32,.764);
          float micro=texture2D(wGrain,chisel*.19).r;
          float windblown=texture2D(wGrain,chisel*.0089).r;
          float grainIce=texture2D(wGrain,chisel*.061).r;
          float up=normalize(wNormal).y;
          float cold=smoothstep(.327,.87,up+windblown*.58+grainIce*.16-.354);
          vec3 slate=mix(diffuseColor.rgb,vec3(.138,.152,.159),.33);
          slate*=.84+.31*grainIce+.14*(micro-.5);
          float edge=smoothstep(.0,.68,windblown+.17*micro);
          diffuseColor.rgb=mix(slate,vec3(.674,.757,.769)*(.83+.18*micro),cold*(.48+.48*edge));
        `:`
          float x=abs(wPoint.x), y=wPoint.y;
          float archDistance=length(vec2(x,max(.0,y-2.3)));
          float under=(1.-smoothstep(1.61,1.88,archDistance))*step(-22.81,wPoint.z);
          float lip=(1.-smoothstep(.047,.54,1.72-archDistance));
          float raised=smoothstep(3.87,4.27,y)*(1.-smoothstep(4.27,4.58,y));
          float dirt=1.-smoothstep(.04,.76,y);
          float occlusion=1.-.368*under*lip-.23*raised-.35*dirt;
          diffuseColor.rgb*=vec3(.884,.946,1.)*max(.26,occlusion);
          diffuseColor.rgb*=.835+.254*texture2D(wGrain,wPoint.xy*.044).r;
        `))}),(u||c)&&(i.alphaToCoverage=!0,i.alphaTest=.46,i.side=O),n){i.map&&i.normalMap&&pt(i,{scale:15.4,albedoStrength:.193,normalStrength:.42});const f=this.s.key==="market"?.795:this.s.key==="shop"?1.05:this.s.key==="snow"?.55:.856;Ee(i,this.field,f,this.life)}/四幅方胜|Joints|TidalMarks/.test(a)&&(i.polygonOffset=!0,i.polygonOffsetFactor=-1.3,i.polygonOffsetUnits=-2),r?(i.color.multiplyScalar(1.035),i instanceof Mt&&(i.specularIntensity=.39),i.envMapIntensity=.32,i.side=Qe,i.roughness=Math.max(.7,i.roughness),i.metalnessMap&&(i.metalness*=.58)):i.envMapIntensity=n?.2:.38,M&&/Frost|Snow/.test(a)&&(i.roughness=.937),i.emissiveMap&&/临水灯架|旧木与矿色|铜盏与搁扇/.test(a)&&(i.emissiveIntensity=this.s.key==="shop"?1.41:this.s.key==="market"?2.13:1.14),/Silk|Rosewood|Almond|Bronze/.test(i.name)&&(i.roughness=Math.max(.55,i.roughness)),i.name==="PaperLight"&&this.s.key==="shop"&&(i.emissiveIntensity=.106),i.normalMap&&!n&&i.normalScale.multiplyScalar(.96),i.metalness>0&&!i.metalnessMap&&!/Bronze|Gold/.test(a)&&(i.metalness=Math.min(.27,i.metalness));const b=r?"player":c?"paper":u?"flag":p?"maple":"none",k=r&&a.includes("hero")?"cape":"body";b!=="none"&&se(i,b+k,f=>{f.uniforms.wClock=this.wind.time,f.uniforms.wBend=this.wind.source,f.uniforms.wForce=this.wind.impulse;const S={player:`
            float h=clamp(wp.y,0.,2.3);
            float torso=smoothstep(.35,1.38,h);
            disp.y+=.009*torso*sin(wClock*2.1+modelMatrix[3].x);
            disp.x+=.009*torso*sin(wClock*1.54+modelMatrix[3].z);
            disp.z+=.008*torso*sin(wClock*1.28+wp.y*1.7);
            #ifdef CAPE
              float edge=1.-smoothstep(.1,1.22,h);
              disp.x+=.022*edge*sin(wClock*2.48+10.*wp.y+wp.x*4.)*smoothstep(.07,.38,h);
              disp.z+=.021*edge*cos(wClock*2.16+wp.y*6.)*smoothstep(.08,.23,h);
            #endif`,flag:`
            float k=.08*max(.1,smoothstep(.0,6.2,wp.y));
            disp.z+=k*sin(wp.x*2.34-wClock*2.1+wp.y*.9);
            disp.x+=.022*cos(wp.x*1.6-wClock+wp.y);
            disp+=.37*gust*wForce;`,paper:`
            float foot=1.-clamp(uv.y,.0,1.);
            float freeHang=smoothstep(4.,4.59,wp.y);
            disp.z+=foot*(.029*sin(wp.x*2.3+wp.z+wClock*1.37)*freeHang + .278*gust);
            disp.x+=foot*(.012*sin(wp.x+wClock)*freeHang + .236*gust*wForce.x);
            disp.y+=foot*.054*abs(gust);`,maple:`
            float leaf=smoothstep(1.2,6.,wp.y);
            disp.x+=leaf*(.067*sin(wp.x*.94+wClock*1.36)+.036*cos(wp.z*3.1-wClock*2.57));
            disp.y+=.024*leaf*sin(wp.z*2.82+wp.y*4.6+wClock*2.36);
            disp+=.37*gust*wForce;`};f.vertexShader=(k==="cape"?`#define CAPE
`:"")+`uniform float wClock; uniform vec4 wBend; uniform vec3 wForce;
`+f.vertexShader.replace("#include <project_vertex>",`
          vec3 wp=(modelMatrix*vec4(transformed,1.)).xyz;
          float age=max(0.,wClock-wBend.w);
          float gust=sin(6.2*age)*exp(-1.88*age-.324*dot(wp-wBend.xyz,wp-wBend.xyz));
          vec3 disp=vec3(.0);
          `+S[b]+`
          transformed+=inverse(mat3(modelMatrix))*disp;
          #include <project_vertex>`)}),M&&this.s.key==="river"&&i.color.lerp(new A(6910568),.62),(x||r||n||l||M)&&se(i,"patina-"+(r?"face":n?"floor":l?"scroll":M?"quarry":"stone"),f=>{f.uniforms.wNoise={value:e},f.uniforms.wImprint=this.marks,f.uniforms.wTick=this.wind.time,f.vertexShader=`varying vec3 wSpot;
`+f.vertexShader.replace("#include <project_vertex>",`
          wSpot=(modelMatrix*vec4(transformed,1.)).xyz;
          #include <project_vertex>`);const S=r?".054":/Snow|Frost/.test(a)?".083":n?".145":".19";f.fragmentShader=`varying vec3 wSpot; uniform sampler2D wNoise; uniform vec4 wImprint; uniform float wTick;
`+f.fragmentShader.replace("#include <map_fragment>",`
            #include <map_fragment>
            vec2 dotUv=wSpot.xz+wSpot.y*vec2(.41,.84);
            float grain=texture2D(wNoise,dotUv*.136).r;
            float tarnish=texture2D(wNoise,dotUv*.017).r;
            float pool=texture2D(wNoise,dotUv*.00412).r;
            diffuseColor.rgb*=1.+(grain-.5)*`+S+`+(tarnish-.5)*.094+(pool-.5)*.083;
          `+(M?`
            vec2 blockUV=vec2(wSpot.x+.51*wSpot.z,wSpot.y+.16*wSpot.z);
            float grey=texture2D(wNoise,blockUV*.00251).r;
            float speckle=texture2D(wNoise,blockUV*.0395).r;
            float stratum=texture2D(wNoise,blockUV*vec2(.0017,.0092)).r;
            float weather=.66+.31*grey+.21*stratum+.25*(speckle-.5);
            diffuseColor.rgb*=weather;
            diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.52,.68,.44),
              smoothstep(.57,.85,grey*.6+tarnish*.4)*.94);
            diffuseColor.rgb*=mix(.66,1.,smoothstep(.06,.76,wSpot.y+.085*grey));
            `:"")+(r?`
            float redCloth=smoothstep(.012,.076,diffuseColor.r-diffuseColor.g)
              *smoothstep(.013,.089,diffuseColor.r-diffuseColor.b);
            float silk=texture2D(wNoise,vec2(wSpot.x+wSpot.z,wSpot.y)*vec2(.38,.816)).r;
            diffuseColor.rgb*=mix(vec3(1.),vec3(1.15,.81,.73)*(.86+.28*silk),redCloth);
            `:"")+(l?`
            float t=max(0.,wTick-wImprint.z);
            float radius=length(wSpot.xy-wImprint.xy);
            float edge=smoothstep(.22,1.12,1.65+t*2.73-radius+1.07*tarnish);
            float ink=wImprint.w*edge*exp(-.423*t)*smoothstep(.0,.096,t);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.027,.108,.087),.732*ink);
            diffuseColor.rgb+=vec3(.47,.253,.069)*ink*smoothstep(.36,.5,edge)*(1.-smoothstep(.62,1.,edge));
          `:""))})})}dispose(){this.grain.dispose()}}const Re={market:[[-3.205,2.881,-3.706],[3.205,2.881,-3.706],[-3.205,2.881,4.31],[3.205,2.881,4.31],[-15.633,2.847,-4.121],[-11.28,2.847,-4.121],[-8.774,2.847,-4.121],[-6.328,2.847,-4.121],[5.64,2.847,-4.121],[8.54,2.847,-4.121],[12.31,2.847,-4.121],[15.86,2.847,-4.121],[-1.423,3.165,-10.944],[1.423,3.165,-10.944],[10.147,1.928,.158],[-.56,2.364,-15.641]],shop:[[-2.1,1.727,-7.05],[2.1,1.727,-7.05],[-5.26,4.31,-18.389],[-10.77,4.63,-7.99],[-4.228,5.39,-4.11],[-7.571,5.088,-4.223],[5.26,4.31,-18.389],[10.77,4.63,-7.99],[4.228,5.39,-4.11],[7.571,5.088,-4.223],[0,4.357,-21.99]],pass:[[-9.83,3.035,-16.394],[10.955,3.035,-18.991],[-17.657,3.035,-8.881],[16.125,3.035,-9.132]],isle:[]},ds={peak:["lotus"],river:["lotus"],market:["lotus"],shop:["abacus","lattice"],pass:["bell","portal"],isle:["ink"],town:["holder","shadows"]};function ms(m){return Re[m.key]?Promise.resolve({lamps:Re[m.key]}):fetch("/wenjian-play/sets/youjuan/"+m.key+".json").then(t=>t.json())}function vs(){const t=new Uint8Array(65536);for(let e=0;e<16384;e++){const o=e%128/128-.5,i=Math.floor(e/128)/128-.5,a=Math.hypot(o,i)*2,n=Math.pow(Math.max(0,1-a),2.62);t[e*4]=255,t[e*4+1]=218,t[e*4+2]=153,t[e*4+3]=Math.floor(n*248)}const s=new pe(t,128,128);return s.minFilter=E,s.magFilter=E,s.needsUpdate=!0,s}function Z(m,t,s){m.traverse(e=>{e instanceof D&&(e.userData.touch=t,s&&(e.userData.parentTouch=s))})}function Ne(m,t,s){const e=m.getObjectByName(t);if(!e)throw new Error("缺少活动部件 "+t);const o=new W;return o.name=t+"Axis",o.position.y=s,m.add(o),m.updateMatrixWorld(!0),o.attach(e),o}class ie{scene=new _e;solids=new W;air;leaf;town;get hasWater(){return!!this.tide}focusObjects=new Map;seed=R(17827);mask=vs();ray=new St;uv=new P;touchable=[];contacts;bodies=[];bells=[];halos=[];riverGlow=[];lights=[];keyLight;field;patina;tide;t=0;scorch=-10;active;pulse=0;abacus;counterTime=-10;sway=0;boats=[];constructor(t,s,e,o,i){this.leaf=s,this.field=e,this.air=i,this.tide=Be.create(t,s.key,e,s.keyLight[0]),this.patina=new Ve(s,this.air,e),this.scene.add(this.solids,this.air.root),this.tide&&this.scene.add(this.tide.mesh),this.scene.environment=o,this.scene.environmentIntensity=s.key==="market"?.055:s.key==="shop"?.071:.155,this.scene.background=new A(s.haze),this.scene.fog=new zt(s.haze,s.density);const a=s.key==="shop"?13535576:s.key==="market"?6641490:10062971;this.scene.add(new st(s.sky,a,s.ambient));const[n,r,c]=s.keyLight,u=this.keyLight=new ne(r,c);u.name="主光 · 2048";const l=new C(0,0,s.key==="pass"?-12:s.key==="shop"?-8:0);u.position.set(...n).add(l),u.target.position.copy(l),u.castShadow=!0,u.shadow.mapSize.set(2048,2048);const p=s.key==="peak"?14:s.key==="isle"?24:s.key==="shop"?14:19;Object.assign(u.shadow.camera,{left:-p,right:p,top:p,bottom:-p,near:.35,far:79}),u.shadow.camera.updateProjectionMatrix(),u.shadow.bias=-18e-5,u.shadow.normalBias=.022,u.shadow.radius=2,this.scene.add(u,u.target);const g=new ne(s.key==="market"?16367246:s.key==="shop"?16762504:14743295,s.key==="market"?.226:s.key==="shop"?.448:.419);g.position.set(5,7,12),this.scene.add(g)}static async create(t,s,e,o){const i=[s.key,"hero",...s.other?[s.other[0]]:[],...ds[s.key]??[]],a=nt();o&&(a.manager=new Ct);const n=x=>a.loadAsync("/wenjian-play/sets/youjuan/"+x+".glb").then(b=>b.scene),r=new us(s),c=new W,[u,l,p,g]=await Promise.all([new ce().loadAsync("/wenjian-play/sets/youjuan/bake/"+s.key+".webp"),ms(s),Promise.all(i.map(n)),Ve.prepare(s),Bt(c,s,r.time)]);if(o&&!o())throw ie.releaseObjects(c.add(r.root,...p),[u,...g]),new DOMException("卷首已关闭","AbortError");u.colorSpace=Pt,u.anisotropy=4;const h=new ie(t,s,u,e,r),y=new Map;i.forEach((x,b)=>y.set(x,p[b])),c.children.length&&h.scene.add(...c.children),h.solids.add(p[0]),hs(h.solids,s,h.air),l.grove&&h.air.grove(l.grove);const M=l.hero??s.hero;return h.character("hero",p[1],M,s.other?.[1],s.direction),s.other&&h.character(s.other[0],p[2],s.other[1],M),h.decorate(y),h.lighting(l.lamps),h.patina.finish(h.solids,g),s.key==="town"&&(h.town=await Ue.make(t,h.scene,p[0],h.air,u,p[1],l.cords,h.focusObjects,h.mask,y.get("holder"),y.get("shadows"))),h.scene.updateMatrixWorld(!0),h.solids.traverseVisible(x=>{!(x instanceof D)||x.name==="StaticContactShadow"||x.material?.isShaderMaterial&&!x.userData.touch||(h.touchable.push(x),/小渔舟/.test(x.material?.name??"")&&h.boats.push({mesh:x,baseline:x.position.y,phase:h.seed()*6.28}))}),h.tide&&h.touchable.push(h.tide.mesh),h.town&&(h.contacts=new Wt(h.touchable)),h}character(t,s,e,o,i){s.name="Guest_"+t,s.position.set(...e),s.rotation.y=i??(o?Math.atan2(o[0]-e[0],o[2]-e[2]):Math.PI),Z(s,"person",s),this.solids.add(s),this.focusObjects.set(t,s);const a=De(t==="huo"?.89:.622,.843);a.position.set(...e),a.position.y+=.022,a.scale.z*=.69,this.leaf.key==="river"&&(a.rotation.z=.03),this.solids.add(a)}lantern(t,s,e,o){const i=new it({map:this.mask,color:16759926,transparent:!0,depthWrite:!1,opacity:e,blending:ve,toneMapped:!1,depthTest:!0}),a=new Pe(i);return a.scale.setScalar(s),a.position.set(...t),a.renderOrder=14,(o??this.scene).add(a),this.halos.push({petal:a,initial:e,intensity:0,phase:this.seed()*6.28}),a}lamp(t,s,e,o,i,a){const n=new ot(o,i,a,1.78);n.position.set(t,s,e),n.userData.power=i,n.userData.phase=this.seed()*6.28,this.lights.push(n),this.scene.add(n)}lighting(t){const s=this.leaf.key;if(s!=="river")for(const e of t)this.lantern(e,s==="snow"||s==="peak"?1.66:s==="pass"?1.14:s==="shop"&&e[1]<2?.99:2.61,s==="pass"?.22:s==="snow"?.84:.57);if(s==="market")this.lamp(-3.14,2.8,3.21,16755802,9,7),this.lamp(3.18,2.72,-3.03,16756318,11,7),this.lamp(0,3.5,-10.1,16761462,18,10),this.lamp(1.62,2.69,-.405,16767897,4.81,5.82);else if(s==="shop")this.lamp(1.84,1.981,-6.81,16756832,5,5.85),this.lamp(-2.35,2.351,-6.89,16758116,9,6),this.lamp(-.231,4.3,-16.18,16758637,76,11),this.lamp(0,4.63,-1.84,16760192,41,11),this.lamp(0,4.21,8.64,16758899,23,12);else if(s==="pass")this.scene.add(ps(t,this.air.time)),this.lamp(-9.86,3.88,-16.384,16746287,37,6),this.lamp(10.93,3.86,-18.99,16747841,31.6,6),this.lamp(0,5.26,-19.55,16761197,14,8.1);else if(s==="river")for(const[e,o,i]of t){this.lamp(e,o+.15,i+.13,16750907,11.8,4.67);const a=this.lantern([e,o,i],1.86,1.16);this.riverGlow.push({origin:new C(e,o,i),halo:a})}else s==="snow"?(this.lamp(4,3.73,-4.6,16755538,52,6),this.lamp(-4.5,1.1,4.27,16755810,14,5)):s==="peak"&&(this.lamp(-2.88,1.22,6.93,16761197,8,5),this.lamp(2.87,1.21,6.94,16761197,8,5))}decorate(t){const s=this.leaf.key,e=t.get("lotus");if(e&&this.tide){const o=s==="market"?[[-3.85,2.23],[-4.73,2.79],[-6.32,2.15],[-6.71,1.91],[-3.98,-1.35],[-4.6,-.96],[4.38,2.8],[5.14,2.31],[5.62,2.69],[7.31,3.17],[7.63,2.82],[8.47,2.86]]:s==="river"?[[-3.26,6.65],[-4.16,6.19],[1.97,9.8],[2.53,9.29],[2.92,9.65]]:[[-3.265,1.924],[-3.05,2.598],[-3.48,2.28],[2.96,-1.24],[3.73,-1.77],[2.74,-1.97]];for(const[i,a]of o){const n=e.clone(!0);n.name="荷灯",n.position.set(i,this.tide.level,a),n.rotation.y=this.seed()*6.28;const r=(.84+.37*this.seed())*(s==="market"?1.26:1);n.scale.setScalar(r),this.solids.add(n),Z(n,"lotus",n),this.bodies.push({object:n,home:n.position.clone(),velocity:new P,random:this.seed()*60,roll:0,spin:0,scale:r}),this.lantern([0,.16,0],.95,.71,n),(!this.focusObjects.has("lotus")||s==="market"&&i===5.14)&&this.focusObjects.set("lotus",n)}}if(t.has("abacus")){const o=t.get("abacus");o.position.set(1.05,1.168,-7.63),o.rotation.y=-.029,this.abacus=o,this.solids.add(o),Z(o,"wood",o),this.focusObjects.set("abacus",o);const i=t.get("lattice");i.rotation.y=Math.PI,this.solids.add(i)}if(t.has("portal")&&this.solids.add(t.get("portal")),t.has("bell")){const o=t.get("bell");for(const[i,a,n]of[[-3.81,-5.79,.34],[4.77,-9.23,2.68]]){const r=o.clone(!0);r.position.set(i,0,a),r.rotation.y=n;const c=Ne(r,"Bell",2.302),u=Ne(r,"Tail",1.794);c.attach(u);const l=new P(0,0),p=new P(0,0);this.bells.push({pole:r,bell:c,tail:u,speed:l,follow:p}),this.solids.add(r),Z(r,"bell",r),i>0&&this.focusObjects.set("bell",c)}}if(t.has("ink")){const o=t.get("ink");o.position.set(-4.561,.948,14.432),o.rotation.y=-.31,this.solids.add(o),Z(o,"ink",o),this.focusObjects.set("ink",o)}}resize(t,s){this.tide?.resize(t,s)}pick(t,s,e){return this.uv.set(2*s/innerWidth-1,1-2*e/innerHeight),this.ray.setFromCamera(this.uv,t.camera),this.ray.far=74,this.contacts?this.contacts.nearest(this.ray):this.ray.intersectObjects(this.touchable,!1)[0]}hover(t,s,e){return!!this.pick(t,s,e)?.object.userData.touch}tap(t,s,e){if(e.ended&&this.active)return this.active=void 0,!0;const o=this.pick(t,e.x,e.y),i=o?.object.userData.touch,a=o?.object.userData.parentTouch??o?.object;if(e.first){if(this.active=void 0,!i||!o||!["water","lotus","bell","paper","silk","ink","wood","gong","cord","fallen","gongframe","broth","stove","gate","horses","curtain","awning","festoon","notice"].includes(i))return!1;this.active={kind:i,object:a,start:o.point.clone(),last:o.point.clone()}}const n=this.active;if(!o&&!n)return!1;const r=o?.point??n.last,c=n?.kind??i,u=new C(e.vx,-e.vy,0).applyQuaternion(t.camera.quaternion),l=new P(u.x,u.z);l.lengthSq()||l.set(this.uv.x*.77,-.427);const p=e.strength*(e.first?1.56:1);if(!e.first&&n&&n.last.distanceTo(r)<.062)return!0;if(e.ended&&c==="person")return t.toggle(),s.hit("paper",.48,0),!0;if(!c)return e.ended&&this.air.disturb(r,l,p),!1;const g=n?.object??a;if(this.town&&g&&this.town.interact(c,g,r,l,p,e,t,s))return n?.last.copy(r),!0;if(c==="water"||c==="lotus"){if(i==="water"||i==="lotus"){this.tide?.hit(r,l,p);for(const h of this.bodies){const y=new P(h.object.position.x-r.x,h.object.position.z-r.z),M=g===h.object?1:Math.exp(-y.length()*2.35);h.velocity.addScaledVector(l,.71*M*p).addScaledVector(y.normalize(),.39*p*M),h.roll+=.26*M*p,h.spin+=.61*M*p}}}else if(c==="bell"){const h=this.bells.find(y=>y.pole===g);if(h){const y=F.clamp((2.384-r.y)*1.52,.22,1.3),M=p*y;h.speed.x+=F.clamp((-.34+l.y+e.vy)*3.6*M,-2.08,2.08),h.speed.y+=F.clamp((l.x+.25)*-4.2*M,-2.18,2.18)}}else if(c==="wood")this.counterTime=this.t;else if(c==="ink")this.patina.marks.value.set(r.x,r.y,this.t,p);else if(c==="lamp"){this.scorch=this.t;const h=new C;for(const y of this.halos)y.petal.getWorldPosition(h),y.intensity+=1.82*Math.exp(-.47*h.distanceTo(r))*p}return c!=="water"&&this.air.disturb(r,l,p),(c!=="bell"||e.first)&&s.hit(c,p,2*e.x/innerWidth-1),n?.last.copy(r),!!n}moveObjects(t){const s=this.t;for(const e of this.bodies){const o=e.object.position;e.velocity.x+=(e.home.x-o.x)*t*1.42,e.velocity.y+=(e.home.z-o.z)*t*1.42,e.velocity.multiplyScalar(Math.exp(-1.47*t)).clampLength(0,1.54),o.x+=t*(e.velocity.x+.029*Math.cos(.57*s+e.random)),o.z+=t*(e.velocity.y+.021*Math.sin(.83*s+e.random)),o.y=this.tide.level+this.tide.waveHeight(o),e.roll*=Math.exp(-1.91*t),e.spin*=Math.exp(-1.46*t),e.object.rotation.x=.043*Math.sin(s*1.26+e.random)+Math.cos(s*8.26)*e.roll,e.object.rotation.z=-e.velocity.x*.19+.03*Math.sin(s*2.1+e.random)+e.roll*Math.sin(s*7.16),e.object.rotation.y+=t*(e.spin+.042*Math.sin(s*.81+e.random))}for(const e of this.bells){const o=e.bell.rotation,i=e.tail.rotation,a=Math.exp(-t*1.48);e.speed.x=(e.speed.x+t*(-25*o.x+.41*Math.sin(s*1.5)))*a,e.speed.y=(e.speed.y+t*(-25*o.z+this.sway*2.33))*a,o.x=F.clamp(o.x+e.speed.x*t,-.46,.46),o.z=F.clamp(o.z+e.speed.y*t,-.39,.39),e.follow.x+=(11*o.x-15*i.x-2.1*e.follow.x)*t,e.follow.y+=(12*o.z-16*i.z-2.3*e.follow.y)*t,i.x+=e.follow.x*t,i.z+=e.follow.y*t}if(this.abacus){const e=s-this.counterTime;this.abacus.position.x=1.05+.038*Math.sin(39*e)*Math.exp(-9*e)}for(const e of this.boats)e.mesh.position.y=e.baseline+.02*Math.sin(s*1.33+e.phase);this.pulse=Math.exp(-1.69*(s-this.scorch));for(const e of this.halos)e.intensity*=Math.exp(-2.34*t),e.petal.material.opacity=e.initial*(1+.07*Math.sin(4*s+e.phase)+.043*Math.sin(8.8*s+2*e.phase)+e.intensity);for(const e of this.lights){const o=e.userData.phase;e.intensity=e.userData.power*(1+.05*Math.sin(s*3.13+o)+.025*Math.sin(s*7.19+o)+this.pulse*.55)}this.patina.life.value=1+.048*Math.sin(s*1.69)+.197*this.pulse}tick(t,s){this.t+=t,this.sway=this.air.tick(this.t,t),this.moveObjects(t),this.town?.update(t,s);for(const{origin:e,halo:o}of this.riverGlow)o.position.copy(s.position).sub(e).setLength(.43).add(e);this.tide?.update(this.t,this.scene,s,[this.air.root])}static releaseObjects(t,s){const e=new Set(s),o=new Set,i=new Set;t.traverse(a=>{(a instanceof D||a instanceof Pe)&&(a instanceof D&&a.name!=="StaticContactShadow"&&o.add(a.geometry),(Array.isArray(a.material)?a.material:[a.material]).forEach(n=>i.add(n)),a instanceof ae&&a.dispose())});for(const a of i){for(const n of Object.values(a))n instanceof We&&e.add(n);if(a instanceof B)for(const n of Object.values(a.uniforms))n.value instanceof We&&!n.value.isRenderTargetTexture&&e.add(n.value);a.dispose()}e.forEach(a=>a.dispose()),o.forEach(a=>a.dispose()),t.clear()}dispose(){ie.releaseObjects(this.scene,[this.field,this.mask]),this.keyLight.shadow.dispose(),this.town?.dispose(),this.tide?.dispose(),this.patina.dispose()}}const gs=`varying vec2 vUv;
void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;function ze(m,t){const s=new B({uniforms:t,vertexShader:gs,fragmentShader:m,depthTest:!1,depthWrite:!1,toneMapped:!1}),e=new D(new N(2,2),s);e.frustumCulled=!1;const o=new _e;return o.add(e),{scene:o,uniforms:t}}const He=`
  varying vec2 vUv;
  uniform sampler2D picture;
  uniform vec2 stepUV;
  uniform float threshold;
  vec3 bright(vec2 uv) {
    vec3 col = texture2D(picture,uv).rgb;
    float y=dot(col,vec3(.27,.63,.1));
    return col * smoothstep(threshold*.76,threshold*1.53,y)*min(1.,4.7/max(.05,y));
  }
  void main() {
    vec3 c=bright(vUv)*.227027;
    c+=(bright(vUv+stepUV*1.384615)+bright(vUv-stepUV*1.384615))*.316216;
    c+=(bright(vUv+stepUV*3.230769)+bright(vUv-stepUV*3.230769))*.070270;
    gl_FragColor=vec4(c,1.);
  }`,ys=`
  #include <common>
  varying vec2 vUv;
  uniform sampler2D picture, soft, zBuffer, ribbon, inscription;
  uniform float exposure, focus, nearPlane, farPlane, aperture, glowStrength, fade, ui, caption;
  uniform vec2 pixel;
  uniform vec3 paper;
  float viewZ(vec2 p) {
    float d=texture2D(zBuffer,p).r;
    return (nearPlane*farPlane) / (farPlane-d*(farPlane-nearPlane));
  }
  // A soft shoulder for silk highlights. Blacks stay coloured in warm/cool mixed light.
  vec3 pigment(vec3 x){
    x=max(x,vec3(.0));
    float l=max(.0001,max(x.r,max(x.g,x.b)));
    float k=max(l-.56,0.);
    float peak=l-k+(.44*k)/(.44+k);
    vec3 col=x*(peak/l);
    col=mix(col,vec3(peak),.21*(1.-exp(-.55*k)));
    return col;
  }
  float shade(vec2 coord,float here,float px) {
    float gap=here-viewZ(coord);
    float bias=.003+.011*px;
    return smoothstep(bias,bias+.028*max(.29,px),gap) * (1.-smoothstep(.08+.06*px,.31+.16*px,gap));
  }
  void main(){
    vec3 c=texture2D(picture,vUv).rgb;
    float z=viewZ(vUv);
    float gap=abs(z-focus)/max(z, .3);
    float blur=min(3.45,aperture*smoothstep(.13,1.02,gap));
    if(blur>.18){
      vec2 r=pixel*blur;
      float sum=2.;
      c*=2.;
      // At sub-pixel radii, the four even spiral taps already cover the
      // bilinear footprint. Blend the second quartet in as defocus grows.
      float wide=smoothstep(.42,.93,blur);
      for(int i=0;i<8;i++){
        float weight=(i%2==0)?1.:wide;
        if(weight<=0.) continue;
        float a=float(i)*2.399963;
        vec2 q=vUv+r*vec2(cos(a),sin(a))*sqrt((float(i)+1.)*.125);
        // A focused foreground cannot bleed out into the distant rooftops.
        float w=weight*(1.-.94*smoothstep(.02,.14,(z-viewZ(q))/max(z,.3)));
        c+=w*texture2D(picture,q).rgb;
        sum+=w;
      }
      c/=sum;
    }
    if(z<38.0){
      vec2 d=pixel*clamp(45./max(z,1.),1.3,6.8);
      float sc=clamp(z/8.,.25,2.);
      float occ=shade(vUv+vec2(d.x,.31*d.y),z,sc)+shade(vUv-vec2(d.x,.31*d.y),z,sc)
        +shade(vUv+vec2(-.31*d.x,d.y),z,sc)+shade(vUv-vec2(-.31*d.x,d.y),z,sc);
      c*=1.-.048*occ*(1.-smoothstep(21.,38.,z));
    }
    c+=glowStrength*texture2D(soft,vUv).rgb;
    vec2 rr=vUv*2.-1.;
    float border=smoothstep(.186,2.,dot(rr,rr));
    c*=1.0-.155*border;
    c=pigment(c*exposure);
    float luma=dot(c,vec3(.26,.63,.11));
    c=mix(vec3(luma),c,1.047);
    c+=vec3(.0016,.0033,.0031)*(1.-smoothstep(.0,.26,luma));
    c=max(c,vec3(0.));
    c=mix(c,paper,fade);
    // Separate layers let an active voice remain readable after the controls have faded.
    if (ui>.001){
      vec4 ink=texture2D(ribbon,vUv);
      c=mix(c,ink.rgb,ink.a*ui);
    }
    if (caption>.001 && vUv.y<.36){
      vec4 word=texture2D(inscription,vec2(vUv.x,vUv.y/.36));
      c=mix(c,word.rgb,word.a*caption);
    }
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
  }
`;class Ss{constructor(t,s,e){this.renderer=t;const o=t.getContext(),i=!!o.getExtension("EXT_color_buffer_float"),a=i?Ft:Tt,n=o.getInternalformatParameter(o.RENDERBUFFER,i?o.RGBA16F:o.RGBA8,o.SAMPLES),r=Array.from(n).find(c=>c<=4)??0;this.screen=new oe(2,2,{type:a,samples:r,depthBuffer:!0,depthTexture:new Dt(2,2,At)}),this.bloom1=new oe(2,2,{type:a,depthBuffer:!1}),this.bloom2=new oe(2,2,{type:a,depthBuffer:!1}),this.first=ze(He,{picture:{value:this.screen.texture},stepUV:{value:new P},threshold:{value:1.18}}),this.second=ze(He,{picture:{value:this.bloom1.texture},stepUV:{value:new P},threshold:{value:1e-4}}),this.u={picture:{value:this.screen.texture},soft:{value:this.bloom2.texture},zBuffer:{value:this.screen.depthTexture},pixel:{value:new P},ribbon:{value:s},inscription:{value:e},paper:{value:new A(1056283)},exposure:{value:1},focus:{value:7},nearPlane:{value:.1},farPlane:{value:150},aperture:{value:1},glowStrength:{value:.113},fade:{value:1},ui:{value:1},caption:{value:0}},this.last=ze(ys,this.u)}screen;camera=new $e(-1,1,1,-1,0,1);bloom1;bloom2;first;second;last;u;dispose(){this.screen.dispose(),this.bloom1.dispose(),this.bloom2.dispose();for(const t of[this.first,this.second,this.last]){const s=t.scene.children[0];s.geometry.dispose(),s.material.dispose(),t.scene.clear()}}size(t,s){this.screen.setSize(t,s);const e=Math.max(2,Math.round(t*.33)),o=Math.max(2,Math.round(s*.33));this.bloom1.setSize(e,o),this.bloom2.setSize(e,o),this.first.uniforms.stepUV.value.set(1.12/e,0),this.second.uniforms.stepUV.value.set(0,1.21/o),this.u.pixel.value.set(1/t,1/s)}draw(t,s){const e=this.renderer;this.u.nearPlane.value=s.near,this.u.farPlane.value=s.far,e.setRenderTarget(this.screen),e.render(t,s),e.setRenderTarget(this.bloom1),e.render(this.first.scene,this.camera),e.setRenderTarget(this.bloom2),e.render(this.second.scene,this.camera),e.setRenderTarget(null),e.render(this.last.scene,this.camera)}}export{ie as W,Ss as a,ks as f,H as l,Ms as n};
