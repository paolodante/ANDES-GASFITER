// La gente muere de verdad, el herido queda botado y se va cojeando, nadie sale doble ni se queda pegado a ti.
window.MUERTOS={n:0};{
const JUG_=G=>G.pid||G.np==='rem'||G.np==='jugador'||G.np==='noche',FIJA=G=>JUG_(G)||G.rm||G.rci||G.atr||G.due&&G.gid,TOPE=GB||MOV?7:14;
/* ---- arrancar hacia donde haya espacio, no quedarse dando vueltas al lado ---- */
corre=function(G,x,z,lejos=16){const b=Math.atan2(G.x-x,G.z-z)+az()*.4;let ca=[];for(const o of[0,.6,-.6,1.2,-1.2,1.8,-1.8,2.5,-2.5]){const a=b+o,L=[];for(let i=1;i<=6;i++){const X=G.x+Math.sin(a)*lejos*i/6,Z=G.z+Math.cos(a)*lejos*i/6;if(calz(X,Z)>1)break;L.push([X,H(X,Z)+.1,Z])}if(L.length>ca.length){ca=L;if(L.length>5)break}}
 if(!ca.length)ca.push([G.x,H(G.x,G.z)+.1,G.z+.5]);if(!G.k){Object.assign(G,{f:0,r:0});viste(G);if(!GEN.includes(G))GEN.push(G)}Object.assign(G,{mt:1,q:0,an:1,ve:G.her?1.7:4.6,fin:1,cor:1,Y:H(G.x,G.z)+.1,ca});return G};
/* ---- muertos y heridos ---- */
{const c=caidos;caidos=function(dt){const L=[];for(const G of GEN){if(!G.ci){if(G.hp<2.1&&G.hp>0&&G.np===0&&!G.her&&!FIJA(G)){G.her=1;G.ve=Math.min(G.ve||2,2.1)}continue}if(G.pe||FIJA(G)||G.sen)continue;
  if(G.hp<=0){if(!G.mue){G.mue=reloj;G.her=0}if(G.ci>2.4)G.ci=2.4}
  else if(G.hp<2.4&&G.np!=='flaite'&&G.np!=='his'&&!(G.np==='mia'&&!G.libre)){if(!G.le){G.le=reloj+5e3+Math.random()*7e3;G.her=1}if(reloj<G.le&&G.ci>2.4)G.ci=2.4}}
 c(dt);for(const G of GEN)if(!G.ci&&G.le&&reloj>G.le){G.le=0}}}
/* ---- limpiar: los lejanos y los más viejos que nadie está mirando ---- */
const F_=new T.Vector3,ve=G=>{cam.getWorldDirection(F_);const x=G.x-cam.position.x,z=G.z-cam.position.z,d=Math.hypot(x,z)||1;return(x*F_.x+z*F_.z)/d>.35&&d<85};let lT=0;
MUERTOS.ve=ve;const limpia_=()=>{const L=[];for(let i=GEN.length-1;i>=0;i--){const G=GEN[i];if(!G.mue||FIJA(G))continue;const d=alYo(G);if(d>150||reloj-G.mue>9e4&&!ve(G)&&d>16){GEN.splice(i,1);continue}L.push(G)}MUERTOS.n=L.length;if(L.length>TOPE){L.sort((a,b)=>a.mue-b.mue);let n=L.length-TOPE;for(const G of L){if(n<=0)break;if(!ve(G)||L.length>TOPE*2){const i=GEN.indexOf(G);if(i>=0)GEN.splice(i,1);n--}}}};
/* ---- no pegarse a uno ---- */
const PASA=/^(perro|his|mia|rem|jugador|noche|pelea|flaite|manos|aciv|param|bloq|mirón)$/;
const despega=dt=>{if(!PUEDE()||yo.au||yo.mic||yo.m||vuela||HIS.d||sub)return;const v=yo.v||0;for(const G of GEN){const X=G.x-yo.x,Z=G.z-yo.z;if(Math.abs(X)>3||Math.abs(Z)>3||G.ci||G.tr_a||JUG_(G)||Math.abs(yo.y-(G.mt?G.Y-H(G.x,G.z):.1))>1.4)continue;const d=Math.hypot(X,Z);
  if(!G.sen&&!G.q&&d<.6&&!G.cop){const a=d>.04?Math.atan2(X,Z):yo.rot+1.57,x=yo.x+Math.sin(a)*.62,z=yo.z+Math.cos(a)*.62;if(calz(x,z)<2){G.x=x;G.z=z}}
  if(G.rm||G.cop||G.sen||PASA.test(G.np||'')||ACT&&G.ub_)continue;
  if(v>1&&d<2.6)G.pg=(G.pg||0)+dt;else if(G.pg>0)G.pg-=dt*.4;if(G.pg>3.5){G.pg=-60;G.ya=1;if(G.np)CEfin(G);else corre(G,yo.x,yo.z,14)}}};
{const m=mundoPaso;mundoPaso=function(dt,t){m(dt,t);if(!jug||mapaAb)return;try{despega(dt)}catch(e){FALLAS.pega=String(e).slice(0,90)}if(t>lT){lT=t+900;limpia_()}}}
/* ---- que no salgan dos iguales al lado ---- */
if(HUM.real){const r=HUM.real,HO=['m01','m02','m03','m04','m06','m08','m12','m15','m18','bm1','bm2','bm6','bm7','jar'],MU=['f01','f02','f03','f04','f05','f06','f08','f12','f14','bf1','bf2'],cer=(G,k)=>{for(const o of GEN)if(o!==G&&o.rb===k&&Math.abs(o.x-G.x)<15&&Math.abs(o.z-G.z)<15)return 1;return 0};
 HUM.real=(G,tp)=>{const n=G.rbk!==tp+G.np,a=r(G,tp);if(!n||!a||G.np||G.mk||G.cop||G.pid||!G.rb||!cer(G,G.rb))return a;const L=/^(f|bf)/.test(G.rb)?MU:/^(m|bm|jar)/.test(G.rb)?HO:null;if(!L)return a;const i0=Math.floor(Math.random()*L.length);for(let i=0;i<L.length;i++){const k=L[(i0+i)%L.length],v=G.rb;if(k===ES.cup||cer(G,k))continue;G.rb=k;const b=r(G,tp);if(b&&(!GB||b!==a))return b;G.rb=v}return a}}
}
