// Torre Telefónica, los Turri y el GAM
if(window.EMB&&EMB.caballo){const{U_,baranda,farol,banca,basurero,pla,letra_,pon_}=SC,{barr,EX,muroA,marco,columna}=SL,{pav,lugar,cara,vent,venA,caj,piso_,plano,ABRE,QUITA}=EMB,TAU_=Math.PI*2,VID='#16222b',lado=(q,u,f,a)=>marco(...q.F(u,f),q.r+a);
const nu=(mk,R,f,lej)=>{const Qm=marco(...mk);lugar(mk[0],mk[1],mk[2],R,B=>f(B,Qm),B=>{const b=(u,F,w,d,h,k,y=-2,t='li')=>{const[x,z]=Qm.F(u,F);B.caja(t,x,y,z,w,h-y,d,Qm.r,k)};lej(b,Qm,B)})};
/* ================= Torre Telefónica ================= */
const TF=[1040,-380,-2.7548],BL='#b9bcbc',BL2='#a2a6a7',AZ='#142f40';
const telef=(B,q)=>{const P=(u,y,f)=>{const[x,z]=q.F(u,f);return[x,y,z]},b=(t,u,y,f,w,h,d,k)=>caj(B,t,q,u,y,f,w,h,d,k);
 // cuerpo: atrás más bajo, el pilón blanco al poniente y el canto al oriente
 b('li',31.4,-2,2,51,108,15.6,BL);b('li',31.4,-2,12.6,51,122,6,BL);b('li',7.9,-2,18.2,4.4,111,9.8,BL);b('li',50.9,-2,18.2,12.4,126,9.8,BL);b('li',50.9,124,14.6,12.4,2.6,15,BL2);b('li',31.4,106,2,51.4,.8,16,BL2);b('li',31.4,120,12.6,51.4,.8,6.4,BL2);
 // manto de vidrio al frente, partido en dos por el piso técnico
 const u0=10.1,u1=44.7,uc=(u0+u1)/2,W=u1-u0;b('vi',uc,5,20.2,W,66.5,3.4,AZ);b('vi',uc,77.2,21,W,33.6,5,AZ);b('vi',uc,71.5,19.6,W,5.1,1,'#14181b');b('li',uc,110.8,21.2,W+.4,.6,5,BL2);b('li',uc,70.9,20.4,W,.6,3.6,BL2);b('li',uc,76.6,21.2,W+.2,.7,5,BL2);
 const X=(a,c,y0,y1,f,g=.5)=>{B.palo('li',P(a,y0,f+.1),P(c,y1,f+.1),g,'#c9cdcd');B.palo('li',P(c,y0,f+.1),P(a,y1,f+.1),g,'#c9cdcd')};const m=W/2;
 for(let j=0;j<4;j++)for(let i=0;i<2;i++)X(u0+i*m,u0+(i+1)*m,5+j*16.48,5+(j+1)*16.48,22);for(let j=0;j<2;j++)for(let i=0;i<2;i++)X(u0+i*m,u0+(i+1)*m,77.2+j*16.6,77.2+(j+1)*16.6,23.6);
 for(let i=0;i<8;i++)X(u0+i*W/8,u0+(i+1)*W/8,71.6,76.6,20.5,.6);for(let y=8.6;y<70;y+=GB?7.2:3.6)b('li',uc,y,21.9,W,.1,.1,'#33505f');for(let y=80.6;y<110;y+=GB?7.2:3.6)b('li',uc,y,23.5,W,.1,.1,'#33505f');if(!GB)for(let i=1;i<12;i++){b('li',u0+i*W/12,5,21.9,.07,66,.08,'#2c4756');b('li',u0+i*W/12,77.2,23.5,.07,33.6,.08,'#2c4756')}
 // visera curva de arriba
 for(let i=0;i<(GB?8:16);i++){const n=GB?8:16,a=i/n,c=(i+1)/n,y=t=>111.6+4.6*Math.sin(.5+t*1.3),f=t=>23.6-2.6*t*t;B.q('li',P(u0+a*W,111.3,23.4),P(u0+c*W,111.3,23.4),P(u0+c*W,y(c),f(c)),P(u0+a*W,y(a),f(a)),i%2?'#3a4044':'#454c50');B.palo('li',P(u0+a*W,y(a),f(a)),P(u0+a*W,112,15.6),.24,'#565d61')}
 // ventanas del pilón: tiras largas y cuadritos, como teclas
 for(const[y,h]of[[92,30],[85,4],[79.6,3],[74,3.2],[50,18],[44.4,3],[38.6,3],[16,17],[6,5.4]]){b('vi',50.9,y,23.1,4.2,h,.3,VID);if(!GB)for(let j=3.6;j<h;j+=3.6)b('li',50.9,y+j,23.28,4.2,.12,.06,'#4a5960')}
 const pan=(s,L,H,c0)=>{for(let y=6;y<H;y+=GB?10.8:3.6)caj(B,'li',s,c0,y,.02,L,.07,.06,BL2);if(!GB)for(let u=-L/2+3.2;u<L/2;u+=3.2)caj(B,'li',s,c0+u,0,.02,.06,H,.06,BL2)};
 // costado poniente, con su franja oscura de arriba abajo
 {const s=lado(q,57.15,0,Math.PI/2);caj(B,'li',s,-10.6,1,.06,2.6,122,.3,'#171b1e');for(let y=4;y<120;y+=GB?7.2:3.6)caj(B,'li',s,-10.6,y,.16,2.6,1,.3,'#39434a');pan(s,11,124,-17.4);pan(s,15,106,-1.6);caj(B,'li',s,-4.4,1,.05,.5,105,.14,'#6f7579')}
 {const s=lado(q,5.65,0,-Math.PI/2);pan(s,13,106,3);for(const u of[0,5,10])caj(B,'vi',s,u,40,.05,2.2,64,.2,VID)}
 // espalda al sur
 {const s=lado(q,31.4,-6.05,Math.PI);pan(s,51,106,0);for(let i=0;i<6;i++){caj(B,'vi',s,-20+i*8,8,.05,4.4,94,.2,VID);if(!GB)for(let y=10;y<100;y+=3.6)caj(B,'li',s,-20+i*8,y,.12,4.4,.5,.2,BL2)}}
 // aguja verde
 b('li',51.5,126,14,4.6,7,5,'#2c5f58');b('li',52.4,133,14,2.8,6,3,'#2f6a62');b('li',52.8,139,14,1.4,4.4,1.4,'#35766d');{const[x,z]=q.F(52.8,14);B.cil('li',x,143.2,z,.16,.05,5,'#9aa5a3',6);B.bola('lu',x,148.3,z,.3,.3,.3,'#ff4a3a',7)}for(const s of[-1,1])for(let y=127;y<138;y+=1.6)b('li',51.5+s*1.6,y,16.2,.9,.9,.3,'#1e4641');
 // ala baja con franjas de ventanas
 b('li',-29,-2,8.2,69.6,40,37.4,BL);b('li',-36.5,38,7.2,9,4,8.9,BL2);b('li',-29,38,8.2,69.8,.5,37.6,BL2);for(let i=0;i<10;i++){const y=2.6+i*3.55;for(const[s,L]of[[lado(q,-24.5,27,0),60.2],[lado(q,-29,-10.8,Math.PI),69.4],[lado(q,-63.85,8,-Math.PI/2),37]]){caj(B,'vi',s,0,y,.05,L-2.4,1.7,.16,VID);if(!GB)for(let u=-L/2+3.4;u<L/2-2;u+=3.4)caj(B,'li',s,u,y,.14,.14,1.7,.12,BL2)}}
 // zócalo, edificio bajo de la esquina y puertas
 b('li',-12,-2,-19,102.6,8,16.2,BL2);for(const u of[-55,-40,-25,-10,5,20])b('vi',u,.6,-27.15,11,3.6,.2,VID);b('li',51.4,-2,-18.6,24.6,23,16.4,BL);for(let i=0;i<6;i++)for(const s of[lado(q,51.4,-26.85,Math.PI),lado(q,63.75,-18.6,Math.PI/2)])caj(B,'vi',s,0,2+i*3.3,.05,s.r===q.r+Math.PI?22:14,1.6,.14,VID);
 b('vi',27,.2,22.2,14,4.6,.4,'#20323c');b('li',27,4.9,23.6,17,.35,4.4,BL2);for(const u of[20,27,34])b('li',u,.1,22.5,.14,4.6,.2,BL2);
 for(const s of[-1,1]){const[x,z]=q.F(27+s*7.8,25.4);B.cil('li',x,-.5,z,.28,.28,5.5,BL2,12)}piso_(B,q,4,60,23.5,33,'pv','#9a958b',3,.15,6)};
/* ================= Edificios Turri ================= */
const TU=[889,-305,-2.9418],CR='#a5936a',CR2='#b8a77f',PER='#3c2a20';
const turri=(B,q)=>{const H=27.4,LET=['DROP NATION','ANDES GÁSFITER','SANTIAGO'],FO=['#16181c','#f2efe6','#b3261e'],CO=['#f4c430','#1f4f8a','#f6f1e4'],TI=[['BOTILLERÍA','CAFÉ','FUENTE DE SODA'],['FARMACIA','LIBRERÍA','COMPLETOS'],['BAZAR','PANADERÍA','CERRAJERO']];
 [[-5.3,33.4],[33.2,33.2],[71.6,32.6]].forEach(([uc,W],n)=>{const w=W/2-2.4,b=(t,u,y,f,a,h,d,k)=>caj(B,t,q,uc+u,y,f,a,h,d,k);
  // zócalo de locales
  b('li',0,-2,2.5,W,8,17.8,CR);b('li',0,5.4,2.6,W+.7,.5,18.9,CR2);b('li',0,-2,-3.2,5.2,H-1,6,CR);
  for(const s of[-1,1]){const c=s*(2.4+w/2);b('li',c,5.8,2.5,w,H-5.8,17.8,CR);b('li',c,H,2.5,w+.5,.4,18.3,CR2);b('li',c,5.8,11.7,8.6,H-5.8,1.8,CR);b('li',c,5.8,12.4,5.8,H-5.8,2.2,CR);b('li',c,H,12,9,.4,2.6,CR2);b('li',c,H-3.5,2.55,w+.25,.28,18.2,CR2);b('li',c,H-3.5,12.4,6.1,.28,2.5,CR2);b('li',c,H+.4,2.5,w-1,1,16.4,CR);
   // ventanas con postigos café
   const fr=(m,u,y,an,al,po=1)=>{caj(B,'vi',m,u,y,.04,an,al,.12,VID);caj(B,'li',m,u,y-.16,.08,an+.3,.16,.28,CR2);if(po)for(const e of[-1,1])caj(B,'li',m,u+e*(an/2+.28),y,.06,.52,al,.1,PER);if(!GB)caj(B,'li',m,u,y,.1,.06,al,.04,'#d8d0bc')};
   const fm=lado(q,uc+c,13.5,0),fl=lado(q,uc+c,12.6,0),fn=lado(q,uc+c,11.4,0),co=lado(q,uc+s*(2.4+w),2.5,s*Math.PI/2),pa=lado(q,uc+s*2.4,6.2,-s*Math.PI/2),at=lado(q,uc+c,-6.4,Math.PI);
   for(let i=0;i<7;i++){const y=6.9+i*2.72,t=i===6;if(t){for(const u of[-1.7,0,1.7])caj(B,'vi',fm,u,y+.5,.03,1.1,1.2,.1,'#0e1418');for(const u of[-5.6,5.6])caj(B,'vi',fn,u,y+.5,.03,1,1.2,.1,'#0e1418');for(const u of[-6,-2,2,6])caj(B,'vi',co,u,y+.5,.03,1,1.2,.1,'#0e1418')}else{fr(fm,0,y,1.9,1.45);fr(fl,-3.6,y,.62,1.2,0);fr(fl,3.6,y,.62,1.2,0);fr(fn,-5.6,y,.9,1.45);fr(fn,5.6,y,.9,1.45);for(const u of[-6,-2,2,6])fr(co,-s*u,y,.9,1.4,Math.abs(u)>3);fr(pa,-s*2.4,y,.8,1.2,0);for(const u of[-5,-1.6,1.6,5])fr(at,u,y,.9,1.4,0)}}
   // almohadillado del canto
   if(!GB)for(let i=0;i<14;i++)for(const e of[-1,1]){const[x,z]=co.F(e*8.5,.05);B.caja('li',x,6.4+i*1.4,z,.5+i%2*.24,.6,.14,co.r,CR2)}
   // locales
   for(let i=0;i<2;i++){const u=c+(i?1:-1)*w/4,a=w/2-.9;b('vi',u,.15,11.45,a,3.1,.2,VID);b('li',u,3.5,11.7,a+.3,.95,.5,['#7a2420','#1f4a3a','#25406a','#6a4a1e'][(n*4+i+(s>0?2:0))%4]);b('li',u,3.25,12.3,a+.3,.12,1.7,CR2);const tx=letra_(TI[n][(i+(s>0?1:0))%3],{fo:['#7a2420','#1f4a3a','#25406a','#6a4a1e'][(n*4+i+(s>0?2:0))%4],co:'#f4ecd8',w:512,h:84}),[x,z]=q.F(uc+u,11.97);pla(B,tx,x,3.98,z,q.r,a-.4,.78)}}
  // entrada al medio, con su arco escalonado
  b('li',0,5.9,7,4.8,.5,8.8,CR2);b('vi',0,.1,11.42,2.6,3.4,.16,'#121a1f');b('li',0,3.5,11.6,3.6,.4,.5,CR2);for(const s of[-1,1])b('li',s*1.6,0,11.6,.5,3.6,.5,CR2);{const pc=lado(q,uc,-.2,0);for(let i=0;i<7;i++)caj(B,'vi',pc,0,6.9+i*2.72,.04,2.6,1.3,.12,VID)}
  b('li',0,H-1,-3.2,5,1.6,5,CR);b('li',-4.5,H+1.2,-2,5,2.8,5,CR);b('li',7,H+1.2,-3,4.6,2.2,4,CR);
  // letrero en el techo
  const fo=FO[n],m=letra_(LET[n],{fo,co:CO[n],w:1024,h:230}),[x,z]=q.F(uc,7.3);B.caja('li',x,H+3,z,20,4.5,.3,q.r,fo);{const[a,c]=q.F(uc,7.48);pla(B,m,a,H+5.25,c,q.r,19.6,4.3)}for(let i=0;i<6;i++){const u=uc-9+i*3.6,A=q.F(u,7.1),C=q.F(u,3.4);B.palo('li',[A[0],H,A[1]],[A[0],H+7.4,A[1]],.14,'#4a4f52');B.palo('li',[C[0],H+.2,C[1]],[A[0],H+6.4,A[1]],.1,'#4a4f52')}
 });piso_(B,q,-24,90,13.8,20,'pv','#9a8f80',3,.15,6)};
/* ================= GAM ================= */
const GA=[345,-138,.706],OX=['#4f3428','#573a2c','#463026'];
const gam=(B,q)=>{const b=(t,u,y,f,w,h,d,k)=>caj(B,t,q,u,y,f,w,h,d,k),P=(u,y,f)=>{const[x,z]=q.F(u,f);return[x,y,z]},AC='#4a4e50';
 // los volúmenes de acero oxidado, con sus plazas techadas entremedio
 [[-56,37.6,13.4],[-3,35,14.2],[54,40,13.4]].forEach(([u,w,h],n)=>{b('li',u,4.4,-1,w,h-4.4,45,OX[n]);b('li',u,-2,-1,w-3,6.4,42,'#33383a');const S=[[lado(q,u,21.5,0),w],[lado(q,u,-23.5,Math.PI),w],[lado(q,u-w/2,-1,-Math.PI/2),45],[lado(q,u+w/2,-1,Math.PI/2),45]];
  for(const[s,L]of S){const e=GB?3.6:1.2,k=Math.floor(L/e);for(let i=0;i<=k;i++)caj(B,'li',s,-L/2+i*L/k,4.4,.07,.16,h-4.4,.22,i%3?'#664532':'#3a261c');for(let y=6.6;y<h;y+=2.25)caj(B,'li',s,0,y,.05,L,.1,.16,'#3a261c');if(!GB){const R=azar(n*31+L|0);for(let i=0;i<k;i++)for(let j=0;j<4;j++)if(R()<.34)caj(B,'li',s,-L/2+(i+.5)*L/k,4.7+j*2.25,.02,L/k-.3,1.7,.1,R()<.5?'#70503a':'#33221a')}
   const g=s===S[0][0]||s===S[1][0]?1.55:1.55;for(let i=0;i<Math.floor(L/4.2);i++){const a=-L/2+(i+.5)*L/Math.floor(L/4.2);caj(B,'vi',s,a,.2,-g+.08,3.9,4,.14,VID);caj(B,'li',s,a+1.97,0,-g+.14,.12,4.3,.16,AC)}}
  // ranura de vidrio que parte el volumen
  if(n!==1)b('vi',u+(n?-6:6),5.4,21.56,2.2,h-6.6,.5,VID)});
 // techo enorme: reticulado de fierro sobre pilares de hormigón
 const Y=16.6;b('li',-1,Y+2.1,0,156,.35,58,'#6a6e6f');for(const f of[-29,29])b('li',-1,Y-.1,f,156,2.3,.35,AC);for(const u of[-79,77])b('li',u,Y-.1,0,.35,2.3,58,AC);const nu_=GB?10:20,nf=GB?4:8;for(let i=1;i<nu_;i++)b('li',-79+i*156/nu_,Y+.1,0,.22,1.9,57.6,AC);for(let j=1;j<nf;j++)b('li',-1,Y+.1,-29+j*58/nf,155.6,1.9,.22,AC);
 if(!GB)for(let j=0;j<=nf;j+=8)for(let i=0;i<nu_;i++){const u=-79+i*156/nu_,v=u+156/nu_,f=j?29.25:-29.25;B.palo('li',P(u,Y,f),P((u+v)/2,Y+2.1,f),.14,'#8a8e90');B.palo('li',P((u+v)/2,Y+2.1,f),P(v,Y,f),.14,'#8a8e90')}
 for(let i=0;i<8;i++)for(const f of[-25.6,25.6]){const u=-72+i*20.3,[x,z]=q.F(u,f);B.cil('li',x,-2,z,.85,.85,Y+1.2,'#857f75',GB?10:18);B.cil('li',x,Y-1.2,z,.9,1.7,1.2,'#857f75',GB?10:18);barr([x,z],[x,z],0,0,6,.9)}
 // letras grandes y marquesina
 {const m=letra_('G A M',{fo:'#463026',co:'#f2e9da',w:512,h:170}),[x,z]=q.F(-3,22.1);pla(B,m,x,11.6,z,q.r,11,3.6);const n=letra_('CENTRO CULTURAL',{fo:'#33383a',co:'#f2e9da',w:1024,h:90}),[a,c]=q.F(-3,21.9);pla(B,n,a,5.1,c,q.r,12,1)}
 for(const[u,w]of[[-29,15.4],[24,18]]){piso_(B,q,u-w/2,u+w/2,-23.5,29,'pv','#8d867b',3,.15,6);for(const f of[-14,0,14]){const[x,z]=q.F(u+w/2-1.2,f);banca(B,x,z,.2,q.r-Math.PI/2)}for(const f of[-8,8]){const[x,z]=q.F(u,f);B.cil('li',x,Y-2.8,z,.5,.5,.7,'#d9dcdc',12)}}
 piso_(B,q,-77,75,29,35,'pv','#8d867b',3,.15,8);
 for(const[u,w]of[[-56,37.6],[-3,35],[54,40]]){const c=[[u-w/2+1.5,-22],[u+w/2-1.5,-22],[u+w/2-1.5,20],[u-w/2+1.5,20]].map(p=>q.F(...p));for(let i=0;i<4;i++)barr(c[i],c[(i+1)%4],0,0,14,.3)}};
nu(TF,55,telef,(b)=>{b(31.4,2,51,15.6,106,'#b2b6b6');b(31.4,12.6,51,6,120,'#b2b6b6');b(7.9,18.2,4.4,9.8,109,'#b9bcbc');b(50.9,18.2,12.4,9.8,124,'#b9bcbc');b(27.4,20.6,34.6,4,111,'#2a4a5c',5);b(51.5,14,4.6,5,140,'#2c5f58',126);b(-29,8.2,69.6,37.4,38,'#9fa6a8');b(-12,-19,102,16,6,'#a2a6a7');b(51.4,-18.6,24.6,16.4,21,'#b2b6b6')});
nu(TU,50,turri,(b)=>{for(const[u,w]of[[-5.3,33.4],[33.2,33.2],[71.6,32.6]]){b(u,2.5,w,17.8,6,CR);for(const s of[-1,1]){const c=u+s*(w/4+1.2);b(c,2.5,w/2-2.4,17.8,28,CR);b(c,12.4,6,2.4,27.6,'#97855d')}b(u,-3.2,5,6,27,'#7d6e4c');b(u,7.3,20,.4,34.5,'#5a5f66',30)}});
nu(GA,60,gam,(b)=>{for(const[u,w,h]of[[-56,37.6,13.4],[-3,35,14.2],[54,40,13.4]])b(u,-1,w,45,h,'#4d3327');b(-1,0,156,58,19,'#5a5e60',16.6)});
// fuera lo genérico que había en su lugar
QUITA.push([818.9,-293.3,8],[855.6,-302.7,8],[894.1,-308.9,8]);
{const T_=marco(...GA);ABRE.push([GA,[[-36.6,-25,-21.2,30],[15.2,-25,33.2,30]]])}
for(const k of['telefonica','turri','gam'])OBRAS[k]=()=>{};
}
