// Costanera: la Gran Torre, el mall con sus terrazas y las otras tres torres
if(window.EMB&&EMB.caballo){const{U_,farol,banca,pla,letra_,orient}=SC,{barr,marco}=SL,{lugar,caj,piso_,QUITA}=EMB,VID='#16222b',lado=(q,u,f,a)=>marco(...q.F(u,f),q.r+a);
const CO=[3408.2,-2614.1,-.632],VC='#3d5866',VC2='#22343f',AL='#a3aeb3';
const dd=y=>{const t=y/300;return 21.7-1.3*t-5.4*t**2.6},ww=y=>{const t=y/300;return 11.5-.7*t-3.9*t**2.2};
const torre=(B,q)=>{const[x,z]=q.F(0,0),PT=(m,u,y,f)=>{const[a,b]=m.F(u,f);return[a,y,b]},bu=(e,y)=>dd(y)+.95*(1-e*e);
 for(let s=0;s<4;s++){const m=marco(x,z,q.r+s*Math.PI/2),G=(e,y,o=0)=>PT(m,e*ww(y),y,bu(e,y)+o),nY=GB?10:20,nU=GB?4:8;
  // pétalo de vidrio, apenas curvo
  B.sup('vi',nU,nY,(u,v)=>G(u*2-1,1+v*262),VC);
  for(const e of[-1,1])for(let i=0;i<nY;i++){const a=1+i*262/nY,b=1+(i+1)*262/nY,D=y=>PT(m,e*ww(y),y,dd(y)-3.4);e>0?B.q('vi',G(1,a),D(a),D(b),G(1,b),VC2):B.q('vi',D(a),G(-1,a),G(-1,b),D(b),VC2);B.palo('li',G(e,a,.05),G(e,b,.05),.42,'#b9c3c7')}
  // losas y montantes
  const pi=GB?12:4,K=GB?2:5;for(let y=9;y<262;y+=pi)for(let i=0;i<K;i++){const a=-1+2*i/K,b=-1+2*(i+1)/K;B.q('li',G(a,y,.07),G(b,y,.07),G(b,y+.42,.07),G(a,y+.42,.07),AL)}
  const nm=GB?4:10;for(let i=1;i<nm;i++){const e=-1+2*i/nm;for(let j=0;j<(GB?4:12);j++){const n=GB?4:12,a=9+j*253/n,b=9+(j+1)*253/n,A=G(e,a,.1),C=G(e,b,.1);B.palo('li',A,C,.13,AL)}}
  // la corona: la misma curva, pero de puro fierro
  const nc=GB?6:12;for(let i=0;i<=nc;i++){const e=-1+2*i/nc;for(let j=0;j<4;j++)B.palo('li',G(e,262+j*9.5),G(e,262+(j+1)*9.5),i%nc?.22:.5,'#c6ced1')}for(let y=262;y<=300;y+=GB?9.5:4.75)for(let i=0;i<4;i++)B.palo('li',G(-1+i*.5,y),G(-.5+i*.5,y),y>299?.4:.2,'#c6ced1');
  // esquina hundida entre pétalos
  const c=marco(x,z,q.r+(s+.5)*Math.PI/2),D=(e,y)=>PT(c,e*(dd(y)*.707-ww(y)*.60+2.2),y,dd(y)*.86);for(let i=0;i<nY;i++){const a=1+i*265/nY,b=1+(i+1)*265/nY;B.q('vi',D(-1,a),D(1,a),D(1,b),D(-1,b),VC2)}for(let y=9;y<264;y+=pi){const o=.06;const A=PT(c,-(dd(y)*.707-ww(y)*.60+2.2),y,dd(y)*.86+o),E=PT(c,dd(y)*.707-ww(y)*.60+2.2,y,dd(y)*.86+o);B.q('li',A,E,[E[0],y+.4,E[2]],[A[0],y+.4,A[2]],'#7f8d94')}}
 // techo, sala de máquinas y antenas dentro de la corona
 B.caja('li',x,261,z,27,1.2,27,q.r,'#8d989d');B.caja('li',x,262,z,15,15,15,q.r,'#7b878d');B.caja('li',x,277,z,10,9,10,q.r,'#8d989d');B.cil('li',x,286,z,.35,.15,13,'#d6dcde',7);for(const[a,b]of[[5,5],[-5,5],[5,-5],[-5,-5]]){const[c,d]=q.F(a*3,b*3);B.bola('lu',c,300.4,d,.35,.35,.35,'#ff4a3a',6)}
 // hall de doble altura y marquesina
 for(let s=0;s<4;s++){const m=lado(q,0,0,s*Math.PI/2);caj(B,'li',m,0,8.4,23.6,26,.5,4.6,'#c3cacd');for(const u of[-11,-5.5,0,5.5,11]){const[a,b]=m.F(u,25.2);B.cil('li',a,-1,b,.32,.32,9.6,'#b4bcc0',12)}caj(B,'li',m,0,.1,22.9,23,.3,.2,'#8d989d');caj(B,'li',m,0,4.4,22.9,23,.25,.2,'#8d989d');const[a,b]=m.F(-11,21);const[c,d]=m.F(11,21);barr([a,b],[c,d],0,0,12,.6)}
 piso_(B,q,-34,34,-34,34,'pv','#8f8c86',4,.14,8)};
/* ---- el mall y las torres que lo acompañan ---- */
const PM=[[178.1,151.4],[201,148.6],[206,147.1],[200.6,136.5],[194.1,116.3],[168.3,36.5],[158.5,4.9],[151.5,-.3],[145.5,-4.8],[88.8,1.8],[84.5,-35.3],[36,-29.3],[29.5,-21.4],[32,20],[21.6,29.4],[-18.4,32],[-24.1,37.4],[-20.8,95.6],[-15.4,97.4],[-11.1,147.6],[-28.2,148.9],[-28.1,155.5],[-24.8,160.4],[-21.7,165.2],[17.7,162],[17.9,166.3],[118.6,157],[166.5,152.6]],
T1=[[-15.4,97.4],[-16.5,83.6],[25.6,80],[31,144],[-11.1,147.6]],T3=[[84.5,-35.3],[88.8,1.8],[145.5,-4.8],[143.6,-19.1],[140.7,-41.4],[112.6,-38.3]],T4=[[168.3,36.5],[156.3,38],[151.3,38.7],[154.7,67.2],[156.2,81],[160.5,119.2],[183.5,117.2]],T4b=[[168.3,36.5],[183.5,117.2],[194.1,116.3]];
// recorre un contorno: f(marco del paño mirando afuera, largo)
const pano=(q,P,f)=>{const W=P.map(p=>q.F(...p)),s=orient(W);for(let i=0;i<W.length;i++){const a=W[i],b=W[(i+1)%W.length],A=s>0?a:b,C=s>0?b:a,l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1.2)continue;let r=Math.atan2(-(C[1]-A[1]),C[0]-A[0]),m=marco((a[0]+b[0])/2,(a[1]+b[1])/2,r);f(m,l,i)}};
const edifV=(B,q,P,y0,H,k=VC,o={})=>{pano(q,P,(m,l)=>{caj(B,'vi',m,0,y0-7,-.25,l,H-y0+7,.5,k);for(let y=y0+4;y<H;y+=GB?8:4)caj(B,'li',m,0,y,.04,l,.5,.12,AL);if(!GB)for(let u=-l/2+3;u<l/2;u+=3)caj(B,'li',m,u,y0,.05,.12,H-y0,.1,'#8d999e');caj(B,'li',m,0,H-.4,0,l+.2,1.6,.5,'#aeb7bb');for(const e of[-1,1])caj(B,'li',m,e*(l/2-.3),y0,.06,.6,H-y0,.2,'#aeb7bb')});B.tapa('li',P.map(p=>q.F(...p)),H,'#85878a')};
const mall=(B,q)=>{const H=34,AV=[['MODA','#1f1f24','#f2efe6'],['CINE','#8f1f2a','#ffe9b0'],['ESTRENO HOY','#24406a','#f4f1e6'],['SUPER COMPLETOS','#a8481e','#fff2cc'],['LIQUIDACIÓN','#6a1f5a','#f6e6f2']];let na=0;
 pano(q,PM,(m,l,i)=>{const C='#858b8e';caj(B,'li',m,0,-7,-.4,l,H+7,.8,C);if(l<5)return;
  caj(B,'vi',m,0,.2,.05,l-1,5.2,.2,VID);for(let u=-l/2+4;u<l/2-1;u+=GB?8:4)caj(B,'li',m,u,0,.12,.25,5.5,.3,'#7d868a');caj(B,'li',m,0,5.6,1.1,l,.5,3,'#a3a9ab');
  for(let y=7.6;y<26.5;y+=GB?3.8:1.9)caj(B,'li',m,0,y,.02,l,.1,.1,'#7f878b');caj(B,'li',m,0,27,.16,l,.6,.5,'#a3a9ab');
  // rejilla de estacionamientos arriba
  caj(B,'li',m,0,27.8,.03,l,5.2,.1,'#3c4347');for(let u=-l/2+.7;u<l/2;u+=GB?3.6:1.2)caj(B,'li',m,u,27.8,.22,.16,5.2,.4,'#b2b9bc');caj(B,'li',m,0,33,.14,l+.2,1.4,.7,'#a3a9ab');
  // paños de vidrio y gigantografías
  const n=Math.floor(l/19);for(let j=0;j<n;j++){const u=-l/2+(j+.5)*l/n;if((j+i)%2===0){caj(B,'vi',m,u,7.2,.1,8.4,19,.3,VC);for(let k=1;k<4;k++)caj(B,'li',m,u-4.2+k*2.1,7.2,.28,.12,19,.08,'#8d999e');for(let y=11;y<26;y+=3.8)caj(B,'li',m,u,y,.28,8.4,.2,.08,'#8d999e')}else{const[t,fo,co]=AV[na++%5];caj(B,'li',m,u,10.5,.16,11.4,13,.3,'#2b2f33');const[a,b]=m.F(u,.34);pla(B,letra_(t,{fo,co,w:512,h:560}),a,17,b,m.r,11,12.4)}}});
 B.tapa('li',PM.map(p=>q.F(...p)),H,'#7f8180');
 // segundo cuerpo retirado, cines, lucarnas y jardín en el techo
 caj(B,'li',q,92,H,113,92,8,44,'#9aa1a4');caj(B,'li',q,92,H+8,113,92.6,.6,44.6,'#bcc3c6');caj(B,'vi',q,92,H+2.4,135.1,84,3,.2,VID);caj(B,'vi',q,92,H+2.4,90.9,84,3,.2,VID);caj(B,'li',q,0,H,64,30,1,40,'#4c6236');caj(B,'li',q,104,H,54,46,1,26,'#4c6236');
 for(const[u,f,L]of[[60,50,40],[100,20,60]])for(let i=0;i<L/4;i++){const a=q.F(u-L/2+i*4,f-5),b=q.F(u-L/2+i*4,f),c=q.F(u-L/2+i*4,f+5),d=q.F(u-L/2+i*4+4,f-5),e=q.F(u-L/2+i*4+4,f),g=q.F(u-L/2+i*4+4,f+5);B.q('vi',[c[0],H+1,c[1]],[g[0],H+1,g[1]],[e[0],H+4,e[1]],[b[0],H+4,b[1]],VC);B.q('vi',[d[0],H+1,d[1]],[a[0],H+1,a[1]],[b[0],H+4,b[1]],[e[0],H+4,e[1]],VC)}
 if(!GB)for(let i=0;i<14;i++){const R=azar(i+70);caj(B,'li',q,50+R()*90,H+8.4,96+R()*34,3+R()*3,2.2,3,'#b4bbbe')}
 edifV(B,q,T1,0,46,'#4a6674');edifV(B,q,T3,0,50,'#4a6674');edifV(B,q,T4b,0,75,VC);edifV(B,q,T4,0,109,VC);caj(B,'li',q,168,109,78,16,5,40,'#8d989d');for(const[u,f]of[[5,112],[114,-18]]){caj(B,'li',q,u,f<0?50:46,f,18,3.4,18,'#8d989d')}
 // entrada por Andrés Bello, con marquesina grande y letrero
 {const m=lado(q,-22.6,66,-Math.PI/2);caj(B,'vi',m,0,.1,.6,26,22,1,VC);for(let u=-12;u<=12;u+=3)caj(B,'li',m,u,0,1.2,.2,22,.2,'#aeb7bb');for(let y=5.5;y<22;y+=5.5)caj(B,'li',m,0,y,1.2,26,.3,.2,'#aeb7bb');caj(B,'li',m,0,22,1.4,28,1.6,3,'#a3a9ab');caj(B,'li',m,0,6.4,5,30,.6,9,'#a3a9ab');for(const u of[-13,-4.5,4.5,13]){const[a,b]=m.F(u,8.6);B.cil('li',a,-1,b,.28,.28,7.6,'#b4bcc0',10)}const[a,b]=m.F(0,3.05);pla(B,letra_('COSTANERA SENTER',{fo:'#a3a9ab',co:'#8f1f2a',w:1024,h:96}),a,22.85,b,m.r,20,1.5)}
 piso_(B,q,-46,-25,36,160,'pv','#8f8c86',4,.14,10)};
