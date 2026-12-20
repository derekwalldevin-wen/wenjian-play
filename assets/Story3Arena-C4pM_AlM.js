import{c as $,a as J}from"./CourtLight-DBrnTqT_.js";import{g as ee,c as te}from"./PaperChallenge-qdPc6rYV.js";import{G as D,C as q,h as E,m as O,a7 as se,A as N,a0 as Y,Q as ae,ac as oe,Y as R,b as _,S as ie,e as re,u as ne,c as I,V as le,P as T,D as F,a as V,a2 as B,a9 as Z,X as K,M as W,U as ce,Z as he}from"./three-vendor-BZZvaRIc.js";const de={s3c1_zhideng:"playhouse",s3c2_yihen:"inkloft",s3c3_duanjuan:"torncliff"},fe=`
varying vec3 rays;
void main(){
 rays=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
 gl_Position.z=gl_Position.w*.99996;
}`,me=`
varying vec3 rays;
uniform sampler2D grain;
uniform vec3 zenith,mid,haze;
uniform float time,night;
float N(vec2 uv){return texture2D(grain,uv).r;}
void main(){
 vec3 d=normalize(rays);
 vec2 q=d.xz/(.2+abs(d.y))*.183+vec2(.0018*time,.003);
 float n=.47*N(q)+.35*N(q*2.17)+.18*N(q*6.73);
 float band=clamp(d.y*2.31+.24*n-.061,0.,1.);
 vec3 rgb=mix(haze,mid,smoothstep(-.13,.79,band));
 rgb=mix(rgb,zenith,smoothstep(.46,1.,band));
 rgb*=.78+.39*n;
 float sun=length(d-normalize(vec3(-.47,.319,-1.)));
 rgb+=vec3(1.,.736,.399)*(.13*exp(-2.44*sun)+.29*exp(-11.6*sun)+.45*(1.-smoothstep(.037,.043,sun)))*(.88-.48*night);
 gl_FragColor=vec4(rgb,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,pe=`
 varying vec3 wPos;
 uniform sampler2D fibres,earth;
 uniform vec3 reader;
 uniform vec4 stroke;
 uniform float secs,fadePaper,nite,gongStrong,progress,wick;
 uniform float chapter;
 float raw(vec2 q){return texture2D(fibres,q).r;}
 float paperHash(vec2 q){vec3 p=fract(vec3(q.xyx)*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
`,ue=`
  vec2 q=wPos.xz;
  float rn=raw(q*.255), freckle=raw(q*1.336);
  float grit=texture2D(earth,q*.1385+vec2(.47,.119)).r;
  float shade=texture2D(earth,q*.046+vec2(.82,.41)).r;
  vec2 tile=vec2(q.x/.915,q.y/.623);
  tile.x+=.475*mod(floor(tile.y),2.);
  tile+=(rn-.5)*.053;
  float id=paperHash(floor(tile));
  vec2 edge=min(fract(tile),1.-fract(tile));
  float seam=min(edge.x*.92,edge.y*.61);
  float worn=smoothstep(.001,.011+max(.002,fwidth(seam)),seam);
  float raised=smoothstep(.001,.013,seam)*(1.-smoothstep(.011,.025,seam));
  float stain=clamp(.67+(shade-.424)*1.41+(grit-.46)*1.8+(rn-.5)*.57,.33,1.35);
  float plain=clamp(.53*rn+.26*grit+.39*shade,0.,1.);
  vec3 limestone=mix(vec3(.29,.224,.163),vec3(.61,.482,.353),plain);
  float wear=mix(.65,1.,smoothstep(.18,.58,shade));
  limestone*=stain*(.765+id*.322)*mix(1.,.49+.5*worn+.09*raised,wear)*(.956+freckle*.098);
  vec3 slate=mix(vec3(.15,.133,.107),vec3(.45,.387,.293),stain*.68);
  slate*=.83+.286*rn+.132*(freckle-.5);
  // Paper market ground, washed with rain and rubbed clear down the middle by carts.
  vec2 tracks=q*vec2(.09,.014);
  float wheel=abs(abs(q.x+sin(q.y*.413)*.123+(rn-.5)*.084)-.935);
  float rut=(1.-smoothstep(.04,.17,wheel))*smoothstep(-11.,-7.,q.y)*(1.-smoothstep(8.,12.,q.y));
  float bed=texture2D(earth,tracks.yx+q*.019).g;
  float soak=.51*shade+.24*grit+.25*rn;
  float aged=clamp(.975+1.21*(soak-.435)+.38*(bed-.471)+.09*(freckle-.5),.46,1.22);
  vec3 clay=mix(vec3(.368,.305,.238),vec3(.612,.506,.372),smoothstep(.18,.8,bed));
  clay*=aged*(1.-.093*rut)*(.787+.213*(1.-smoothstep(7.3,13.9,length(q))));
  float paving=chapter<1.5?smoothstep(10.18,12.92,length(q)+(grit-.47)*1.34):.79;
  diffuseColor.rgb=mix(mix(clay,limestone,paving),slate,step(2.5,chapter));
  vec3 paper=vec3(.75,.593,.393)*(.7+.413*rn+.161*freckle);
  diffuseColor.rgb=mix(diffuseColor.rgb,paper,fadePaper*smoothstep(.12,.87,plain+.16)*(chapter>2.5?.64:.72));
  float reach=length(q-stroke.xy);
  float spread=secs-stroke.z;
  float shock=max(0.,1.-spread)*smoothstep(.06,.28,spread)*(1.-smoothstep(.0,.21,abs(reach-spread*4.)));
  diffuseColor.rgb+=vec3(.34,.247,.094)*shock*stroke.w;
  if(chapter<1.5){
    float d=length(q-vec2(-2.65,-3.65));
    float reflected=exp(-d*d*.314)*(.6+.11*sin(2.44*secs));
    diffuseColor.rgb+=vec3(.57,.278,.057)*reflected*gongStrong;
    float halo=1.-smoothstep(.013,.055+fwidth(d),abs(d-1.56-.053*sin(2.41*secs)));
    diffuseColor.rgb+=vec3(.61,.421,.156)*halo*gongStrong;
  }
  if(chapter>2.5){
    vec2 radial=q*vec2(.87,1.);float theta=atan(radial.x,-radial.y+.00001);
    float sector=mod(floor(-theta*1.27323954+.5),8.);
    float torn=clamp(progress-sector,0.,1.);
    float f=abs(sin(theta*4.)+(grit-.5)*.61+(rn-.5)*.21);
    float gorge=(1.-smoothstep(.24,.414,f))*smoothstep(3.4,3.87,length(radial))*torn;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.041,.026),gorge);
    float gleam=(1.-smoothstep(.0,.118,abs(f-.327)))*smoothstep(3.54,3.93,length(radial))*torn;
    diffuseColor.rgb+=vec3(.57,.251,.096)*gleam*(.63+.18*sin(secs*3.41));
    diffuseColor.rgb*=1.-.283*smoothstep(.74,1.,max(abs(q.x)/10.,abs(q.y)/7.));
  }
  diffuseColor.rgb*=1.-.27*exp(-dot(q-reader.xz,q-reader.xz)*3.3)*max(0.,1.-reader.y);
