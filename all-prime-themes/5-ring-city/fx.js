// Shared: bloom + tone mapping + speed blur + reading shade, and scroll-to-text wiring
window.FX=(T,rd,small)=>{
 const g2=rd.capabilities.isWebGL2,hf=g2&&!!rd.extensions.get('EXT_color_buffer_float'),type=hf?T.HalfFloatType:T.UnsignedByteType,O={type,minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat};
 const cam=new T.OrthographicCamera(-1,1,1,-1,0,1),sc=new T.Scene(),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;sc.add(q);
 const main=g2?new T.WebGLMultisampleRenderTarget(8,8,O):new T.WebGLRenderTarget(8,8,O);if(g2)main.samples=4;
 const mip=[...Array(5)].map(()=>new T.WebGLRenderTarget(8,8,{...O,depthBuffer:false}));
 const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',M=(f,u,o={})=>new T.ShaderMaterial(Object.assign({vertexShader:V,fragmentShader:'varying vec2 v;'+f,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false},o));
 const dn=M('uniform sampler2D t;uniform vec2 x;uniform float th;vec3 s(vec2 o){vec3 c=min(texture2D(t,v+o*x).rgb,vec3(9.));return max(c-th,0.);}void main(){gl_FragColor=vec4((s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.)))*.25,1.);}',{t:{value:null},x:{value:new T.Vector2()},th:{value:0}});
 const up=M('uniform sampler2D t;uniform vec2 x;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=(texture2D(t,v+vec2(x.x,0.)).rgb+texture2D(t,v-vec2(x.x,0.)).rgb+texture2D(t,v+vec2(0.,x.y)).rgb+texture2D(t,v-vec2(0.,x.y)).rgb)*2.;c+=texture2D(t,v+x).rgb+texture2D(t,v-x).rgb+texture2D(t,v+vec2(x.x,-x.y)).rgb+texture2D(t,v+vec2(-x.x,x.y)).rgb;gl_FragColor=vec4(c/16.,1.);}',{t:{value:null},x:{value:new T.Vector2()}},{blending:T.AdditiveBlending,transparent:true});
 const U={t:{value:main.texture},b:{value:mip[0].texture},sp:{value:0},bl:{value:.5},ex:{value:1},sd:{value:new T.Vector2(-1,0)},ss:{value:.8},sc:{value:new T.Color('#000')},fl:{value:0},ti:{value:0}};
 const cp=M(`uniform sampler2D t,b;uniform float sp,bl,ex,ss,fl,ti;uniform vec2 sd;uniform vec3 sc;
 void main(){vec2 d=v-.5;float ca=.0012+sp*.05;vec3 c;
 if(sp>.004){c=vec3(0.);for(int i=0;i<8;i++){float k=1.-sp*float(i)/7.;c.r+=texture2D(t,.5+d*k*(1.+ca)).r;c.g+=texture2D(t,.5+d*k).g;c.b+=texture2D(t,.5+d*k*(1.-ca)).b;}c/=8.;}
 else c=texture2D(t,v).rgb;
 c+=texture2D(b,v).rgb*bl;c*=ex*(1.-dot(d,d)*.7);c+=fl;
 c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(1./2.2));
 float g=smoothstep(-.12,.42,dot(d,sd));c=mix(c,sc,g*ss);
 c+=(fract(sin(dot(gl_FragCoord.xy+ti,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;gl_FragColor=vec4(c,1.);}`,U);
 const pass=(m,t)=>{q.material=m;rd.setRenderTarget(t);rd.render(sc,cam)};
 return{main,U,type,size(w,h){main.setSize(w,h);mip.forEach((m,i)=>m.setSize(Math.max(2,w>>i+1),Math.max(2,h>>i+1)))},
 finish(){const a=rd.autoClear;let s=main;mip.forEach((m,i)=>{dn.uniforms.t.value=s.texture;dn.uniforms.x.value.set(1/s.width,1/s.height);dn.uniforms.th.value=i?0:(hf?.95:.8);pass(dn,m);s=m});rd.autoClear=false;for(let i=4;i>0;i--){up.uniforms.t.value=mip[i].texture;up.uniforms.x.value.set(1/mip[i].width,1/mip[i].height);pass(up,mip[i-1])}rd.autoClear=a;pass(cp,null)}}};
window.UI=()=>{const secs=[...document.querySelectorAll('main section')],bl=secs.map(s=>s.firstElementChild),nav=[...document.querySelectorAll('#nav a')];let act=-1;
 return{secs,nav,prog(){return Math.max(0,Math.min(secs.length-1,scrollY/secs[0].offsetHeight))},
 text(p){bl.forEach((b,i)=>{const d=p-i,o=Math.max(0,Math.min(1,1-(Math.abs(d)-.2)/.16));b.style.opacity=o;b.style.visibility=o>.01?'visible':'hidden';b.style.transform=`translate3d(0,${(-d*90).toFixed(1)}px,0)`});const n=Math.round(p);if(n!==act){act=n;nav.forEach((a,i)=>i===n-1?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}return n},
 ease(p){const f=Math.floor(p),r=Math.max(0,Math.min(1,(p-f-.14)/.72));return f+r*r*r*(r*(r*6-15)+10)}}};
