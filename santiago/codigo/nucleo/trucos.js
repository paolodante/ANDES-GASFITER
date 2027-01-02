// Trucos por secuencia. Plata infinita: arma, salta, arriba, abajo, salta, fuego. La misma secuencia lo apaga y te devuelve lo que tenías.
// En el PC, arma es Z, 1 a 5 o la rueda; arriba y abajo son W y S o las flechas; fuego es el clic.
const TRUCO={};{const DV=new T.Vector3;
const PLATA='arma,salta,arriba,abajo,salta,fuego',TOPE=999999999,S=[];let ul=-1e9;
const toca=k=>{if(!jug||mapaAb)return;const t=performance.now();if(t-ul>5000)S.length=0;ul=t;if(S[S.length-1]===k)return;S.push(k);if(S.length>6)S.shift();if(S.join()===PLATA){S.length=0;plataInf()}};
function plataInf(){if(!puede_()&&!ES.inf)return msj('Los trucos los da el moderador',1800);if(HIS.on)return msj('En la historia no<small>AHÍ LA PLATA SE GANA</small>',2200);if(ES.inf){ES.p=ES.inf.p;delete ES.inf;msj('<small>TRUCO APAGADO</small>Vuelves a tus '+luca(ES.p),2600);campana(440,330)}else{ES.inf={p:ES.p};ES.p=TOPE;msj('<small>TRUCO</small>PLATA INFINITA<small>LO MISMO DE NUEVO LO APAGA</small>',3600);campana(523,659,784,1046,1318)}pintaES();guarda()}
addEventListener('keydown',e=>{if(e.repeat||e.target.tagName==='INPUT')return;const c=e.code;if(c==='KeyZ'||/^Digit[0-9]$/.test(c))toca('arma');else if(c==='Space')toca('salta');else if(c==='KeyW'||c==='ArrowUp')toca('arriba');else if(c==='KeyS'||c==='ArrowDown')toca('abajo')},true);
addEventListener('wheel',()=>toca('arma'),{capture:true,passive:true});
addEventListener('mousedown',e=>{if(!MOV&&e.button===0&&e.target===$('v'))toca('fuego')},true);
addEventListener('pointerdown',e=>{const i=e.target&&e.target.id;if(i==='tar')toca('arma');if(i==='tsh'||i==='vf1')toca('fuego')},true);
let di=0;const mp=mundoPaso;mundoPaso=function(dt,t){mp(dt,t);const d=TAC.on&&Math.abs(TAC.y)>.5?Math.sign(TAC.y):0;if(d!==di){di=d;if(d)toca(d<0?'arriba':'abajo')}if(ES.inf&&!HIS.on&&ES.p<TOPE){ES.p=TOPE;pintaES()}};
const pe=pintaES;pintaES=function(){pe();if(ES.inf&&!HIS.on)$('lucas').textContent='$ ∞'};pintaES();
/* ---- pestaña Trucos: se prenden y se apagan con un toque. Duran hasta que cierras el juego ---- */
const ON={},MAG={pis:12,esc:6,sub:30,rif:30,fra:5,coh:1,rev:6,ak:30,mini:200},LI=[
['bala','Balas infinitas','Nunca recargas ni te quedas sin'],
['bum','Balas explosivas','Cada tiro es un bombazo. Ojo, de cerca te llega a ti'],
['inm','Inmortal','No te baja la vida'],
['cie','Pacos ciegos','No te buscan, hagas lo que hagas'],
['sal','Supersalto','Llegas a los techos'],
['ray','Correr como rayo','Tres veces más rápido'],
['lun','Gravedad de la Luna','Caes en cámara lenta'],
['coh','Auto cohete',MOV?'Acelera a fondo y sales disparado':'Shift arriba de un auto y sales disparado']],
UNA=[['armas','Todas las armas','Con mira, cargador y chaleco al máximo','Dame'],['cinco','5 estrellas','Se te viene todo encima','Vengan'],['nivel','Banda nivel 6','Abre todos los golpes, también El golpe del siglo','Subir'],['cura','Vida al máximo','','Curarme']],
VH=[['heli','Helicóptero'],['helia','Artillado'],['tanque','Tanque'],['monster','Monster'],['cuatri','Cuatrimoto']],
libre=()=>!HIS.on,puede_=()=>!window.SALA_LINK||!!(window.MODE&&MODE.trucos);
const deja=()=>{nivel_=calor=sinVer=preso=0;limpia(true);pintaAu()};
function una(k){if(k==='armas'){const a=TIRO.EA();for(const q in MAG){a.mi[q]=a.cg[q]=2;a.t[q]=TIRO.ARM[q].mx;a.m[q]=Math.round(MAG[q]*1.68)}a.x='rif';ES.chal=100;msj('<small>TRUCO</small>TODAS LAS ARMAS',1800);pintaES()}
 if(k==='cinco'){if(ON.cie){ON.cie=0}inm=0;falta(5,'LOS LLAMASTE TÚ')}
 if(k==='nivel'){const B=ES.banda;if(!B)return msj('Primero arma tu banda<small>MENÚ, BANDA</small>',2000);B.r=Math.max(B.r||0,100);msj('<small>TRUCO</small>BANDA NIVEL 6<small>TU COMPA TAMBIÉN TIENE QUE HACERLO</small>',2600)}
 if(k==='cura'){ES.v=vmaxV();pintaES()}guarda();campana(523,784,1046)}
{const e=document.createElement('button');e.dataset.t='trucos';e.textContent='Trucos';$('ment').prepend(e);const p=pintaMenu;pintaMenu=function(){p();e.hidden=!libre()||!puede_();if(tabM!=='trucos')return;if(!puede_()){tabM='camino';return pintaMenu()}
 const f=(n,d,b)=>'<div class="fi"><div><b>'+n+'</b><p>'+d+'</p></div>'+b+'</div>';
 $('menc').innerHTML=!libre()?'<p>En la historia no hay trucos.</p>':'<h2>Trucos</h2>'+f('Plata infinita',ES.inf?'Prendida. Al apagarla vuelves a la que tenías':'Compra lo que quieras',btn('tr:plata',ES.inf?'Apagar':'Prender',ES.inf?'':'am'))+LI.map(([k,n,d])=>f(n,d,btn('tr:on:'+k,ON[k]?'Apagar':'Prender',ON[k]?'':'am'))).join('')+UNA.map(([k,n,d,b])=>f(n,d,btn('tr:una:'+k,b,'am'))).join('')+f('Traer gratis','Tienes que estar a pie en la calle',VH.map(([k,n])=>btn('tr:veh:'+k,n)).join(' '))}}
$('men').addEventListener('click',e=>{const b=e.target.closest('button'),f=b&&b.dataset.f;if(!f||f.slice(0,3)!=='tr:'||!libre()||!puede_())return;const[,o,k]=f.split(':');
 if(o==='plata')plataInf();if(o==='on'){ON[k]=ON[k]?0:1;campana(ON[k]?880:440);if(k==='cie'&&ON.cie)deja()}if(o==='veh'){cierraMenu();return VEH.trae(k)}if(o==='una')una(k);if(o==='una'&&k==='cinco')return cierraMenu();pintaMenu()});
const vale=k=>ON[k]&&libre()&&puede_()&&!(window.DUO&&DUO.riv);
{const d=dano;dano=function(n,m){if(vale('inm'))return;d(n,m)}}
{const f=falta;falta=function(n,m){if(vale('cie'))return;f(n,m)}}
{const m=mover;let vu=0;mover=function(dt){const su=yo.suelo,x=yo.x,z=yo.z;m(dt);if(vuela||!libre())return;
 if(vale('ray')&&yo.suelo&&!yo.m&&!yo.tren&&!yo.pend&&Math.hypot(yo.x-x,yo.z-z)>.01){const s=tec.Space;tec.Space=false;m(dt);m(dt);tec.Space=s}
 if(vale('sal')&&su&&!yo.suelo&&yo.vy>3){yo.vy=15;vu=1}
 if(yo.suelo)vu=0;else if(!yo.par){if(vale('lun'))yo.vy+=10*dt;if((vu||vale('lun'))&&yo.vy<-11)yo.vy=-11}}}
{const a=autosPaso;autosPaso=function(dt,t){const A=yo.au;if(A&&vale('coh')&&jug&&!mapaAb&&!A.muerto&&!VEH.ESH(A)&&(tec.ShiftLeft||tec.ShiftRight||MOV&&(tec.KeyW||TAC.y<-.8))){const v=A.vx*A.dx+A.vz*A.dz;if(v<75){A.vx+=A.dx*45*dt;A.vz+=A.dz*45*dt}if(Math.random()<.6)pt(A.x-A.dx*2.4,A.y+.5,A.z-A.dz*2.4,-A.dx*6,.6,-A.dz*6,.4,.5,lin('#ff9a30'),-.2)}a(dt,t)}}
{const d=TIRO.dispara;let n0=null;const m=mundoPaso;mundoPaso=function(dt,t){m(dt,t);if(!jug||!libre())return;const a=ES.ar;if(a&&a.m&&MAG[a.x]){const c=a.m[a.x];
 if(vale('bum')&&n0&&n0[0]===a.x&&c<n0[1]){cam.getWorldDirection(DV);const o=[cam.position.x,cam.position.y,cam.position.z],w=TIRO.alcance(cam.position.clone(),DV,140,{x:yo.x,z:yo.z}),q=Math.min(w&&w.t||140,140);if(q>7)TIRO.boom(o[0]+DV.x*q,o[2]+DV.z*q,6)}
 if(vale('bala'))a.m[a.x]=Math.max(c,MAG[a.x]);n0=[a.x,a.m[a.x]]}}}
Object.assign(TRUCO,{toca,S,plataInf,ON,una,puede:puede_})}