`,ge=`
  vec2 cut=vec2(wPos.x+wPos.z*.664,wPos.y+wPos.z*.137);
  vec2 rel=reader.xz-cameraPosition.xz;float lenCam=length(rel);
  float at=clamp(dot(wPos.xz-cameraPosition.xz,rel)/max(1.,dot(rel,rel)),0.,1.);
  vec3 pivot=mix(cameraPosition,reader+vec3(0.,1.26,0.),at);
  // Reveal the hero through foreground buildings. High lighting ropes have clearance above the camera.
  if(at<.92 && lenCam>.3 && wPos.y>reader.y+.32 && wPos.y<7.02) {
    float avoid=length(pivot-wPos);
    float radius=mix(3.15,1.24,at);
    if(avoid<radius-.16)discard;
    if(avoid<radius+.18 && paperHash(floor(gl_FragCoord.xy))>smoothstep(radius-.16,radius+.18,avoid))discard;
  }
  vec2 st=cut+wPos.xz*.128;
  float scratch=raw(st*vec2(1.87,.238));
  float dew=texture2D(earth,st*.058+vec2(.23,.1)).r;
  float blot=raw(st*.129);
  float lower=mix(.6,1.,smoothstep(.06,.761+blot*.37,wPos.y));
  diffuseColor.rgb*=clamp(.812+(dew-.38)*.9+.19*blot+.09*scratch,.526,1.44)*lower;
  if(chapter<1.5){
    // Keep the proscenium visible while the market stalls recede into the night.
    float stage=exp(-.037*dot(wPos.xz-vec2(-1.29,-15.52),wPos.xz-vec2(-1.29,-15.52)));
    float curtain=smoothstep(2.38,4.67,wPos.y)*(1.-smoothstep(5.01,5.85,wPos.y));
    diffuseColor.rgb*=mix(vec3(.84,.92,1.027),vec3(1.45,.967,.936),stage*curtain);
    diffuseColor.rgb+=vec3(.33,.127,.028)*stage*wick*nite*(.42+max(0.,.65*sin(wPos.x*1.51)));
  }
  float cream=dot(diffuseColor.rgb,vec3(.27,.58,.15));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.3,.236)*(.28+.72*cream)+.55*cream,fadePaper*.508);
