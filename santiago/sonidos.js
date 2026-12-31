// Sonidos grabados (todos CC0): armas de The Free Firearm Sound Library, pasos de Fantozzi y efectos de plinkfx.
window.SND={};{const B={},V=['pis0','pis1','esc0','esc1','sub0','sub1','rif0','rif1','fra0','fra1','paso0','paso1','paso2','paso3','paso4','paso5','explosion-big','explosion-distant','car-crash','glass-break','metal-clang','punch','hit-heavy','body-fall','reload','ricochet','dry-fire','ka-ching','alarm','tire-screech','engine-start','car-door','land-heavy','whoosh','debris','nitro'];let pide=0;
const ctx=()=>{const S=typeof sonido==='function'?sonido():null;return S&&S.c?S.c:null};
const carga_=c=>{if(pide)return;pide=1;for(const n of V)if(!B[n])fetch('sonidos/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((s,e)=>c.decodeAudioData(b,s,e))).then(b=>B[n]=b).catch(()=>{})};
SND.mas=l=>{V.push(...l);if(pide){pide=0}};
// v volumen, r tono, d metros de distancia, x,z de dónde viene
SND.toca=(n,v=.5,o={})=>{const c=ctx();if(!c)return 0;carga_(c);const b=B[n];if(!b)return 0;try{const d=o.d||0,k=Math.pow(Math.max(0,1-d/(o.al||190)),1.7);if(v*k<.003)return 1;const t=c.currentTime+d/340*.8,s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=(o.r||1)*(.96+Math.random()*.08);g.gain.value=v*k;let u=s;if(d>18){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=Math.max(500,15000*Math.exp(-d/55));u.connect(f);u=f}if(o.x!==undefined&&c.createStereoPanner){const p=c.createStereoPanner(),a=Math.atan2(o.x-yo.x,o.z-yo.z)-(vis.yaw+Math.PI);p.pan.value=lim(-Math.sin(a)*Math.min(1,d/6)*.85,-1,1);u.connect(p);u=p}u.connect(g).connect(c.destination);s.start(t);return 1}catch{return 0}};
SND.lej=(x,z)=>({d:Math.hypot(x-yo.x,z-yo.z),x,z});
SND.tiro=(k,d=0)=>k==='mini'?SND.toca('sub'+(Math.random()<.5?0:1),.5,{d,al:280,r:.8}):k==='coh'?SND.toca('fra0',.5,{d,al:260,r:.6}):k==='rev'?SND.toca('pis'+(Math.random()<.5?0:1),.75,{d,al:280,r:.74})&&(SND.toca('fra0',.22,{d,al:200,r:1.3}),1):k==='ak'?SND.toca('rif'+(Math.random()<.5?0:1),.62,{d,al:280,r:.86}):B[k+'0']?SND.toca(k+(Math.random()<.5?0:1),{pis:.5,esc:.62,sub:.42,rif:.55,fra:.75}[k]||.5,{d,al:260}):(ctx()&&carga_(ctx()),0);
/* ---- pasos: con el pie, según la animación ---- */
let fp=0,pn=0;{const m=mundoPaso;mundoPaso=function(dt,t){m(dt,t);if(!pide&&jug){const c=ctx();c&&carga_(c)}const Y=window.MOVI&&MOVI.Y;if(!Y||yo.au||yo.mic||vuela||!yo.suelo||yo.rod>0||Y.wl<.4){return}const p=Math.floor(Y.fa*2+.5);if(p!==fp){fp=p;const q=SND.piso&&SND.piso();q?SND.toca(q+Math.floor(Math.random()*5),yo.aga?.06:yo.v>5?.30:.18):SND.toca('paso'+(pn=(pn+1+Math.floor(Math.random()*4))%6),yo.aga?.05:yo.v>5?.32:.17,{r:yo.v>5?1.05:.95})}}}
/* ---- combos, choques, explosiones, plata ---- */
{const p=pum;pum=function(f){if(f>=14)return p(f);if(f>=3&&yo.au)SND.toca('car-crash',Math.min(.6,.12+f*.03));p(f)}}
{const g=pega;pega=function(G,de,n){if(de===yo)SND.toca('punch',.5);else if(G)SND.toca('punch',.35,SND.lej(G.x,G.z));return g(G,de,n)}}
{const b=TIRO.boom;SND.boom=(x,z)=>{const o=SND.lej(x,z);SND.toca(o.d<70?'explosion-big':'explosion-distant',.95,{...o,al:420});SND.toca('debris',.35,{...o,al:90})}}
{const m=muestra;muestra=function(n,t){m(n,t);if(n>4999)SND.toca('ka-ching',.28)}}
{const s=subeAuto;subeAuto=function(q){s(q);if(yo.au){SND.toca('car-door',.4);SND.toca('engine-start',.4)}};const b=bajaAuto;bajaAuto=function(c){const a=yo.au,r=b(c);if(a&&!c)SND.toca('car-door',.4);return r}}
{const f=falta;let ul=-1e9;falta=function(n,m){f(n,m);if(m==='SONÓ LA ALARMA DEL LOCAL'&&reloj-ul>3e3){ul=reloj;for(let i=0;i<4;i++)setTimeout(()=>SND.toca('alarm',.3),i*1100)}}}
}
