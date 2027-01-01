// Stickers sueltos de Colo-Colo y la U: se pegan en cualquier parte, también en las micros y dentro del metro. La pelea por los 200 puntos está en equipo.js.
window.STK={};{const S_=STK,N=GB?150:POCA?220:420,RA=GB?30:46,EQ={c:{n:'el Colo',k:'#f4f2ec',t:'#111'},u:{n:'la U',k:'#1d3f9a',t:'#fff'}},otro=e=>e==='c'?'u':'c',PU=o=>RED&&RED.JUG&&RED.pres&&RED.pres(o),son=(n,v,o)=>window.SND&&SND.toca(n,v,o);
/* ---- los diseños: 4 por 4, las dos primeras filas de Colo-Colo y las otras de la U ---- */
const TX=new T.TextureLoader().load('fotos/pega/stk'+(POCA||GB?'-c':'')+'.webp');TX.encoding=T.sRGBEncoding;TX.anisotropy=MOV?2:8;
const GE_=new T.PlaneGeometry(1,1),CEL=new T.InstancedBufferAttribute(new Float32Array(N*2),2);GE_.setAttribute('cel',CEL);CEL.setUsage(T.DynamicDrawUsage);
const MA=new T.MeshLambertMaterial({map:TX,alphaTest:.5,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});MA.customProgramCacheKey=()=>'stk';MA.onBeforeCompile=s=>{s.vertexShader='attribute vec2 cel;\n'+s.vertexShader.replace('#include <uv_vertex>','vUv=(uv*.96+.02+vec2(cel.x,3.-cel.y))*.25;')};
const ME=new T.InstancedMesh(GE_,MA,N);ME.count=0;ME.frustumCulled=false;ME.instanceMatrix.setUsage(T.DynamicDrawUsage);ME.layers.enable(1);esc.add(ME);
/* ---- mirar qué hay adelante: se dibuja un cuadrito de 16 puntos con la distancia ---- */
const PC_=new T.PerspectiveCamera(20,1,.15,2.5),RT=new T.WebGLRenderTarget(16,16,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,generateMipmaps:false}),MD=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide}),BF=new Uint8Array(1024),v3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),CO_=new T.Color;
const mira_=(x,y,z,a,inc)=>{PC_.position.set(x,y,z);PC_.lookAt(x+Math.sin(a)*Math.cos(inc),y+Math.sin(inc),z+Math.cos(a)*Math.cos(inc));PC_.updateMatrixWorld();PC_.layers.mask=cam.layers.mask;
 const o0=ren.getRenderTarget(),sa=ren.shadowMap.autoUpdate,ac=ren.autoClear,bg=esc.background,g0=yo.g.visible,om=esc.overrideMaterial,al=ren.getClearAlpha();ren.getClearColor(CO_);
 try{yo.g.visible=false;ME.visible=false;esc.background=null;esc.overrideMaterial=MD;ren.shadowMap.autoUpdate=false;ren.setRenderTarget(RT);ren.setClearColor(0xffffff,1);ren.clear();ren.render(esc,PC_);ren.readRenderTargetPixels(RT,0,0,16,16,BF)}catch{return null}finally{esc.overrideMaterial=om;esc.background=bg;yo.g.visible=g0;ME.visible=true;ren.shadowMap.autoUpdate=sa;ren.autoClear=ac;ren.setRenderTarget(o0);ren.setClearColor(CO_,al)}
 const P=(i,j)=>{const k=(j*16+i)*4,d=(BF[k]/16777216+BF[k+1]/65536+BF[k+2]/256+BF[k+3])/255*255/256;if(d>.9955||d<=0)return null;const n=.15,f=2.5,z=n*f/((f-n)*d-f),t=Math.tan(10*Math.PI/180),X=((i+.5)/8-1)*t*-z,Y=((j+.5)/8-1)*t*-z;return v3(X,Y,z).applyMatrix4(PC_.matrixWorld)};
 const c=P(8,8),l=P(3,8),r=P(13,8),u=P(8,13),d=P(8,3);if(!c||!l||!r||!u||!d)return null;if(l.clone().add(r).multiplyScalar(.5).distanceTo(c)>.03||u.clone().add(d).multiplyScalar(.5).distanceTo(c)>.03)return null;
 const n=r.clone().sub(l).cross(u.clone().sub(d)).normalize();if(n.dot(v3(x-c.x,y-c.y,z-c.z))<0)n.negate();if(Math.abs(n.y)>.75)return null;if(GEN.some(G=>!G.ci&&Math.hypot(G.x-c.x,G.z-c.z)<.75))return null;return{p:c,n}};
