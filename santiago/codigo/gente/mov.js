// Movimiento con animaciones de verdad (Quaternius, CC0): caminar, correr, agacharse, rodar, apuntar, caerse y pararse.
// Todo pasa de una pose a otra con mezcla, y el paso sigue la velocidad real para que los pies no patinen.
window.MOVI={on:true};{
const NH=13,NF=55,PAD=[-1,0,1,0,3,0,5,1,7,1,9,4,6],DT=(()=>{const b=atob(ANI_D),c=typeof ANI_D2==='string'?atob(ANI_D2):'',u=new Uint8Array(b.length+c.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);for(let i=0;i<c.length;i++)u[b.length+i]=c.charCodeAt(i);return new Int16Array(u.buffer)})();
const UP=[1,2,7,8,9,10],BRA=[7,8,9,10],nue=()=>new Float32Array(NF);
/* ---- leer y mezclar poses: 13 giros y la cadera ---- */
const lee=(o,k,p,gira=1)=>{const C=ANI_C[k];p=gira?((p%1)+1)%1:lim(p,0,1);const x=p*(C.n-1),i=Math.min(C.n-2,Math.floor(x)),t=x-i,a=(C.o+i)*NF,b=a+NF;for(let h=0;h<NH;h++){const j=h*4;let s=0,l=0;for(let c=0;c<4;c++)s+=DT[a+j+c]*DT[b+j+c];s=s<0?-t:t;for(let c=0;c<4;c++){const v=DT[a+j+c]*(1-t)+DT[b+j+c]*s;o[j+c]=v;l+=v*v}l=1/Math.sqrt(l||1);for(let c=0;c<4;c++)o[j+c]*=l}for(let c=52;c<55;c++)o[c]=(DT[a+c]*(1-t)+DT[b+c]*t)/8000;return o};
const mz1=(o,b,h,w)=>{const j=h*4;let s=o[j]*b[j]+o[j+1]*b[j+1]+o[j+2]*b[j+2]+o[j+3]*b[j+3];s=s<0?-w:w;let l=0;for(let c=0;c<4;c++){const v=o[j+c]*(1-w)+b[j+c]*s;o[j+c]=v;l+=v*v}l=1/Math.sqrt(l||1);for(let c=0;c<4;c++)o[j+c]*=l};
const mz=(o,b,w,L)=>{if(w<=.002)return o;if(w>1)w=1;if(L){for(const h of L)mz1(o,b,h,w);return o}for(let h=0;h<NH;h++)mz1(o,b,h,w);for(let c=52;c<55;c++)o[c]+=(b[c]-o[c])*w;return o};
const qA=new T.Quaternion,qB=new T.Quaternion,qC=new T.Quaternion,qD=new T.Quaternion,eA=new T.Euler,saca_=(o,h,q)=>q.set(o[h*4],o[h*4+1],o[h*4+2],o[h*4+3]),mete=(o,h,q)=>{o[h*4]=q.x;o[h*4+1]=q.y;o[h*4+2]=q.z;o[h*4+3]=q.w},eul=(x,y,z,q=qB)=>q.setFromEuler(eA.set(x,y,z,'YXZ')),suv=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
// giro total de un hueso dentro del cuerpo
const total=(o,h,q)=>{saca_(o,h,q);for(let p=PAD[h];p>=0;p=PAD[p])q.premultiply(saca_(o,p,qD));return q};
// gira la cadera hacia donde va el cuerpo sin mover el tronco: caminar de lado y para atrás
const tuerce=(o,a)=>{if(Math.abs(a)<.02)return;saca_(o,0,qA).premultiply(eul(0,a,0));mete(o,0,qA);saca_(o,1,qA);total(o,0,qC);qA.premultiply(qC);qA.premultiply(eul(0,-a*.85,0));qA.premultiply(qC.invert());mete(o,1,qA)};
const X1=nue(),X2=nue(),X3=nue(),X4=nue();
/* ---- el paso según la velocidad ---- */
const paso=(o,M,dt,v,ag,ofi)=>{const CM=!!ANI_C.caM,w=CM?ofi===2?'caF':'caM':ofi?'formal':'walk',jg=CM?ofi===2?'coF':'coM':'jog',sp=CM&&ofi!==3?'spM':'sprint',W=ANI_C[w],J=ANI_C[jg],S=ANI_C[sp],LW=W.v*W.d,LJ=J.v*J.d,LS=S.v*S.d,vj=CM?3.1:3.9,a=lim((v-(CM?1.6:1.25))/(vj-(CM?1.6:1.25)),0,1),b=lim((v-(CM?3.6:5.2))/(CM?1.9:2),0,1);let L=mez(mez(LW,CM?LJ:LJ*.68,a),LS,b);
 lee(o,w,M.fa);if(a>0)mz(o,lee(X1,jg,M.fa),suv(a));if(b>0)mz(o,lee(X1,sp,CM?M.fa:M.fa-.06),suv(b));if(ag>0){mz(o,lee(X1,'agW',M.fa),ag);L=mez(L,ANI_C.agW.v*ANI_C.agW.d*1.35,ag)}M.fa+=(M.atr?-1:1)*v*dt/(L*mez(.96,.86,lim((v-3.5)/3,0,1)));return o};
const crea_=()=>({fa:Math.random(),vs:0,st:'',t:0,w:0,fd:.2,cur:nue(),sn:nue(),ok:0,x:0,z:0,tk:0,di:0,wl:0,pw:0,pu:0,hi:0,ar:0});
const SX=new Float32Array(4);
const suaviza=(M,o,dt)=>{const u=M.ou;if(!u||dt>.12||!M.ok){if(!u){M.ou=nue();M.rw=nue();M.of=new Float32Array(NH*4);M.oa=new Uint8Array(NH);M.oh=[0,0,0]}M.ou.set(o);M.rw.set(o);M.oa.fill(0);M.oh[0]=M.oh[1]=M.oh[2]=0;return o}
 const c0=Math.cos(lim(34*dt,.46,1.2)/2),F=M.of,W=M.rw,k=Math.exp(-dt*15);for(let h=0;h<NH;h++){const j=h*4,x=o[j],y=o[j+1],z=o[j+2],w=o[j+3];let d=Math.abs(x*W[j]+y*W[j+1]+z*W[j+2]+w*W[j+3]);W[j]=x;W[j+1]=y;W[j+2]=z;W[j+3]=w;
  if(d<c0){const a=u[j],b=u[j+1],c=u[j+2],e=u[j+3];let X=-e*x+a*w-b*z+c*y,Y_=-e*y+a*z+b*w-c*x,Z=-e*z-a*y+b*x+c*w,Q=e*w+a*x+b*y+c*z;if(Q<0){X=-X;Y_=-Y_;Z=-Z;Q=-Q}F[j]=X;F[j+1]=Y_;F[j+2]=Z;F[j+3]=Q;M.oa[h]=1}
  if(!M.oa[h])continue;let X=F[j]*k,Y_=F[j+1]*k,Z=F[j+2]*k,Q=1-(1-F[j+3])*k,l=1/Math.sqrt(X*X+Y_*Y_+Z*Z+Q*Q);X*=l;Y_*=l;Z*=l;Q*=l;F[j]=X;F[j+1]=Y_;F[j+2]=Z;F[j+3]=Q;if(Q>.99995){M.oa[h]=0;continue}
  o[j]=Q*x+X*w+Y_*z-Z*y;o[j+1]=Q*y-X*z+Y_*w+Z*x;o[j+2]=Q*z+X*y-Y_*x+Z*w;o[j+3]=Q*w-X*x-Y_*y-Z*z}
 for(let i=0;i<3;i++){const c=52+i,x=o[c];if(Math.abs(x-W[c])>Math.max(.07,dt*4.5))M.oh[i]=u[c]-x;W[c]=x;M.oh[i]*=k;if(Math.abs(M.oh[i])<.001)M.oh[i]=0;o[c]=x+M.oh[i]}u.set(o);return o};
// la misma pose al revés: no todos se paran ni se caen para el mismo lado
const PAR_=[[3,5],[4,6],[7,9],[8,10],[11,12]],espejo=o=>{for(const[a,b]of PAR_)for(let c=0;c<4;c++){const t=o[a*4+c];o[a*4+c]=o[b*4+c];o[b*4+c]=t}for(let h=0;h<NH;h++){o[h*4+1]=-o[h*4+1];o[h*4+2]=-o[h*4+2]}o[52]=-o[52];return o};
const pon=(M,o,st,dt,fd=.22)=>{if(st!==M.st){if(M.ok){M.sn.set(M.cur);M.w=1;M.fd=fd}M.st=st}if(M.w>0){M.w-=dt/M.fd;if(M.w>0)mz(o,M.sn,suv(M.w))}suaviza(M,o,dt);M.cur.set(o);M.ok=1;return o};
const mide=(M,x,z,r,dt)=>{const dx=x-M.x,dz=z-M.z,d=Math.hypot(dx,dz);M.x=x;M.z=z;let v=d/Math.max(dt,.001);if(v>16||!M.ok)v=0;M.vs+=(v-M.vs)*Math.min(1,dt*10);if(v>.25){let a=Math.atan2(dx,dz)-r;a=Math.atan2(Math.sin(a),Math.cos(a));const at=Math.abs(a)>(M.atr?1.45:1.95);if(at)a-=Math.sign(a)*Math.PI;if(at!==!!M.atr){M.atr=at?1:0}M.di+=Math.atan2(Math.sin(a-M.di),Math.cos(a-M.di))*Math.min(1,dt*9)}else M.di*=1-Math.min(1,dt*6);M.wl+=((M.vs>.18?Math.min(1,M.vs/.7):0)-M.wl)*Math.min(1,dt*9)};
/* ---- la gente ---- */
const OG=nue(),HB=new Set;let hbT=0;
MOVI.gente=(G,tp)=>{if(G.bai!==undefined)return null;const t=reloj,M=G.mv_||(G.mv_=crea_());let dt=(t-M.tk)/1000;if(dt>.5||dt<=0){if(dt!==0)M.ok=0;dt=.016}M.tk=t;if(t>hbT){hbT=t+150;HB.clear();for(const h of HAB)HB.add(h.G)}
 mide(M,G.x,G.z,G.r,dt);const o=OG,se=G.sem||Math.round((G.al||1)*9973),fz=t/1000+se%17;let st='pie',fd=.22,dy=0;
 if(G.pk){G.pk(o);pon(M,o,'pk',dt,.16);M.dy=0;return o}
 if(G.ti>.05){if(M.st!=='muere'&&M.st!=='para'){M.t=!M.ok&&G.ti>1.5?9:.12}const su=G.ti<(M.tp||0)-.0001;if(su||M.st==='para'){st='para';fd=.35;if(M.st!=='para')M.t=0;M.t+=dt*1.5;lee(o,'para',M.t/ANI_C.para.d,0)}else{st='muere';fd=.12;M.t+=dt*1.7;lee(o,'muere',Math.min(1,M.t/ANI_C.muere.d),0)}if(se&2)espejo(o);M.tp=G.ti;dy=G.np==='herido'?-.2:-.03}
 else{M.tp=0;if(M.st==='para'&&M.t<ANI_C.para.d*.8&&!G.an){st='para';M.t+=dt*1.6;lee(o,'para',M.t/ANI_C.para.d,0);if(se&2)espejo(o)}
 else if(G.sen){st='sen';fd=.35;lee(o,HB.has(G)?'sitH':'sit',fz/ANI_C.sit.d);dy=.44}
 else{const ag=M.ar+=((G.agc?1:0)-M.ar)*Math.min(1,dt*9),k=G.pose&&ANI_C[G.pose]&&!HB.has(G)?G.pose:HB.has(G)&&!G.po?'habla':!G.np&&!G.cop&&!G.pid?['cruz','celu','idle','idle','idle','cruz','idle','celu'][se%8]:'idle';st=k;fd=.4;
  {const fe=G.fa||/^(dama|abuela|noche)/.test(tp),k2=!ANI_C.idM?k:k==='idle'?(Math.floor(fz/14+se)%4===1?fe?'mirF':'mirM':fe?'idF':'idM'):k==='habla'?fe?'taF':'taM':k;lee(o,k2,fz/ANI_C[k2].d);if(se&4&&k2!=='celu')espejo(o);if(k2!==M.k2){M.k2=k2;if(M.ok&&M.st===st){M.sn.set(M.cur);M.w=1;M.fd=.5}}}if(ag>.01)mz(o,lee(X2,'agI',fz/ANI_C.agI.d),ag);if(M.wl>.01){paso(X2,M,dt,M.vs,ag,G.fa||/^(dama|abuela|noche)/.test(tp)?2:/^ofi/.test(tp)?1:0);tuerce(X2,M.di);mz(o,X2,suv(M.wl))}
  M.pw+=((G.po&&!(G.gol>0)?1:0)-M.pw)*Math.min(1,dt*10);if(M.pw>.01){if(G.po)M.po=G.po;if(G.wea&&G.wea!=='puno'&&G.po){lee(X3,'pN',0);apuntaA(o,X3,0,M.pw)}else if(M.po){mete(X3,7,eul(M.po[1],0,-.1));mete(X3,9,eul(M.po[0],0,.1));mete(X3,8,eul(-.3,0,.05));mete(X3,10,eul(-.3,0,-.05));mz(o,X3,M.pw,BRA)}}
  if(G.gol>0&&!(M.pu>0)){M.pu=.62;M.pk=se&1||M.pk==='pun'?'jab':'pun'}if(M.pu>0){M.pu-=dt;const u=1-M.pu/.62;lee(X3,M.pk,.12+u*.7,0);mz(o,X3,suv(Math.min(u*7,(1-u)*4)),M.wl>.4?UP:0)}}}
 if(G.at_>0&&!(M.hi>0)&&!(G.ti>.05))M.hi=.38;if(M.hi>0){M.hi-=dt;const u=1-M.hi/.38;mz(o,lee(X3,G.hr||(se&1?'golC':'golH'),u,0),Math.sin(u*Math.PI)*.95,G.hr?0:UP)}else G.hr=0
 if(!(G.ti>.05)){const oj=G.ojo&&G.ojo.t>t?G.ojo:0,oo=oj&&oj.o||oj,va=!oj&&yo.au&&Math.hypot(yo.au.vx,yo.au.vz)>13,X=(oo?oo.x:yo.x)-G.x,Z=(oo?oo.z:yo.z)-G.z,d=X*X+Z*Z,mi=!(M.pw>.1)&&jug&&d>.3&&(oj?1:va?d<520&&se%4:!yo.au&&d<42&&(G.bot||G.chT>t||HB.has(G)||se%4));{const rs=Math.sin(t*.0017+se)*.022+(!mi&&M.wl<.3?Math.sin(t*.00031+se*2)*.05:0);saca_(o,1,qA).premultiply(eul(rs,0,0));mete(o,1,qA);if(!mi&&M.wl<.3&&!G.pose){saca_(o,2,qA).premultiply(eul(Math.sin(t*.00043+se)*.10,Math.sin(t*.00052+se*1.7)*.38,0));mete(o,2,qA)}}let a=mi?Math.atan2(X,Z)-G.r:0;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)>1.75)a=0;M.ca=(M.ca||0)+(lim(a,-1.1,1.1)*(G.v>2.6?.4:.8)-(M.ca||0))*Math.min(1,dt*4.5);if(Math.abs(M.ca)>.01){saca_(o,2,qA).premultiply(eul(0,M.ca*.66,M.ca*.05));mete(o,2,qA);saca_(o,1,qA).premultiply(eul(0,M.ca*.28,0));mete(o,1,qA)}
  // al cambiar de rumbo el cuerpo gira, no salta
  let g=(M.yr??G.r)-G.r;g=Math.atan2(Math.sin(g),Math.cos(g));g=M.ok?g*Math.exp(-dt*(M.pw>.1?16:8.5)):0;M.yr=G.r+g;if(Math.abs(g)>.01){saca_(o,0,qA).premultiply(eul(0,g,0));mete(o,0,qA)}}
 pon(M,o,st,dt,fd);M.dy=dy;return o};
