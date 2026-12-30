// Trucos por secuencia. Plata infinita: arma, salta, arriba, abajo, salta, fuego. La misma secuencia lo apaga y te devuelve lo que tenías.
// En el PC, arma es Z, 1 a 5 o la rueda; arriba y abajo son W y S o las flechas; fuego es el clic.
const TRUCO={};{
const PLATA='arma,salta,arriba,abajo,salta,fuego',TOPE=999999999,S=[];let ul=-1e9;
const toca=k=>{if(!jug||mapaAb)return;const t=performance.now();if(t-ul>5000)S.length=0;ul=t;if(S[S.length-1]===k)return;S.push(k);if(S.length>6)S.shift();if(S.join()===PLATA){S.length=0;plataInf()}};
function plataInf(){if(HIS.on)return msj('En la historia no<small>AHÍ LA PLATA SE GANA</small>',2200);if(ES.inf){ES.p=ES.inf.p;delete ES.inf;msj('<small>TRUCO APAGADO</small>Vuelves a tus '+luca(ES.p),2600);campana(440,330)}else{ES.inf={p:ES.p};ES.p=TOPE;msj('<small>TRUCO</small>PLATA INFINITA<small>LO MISMO DE NUEVO LO APAGA</small>',3600);campana(523,659,784,1046,1318)}pintaES();guarda()}
addEventListener('keydown',e=>{if(e.repeat||e.target.tagName==='INPUT')return;const c=e.code;if(c==='KeyZ'||/^Digit[1-5]$/.test(c))toca('arma');else if(c==='Space')toca('salta');else if(c==='KeyW'||c==='ArrowUp')toca('arriba');else if(c==='KeyS'||c==='ArrowDown')toca('abajo')},true);
addEventListener('wheel',()=>toca('arma'),{capture:true,passive:true});
addEventListener('mousedown',e=>{if(!MOV&&e.button===0&&e.target===$('v'))toca('fuego')},true);
addEventListener('pointerdown',e=>{const i=e.target&&e.target.id;if(i==='tar')toca('arma');if(i==='tsh'||i==='vf1')toca('fuego')},true);
let di=0;const mp=mundoPaso;mundoPaso=function(dt,t){mp(dt,t);const d=TAC.on&&Math.abs(TAC.y)>.5?Math.sign(TAC.y):0;if(d!==di){di=d;if(d)toca(d<0?'arriba':'abajo')}if(ES.inf&&!HIS.on&&ES.p<TOPE){ES.p=TOPE;pintaES()}};
const pe=pintaES;pintaES=function(){pe();if(ES.inf&&!HIS.on)$('lucas').textContent='$ ∞'};pintaES();
Object.assign(TRUCO,{toca,S,plataInf})}