S_.mira=mira_;
/* ---- a qué queda pegado: al metro, a la micro o al auto se va con ellos ---- */
const duenio=p=>{for(const m of CARR_){const X=p.x-m.x,Z=p.z-m.z,a=X*m.dx+Z*m.dz,b=-X*m.dz+Z*m.dx;if(Math.abs(a)<PC/2+.2&&Math.abs(b)<1.75&&Math.abs(p.y-m.y-1.2)<2.6)return{t:'m',li:m.q.li,j:m.q.j,c:m.c,m,k:'l'+m.q.li,n:'la línea '+nLin(LM[m.q.li].i),q:4}}
 let b=null,d=9;for(const L of[MIC,LIB,AUT,REMA])for(const A of L){const X=p.x-A.x,Z=p.z-A.z,a=X*A.dx+Z*A.dz,l=-X*A.dz+Z*A.dx,mi=L===MIC,hl=mi?6.4:((TACTO.RU[A.m]||{}).hl||2.3)+.35,hw=mi?1.6:((TACTO.RU[A.m]||{}).hw||.95)+.3;if(Math.abs(a)<hl&&Math.abs(l)<hw&&Math.abs(p.y-H(A.x,A.z)-(A.y||0)-1.3)<2.4&&Math.hypot(a,l)<d){d=Math.hypot(a,l);b={t:'a',A,mi,k:mi?'r'+A.ru.r:0,n:mi?'la '+A.ru.r:0,q:3}}}return b};
