// All Prime ring city: a city on the inside of a cylinder, one day long, with a drone swarm that builds each service
if(window.THREE)try{
const T=THREE,TAU=Math.PI*2,PI=Math.PI,$=q=>document.querySelector(q),cv=$('#gl'),small=innerWidth<760,still=matchMedia('(prefers-reduced-motion: reduce)');
const rd=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});rd.outputEncoding=T.LinearEncoding;rd.toneMapping=T.NoToneMapping;rd.localClippingEnabled=true;document.documentElement.classList.add('gl');
const fx=FX(T,rd,small),ui=UI(),sc=new T.Scene(),cam=new T.PerspectiveCamera(58,1,.2,900);
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),lin=(c,k=1)=>new T.Color(c).convertSRGBToLinear().multiplyScalar(k),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
let sd=11;const rnd=()=>{sd=sd*16807%2147483647;return sd/2147483647},rr=(a,b)=>a+rnd()*(b-a),pick=a=>a[rnd()*a.length|0];

// ---- shape of the city
const R=60,GAP=100,TW=.0072,NB=30,BS=TAU*R/NB,LEN=NB*BS,FL=7.4,ang=z=>-TW*z; // the whole city twists slowly along its axis
// one row per stop: sun, haze, ambient, night 0-1, reading shade, light page?
const DAY=[['#ff8a5e',.95,'#1c7a8c',.46,'#3fb0c4',.52,.9,'#062a33',0],
['#ffd2a0',1.05,'#ffc9a4',.78,'#8fc0d0',.62,.1,'#fff3e6',1],
['#fff3d6',1.0,'#a9def0',.95,'#a8d0e0',.7,0,'#eefaff',1],
['#ffffff',1.05,'#8fd8f2',1,'#b4d8e6',.74,0,'#ebfaff',1],
['#fff7e0',1.0,'#b2ead9',.95,'#b0d8d4',.7,0,'#effdf8',1],
['#ffdf9a',1.15,'#ffdc98',.92,'#c6c9b4',.62,.05,'#fff7e2',1],
['#ff7d48',1.3,'#e0715a',.5,'#5f7f9c',.55,.6,'#33141c',0],
['#6fc0ff',.75,'#1e6aa6',.5,'#2f6a96',.42,.95,'#04203a',0],
['#4d9dff',.55,'#123f70',.45,'#234f7a',.38,1,'#03162a',0],
['#7ff0e0',.5,'#0c3a46',.42,'#1d4d58',.36,1,'#031a20',0],
['#ffa568',1.0,'#17667a',.46,'#2f7f90',.45,.95,'#04222a',0]].map(([s,sk,h,hk,a,ak,n,c,l])=>({s:lin(s,sk),h:lin(h,hk),a:lin(a,ak),n,c:new T.Color(c),l}));
const HOUR=[5.5,7,9,12,14,16,18,20,22,24,29.5];

const U={t:{value:0},uS:{value:new T.Color()},uH:{value:new T.Color()},uA:{value:new T.Color()},uN:{value:1},cz:{value:0},gr:{value:0},pu:{value:new T.Vector2(0,-1)},hz:{value:-GAP*9-18}};
const G0=`uniform vec3 uS,uH,uA;uniform float uN,t,cz,gr,hz;uniform vec2 pu;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+1.),f.x),f.y);}
vec3 lit(vec3 c,vec3 n,vec3 w){vec2 up=-normalize(w.xy);float k=dot(n.xy,up);return c*(uA*(.5+.55*(.5+.5*k)+.12*n.z)+uS*(max(k,0.)*.62+max(n.z,0.)*.1));}
vec3 air(vec3 c,vec3 w){vec3 v=w-cameraPosition;float d=length(v);v/=d;float f=1.-exp(-pow(max(d-30.,0.)/mix(225.,150.,uN),mix(2.,1.6,uN)));float l=max(length(v.xy),.003),q=abs(cameraPosition.x*v.y-cameraPosition.y*v.x)/l,tc=-dot(cameraPosition.xy,v.xy)/(l*l);
 float g=exp(-q*.12)*smoothstep(20.,130.,min(d,max(tc,0.)));vec3 h=uH*(.8+.2*max(-v.z,0.))+uS*.3*pow(max(-v.z,0.),14.);c=mix(c,h,f)+uS*g*.27;
 float r=abs(w.z-pu.x+0.)-pu.y*95.;c+=uS*step(0.,pu.y)*exp(-r*r*.06)*max(0.,1.-pu.y*.45)*.9;return c;}`;
const mat=(vs,fs,o={},u={})=>new T.ShaderMaterial({uniforms:{...U,...u},vertexShader:vs,fragmentShader:G0+fs,extensions:{derivatives:true},...o});

// sky / haze dome
{const m=new T.Mesh(new T.SphereGeometry(700,32,20),mat('varying vec3 w;void main(){w=position+cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}','varying vec3 w;void main(){gl_FragColor=vec4(air(uH,w),1.);}',{side:T.BackSide,depthWrite:false}));m.renderOrder=-5;m.frustumCulled=false;sc.add(m)}

