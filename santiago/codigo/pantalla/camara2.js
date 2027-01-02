// Cámara: no se pega en las esquinas, en el derrape mira hacia dónde vas, en el celu se acomoda sola al caminar, y se ajusta a tu gusto.
window.CAM2={};{const C=CAM2,an=a=>Math.atan2(Math.sin(a),Math.cos(a)),O=C.o={f:0,d:1,s:1,m:1};try{const o=JSON.parse(localStorage.getItem('santiago-camara'));if(o)for(const k in O)if(Number.isFinite(o[k]))O[k]=o[k]}catch{}
const gu=()=>{try{localStorage.setItem('santiago-camara',JSON.stringify(O))}catch{}},libre=()=>jug&&!mapaAb&&!sub&&!HIS.d&&!CREA.ui&&!vuela&&!yo.mic&&!yo.tren&&!yo.par&&!(window.ESCENA&&ESCENA.on)&&!(window.ATR&&ATR.on)&&!(window.CINE&&CINE.on&&yo.au);
let yA=0,iA=0,tM=-9e9,pr=1,lado=0,off=0,esq=0,gD=0;
// cuánto se puede alejar hacia un lado antes de topar un edificio
const hasta=(a,d)=>{const s=Math.sin(a),k=Math.cos(a);for(let r=1.2;r<d;r+=.7)if(calz(yo.x+s*r,yo.z+k*r)===6)return r;return d};
{const c=camara;let nF=0,W=[1,1,1,1];camara=function(dt){
 if(off){cam.fov-=off;off=0}
 const ok=libre(),A=yo.au,t=reloj,ap=TIRO.ver().ap,pie=!A;
 if(Math.abs(an(vis.yaw-yA))>.0006||Math.abs(vis.inc-iA)>.0006)tM=t;
 if(ok){
  // a pie en el celu: si no tocas la vista, se va poniendo atrás tuyo
  if(pie&&MOV&&O.s&&ap<.05&&yo.v>1.2&&yo.suelo&&t-tM>650&&BASE.cam!==3){const g=an(yo.rot+Math.PI-vis.yaw),l=Math.sin(g)*(Math.cos(g)<-.35?.35:1);vis.yaw+=l*Math.min(1,dt*(.55+yo.v*.20));vis.inc+=(.16-vis.inc)*Math.min(1,dt*.5)}
  // derrapando: la vista se abre hacia dónde va el auto y no hacia dónde apunta la nariz
  if(A&&!VEH.ESH(A)){const v=Math.hypot(A.vx,A.vz),q=v>7&&(A.der||0)>.2&&rapi(A)>2?lim(an(Math.atan2(A.vx,A.vz)-A.a),-.75,.75)*.55:0;gD+=(q-gD)*Math.min(1,dt*3.4);if(Math.abs(gD)>.002&&t-(yo.tm||-9e9)>900)vis.yaw+=an(A.a+Math.PI+gD-vis.yaw)*Math.min(1,dt*2.6*Math.min(1,Math.abs(gD)*3));yo.yA=vis.yaw}else gD=0;
 }else gD=0;
 yA=vis.yaw;iA=vis.inc;
 // bigotes: mira a los lados antes de que una esquina tape la cámara, y se acerca de a poco
 const d0=vis.d,D=d0*(A?O.d:1);let d=D;
 if(ok&&(pie?BASE.cam!==3:BASE.cam!==2)&&ap<.6){const i=nF++%4,a=vis.yaw+[-.42,.42,-.2,.2][i],ci=Math.max(.35,Math.cos(vis.inc));W[i]=hasta(a,D*ci+.6)/(D*ci+.6);const m=Math.min(W[2]*1.12,W[3]*1.12,W[0]*1.45,W[1]*1.45,1);pr+=(Math.max(.34,m)-pr)*Math.min(1,dt*(m<pr?5:1.5));d=D*pr;
  // y se corre hacia el lado que está despejado
  const L=lim((W[1]-W[0])*.6+(W[3]-W[2])*.5,-.5,.5);esq+=((m<.97?L:0)-esq)*Math.min(1,dt*2.2)}else{pr+=(1-pr)*Math.min(1,dt*3);esq*=Math.exp(-dt*3)}
 vis.d=d;c(dt);vis.d=d0+(vis.d-d);
 if(ok&&Math.abs(esq)>.01&&ap<.3&&(pie?BASE.cam!==3:BASE.cam!==2)){const k=Math.cos(vis.yaw),s=Math.sin(vis.yaw),x=cam.position.x+k*esq,z=cam.position.z-s*esq;if(calz(x,z)!==6){cam.position.x=x;cam.position.z=z}}
 // caminando el personaje va un poco a la izquierda, se ve más la calle
 if(pie){lado+=((ok&&ap<.05&&BASE.cam!==3&&!yo.m?.30*pr:0)-lado)*Math.min(1,dt*3);if(lado>.01){const k=Math.cos(vis.yaw),s=Math.sin(vis.yaw),x=cam.position.x+k*(lado+.25),z=cam.position.z-s*(lado+.25);if(calz(x,z)!==6){cam.position.x+=k*lado;cam.position.z-=s*lado}}}else lado=0;
 if(O.f&&jug&&!mapaAb&&!(window.ESCENA&&ESCENA.on)&&cam.fov>30){off=O.f*(1-ap*.8);cam.fov+=off;cam.updateProjectionMatrix()}
}}
// el temblor se puede bajar
{const c=camara;camara=function(dt){if(O.m<1&&TEMB>0)temF=(temF||.3)*O.m;c(dt)}}
/* ---- ajustes ---- */
{const p=pintaMenu;pintaMenu=function(){p();if(tabM!=='ajustes')return;$('menc').insertAdjacentHTML('beforeend','<h2>Cámara</h2>'+[['f','Qué tan abierta',-8,18,1],['d','Distancia en auto',.7,1.6,.05],['m','Temblor',0,1,.1]].map(([k,n,a,b,s])=>'<label class="aju"><b>'+n+'</b><input type="range" data-c2="'+k+'" min="'+a+'" max="'+b+'" step="'+s+'" value="'+O[k]+'"><span>'+tx(k)+'</span></label>').join('')+(MOV?'<div class="fi"><div><b>Cámara sola al caminar</b><p>Se pone atrás tuyo cuando no tocas la vista</p></div><button data-c2b="s" class="'+(O.s?'':'am')+'">'+(O.s?'Apagar':'Prender')+'</button></div>':''))}}
const tx=k=>k==='f'?(O.f>0?'+':'')+O.f:Math.round(O[k]*100)+'%';
$('men').addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.c2;if(!k)return;O[k]=+e.target.value;e.target.nextElementSibling.textContent=tx(k);gu()});
$('men').addEventListener('click',e=>{const b=e.target.closest('[data-c2b]');if(!b)return;O.s=O.s?0:1;gu();pintaMenu()})}
