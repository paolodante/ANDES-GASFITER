// Manejar tiene que ser rico: derrape con un toque de freno, nitro que se gana derrapando, impulso al salir, murallas que no te frenan en seco y una cámara que siente la velocidad.
window.NFS={on:1,ay:1};{const N=NFS,an=a=>Math.atan2(Math.sin(a),Math.cos(a)),GR=/heli|avion|tanque|blin|guan|bomba|micro|interu|camion|expe/,lee=k=>{try{return localStorage.getItem(k)}catch{return null}};N.on=lee('nfs')!=='0'?1:0;N.ay=lee('nfsay')!=='0'?1:0;
// motores más vivos para todos, también para los pacos
for(const k in PAR)if(!GR.test(k)&&!/moto|cuatri/.test(k)){const p=PAR[k],s=/rayo|depo|centella|hiper|espectro|cuna|tuna|bala|rally/.test(k)?1:0;p.vm*=s?1.30:1.24;p.ac*=s?1.36:1.28;if(typeof BASE_!=='undefined'&&BASE_[k]&&BASE_[k]!==p){BASE_[k].vm*=s?1.30:1.24;BASE_[k].ac*=s?1.36:1.28}}
const D=N.D={on:0,s:0,t:0,b:0,sa:0,bo:0,pa:0,fk:0};let bT=0,rA=null,rT=0,ul=0;
{const M=window.MANE,R={};window.MANE=A=>{const Q=M(A);if(A!==yo.au||!N.on||GR.test(A.m)||MOTO[A.m])return Q;return Object.assign(R,Q,{g:Q.g*1.16,gi:Q.gi*1.20,di:Q.di*1.25,fr:Q.fr*1.08})}}
const sale=(A,v,pre)=>{const t=D.t;D.on=0;D.ult=reloj;D.pa=0;A.der=.22;if(pre&&t>.55&&v>9){D.bo=D.b0=Math.min(1.1,.45+t*.22);D.fu=Math.min(8.5,3.6+t*1.7);BASE.masNi&&BASE.masNi(Math.min(.38,.05+t*.10));window.SND&&SND.toca('nitro',.16);window.VOL&&VOL.llama&&VOL.llama(A)}};
{const f=fisica;let pv0=0,pw=0,ha0=0,hw=0;fisica=function(A,gas,st,hb,dt){if(A!==yo.au||!N.on||GR.test(A.m)||MOTO[A.m]||A.muerto){if(A===yo.au)D.on=0;return f(A,gas,st,hb,dt)}
 const v0=Math.hypot(A.vx,A.vz),av=A.vx*Math.sin(A.a)+A.vz*Math.cos(A.a),aire=(A.y||0)>.9&&A.vy,dir=Math.atan2(A.vx,A.vz);
 // S frena y nada más. El derrape sale solo con el freno de mano, y entra de a poco
 const fr=gas<0||!!(tec.KeyS||tec.ArrowDown),hm=hb&&Math.abs(st)>.3&&av>11;
 if(!D.on){const w=v0>3?an(pv0-dir)/Math.max(dt,.004):0;pw+=(lim(w,-1.6,1.6)-pw)*Math.min(1,dt*14);const q=an(ha0-A.a)/Math.max(dt,.004);hw+=(lim(q,-2,2)-hw)*Math.min(1,dt*20)}pv0=dir;ha0=A.a;
 if(!D.on&&!aire&&hm&&reloj-ul>250){const s=Math.sign(st);Object.assign(D,{on:1,s,t:0,sa:0,sg:0,fin:0,hb:hb?1:0,ht:0,pv:dir,v:v0,b:lim(an(dir-A.a)*s,0,.5),w:lim(pw*s,-.3,1.4),i:.35,bv:lim(hw*s-lim(pw*s,-.3,1.4),-.6,1.2)});ul=reloj}
 if(D.on){D.t+=dt;const i0=lim(st*D.s,-1,1);D.i+=(i0-D.i)*Math.min(1,dt*(i0>D.i?4.2:5.5));const i=D.i;D.ht=hb?D.ht+dt:Math.max(0,D.ht-dt*2.5);if(Math.abs(st)<.06||i0<-.2)D.sa+=dt;else D.sa=Math.max(0,D.sa-dt*3);D.sg=gas===0&&!fr&&!hb?D.sg+dt:0;
  const mx=vmx(A);let V=D.v;if(!D.fin&&(D.sa>.26&&!hb||D.sg>.55||V<8.5))D.fin=1;else if(D.fin&&i0>.3&&V>11&&D.b>.12&&D.sa<=0){D.fin=0}
  // el freno de mano muerde cada vez más mientras lo mantienes
  V+=(hb?-(1.2+Math.min(6.5,D.ht*4.2)):fr?(gas<0?-11:-8):gas>0?(V<mx*.94?2.6:-.6):-4)*dt;if(BASE.nitro&&BASE.nitro())V+=7*dt;V=Math.max(0,V);
  if(aire||V<4||D.fin&&D.b<.045){A.a=an(A.a);sale(A,v0,V>=9&&!aire)}
  else{const L=(typeof LLU==='number'?LLU:0),ac=(7+14*Math.max(0,i)+6*Math.min(0,i))*(1-L*.18),w=D.fin?0:Math.min(1.75,ac/Math.max(8,V));D.w+=(w-D.w)*Math.min(1,dt*(D.fin?5:D.hb?2.9:4));D.pv-=D.s*D.w*dt;
   // el ángulo entra y sale con resorte, sin saltos
   const bo=D.fin?0:.20+.31*Math.max(0,i)-.14*Math.max(0,-i)+Math.min(.13,D.ht*.12),K=D.fin?26:D.hb?15:24;D.bv+=(K*(bo-D.b)-2*Math.sqrt(K)*D.bv)*Math.min(dt,.033);D.b=Math.max(0,D.b+D.bv*dt);
   A.vx=Math.sin(D.pv)*V;A.vz=Math.cos(D.pv)*V;const a=D.pv-D.s*D.b,t=topa(A,A.x,A.z,a);if(t===0||A.tope>0&&t<=A.tope)A.a=a;A.der=lim(.3+D.b*2.2,0,1);A.wz=0;A.st=0;A.gU=.05;const g=f(A,0,0,false,dt);if(g>2){D.v=Math.hypot(A.vx,A.vz);if(g>7||D.v<8)sale(A,0,0);else D.pv=Math.atan2(A.vx,A.vz);return g*.7}
   D.v=V;A.vx=Math.sin(D.pv)*V;A.vz=Math.cos(D.pv)*V;if(topa(A,A.x,A.z,a)<=(A.tope||0)){A.a=a;A.dx=Math.sin(a);A.dz=Math.cos(a)}A.der=lim(.3+D.b*2.2,0,1);A.lat=D.s*V*Math.sin(D.b);D.sv=(D.sv||0)+((D.fin?0:-D.s*(.08+D.b*.8))-(D.sv||0))*Math.min(1,dt*7);A.st=D.sv;return g}}
 D.sv=A.st||0;
 // despacio, el freno de mano gira el auto de a poco en vez de pegarle un tirón
 if(hb&&v0<11&&!aire){A.gU=.05;if(av>4&&Math.abs(st)>.3)A.wz+=(-Math.sign(st)*1.7-A.wz)*Math.min(1,dt*4.5)}
 // en recta, sin tocar el volante, el auto se acomoda solo a la calle
 if(N.ay&&!st&&gas>=0&&av>13&&!aire){if(reloj>rT){rT=reloj+130;const c=calleC(A.x,A.z,14,true);rA=c&&c.a!==undefined?c.a:null}if(rA!==null){let d=an(rA-A.a);if(Math.abs(d)>Math.PI/2)d=an(d+Math.PI);if(Math.abs(d)<.30)A.a+=d*Math.min(1,dt*1.7)}}
 const g=f(A,gas,st,hb,dt);
 if(D.bo>0){D.bo-=dt;const v=Math.hypot(A.vx,A.vz);if(v<vmx(A)*1.22){const q=D.fu*Math.sin(Math.PI*lim(D.bo/D.b0,0,1))*1.35*dt;A.vx+=A.dx*q;A.vz+=A.dz*q}}
 if(BASE.nitro&&BASE.nitro()&&av>2){const q=8*dt*Math.max(0,1-av/(vmx(A)*1.34));A.vx+=A.dx*q;A.vz+=A.dz*q}
 // rozar una muralla raspa y endereza, no frena en seco
 const v1=Math.hypot(A.vx,A.vz);if(g>1&&v0>9&&v1>v0*.55&&g<v0*.62){const k=Math.min(v0*.955,v1*1.5)/Math.max(.1,v1),h=Math.atan2(A.vx,A.vz);A.vx*=k;A.vz*=k;const d=an(h-A.a);if(Math.abs(d)<1.1){const a=A.a+d*.55;if(topa(A,A.x,A.z,a)<=(A.tope||0)){A.a=a;A.dx=Math.sin(a);A.dz=Math.cos(a)}}return g*.45}
 return g}}
/* ---- cámara: baja, se aleja y se abre con la velocidad; en el derrape mira hacia donde vas ---- */
let k0=0,ab=0,la=0,ag=0,ro_=0;const q=document.createElement('canvas');q.id='ray';q.width=480;q.height=270;document.body.append(q);document.head.insertAdjacentHTML('beforeend','<style>#ray{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;z-index:1;mix-blend-mode:screen}</style>');const g2=q.getContext('2d');const RY=[...Array(26)].map(()=>({a:Math.random()*7,r:Math.random(),v:.6+Math.random(),l:.05+Math.random()*.12}));let op=0;
const rayas=(k,dt)=>{const o=k>.02?Math.min(.5,k*.5):0;if(o!==op){op=o;q.style.opacity=o.toFixed(2)}if(!o)return;g2.clearRect(0,0,480,270);g2.lineCap='round';for(const r of RY){r.r+=dt*r.v*(1.1+k*1.4);if(r.r>1.25){r.r=.52+Math.random()*.2;r.a=Math.random()*7}const c=Math.cos(r.a),s=Math.sin(r.a),x=240+c*r.r*275,y=140+s*r.r*190,e=r.r+r.l*(.6+k);g2.strokeStyle='rgba(225,236,255,'+(.5*Math.min(1,(r.r-.5)*3)).toFixed(2)+')';g2.lineWidth=.5+r.r*.9;g2.beginPath();g2.moveTo(x,y);g2.lineTo(240+c*e*275,140+s*e*190);g2.stroke()}};
{const c=camara;camara=function(dt){if(ab){cam.fov-=ab;ab=0}c(dt);const A=yo.au,ok=A&&N.on&&jug&&!mapaAb&&!GR.test(A.m)&&!(window.CINE&&(CINE.on||CINE.tomaA))&&!(window.ESCENA&&ESCENA.on)&&!CREA.ui;const v=ok?Math.hypot(A.vx,A.vz):0,ni=ok&&BASE.nitro&&BASE.nitro()?1:0,k=Math.pow(lim((v-9)/40,0,1.25),1.25);k0+=(k-k0)*Math.min(1,dt*(k>k0?3.2:4.5));rayas(ok&&!MOV?Math.max(0,k0-.34)*1.2+ni*.35:0,dt);if(!ok){la=ag=0;return}
 const pri=BASE.cam===3||Math.hypot(cam.position.x-A.x,cam.position.z-A.z)<2.2;if(!pri){const X=A.x-cam.position.x,Z=A.z-cam.position.z,d=Math.hypot(X,Z)||1,y0=H(cam.position.x,cam.position.z)+.55;cam.position.y=Math.max(y0,cam.position.y-.42*k0);const le=(ni?.55:0)+(D.bo>0?.35:0);ag+=(le-ag)*Math.min(1,dt*6);cam.position.x-=X/d*ag;cam.position.z-=Z/d*ag;const t=D.on?D.s*D.b*.30:-(A.st||0)*.055*Math.min(1,v/16);la+=(t-la)*Math.min(1,dt*2.6);cam.rotateOnWorldAxis(Y_,la*.55);ro_+=((D.on&&!D.fin?-D.s*.016:0)-ro_)*Math.min(1,dt*3);cam.rotation.z+=ro_}
 ab=k0*(pri?9:15);cam.fov+=ab;cam.updateProjectionMatrix()}}const Y_=new T.Vector3(0,1,0);
/* ---- en Ajustes se puede volver al manejo de antes ---- */
{const p=pintaMenu;pintaMenu=function(){p();if(tabM!=='ajustes')return;$('menc').insertAdjacentHTML('beforeend','<h2>Manejo</h2><div class="fi"><div><b>Manejo de carreras</b><p>'+(MOV?'El botón Derrape':'Espacio')+' doblando es el freno de mano: el auto se va de lado y lo llevas con el volante. Al enderezar te empuja</p></div>'+btn('nfs:1',N.on?'Puesto':'Apagado',N.on?'am':'')+'</div><div class="fi"><div><b>Ayuda en las rectas</b><p>El auto se acomoda solo a la calle</p></div>'+btn('nfs:2',N.ay?'Puesta':'Apagada',N.ay?'am':'')+'</div>')}}
$('men').addEventListener('click',e=>{const b=e.target.closest('button'),f=b&&b.dataset.f;if(!f||f.slice(0,4)!=='nfs:')return;const k=f==='nfs:1'?'on':'ay';N[k]=N[k]?0:1;try{localStorage.setItem(k==='on'?'nfs':'nfsay',N[k])}catch{}pintaMenu()})}
