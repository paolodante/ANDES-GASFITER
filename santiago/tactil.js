// Versión para el teléfono: palanca, botones, mapa con dos dedos y ajustes para que el aparato aguante.
const TAC={x:0,y:0,on:false};
if(MOV){document.body.classList.add('mov');
/* ---- calidad de partida, más baja que en el computador ---- */
const liv=/liviano/.test(location.hash);RCAR=liv?170:GB?270:360;calidad=liv?.3:GB?.5:.75;sol.shadow.mapSize.set(GB?1024:1536,GB?1024:1536);Object.assign(sol.shadow.camera,{left:-62,right:62,top:62,bottom:-62});sol.shadow.camera.updateProjectionMatrix();ren.setPixelRatio(Math.min(devicePixelRatio,liv?1:1.5));if(liv)ren.shadowMap.enabled=false;
const som=n=>{sol.shadow.mapSize.set(n,n);if(sol.shadow.map){sol.shadow.map.dispose();sol.shadow.map=null}};
cuida=function(ms,t){if(t<5000||ms>140||document.hidden||!jug)return;lenT+=ms;if(++lenN<70)return;const m=lenT/lenN;lenT=lenN=0;if(m<25||nivel>4)return;nivel++;if(nivel===2&&!GB)som(1024);if(nivel===5&&!GB)try{localStorage.setItem('celG','1')}catch{}ren.setPixelRatio(Math.min(devicePixelRatio,liv?1:[1.5,1.25,1.25,1,1,.8][nivel]));if(nivel===2){calidad=Math.min(calidad,.45);RCAR=Math.min(RCAR,240)}if(nivel===3)som(512);if(nivel===4){RCAR=Math.min(RCAR,200);calidad=.3}tam()};
const tam0=tam;removeEventListener('resize',tam0);tam=function(){tam0();cam.fov=innerWidth<innerHeight?74:58;cam.updateProjectionMatrix()};addEventListener('resize',tam);addEventListener('orientationchange',()=>setTimeout(tam,300));tam();
/* ---- botones ---- */
const tk=(c,b)=>dispatchEvent(new KeyboardEvent(b?'keydown':'keyup',{code:c,key:c,bubbles:true,cancelable:true}));
const toc=document.createElement('div');toc.id='toc';toc.innerHTML='<div id="tz"></div><div id="tpa" hidden><i></i></div><div id="tb"><button data-c="KeyQ" id="tq" hidden></button><button data-c="KeyE" id="te" hidden></button><div id="tr"><button data-c="ShiftLeft" class="r au ni">Nitro</button><button data-c="KeyH" class="r au">Bocina</button><button data-c="KeyS" class="r au g">Freno</button><button data-c="KeyW" class="r au g am">Acelera</button><button data-c="Space" class="r au">Derrape</button><button data-c="KeyC" class="r vo">Bajar</button><button data-c="Space" class="r vo">Subir</button><button data-c="KeyR" class="r pi">Combo</button><button data-c="Space" class="r pi">Salta</button></div></div>';
$('hud').prepend(toc);
const suel=()=>{for(const b of toc.querySelectorAll('.ap')){b.classList.remove('ap');tk(b.dataset.c,false)}};
for(const b of toc.querySelectorAll('button')){let id=null;b.addEventListener('pointerdown',e=>{e.preventDefault();id=e.pointerId;try{b.setPointerCapture(id)}catch{}b.classList.add('ap');tk(b.dataset.c,true)});const f=e=>{if(e.pointerId!==id)return;id=null;b.classList.remove('ap');tk(b.dataset.c,false)};b.addEventListener('pointerup',f);b.addEventListener('pointercancel',f);b.addEventListener('lostpointercapture',f)}
/* ---- palanca a la izquierda, mirar a la derecha ---- */
const tz=$('tz'),tpa=$('tpa'),pu=tpa.firstChild;let P=null,V=null;const RP=52;
const pal=(x,y)=>{let a=x-P.x,b=y-P.y;const d=Math.hypot(a,b);if(d>RP*1.5&&!yo.au){P.x+=a*(1-RP*1.5/d);P.y+=b*(1-RP*1.5/d);a=x-P.x;b=y-P.y}const k=Math.min(1,RP/(Math.hypot(a,b)||1));pu.style.transform='translate('+a*k+'px,'+b*k+'px)';tpa.style.left=P.x+'px';tpa.style.top=P.y+'px';const m=Math.hypot(a,b)/RP;TAC.on=m>.16;TAC.x=TAC.on?lim(a/RP,-1,1):0;TAC.y=TAC.on?lim(b/RP,-1,1):0;if(!yo.au)tec.ShiftLeft=m>.92};
const fuera_=()=>{P=null;tpa.hidden=true;TAC.on=false;TAC.x=TAC.y=0;if(!yo.au)tec.ShiftLeft=false};
tz.addEventListener('pointerdown',e=>{e.preventDefault();try{tz.setPointerCapture(e.pointerId)}catch{}if(e.clientX<innerWidth*.45){if(P)return;P={id:e.pointerId,x:e.clientX,y:e.clientY};tpa.hidden=false;pal(e.clientX,e.clientY)}else if(!V)V={id:e.pointerId,x:e.clientX,y:e.clientY}});
tz.addEventListener('pointermove',e=>{if(P&&e.pointerId===P.id)pal(e.clientX,e.clientY);else if(V&&e.pointerId===V.id){vis.yaw-=(e.clientX-V.x)*.0062*AJ.s;vis.inc=lim(vis.inc+(e.clientY-V.y)*.0052*AJ.s*(AJ.i?-1:1),-1,1.5);V.x=e.clientX;V.y=e.clientY}});
for(const n of['pointerup','pointercancel'])tz.addEventListener(n,e=>{if(P&&e.pointerId===P.id)fuera_();if(V&&e.pointerId===V.id)V=null});
const limpiaT=()=>{suel();fuera_();V=null};
/* ---- el cartel de la E pasa a ser un botón ---- */
let acU=null,mdU='';const dib0=dibuja;dibuja=function(){const a=$('acc'),h=a.hidden?'':a.textContent;if(h!==acU){acU=h;const[e,q]=h.split('     Q  '),E_=/^E /.test(e);$('te').hidden=!h;$('te').textContent=e.replace(/^E\s+/,'').replace(' (déjala apretada)','');$('te').disabled=!!h&&!E_;$('tq').hidden=!q;$('tq').textContent=q||''}const m=vuela?'vo':yo.au?'au':yo.mic||yo.tren?'':'pi';if(m!==mdU){mdU=m;suel();toc.dataset.m=m}dib0()};
/* ---- arriba a la derecha ---- */
$('bq').textContent='¿Qué hago?';$('bt').textContent='Menú';$('bm').textContent='Mapa';$('bn').hidden=$('bv').hidden=true;const mas=document.createElement('button');mas.textContent='Más';$('bot').append(mas);const pm=document.createElement('div');pm.id='mas';pm.hidden=true;$('hud').append(pm);
const OP=[['Traer mis autos',()=>tk('KeyK',true),()=>!yo.au&&!vuela],['Cambiar la radio',()=>tk('KeyG',true),()=>yo.au],['Dejar lo que hago',()=>tk('KeyX',true),()=>ACT],['Escribir en el chat',()=>tk('Enter',true),()=>RED&&(RED.on||RED.sala)],['Día o noche',()=>hazNoche(),()=>1],['Volar o caminar',()=>volar(!vuela),()=>!yo.au&&!yo.mic],['Ver la fluidez',()=>tk('KeyF',true),()=>1],['Pausa',()=>pausa(),()=>1]];
mas.onclick=()=>{pm.hidden=!pm.hidden;if(pm.hidden)return;pm.replaceChildren(...OP.filter(o=>o[2]()).map(o=>{const b=document.createElement('button');b.textContent=o[0];b.onclick=()=>{pm.hidden=true;o[1]();tk('KeyK',false);tk('KeyC',false)};return b}))};
/* ---- mapa con dos dedos ---- */
{const D=new Map;let d0=0,dos=false;const g=$('gmp'),dd=()=>{const[a,b]=[...D.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};g.querySelector('p').textContent='Toca un punto para marcar la ruta. Junta o separa dos dedos para acercar.';
g.addEventListener('pointerdown',e=>{if(e.target!==gm)return;D.set(e.pointerId,[e.clientX,e.clientY]);if(D.size===2){d0=dd();dos=true}if(D.size>1)e.stopPropagation()},true);
g.addEventListener('pointermove',e=>{if(!D.has(e.pointerId))return;D.set(e.pointerId,[e.clientX,e.clientY]);if(dos)e.stopPropagation();if(D.size===2){const d=dd(),[a,b]=[...D.values()],x=(a[0]+b[0])/2-innerWidth/2,y=(a[1]+b[1])/2-innerHeight/2,k=lim(gv.k*d/(d0||1),window.KMIN?KMIN():.12,8);gv.x+=x/gv.k-x/k;gv.z+=y/gv.k-y/k;gv.k=k;d0=d;gmDib()}},true);
for(const n of['pointerup','pointercancel'])g.addEventListener(n,e=>{if(!D.delete(e.pointerId))return;if(dos)e.stopPropagation();if(!D.size)dos=false},true)}
const mapa0=mapa;mapa=function(b){limpiaT();pm.hidden=true;mapa0(b)};
/* ---- minijuegos con el dedo ---- */
{const c=$('juc');const x=document.createElement('button');x.textContent='Salir';x.id='jux';c.append(x);x.onclick=()=>tk('Escape',true);let o=null;const fl=['ArrowLeft','ArrowDown','ArrowUp','ArrowRight'],nada=()=>{for(const f of fl)JK[f]=false};
c.addEventListener('pointerdown',e=>{if(e.target===x||!JU)return;e.preventDefault();const r=$('jue').getBoundingClientRect(),X=(e.clientX-r.left)/r.width*900;if(JU.modo==='baile')JU.tecla(fl[lim(Math.floor((X-210)/120),0,3)]);else if(JU.toca)JU.toca(X,(e.clientY-r.top)/r.height*560);else if(JU.modo==='volantin')o=[e.clientX,e.clientY,e.pointerId];else JU.tecla('Space')});
c.addEventListener('pointermove',e=>{if(!o||e.pointerId!==o[2])return;const a=e.clientX-o[0],b=e.clientY-o[1];JK.ArrowLeft=a<-14;JK.ArrowRight=a>14;JK.ArrowUp=b<-14;JK.ArrowDown=b>14});for(const n of['pointerup','pointercancel'])c.addEventListener(n,()=>{o=null;nada()});
const ab=abreJ;abreJ=function(j){limpiaT();nada();ab(j)}}
/* ---- entrar, salir y guardar ---- */
$('ayu').textContent='Pulgar izquierdo camina o dobla: mientras más lejos lo llevas, más corres. Pulgar derecho mira. Los botones cambian solos según lo que estés haciendo. Juégalo con el teléfono acostado.';
const ir0=$('ir').onclick;$('ir').onclick=()=>{limpiaT();ir0();try{const s=sonido();s.c&&s.c.resume&&s.c.resume()}catch{}const d=document.documentElement;if(d.requestFullscreen&&!document.fullscreenElement)d.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>{})};
document.addEventListener('visibilitychange',()=>{if(document.hidden){limpiaT();try{guarda()}catch{}if(jug)pausa();try{SON&&SON.c&&SON.c.suspend()}catch{}}});
$('v').addEventListener('webglcontextlost',e=>{e.preventDefault();try{guarda()}catch{}window.__alto=true;jug=false;$('hud').hidden=true;$('menu').hidden=false;$('ayu').textContent='El teléfono se quedó sin memoria. Tu partida quedó guardada.';$('ir').textContent=liv?'Volver a cargar':'Cargar versión más liviana';$('ir').onclick=()=>{location.hash=(location.hash.slice(1)+'&liviano').replace(/^&/,'');location.reload()}});
for(const n of['gesturestart','contextmenu','dblclick'])document.addEventListener(n,e=>e.preventDefault());
document.addEventListener('touchmove',e=>{if(!(e.target.closest&&e.target.closest('#menc,#menu,#dlo,#cue,#ctab')))e.preventDefault()},{passive:false});
$('chi').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.code!=='Enter')tk('Enter',true)})}
// los avisos no hablan de teclas en el teléfono
if(MOV){const LIMP=s=>typeof s==='string'?s.replace('X PARA CANCELAR','SE CANCELA EN MÁS').replace('K PARA TRAERLO','SE TRAE EN MÁS').replace('WASD MANEJA · ESPACIO FRENO DE MANO · H BOCINA','PULGAR IZQUIERDO DOBLA').replace('Mantén apretada la E para tirar agua','Mantén apretado Tirar agua'):s;const m0=msj;msj=function(s,...a){return m0(LIMP(s),...a)};PEGAS.bomberos=(f=>l=>{const a=f(l),p=a.paso;a.paso=function(d,t){p.call(a,d,t);a.txt=LIMP(a.txt)};return a})(PEGAS.bomberos)}