// blocks: which are parks, and what stands on the rest
const park=new Uint8Array(NB*NB*4),B={box:[],step:[],cyl:[],twist:[],bullet:[],gate:[],tree:[]};
for(let i=0;i<NB;i++)for(let j=0;j<NB;j++){const c=((i+.5)*BS+PI*R)%(TAU*R)-PI*R,bi=Math.round(c/BS-.5),near=Math.abs(bi+.5),mid=near<1;let pk=!mid&&rnd()<.13;const o=(((i%NB)+NB)%NB+j*NB)*4;park[o]=mid||pk?255:0;park[o+3]=255;const x=c,z=-(j+.5)*BS;
 if(mid){const s=Math.sign(c);for(let k=0;k<(small?3:6);k++){const h=rr(1.1,2.1);B.tree.push([x+s*rr(.6,5),z+rr(-6,6),h,h*rr(1.1,1.5),h,rnd()])}continue}
 if(pk){for(let k=0;k<(small?5:9);k++){const h=rr(1.3,2.8);B.tree.push([x+rr(-4.6,4.6),z+rr(-4.6,4.6),h,h*rr(1.1,1.6),h,rnd()])}if(rnd()<.5)B.cyl.push([x,z,3,rr(1.5,3),3,rnd()]);continue}
 const cap=near<2?9:near<3?17:near<4.5?26:36,big=rnd();
 if(big<.4){const h=cap*rr(.62,1),w=rr(6,8.4),k=pick(['twist','bullet','step','gate','cyl','step']);B[k].push([x,z,k==='gate'?9.4:w,h,k==='gate'?rr(3.5,5):w,rnd()]);if(rnd()<.6)B.tree.push([x+4.4,z+4.4,1.5,2.1,1.5,rnd()])}
 else for(const a of[-1,1])for(const b of[-1,1]){if(rnd()<.1){B.tree.push([x+a*2.6,z+b*2.6,2,2.6,2,rnd()]);continue}const h=cap*Math.pow(rnd(),1.4)*.72+rr(1.8,4),k=rnd();B[k<.62?'box':k<.82?'step':'cyl'].push([x+a*rr(2.3,2.8),z+b*rr(2.3,2.8),rr(3.2,4.7),h,rr(3.2,4.7),rnd()])}}
const pkT=new T.DataTexture(park,NB,NB,T.RGBAFormat);pkT.wrapS=pkT.wrapT=T.RepeatWrapping;pkT.needsUpdate=true;

const join=L=>{const g=new T.BufferGeometry(),P=[],N=[];L.forEach(q=>{q=q.index?q.toNonIndexed():q;const a=q.attributes.normal.array;for(let i=0;i<a.length;i+=3)if(!(Math.hypot(a[i],a[i+1],a[i+2])>.01)){a[i]=a[i+2]=0;a[i+1]=1}P.push(...q.attributes.position.array);N.push(...a)});g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g};
const bx=(x,y,z,px=0,py=0,pz=0)=>new T.BoxGeometry(x,y,z).translate(px,py,pz),cy=(a,b,h,n=20,px=0,py=0,pz=0)=>new T.CylinderGeometry(a,b,h,n).translate(px,py,pz);
const GEO={box:join([bx(1,1,1,0,.5),bx(.4,.05,.4,.1,1.02,.1)]),step:join([bx(1,.5,1,0,.25),bx(.76,.32,.76,0,.66),bx(.5,.18,.5,0,.91),cy(.015,.03,.28,6,0,1.12)]),cyl:join([cy(.5,.5,.94,24,0,.47),cy(.34,.34,.06,24,0,.97)]),
 twist:(()=>{const g=bx(1,1,1,0,.5).clone(),b=new T.BoxGeometry(1,1,1,2,22,2).translate(0,.5,0),p=b.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),a=y*1.7,s=1-.34*y,x=p.getX(i)*s,z=p.getZ(i)*s;p.setXYZ(i,x*Math.cos(a)-z*Math.sin(a),y,x*Math.sin(a)+z*Math.cos(a))}b.computeVertexNormals();return join([b])})(),
 bullet:join([new T.LatheGeometry([[.36,0],[.46,.2],[.5,.42],[.46,.64],[.34,.83],[.17,.95],[0,1]].map(a=>new T.Vector2(...a)),24)]),
 gate:join([bx(.27,.86,1,-.365,.43),bx(.27,1,1,.365,.5),bx(.48,.2,.86,0,.72)]),tree:join([new T.IcosahedronGeometry(.5,1).translate(0,.62,0),cy(.05,.07,.3,5,0,.12)])};
const VS=(ty)=>G0+`attribute vec4 a;attribute vec2 b;varying vec3 w,n,l,ln,sz;varying float sd,vz;
void main(){float z=cz+34.-mod(cz+34.-a.y,${LEN.toFixed(4)});float far=max(cz-z,0.);sd=fract(b.y+floor((z-a.y)/${LEN.toFixed(4)}+.5)*.37);
 float g=clamp((gr*2.6-far/200.-b.y*.35)*1.3,0.,1.);g=1.-pow(1.-g,3.)*(1.+2.2*g*0.);g+=sin(g*3.14159)*.05;vz=z;
 float hol=1.-smoothstep(38.,62.,abs(z-hz));g*=mix(1.,.25+.75*smoothstep(0.,.7,fract(t*.07+b.y*3.)),hol*step(.5,1.-float(${ty})));
 sz=vec3(a.z,a.w*max(g,.001),b.x);vec3 p=position*sz;${ty?'p.xz+=vec2(sin(t*1.3+b.y*40.),cos(t+b.y*30.))*.05*p.y;':''}l=p;ln=normal;vec3 m=normalize(normal/sz);
 float A=-1.5707963+a.x/${R.toFixed(1)}-${TW}*z;vec2 up=-vec2(cos(A),sin(A)),tg=vec2(up.y,-up.x);
 w=vec3(-up*${R.toFixed(1)}+up*p.y+tg*p.x,z+p.z);n=vec3(up*m.y+tg*m.x,m.z);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const FB=`varying vec3 w,n,l,ln,sz;varying float sd,vz;uniform float ro;
