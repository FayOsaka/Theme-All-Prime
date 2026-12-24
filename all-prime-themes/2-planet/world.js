{
const $=q=>document.querySelector(q), TAU=Math.PI*2, R=10;
const still=matchMedia('(prefers-reduced-motion: reduce)');
// ---- services: swap names, copy and colours here ----
const D=[
 {k:'home',n:'Prime Home',s:'Home',c:'#ff8a66',sky:['#3a1620','#d9634a'],d:'ช่างและแม่บ้านมาถึงที่ บ้านแคปซูลดูแลตัวเองได้',l:['ล้างแอร์','ทำความสะอาดบ้าน','ซ่อมไฟฟ้าและประปา']},
 {k:'move',n:'Prime Move',s:'Move',c:'#7fa6ff',sky:['#0a1a46','#3b68d8'],d:'ส่งของและย้ายบ้าน ออกจากฐานทุกวัน',l:['ส่งพัสดุ','ย้ายบ้าน ย้ายห้อง','เช่ารถพร้อมคนขับ']},
 {k:'food',n:'Prime Food',s:'Food',c:'#86d49c',sky:['#08302a','#3f9a72'],d:'อาหารและจัดเลี้ยง ปลูกในโดมข้างครัว',l:['สั่งอาหาร','จัดเลี้ยงประชุม','ปิ่นโตรายสัปดาห์']},
 {k:'care',n:'Prime Care',s:'Care',c:'#ff9db0',sky:['#3b1226','#d6647f'],d:'สุขภาพและผู้ดูแล อยู่ใกล้กว่าที่คิด',l:['นัดตรวจสุขภาพ','ผู้ดูแลผู้สูงอายุ','ปรึกษาพยาบาลออนไลน์']},
 {k:'print',n:'Prime Print',s:'Print',c:'#ffc94f',sky:['#3a2406','#d8932a'],d:'งานพิมพ์และเสื้อทีม ขึ้นรูปให้เห็นตรงหน้า',l:['เสื้อทีมและยูนิฟอร์ม','สติกเกอร์และป้าย','นามบัตร']},
 {k:'travel',n:'Prime Travel',s:'Travel',c:'#8ed2f7',sky:['#082a4e','#4fa3d6'],d:'ที่พักและการเดินทาง ผ่านประตูเดียวถึงปลายทาง',l:['จองที่พัก','ตั๋วเครื่องบิน','ทริปวันหยุด']},
 {k:'learn',n:'Prime Learn',s:'Learn',c:'#5fd4c8',sky:['#052f36','#24898a'],d:'คอร์สและติวเตอร์ เรียนได้ทุกวงโคจร',l:['เรียนภาษา','ติวก่อนสอบ','คอร์สทักษะทำงาน']},
 {k:'studio',n:'Prime Studio',s:'Studio',c:'#ff7a6b',sky:['#2c0d12','#b8392f'],d:'ถ่ายภาพและออกแบบ ในสตูดิโอที่แสงพร้อมเสมอ',l:['ถ่ายรูปสินค้า','ออกแบบโลโก้','วิดีโอสั้น']}];
D.forEach((d,i)=>{d.lon=i/8*TAU;d.lat=(i%2?-.2:.42)});
const POLE={lon:0,lat:Math.PI/2-.02,sky:['#04191c','#17696b']};
let cur=0,touched=false,scene3=null;

// ---- UI ----
const tabs=$('.tabs'),info=$('#info'),pins=$('#pins');
tabs.innerHTML=D.map((d,i)=>`<button role="tab" id="tab-${d.k}" aria-controls="info">${d.s}</button>`).join('');
pins.innerHTML=D.map(d=>`<button style="visibility:hidden"><i style="background:${d.c}"></i>${d.n}</button>`).join('');
const pinEls=[...pins.children],tabEls=[...tabs.children];
const chev=p=>`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
function pick(i,user){
 cur=(i+8)%8;if(user)touched=true;const d=D[cur];
 tabEls.forEach((b,j)=>{b.setAttribute('aria-selected',j===cur);b.tabIndex=j===cur?0:-1});
 $('#services .card').style.setProperty('--c',d.c);
 info.innerHTML=`<h3>${d.n}</h3><p>${d.d}</p><ul>${d.l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="row"><button class="ic" id="prev" aria-label="เขตก่อนหน้า">${chev('M12 4l-6 6 6 6')}</button><a class="btn" href="#account">เข้าเขต ${d.s}</a><button class="ic" id="next" aria-label="เขตถัดไป">${chev('M8 4l6 6-6 6')}</button></div>`;
 $('#prev').onclick=()=>{pick(cur-1,1);$('#prev').focus()};$('#next').onclick=()=>{pick(cur+1,1);$('#next').focus()};
}
tabEls.forEach((b,i)=>b.onclick=()=>pick(i,1));
tabs.onkeydown=e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(s){e.preventDefault();pick(cur+s,1);tabEls[cur].focus()}};
pinEls.forEach((b,i)=>b.onclick=()=>{pick(i,1);$('#services').scrollIntoView()});
pick(0);

if(window.THREE)try{start()}catch(e){console.error(e)}

function start(){
const T=THREE,cv=$('#gl'),small=innerWidth<760;
const rd=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
rd.setPixelRatio(Math.min(devicePixelRatio,small?1.6:2));
rd.outputEncoding=T.sRGBEncoding;rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.12;
rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.5,400);
const SUN=new T.Vector3(-.72,.62,.62).normalize();
sc.add(new T.HemisphereLight('#bfe9ff','#2a4a4a',.42));
const sun=new T.DirectionalLight('#ffdcb8',2.15);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1024:2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;
sun.shadow.camera.near=5;sun.shadow.camera.far=70;sc.add(sun,sun.target);
const rim=new T.DirectionalLight('#3fd6d0',.55);rim.position.set(8,-2,-6);sc.add(rim);

let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const col=c=>new T.Color(c);
const lin=c=>col(c).convertSRGBToLinear();
const mat=(c,o={})=>{const m=new T.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.55,metalness:.05},o));return m};
const glow=(c,k=1.6)=>new T.MeshBasicMaterial({color:lin(c).multiplyScalar(k)});
const M={spire:mat('#4fb3ae',{roughness:.3}),white:mat('#f6f2ea'),grey:mat('#c4ccc9'),dark:mat('#1b2c33',{roughness:.4}),leaf:mat('#4fa873',{roughness:.9}),leaf2:mat('#7cc58a',{roughness:.9}),wood:mat('#a8714a'),
 glass:mat('#a9e6ee',{transparent:true,opacity:.3,roughness:.08,metalness:.1,depthWrite:false}),pane:mat('#1f6f80',{roughness:.15,metalness:.15,emissive:lin('#0d4a57'),emissiveIntensity:.5}),lamp:glow('#ffd28a',1.7),yellow:mat('#ffc94f'),red:mat('#ef5b3c')};
const anim=[];

// ---- sky ----
const skyU={a:{value:col('#04191c')},b:{value:col('#0d5559')},g:{value:new T.Vector2(.7,.5)},r:{value:1}};
const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:skyU,depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}',
 fragmentShader:'varying vec2 u;uniform vec3 a,b;uniform vec2 g;uniform float r;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){vec2 d=(u-g)*vec2(r,1.);float k=exp(-dot(d,d)*2.6);vec3 c=mix(a,b,clamp(k*.85+(1.-u.y)*.22,0.,1.));gl_FragColor=vec4(c+(h(u*900.)-.5)*.012,1.);}'}));
sky.frustumCulled=false;sky.renderOrder=-10;sc.add(sky);
const sp=[];for(let i=0;i<700;i++){const v=new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(170);sp.push(v.x,v.y,v.z)}
const stars=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(sp,3)),new T.PointsMaterial({color:'#dff5ee',size:1.9,sizeAttenuation:false,transparent:true,opacity:.8}));sc.add(stars);

// ---- planet ----
const world=new T.Group();sc.add(world);
const dir=(lat,lon)=>new T.Vector3(Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon));
const sites=[...D,POLE];sites.forEach(d=>d.v=dir(d.lat,d.lon));
const hash=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
const mix=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t);
function noise(x,y,z){const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),u=sm(x-a),v=sm(y-b),w=sm(z-c);const f=(i,j,k)=>hash(a+i,b+j,c+k);
 return mix(mix(mix(f(0,0,0),f(1,0,0),u),mix(f(0,1,0),f(1,1,0),u),v),mix(mix(f(0,0,1),f(1,0,1),u),mix(f(0,1,1),f(1,1,1),u),v),w)}
const near=v=>{let a=9;for(const s of sites)a=Math.min(a,v.angleTo(s.v));return a};
function land(v){ // height above sea radius; <0 is sea
 let n=noise(v.x*2.1+5,v.y*2.1+3,v.z*2.1+9)*.65+noise(v.x*4.6,v.y*4.6,v.z*4.6)*.35-.5;
 const a=near(v),k=1-sm(Math.min(1,Math.max(0,(a-.24)/.2)));
 n=mix(n,.1,k);if(n<.005)return -.12;return .1+Math.floor(Math.min(n,.34)*18)*.055*(1-k)+.05*k;}
{
 const g=new T.IcosahedronGeometry(R,small?34:52),p=g.attributes.position,c=new Float32Array(p.count*3),v=new T.Vector3(),sand=lin('#f1d3a4'),gr=lin('#3f9a6e'),gr2=lin('#24735a'),hi=lin('#efeade');
 for(let i=0;i<p.count;i+=3){let mx=0;for(let j=0;j<3;j++){v.fromBufferAttribute(p,i+j).normalize();const h=land(v);mx=Math.max(mx,h);v.multiplyScalar(R+h);p.setXYZ(i+j,v.x,v.y,v.z)}
  const q=mx<.13?sand:mx<.2?gr:mx<.33?gr2:hi;const s=.92+rnd()*.14;for(let j=0;j<3;j++){c[(i+j)*3]=q.r*s;c[(i+j)*3+1]=q.g*s;c[(i+j)*3+2]=q.b*s}}
 g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true}));m.receiveShadow=true;m.castShadow=true;world.add(m);
 const sea=new T.Mesh(new T.SphereGeometry(R,96,64),mat('#0a7886',{roughness:.42,metalness:.1}));sea.receiveShadow=true;world.add(sea);
}
const air=new T.Mesh(new T.SphereGeometry(R*1.17,64,48),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{s:{value:SUN},k:{value:1}},
 vertexShader:'varying vec3 n,p,w;void main(){n=normalize(normalMatrix*normal);w=normalize(mat3(modelMatrix)*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}',
 fragmentShader:'varying vec3 n,p,w;uniform vec3 s;uniform float k;void main(){float f=clamp(dot(n,normalize(p)),0.,1.);f=pow(smoothstep(0.,.56,f),2.4);float d=clamp(dot(w,s)*.7+.45,.08,1.);gl_FragColor=vec4(mix(vec3(.1,.55,.6),vec3(1.,.72,.5),d*d*.7)*d,f*.75*k);}'}));sc.add(air);

// ---- instanced city, trees, clouds, pods ----
const UP=new T.Vector3(0,1,0),O=new T.Object3D();
function inst(geo,m,list,shadow=true){const I=new T.InstancedMesh(geo,m,list.length);list.forEach((o,i)=>{O.position.copy(o.v).multiplyScalar(o.r);O.quaternion.setFromUnitVectors(UP,o.v);O.rotateY(o.y||0);O.scale.set(o.sx,o.sy,o.sz||o.sx);O.updateMatrix();I.setMatrixAt(i,O.matrix);if(o.c)I.setColorAt(i,o.c)});I.castShadow=shadow;I.receiveShadow=true;world.add(I);return I}
const wc=document.createElement('canvas');wc.width=64;wc.height=128;{const x=wc.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,64,128);for(let j=0;j<16;j++)for(let i=0;i<6;i++)if(rnd()<.5){x.fillStyle=rnd()<.8?'#ffc27a':'#9ff0e6';x.fillRect(4+i*10,4+j*8,6,4)}}
const wt=new T.CanvasTexture(wc);wt.encoding=T.sRGBEncoding;
const tower=new T.MeshStandardMaterial({color:'#fff',roughness:.5,emissive:'#ffffff',emissiveMap:wt,emissiveIntensity:.85});
const pal2=['#ff7a59','#f6f2ea','#ffc94f','#7fd8d0'],pal=['#f6f2ea','#f6f2ea','#e2e7e2','#ffd9c9','#bfe3df','#ffe3a6'].map(lin),box=[],cyl=[],dome=[],tree=[],v=new T.Vector3();
const spot=(s,a0,a1)=>{const a=a0+rnd()*(a1-a0),b=rnd()*TAU;const t=new T.Vector3(0,1,0).cross(s).normalize(),u=s.clone().cross(t);return s.clone().multiplyScalar(Math.cos(a)).addScaledVector(t,Math.sin(a)*Math.cos(b)).addScaledVector(u,Math.sin(a)*Math.sin(b)).normalize()};
for(let i=0;i<(small?620:1250);i++){const s=sites[i%9].v,p=spot(s,.235,.4),aa=p.angleTo(s);if(land(p)<0||Math.abs(aa-.295)<.013)continue;const q=rnd(),h=(.14+Math.pow(rnd(),2.6)*.8)*(aa<.3?1:.75),w=.13+rnd()*.15,o={v:p,r:R+.1+h/2,y:rnd()*TAU,sx:w,sy:h,c:pal[rnd()*6|0]};(q<.62?box:cyl).push(o);if(q>.8)dome.push({v:p,r:R+.1+h,sx:w*.5,sy:w*.5,c:pal[rnd()*6|0]})}
for(let i=0;i<(small?500:1000);i++){v.set(rnd()-.5,rnd()-.5,rnd()-.5).normalize();const h=land(v);if(h<.12||near(v)<.23)continue;const s=.1+rnd()*.13;tree.push({v:v.clone(),r:R+h+s*.8,sx:s,sy:s*1.7,c:lin(rnd()<.5?'#3f9268':'#77c08a')})}
inst(new T.BoxGeometry(1,1,1),tower,box);inst(new T.CylinderGeometry(.5,.5,1,14),tower,cyl);inst(new T.SphereGeometry(1,14,8,0,TAU,0,Math.PI/2),mat('#fff',{roughness:.3}),dome);inst(new T.IcosahedronGeometry(1,1),mat('#fff',{roughness:.95,flatShading:true}),tree);
const puffN=[],puffS=[];for(let i=0;i<24;i++){const no=i%2,puff=no?puffN:puffS,la=(no?1:-1)*(.84+rnd()*.24),lo=rnd()*TAU;for(let j=0;j<5;j++){const s=(.28+rnd()*.34)*(1-Math.abs(j-2)*.18);puff.push({v:dir(la+(rnd()-.5)*.06,lo+(j-2)*.07),r:R*1.17+rnd()*.12,sx:s*1.25,sy:s*.7,sz:s})}}
const cm=mat('#ffffff',{roughness:1,emissive:lin('#4a7a80'),emissiveIntensity:.35}),clouds=new T.Group(),cN=inst(new T.SphereGeometry(1,14,10),cm,puffN),cS=inst(new T.SphereGeometry(1,14,10),cm,puffS);clouds.add(cN,cS);sc.add(clouds);
const road=new T.MeshBasicMaterial({color:lin('#ffb27a').multiplyScalar(1.25)}),lanes=[];
for(const s of sites){const q=new T.Quaternion().setFromUnitVectors(UP,s.v);const m=new T.Mesh(new T.TorusGeometry(Math.sin(.295)*(R+.17),.022,6,110),road);m.position.copy(s.v).multiplyScalar(Math.cos(.295)*(R+.17));m.quaternion.copy(q).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2));world.add(m);
 for(let j=0;j<5;j++)lanes.push({s:s.v,q,o:rnd()*TAU,w:(j%2?-1:1)*(.18+rnd()*.12)});
 for(let j=0;j<4;j++){const a=.7+j*1.62+rnd()*.3,an=.335,p=new T.Vector3(Math.sin(an)*Math.cos(a),Math.cos(an),Math.sin(an)*Math.sin(a)).applyQuaternion(q);if(land(p)<0)continue;
  const t=new T.Group(),H=1.15+rnd()*.75,pf=[];for(let k=0;k<=12;k++){const f=k/12;pf.push(new T.Vector2(.2*(1-f*.62)+.05*Math.sin(f*9),f*H))}pf.push(new T.Vector2(0,H+.35));
  const body=new T.Mesh(new T.LatheGeometry(pf,20),j%2?M.white:M.spire);body.castShadow=true;t.add(body);for(let k=1;k<4;k++){const e=new T.Mesh(new T.TorusGeometry(.2*(1-k/4*.62)+.07,.016,6,30),M.lamp);e.rotation.x=Math.PI/2;e.position.y=H*k/4;t.add(e)}
  t.position.copy(p).multiplyScalar(R+.12);t.quaternion.setFromUnitVectors(UP,p);world.add(t)}}
const cars=new T.InstancedMesh(new T.BoxGeometry(.06,.05,.15),mat('#fff',{roughness:.3}),lanes.length);lanes.forEach((l,i)=>cars.setColorAt(i,lin(pal2[i%4])));world.add(cars);
const PN=small?40:80,pods=new T.InstancedMesh(new T.SphereGeometry(1,10,6),mat('#fff',{roughness:.25,emissive:lin('#ffb08f'),emissiveIntensity:.5}),PN),pd=[];world.add(pods);
for(let i=0;i<PN;i++){const ax=new T.Vector3(rnd()-.5,(rnd()-.5)*2.4,rnd()-.5).normalize(),t=new T.Vector3(1,.3,.2).cross(ax).normalize();pd.push({t,u:ax.clone().cross(t),r:R+1.5+rnd()*1.8,s:(rnd()<.5?-1:1)*(.05+rnd()*.09),o:rnd()*TAU});pods.setColorAt(i,lin(D[i%8].c))}
const tg=new T.ConeGeometry(.6,1,8,1,true);tg.rotateX(-Math.PI/2);tg.translate(0,0,-.6);const tails=new T.InstancedMesh(tg,new T.MeshBasicMaterial({color:lin('#ffc49a').multiplyScalar(1.3),transparent:true,opacity:.42,depthWrite:false,blending:T.AdditiveBlending}),PN);world.add(tails);pods.frustumCulled=tails.frustumCulled=false;
const A=new T.Vector3(),B=new T.Vector3();
anim.push(t=>{pd.forEach((p,i)=>{const a=p.o+t*p.s;A.copy(p.t).multiplyScalar(Math.cos(a)).addScaledVector(p.u,Math.sin(a));B.copy(p.t).multiplyScalar(-Math.sin(a)).addScaledVector(p.u,Math.cos(a));O.position.copy(A).multiplyScalar(p.r);O.up.copy(A);O.lookAt(B.add(O.position));O.scale.set(.06,.045,.17);O.updateMatrix();pods.setMatrixAt(i,O.matrix);O.scale.set(.06,.045,.85);O.updateMatrix();tails.setMatrixAt(i,O.matrix)});lanes.forEach((l,i)=>{const a=l.o+t*l.w,s=Math.sin(.295),c=Math.cos(.295);A.set(s*Math.cos(a),c,s*Math.sin(a)).applyQuaternion(l.q);B.set(-Math.sin(a),0,Math.cos(a)).applyQuaternion(l.q);O.position.copy(A).multiplyScalar(R+.21);O.up.copy(A);O.lookAt(B.add(O.position));O.scale.set(1,1,1);O.updateMatrix();cars.setMatrixAt(i,O.matrix)});cars.instanceMatrix.needsUpdate=tails.instanceMatrix.needsUpdate=true;O.up.copy(UP);pods.instanceMatrix.needsUpdate=true;clouds.rotation.y=t*.012});

// ---- links between districts ----
const linkU={t:{value:0},k:{value:.3}},links=[];
const link=(a,b,c)=>{const pts=[];for(let i=0;i<=24;i++){const f=i/24,p=a.clone().lerp(b,f).normalize();pts.push(p.multiplyScalar(R+.5+Math.sin(f*Math.PI)*2.3))}
 const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),60,.035,6),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:linkU.t,k:linkU.k,c:{value:col(c)},o:{value:links.length*.37}},vertexShader:'varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying float x;uniform float t,k,o;uniform vec3 c;void main(){float p=fract(x-t*.22-o);p=pow(p,9.);gl_FragColor=vec4(mix(c,vec3(1.),p*.7),(.22+p)*k);}'}));links.push(m);world.add(m)};
D.forEach((d,i)=>{link(d.v,D[(i+1)%8].v,d.c);link(POLE.v,d.v,d.c)});

// ---- orbital ring with trains ----
const ring=new T.Group();ring.rotation.set(.42,0,-.3);sc.add(ring);
const rail=new T.Mesh(new T.TorusGeometry(14.3,.07,8,220),mat('#f6f2ea',{transparent:true}));rail.rotation.x=Math.PI/2;ring.add(rail);
const rail2=new T.Mesh(new T.TorusGeometry(14.65,.03,6,220),new T.MeshBasicMaterial({color:lin('#ff7a59').multiplyScalar(1.5),transparent:true}));rail2.rotation.x=Math.PI/2;ring.add(rail2);
const trains=[];for(let k=0;k<3;k++)for(let j=0;j<5;j++){const m=new T.Mesh(cap(.17,.42),j?M.white:M.red);m.a=k*TAU/3+j*.056;ring.add(m);trains.push(m)}
anim.push(t=>trains.forEach(m=>{const a=m.a-t*.16;m.position.set(Math.cos(a)*14.3,.2,Math.sin(a)*14.3);m.rotation.set(0,-a,0)}));

// ---- model helpers ----
function cap(r,l){const p=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push(new T.Vector2(Math.sin(a)*r,-l/2-Math.cos(a)*r))}for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push(new T.Vector2(Math.cos(a)*r,l/2+Math.sin(a)*r))}const g=new T.LatheGeometry(p,24);g.rotateX(Math.PI/2);return g}
const cy=(a,b,h,n=32)=>new T.CylinderGeometry(a,b,h,n),bx=(x,y,z)=>new T.BoxGeometry(x,y,z),sph=(r,n=24)=>new T.SphereGeometry(r,n,n*.7|0),tor=(r,t,a=TAU)=>new T.TorusGeometry(r,t,12,64,a);
const put=(g,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=geo.isGroup?geo:new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);if(o.isMesh&&!m.transparent&&!m.isMeshBasicMaterial){o.castShadow=o.receiveShadow=true}g.add(o);return o};
const bush=(g,x,z,s=.16,y=0)=>{put(g,cy(.02,.03,s*1.2,6),M.wood,x,y+s*.6,z);put(g,new T.IcosahedronGeometry(s,1),rnd()<.5?M.leaf:M.leaf2,x,y+s*1.7,z)};
const beam=(c,o=.2)=>new T.MeshBasicMaterial({color:lin(c),transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
const ext=(s,d,b=.03)=>{const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:16});g.center();return g};

const build={
home(g,ac){
 put(g,cy(.13,.2,2.3),M.grey,0,1.15,0);
 [[.55,.42,0,.5],[1.2,-.4,.05,-.25],[1.85,.34,-.05,.9]].forEach(([y,x,z,r],i)=>{const h=new T.Group();put(h,cap(.42,.75),i===1?ac:M.white);put(h,cy(.31,.31,.06),M.pane,0,.03,.78,Math.PI/2);put(h,tor(.32,.035),M.lamp,0,.03,.79);[-.25,.12].forEach(q=>put(h,bx(.05,.2,.26),M.lamp,.4,.06,q));put(h,cy(.36,.36,.05),M.leaf2,0,.41,-.1);bush(h,.08,-.2,.09,.42);bush(h,-.13,.05,.07,.42);put(g,h,0,x,y,z,0,r,0);anim.push(t=>{h.position.y=y+Math.sin(t*.9+i*2)*.03})});
 const bot=new T.Group();put(bot,sph(.17),M.white);put(bot,bx(.2,.1,.06),M.dark,0,.02,.14);[-.05,.05].forEach(x=>put(bot,sph(.022,8),M.lamp,x,.03,.18));put(bot,tor(.2,.02),ac,0,-.09,0,Math.PI/2);put(g,bot);
 anim.push(t=>{const a=t*.45;bot.position.set(Math.cos(a)*1.35,.7+Math.sin(t*2)*.08,Math.sin(a)*1.35);bot.rotation.y=-a});
 [[1.3,.7],[-1.3,.8],[-1.2,-.8],[1.25,-.9],[.2,1.4]].forEach(p=>bush(g,p[0],p[1],.17,.05))},
move(g,ac){
 put(g,cy(.95,1.05,.14),M.dark,-.3,.07,0);put(g,tor(.72,.03),M.lamp,-.3,.15,0,Math.PI/2);
 const r=new T.Group(),pf=[[0,0],[.2,0],[.28,.25],[.31,.7],[.27,1.15],[.15,1.55],[0,1.78]].map(p=>new T.Vector2(...p));
 put(r,new T.LatheGeometry(new T.SplineCurve(pf).getPoints(30),28),M.white,0,.22,0);put(r,cy(.317,.312,.16),ac,0,.83,0);put(r,sph(.1),M.pane,0,1.28,.2);put(r,tor(.1,.022),M.red,0,1.28,.225);
 for(let i=0;i<3;i++){const f=new T.Group(),s=new T.Shape();s.moveTo(0,0);s.lineTo(.32,-.2);s.lineTo(.3,.12);s.lineTo(0,.5);put(f,ext(s,.03,.01),M.red,.38,.42,0);put(r,f,0,0,0,0,0,i*TAU/3)}
 const fl=put(r,new T.ConeGeometry(.17,1,18,1,true),beam('#ffb35c',.9),0,-.3,0,Math.PI);const fl2=put(r,new T.ConeGeometry(.09,.6,14,1,true),beam('#ffffff',.95),0,-.1,0,Math.PI);
 put(g,r,0,-.3,0,0);put(g,bx(.12,2,.12),M.grey,-1,1,-.2);[.6,1.1,1.6].forEach(y=>put(g,bx(.45,.05,.08),M.red,-.8,y,-.2));
 anim.push(t=>{const p=(t%14)/14,u=p<.3?0:p<.62?Math.pow((p-.3)/.32,2.4):p<.94?Math.pow((.94-p)/.32,2.4):0,on=(p>.24&&p<.94);r.position.y=.02+u*7;fl.visible=fl2.visible=on;const k=.8+Math.sin(t*50)*.15;fl.scale.y=k;fl2.scale.y=k});
 [[1,.16,.5,'red'],[1,.16,.92,'yellow'],[1,.46,.7,'white'],[1.2,.16,-.5,'white']].forEach(([x,y,z,m])=>{put(g,bx(.72,.28,.34),M[m],x,y+.02,z);for(let i=0;i<5;i++)put(g,bx(.03,.24,.36),M.grey,x-.28+i*.14,y+.02,z)});
 const dr=new T.Group();put(dr,bx(.3,.1,.3),M.white);put(dr,bx(.26,.24,.26),M.wood,0,-.2,0);const ro=[];[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([a,b])=>{put(dr,cy(.02,.02,.42,6),M.dark,a*.16,.03,b*.16,Math.PI/2,0,-a*b*Math.PI/4);ro.push(put(dr,bx(.4,.012,.045),M.grey,a*.31,.09,b*.31))});put(g,dr);
 anim.push(t=>{dr.position.set(1.05+Math.sin(t*.5)*.35,1.45+Math.sin(t*1.4)*.12,.3+Math.cos(t*.5)*.5);ro.forEach(o=>o.rotation.y=t*22)})},
food(g,ac){
 put(g,cy(1.32,1.38,.16,48),M.white,0,.08,0);put(g,sph(1.25,40).clone(),M.glass,0,.14,0);for(let i=0;i<4;i++)put(g,tor(1.26,.02,Math.PI),M.white,0,.14,0,0,i*Math.PI/4,0);
 const core=new T.Group();[[.78,.3],[.62,.58],[.46,.84],[.28,1.06]].forEach(([r,y],i)=>{put(core,cy(r,r-.05,.05),M.white,0,y,0);const n=11-i*2;for(let j=0;j<n;j++){const a=j/n*TAU;put(core,new T.IcosahedronGeometry(.085,1),[M.leaf,M.leaf2,M.red,M.leaf][(j+i)%4],Math.cos(a)*(r-.09),y+.09,Math.sin(a)*(r-.09))}});put(core,cy(.07,.09,1.2),M.grey,0,.7,0);put(core,sph(.08),M.lamp,0,1.27,0);put(g,core);anim.push(t=>core.rotation.y=t*.18);
 const pot=new T.Group();put(pot,cy(.3,.24,.3),M.red,0,.15,0);put(pot,cy(.32,.32,.05),M.white,0,.32,0);put(pot,sph(.06),M.dark,0,.38,0);put(g,pot,0,1.52,.05,.75);
 const st=[0,1,2].map(()=>put(g,sph(.1,12),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.5,depthWrite:false})));anim.push(t=>st.forEach((s,i)=>{const p=(t*.35+i/3)%1;s.position.set(1.52+Math.sin(p*7+i)*.08,.5+p*.9,.75);s.scale.setScalar(.6+p*1.3);s.material.opacity=.5*(1-p)}));
 bush(g,-1.6,.6,.16);bush(g,-1.5,-.8,.18);bush(g,1.5,-.8,.18)},
care(g,ac){
 put(g,cy(1.1,1.2,.42,48),M.white,0,.21,0);put(g,cy(1.115,1.13,.17,48),M.pane,0,.25,0);put(g,cy(.95,.95,.06,48),ac,0,.45,0);for(let i=0;i<12;i++){const a=i/12*TAU;put(g,bx(.12,.1,.03),M.lamp,Math.sin(a)*1.125,.25,Math.cos(a)*1.125,0,a,0)}
 put(g,tor(.62,.045),M.white,0,.5,0,Math.PI/2);put(g,cy(.62,.3,1.1,40,1),beam('#ff9db0',.16),0,1.02,0);
 const s=new T.Shape();s.moveTo(0,-.55);s.bezierCurveTo(-.75,-.05,-.62,.5,-.3,.5);s.bezierCurveTo(-.12,.5,0,.36,0,.25);s.bezierCurveTo(0,.36,.12,.5,.3,.5);s.bezierCurveTo(.62,.5,.75,-.05,0,-.55);
 const h=put(g,ext(s,.2,.07),mat('#ff5470',{roughness:.25,emissive:lin('#ff5470'),emissiveIntensity:.35}),0,1.55,0);const o1=put(g,tor(.95,.02),M.lamp,0,1.55,0),o2=put(g,sph(.07),ac);
 anim.push(t=>{const b=t*1.1%1,k=1+.13*Math.exp(-b*9)+.09*Math.exp(-Math.pow((b-.24)*12,2));h.scale.setScalar(k);h.rotation.y=Math.sin(t*.7)*.45;h.position.y=1.6+Math.sin(t)*.05;o1.rotation.set(1.25,Math.sin(t*.4)*.3,t*.3);o2.position.set(Math.cos(t*1.3)*.95,1.6+Math.sin(t*1.3)*.28,Math.sin(t*1.3)*.9)});
 [[1.5,.7],[-1.5,.7],[-1.4,-.9],[1.4,-.9]].forEach(p=>bush(g,p[0],p[1],.17))},
print(g,ac){
 put(g,bx(2,.2,1.5),M.dark,0,.1,0);[-.9,.9].forEach(x=>[-.62,.62].forEach(z=>put(g,bx(.1,2.05,.1),M.white,x,1.2,z)));[-.62,.62].forEach(z=>put(g,bx(1.9,.12,.12),M.white,0,2.25,z));[-.9,.9].forEach(x=>put(g,bx(.12,.12,1.34),ac,x,2.25,0));
 const s=new T.Shape();[[-.24,.62],[-.1,.52],[.1,.52],[.24,.62],[.66,.34],[.5,.06],[.35,.16],[.35,-.62],[-.35,-.62],[-.35,.16],[-.5,.06],[-.66,.34]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));
 const plane=new T.Plane(new T.Vector3(0,-1,0),0),tm=mat('#ff6a4a',{roughness:.8,clippingPlanes:[plane],clipShadows:true,side:T.DoubleSide});rd.localClippingEnabled=true;
 const sh=new T.Group();put(sh,ext(s,.16,.05),tm);put(sh,cy(.15,.15,.02,32),mat('#ffe08a',{clippingPlanes:[plane]}),0,.1,.142,Math.PI/2);put(g,sh,0,0,1.02,0);put(g,cy(.62,.66,.08),M.grey,0,.24,0);
 const head=new T.Group();put(head,bx(1.8,.07,.07),M.grey);const nz=new T.Group();put(nz,bx(.26,.24,.26),ac);put(nz,new T.ConeGeometry(.08,.16,16),M.dark,0,-.19,0,Math.PI);put(nz,sph(.045,10),glow('#fff0b0',2),0,-.27,0);put(head,nz);put(g,head);
 const lp=new T.Vector3(),q=new T.Quaternion(),lz=put(g,bx(1.5,.012,.5),beam('#ffe08a',.55));
 anim.push(t=>{const p=(t%9)/9,f=Math.min(1,p/.72),y=.32+f*1.42;head.position.y=y+.3;nz.position.x=Math.sin(t*7)*.55*(f<1?1:0);lz.position.y=y;lz.visible=f<1;sh.rotation.y=f<1?0:(p-.72)/.28*TAU;g.updateWorldMatrix(true,false);lp.set(0,y,0).applyMatrix4(g.matrixWorld);g.getWorldQuaternion(q);plane.normal.set(0,-1,0).applyQuaternion(q);plane.constant=-plane.normal.dot(lp)});
 [['red',-1.35,.5],['yellow',-1.45,-.2],['white',1.4,.4]].forEach(([m,x,z])=>{put(g,cy(.2,.2,.42),M[m],x,.21,z);put(g,cy(.24,.24,.04),M.grey,x,.43,z)})},
travel(g,ac){
 put(g,cy(1.2,1.35,.16,48),M.white,0,.08,0);put(g,tor(1.02,.13),M.white,0,1.28,0);put(g,tor(1.02,.05),M.lamp,0,1.28,.12);for(let i=0;i<8;i++){const a=i/8*TAU+.39;put(g,bx(.24,.3,.34),i%2?ac:M.dark,Math.cos(a)*1.05,1.28+Math.sin(a)*1.05,0,0,0,a)}
 const pm=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{t:linkU.t},vertexShader:'varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float t;void main(){float r=length(u)*2.,a=atan(u.y,u.x);float w=sin(a*3.+r*9.-t*2.2)*.5+.5;vec3 c=mix(vec3(.35,.78,.97),vec3(1.,.93,.78),w*(1.-r)+pow(1.-r,3.));gl_FragColor=vec4(c,.42+.4*w*r);}'});
 put(g,new T.CircleGeometry(.95,48),pm,0,1.28,0);
 const s=new T.Group();put(s,cap(.13,.5),M.white);put(s,sph(.1),M.pane,0,.07,.24);const w=new T.Shape();w.moveTo(0,.3);w.lineTo(.62,-.22);w.lineTo(.62,-.34);w.lineTo(0,-.24);w.lineTo(-.62,-.34);w.lineTo(-.62,-.22);const wg=ext(w,.02,.012);wg.rotateX(Math.PI/2);put(s,wg,M.red,0,-.02,-.05);put(s,bx(.03,.22,.18),M.red,0,.16,-.3);put(s,new T.ConeGeometry(.08,.5,12,1,true),beam('#8ed2f7',.9),0,0,-.6,-Math.PI/2);put(g,s);
 const c=new T.CatmullRomCurve3([[0,1.28,-1.6],[0,1.28,0],[0,1.3,1.6],[1.5,1.9,2.1],[2.4,2.5,.4],[1.6,2.7,-1.8],[.2,2,-2.6]].map(p=>new T.Vector3(...p)),true),p=new T.Vector3(),q=new T.Vector3();
 anim.push(t=>{const u=t*.09%1;c.getPointAt(u,p);c.getPointAt((u+.02)%1,q);s.position.copy(p);A.copy(q).sub(p).normalize();s.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),A)});
 [[1.55,.6],[-1.55,.6],[-1.45,-.8]].forEach(p=>bush(g,p[0],p[1],.17))},
learn(g,ac){
 [[1.45,.12],[1.15,.24],[.85,.36]].forEach(([r,y],i)=>put(g,cy(r,r+.04,.13,48),i%2?ac:M.white,0,y-.05,0));for(let j=0;j<10;j++){const a=j/10*TAU;put(g,cap(.05,.1),[M.red,M.yellow,M.dark][j%3],Math.cos(a)*1.3,.23,Math.sin(a)*1.3,Math.PI/2)}
 put(g,cy(.1,.22,.6),M.white,0,.7,0);put(g,sph(.36,32),mat('#ffd05e',{emissive:lin('#ff9a3c'),emissiveIntensity:.6}),0,1.5,0);
 [[.62,.12,'red',.9],[.86,.15,'white',-.6],[1.12,.11,'leaf2',.42]].forEach(([r,s,m,w],i)=>{const o=new T.Group(),k=new T.Group();put(k,tor(r,.022),i===1?ac:M.white,0,0,0,Math.PI/2);const b=put(k,sph(s),M[m],r,0,0);if(i===1)put(b,tor(.24,.025),M.yellow,0,0,0,1.2);put(o,k);put(g,o,0,0,1.5,0,.35-i*.4,0,.25*i-.2);anim.push(t=>k.rotation.y=t*w+i*2)});
 bush(g,1.65,.6,.14);bush(g,-1.65,.6,.14)},
studio(g,ac){
 for(let i=0;i<3;i++){const a=i*TAU/3+.52;put(g,cy(.045,.06,1.15,10),M.dark,Math.sin(a)*.38,.5,Math.cos(a)*.38,-Math.cos(a)*.6,0,Math.sin(a)*.6)}
 const c=new T.Group();put(c,bx(1.35,.92,.62),M.white);put(c,bx(1.37,.2,.64),ac,0,.12,0);put(c,bx(.5,.2,.4),M.dark,0,.55,0);put(c,cy(.09,.09,.12),M.red,.48,.5,0);const z=new T.Group();put(z,cy(.42,.42,.4,40),M.dark,0,0,.45,Math.PI/2);put(z,cy(.36,.36,.36,40),M.grey,0,0,.72,Math.PI/2);put(z,tor(.33,.05),M.red,0,0,.92);put(z,sph(.3,32),M.pane,0,0,.75);put(z,sph(.05,10),glow('#fff',1.4),-.1,.12,1.02);put(c,z,0,0,-.02,0);put(g,c,0,0,1.42,0);
 anim.push(t=>{c.rotation.y=Math.sin(t*.4)*.5-.1;c.rotation.x=Math.sin(t*.6)*.08;z.position.z=Math.sin(t*.8)*.08;z.rotation.z=Math.sin(t*.8)*.6});
 [[-1.35,.5,.7],[1.35,.5,-.7],[0,-1.5,3.14]].forEach(([x,q,r],i)=>{const l=new T.Group();put(g,cy(.03,.05,1.1,8),M.grey,x,.55,q);put(l,cy(.2,.13,.28,24),M.dark,0,0,0);put(l,cy(.18,.18,.02,24),M.lamp,0,.15,0);put(l,cy(.75,.17,2.6,28,1),beam(['#ffd28a','#ff9db0','#8ed2f7'][i],.17),0,1.45,0);put(g,l,0,x,1.15,q);anim.push(t=>l.rotation.set(Math.sin(t*.7+i*2)*.4,0,Math.cos(t*.55+i)*.45))})},
pole(g){
 const hm=new T.LineBasicMaterial({color:lin('#7ff0e2').multiplyScalar(1.4),transparent:true,opacity:.75}),parts=[[1.5,.3,1.5,0,.15,0],[1.1,.55,1.1,0,.6,0],[.55,.7,.55,-.2,1.25,-.1],[.4,.35,.4,.3,1.06,.25],[.12,.6,.12,-.2,1.9,-.1]].map((p,i)=>{const b=put(g,bx(p[0],p[1],p[2]),i%2?M.red:M.white);const e=new T.LineSegments(new T.EdgesGeometry(bx(p[0],p[1],p[2])),hm);e.position.set(p[3],p[4],p[5]);g.add(e);return {b,p}});
 put(g,tor(1.35,.03),M.lamp,0,.04,0,Math.PI/2);const cr=[0,1].map(()=>{const d=new T.Group();put(d,sph(.13),M.white);put(d,tor(.22,.025),M.yellow,0,0,0,Math.PI/2);put(d,cy(.16,.01,.9,18,1),beam('#7ff0e2',.35),0,-.5,0,Math.PI);put(g,d);return d});
 anim.push(t=>{const u=t%12;parts.forEach(({b,p},i)=>{const k=Math.min(1,Math.max(0,(u-.6-i*1.4)/1.1)),e=1-Math.pow(1-k,3),out=u>10.8?Math.max(0,1-(u-10.8)/1):1;b.position.set(p[3],p[4]+(1-e)*1.6,p[5]);b.scale.setScalar(Math.max(.001,e*out))});cr.forEach((d,i)=>d.position.set(Math.cos(t*.6+i*Math.PI)*1.05,2.4+Math.sin(t*1.3+i)*.15,Math.sin(t*.6+i*Math.PI)*1.05))})}
};
sites.forEach((d,i)=>{
 const g=new T.Group();g.rotation.order='YXZ';g.rotation.y=d.lon;g.rotation.x=Math.PI/2-d.lat;g.position.copy(d.v).multiplyScalar(R+.2);
 const ac=mat(d.c||'#7ff0e2');put(g,cy(2.02,2.15,.3,6),M.grey,0,-.05,0);put(g,cy(1.94,1.94,.06,6),M.white,0,.12,0);for(let k=0;k<6;k++){const a=k*TAU/6;put(g,cy(.04,.05,.34,8),M.dark,Math.sin(a)*1.85,.3,Math.cos(a)*1.85);put(g,sph(.065,10),d.c?glow(d.c,1.5):M.lamp,Math.sin(a)*1.85,.5,Math.cos(a)*1.85)}
 const m=new T.Group();m.position.y=.15;m.scale.setScalar(.95);g.add(m);world.add(g);g.updateWorldMatrix(true,true);build[d.k||'pole'](m,ac)});

// ---- camera stages ----
let W=1,H=1,asp=1;
function size(){W=innerWidth;H=innerHeight;asp=W/H;rd.setSize(W,H,false);cam.aspect=asp;cam.updateProjectionMatrix();skyU.r.value=asp}
addEventListener('resize',size);size();
const el=50*Math.PI/180,P0=new T.Vector3(0,Math.sin(el),Math.cos(el)).multiplyScalar(R+1.25),Dv=new T.Vector3(0,-Math.cos(el),Math.sin(el)).multiplyScalar(Math.cos(.46)).addScaledVector(P0.clone().normalize(),Math.sin(.46));
const secs=[...document.querySelectorAll('section')];
let yaw=-.35,spin=0,dragY=0,vel=0,active='hero',lastPick=0;
const S={pos:new T.Vector3(0,0,80),tgt:new T.Vector3(),yaw:-.35,pitch:.3,sx:0,sy:0,ring:1,link:.3,near:0,cn:1,a:col('#04191c'),b:col('#0d5559')};
function goal(){
 const nar=W<=760,far=Math.max(44,11.6/(.315*asp*(nar?1.02:1.25))),z=nar?Math.max(12.5,2.7/(.315*asp)):12.5;
 const side=nar?0:Math.min(.2,.12+W/16000);
 const ground=(d,dist)=>({pos:P0.clone().addScaledVector(Dv,dist),tgt:P0,yaw:-d.lon,pitch:d.lat-el,sx:nar?0:side*.85,sy:nar?-.27:0,ring:0,link:0,near:1,sky:d.sky,stars:.35});
 if(active==='services')return ground(D[cur],z);
 if(active==='partner')return ground(POLE,z*1.05);
 if(active==='account')return{pos:new T.Vector3(0,0,far*(nar?1.3:.93)),tgt:new T.Vector3(),yaw:null,pitch:.55,sx:side,sy:nar?-.22:0,ring:0,link:1.25,near:0,sky:['#04191c','#0f6a6c'],stars:.8};
 return{pos:new T.Vector3(0,0,far),tgt:new T.Vector3(),yaw:null,pitch:.24,sx:side,sy:nar?.21:.02,ring:1,link:.3,near:0,sky:['#04191c','#0e5a5e'],stars:.8}}
let down=null;
cv.addEventListener('pointerdown',e=>{down=e.clientX;vel=0;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(down===null)return;const d=(e.clientX-down)*.005;down=e.clientX;dragY+=d;vel=d;touched=true});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>down=null);
const wrap=a=>a-TAU*Math.round(a/TAU),ca=col('#000'),cb=col('#000'),wp=new T.Vector3(),wn=new T.Vector3(),cd=new T.Vector3();
let last=performance.now(),clock=3,first=true,wasGround=false;
function frame(now,forced){
 const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;const calm=still.matches;if(!calm)clock+=dt;
 const mid=H*.55;for(const s of secs){const r=s.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)active=s.dataset.s}
 const g=goal(),k=first||calm?1:1-Math.exp(-dt*2.6),gnd=g.yaw!==null;
 if(active==='services'){if(!lastPick)lastPick=now;if(!touched&&!calm&&now-lastPick>8000){pick(cur+1);lastPick=now}}else lastPick=0;
 if(gnd!==wasGround){if(!gnd)spin=S.yaw;dragY=0;wasGround=gnd}
 if(down===null){if(gnd)dragY*=Math.exp(-dt*1.2);else{dragY+=vel;vel*=Math.exp(-dt*3)}}
 let ty;if(gnd)ty=g.yaw+(calm?0:Math.sin(clock*.25)*.05)+Math.max(-.5,Math.min(.5,dragY*.6));else{if(!calm)spin+=dt*.07;ty=spin+dragY}
 S.yaw+=wrap(ty-S.yaw)*(gnd?k:Math.min(1,k*3));S.pitch+=(g.pitch-S.pitch)*k;S.pos.lerp(g.pos,k);S.tgt.lerp(g.tgt,k);
 for(const q of['sx','sy','ring','link','near'])S[q]+=(g[q]-S[q])*k;
 S.a.lerp(ca.set(g.sky[0]),k);S.b.lerp(cb.set(g.sky[1]),k);skyU.a.value.copy(S.a);skyU.b.value.copy(S.b);skyU.g.value.set(.5+S.sx,.5-S.sy+(S.near*.02));stars.material.opacity+=(g.stars-stars.material.opacity)*k;
 world.rotation.set(S.pitch,S.yaw,0);clouds.rotation.x=S.pitch;S.cn+=((active==='partner'?.75:1)-S.cn)*k;cN.scale.setScalar(S.cn);
 cam.position.copy(S.pos);cam.lookAt(S.tgt);cam.setViewOffset(W,H,-S.sx*W,-S.sy*H,W,H);cam.updateMatrixWorld();
 ring.visible=S.ring>.03;rail.material.opacity=S.ring;rail2.material.opacity=S.ring;ring.scale.setScalar(1+(1-S.ring)*.5);
 linkU.t.value=clock;linkU.k.value=S.link;links.forEach(l=>l.visible=S.link>.02);air.material.uniforms.k.value=1-S.near*.35;
 const half=mix(14,6,S.near);sun.target.position.copy(P0).multiplyScalar(S.near*.95);sun.position.copy(sun.target.position).addScaledVector(SUN,34);const c=sun.shadow.camera;c.left=c.bottom=-half;c.right=c.top=half;c.updateProjectionMatrix();
 for(const f of anim)f(clock);
 const show=active==='hero'&&S.near<.12;
 cd.copy(cam.position).normalize();
 sites.forEach((d,i)=>{if(i>7)return;const b=pinEls[i];if(!show){if(b.style.visibility!=='hidden')b.style.visibility='hidden';return}
  wn.copy(d.v).applyEuler(world.rotation);const on=wn.dot(cd)>.5;wp.copy(wn).multiplyScalar(R+2.9).project(cam);const x=(wp.x*.5+.5)*W,y=(-wp.y*.5+.5)*H;
  const ok=on&&x>70&&x<W-70&&y>150&&(W<=760?y>H*.47:x>W*.42);b.style.visibility=ok?'visible':'hidden';if(ok)b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%) translateY(-26px)`});
 rd.render(sc,cam);if(first){first=false;cv.classList.add('on')}
}
const loop=n=>{frame(n);requestAnimationFrame(loop)};requestAnimationFrame(loop);
}
}