const marco_=o=>{if(o.t==='m'){const q=TREN.find(q=>q.li===o.li&&q.j===o.j),m=q&&q.C[o.c];return m?{x:m.x,y:m.y,z:m.z,dx:m.dx,dz:m.dz}:null}const A=o.A;return A.fin===undefined||A.fin<20||MIC.includes(A)?{x:A.x,y:H(A.x,A.z)+(A.y||0),z:A.z,dx:A.dx,dz:A.dz}:null};
/* ---- dónde están pegados ---- */
const G_=ES.stk=ES.stk&&typeof ES.stk==='object'&&Array.isArray(ES.stk.L)?ES.stk:{e:'',L:[],c:{},g:{},n:0},VI_=[],AJ_=[];S_.G=G_;if(window.EQUIPO&&EQUIPO.D.e)G_.e=EQUIPO.D.e;
const M4=new T.Matrix4,QA=new T.Quaternion,XA=v3(),YA=v3(),ZA_=v3(),PO_=v3(),ES_=v3(),pone=(i,x,y,z,nx,ny,nz,d,s,r)=>{ZA_.set(nx,ny,nz);XA.set(nz,0,-nx).normalize();YA.crossVectors(ZA_,XA);const c=Math.cos(r),k=Math.sin(r),ax=XA.x*c+YA.x*k,ay=XA.y*c+YA.y*k,az=XA.z*c+YA.z*k;YA.set(YA.x*c-XA.x*k,YA.y*c-XA.y*k,YA.z*c-XA.z*k);XA.set(ax,ay,az);M4.makeBasis(XA.multiplyScalar(s),YA.multiplyScalar(s),ZA_);M4.setPosition(x+nx*.012,y+ny*.012,z+nz*.012);ME.setMatrixAt(i,M4);CEL.array[i*2]=d%4;CEL.array[i*2+1]=Math.floor(d/4)};
// los que ya estaban: cada paradero parte siendo de alguno
const VP=typeof VIDA!=='undefined'&&VIDA.p||[],hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);h^=h>>>13;return Math.imul(h,1274126177)>>>0},de0=k=>{const h=hs(k)%7;return h<3?'c':h<6?'u':''},de=S_.de=de0,SE=new Map;
const sem=p=>{const k='p'+p[3],e=de(k),id=k+e;let L=SE.get(id);if(L)return L;L=[];if(e){const R=azar(hs(k)%99991),c=Math.cos(p[2]),s=Math.sin(p[2]),h=H(p[0],p[1]),n=2+Math.floor(R()*3),pt=(u,f)=>[p[0]+u*c+f*s,p[1]-u*s+f*c];for(let i=0;i<n;i++){const d=(e==='u'?8:0)+Math.floor(R()*8),z=.3+R()*.14,r=(R()-.5)*.5;if(p[6]&&(i<3)){const f=R()<.7?-1:1,[x,y]=pt(-1.65+R()*3.3,.78+f*.041);L.push([x,h+1.05+R()*1.1,y,s*f,0,c*f,d,z,r])}else{const f=i%2?1:-1,[x,y]=pt(2.9+(R()-.5)*.6,-.5+f*.066);L.push([x,h+2.32+R()*.16,y,s*f,0,c*f,d,z*.8,r])}}}SE.set(id,L);if(SE.size>400)SE.clear();return L};
let uT=0,base=0;const junta_=t=>{let n=0;const X=yo.x,Z=yo.z;VI_.length=0;for(const L of[G_.L,AJ_])for(let i=L.length-1;i>=0&&n<N-60;i--){const q=L[i];if(q[9])continue;if(Math.abs(q[0]-X)>RA||Math.abs(q[2]-Z)>RA)continue;pone(n++,...q)}
 if(window.EQUIPO&&!sub)for(const q of EQUIPO.pegs(X,Z,RA)){if(n>=N-60)break;pone(n++,...q)}
 if(!sub){const a=Math.floor(X/LADO),b=Math.floor(Z/LADO);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const C=CUA[(a+i)+'_'+(b+j)];if(!C||!C.par)continue;for(const o of C.par){if(o.rot||Math.abs(o.x-X)>RA||Math.abs(o.z-Z)>RA)continue;const p=o.p_||(o.p_=VP.find(q=>q[0]===o.x&&q[1]===o.z));if(!p)continue;for(const q of sem(p)){if(n>=N-60)break;pone(n++,...q)}}}}
 base=n};
