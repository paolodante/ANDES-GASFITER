// La pantalla de cuando te matan o te pillan: todo gris, letras grandes y botones para reaparecer o irse al menú.
window.CAG={on:null,len:1};{const C=CAG;
document.head.insertAdjacentHTML('beforeend',`<style>
#v{transition:filter .5s}body.gris #v{filter:grayscale(.94) contrast(1.16) brightness(.82)}
#cag{position:fixed;inset:0;z-index:8;pointer-events:none;color:#f3f0e8;font-family:Saira,"Barlow Condensed","Arial Narrow",sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center}#cag[hidden]{display:none}
#cag .fr{position:relative;width:100%;padding:2.2vh 0 2.6vh;text-align:center}#cag .fr:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0b0d1200,#0b0d12d9 18%,#0b0d12d9 82%,#0b0d1200);transform:scaleY(0);animation:cagF .34s .05s cubic-bezier(.2,.9,.25,1) forwards}
#cag b{position:relative;display:block;font-weight:900;font-stretch:125%;font-size:min(14.5vw,26vh);line-height:.9;letter-spacing:-.035em;color:#e5222c;white-space:nowrap;animation:cagL .42s cubic-bezier(.16,1.1,.3,1) both}#cag.ca b{font-size:min(9vw,20vh);color:#ffbf1f}
#cag span{position:relative;display:block;margin-top:1.2vh;font-weight:650;font-size:clamp(16px,2.9vh,28px);line-height:1.25;animation:cagS .4s .45s both}#cag em{display:block;font-style:normal;font-weight:500;opacity:.72;font-size:.78em}
#cag .bo{position:absolute;left:0;right:0;bottom:max(5.5vh,env(safe-area-inset-bottom));display:flex;gap:12px;justify-content:center;flex-wrap:wrap;padding:0 16px;animation:cagS .35s .95s both}#cag .bo button{pointer-events:auto;border:0;border-radius:3px;min-height:52px;padding:0 26px;font:700 19px/1 Saira,"Barlow Condensed",sans-serif;font-stretch:96%;background:#0b0d12c9;color:#f3f0e8;cursor:pointer;display:flex;align-items:center;gap:12px}#cag .bo button:hover{background:#2a303a}#cag .bo .am{background:#ffbf1f;color:#0d1115}#cag .bo .am:hover{background:#ffd35a}#cag kbd{background:#ffffff26!important;color:inherit!important;font-size:13px!important}#cag .am kbd{background:#0d111526!important}
.mov #cag .bo button{min-height:46px;padding:0 18px;font-size:16px}.mov #cag .bo{gap:9px}
@keyframes cagF{to{transform:none}}@keyframes cagL{0%{transform:scale(1.9);opacity:0;filter:blur(9px)}55%{transform:scale(.97);opacity:1;filter:none}100%{transform:none}}@keyframes cagS{from{opacity:0;transform:translateY(9px)}}
@media(prefers-reduced-motion:reduce){#cag *{animation-duration:.01s!important}}</style>`);
const e=document.createElement('div');e.id='cag';e.hidden=true;document.body.append(e);let t0=0;
// o: {t título, s motivo, d remate, ca, lento, b:[[texto, tecla, código, función, principal]]}
C.va=o=>{C.on=o;t0=performance.now();e.className=o.ca?'ca':'';e.innerHTML='<div class="fr"><b>'+esc_(o.t)+'</b><span>'+esc_(o.s||'')+(o.d?'<em>'+esc_(o.d)+'</em>':'')+'</span></div><div class="bo">'+o.b.map((q,i)=>'<button data-i="'+i+'" class="'+(q[4]?'am':'')+'">'+esc_(q[0])+(MOV?'':'<kbd>'+q[1]+'</kbd>')+'</button>').join('')+'</div>';e.hidden=true;void e.offsetWidth;e.hidden=false;document.body.classList.add('gris');C.len=o.lento?.32:1;if(o.lento)setTimeout(()=>C.len=1,1150);document.exitPointerLock?.();window.SND&&(SND.toca('explosion-distant',.5),SND.toca('hit-heavy',.3))};
C.fuera=()=>{if(!C.on)return;C.on=null;C.len=1;e.hidden=true;document.body.classList.remove('gris')};
const usa=i=>{const o=C.on,q=o&&o.b[i];if(!q||performance.now()-t0<700)return;window.SND&&SND.toca('bip',.25);q[3]()};
e.addEventListener('click',v=>{const b=v.target.closest('button');if(b){v.stopPropagation();usa(+b.dataset.i)}});e.addEventListener('pointerdown',v=>{if(v.target.closest('button'))v.stopPropagation()});
addEventListener('keydown',v=>{if(!C.on||v.code==='Escape'||v.code==='Tab')return;v.stopImmediatePropagation();v.preventDefault();if(v.repeat)return;const i=C.on.b.findIndex(q=>q[2].includes(v.code));if(i>=0)usa(i)},true);
document.addEventListener('pointerlockchange',v=>{if(C.on&&!document.pointerLockElement)v.stopImmediatePropagation()},true);
{const f=window.ESCT;window.ESCT=t=>(f?f(t):1)*C.len}
// se va al menú principal con el personaje ya parado afuera
C.menu=()=>{pausa();window.INI&&INI.va&&INI.va('casa')}}