`,w=c=>({value:c}),L=Math.PI,G=W.damp;function ve(c,e){let t=c,s="";for(;t&&t!==e;t=t.parent)s+=" "+t.name;return s}function Q(c,e){const t=document.createElement("canvas");t.width=t.height=c,e(t.getContext("2d"));const s=new ce(t);return s.colorSpace=K,s}function we(){return Q(96,c=>{const e=c.createRadialGradient(48,48,1,48,48,47);e.addColorStop(0,"#fff9d093"),e.addColorStop(.22,"#ffc36957"),e.addColorStop(.56,"#f5994122"),e.addColorStop(1,"#ca752300"),c.fillStyle=e,c.fillRect(0,0,96,96)})}function ye(){return Q(256,c=>{let e=912;for(let t=0;t<137;t++){const s=()=>(e=Math.imul(e,48271)+13>>>0,e/4294967296),r=128+(s()-.5)*142;c.beginPath(),c.moveTo(r,231+s()*24),c.bezierCurveTo(r-22+s()*20,157,r+13+s()*24,104,r*.71+34+s()*11,s()*51),c.strokeStyle="rgba(34,24,20,"+(.16+s()*.51)+")",c.lineWidth=.51+s()*4.23,c.stroke()}})}function xe(c){const e=new T(.197,.128,3,2),t=new I({color:15915697,roughness:.84,side:F}),s=new B(e,t,c);s.frustumCulled=!1,s.instanceMatrix.setUsage(Z);const r=new Y,n=new q,u=Array.from({length:c},(o,l)=>{const a=M=>W.euclideanModulo(Math.sin((l+1)*M)*847.883,1),p={a:a(1.92),b:a(3.62),c:a(8.67),d:a(64.28)};return s.setColorAt(l,n.setScalar(.51+.55*p.c)),p});function v(o,l,a,p,M,P){s.count=Math.min(c,Math.ceil(c*l));for(let C=0;C<s.count;C++){const{a:S,b:h,c:d,d:k}=u[C],z=W.euclideanModulo(h-o*(.057+.038*S),1);let f=W.euclideanModulo(S*25+o*.526+Math.sin(o*.98+46*h)*.7,25)-12.5;const b=d*22-11+.76*Math.cos(o*.77+k*21);let i=z*10.8+(P?-1.78:.07);const m=o-a.z,g=m<1.35?Math.max(0,1-m/1.35)*a.w*Math.exp(-.18*((f-a.x)**2+(b-a.y)**2)):0,y=Math.exp(-.67*((f-p.x)**2+(b-p.z)**2))*Math.min(1.47,M.length()*.21);i+=g*2.6+.166*Math.sin(i*4+o*1.72+S)+.72*y,f+=g*(f-a.x)*1.46+(f-p.x)*y*.58,r.position.set(f,i,b+y*(b-p.z)*.58),r.rotation.set(o*(.72+d)+S*21+g,o*(.336+S*.81),k*13+o*(.78+.37*h)+y),r.scale.setScalar(Math.min(1,z*14,(1-z)*8)*(.416+k*.97)*(P?1.23:.74)),r.updateMatrix(),s.setMatrixAt(C,r.matrix)}s.instanceMatrix.needsUpdate=!0}return{paper:s,move:v}}class X{group=new D;chapter;uniforms={secs:w(0),stroke:w(new he(0,0,-12,0)),reader:w(new E),fadePaper:w(0),nite:w(0),wick:w(1),gongStrong:w(0),progress:w(0),chapter:w(0),fibres:w(null),earth:w(null)};sky={zenith:w(new q),mid:w(new q),haze:w(new q)};glows=new Set;wards=new Map;motes=xe(216);paperLight=w(.72);resources=new Set;pool=[];crease=ye();step=new E;gongPivot=new D;bellPivot=new D;lanternField=new D;halo=we();beacon=new O(new se({map:this.halo,transparent:!0,opacity:0,depthWrite:!1,blending:N}));lastLeaf=new D;colors=[new q,new q,new q,new q];dummy=new Y;camSide=new ae;lamps=null;anchors=[];impact=0;swing=0;bellTime=-21;idx=0;constructor(e){this.chapter=e,this.uniforms.chapter.value=this.chapter==="s3c1_zhideng"?1:this.chapter==="s3c2_yihen"?2:3,this.group.name="画中卷/"+e,this.group.visible=!1,this.group.add(this.motes.paper,this.lanternField,this.beacon,this.lastLeaf),this.beacon.position.copy(ee).setY(1.68),this.beacon.position.z+=.22,this.beacon.scale.set(3.68,3.68,1),this.resources.add(this.halo),this.resources.add(this.crease)}static async create(e){const t=new X(e);try{return await t.build(),t}catch(s){throw t.dispose(),s}}async build(){const e="/wenjian-play/sets/painted/",t=de[this.chapter],s=new oe,r=t==="torncliff",n=t==="inkloft",u=async i=>{const m=await s.loadAsync(i);return m.anisotropy=4,this.resources.add(m),m},[v,o,l,a,p,M,P]=await Promise.all([$().loadAsync(e+t+".glb"),u(e+"bake/"+t+".webp"),u("/wenjian-play/textures/s2c2_rammed_earth_albedo.webp"),u("/wenjian-play/textures/s2c2_rammed_earth_normal.webp"),fetch(e+t+".json").then(i=>i.json()),u(te(n?2:r?16:0)),u("/wenjian-play/sets/youjuan/pulp.webp")]);this.anchors=p,this.group.add(v.scene),l.wrapS=l.wrapT=a.wrapS=a.wrapT=R,P.wrapS=P.wrapT=R,this.uniforms.fibres.value=P,this.uniforms.earth.value=l;const C=new _(new ie(100,40,18),new re({uniforms:{...this.sky,grain:w(l),night:this.uniforms.nite,time:this.uniforms.secs},vertexShader:fe,fragmentShader:me,side:ne,depthWrite:!1,fog:!1}));C.renderOrder=-93,C.name="层云",C.frustumCulled=!1,this.group.add(C);const S=new I({color:16113082,roughness:.828,normalMap:a,normalScale:new le(.75,.75)}),h=r?[20,14]:[51.9,51.9];a.repeat.set(h[0]*.1385,h[1]*.1385),this.patch(S,"ground"),J(S,o,.349,this.paperLight);const d=new _(new T(h[0],h[1]),S);d.receiveShadow=!0,d.rotation.x=-L/2,d.position.y=-.003,d.name="行路",this.group.add(d);const k=new Map,z=new Set;v.scene.traverse(i=>{if(/^Ward[0-7]$/.test(i.name)&&this.wards.set(Number(i.name.slice(-1)),{node:i,base:i.position.clone(),rot:i.rotation.clone()}),!(i instanceof _)||!(i.material instanceof I))return;const m=ve(i,v.scene),g=i.material,y=g.name==="Glowing"?"lamp":g.name==="Timber"?"wood":g.name==="Metal"?"metal":/Swag|PaperBell|Scrolls|TheatreLantern|Hoard|EdgeLeaves/.test(m)?"paper":"lime";let x=k.get(y);x||(x=g.clone(),x.side=F,y==="lamp"&&(this.glows.add(x),x.emissive.set("#ffd59b"),x.emissiveIntensity=.8),y==="metal"&&(x.metalness=.49,x.roughness=.45),this.patch(x,y),k.set(y,x)),z.add(g),i.material=x,i.castShadow=!/Ward|Arc|Cliff|Hangers|HighSilk|Setts|Hoard/.test(m)&&y!=="lamp",i.receiveShadow=!/Ward|Cliff|HighSilk/.test(m)}),z.forEach(i=>i.dispose()),v.scene.updateWorldMatrix(!0,!0);const f=(i,m,g,y,x)=>{const A=v.scene.getObjectByName(i);A&&(m.position.set(g,y,x),this.group.add(m),m.updateWorldMatrix(!0,!1),m.attach(A))};if(f("Chime_Gong",this.gongPivot,-2.65,2.765,-3.65),f("PaperBell",this.bellPivot,6.55,16.17,-9.82),p.length){const i=new V({map:this.halo,color:16765338,transparent:!0,depthWrite:!1,blending:N,side:F});this.lamps=new B(new T(1,1),i,p.length),this.lamps.frustumCulled=!1,this.lamps.instanceMatrix.setUsage(Z),this.lanternField.add(this.lamps)}M.colorSpace=K;const b=(i,m,g,y,x,A,U)=>{const j=new I({color:14268547,map:M,roughness:.93,transparent:U<1,opacity:U,side:F}),H=new _(new T(y,x),j);return H.position.set(i,m,g),H.rotation.x=A,H.receiveShadow=!0,this.group.add(H),H};if(n){const i=b(-5.576,.013,-7.356,7.142,3.09,-L/2,1);i.rotation.z=L/2}else if(r){b(.02,.836,-6.338,1.036,.585,-L/2,1);const i=b(0,0,0,.89,.51,-.283,1);this.lastLeaf.add(i),this.lastLeaf.visible=!1}else b(-.593,2.78,-18.994,5.92,3.44,0,.54);for(let i=0;i<6;i++){const m=new V({map:this.crease,transparent:!0,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),g=new _(new T(1,1),m);g.visible=!1,this.group.add(g),this.pool.push(g)}this.reset()}patch(e,t){e.customProgramCacheKey=()=>"handmade-3.4/"+t,e.onBeforeCompile=s=>{Object.assign(s.uniforms,this.uniforms);const r=t==="paper"?`
        vec3 windWorld=(modelMatrix*vec4(transformed,1.)).xyz;
        float a=windWorld.x*1.431+windWorld.z*.418;
        float dy=.012*sin(secs*2.14+a)*smoothstep(.14,.78,windWorld.y);
        transformed+=inverse(mat3(modelMatrix))*vec3(.014*cos(a+secs),dy,.009*sin(3.23*secs+a));
      `:"";s.vertexShader=`varying vec3 wPos; uniform float secs;