// los que andan: micros, autos y vagones
const MV=S_.MV=[];const moviles=()=>{let n=base;for(let i=MV.length-1;i>=0;i--){const q=MV[i];if(n>=N)break;const m=marco_(q.o);if(!m){if(q.o.t!=='m'&&!MIC.includes(q.o.A)&&!LIB.includes(q.o.A)&&!AUT.includes(q.o.A)&&!REMA.includes(q.o.A))MV.splice(i,1);continue}if(Math.abs(m.x-yo.x)>60||Math.abs(m.z-yo.z)>60)continue;const[a,y,b,na,ny,nb,d,s,r]=q.v;pone(n++,m.x+m.dx*a-m.dz*b,m.y+y,m.z+m.dz*a+m.dx*b,m.dx*na-m.dz*nb,ny,m.dz*na+m.dx*nb,d,s,r)}
 // las micros ya vienen con los suyos
 if(!sub)for(const A of MIC){if(n>N-6||Math.abs(A.x-yo.x)>RA||Math.abs(A.z-yo.z)>RA)continue;const k='r'+A.ru.r,e=de(k);if(!e)continue;if(!A.stk||A.stE!==e){A.stE=e;const R=azar(hs(k+e)%99991+(A.stN=A.stN||Math.floor(Math.random()*900)));A.stk=[];for(let i=0;i<3;i++){const l=i<2?i%2?1:-1:0;A.stk.push(l?[-4.6+R()*8,1.05+R()*.35,l*S_.hw,0,0,l,(e==='u'?8:0)+Math.floor(R()*8),.34+R()*.12,(R()-.5)*.4]:[-S_.hl,1.25+R()*.3,(R()-.5)*1.5,-1,0,0,(e==='u'?8:0)+Math.floor(R()*8),.4,(R()-.5)*.4])}}
  const Y=H(A.x,A.z)+(A.y||0);for(const[a,y,b,na,ny,nb,d,s,r]of A.stk)pone(n++,A.x+A.dx*a-A.dz*b,Y+y,A.z+A.dz*a+A.dx*b,A.dx*na-A.dz*nb,0,A.dz*na+A.dx*nb,d,s,r)}
 ME.count=n;ME.visible=n>0;if(n){ME.instanceMatrix.needsUpdate=true;CEL.needsUpdate=true}};S_.hw=1.2;S_.hl=5.85;
{const d=dibuja;dibuja=function(){const t=performance.now();if(t>uT){uT=t+420;junta_(t)}moviles();d()}}
const ENO=['¡Saca esa mugre de ahí!','¿Qué estai pegando, longi?','Ese no se pega en mi barrio.','¡Ahora sí que la embarraste!'],BIE=['¡Grande, hermano!','Así se hace.','Pégale uno más.','Dame uno a mí.'];
const reac=e=>{const G=GEN.filter(G=>!G.ci&&!G.tr&&!G.pe&&!G.fuera&&G.np!=='paco'&&Math.hypot(G.x-yo.x,G.z-yo.z)<9).sort(()=>Math.random()-.5)[0];if(AUT.some(A=>A.m==='paco'&&Math.hypot(A.x-yo.x,A.z-yo.z)<20)&&Math.random()<.5&&typeof falta==='function')falta(.5,'PEGANDO STICKERS DELANTE DE LOS PACOS');if(!G||Math.random()>.3)return;if(Math.random()<.3&&!HIS.on&&!G.mt){habla(G,alea(ENO),3);G.np='flaite';G.es='pelea';G.t=0;G.pose=0;G.libre=0}else habla(G,alea(BIE),2.6)};
/* ---- pegar ---- */
let L_=null,tA=0,uK='',ge=null,sig=0;
const elige=f=>EQUIPO.elige(f);S_.ya=()=>{uT=0};
const red_=q=>{G_.n++;const L=(S_.ul=S_.ul||[]);L.push(q);if(L.length>6)L.shift();PU({sk:[G_.n,L]})};
const clava=(h)=>{if(!G_.e)return elige(()=>clava(h));const d=(G_.e==='u'?8:0)+(sig++%8),s=.34+Math.random()*.16,r=(Math.random()-.5)*.5,o=duenio(h.p),{p,n}=h,re=v=>Math.round(v*1000)/1000;
 if(o){const m=marco_(o)||o.m;if(!m)return;const X=p.x-m.x,Z=p.z-m.z,v=[X*m.dx+Z*m.dz,p.y-m.y,-X*m.dz+Z*m.dx,n.x*m.dx+n.z*m.dz,n.y,-n.x*m.dz+n.z*m.dx,d,s,r].map(re);MV.push({o,v});if(MV.length>90)MV.shift();if(o.t==='m')red_([o.li,o.j,o.c,...v]);if(!o.mi&&o.t==='a'&&o.A.m==='paco'&&typeof falta==='function')falta(1,'LE PEGASTE UN STICKER A LOS PACOS')}
 else{const q=[p.x,p.y,p.z,n.x,n.y,n.z,d,s,r].map(re);G_.L.push(q);if(G_.L.length>260)G_.L.shift();red_(q);uT=0}
 son('paso2',.3);son('whoosh',.16);ES.stN=(ES.stN||0)+1;
 if(!(ES.stN%10)){plataR(1000,'stickers');msj(ES.stN+' stickers pegados',1100)}reac();guarda()};
