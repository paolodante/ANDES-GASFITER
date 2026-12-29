// Segunda parte de los gráficos de los 90: se carga después del juego y antes de arranque.js.
if(R90){
// cielo y cordillera con el mismo tramado que la ciudad
esc2.traverse(o=>{const m=o.material;if(!m||!m.fragmentShader||m.fragmentShader.includes('vec2 pp='))return;const i=m.fragmentShader.lastIndexOf('}');m.fragmentShader=m.fragmentShader.slice(0,i)+R90COLOR+'}';m.needsUpdate=true});
// sombra de cuadritos: barata y bien de la época
sol.shadow.mapSize.set(MOV?384:768,MOV?384:768);sol.shadow.normalBias=.35;if(sol.shadow.map){sol.shadow.map.dispose();sol.shadow.map=null}
// neblina cerca, como cuando la consola no daba para más; volando se abre para ver la ciudad
const d90=dibuja;let nb=0;dibuja=function(){if(!(typeof sub!=='undefined'&&sub)){const a=vuela?Math.max(0,yo.y-H(yo.x,yo.z)):0,q=vuela?1100+a*9:480;nb=nb?nb+(q-nb)*.05:q;esc.fog.near=nb*.1;esc.fog.far=Math.min(esc.fog.far,nb)}d90()};
// el mapa chico también en cuadritos
const m90=mini,c90=document.createElement('canvas');c90.width=c90.height=68;const g90=c90.getContext('2d');mini=function(){m90();const M=$('mini');g90.drawImage(M,0,0,68,68);mg.setTransform(1,0,0,1,0,0);mg.imageSmoothingEnabled=false;mg.drawImage(c90,0,0,340,340)};
document.head.insertAdjacentHTML('beforeend',`<style>
@font-face{font-family:J10;src:url(letra/jersey10.woff2) format('woff2');font-display:block}
.r90,.r90 button,.r90 input{font-family:J10,"Barlow Condensed",sans-serif;font-weight:400;letter-spacing:.02em}.r90 *{font-weight:400!important;border-radius:0!important}
.r90 #v{image-rendering:pixelated}.r90 #mini,.r90 #jue{image-rendering:pixelated}
.r90{--luz:#8f97c8;--som:#0b0d24;--caja:linear-gradient(#2b3170,#12153c)}
.r90 button,.r90 #acc{background:#b9bcc9;color:#14162e;border:3px solid;border-color:#eef0fa #5d6078 #5d6078 #eef0fa;box-shadow:0 0 0 2px #0b0d24;font-size:20px}
.r90 button:active,.r90 #toc button.ap{border-color:#5d6078 #eef0fa #eef0fa #5d6078}
.r90 #calle,.r90 #obj,.r90 #msj,.r90 #fon,.r90 #alb,.r90 .fi,.r90 #hud>.glo,.r90 #fps,.r90 #chi{background:var(--caja);color:#fff;border:3px solid;border-color:var(--luz) #4a5190 #4a5190 var(--luz);box-shadow:0 0 0 2px var(--som)}
.r90 #fon b,.r90 #alb small,.r90 #obj small,.r90 #msj small,.r90 #lug small{color:#ffd84a}
.r90 #mini{border:3px solid;border-color:var(--luz) #4a5190 #4a5190 var(--luz);box-shadow:0 0 0 2px var(--som)}
.r90 #lucas,.r90 #vel,.r90 #hor,.r90 #lug,.r90 #lug small,.r90 #com,.r90 #bus b,.r90 .nomj,.r90 .mas,.r90 h1{-webkit-text-stroke:0;text-shadow:2px 0 #0b0d24,-2px 0 #0b0d24,0 2px #0b0d24,0 -2px #0b0d24,3px 3px #0b0d24}
.r90 #dat{font-size:20px}.r90:not(.mov) #cr{font-size:15px}.r90 #dat,.r90 #nivc,.r90 #cha{text-shadow:2px 2px #0b0d24}.r90 #barv,.r90 #nivc div,.r90 #pre{border:2px solid #0b0d24;outline:2px solid #8f97c8;background:#0b0d24}.r90 #viv{background-image:repeating-linear-gradient(90deg,#0000 0 10px,#0b0d24 10px 12px)}
.r90 h1{font-size:clamp(76px,15vw,170px);line-height:.72;text-transform:uppercase;color:#ffd84a;text-shadow:5px 5px #c8322c,10px 10px #0b0d24}
.r90 #menu{background:linear-gradient(#0000 25%,#0b0d24ee 82%)}.r90 #menu p{font-size:22px;line-height:1.15}.r90 #ayu{font-size:20px!important}.r90 #menu button{font-size:26px}.r90 #ir:not(:disabled){animation:titila 1.1s steps(2,jump-none) infinite}@keyframes titila{to{background:#ffd84a}}
.r90 #tr .r{font-size:18px}.r90 #men{background:#0b0d24f2}@media(prefers-reduced-motion:reduce){.r90 #ir{animation:none!important}}
.mov.r90 h1{font-size:clamp(54px,17vh,110px)}.mov.r90 #menu p{font-size:16px}.mov.r90 #bot button{font-size:17px}
</style>`)}
{const b=document.createElement('button');b.id='graf';b.textContent='Gráficos: '+(R90?'90s':'normales');b.title='Cambia y vuelve a cargar';b.onclick=()=>{try{guarda()}catch{}try{localStorage.setItem('graf',R90?'normal':'90')}catch{}const u=new URL(location.href);u.searchParams.delete('graf');history.replaceState(null,'',u);location.reload()};const f=document.createElement('div');f.style.cssText='display:flex;gap:14px;flex-wrap:wrap';$('ir').before(f);f.append($('ir'),b)}
