// Palacios y museos del centro con su planta real: cada muro se arma según dé a la calle, a un patio o al vecino
if(window.EMB&&EMB.caballo&&typeof PALA!=='undefined'){const{pla,letra_,cen_}=SC,{barr,EX,marco,columna}=SL,{lugar,cara,venA,vanA,arcT,caj,fronton,QUITA}=EMB,VID='#16222b',lado=(q,u,f,a)=>marco(...q.F(u,f),q.r+a);
// k muro, b molduras, z zócalo, t techo; al alto de piso
const ST={
 it:{K:['#a3926c','#a8977a','#9a8768','#b09c7c','#a58a6c'],b:'#c2b594',z:'#8a7f6a',al:5,te:'bal',pa:3.9},
 fr:{K:['#a79c84','#b0a48c','#a8957a','#a39a88'],b:'#c4baa2',z:'#8a8272',al:4.9,te:'man',pa:3.7},
 go:{K:['#cbb9ae'],b:'#b5a486',z:'#7d7466',al:4.8,te:'pun',pa:3.6,la:1},
 mo:{K:['#b89f78'],b:'#9a5a3c',z:'#7f5a44',al:5.2,te:'alm',pa:3.3,ar:1},
 co:{K:['#b0a07a'],b:'#c9bd9c',z:'#8f846c',al:5.6,te:'bal',pa:3.8,por:1},
 pr:{K:['#b3a78e'],b:'#8f7f66',z:'#7f725c',al:5.2,te:'tej',pa:4.4},
 bo:{K:['#8f8a7c'],b:'#aaa493',z:'#726d60',al:4.7,te:'man',pa:3.9,cup:1},
 pn:{K:['#b7b2a4'],b:'#cdc8ba',z:'#918c7e',al:5.6,te:'bal',pa:4.2,por:1},
 bi:{K:['#b0968a'],b:'#8a7f70',z:'#6d665a',al:5.6,te:'bal',pa:4.6,la:1}};
const arma=(d,i)=>{const[no,es,cx,cz,h_,n0,an,PO]=d,s=ST[es],K=s.K[i%s.K.length],n=Math.max(2,Math.min(4,n0)),H=n*s.al+.9;
 return(B,pl)=>{let ar=0;for(let j=0;j<PO.length;j++){const a=PO[j],b=PO[(j+1)%PO.length];ar+=a[0]*b[1]-b[0]*a[1]}const P=ar>0?PO:[...PO].reverse(),N=P.length,lib=(x,z)=>{const c=typeof calz==='function'?calz(x,z):0;return c!==6&&c!==4};
  // filas de ventanas por piso
  const F=[];for(let p=0;p<n;p++){const y=p*s.al+(p?.75:1.15),h=s.al-(p===0?2.1:p===n-1&&n>2?2.5:1.75);F.push(s.ar?{y,w:1.5,h:h+.5,ar:1,cl:1}:{y,w:p===n-1&&n>2?1.15:1.3,h,...(p===1?{ba:1,fr:1}:p===0?{co:1,re:es!=='pr'&&es!=='bi'?1:0}:{co:1})})}
  const C=[];for(let p=1;p<n;p++)C.push([p*s.al-.05,.42,.34]);C.push([H-1.3,.5,.3],[H-.55,.55,.62]);
  const ED=[];for(let j=0;j<N;j++){const a=P[j],b=P[(j+1)%N],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.6)continue;let r=Math.atan2(b[1]-a[1],-(b[0]-a[0]));const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,m=marco(mx,mz,r);ED.push({m,l,a,b,c:lib(...m.F(0,3)),ca:Math.cos(r-an)})}
  // el frente: el muro más largo que mira a la calle
  let fr=null;for(const e of ED)if(e.c&&e.ca>.75&&(!fr||e.l>fr.l))fr=e;if(!fr)for(const e of ED)if(e.ca>.6&&(!fr||e.l>fr.l))fr=e;if(!fr)fr=ED.reduce((a,b)=>b.l>a.l?b:a);fr.c=1;
  for(const e of ED){if(!e.c){caj(B,s.la?'la':'li',e.m,0,-2.5,-.25,e.l+.02,H+2.5,.5,K);continue}
   if(e.l<2.2){caj(B,s.la?'la':'li',e.m,0,-2.5,-.2,e.l+.1,H+2.5,.5,K);caj(B,'li',e.m,0,H-.55,.1,e.l+.5,.55,.8,s.b);continue}
   const es_f=e===fr,pu=es_f&&!s.por;cara(B,e.m,e.l,H,{k:K,kc:s.b,kz:s.z,kb:s.b,kp:s.b,p:s.pa,g:.5,f:F,c:C,pi:e.l>7&&es!=='pr'&&es!=='bi'?[[s.al+.35,H-1.35]]:0,pw:.62,bal:s.te==='bal'&&e.l>5?1:0,su:1,om:pu||es_f?u=>Math.abs(u)<(s.por&&e.l>20?6.2:1.7):0})}
  // portada
  {const m=fr.m,w=2.3,hp=s.al-.9;if(s.por&&fr.l>16){const nc=6,an_=11.6;caj(B,'li',m,0,-2,1.7,an_+1.6,2.5,4.2,s.z);for(let c=0;c<nc;c++){const[x,z]=m.F(-an_/2+c*an_/(nc-1),3);columna(B,x,.5,z,.46,H-2.6,s.b)}caj(B,'li',m,0,H-2.1,1.7,an_+1.6,1.5,3.6,s.b);fronton(B,m,0,H-.6,an_+2,2.9,-.4,3.5,s.b);for(const u of[-3.9,0,3.9]){venA(B,m,u,.6,2,hp+.4,{k:s.b,m:'ma',c:'#8a5a34',sb:1});caj(B,'vi',m,u,s.al+1,.06,1.5,s.al-2.2,.1,VID)}for(let c=0;c<4;c++)caj(B,'li',m,0,-.7,4+c*.42,an_+1.4-c*.2,1.1-c*.27,.5,'#8f8a7e')}
   else{venA(B,m,0,.1,w,hp,{k:s.b,m:'ma',c:'#7a4e30',ma:'#2e1c10',sb:1});for(const r of[.3,.62])arcT(B,m,0,.1,w+r*2,hp+r,.14,s.b,.16);for(const e of[-1,1]){const[x,z]=m.F(e*1.75,.5);B.cil('li',x,0,z,.2,.17,hp-.4,s.b,10);B.caja('li',x,hp-.4,z,.6,.3,.6,m.r,s.b)}caj(B,'li',m,0,s.al-.5,.5,4.4,.3,1.1,s.b);caj(B,'vi',m,0,s.al+.8,.06,1.9,s.al-1.9,.1,VID);caj(B,'li',m,0,2*s.al-.95,.2,2.7,.3,.5,s.b);if(s.te==='bal'&&fr.l>11)fronton(B,m,0,H,6.4,1.9,-.5,.5,s.b)}
   const t=letra_(no,{fo:'#3a3630',co:'#e6d9b4',w:512,h:72}),[x,z]=m.F(3.1,.3);pla(B,t,x,1.75,z,m.r,1.9,.27)}
  // techos
  const c=[cx,cz],R=Math.sqrt(Math.abs(ar/2)/Math.PI),en=(k,y)=>P.map(p=>[c[0]+(p[0]-c[0])*k,y,c[1]+(p[1]-c[1])*k]),fal=(k0,y0,k1,y1,t,k)=>{const A=en(k0,y0),D=en(k1,y1);for(let j=0;j<N;j++){const g=(j+1)%N;B.q(t,A[g],A[j],D[j],D[g],k,3)}},k1=Math.max(.5,1-1.5/R);
  if(s.te==='man'){const S='#454b52',y1=H+3.6;fal(1,H,k1,y1,'li',S);B.tapa('li',P.map(p=>[c[0]+(p[0]-c[0])*k1,c[1]+(p[1]-c[1])*k1]),y1,'#5d5f60');if(!GB)for(const e of ED)if(e.c&&e.l>5){const q=Math.max(1,Math.round(e.l/s.pa/1.5));for(let j=0;j<q;j++){const u=-e.l/2+(j+.5)*e.l/q;caj(B,'li',e.m,u,H+.3,-.75,1.5,2.1,1.3,s.b);caj(B,'vi',e.m,u,H+.6,-.06,.95,1.35,.08,VID);fronton(B,e.m,u,H+2.4,1.9,.65,-1.3,.02,s.b)}}
   for(const e of ED)if(e.c){const[x,z]=[c[0]+(e.a[0]-c[0])*k1,c[1]+(e.a[1]-c[1])*k1];B.cil('li',x,y1,z,.08,.03,1.2,'#3a3f44',5)}}
  else if(s.te==='tej'||s.te==='pun'){const q=s.te==='pun'?6.5:3.2;fal(1.02,H-.05,.18,H+q,'te',s.te==='pun'?'#8a7f7a':'#c4aa9c');B.tapa('te',P.map(p=>[c[0]+(p[0]-c[0])*.18,c[1]+(p[1]-c[1])*.18]),H+q,'#b09a8c')}
  else{B.tapa('li',P,H,'#8a857a');if(s.te==='alm')for(const e of ED)if(e.c)for(let u=-e.l/2+.5;u<e.l/2-.3;u+=1.2){caj(B,'li',e.m,u,H,-.2,.7,.85,.4,K);caj(B,'li',e.m,u,H+.85,-.2,.36,.4,.4,s.b)}}
  // torre con cúpula: la Bolsa en su punta, los neogóticos en una esquina
  if(s.cup||s.te==='pun'){const q=fr.a,g=fr.b,A=ED.find(e=>e.b===fr.a)||ED[0],e=fr.l>8||1?fr.a:g,x=c[0]+(e[0]-c[0])*.9,z=c[1]+(e[1]-c[1])*.9,r=s.cup?4.4:2.7,y=s.cup?H+5.2:H+3.4;B.cil(s.la?'la':'li',x,-2,z,r,r,y+2,K,GB?10:20);for(const[v,w]of[[H-.6,.45],[y-.4,.5]])B.cil('li',x,v,z,r+w,r+w,.5,s.b,20);for(let j=0;j<8;j++){const a=j*Math.PI/4,M=marco(x+Math.sin(a)*(r-.03),z+Math.cos(a)*(r-.03),a);venA(B,M,0,H+.4,s.cup?1.5:.9,y-H-1.2,{k:s.b});for(let p=0;p<n;p++)caj(B,'vi',M,0,p*s.al+1.2,.03,s.cup?1.3:.8,s.al-2.2,.1,VID)}const pr=s.cup?[[0,r+.1],[1.5,r*.98],[3,r*.86],[4.4,r*.62],[5.3,r*.34]]:[[0,r+.35],[3,r*.55],[6.4,.1]],L=pr.length-1,nn=GB?10:20;B.sup('li',nn,L,(u,v)=>{const p=pr[Math.round(v*L)],a=u*Math.PI*2;return[x+Math.sin(a)*p[1],y+p[0],z+Math.cos(a)*p[1]]},'#454b52');if(s.cup){B.cil('li',x,y+5.2,z,1.3,1.2,1.9,s.b,10);B.cil('li',x,y+7.1,z,1.5,.1,1.8,'#454b52',10);const M=marco(x+Math.sin(fr.m.r+.7)*(r+.1),z+Math.cos(fr.m.r+.7)*(r+.1),fr.m.r+.7),S=new T.Shape;S.absarc(0,0,1.1,0,6.2832,false);EX(B,'li',S,.12,M.M(.1,y-2.6),'#e8e4d6')}}
 }};
PALA.forEach((d,i)=>{const f=arma(d,i),s=ST[d[1]],H=Math.max(2,Math.min(4,d[5]))*s.al+.9,K=s.K[i%s.K.length];lugar(d[2],d[3],d[6],Math.min(60,Math.sqrt(d[7].length)*9+20),f,B=>{let a=0;for(let j=0;j<d[7].length;j++){const p=d[7][j],q=d[7][(j+1)%d[7].length];a+=p[0]*q[1]-q[0]*p[1]}const P=d[7];B.muros('li',P,-2,H,K);B.tapa('li',P,H,s.te==='tej'?'#9a5a40':s.te==='man'?'#454b52':'#8a857a')});QUITA.push([d[2],d[3],4]);SINC.Z.push([d[2],d[3],30])});
const old=new Set(PALA.map(d=>d[0]));for(const k of['palacete','museo','alhambra','bolsa','marquesina'])if(OBRAS[k]){const o=OBRAS[k];OBRAS[k]=function(a,h){if(h&&old.has(h.n))return;return o.apply(this,arguments)}}
}