`+s.vertexShader.replace("#include <project_vertex>",r+`
 wPos=(modelMatrix*vec4(transformed,1.)).xyz;
#include <project_vertex>`);const n=t==="lamp"?`
        float weave=sin(wPos.y*85.)*(1.-smoothstep(.005,.039,fwidth(wPos.y)));
        diffuseColor.rgb*=vec3(.93,.736,.549)*(.97+.121*weave);
      `:t==="wood"?`
        float wood=raw(cut*vec2(3.663,.227)+vec2(blot*.04,0.));
        float g=sin((cut.x+.025*sin(cut.y*6.4)+.03*dew)*89.);
        float aa=1.-smoothstep(.016,.073,fwidth(cut.x));
        diffuseColor.rgb*=.809+.352*wood+.066*g*aa;
      `:t==="paper"?`
        diffuseColor.rgb*=.851+.24*raw(cut*vec2(.83,2.634));
      `:t==="metal"?`
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.079,.17,.128),.39*smoothstep(.55,.83,dew));
        float d=length(wPos.xy-vec2(-2.65,1.638));
        float glint=max(0.,1.-abs(wPos.z+3.65)*1.9);
        diffuseColor.rgb+=vec3(1.,.663,.157)*glint*gongStrong*(.36+.52*exp(-d*2.14));
      `:"";t==="lamp"&&(s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float hot=exp(-.465*dot(wPos.xz-vec2(-2.844,-14.687),wPos.xz-vec2(-2.844,-14.687)));
        totalEmissiveRadiance*=vec3(1.,.822,.675)*(.84+.63*hot)*(.923+.085*sin(87.*wPos.y));
      `)),s.fragmentShader=pe+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(t==="ground"?ue:ge+n))}}reset(){this.uniforms.stroke.value.set(0,0,-12,0),this.uniforms.secs.value=0,this.uniforms.gongStrong.value=0,this.uniforms.fadePaper.value=this.uniforms.progress.value=0,this.impact=this.swing=0,this.bellTime=-21,this.uniforms.wick.value=1,this.beacon.visible=this.lastLeaf.visible=!1;for(const e of this.pool)e.visible=!1;for(const e of this.wards.values())e.node.position.copy(e.base),e.node.rotation.copy(e.rot),e.node.visible=!0}pulse(e){const{kind:t,x:s,z:r,yaw:n,power:u}=e,v=this.uniforms.secs.value;if(this.uniforms.stroke.value.set(s,r,v,u),t==="gong"&&(this.swing+=u*2.15*(Math.cos(n)<0?-1:1)),t==="bell"&&(this.bellTime=v),t==="tear"||t==="brush"||t==="release"){const o=this.pool[this.idx++%this.pool.length],l=t==="brush"?4.3:t==="release"?3.12:3.8,a=t==="brush"?l*.48:0;o.position.set(s+a*Math.sin(n),.018+.001*this.idx%.005,r+a*Math.cos(n)),o.rotation.set(-L/2,n,0,"YXZ"),o.scale.set(t==="brush"?1.27:.67,l,1),o.userData.at=v,o.material.opacity=.61,o.material.color.set(t==="release"?11298617:16380645),o.visible=!0}}light(e,t,s){const r=this.chapter,n=r==="s3c1_zhideng"?t<=1?0:t===2?.47:.89:0;this.uniforms.nite.value=n;const[u,v,o,l]=this.colors,a=(p,M,P)=>u.setHex(p).lerp(v.setHex(M),P);r==="s3c1_zhideng"?(e.sunLightColor.copy(a(16774107,16766113,n)),e.sunLightIntensity=2.09-n*1.32,e.hemiSkyColor.copy(a(15987949,8821698,n)),e.hemiGroundColor.copy(a(10523266,7032906,n)),e.hemiIntensity=1.21-n*.35,e.fogColor.copy(a(15259581,4275272,n)),e.fogDensity=.012+n*.005,this.sky.zenith.value.copy(a(8228501,1054764,n)),this.sky.mid.value.copy(a(11778226,3881808,n)),e.accentLightColor.setHex(16751685)):r==="s3c2_yihen"?(e.sunLightColor.copy(a(16769469,12965605,s)),e.sunLightIntensity=1.93-.47*s,e.hemiSkyColor.copy(a(16773081,14804204,s)),e.hemiGroundColor.setHex(9797742),e.hemiIntensity=1.21,e.fogColor.copy(a(14859679,11253957,s)),e.fogDensity=.022,this.sky.zenith.value.copy(a(8747378,6452619,s)),this.sky.mid.value.copy(a(13413782,9872823,s)),e.accentLightColor.setHex(15186290)):(e.sunLightColor.copy(a(16770757,16177326,s)),e.sunLightIntensity=1.58+s*.29,e.hemiSkyColor.setHex(13419968),e.hemiGroundColor.setHex(7821902),e.hemiIntensity=1.18,e.fogColor.copy(a(11770754,13675910,s)),e.fogDensity=.019+s*.004,this.sky.zenith.value.copy(a(2630693,5324081,s)),this.sky.mid.value.copy(a(6839122,9791574,s)),e.accentLightColor.setHex(16042123)),this.sky.haze.value.copy(e.fogColor),e.mountainMist.copy(e.fogColor),e.mountainInk.copy(o.setHex(3614755)),e.particleColor.setHex(16376765),e.runeEmissive.setHex(14259283),e.lanternColor.setHex(16760699),e.vignetteTint.setHex(2693912),e.paperTint.copy(l.setHex(15916477)),this.paperLight.value=.71-n*.26}stepFrame(e,t,s,r,n,u,v){const o=this.uniforms,l=o.secs.value+=e;o.reader.value.copy(s);const a=this.chapter==="s3c1_zhideng",p=this.chapter==="s3c3_duanjuan",M=a&&t.beats===6,P=p?Math.min(1,t.progress*.09+u*.38):a?t.beats*.052:t.cut?.17:t.stacks*.187;o.fadePaper.value=G(o.fadePaper.value,P,2.41,e),o.progress.value=t.progress,o.gongStrong.value=G(o.gongStrong.value,a&&t.active&&t.beats<(u>.5?6:3)?1:0,5,e);const C=o.nite.value;o.wick.value=G(o.wick.value,M?0:1,5,e);for(const h of this.glows)h.emissiveIntensity=o.wick.value*(.117+.983*C+.027*Math.sin(4.47*l));this.lamps&&(this.lamps.material.opacity=G(this.lamps.material.opacity,M?0:.056+.399*C,4,e),this.camSide.copy(v.quaternion),this.anchors.forEach(([h,d,k,z],f)=>{this.dummy.position.set(h,d,k),this.dummy.quaternion.copy(this.camSide),this.dummy.scale.setScalar(z*(7.67+.39*Math.sin(l*2.53+f*73.31))),this.dummy.updateMatrix(),this.lamps.setMatrixAt(f,this.dummy.matrix)}),this.lamps.instanceMatrix.needsUpdate=!0),a&&(this.swing+=(-this.impact*48-this.swing*4.39)*e,this.impact+=this.swing*e,this.gongPivot.rotation.x=this.impact,this.beacon.visible=o.gongStrong.value>.01,this.beacon.material.opacity=o.gongStrong.value*(.73+.21*Math.sin(3.74*l)),this.beacon.position.z=-3.39-this.impact);const S=l-this.bellTime;this.bellPivot.rotation.z=Math.sin(S*5.72)*.175*Math.exp(-S*.93);for(const h of this.pool)if(h.visible){const d=l-h.userData.at;h.material.opacity=Math.max(0,Math.min(1,3-d)*.72),h.visible=d<3}if(p){for(const[h,{node:d,base:k,rot:z}]of this.wards){const f=W.smoothstep(t.progress-h,0,1);if(d.visible=f<.997,!d.visible)continue;const b=h*L/4;this.step.set(-Math.sin(b),0,-Math.cos(b)).multiplyScalar(f*4.1),this.step.y=Math.sin(L*f)*3.98-f*f*15,d.position.copy(k).add(this.step),d.rotation.copy(z),d.rotation.x+=Math.cos(b)*.53*f,d.rotation.z-=Math.sin(b)*.53*f}this.lastLeaf.visible=t.active&&u>.51&&!t.held,this.lastLeaf.visible&&(this.lastLeaf.position.copy(n).add(this.step.set(.11,2.27+.075*Math.sin(l*2.27),0)),this.lastLeaf.quaternion.copy(v.quaternion),this.lastLeaf.rotateZ(Math.sin(l*2)*.084))}this.motes.move(l,p?.67+.32*u:.147+.237*P,o.stroke.value,s,r,p)}dispose(){this.group.removeFromParent();const e=new Set;this.group.traverse(t=>{if(t instanceof B&&t.dispose(),t instanceof _||t instanceof O){t instanceof _&&t.geometry.dispose();for(const s of Array.isArray(t.material)?t.material:[t.material])e.has(s)||(s.dispose(),e.add(s))}}),this.resources.forEach(t=>t.dispose()),this.resources.clear(),this.group.clear()}}export{X as Story3Arena};
