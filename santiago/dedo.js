// El dedo manda: se mira deslizando desde cualquier parte (también desde los botones), todo lo que es lista se desliza, y nada tapa la pista cuando manejas.
document.head.insertAdjacentHTML('beforeend',`<style>
html.ui body.enau #lug{top:14px!important;font-size:clamp(15px,1.5vw,22px)!important;white-space:nowrap;background:#0d1115a8;border-radius:20px;padding:5px 18px;text-shadow:0 1px 2px #000a}html.ui body.enau #lug small{display:inline;font-size:.72em!important;margin:0 10px 0 0!important;vertical-align:1px}
html.ui body.enau:not(.mov) #msj{top:58px!important;bottom:auto!important}
html.uim body.enau #lug{top:var(--t)!important;left:calc(50% - 6px)!important;font-size:14px!important;max-width:calc(100vw - var(--l) - var(--r) - 430px);overflow:hidden;text-overflow:ellipsis;padding:4px 14px}html.uim body.enau #lug small{display:none}
html.uim body.enau #msj{top:calc(var(--t) + 32px)!important;font-size:16px!important;max-width:46vw!important;padding-top:4px!important;padding-bottom:4px!important}html.uim body.enau #msj small{font-size:11px!important}
html.uim #toc[data-m=au] #tsh{display:none!important}
html.uim #toc[data-m=au] .b-f1.ib{right:calc(var(--r) + 148px)!important;bottom:calc(var(--b) + 84px)!important}
html.uim #toc[data-m=au] #te,html.uim #toc[data-m=au] #tq{left:auto!important;right:calc(var(--r) + 132px)!important;transform:none!important;bottom:auto!important;top:calc(var(--t) + 54px)!important;min-height:38px!important}
html.uim #toc[data-m=au] #tq{top:calc(var(--t) + 98px)!important;right:calc(var(--r) + 80px)!important}
html.uim .b-ni{right:calc(var(--r) + 80px)!important;bottom:calc(var(--b) + 96px)!important}html.uim .b-de{bottom:calc(var(--b) + 106px)!important;right:calc(var(--r) + 6px)!important}html.uim .b-wa,html.uim .wly{bottom:calc(var(--b) + 106px)!important}
html.uim #cor{left:auto!important;transform:none!important;right:calc(var(--r) + 212px)!important;bottom:calc(var(--b) + 88px)!important;min-height:44px!important;padding:0 12px!important;font-size:14px!important;border-radius:22px!important}
html.uim #tar{z-index:3}#marm{pointer-events:none}
@media(max-height:350px){html.uim .b-ac{width:80px!important;height:80px!important}html.uim .b-fr{width:64px!important;height:64px!important;right:calc(var(--r) + 88px)!important}html.uim .b-de{bottom:calc(var(--b) + 90px)!important;width:54px!important;height:54px!important}html.uim #toc .b-ni.ib{bottom:calc(var(--b) + 84px)!important;right:calc(var(--r) + 66px)!important;width:54px!important;height:54px!important}html.uim body.enau #msj{max-width:38vw!important;font-size:14px!important}html.uim #toc[data-m=au] .b-f1.ib{right:calc(var(--r) + 132px)!important;bottom:calc(var(--b) + 72px)!important;width:48px!important;height:48px!important}html.uim .b-bo{right:calc(var(--r) + 162px)!important}html.uim #cor{bottom:calc(var(--b) + 74px)!important;right:calc(var(--r) + 188px)!important}body.mov #obj{top:calc(var(--t) + 112px)!important}}
.mov #gar,.mov #tun,.mov #pla,.mov #pant,.mov #men{overscroll-behavior:contain}
</style>`);
if(MOV){const tb=$('toc');const D=new Map;
// mirar deslizando desde un botón, sin soltarlo
addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#toc button');if(!b||b.id==='tsh'||b.id==='vf1'||e.clientX<innerWidth*.45)return;D.set(e.pointerId,{x:e.clientX,y:e.clientY,n:0})},true);
addEventListener('pointermove',e=>{const o=D.get(e.pointerId);if(!o)return;const x=e.clientX-o.x,y=e.clientY-o.y;if(!o.n&&Math.hypot(x,y)<9)return;o.n=1;o.x=e.clientX;o.y=e.clientY;vis.yaw-=x*.0062*AJ.s;vis.inc=lim(vis.inc+y*.0052*AJ.s*(AJ.i?-1:1),-1,1.5)},true);
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>D.delete(e.pointerId),true)}
