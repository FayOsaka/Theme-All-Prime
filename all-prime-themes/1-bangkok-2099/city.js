if(window.THREE)Promise.race([document.fonts.load('60px Chonburi','Prime ก').catch(()=>0),new Promise(r=>setTimeout(r,2500))]).then(()=>{
const T=THREE,TAU=Math.PI*2,$=q=>document.querySelector(q),cv=$('#gl'),small=innerWidth<760,still=matchMedia('(prefers-reduced-motion: reduce)');
const rd=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
rd.setPixelRatio(Math.min(devicePixelRatio,small?1.5:1.75));rd.outputEncoding=T.sRGBEncoding;rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.02;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(48,1,.3,600);sc.fog=new T.FogExp2('#6b1f2b',.0092);sc.fog.color.convertSRGBToLinear();
let seed=11;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.6},o)),glow=(c,k=1.5)=>new T.MeshBasicMaterial({color:lin(c).multiplyScalar(k)});
const add=(c,o)=>new T.MeshBasicMaterial({color:lin(c),transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false});
const put=(g,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=geo.isGroup?geo:new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);g.add(o);return o};
const bx=(x,y,z)=>new T.BoxGeometry(x,y,z),cy=(a,b,h,n=20)=>new T.CylinderGeometry(a,b,h,n),sp=(r,n=18)=>new T.SphereGeometry(r,n,n*.7|0);
const ticks=[],GOLD=mat('#ffc45a',{metalness:.4,roughness:.35,emissive:lin('#a8501c'),emissiveIntensity:.5}),DARK=mat('#2a1018'),IV=mat('#ffeeda'),LAMP=glow('#ffc070',1.7);
sc.add(new T.HemisphereLight('#ffb08a','#3c1a35',.78));const back=new T.DirectionalLight('#ff8f4d',2.2);back.position.set(-.35,.34,-1);sc.add(back);const front=new T.DirectionalLight('#ffb49c',.5);front.position.set(.3,.7,1);sc.add(front);
const near=[0,1].map(()=>{const l=new T.PointLight('#fff',0,26,1.4);sc.add(l);return l});

