// Icons(T,key,mats) -> THREE.Group, front +z, base y=0, about 2 units tall. mats: a accent, w white, d dark, y yellow, g glow
function Icons(T,k,M){
const G=new T.Group(),TAU=Math.PI*2,ticks=[];
const put=(g,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=geo.isGroup?geo:new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);if(o.isMesh&&!m.transparent)o.castShadow=o.receiveShadow=true;g.add(o);return o};
const bx=(x,y,z)=>new T.BoxGeometry(x,y,z),cy=(a,b,h,n=32)=>new T.CylinderGeometry(a,b,h,n),sp=(r,n=28)=>new T.SphereGeometry(r,n,n*.7|0),to=(r,t,a=TAU)=>new T.TorusGeometry(r,t,14,60,a);
const ext=(s,d,b=.05)=>{const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:20});g.center();return g};
const poly=p=>{const s=new T.Shape();p.forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));return s};
const rr=(w,h,r)=>{const s=new T.Shape(),x=w/2,y=h/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);return s};
const B={
home(){
 put(G,ext(rr(1.4,1.05,.08),1.05),M.w,0,.58,0);
 put(G,ext(poly([[-1,0],[0,.82],[1,0]]),1.35,.06),M.a,0,1.5,0);put(G,bx(.24,.6,.24),M.w,.5,1.72,-.2);put(G,bx(.32,.08,.32),M.d,.5,2.03,-.2);
 put(G,ext(rr(.36,.68,.06),.05,.02),M.d,-.32,.42,.58);put(G,sp(.035,10),M.y,-.2,.42,.64);put(G,ext(rr(.44,.4,.05),.04,.02),M.g,.32,.68,.58);put(G,bx(.05,.42,.06),M.w,.32,.68,.62);put(G,bx(.46,.05,.06),M.w,.32,.68,.62);
 const s=[0,1,2].map(()=>put(G,sp(.12,14),M.w));ticks.push(t=>s.forEach((o,i)=>{const p=(t*.3+i/3)%1;o.position.set(.5+Math.sin(p*5)*.12,2.1+p*.8,-.2);o.scale.setScalar(.3+Math.sin(p*Math.PI)*.9)}))},
move(){
 put(G,ext(rr(1.25,1.1,.08),.95),M.w,-.35,1.02,0);put(G,bx(1.27,.2,1.1),M.a,-.35,.82,0);put(G,ext(poly([[0,0],[.78,0],[.78,.42],[.52,.92],[0,.92]]),.92),M.a,.72,.9,0);put(G,ext(poly([[.1,0],[.62,0],[.46,.36],[.1,.36]]),1.0,.02),M.d,.7,1.1,0);put(G,bx(.05,.12,.8),M.g,1.18,.62,0);put(G,bx(2.2,.14,.95),M.d,.05,.4,0);
 const w=[-.72,.72].flatMap(x=>[-.46,.46].map(z=>{const g=new T.Group();put(g,cy(.27,.27,.2,28),M.d,0,0,0,Math.PI/2);put(g,cy(.13,.13,.22,6),M.w,0,0,0,Math.PI/2);return put(G,g,0,x,.27,z)}));
 ticks.push(t=>{w.forEach(o=>o.rotation.z=-t*5);G.children[0].position.y=1.02+Math.abs(Math.sin(t*9))*.015})},
food(){
 const p=[[.02,0],[.38,0],[.4,.1],[.7,.32],[.95,.72],[.98,.86],[.9,.86],[.86,.74]].map(q=>new T.Vector2(...q));put(G,new T.LatheGeometry(p,48),M.a);put(G,to(.955,.035),M.w,0,.86,0,Math.PI/2);put(G,cy(.85,.8,.05,40),M.y,0,.72,0);
 for(let i=0;i<7;i++)put(G,to(.2+i%3*.13,.045),M.w,Math.sin(i*2.1)*.3,.76+i*.012,Math.cos(i*2.1)*.28,Math.PI/2+.12*Math.sin(i),.1*Math.cos(i));
 put(G,sp(.25),M.w,.36,.8,.28).scale.y=.55;put(G,sp(.13),M.y,.36,.91,.3).scale.y=.6;put(G,ext(rr(.34,.5,.04),.02,.01),M.d,-.45,1.02,-.4,-.3,.5,0);
 const c=new T.Group();put(c,cy(.03,.022,1.9,10),M.d,0,0,0);put(c,cy(.03,.022,1.9,10),M.d,.13,0,.02,0,0,.05);put(G,c,0,.42,1.4,-.1,0,0,-.62);
 const s=[0,1,2].map(i=>put(G,sp(.09,12),M.w));ticks.push(t=>{c.rotation.z=-.62+Math.sin(t*2)*.05;s.forEach((o,i)=>{const p=(t*.35+i/3)%1;o.position.set(-.3+i*.25+Math.sin(p*7+i)*.08,1+p*1,0);o.scale.setScalar(Math.sin(p*Math.PI)*1.1+.01)})})},
care(){
 const s=new T.Shape();s.moveTo(0,-.85);s.bezierCurveTo(-1.15,-.1,-.98,.76,-.46,.76);s.bezierCurveTo(-.2,.76,0,.56,0,.38);s.bezierCurveTo(0,.56,.2,.76,.46,.76);s.bezierCurveTo(.98,.76,1.15,-.1,0,-.85);
 const h=put(G,ext(s,.34,.13),M.a,0,1.12,0);const pl=new T.Group();[[-.52,0],[-.22,0],[-.1,.28],[.08,-.26],[.2,0],[.52,0]].forEach((p,i,a)=>{if(!i)return;const q=a[i-1],dx=p[0]-q[0],dy=p[1]-q[1],L=Math.hypot(dx,dy);put(pl,cy(.04,.04,L,10),M.w,(p[0]+q[0])/2,(p[1]+q[1])/2,0,0,0,Math.atan2(dy,dx)-Math.PI/2);put(pl,sp(.04,10),M.w,p[0],p[1],0)});pl.position.z=.33;h.add(pl);
 const o=put(G,to(1.18,.03),M.y,0,1.1,0);ticks.push(t=>{const b=t*1.1%1,k=1+.11*Math.exp(-b*9)+.08*Math.exp(-Math.pow((b-.24)*12,2));h.scale.setScalar(k);o.rotation.set(1.2+Math.sin(t*.5)*.2,0,t*.5)})},
print(){
 const s=poly([[-.32,.86],[-.14,.72],[.14,.72],[.32,.86],[.98,.48],[.76,.06],[.52,.2],[.52,-.86],[-.52,-.86],[-.52,.2],[-.76,.06],[-.98,.48]]),g=new T.Group();
 put(g,ext(s,.22,.07),M.a);[[-.17,.17,'w'],[.17,.17,'y'],[-.17,-.17,'d'],[.17,-.17,'w']].forEach(([x,y,m])=>put(g,ext(rr(.27,.27,.03),.03,.01),M[m],x,y+.02,.2));put(g,to(.17,.02,Math.PI),M.d,0,1.02,0,0,0,-.4);put(g,cy(.02,.02,.2,8),M.d,.02,.82,0);
 put(G,g,0,0,1.02,0);ticks.push(t=>{g.rotation.z=Math.sin(t*1.3)*.07;g.rotation.y=Math.sin(t*.8)*.3})},
travel(){
 put(G,ext(rr(1.05,1.35,.16),.42,.07),M.a,0,.86,0);[-.3,0,.3].forEach(x=>put(G,bx(.05,1.2,.6),M.d,x,.86,0));put(G,bx(1.24,.12,.62),M.w,0,1.02,0);[-.22,.22].forEach(x=>put(G,cy(.03,.03,.5,8),M.d,x,1.85,-.1));put(G,bx(.52,.08,.1),M.d,0,2.1,-.1);[-.36,.36].forEach(x=>put(G,cy(.09,.09,.12,16),M.d,x,.09,.1,0,0,Math.PI/2));
 const p=new T.Group();put(p,sp(.13),M.w).scale.set(.8,.8,3);const w=ext(poly([[0,.16],[.62,-.18],[.62,-.28],[0,-.12],[-.62,-.28],[-.62,-.18]]),.02,.015);w.rotateX(Math.PI/2);put(p,w,M.w,0,0,0);put(p,bx(.03,.2,.14),M.y,0,.14,-.3);put(G,p);
 ticks.push(t=>{const a=t*.9;p.position.set(Math.cos(a)*1.25,1.25+Math.sin(a*2)*.25,Math.sin(a)*1.25);p.rotation.set(0,-a,-.35)})},
learn(){
 [['a',.17,.1,1.5],['w',.45,-.14,1.4],['y',.73,.08,1.3]].forEach(([m,y,r,w])=>{const g=new T.Group();put(g,ext(rr(w,.2,.04),1,.02),M[m]);put(g,bx(w-.06,.15,1.03),M.w,.06,0,.03);put(G,g,0,0,y,0,0,r,0)});
 const c=new T.Group();put(c,cy(.38,.42,.28,32),M.d,0,0,0);put(c,bx(1.25,.07,1.25),M.d,0,.18,0,0,Math.PI/4);put(c,sp(.06),M.y,0,.24,0);put(c,cy(.015,.015,.55,6),M.y,.62,-.06,.3);put(c,cy(.02,.07,.2,12),M.y,.62,-.38,.3);put(c,bx(.68,.02,.03),M.y,.31,.225,.15,0,-.45,0);put(G,c,0,0,1.25,0);
 ticks.push(t=>{const h=Math.pow(Math.max(0,Math.sin(t*1.2)),3);c.position.y=1.14+h*.6;c.rotation.y=h*.8;c.rotation.z=.08*Math.sin(t*1.2)})},
studio(){
 put(G,ext(rr(1.75,1.12,.14),.5,.08),M.w,0,.82,0);put(G,ext(rr(1.8,.42,.04),.54,.07),M.a,0,.78,0);put(G,ext(poly([[-.4,0],[.4,0],[.28,.28],[-.28,.28]]),.4,.04),M.w,0,1.52,0);put(G,cy(.12,.12,.12,20),M.y,.62,1.48,0);put(G,ext(rr(.3,.16,.03),.03,.01),M.g,-.62,1.16,.36);
 const l=new T.Group();put(l,cy(.52,.52,.28,44),M.d,0,0,0,Math.PI/2);put(l,cy(.44,.46,.3,44),M.w,0,0,.24,Math.PI/2);put(l,to(.4,.05),M.a,0,0,.4);put(l,sp(.38,32),M.d,0,0,.2).scale.z=.7;put(l,sp(.07,12),M.g,-.14,.15,.46);put(G,l,0,0,.8,.42);
 ticks.push(t=>{l.position.z=.42+Math.sin(t*1.4)*.07;l.rotation.z=Math.sin(t*1.4)*.8})}};
B[k]();G.tick=t=>ticks.forEach(f=>f(t));return G}