const pega=()=>{const h=L_;if(!h)return;if(!G_.e)return elige(pega);ge={t:0,h,a:Math.atan2(h.p.x-yo.x,h.p.z-yo.z)};L_=null;tA=performance.now()+650};
const enMic=()=>{const A=yo.mic;if(!A)return;if(!G_.e)return elige(enMic);if(performance.now()<tA)return;tA=performance.now()+450;const cx=cam.position.x-A.x,cz=cam.position.z-A.z,l=Math.sign(-cx*A.dz+cz*A.dx)||1,a=-4.7+Math.random()*9,y=1+Math.random()*1.3,d=(G_.e==='u'?8:0)+(sig++%8);MV.push({o:{t:'a',A,mi:1},v:[a,y,l*S_.hw,0,0,l,d,.36+Math.random()*.14,(Math.random()-.5)*.5]});if(MV.length>90)MV.shift();son('whoosh',.2);ES.stN=(ES.stN||0)+1;guarda()};
S_.pega=pega;S_.enMic=enMic;S_.ve=()=>L_;
const puede=()=>jug&&!mapaAb&&!vuela&&!yo.au&&!yo.mic&&!ACT&&!HIS.on&&!yo.par&&!yo.pz&&yo.suelo&&!MI.on&&(PUEDE()||yo.m&&!INT)&&!CREA.ui&&!TIRO.cai()&&ES.v>0&&!(window.NOC&&NOC.IN&&NOC.IN())&&!(ATR.on)&&!nivel_;
{const m=mundoPaso;mundoPaso=function(dt,t){m(dt,t);const T_=performance.now();
 if(ge){const g=ge;g.t+=dt;yo.rot+=Math.atan2(Math.sin(g.a-yo.rot),Math.cos(g.a-yo.rot))*Math.min(1,dt*14);yo.v=0;yo.pz={k:'usa',p:.14+Math.min(1,g.t/.5)*.5,fd:.12};if(!g.c&&g.t>.3){g.c=1;clava(g.h)}if(g.t>.5||yo.au||ES.v<=0){ge=null;yo.pz=null}return}
 if(!puede()||yo.v>.35){L_=null;uK='';return}if(T_<tA)return;const k=yo.x.toFixed(1)+yo.z.toFixed(1)+yo.rot.toFixed(1)+(yo.tren?Math.floor(T_/1500):'');if(k===uK&&(L_||T_<(S_.r0||0)))return;tA=T_+260;uK=k;S_.r0=T_+2500;
 const Y=H(yo.x,yo.z)+yo.y+1.42,c=(Math.random()-.5);L_=null;for(const[a,i]of[[c*.34,Math.random()*.34-.16],[.12,0],[-.3,.1]]){const h=mira_(yo.x,Y,yo.z,yo.rot+a,i);if(h&&Math.hypot(h.p.x-yo.x,h.p.z-yo.z)<(yo.tren?2.1:1.75)){L_=h;break}}}}
{const x=textoE;textoE=function(){return x()||(L_&&!ge?'E  Pegar sticker':'')};const e=teclaE;teclaE=function(){if(e())return true;if(L_&&!ge&&!paraSubir()){pega();return true}return false}}
{const m=microDespues;microDespues=function(dt){m(dt);if(yo.mic&&!HIS.on){const a=$('acc');if(a.textContent&&!a.textContent.includes('sticker'))a.textContent+='     Q  Pegar sticker'}}}
addEventListener('keydown',e=>{if(e.code==='KeyQ'&&!e.repeat&&jug&&!mapaAb&&yo.mic&&e.target.tagName!=='INPUT')enMic()});
/* ---- los del compa ---- */
const nu=v=>typeof v==='number'&&Number.isFinite(v);
setInterval(()=>{if(!jug||!RED||!RED.JUG)return;for(const j of RED.JUG.values()){const s=j.q&&j.q.sk;if(!Array.isArray(s)||!nu(s[0])||!Array.isArray(s[1])||j.skN===s[0])continue;const L=s[1].slice(-6),nn=j.skN===undefined?L.length:Math.min(L.length,Math.max(1,s[0]-j.skN));j.skN=s[0];for(const q of L.slice(-nn)){if(!Array.isArray(q)||!q.every(nu))continue;if(q.length===9&&q[6]>=0&&q[6]<16&&q[7]<1){AJ_.push(q);if(AJ_.length>160)AJ_.shift();uT=0}else if(q.length===12&&q[9]>=0&&q[9]<16&&q[10]<1){MV.push({o:{t:'m',li:q[0],j:q[1],c:q[2]},v:q.slice(3)});if(MV.length>90)MV.shift()}}}},900);
}