// sky
const sky=new T.Mesh(new T.SphereGeometry(500,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(vec3(.56,.15,.18),vec3(.30,.07,.15),smoothstep(.0,.26,y));c=mix(c,vec3(.10,.03,.11),smoothstep(.2,.75,y));float f=max(-n.z,0.);c+=vec3(.95,.42,.16)*pow(f,5.)*exp(-abs(y)*7.)*.9;vec2 s=vec2(n.x,n.y-.17)/max(f,.01);float r=length(s);float disc=smoothstep(.172,.169,r)*step(0.,-n.z);float band=smoothstep(.0,.004,abs(fract((n.y-.17)*26.)-.5)-(.02+max(0.,.17-n.y)*1.5));vec3 sun=mix(vec3(1.,.36,.24),vec3(1.,.83,.42),clamp((n.y-.02)*3.4,0.,1.));c=mix(c,sun,disc*mix(1.,band,step(n.y,.17)));c+=vec3(1.,.4,.18)*exp(-max(r-.17,0.)*7.)*.36*step(0.,-n.z)*(1.-disc);float st=step(.9985,h(floor(n.xy*260.)))*smoothstep(.25,.6,y);gl_FragColor=vec4(c+st*.5+(h(n.xy*900.)-.5)*.012,1.);}`}));
sky.renderOrder=-5;sc.add(sky);

// water with a mirrored render
const rt=new T.WebGLRenderTarget(8,8,{minFilter:T.LinearFilter,magFilter:T.LinearFilter}),vc=new T.PerspectiveCamera(),wU={t:{value:0},m:{value:new T.Matrix4()},x:{value:rt.texture},fc:{value:new T.Color(.42,.12,.17)}};
const water=new T.Mesh(new T.PlaneGeometry(500,520),new T.ShaderMaterial({uniforms:wU,vertexShader:'uniform mat4 m;varying vec4 q;varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;q=m*p;gl_Position=projectionMatrix*viewMatrix*p;}',
fragmentShader:`varying vec4 q;varying vec3 w;uniform float t;uniform sampler2D x;uniform vec3 fc;float n(vec2 p){return sin(p.x*1.7+t*1.1+sin(p.y*.9+t))*.5+sin(p.y*2.6-t*1.4+sin(p.x*1.3))*.5;}void main(){vec2 u=q.xy/q.w;float D=distance(cameraPosition,w);float a=n(w.xz*1.1)+.5*n(w.zx*2.7+3.);float k=.011/(1.+D*.012);vec3 c=vec3(0.);for(int i=0;i<5;i++){float f=float(i)-2.;c+=texture2D(x,clamp(u+vec2(a*k*.55,a*k*2.2+f*.009),.002,.998)).rgb;}c/=5.;c=c*vec3(.82,.74,.80)+vec3(.035,.008,.03);c+=smoothstep(1.05,1.45,a)*vec3(.22,.10,.08);float F=1.-exp(-pow(D*.0092,2.));gl_FragColor=vec4(mix(c,fc,F*.85),1.);}`}));
water.rotation.x=-Math.PI/2;water.position.z=-120;sc.add(water);

// filler city
const O=new T.Object3D(),wtex=(cols,rows,p)=>{const c=document.createElement('canvas');c.width=cols*16;c.height=rows*16;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);const C=['#ffb35c','#ffb35c','#ffd9a0','#ff7d5c','#55d8cc'];for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)if(rnd()<p){x.fillStyle=C[rnd()*5|0];x.globalAlpha=.45+rnd()*.55;x.fillRect(i*16+3,j*16+4,10,8)}const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
const blocks=(list,cols,rows,p)=>{const I=new T.InstancedMesh(bx(1,1,1),new T.MeshStandardMaterial({color:'#fff',roughness:.75,emissive:'#fff',emissiveMap:wtex(cols,rows,p),emissiveIntensity:1.15}),list.length);list.forEach((b,i)=>{O.position.set(b.x,b.h/2,b.z);O.rotation.set(0,0,0);O.scale.set(b.w,b.h,b.d);O.updateMatrix();I.setMatrixAt(i,O.matrix);I.setColorAt(i,lin(['#5a2334','#70303a','#48203a','#7d3f3a','#3a2440'][rnd()*5|0]))});sc.add(I);return I};
const low=[],mid=[],tall=[],roofs=[];
for(const s of[-1,1])for(let z=26;z>-250;z-=1){
 if(z%7===0){const i=Math.round((-z-22)/20),on=i>=0&&i<9&&(i%2?1:-1)===s&&Math.abs(-22-i*20-z)<8.5;if(!on){const h=4+rnd()*3.2,b={x:s*12.8,z,w:6.2,d:6.2,h};low.push(b);roofs.push(b)}}
 if(z%9===0){mid.push({x:s*(23+rnd()*5),z:z+rnd()*4,w:7+rnd()*3,d:6+rnd()*2,h:10+rnd()*14});}
 if(z%11===0)tall.push({x:s*(37+rnd()*26),z:z+rnd()*6,w:7+rnd()*6,d:7+rnd()*5,h:20+Math.pow(rnd(),1.6)*48});}
blocks(low,5,4,.6);blocks(mid,8,14,.42);blocks(tall,10,34,.36);
const prism=(w,h,d)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.quadraticCurveTo(-w*.2,h*.3,0,h);s.quadraticCurveTo(w*.2,h*.3,w/2,0);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:8});g.translate(0,0,-d/2);return g};
{const g=prism(7.4,3.2,6.8);g.rotateY(Math.PI/2);const I=new T.InstancedMesh(g,mat('#fff',{roughness:.5}),roofs.length);roofs.forEach((b,i)=>{O.position.set(b.x,b.h,b.z);O.rotation.set(0,0,0);O.scale.set(1,.8+rnd()*.4,1);O.updateMatrix();I.setMatrixAt(i,O.matrix);I.setColorAt(i,lin(['#a83a2c','#c45a30','#7c2838','#2c6b66'][rnd()*4|0]))});sc.add(I)}
for(const s of[-1,1]){put(sc,bx(3.2,1,300),mat('#5a2a34'),s*8.2,.1,-110);put(sc,bx(.1,.08,300),LAMP,s*6.58,.66,-110)}
// prang spires
const prang=(x,z,h)=>{const p=[];for(let i=0;i<=26;i++){const f=i/26,r=(1-Math.pow(f,.62))*.3+.012;p.push(new T.Vector2(h*r*(i%2?1:.9),h*f))}const g=new T.Group();put(g,new T.LatheGeometry(p,16),mat('#d98a5a',{roughness:.7,emissive:lin('#7a2c1c'),emissiveIntensity:.5}));for(let i=1;i<9;i++){const f=i/9,r=((1-Math.pow(f,.62))*.3+.014)*h;put(g,new T.TorusGeometry(r,h*.0035,6,40),LAMP,0,h*f,0,Math.PI/2)}put(g,cy(.01*h,.004*h,h*.12),GOLD,0,h*1.03,0);put(sc,g,0,x,0,z)};
prang(-6,-262,64);prang(-30,-250,34);prang(20,-252,38);prang(44,-262,30);

// neon signs
const sign=(a,b,c,w=6.4,h=1.7)=>{const k=document.createElement('canvas');k.width=1024;k.height=1024*h/w|0;const x=k.getContext('2d'),H=k.height;x.fillStyle='#230812';x.fillRect(0,0,1024,H);x.strokeStyle=c;x.lineWidth=10;x.strokeRect(16,16,992,H-32);x.textAlign='center';x.textBaseline='middle';x.shadowColor=c;x.shadowBlur=34;x.fillStyle='#fff6ea';x.font=`${H*(b?.44:.6)}px Chonburi, serif`;x.fillText(a,512,H*(b?.4:.52));if(b){x.fillStyle=c;x.font=`${H*.2}px Chonburi, serif`;x.fillText(b,512,H*.76)}const t=new T.CanvasTexture(k);t.encoding=T.sRGBEncoding;t.anisotropy=8;return new T.MeshBasicMaterial({map:t,fog:false,toneMapped:false})};
{const g=new T.Group();[-7.6,7.6].forEach(x=>{put(g,cy(.35,.5,13),mat('#8c2b2c'),x,6,0);put(g,cy(.5,.5,.3),GOLD,x,11.4,0)});put(g,bx(17,.5,.8),GOLD,0,12.1,0);const r=prism(19,3,2.4);put(g,r,mat('#b8402e'),0,12.5,0);put(g,bx(11.4,3.2,.3),DARK,0,9.9,0);put(g,new T.PlaneGeometry(11,2.9),sign('All Prime','','#ff9a5c',11,2.9),0,9.9,.17);[-9.4,9.4].forEach(x=>put(g,new T.TorusGeometry(1.4,.14,8,20,1.9),GOLD,x-Math.sign(x)*.1,13.6,0,0,x<0?Math.PI:0,-1.2));put(sc,g,0,0,0,-15)}

// shops
const TH={home:'ช่างและแม่บ้าน',move:'ส่งของ ย้ายบ้าน',food:'อาหารริมคลอง',care:'สุขภาพ ดูแล',print:'งานพิมพ์ เสื้อทีม',travel:'ที่พัก เดินทาง',learn:'คอร์ส ติวเตอร์',studio:'ถ่ายภาพ ออกแบบ'};
const shelf=(()=>{const c=document.createElement('canvas');c.width=512;c.height=200;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,200);g.addColorStop(0,'#ffd48a');g.addColorStop(1,'#d9682f');x.fillStyle=g;x.fillRect(0,0,512,200);const C=['#7a1f2b','#2c8f88','#fff0d8','#e8502f','#3b2a5a'];for(let r=0;r<3;r++){x.fillStyle='#5a1c1c';x.fillRect(0,56+r*52,512,6);for(let i=0;i<30;i++){x.fillStyle=C[rnd()*5|0];const h=14+rnd()*24;x.fillRect(8+i*17,56+r*52-h,11,h)}}x.fillStyle='#3a1018';for(let i=0;i<5;i++)x.fillRect(i*127-3,0,7,200);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return new T.MeshBasicMaterial({map:t})})();
const pos=i=>({s:i%2?1:-1,z:-22-i*20}),shops=[];
S.forEach(([k,n,sh,c],i)=>{const g=new T.Group(),p=pos(i),IX=-p.s*1.5,A=mat(c,{emissive:lin(c),emissiveIntensity:.16,roughness:.4}),AD=mat(new T.Color(c).lerp(new T.Color('#7a1a22'),.45).getStyle(),{roughness:.45}),N=glow(c,1.5);
 put(g,bx(9.4,.6,8),mat('#6d3a3c'),0,.6,.2);put(g,bx(8.6,5.8,5.6),mat('#7a3038'),0,3.8,-.6);put(g,new T.PlaneGeometry(7.4,2.7),shelf,0,2.4,2.22);[-3.95,0,3.95].forEach(x=>put(g,bx(.3,3.1,.3),GOLD,x,2.4,2.35));
 for(let j=0;j<12;j++)put(g,bx(.7,.1,1.7),j%2?IV:A,-3.85+j*.7,4.15,3,.38);
 put(g,bx(7,1.9,.25),DARK,0,5.55,2.55);put(g,new T.PlaneGeometry(6.8,1.8),sign(n,TH[k],c,6.8,1.8),0,5.55,2.69);
 put(g,prism(10.6,3.1,6.8),AD,0,6.7,-.5);put(g,prism(7.4,3.3,7.4),A,0,7.6,-.4);put(g,prism(4,1.7,.1),GOLD,0,7.85,3.36);
 [[10.6,6.7,2.95,3.1],[7.4,7.6,3.35,3.3]].forEach(([w,y,z,h])=>{[-1,1].forEach(s=>{const crv=new T.QuadraticBezierCurve3(new T.Vector3(s*w/2,y,z),new T.Vector3(s*w*.2,y+h*.3,z),new T.Vector3(0,y+h,z));put(g,new T.TubeGeometry(crv,16,.09,6),GOLD);put(g,new T.TorusGeometry(.5,.08,6,14,2),GOLD,s*(w/2+.02),y+.5,z,0,s<0?Math.PI:0,-1.5)});put(g,new T.ConeGeometry(.1,1.3,8),GOLD,0,y+h+.55,z,.22)});
 [-4.4,4.4].forEach(x=>{put(g,cy(.05,.05,1),GOLD,x,4.4,2.6);put(g,sp(.34),N,x,3.6,2.6).scale.y=1.25});
 put(g,cy(1.75,1.9,.3,40),DARK,IX,1,5.4);put(g,new T.TorusGeometry(1.65,.06,8,48),N,IX,1.17,5.4,Math.PI/2);put(g,new T.CylinderGeometry(1.9,1.6,2.6,40,1,true),add(c,.1),IX,2.4,5.4);put(g,bx(4.2,.5,3.2),mat('#6d3a3c'),IX,.6,5.3);
 const ic=Icons(T,k,{a:mat(c,{emissive:lin(c),emissiveIntensity:.3,roughness:.35}),w:mat('#fff4e6',{emissive:lin('#8a5a4a'),emissiveIntensity:.35}),d:mat('#3b1a2a',{roughness:.35}),y:mat('#ffd45e',{emissive:lin('#a86a14'),emissiveIntensity:.4}),g:LAMP});ic.scale.setScalar(1.35);put(g,ic,0,IX,1.35,5.4);
 g.position.set(p.s*13.6,0,p.z);g.rotation.y=-p.s*Math.PI/2;sc.add(g);shops.push(g);
 ticks.push(t=>{if(!g.visible)return;ic.tick(t+i);ic.rotation.y=Math.sin(t*.5+i)*.55+p.s*.5;ic.position.y=1.42+Math.sin(t*1.5+i)*.08})});
// empty lot
{const p=pos(8),g=new T.Group(),m=new T.LineBasicMaterial({color:lin('#ffd45e').multiplyScalar(1.4),fog:false});put(g,bx(9.4,.6,8),mat('#6d3a3c'),0,.6,.2);const parts=[[bx(8.6,3,5.6),0,2.4,-.6],[bx(8.6,2.6,5.6),0,5.2,-.6],[prism(10.6,3.1,6.8),0,6.7,-.5],[prism(7.4,3.3,7.4),0,7.6,-.4]].map(([q,x,y,z],i)=>{const e=new T.LineSegments(new T.EdgesGeometry(q,30),m);e.position.set(x,y,z);g.add(e);const b=put(g,q,mat(['#7a3038','#8c3a3e','#c45a30','#ffd45e'][i]),x,y,z);b.y0=y;return b});put(g,bx(5,1.5,.2),DARK,0,3,3.2);put(g,new T.PlaneGeometry(4.9,1.4),sign('ร้านว่าง','','#ffd45e',4.9,1.4),0,3,3.32);[-2,2].forEach(x=>put(g,cy(.07,.07,2.4),GOLD,x,1.8,3.1));
 const dr=[0,1].map(()=>{const d=new T.Group();put(d,sp(.35),IV);put(d,new T.TorusGeometry(.65,.07,8,30),GOLD,0,0,0,Math.PI/2);put(d,new T.CylinderGeometry(.06,.9,3,24,1,true),add('#ffd45e',.14),0,-1.6,0);g.add(d);return d});
 g.position.set(p.s*13.6,0,p.z);g.rotation.y=-p.s*Math.PI/2;sc.add(g);ticks.push(t=>{const u=t%11;parts.forEach((b,i)=>{const k=Math.min(1,Math.max(0,(u-.5-i*1.7)/1.3)),e=1-Math.pow(1-k,3),o=u>9.8?Math.max(0,1-(u-9.8)):1;b.position.y=b.y0+(1-e)*5;b.scale.setScalar(Math.max(.001,e*o*.985))});dr.forEach((d,i)=>d.position.set(Math.cos(t*.6+i*3.14)*4,12.6+Math.sin(t+i),Math.sin(t*.6+i*3.14)*3))})}

// lanterns, traffic, boats, train
const strings=[];for(let z=-17;z>-205;z-=10)for(let i=1;i<12;i++){const f=i/12;strings.push([-7+14*f,7.6-Math.sin(f*Math.PI)*1.9+(z%20?0:.6),z])}
{const I=new T.InstancedMesh(sp(.15,18),new T.MeshBasicMaterial({color:'#fff'}),strings.length);strings.forEach((p,i)=>{O.position.set(...p);O.rotation.set(0,0,0);O.scale.set(1,1.2,1);O.updateMatrix();I.setMatrixAt(i,O.matrix);I.setColorAt(i,lin(['#ffb35c','#ff7a55','#ffd98a','#4fd8ca'][i%4]).multiplyScalar(1.02))});sc.add(I)}
const LN=small?70:150,lan=new T.InstancedMesh(cy(.32,.22,.62,10),glow('#ff9a4a',1.7),LN),ld=[...Array(LN)].map(()=>[(rnd()-.5)*70,rnd()*46,20-rnd()*250,.4+rnd()*.7,rnd()*9]);lan.frustumCulled=false;sc.add(lan);
const CN=small?60:130,cg=bx(.95,.34,2.2),car=new T.InstancedMesh(cg,mat('#fff',{roughness:.3,metalness:.3}),CN),lt=new T.InstancedMesh(bx(1,.13,1),new T.MeshBasicMaterial({color:'#fff'}),CN),trl=new T.InstancedMesh(bx(.3,.05,1),add('#ffffff',.3),CN),cd=[...Array(CN)].map((_,i)=>{const d=i%2?1:-1;car.setColorAt(i,lin(['#e8502f','#fff0dc','#ffd45e','#2c8f88','#8c2b3c'][rnd()*5|0]));const c=lin(d>0?'#ffe0a8':'#ff4a35').multiplyScalar(1.8);lt.setColorAt(i,c);trl.setColorAt(i,c);return{d,x:d*(2.5+rnd()*9),y:13.5+(rnd()*5|0)*3+(d>0?1.5:0),o:rnd()*270,v:9+rnd()*9}});[car,lt,trl].forEach(m=>{m.frustumCulled=false;sc.add(m)});
const boats=[...Array(7)].map((_,i)=>{const g=new T.Group(),s=new T.Shape();s.moveTo(-3,.9);s.quadraticCurveTo(-2,0,0,0);s.lineTo(2.2,0);s.quadraticCurveTo(3,.2,3.6,1.5);s.quadraticCurveTo(2.4,.7,1.6,.6);s.lineTo(-3,.6);const q=new T.ExtrudeGeometry(s,{depth:.9,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,curveSegments:8});q.translate(0,0,-.45);q.rotateY(Math.PI/2);put(g,q,mat(['#a8452f','#2c7f78','#c98a3a'][i%3]));put(g,bx(1.1,.08,2.6),mat('#ffd45e'),0,1.7,.4);[-.45,.45].forEach(x=>[-.7,1.5].forEach(z=>put(g,cy(.03,.03,1.1,6),GOLD,x,1.15,z)));put(g,sp(.13),LAMP,0,1.5,-3.4);sc.add(g);return{g,x:(i%2?1:-1)*(3.6+rnd()),d:i%2?1:-1,o:i*37,v:2+rnd()*1.6}});
put(sc,bx(.9,.35,300),mat('#5a2a34'),20,11.2,-110);for(let z=20;z>-240;z-=24)put(sc,cy(.35,.45,11.2),mat('#5a2a34'),20,5.6,z);
const trn=new T.Group();for(let j=0;j<5;j++){put(trn,bx(2,2,7),j%4?IV:mat('#e8502f'),0,1.2,j*7.4);put(trn,bx(2.06,.7,6.2),LAMP,0,1.5,j*7.4)}sc.add(trn);
ticks.push(t=>{
 ld.forEach((l,i)=>{const y=(l[1]+t*l[3])%46;O.position.set(l[0]+Math.sin(t*.4+l[4])*1.2,y+3,l[2]);O.rotation.set(0,0,Math.sin(t+l[4])*.1);O.scale.setScalar(Math.min(1,y/3,(46-y)/6));O.updateMatrix();lan.setMatrixAt(i,O.matrix)});lan.instanceMatrix.needsUpdate=true;
 cd.forEach((c,i)=>{const z=c.d>0?-245+(c.o+t*c.v)%270:25-(c.o+t*c.v)%270;O.rotation.set(0,0,0);O.scale.set(1,1,1);O.position.set(c.x,c.y,z);O.updateMatrix();car.setMatrixAt(i,O.matrix);O.scale.set(1,1,.12);O.position.z=z+1.22;O.updateMatrix();lt.setMatrixAt(i,O.matrix);O.scale.set(1,1,6);O.position.z=z-c.d*4.2;O.updateMatrix();trl.setMatrixAt(i,O.matrix)});[car,lt,trl].forEach(m=>m.instanceMatrix.needsUpdate=true);
 boats.forEach((b,i)=>{const z=b.d>0?-225+(b.o+t*b.v)%240:15-(b.o+t*b.v)%240;b.g.position.set(b.x,.15+Math.sin(t*1.6+i)*.08,z);b.g.rotation.set(Math.sin(t+i)*.03,b.d>0?Math.PI:0,Math.sin(t*1.2+i)*.04)});trn.position.set(20,11.3,60-(t*26)%400)});
// light line that joins the shops
const lk={t:{value:0},k:{value:0}},cp=[];for(let i=0;i<9;i++){const p=pos(i);cp.push(new T.Vector3(p.s*9.6,12.5,p.z));cp.push(new T.Vector3(0,14.5,p.z-10))}
const link=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(cp),260,.16,8),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:lk,vertexShader:'varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float x;uniform float t,k;void main(){float p=pow(fract(x*7.+t*.5),7.);gl_FragColor=vec4(mix(vec3(.2,.85,.78),vec3(1.,.95,.8),p),(.45+p)*k);}'}));sc.add(link);

// flying tuk-tuk (faces -z)
const tk=new T.Group();{const g=new T.Group(),bl=mat('#1f9f95',{roughness:.28,metalness:.2,emissive:lin('#0c4a48'),emissiveIntensity:.5}),yl=mat('#ffd45e',{roughness:.4,emissive:lin('#a8691a'),emissiveIntensity:.35}),rd2=mat('#e8502f',{roughness:.4});
 put(g,bx(1.7,.22,2.7),bl,0,.1,.2);const nose=put(g,sp(.62,24),bl,0,.32,-1.35);nose.scale.set(.95,.95,1);put(g,bx(1.7,.75,.18),bl,0,.55,1.5);[-.84,.84].forEach(x=>{put(g,bx(.12,.5,1.5),yl,x,.42,.8);put(g,cy(.045,.045,1.35,8),GOLD,x*.93,1.1,-.75,.16);put(g,cy(.045,.045,1.35,8),GOLD,x*.93,1.1,1.45)});
 put(g,bx(1.5,.24,.62),rd2,0,.42,.95);put(g,bx(1.5,.65,.16),rd2,0,.78,1.28);put(g,bx(.6,.2,.5),rd2,0,.42,-.35);const rs=new T.Shape();rs.moveTo(-.98,0);rs.quadraticCurveTo(0,.62,.98,0);rs.lineTo(.9,-.06);rs.quadraticCurveTo(0,.44,-.9,-.06);const rf=new T.ExtrudeGeometry(rs,{depth:2.9,bevelEnabled:false,curveSegments:14});rf.translate(0,0,-1.45);put(g,rf,yl,0,1.78,.35);[-.93,.93].forEach(x=>put(g,bx(.1,.12,2.9),rd2,x,1.76,.35));put(g,bx(1.8,.1,.08),rd2,0,1.72,1.72);put(g,new T.PlaneGeometry(1.1,.27),sign('All Prime','','#ffd45e',1.1,.27),0,1.45,1.76);
 put(g,new T.PlaneGeometry(1.35,.7),new T.MeshStandardMaterial({color:'#9fe8e4',transparent:true,opacity:.28,roughness:.1,depthWrite:false,side:T.DoubleSide}),0,1.22,-.86,-.16);put(g,sp(.2),glow('#fff0c0',2),0,.42,-1.86);[-.5,.5].forEach(x=>put(g,bx(.3,.12,.05),glow('#ff3a2a',2),x,.7,1.6));put(g,cy(.02,.02,.7,6),GOLD,0,.95,-.85,.5);put(g,cy(.02,.02,.7,6),GOLD,0,1.15,-.7,0,0,Math.PI/2);
 const pads=[[0,-1.3],[-.9,1],[.9,1]].map(([x,z])=>{const p=new T.Group();put(p,cy(.4,.5,.22,28),DARK);put(p,new T.TorusGeometry(.42,.06,8,32),glow('#46e0cf',1.8),0,-.1,0,Math.PI/2);put(p,cy(.4,.12,1,24,1),add('#46e0cf',.35),0,-.6,0);put(g,p,0,x,-.12,z);return p});
 put(g,new T.CylinderGeometry(.12,1.5,8,28,1,true),add('#ffe2a8',.05),0,.2,-6.4,Math.PI/2);tk.add(g);tk.scale.setScalar(.86);sc.add(tk);ticks.push(t=>{g.position.y=Math.sin(t*2.1)*.09;g.rotation.z=Math.sin(t*1.3)*.035;pads.forEach((p,i)=>p.children[2].scale.y=.85+Math.sin(t*22+i)*.15)})}

// camera keyframes, one per section
const secs=[...document.querySelectorAll('section')],V=(x,y,z)=>new T.Vector3(x,y,z);let W=1,H=1,nar=false,K=[];
function keys(){K=[nar?{c:V(.6,4,14),l:V(0,6.6,-20),t:V(.6,2.1,4.6),r:.35,ox:0,oy:.14}:{c:V(2.6,3.4,13),l:V(1.4,6.4,-20),t:V(4.5,1.9,2.4),r:.4,ox:W/H<1.4?.27:.19,oy:.05}];for(let i=0;i<9;i++){const {s,z}=pos(i);K.push(nar?{c:V(-s*5,4.6,z+10.5),l:V(s*9,4.4,z+.3),t:V(s*.4,1.7,z+4.8),r:-s*.5,ox:0,oy:-.24}:{c:V(-s*3.4,3.9,z+10.5),l:V(s*9.4,4.5,z+.6),t:V(s*1.25,2,z+2.6),r:-s*.5,ox:s*.2,oy:-.02})}K.push({c:V(-4,30,-222),l:V(0,6,-120),t:V(3,16,-196),r:Math.PI-.3,ox:nar?0:.16,oy:nar?-.22:0})}
function size(){W=innerWidth;H=innerHeight;nar=W<=760;rd.setSize(W,H,false);cam.aspect=W/H;cam.fov=nar?60:48;const q=rd.getPixelRatio()*(small?.4:.5);rt.setSize(W*q|0,H*q|0);keys()}addEventListener('resize',size);size();
const cur={c:K[0].c.clone(),l:K[0].l.clone(),t:K[0].t.clone(),r:K[0].r,ox:0,oy:0},A=V(0,0,0),B=V(0,0,0),lines=[...document.querySelectorAll('#line a')],bias=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),clip=[new T.Plane(V(0,1,0),.02)],none=[];
const prog=()=>{const m=H*.5;let last=0;for(let i=0;i<secs.length;i++){const r=secs[i].getBoundingClientRect(),c=r.top+r.height/2;if(c>m){if(!i)return 0;const q=secs[i-1].getBoundingClientRect(),d=q.top+q.height/2;return i-1+(m-d)/(c-d)}last=i}return last};
let first=true,last=performance.now(),clock=5,li=-1,px=0,py=0;addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5});
function frame(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;const calm=still.matches;if(!calm)clock+=dt;
 const p=prog(),i=Math.min(K.length-2,Math.floor(p)),f0=Math.min(1,Math.max(0,(p-i-.18)/.64)),f=f0*f0*(3-2*f0),a=K[i],b=K[i+1],k=first||calm?1:1-Math.exp(-dt*4.5);
 A.lerpVectors(a.c,b.c,f);cur.c.lerp(A,k);A.lerpVectors(a.l,b.l,f);cur.l.lerp(A,k);A.lerpVectors(a.t,b.t,f);A.y+=Math.sin(f*Math.PI)*.8;B.copy(cur.t);cur.t.lerp(A,k);for(const q of['ox','oy'])cur[q]+=(a[q]+(b[q]-a[q])*f-cur[q])*k;const trav=Math.sin(f*Math.PI),rr=(a.r+(b.r-a.r)*f)*(1-trav*(i<9?.7:0));cur.r+=(rr-cur.r)*k;
 tk.position.copy(cur.t);tk.rotation.set(-trav*.08,cur.r,(B.x-cur.t.x)*-1.2);
 cam.position.copy(cur.c);cam.position.x+=calm?0:px*.7+Math.sin(clock*.5)*.12;cam.position.y+=calm?0:-py*.4+Math.sin(clock*.7)*.08;cam.lookAt(cur.l);cam.setViewOffset(W,H,-cur.ox*W,-cur.oy*H,W,H);cam.updateMatrixWorld();sky.position.copy(cam.position);
 const n=Math.round(p)-1;if(n!==li){li=n;lines.forEach((e,j)=>j===n?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current'))}
 near.forEach((l,j)=>{const q=Math.min(8,Math.max(0,Math.floor(p-1)+j)),o=pos(q);l.color.copy(lin((S[q]||[0,0,0,'#ffd45e'])[3])).lerp(new T.Color('#ffd0a0'),.4);l.position.set(o.s*6.4,5.2,o.z+3);l.intensity=1.5});
 shops.forEach((g,j)=>g.visible=Math.abs(g.position.z-cam.position.z)<150);
 lk.t.value=wU.t.value=clock;lk.k.value+=((p>9.5?1:0)-lk.k.value)*k;link.visible=lk.k.value>.02;for(const t of ticks)t(clock);
 // mirror pass
 vc.position.set(cam.position.x,-cam.position.y,cam.position.z);vc.up.set(0,-1,0);vc.lookAt(cur.l.x,-cur.l.y,cur.l.z);vc.fov=cam.fov;vc.aspect=cam.aspect;vc.near=.3;vc.far=600;vc.setViewOffset(W,H,cur.ox*W,-cur.oy*H,W,H);vc.updateMatrixWorld();wU.m.value.copy(bias).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
 water.visible=false;rd.clippingPlanes=clip;rd.setRenderTarget(rt);rd.render(sc,vc);rd.setRenderTarget(null);rd.clippingPlanes=none;water.visible=true;rd.render(sc,cam);first=false}
const loop=n=>{frame(n);requestAnimationFrame(loop)};requestAnimationFrame(loop);
}).catch(e=>console.error(e));