const nu=(f,lej)=>{const Q=marco(...CO);return[lugar(CO[0],CO[1],CO[2],40,B=>f[0](B,Q),B=>lej(B,Q,1)),(()=>{const[x,z]=Q.F(85,70);return lugar(x,z,CO[2],60,B=>f[1](B,Q),B=>lej(B,Q,2))})()]};
const L=nu([torre,mall],(B,Q,t)=>{const b=(u,f,w,d,h,k,y=-2,m='li')=>{const[x,z]=Q.F(u,f);B.caja(m,x,y,z,w,h-y,d,Q.r,k)};if(t===1){const[x,z]=Q.F(0,0);for(let s=0;s<4;s++){const m=marco(x,z,Q.r+s*Math.PI/2),G=(e,y,f)=>{const[a,c]=m.F(e*ww(y),f);return[a,y,c]},c=marco(x,z,Q.r+(s+.5)*Math.PI/2);for(let i=0;i<8;i++){const a=i*33,d=(i+1)*33;B.q('vi',G(-1,a,dd(a)),G(1,a,dd(a)),G(1,d,dd(d)),G(-1,d,dd(d)),VC);const D=(e,y)=>{const[p,r]=c.F(e*(dd(y)*.707-ww(y)*.6+2.2),dd(y)*.86);return[p,y,r]};B.q('vi',D(-1,a),D(1,a),D(1,d),D(-1,d),VC2)}for(let i=0;i<4;i++)B.palo('li',G(-1+i*2/3,262,dd(262)),G(-1+i*2/3,300,dd(300)),.9,'#c6ced1');for(const y of[272,286,300])B.palo('li',G(-1,y,dd(y)),G(1,y,dd(y)),.7,'#c6ced1')}b(0,0,14,14,285,'#7b878d',262)}
 else{b(4,65,50,68,34,'#a2a8ab');b(88,98,172,104,34,'#a2a8ab');b(92,30,120,56,34,'#a2a8ab');b(5,112,42,64,46,'#4a6674');b(114,-18,56,38,50,'#4a6674');b(168,78,24,80,109,VC);b(92,113,92,44,42,'#9aa1a4',34)}});
L[0].lr=16000;L[1].lr=7000;for(const o of EMB.L)if(Math.hypot(o.x-1170-0,0)<0||Math.hypot(o.x+1170,o.z-468.5)<5||Math.hypot(o.x-1040,o.z+380)<5)o.lr=11000;
{const Q=marco(...CO);for(const[u,f,r]of[[80,71,18],[88,90,6],[5,112,10],[114,-18,10],[168,78,10]]){const[x,z]=Q.F(u,f);QUITA.push([x,z,r])}}
OBRAS.grantorre=()=>{};for(const k of['torrev','mallt']){const o=OBRAS[k];OBRAS[k]=function(a,h){if(h&&[[3513,-2562],[3347,-2518],[3502,-2450],[3436,-2516]].some(p=>Math.hypot(p[0]-h.x,p[1]-h.z)<22))return;return o.apply(this,arguments)}}
}
