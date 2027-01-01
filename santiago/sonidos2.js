// Ciudad que suena: ambiente por lugar y hora, voces cuando hay golpes, casquillos y pasos según el piso.
// Sonidos de Meta Open Sound (Oculus Audio Pack), CC0.
{const EX=['thunder-crack','casq0','casq1','casq2','respira','perro0','perro1','puerta-abre','puerta-cierra','metro0','vidrio0','botella','fierrazo','cortina','gana','pierde','gallina','risa0','risa1',...[0,1,2,3,4].flatMap(i=>['pasto'+i,'fierro'+i]),...[0,1,2].flatMap(i=>['combo'+i,'patada'+i,'hg'+i,'fg'+i]),...[0,1,2,3,4,5].flatMap(i=>['hm'+i,'fm'+i,'hd'+i,'fd'+i])];SND.mas(EX);
const son=(n,v,o)=>SND.toca(n,v,o),al=n=>Math.floor(Math.random()*n);
/* ---- ambiente ---- */
const LP=['dia','centro','noche','lluvia','gente','cerro','rio','obra'],L={};let mT=0;const cx=()=>{const S=typeof sonido==='function'?sonido():null;return S&&S.c?S.c:null};
const pon=(k,v)=>{const c=cx();if(!c)return;let l=L[k];if(!l){if(v<.004)return;l=L[k]={v:0};fetch('sonidos/amb-'+k+(MOV?'-c':'')+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((s,e)=>c.decodeAudioData(b,s,e))).then(b=>{const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.loop=true;s.loopStart=.08;s.loopEnd=b.duration-.08;g.gain.value=0;s.connect(g).connect(c.destination);s.start(0,Math.random()*b.duration*.9);l.g=g;l.s=s}).catch(()=>{})}if(l.g&&MOV){if(v>.004)l.n=0;else if((l.n=(l.n||0)+1)>40){try{l.s.stop();l.s.disconnect();l.g.disconnect()}catch{}delete L[k];return}}if(l.g){const q=Math.max(0,v);if(Math.abs(q-l.v)>.002){l.v=q;l.g.gain.setTargetAtTime(q,c.currentTime,.9)}}};
const pasto=(x,z)=>{const i=Math.floor(x/LADO),j=Math.floor(z/LADO),S=CUA[i+'_'+j]||CUA[i+','+j];return S&&S.pas?S.pas[Math.floor(z-j*LADO)*LADO+Math.floor(x-i*LADO)]:0};
const mezcla=()=>{const V={},n=nocheA,ad=sub||yo.m||NOC.IN()?1:0,au=yo.au&&!/moto|cuatri/.test(yo.au.m)?.45:1,al_=vuela||yo.au&&yo.au.y>25?.35:1,X=yo.x,Z=yo.z;let ve=0,ag=0;for(let i=0;i<8;i++){const a=i*TAU/8,c=Math.cos(a),s=Math.sin(a);if(pasto(X+c*14,Z+s*14))ve++;if(calz(X+c*26,Z+s*26)===3||calz(X+c*12,Z+s*12)===3)ag++}
 let g=0;for(const G of GEN)if(!G.ci&&!G.pe&&Math.abs(G.x-X)<16&&Math.abs(G.z-Z)<16)g++;const ce=lim(1.15-Math.hypot(X+500,Z)/2600,0,1),f=(1-ad)*au*al_,v=ve/8;
 V.dia=.30*f*(1-n*.45)*(1-v*.55);V.centro=.24*f*ce*(1-n*.35)*(1-v*.6);V.noche=.20*f*n*(1-LLU)*(.35+.65*v);V.cerro=.30*f*(1-n)*(1-LLU)*v;V.lluvia=(ad?.05:.42*(au<1?.55:1))*LLU;V.gente=ad&&!yo.m?.22:.26*f*lim((g-5)/12,0,1);V.rio=.34*f*ag/8;V.obra=.10*f*(1-n)*ce*lim(Math.sin(X*.004+Z*.0031)*3-1.9,0,1);
 for(const k of LP)pon(k,V[k]||0)};SND.L=L;
/* ---- voces y golpes ---- */
const fem=G=>{if(G.vz_===undefined)G.vz_=G.tp&&/muj|fem|chica|bail|senora|señora|ella/i.test(String(G.tp.k||G.tp.n||''))||G.fi===1||G.g===1?1:0;return G.vz_};let vT=0,gT=0,yv=null,rT=0,pT=0,pf=0;
const voces=t=>{for(const G of GEN){if(G.pe){if(t>pT&&G.v>2.4&&Math.abs(G.x-yo.x)<18&&Math.abs(G.z-yo.z)<18){pT=t+2500+Math.random()*7e3;son('perro'+al(2),.4,SND.lej(G.x,G.z))}continue}const hp=G.hp??3,ci=G.ci>0;if(G.vh_===undefined){G.vh_=hp;G.vc_=ci;continue}const ca=hp<G.vh_-.01,mu=ci&&!G.vc_;if(ca||mu){const d=Math.abs(G.x-yo.x)+Math.abs(G.z-yo.z);if(d<70&&(mu||t>vT)){vT=t+130;son((fem(G)?'f':'h')+(mu?'m':'d')+al(6),mu?.55:.42,{...SND.lej(G.x,G.z),al:90,r:.92+((G.f*7)%1||0)*.16})}}G.vh_=hp;G.vc_=ci}
 const v=ES.v,m=vmaxV();if(yv!==null&&v<yv-2&&t>gT&&v>0){gT=t+420;son((ES.per&&ES.per.fi===1?'fd':'hd')+al(6),.34)}if(yv>0&&v<=0)son((ES.per&&ES.per.fi===1?'fm':'hm')+al(6),.5);yv=v;if(v>0&&v<m*.25&&t>rT&&!yo.au){rT=t+5200;son('respira',.3)}};
{const s=susto;let u=0;susto=function(x,z,r){const n=s(x,z,r),t=performance.now();if(n>1&&t>u){u=t+2600;for(let i=0;i<Math.min(3,n-1);i++)setTimeout(()=>son((Math.random()<.5?'f':'h')+'g'+al(3),.34,SND.lej(x+(Math.random()-.5)*16,z+(Math.random()-.5)*16)),i*330+Math.random()*260)}return n}}
{const p=pega;pega=function(G,de,n){if(de===yo)son(Math.random()<.3?'patada'+al(3):'combo'+al(3),.45);return p(G,de,n)}}
/* ---- casquillos: caen un poco después del tiro ---- */
SND.casq=()=>setTimeout(()=>son('casq'+al(3),.16,{r:.95+Math.random()*.15}),330+Math.random()*160);
/* ---- pasos en pasto y fierro ---- */
SND.piso=()=>yo.m||yo.y>1.2?'fierro':pasto(yo.x,yo.z)?'pasto':null;
/* ---- metro que pasa, truenos y premios ---- */
let mp=0;{const m=mundoPaso;mundoPaso=function(dt,t){m(dt,t);if(!jug)return;try{voces(t);if(t>mT){mT=t+450;mezcla();if(sub&&yo.m&&t>mp){mp=t+38e3+Math.random()*3e4;if(mT>5e3)son('metro0',.3)}}}catch(e){PEG.e++;FALLAS.son=String(e).slice(0,90)}}}}