void main(){vec3 N=normalize(n);float hol=1.-smoothstep(38.,62.,abs(vz-hz));float side=step(abs(ln.y),.6),st=floor(sd*4.);
 float u=ro>.5?atan(l.z,l.x)*sz.x*.5:(abs(ln.x)>abs(ln.z)?l.z:l.x),v=l.y;vec2 cs=st<1.?vec2(.3,.42):st<2.?vec2(.95,.36):st<3.?vec2(.24,.85):vec2(.46,.46);
 vec2 c=vec2(u,v)/cs,id=floor(c),f=fract(c);float px=length(fwidth(l))*1.1;vec2 e=clamp(px/cs,0.,1.);vec2 fr=st<1.?vec2(.16,.3):st<2.?vec2(.03,.42):st<3.?vec2(.3,.08):vec2(.12,.16);
 vec2 k=smoothstep(fr*.5-e*.5,fr*.5+e*.5,f)*smoothstep(fr*.5-e*.5,fr*.5+e*.5,1.-f);float win=mix(k.x*k.y,(1.-fr.x)*(1.-fr.y),smoothstep(.35,1.,max(e.x,e.y)))*side;
 vec3 V=normalize(cameraPosition-w);float fz=pow(1.-max(dot(N,V),0.),3.);
 vec3 wall=mix(vec3(.80,.83,.82),sd>.8?vec3(.93,.56,.42):sd>.6?vec3(.42,.68,.70):vec3(.94,.92,.87),.75);float roof=(1.-side);wall=mix(wall,fract(sd*9.)>.55?vec3(.36,.56,.30):vec3(.7,.74,.74),roof);
 vec3 o=lit(wall,N,w)*(.62+.38*smoothstep(0.,7.,v));
 vec3 gl=mix(uH*.2*vec3(.6,.95,1.1)+vec3(.0,.02,.03),uH*.95+uS*.1,.16+.84*fz);float r=h1(id+floor(sd*977.));float far=smoothstep(.25,.7,max(e.x,e.y));
 float zn=.05+.5*h1(floor(id/vec2(5.,3.))+sd*91.);float on=mix(step(1.-uN*zn,r),uN*zn*.55,far);float hu=h1(vec2(floor(sd*977.),3.));vec3 lc=hu>.86?vec3(.3,.9,1.):hu>.74?vec3(1.,.42,.26):vec3(1.,.66,.32);lc=mix(lc,vec3(1.,.9,.75),step(.9,r));
 gl=mix(gl,gl*.35+lc*(.35+1.1*fract(r*17.)),on);o=mix(o,gl,win);
 float top=smoothstep(.45,.0,sz.y-v)*side*step(9.,sz.y)*step(.35,fract(sd*5.));o+=mix(vec3(.3,.95,1.),vec3(1.,.5,.3),step(.5,fract(sd*23.)))*top*uN*1.5;
 if(hol>.02){vec2 q=abs(fract(vec2(u,v)/1.6)-.5);float ed=smoothstep(.5-px*1.1,.5,max(q.x,q.y));float sc=exp(-abs(fract(v*.06-t*.25)-.5)*26.);if(hol>.6&&ed+sc*.5<.12)discard;o=mix(o,vec3(.25,.95,.88)*(.35+ed*.8+sc*1.4),smoothstep(.1,.6,hol));}
 gl_FragColor=vec4(air(o,w),1.);}`;
const FT=`varying vec3 w,n,l,ln,sz;varying float sd,vz;void main(){vec3 c=mix(vec3(.16,.42,.20),vec3(.42,.62,.24),sd);if(sd>.9)c=vec3(.95,.55,.5);if(l.y<.28*sz.y&&abs(ln.y)<.4&&length(l.xz)<.09*sz.x)c=vec3(.3,.22,.16);gl_FragColor=vec4(air(lit(c,normalize(n),w)*(.6+.5*l.y/sz.y),w),1.);}`;
for(const k in B){const L=B[k],g=new T.InstancedBufferGeometry().copy(GEO[k]);g.instanceCount=L.length;g.setAttribute('a',new T.InstancedBufferAttribute(new Float32Array(L.flatMap(q=>[q[0],q[1],q[2],q[3]])),4));g.setAttribute('b',new T.InstancedBufferAttribute(new Float32Array(L.flatMap(q=>[q[4],q[5]])),2));const tr=k==='tree',m=new T.Mesh(g,mat(VS(tr?1:0),tr?FT:FB,{},{ro:{value:k==='cyl'||k==='bullet'?1:0}}));m.frustumCulled=false;sc.add(m)}

// ground: streets with traffic, parks, and a canal that spirals up the wall
{const g=new T.CylinderGeometry(R,R,LEN+60,160,1,true).rotateX(PI/2),m=new T.Mesh(g,mat('uniform float cz;varying vec3 w;void main(){w=position+vec3(0.,0.,cz-140.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',`varying vec3 w;uniform sampler2D pk;
void main(){float s=(mod(atan(w.y,w.x)+1.5707963+${TW}*w.z+3.14159265,6.2831853)-3.14159265)*${R.toFixed(1)};float px=length(fwidth(w));vec3 up=vec3(-normalize(w.xy),0.);vec2 b=vec2(s,w.z)/${BS.toFixed(5)},f=fract(b),d=min(f,1.-f)*${BS.toFixed(5)};float as=abs(s);
 vec4 pt=texture2D(pk,(floor(vec2(b.x,-b.y))+.5)/${NB}.);float P=pt.r;vec3 c=mix(vec3(.66,.69,.67),mix(vec3(.30,.50,.22),vec3(.46,.62,.28),ns(vec2(s,w.z)*.5)),P);
 vec2 tl=abs(fract(vec2(s,w.z)/1.57)-.5);c*=1.-.14*(1.-P)*smoothstep(.5-px*.6-.02,.5,max(tl.x,tl.y))*smoothstep(.8,.2,px);
 float hol=1.-smoothstep(38.,62.,abs(w.z-hz));
 float rx=smoothstep(1.35+px*.5,1.35-px*.5,d.x)*step(8.,as),rz=smoothstep(1.35+px*.5,1.35-px*.5,d.y)*step(8.,as),rdm=max(rx,rz);c=mix(c,vec3(.13,.17,.19),rdm);
 vec3 o=lit(c,up,w);
 float sx=f.x<.5?1.:-1.,sz=f.y<.5?1.:-1.;float k1=h1(vec2(floor(b.x+.5),sx)),k2=h1(vec2(floor(b.y+.5),sz+5.));
 float c1=smoothstep(.9,1.,fract(w.z*.055*sx+t*(.35+k1*.3)+k1*7.))+smoothstep(.93,1.,fract(w.z*.1*sx+t*(.5+k1*.4)+k1*3.));float c2=smoothstep(.9,1.,fract(s*.06*sz+t*(.3+k2*.3)+k2*7.));
 float a1=exp(-pow((d.x-.65)*3.2,2.))*rx*(1.-rz),a2=exp(-pow((d.y-.65)*3.2,2.))*rz*(1.-rx);vec3 hd=vec3(1.,.93,.8),tlc=vec3(1.,.3,.16);
 o+=((sx>0.?hd:tlc)*c1*a1+(sz>0.?hd:tlc)*c2*a2)*(.25+1.9*uN);o+=vec3(1.,.62,.3)*(rx+rz)*uN*.05;
 float ca=smoothstep(5.2+px,5.2-px*.5,as);vec2 wp=vec2(s*.55,w.z*.28);float r1=ns(wp+vec2(t*.3,t*.7)),r2=ns(wp*2.3-vec2(t*.5,-t*.9));vec3 n=normalize(up+vec3((r1-.5)*.16*up.y,(r1-.5)*.16,(r2-.5)*.3));vec3 v=normalize(w-cameraPosition),rf=reflect(v,n);
 float fr=.08+.92*pow(1.-max(dot(-v,n),0.),4.);float ax=abs(w.x*rf.y-w.y*rf.x)/max(length(rf.xy),.01);vec3 wa=mix(vec3(.01,.16,.18)*(uA*1.2+uS*.25),uH*.95,fr)+uS*exp(-ax*.16)*.5*fr+(uS*.6+uH*.5)*smoothstep(.62,1.05,r1*r2*2.2)*.22;o=mix(o,wa,ca);
 float ed=smoothstep(.32+px,.32,abs(as-5.5));o=mix(o,lit(vec3(.9),up,w)+vec3(.35,.95,1.)*uN*.9,ed);
 if(hol>.01){vec2 q=abs(fract(vec2(s,w.z)/3.1416)-.5);o=mix(o,vec3(.01,.07,.08)+vec3(.25,.95,.88)*smoothstep(.5-px*.35,.5,max(q.x,q.y))*.8,hol*(1.-ca));}
 gl_FragColor=vec4(air(o,w),1.);}`,{side:T.BackSide},{pk:{value:pkT}}));m.frustumCulled=false;sc.add(m)}

// sun along the axis, structural hoops with trains
const sun=new T.Mesh(new T.CylinderGeometry(.42,.42,700,16,1,true).rotateX(PI/2),mat('varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}','varying vec3 w;void main(){float k=.8+.5*smoothstep(.93,1.,fract(w.z*.02+t*.5));gl_FragColor=vec4(air((uS+.12)*3.4*k,w),1.);}'));sun.frustumCulled=false;sc.add(sun);
const VM=`varying vec3 w,n;void main(){vec4 p=vec4(position,1.);vec3 m=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;m=mat3(instanceMatrix)*m;
#endif
w=(modelMatrix*p).xyz;n=normalize(mat3(modelMatrix)*m);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const matte=(c,e='#000',ek=0,day=0)=>mat(VM,'varying vec3 w,n;uniform vec3 c,e;uniform float dy;void main(){vec3 N=normalize(n);vec3 V=normalize(cameraPosition-w);gl_FragColor=vec4(air(lit(c,N,w)+uH*pow(1.-max(dot(N,V),0.),4.)*.35+e*(dy+(1.-dy)*uN),w),1.);}',{},{c:{value:lin(c)},e:{value:lin(e,ek)},dy:{value:day}});
const put=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
const HR=33,band=(r0,r1,w,m)=>{const s=new T.LatheGeometry([[r0,-w],[r1,-w],[r1,w],[r0,w],[r0,-w]].map(a=>new T.Vector2(...a)),140);s.rotateX(PI/2);const q=s.toNonIndexed();q.computeVertexNormals();return q};
const hoopG=join([band(HR,HR+1.1,2.1),band(HR+1.1,HR+1.9,.7)]),hoopL=join([band(HR-.12,HR+.02,.28),band(HR-.1,HR+.2,2.18)]),pyl=cy(.45,.8,R-HR-1.5,10),HM=matte('#e9ecea'),HL=matte('#ffffff','#ff8a55',2.2,.22),PM=matte('#cfd8d8');
const hoops=[];for(let i=-1;i<12;i++){const g=new T.Group();g.position.z=-GAP*i-50;put(g,hoopG,HM);put(g,hoopL,HL);const ins=new T.InstancedMesh(pyl,PM,12),D=new T.Object3D();for(let j=0;j<12;j++){const a=(j+.5)/12*TAU+ang(g.position.z)-PI/2,r=(R+HR+1.5)/2;D.position.set(Math.cos(a)*r,Math.sin(a)*r,0);D.rotation.z=a+PI/2;D.updateMatrix();ins.setMatrixAt(j,D.matrix)}g.add(ins);sc.add(g);hoops.push(g)}
{const n=13*3*7,g=new T.InstancedBufferGeometry().copy(join([bx(4,1.5,2.1),bx(3.9,.5,2.16,0,.2)])),a=[];for(let i=0;i<13;i++)for(let k=0;k<3;k++)for(let c=0;c<7;c++)a.push(-GAP*(i-1)-50,k/3*TAU+i*1.3-c*.128,(i%2?1:-1)*(.13+.02*k),c);g.instanceCount=n;g.setAttribute('a',new T.InstancedBufferAttribute(new Float32Array(a),4));
const m=new T.Mesh(g,mat(`uniform float t;attribute vec4 a;varying vec3 w,n,l;void main(){float A=a.y+t*a.z;vec2 u=-vec2(cos(A),sin(A)),g=vec2(u.y,-u.x);l=position;float r=${(HR-1).toFixed(1)};w=vec3(-u*r+u*position.y+g*position.x,a.x+position.z);n=vec3(u*normal.y+g*normal.x,normal.z);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,'varying vec3 w,n,l;void main(){float win=step(abs(l.y-.2),.3)*step(.12,fract(l.x*.9));vec3 c=lit(abs(l.y+.45)<.1?vec3(1.,.4,.2):vec3(.95),normalize(n),w);c=mix(c,uH*.4+vec3(1.,.8,.5)*uN*1.3,win);gl_FragColor=vec4(air(c,w),1.);}'));m.frustumCulled=false;sc.add(m)}
// flying traffic with light trails
{const n=small?160:420,g=new T.InstancedBufferGeometry().copy(join([new T.CylinderGeometry(.12,.44,2,8).rotateX(-PI/2).scale(1,.5,1),new T.SphereGeometry(.2,10,7).scale(1,.8,2.2).translate(0,.14,.1),bx(1.5,.05,.5,0,0,.7),bx(.05,.34,.4,.72,.1,.75),bx(.05,.34,.4,-.72,.1,.75)])),h=g.clone(),q=new T.InstancedBufferGeometry().copy(join([bx(.05,.03,1,.72,.05,.5),bx(.05,.03,1,-.72,.05,.5)])),a=[],b=[];for(let i=0;i<n;i++){const ln=rnd()*14|0,s=(ln-6.5)*BS*1.02+rr(-.6,.6);a.push(Math.abs(s)<9?Math.sign(s)*9:s*2.1,rr(0,LEN),pick([15,18,21,25])+rr(-.5,.5)+(Math.abs(s)<14?9:0),(ln%2?1:-1)*rr(13,26));b.push(rnd())}
 const V0=`uniform float t,cz;attribute vec4 a;attribute float b;varying vec3 w,n;varying float k,sd;void main(){sd=b;k=position.z;vec3 p=position;TRAIL p.z*=sign(-a.w);float z=cz+30.-mod(cz+30.-a.y-t*a.w,${LEN.toFixed(3)});z=min(z,cz+30.);p.z*=-1.;float A=-1.5707963+a.x/${R.toFixed(1)}-${TW}*z;vec2 u=-vec2(cos(A),sin(A)),g=vec2(u.y,-u.x);p.y+=a.z;w=vec3(-u*${R.toFixed(1)}+u*p.y+g*p.x,z+p.z);n=vec3(u*normal.y+g*normal.x,normal.z*sign(a.w));gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
 for(const [G,tr] of[[g,0],[q,1]]){G.instanceCount=n;G.setAttribute('a',new T.InstancedBufferAttribute(new Float32Array(a),4));G.setAttribute('b',new T.InstancedBufferAttribute(new Float32Array(b),1));
 const col='vec3 q=sd>.75?vec3(1.,.42,.2):sd>.5?vec3(.2,.75,.95):sd>.3?vec3(1.,.8,.3):vec3(.96);';
 const m=new T.Mesh(G,mat(V0.replace('TRAIL',tr?'p.z=p.z*6.+.95;p.x*=1.-.55*k;':''),tr?`varying vec3 w,n;varying float k,sd;void main(){${col}vec3 o=mix(vec3(1.),q*2.2+.3,uN);float d=length(w-cameraPosition);gl_FragColor=vec4(o,pow(max(1.-k,0.),1.6)*(.22+.68*uN)*exp(-d/90.));}`:`varying vec3 w,n;varying float k,sd;void main(){${col}gl_FragColor=vec4(air(lit(q,normalize(n),w)+(q+.2)*uN*.5+vec3(1.,.95,.8)*step(k,-.96)*uN*2.,w),1.);}`,tr?{transparent:true,depthWrite:false}:{}));m.frustumCulled=false;sc.add(m)}}

// ---- the stops: a floating landing deck on the canal, and the thing the drones build
const SC=5.7,LIFT=9.2,H=2.55*SC,st=[];
const deck=join([cy(7.6,7.0,.7,48,0,8.0),cy(5.8,6.6,.5,48,0,8.55),cy(1.6,2.6,8,24,0,3.7),cy(4.6,3,.9,40,0,.5)]);
for(let i=0;i<11;i++){const g=new T.Group(),z=-GAP*i;g.position.z=z;g.rotation.z=ang(z);sc.add(g);const c=i&&i<9?S[i-1][2]:'#ffb27a';if(i<10){put(g,deck,matte('#f1f3f0'),0,-R,0);const r=put(g,new T.TorusGeometry(7.45,.13,8,90).rotateX(PI/2),matte(c,c,1.6,.5),0,-R+8.35,0);const r2=put(g,new T.TorusGeometry(5.9,.07,8,80).rotateX(PI/2),matte(c,c,1.6,.5),0,-R+8.82,0);if(i===0)g.userData.r=[r,r2]}g.updateMatrixWorld(true);st.push(g)}
const pl=new T.Plane(V(0,-1,0),0),hemi=new T.HemisphereLight('#fff','#888',.6),dir=new T.DirectionalLight('#fff',.5),dl2=new T.DirectionalLight('#fff',.25);sc.add(hemi,dir,dir.target,dl2,dl2.target);
const sm0=(c,clip,o={})=>new T.MeshStandardMaterial({color:lin(c),roughness:.42,side:clip?T.DoubleSide:T.FrontSide,clippingPlanes:clip?[pl]:[],...o}),glowM=[];
const kit=(d,clip)=>{const g=new T.MeshBasicMaterial({color:lin('#ffe2a4',1.1),clippingPlanes:clip?[pl]:[]});return{a:sm0(d[2],clip),w:sm0('#fbfaf6',clip),d:sm0('#17323a',clip),y:sm0(d[0]==='food'?'#ff7f35':'#ffc93c',clip),g}};
const N=small?1500:3200,ROW=10,tx=new Float32Array(N*ROW*4),pack=c=>{const s=c.clone().convertLinearToSRGB();return(Math.round(cl(s.r)*255)*65536+Math.round(cl(s.g)*255)*256+Math.round(cl(s.b)*255))};
const ico=S.map((d,row)=>{const g=Icons(T,d[0],kit(d,true));g.tick(0);g.updateMatrixWorld(true);const tri=[];let A=0;const a=V(),b=V(),c=V();g.traverse(o=>{if(!o.isMesh)return;const G=o.geometry.index?o.geometry.toNonIndexed():o.geometry,p=G.attributes.position,k=pack(o.material.color.getHSL({}).l<.06?lin('#2c7f97'):o.material.color);for(let i=0;i<p.count;i+=3){a.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);b.fromBufferAttribute(p,i+1).applyMatrix4(o.matrixWorld);c.fromBufferAttribute(p,i+2).applyMatrix4(o.matrixWorld);const s=b.clone().sub(a).cross(c.clone().sub(a)).length();if(s<1e-7)continue;A+=s;tri.push([a.toArray(),b.toArray(),c.toArray(),A,k])}});
 for(let i=0;i<N;i++){const r=rnd()*A;let lo=0,hi=tri.length-1;while(lo<hi){const m=lo+hi>>1;tri[m][3]<r?lo=m+1:hi=m}const q=tri[lo];let u=rnd(),v=rnd();if(u+v>1){u=1-u;v=1-v}const o=(row*N+i)*4;for(let j=0;j<3;j++)tx[o+j]=(q[0][j]+(q[1][j]-q[0][j])*u+(q[2][j]-q[0][j])*v)*SC+(j===1?LIFT:0);tx[o+3]=q[4]}
 g.scale.setScalar(SC);g.position.y=LIFT-R;g.visible=false;return g});
{const w=pack(lin('#8ff5e6')),y=pack(lin('#ffb27a')),b=pack(lin('#9fe6ff'));for(let i=0;i<N;i++){let o=(8*N+i)*4;// a frame waiting for its content
 if(i%5<3){const e=i%12,s=5.2,t=rr(-s,s),q=[e&1?s:-s,e&2?s:-s],ax=e/4|0,p=[0,0,0];p[ax]=t;p[(ax+1)%3]=q[0];p[(ax+2)%3]=q[1];tx.set([p[0],p[1]+LIFT+6,p[2],w],o)}else{const t=rr(-2.8,2.8),a=i%2,j=()=>rr(-.45,.45);tx.set([a?t:j(),(a?j():t)+LIFT+6,j(),y],o)}
 o=(9*N+i)*4;const a=rnd()*TAU,r=i%3===0?8.2:i%3===1?18:13;tx.set([Math.cos(a)*r,R+Math.sin(a)*r,i%3===2?rr(-.2,.2)-1:rr(-.12,.12),i%3===0?y:b],o)}}
const dT=new T.DataTexture(tx,N,ROW,T.RGBAFormat,T.FloatType);dT.minFilter=dT.magFilter=T.NearestFilter;dT.needsUpdate=true;
const DU={tx:{value:dT},mA:{value:st[0].matrixWorld},mB:{value:st[1].matrixWorld},rw:{value:V(5,5,0)},cy:{value:1},f:{value:0},rv:{value:new T.Vector2()},sz:{value:1}};
{const g=new T.InstancedBufferGeometry().copy(join([new T.OctahedronGeometry(1).scale(1,.62,1),bx(2.7,.14,.3,0,.2),bx(.3,.14,2.7,0,.2)])),a=new Float32Array(N*4),b=new Float32Array(N);for(let i=0;i<N;i++){a.set([rnd(),rnd(),rnd(),rnd()],i*4);b[i]=(i+.5)/N}g.instanceCount=N;g.setAttribute('a',new T.InstancedBufferAttribute(a,4));g.setAttribute('b',new T.InstancedBufferAttribute(b,1));
const m=new T.Mesh(g,mat(`precision highp sampler2D;uniform sampler2D tx;uniform mat4 mA,mB;uniform vec3 rw;uniform float cy,f,t,sz;uniform vec2 rv;attribute vec4 a;attribute float b;varying vec3 w,n,c;varying float bl;
 vec4 g(float r){return texture2D(tx,vec2(b,(r+.5)/${ROW}.));}vec3 cc(float v){vec3 k=vec3(floor(v/65536.),mod(floor(v/256.),256.),mod(v,256.))/255.;return k*k*(k*.3+.7);}
 vec3 orb(vec3 p,float r){float k=smoothstep(0.,.16,r*1.2-(p.y-${LIFT.toFixed(1)})/${H.toFixed(2)}-a.x*.05);k*=step(.001,r);float j=floor(a.x*3.),A=a.y*6.2831853+t*(.32+.13*j)*(j==1.?-1.:1.),hi=step(1.5,j),q=mix(8.7+j*1.1,10.6,hi)+a.z*.5;vec3 o=vec3(cos(A)*q,mix(${(LIFT-.9).toFixed(1)}+j*.9,sin(A+.5)*q*.34+${(LIFT+7).toFixed(1)},hi)+(a.w-.5)*.35,sin(A)*q);return mix(p,o,k*k*(3.-2.*k));}
 void main(){vec4 p0=g(rw.x),p1=g(rw.y),pb=g(rw.z);float k=smoothstep(a.x*.4,.6+a.x*.4,cy),arc=sin(k*3.14159);vec3 A=mix(p0.xyz,p1.xyz,k);float q=a.y*6.283+t*1.5+k*3.;A+=vec3(cos(q)*(3.+6.*a.z),(a.w-.3)*7.,sin(q)*(3.+6.*a.z))*arc;A=orb(A,rv.x);vec3 Bp=orb(pb.xyz,rv.y);A.y-=${R.toFixed(1)};Bp.y-=${R.toFixed(1)};
 float m=smoothstep(a.z*.3,.7+a.z*.3,f),s=sin(m*3.14159);vec3 W=mix((mA*vec4(A,1.)).xyz,(mB*vec4(Bp,1.)).xyz,m);float Q=a.y*6.283+m*7.+t*.6;W+=vec3(cos(Q),sin(Q),0.)*s*(3.+9.*a.w)+vec3(0.,0.,sin(a.x*40.)*7.*s);W+=vec3(sin(t*2.+a.x*50.),cos(t*1.7+a.y*50.),sin(t*2.3+a.z*50.))*.05;
 c=mix(mix(cc(p0.w),cc(p1.w),k),cc(pb.w),m);bl=.75+.25*sin(t*4.+a.x*60.);float R0=a.y*6.283+t*(s+arc)*3.;vec3 p=position;p.xz=mat2(cos(R0),sin(R0),-sin(R0),cos(R0))*p.xz;n=normal;w=W+p*(.115+.05*a.w)*sz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,'varying vec3 w,n,c;varying float bl;void main(){vec3 o=lit(c,normalize(n),w)+(c+.04)*(.18+1.35*uN)*bl;gl_FragColor=vec4(air(o,w),1.);}',{},DU));m.frustumCulled=false;sc.add(m)}
// cutting line that travels up while the model appears
const cut=new T.Mesh(new T.TorusGeometry(6.6,.05,6,90).rotateX(PI/2),new T.MeshBasicMaterial({color:lin('#fff',2.4),transparent:true}));cut.visible=false;sc.add(cut);
// last stop: all eight around the sun
const ring=S.map((d,i)=>{const g=new T.Group(),ic=Icons(T,d[0],kit(d,false));ic.scale.setScalar(2.35);ic.position.y=-2.3;g.add(ic);put(g,cy(2.7,2.4,.3,40),matte('#f1f3f0'),0,-2.6,0);put(g,new T.TorusGeometry(2.7,.08,8,60).rotateX(PI/2),matte(d[2],d[2],2,.6),0,-2.44,0);st[10].add(g);return{g,ic}});

// ---- view
let W=1,HH=1,nar=false,Q=small?1.4:Math.min(devicePixelRatio,1.5),wd=1;
function size(){W=innerWidth;HH=innerHeight;nar=W<=760||W/HH<.95;wd=nar?1:Math.max(1,1.5/(W/HH));const q=Math.min(devicePixelRatio,Q);rd.setPixelRatio(q);rd.setSize(W,HH,false);fx.size(Math.round(W*q),Math.round(HH*q));cam.aspect=W/HH;cam.fov=nar?66:58}
addEventListener('resize',size);size();
const KY=i=>i===0?{y:19,d:nar?37:33*wd,ly:21,ox:nar?0:.19,oy:nar?.17:.02}:i===10?{y:R-9,d:nar?52:37*wd,ly:R,ox:nar?0:.2,oy:nar?.21:.02}:{y:15.5,d:nar?33:27*wd,ly:18.5,ox:nar?0:.19,oy:nar?.17:.02};
let mx=0,my=0,sx=0,sy=0,last=performance.now(),clock=3,first=true,P=0,pz=0,vel=0,ft=[],c0=5,c1=5,cyc=1,hold=0,leave=false,nxt=-1,cur=null,rev=0,wasN=-1,gr=0,pt=-1;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
cv.addEventListener('click',()=>{if(!still.matches){pt=0;U.pu.value.x=cam.position.z-26}});
ui.nav.forEach((a,i)=>{const on=()=>{nxt=i};a.addEventListener('pointerenter',on);a.addEventListener('focus',on)});
const now=$('#now'),root=document.documentElement,cA=new T.Color(),lk=V(),up=V(),K0=k=>k*k*(3-2*k);
function frame(tn){const raw=tn-last,dt=cl(raw/1000,0,.05);last=tn;const calm=still.matches;if(!calm)clock+=dt;const t=clock;U.t.value=t;gr=calm?2:Math.min(2,gr+dt*.62);U.gr.value=gr;
 const tp=ui.prog(),k=first||calm?1:1-Math.exp(-dt*4.4);P+=(tp-P)*k;if(Math.abs(tp-P)<.0004)P=tp;const n=ui.text(P),e=ui.ease(P),f=Math.min(9,Math.floor(e)),r=e-f,A=KY(f),Bk=KY(f+1);
 if(n!==wasN){wasN=n;root.classList.toggle('day',!!DAY[n].l)}
 {const h=mix(HOUR[Math.min(9,Math.floor(P))],HOUR[Math.min(10,Math.floor(P)+1)],P-Math.min(9,Math.floor(P))),m=Math.round(h*12)*5%1440;now.textContent=String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0');now.style.left=`clamp(24px,${(P*10).toFixed(2)}%,calc(100% - 24px))`}
 // time of day
 const da=DAY[f],db=DAY[f+1];U.uS.value.copy(da.s).lerp(db.s,r);U.uH.value.copy(da.h).lerp(db.h,r);U.uA.value.copy(da.a).lerp(db.a,r);U.uN.value=mix(da.n,db.n,r);
 // what the swarm is doing
 const near=Math.abs(e-n)<.03;if(cyc<1)cyc=Math.min(1,cyc+dt/1.7);if(n>0&&cyc<1)cyc=Math.min(1,cyc+dt);
 const want=near&&gr>.9&&!leave&&(n===0?cyc>=1:n<9)?(n===0?c1:n-1):-1;
 if(cur&&(want!==cur.i||cur.n!==n)){rev-=dt*2.6;if(rev<=0||calm){rev=0;ico[cur.i].visible=false;cur=null}}
 if(!cur&&want>=0){cur={i:want,n};rev=calm?1:0;const g=ico[want];st[n].add(g);g.visible=true}else if(cur&&want===cur.i&&cur.n===n)rev=Math.min(1,rev+dt*.72);
 if(n===0&&near&&!calm){if(rev>=1)hold+=dt;if(cur&&!leave&&(hold>2.3&&nxt<0||nxt>=0&&nxt!==c1))leave=true;if(leave&&!cur){leave=false;hold=0;c0=c1;c1=nxt>=0?nxt:(c1+1)%8;cyc=0}}else{hold=0;leave=false;nxt=-1}
 const re=K0(rev);DU.mA.value=st[f].matrixWorld;DU.mB.value=st[f+1].matrixWorld;f===0?DU.rw.value.set(c0,c1,0):DU.rw.value.set(f-1,f-1,f);DU.cy.value=f===0?cyc:1;DU.f.value=r;DU.rv.value.set(cur&&cur.n===f?re:0,cur&&cur.n===f+1?re:0);DU.sz.value=nar?1.25:1;
 if(cur){const g=st[cur.n],a=ang(g.position.z),y=LIFT-R-.1+H*re*1.25;up.set(-Math.sin(a),Math.cos(a),0);pl.normal.copy(up).negate();pl.constant=y;ico[cur.i].tick(t*re);cut.visible=rev>0&&rev<1;cut.position.set(-Math.sin(a)*y,Math.cos(a)*y,g.position.z);cut.rotation.z=a;cut.material.opacity=Math.sin(rev*PI)}else cut.visible=false;
 if(st[0].userData.r)st[0].userData.r.forEach(o=>{for(const q of['c','e'])o.material.uniforms[q].value.lerp(cA.copy(lin(S[c1][2],q==='e'?1.6:1)),first?1:.06)});
 // camera flies along the canal, so the whole city rolls around it
 sx+=(mx-sx)*(calm?1:Math.min(1,dt*3));sy+=(my-sy)*(calm?1:Math.min(1,dt*3));const s=Math.sin(r*PI),d=mix(A.d,Bk.d,r),z=mix(-GAP*f+A.d,-GAP*(f+1)+Bk.d,r),a0=ang(z-d),x=calm?0:sx*3+s*(f%2?-5:5),y=mix(A.y,Bk.y,r)+(f<9?s*4:0)+(calm?0:-sy*2.4+Math.sin(t*.5)*.25),ca=Math.cos(a0),sa=Math.sin(a0),rot=(o,x,y,z)=>o.set(x*ca-(y-R)*sa,x*sa+(y-R)*ca,z);
 rot(cam.position,x,y,z);rot(lk,x*.25,mix(A.ly,Bk.ly,r)-s*2,z-d-8);cam.up.set(-sa,ca,0);cam.lookAt(lk);if(!calm)cam.rotateZ(s*(f%2?.2:-.2));
 if(first)pz=z;vel+=((pz-z)/Math.max(dt,.001)-vel)*.2;pz=z;cam.fov=(nar?66:58)+(calm?0:cl(Math.abs(vel)*.08,0,15));cam.setViewOffset(W,HH,-mix(A.ox,Bk.ox,r)*W,mix(A.oy,Bk.oy,r)*HH,W,HH);cam.updateMatrixWorld();U.cz.value=z;sun.position.z=z-300;
 if(pt>=0){pt+=dt;if(pt>2.4)pt=-1}U.pu.value.y=pt;
 hemi.color.copy(U.uH.value).lerp(cA.set('#fff'),.45);hemi.groundColor.copy(U.uA.value);hemi.position.set(-sa,ca,0);hemi.intensity=.6;dir.color.copy(U.uS.value).lerp(cA.set('#fff'),.3);dir.intensity=.72;dir.position.set(-sa*30+ca*-14,ca*30+sa*-14,z+16);dir.target.position.set(0,0,z);dir.target.updateMatrixWorld();dl2.color.copy(U.uH.value);dl2.intensity=.3;dl2.position.set(ca*30,sa*30,z-14);dl2.target.position.set(0,0,z);dl2.target.updateMatrixWorld();
 st[10].visible=f>=8;if(f>=8)ring.forEach((o,i)=>{const a=i/8*TAU+t*.09+PI/2;o.g.position.set(Math.cos(a)*13,Math.sin(a)*13,0);o.g.rotation.z=0;o.ic.rotation.y=Math.sin(t*.6+i)*.5;o.ic.tick(t)});
 hoops.forEach(g=>g.visible=g.position.z<z+10&&g.position.z>z-420);
 const F=fx.U;F.bl.value=mix(.12,.34,U.uN.value);F.ex.value=1;F.sp.value=calm?0:cl(Math.abs(vel)/1500,0,.12);F.sc.value.copy(da.c).lerp(db.c,r);F.ss.value=nar?.93:mix(.86,.84,r)*(1-.75*s);F.sd.value.set(...(nar?[0,-1.2]:[-1.05,0]));F.ti.value=calm?0:t%10*60;
 rd.setRenderTarget(fx.main);rd.render(sc,cam);fx.finish();first=false;
 if(raw<120&&raw>0){ft.push(raw);if(ft.length>50){const m=ft.reduce((x,y)=>x+y)/ft.length;ft=[];if(m>25&&Q>.8){Q*=.8;size()}}}}
const loop=n=>{frame(n);requestAnimationFrame(loop)};requestAnimationFrame(loop);
}catch(e){console.error(e);document.documentElement.classList.remove('gl')}