// apunta con el tronco derecho aunque las piernas vayan para otro lado. e: hacia arriba (+) o abajo (-)
function apuntaA(o,C,e,w){total(C,1,qA);total(o,0,qC).invert();qA.premultiply(eul(-e*.45,0,0)).premultiply(qC);mete(X4,1,qA);mete(X4,2,saca_(C,2,qA).premultiply(eul(-e*.4,0,0)));for(const h of BRA){saca_(C,h,qA);if(h===7||h===9)qA.premultiply(eul(-e*.55,0,0));mete(X4,h,qA)}mz(o,X4,w,UP)}
/* ---- tú ---- */
const Y=crea_(),OY=nue(),QW=new T.Quaternion,V1=new T.Vector3;let gP=0,aT=0,ca=0,laT=0,vP=100,rP=0,gir_=0,cA=0,lzT=0,lzP=0;
const limpia_=()=>{const B=yo.hue;if(!B||!Y.mio)return;Y.mio=0;for(let i=0;i<13;i++)if(B[i])B[i].rotation.set(0,0,i===7?-.1:i===9?.1:0);B[0].position.set(0,HUE[0][1],0);Y.ok=0};
{const d=yo.dobla;yo.dobla=function(){const B=yo.hue;if(!B||!B[12]||!MOVI.on)return d();const cr=!!CREA.ui,raro=yo.bai!==undefined||vuela||yo.par||yo.au||yo.mic;if(raro){limpia_();return d()}
 const t=performance.now();let dt=(t-Y.tk)/1000;if(dt>.4){dt=.016}if(dt<.002)dt=.002;Y.tk=t;
 for(let i=0;i<13;i++)B[i].rotation.set([3,5,7,9].includes(i)?B[i].rotation.x:0,0,i===7?-.1:i===9?.1:0);d();const la=TIRO.act(),V=TIRO.ver(),cai=TIRO.cai(),armado=la!=='puno'&&!cr&&!SB()&&TIRO.lista&&B[8].children.some(q=>q.isGroup&&q.visible);
 // brazos de las armas largas y del celular: se toman de la pose que ya había
 for(const h of BRA){qA.copy(B[h].quaternion);mete(X4,h,qA)}const QL=nue_;for(const h of BRA)for(let c=0;c<4;c++)QL[h*4+c]=X4[h*4+c];
 if(!cr){yo.g.position.set(yo.x,yo.y+(vuela?0:H(yo.x,yo.z)),yo.z);yo.g.rotation.set(0,yo.rot,0)}else{yo.g.rotation.x=0;yo.g.rotation.z=0}
 mide(Y,yo.x,yo.z,yo.rot,dt);const o=OY,s=t/1000,ag=yo.agS&&!(yo.rod>0)?yo.agS:0;let st='pie',fd=.18;
 if(cr){st='crea';lee(o,'idle',s/ANI_C.idle.d);Y.wl=0}
 else if(cai){st='cai';fd=.15;if(!cA)cA=s;lee(o,'muere',Math.min(1,(s-cA)*1.5/ANI_C.muere.d),0)}
 else if(yo.pk){st='pk'+yo.pk.k;fd=yo.pk.fd||.16;yo.pk.pose(o)}
 else if(yo.pz){st='pz'+yo.pz.k;fd=yo.pz.fd||.14;lee(o,yo.pz.k,yo.pz.p,0)}
 else if(yo.tre){st='tre';fd=.12;lee(o,'trepa',yo.tre.t/yo.tre.d,0)}
 else if(yo.rod>0&&yo.des){st='des';fd=.12;lee(o,'desl',s/ANI_C.desl.d)}
 else if(yo.rod>0){st='rod';fd=.09;const u=1-yo.rod/yo.rodT;lee(o,'rol',.06+u*.74,0)}
 else if((cA||Y.pa>0)&&ES.v>0&&!(Y.pa<=0)){if(cA){cA=0;Y.pa=1.15;Y.px=yo.x;Y.pz=yo.z}Y.pa-=dt;st='para';fd=.2;lee(o,'para',lim(1-Y.pa/1.15,0,1),0);if(Math.hypot(yo.x-Y.px,yo.z-Y.pz)>2.5)Y.pa=0;if(Y.pa<=0)Y.pa=0}
 else{cA=0;Y.pa=undefined;aT=yo.suelo||yo.m||yo.tren?0:aT+dt;if(aT>.09){st='aire';fd=.11;if(aT<.15)Y.va=yo.v;Y.vc=Math.min(Y.vc||0,yo.vy||0);const js=.24+lim(aT/.62,0,1)*.76;if(js<1)lee(o,'jS',js,0);else lee(o,'jL',s/ANI_C.jL.d);{const q=suv(((Y.va||0)-3)/3.2)*(1-lim((aT-.55)/.5,0,1))*.82;if(q>.01&&ANI_C.spM)mz(o,lee(X1,'spM',ZA()+(Y.za?.5:0)),q)}const k=lim(-(yo.vy||0)/14,0,1);if(k>.02){eul(.25*k,0,0);saca_(o,1,qA).premultiply(qB);mete(o,1,qA)}}else{if(Y.st==='aire'&&ca>.2){Y.du=lim((-(Y.vc||0)-5)/9,0,1);laT=Y.lT=.34+.42*Y.du;Y.vc=0;Y.za=!Y.za;if(Y.du>.45&&yo.v<2)Y.fre=.22}
  lee(o,ANI_C.idM?'idM':'idle',s/ANI_C[ANI_C.idM?'idM':'idle'].d);if(ag>.01)mz(o,lee(X2,'agI',s/ANI_C.agI.d),ag);if(ANI_C.giI){let gg=Math.atan2(Math.sin(yo.rot-(Y.r9??yo.rot)),Math.cos(yo.rot-(Y.r9??yo.rot)))/dt;Y.r9=yo.rot;Y.g9=(Y.g9||0)+(lim(gg,-9,9)-(Y.g9||0))*Math.min(1,dt*12);const q=Math.abs(Y.g9);Y.gw=(Y.gw||0)+((q>.7&&Y.vs<.9?1:0)-(Y.gw||0))*Math.min(1,dt*9);if(Y.gw>.02){Y.gf=((Y.gf||0)+q*dt*.42)%1;mz(o,lee(X2,Y.g9>0?'giI':'giD',Y.gf),Y.gw*(1-Y.wl*.8),[0,3,4,5,6,11,12])}}if(Y.wl>.01){paso(X2,Y,dt,Y.vs,ag);tuerce(X2,Y.di);mz(o,X2,suv(Y.wl))}
  if(ANI_C.fr){if(yo.v>5.2&&yo.suelo)Y.fv=1;else if(Y.fv&&!(tec.KeyW||tec.KeyA||tec.KeyS||tec.KeyD||TAC.on)&&yo.v<4.6){Y.fv=0;Y.ft=.62}else if(yo.v<3)Y.fv=0;if(Y.ft>0){Y.ft-=dt;const u=1-Y.ft/.62;mz(o,lee(X3,'fr',.18+u*.7,0),suv(Math.min(u*6,(1-u)*2.4))*.85)}}
  if(laT>0){laT-=dt;const u=1-laT/(Y.lT||.42),D_=Y.du||0;mz(o,lee(X3,'jE',.04+u*(.5+.2*D_),0),suv(Math.min(1,(1-u)*1.5))*(.45+.55*D_)*(1-Y.wl*(.7-.35*D_)))}
  // cansado después de correr: se agacha un poco y respira hondo
  Y.can=lim((Y.can||0)+(yo.v>6?dt/9:-dt/8),0,1);if(Y.can>.05){const k=suv(Y.can)*(1-Y.wl*.7),re=Math.sin(s*4.6);eul(.17*k+.035*k*re,0,0);saca_(o,1,qA).premultiply(qB);mete(o,1,qA);eul(-.10*k-.02*k*re,0,0);saca_(o,2,qA).premultiply(qB);mete(o,2,qA)}}ca=aT||ca*(yo.suelo?0:1)}
 const libre=st==='pie'||st==='aire';
 if(libre){
  // cambiar de arma: la mano va a la cintura o a la espalda y vuelve
  if(la!==Y.la){if(Y.la!==undefined)Y.sw=.36;Y.la=la}if(Y.sw>0){Y.sw-=dt;const u=1-Y.sw/.36,w=Math.sin(u*Math.PI),es=/^(esc|rif|fra|coh|mini|ak)$/.test(la);mete(X3,7,eul(es?-2.5:.62,es?.3:-.25,es?-.25:-.12));mete(X3,8,eul(es?-1.95:-1.05,0,0));Y.sq=w}else Y.sq=0;
  // combos
  if(yo.gpe){const q=yo.gpe;lee(X3,q.k,q.a+(q.b-q.a)*q.u,0);mz(o,X3,suv(Math.min(q.u*9,(1-q.u)*4.5)),q.up?UP:0)}else if(yo.gol>0&&yo.gol>gP+.05){Y.pu=.6;Y.pk=Y.pk==='jab'?'pun':Y.pk==='pun'?'gancho':'jab'}gP=yo.gol||0;if(Y.pu>0&&!yo.gpe){Y.pu-=dt;const u=1-Y.pu/.6;lee(X3,Y.pk,Y.pk==='gancho'?.1+u*.8:.14+u*.66,0);mz(o,X3,suv(Math.min(u*8,(1-u)*4)),Y.wl>.35?UP:0)}
  // armas: corta con las dos manos, larga con la pose del hombro
  const ti=armado&&(V.ap>.05||V.cd>0||performance.now()-(Y.di_||-1e9)<800);if(V.cd>0&&V.cd>(Y.cP||0))Y.di_=performance.now(),Y.kc=1;Y.cP=V.cd;Y.kc=Math.max(0,(Y.kc||0)-dt*9);Y.pw+=((ti?1:0)-Y.pw)*Math.min(1,dt*14);const e=-vis.inc+(Y.kc||0)*.09;
  if(armado&&la!=='pis'&&la!=='rev'){for(let c=0;c<NF;c++)X3[c]=0;for(let h=0;h<NH;h++)X3[h*4+3]=1;for(const h of BRA)for(let c=0;c<4;c++)X3[h*4+c]=QL[h*4+c];if(Y.pw<.02)mz(o,X3,.92,BRA);else{total(o,0,qC).invert();mete(X4,1,qA.copy(qC));for(const h of BRA)for(let c=0;c<4;c++)X4[h*4+c]=QL[h*4+c];mete(X4,2,qA.set(0,0,0,1).premultiply(eul(-e*.35,0,0)));mz(o,X3,.92*(1-Y.pw),BRA);mz(o,X4,Y.pw,UP)}}
  else if(armado&&Y.pw>.01)apuntaA(o,lee(X3,'pN',0),e,Y.pw);
  if(V.rel>0&&armado){const u=1-V.rel/TIRO.ARM[la].re;mz(o,lee(X3,'pR',u,0),suv(Math.min(u*6,(1-u)*6)),UP)}
  if(window.CELU&&CELU.on){for(const h of[9,10])for(let c=0;c<4;c++)X3[h*4+c]=QL[h*4+c];Y.ce=Math.min(1,(Y.ce||0)+dt*6);mz(o,X3,suv(Y.ce),[9,10]);mete(X3,2,eul(.32,.12,0));mz(o,X3,.7*Y.ce,[2])}else Y.ce=0;
  if(Y.sq>0){const es=/^(esc|rif|fra|coh|mini|ak)$/.test(la);mete(X3,7,eul(es?-2.5:.62,es?.3:-.25,es?-.25:-.12));mete(X3,8,eul(es?-1.95:-1.05,0,0));mz(o,X3,suv(Y.sq),[7,8])}
  // tirar granada
  if(yo.lz>reloj&&yo.lz!==lzP){lzP=yo.lz;lzT=.62}if(lzT>0){lzT-=dt;const u=1-lzT/.62;mz(o,lee(X3,'tira',.34+u*.6,0),suv(Math.min(u*9,(1-u)*4)),UP)}
  // la cabeza mira hacia donde miras tú
  if(!ti&&!(window.CELU&&CELU.on)){let a=vis.yaw+Math.PI-yo.rot;a=Math.atan2(Math.sin(a),Math.cos(a));const q=Math.abs(a)>2.3?0:lim(a,-1.05,1.05);Y.ca=(Y.ca||0)+(q*.6-(Y.ca||0))*Math.min(1,dt*5);Y.cb=(Y.cb||0)+(lim(vis.inc-.12,-.6,.5)*.5-(Y.cb||0))*Math.min(1,dt*5);saca_(o,2,qA).premultiply(eul(Y.cb,Y.ca,0));mete(o,2,qA)}
  // golpe recibido
  if(ES.v<vP-1&&!(Y.hi>0))Y.hi=.36}vP=ES.v;if(Y.hi>0){Y.hi-=dt;const u=1-Y.hi/.36;if(libre)mz(o,lee(X3,'golC',u,0),Math.sin(u*Math.PI)*.75,UP)}
 pon(Y,o,st,dt,fd);
 // se inclina al doblar y al partir
 if(!cr){let g=Math.atan2(Math.sin(yo.rot-rP),Math.cos(yo.rot-rP))/dt;rP=yo.rot;gir_+=(lim(g,-6,6)-gir_)*Math.min(1,dt*7);const k=libre&&!ag?1:0;yo.g.rotation.z=-lim(gir_*Y.vs*.0065,-.2,.2)*k;Y.ac=(Y.ac||0)+((Y.vs-(Y.v0||0))/dt-(Y.ac||0))*Math.min(1,dt*6);Y.v0=Y.vs;yo.g.rotation.x=lim((Y.ac||0)*.009,-.12,.14)*k}
 for(let h=0;h<NH;h++)B[h].quaternion.set(o[h*4],o[h*4+1],o[h*4+2],o[h*4+3]);B[0].position.set(o[52],HUE[0][1]+o[53],o[54]*(st==='rod'||st==='des'||st==='tre'||cai||yo.pk?1:.5));Y.mio=1;
 // el cañón apunta donde apuntas tú, no donde queda el antebrazo
 const W=B[8].children.find(q=>q.isGroup);if(W){QW.setFromEuler(eA.set(Math.PI/2,0,0,'XYZ'));if(libre&&Y.pw>.01&&armado){total(o,8,qC).invert();qC.multiply(eul(vis.inc-(Y.kc||0)*.12,0,0));QW.slerp(qC,suv(Y.pw))}W.quaternion.copy(QW)}
}}const nue_=nue();MOVI.Y=Y;MOVI.h={lee,mete,eul,nue,mz};
// la parte de la carrera con las piernas más abiertas
let za_=null;function ZA(){if(za_!==null)return za_;let m=-9;const t=nue();for(let i=0;i<40;i++){lee(t,'spM',i/40);const d=eA.setFromQuaternion(saca_(t,3,qA),'XYZ').x-eA.setFromQuaternion(saca_(t,5,qA),'XYZ').x;if(d>m){m=d;za_=i/40}}return za_}
// parándose del suelo o después de una caída fea no sales corriendo al tiro
{const m=mover;mover=function(dt){if(Y.fre>0)Y.fre-=dt;if(Y.pa>.25&&!yo.au&&!vuela||Y.fre>0&&yo.suelo&&!yo.au){const s={};for(const c of['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space']){s[c]=tec[c];tec[c]=false}const on=TAC.on;TAC.on=false;m(dt);TAC.on=on;Object.assign(tec,s);return}m(dt)}}
/* ---- inercia: no parte ni frena de golpe ---- */
/* ---- la cámara te sigue con suavidad ---- */
let cx=0,cz=0,cy=0,cT=0,kv=0,lx=0,lz=0,ly=0;{const c=camara;camara=function(dt){c(dt);if(CREA.ui||!MOVI.on)return;const v=yo.au||yo.mic||yo.tren||vuela||yo.par,x=yo.x,y=yo.y+H(yo.x,yo.z),z=yo.z,ap=TIRO.ver().ap;if(v||Math.hypot(x-lx,z-lz)>4||Math.abs(y-ly)>4){cx=cz=cy=0}else{const k=Math.exp(-dt*lim(9+ap*16,9,25));cx=(cx+lx-x)*k;cz=(cz+lz-z)*k;cy=(cy+ly-y)*Math.exp(-dt*11);const l=Math.hypot(cx,cz);if(l>.9){cx*=.9/l;cz*=.9/l}cam.position.x+=cx;cam.position.z+=cz;cam.position.y+=cy}lx=x;ly=y;lz=z;
 // corriendo se abre un poco la vista
 if(!v){kv+=((yo.v>5.5&&ap<.1?1:0)-kv)*Math.min(1,dt*4);if(kv>.01){const f=(MOV?(innerWidth<innerHeight?74:58):62)+kv*6;if(ap<.05&&Math.abs(cam.fov-f)>.05){cam.fov=f;cam.updateProjectionMatrix()}}}}}
}
