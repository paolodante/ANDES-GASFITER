// Que no baje de 50: aprende qué frena a este equipo. Prueba bajar un poco la nitidez (tarjeta) o la gente y la distancia (procesador), mide si sirvió, y si no sirvió lo devuelve y prueba lo otro.
window.RITMO={on:1,cpu:0,ms:0,lim:''};{const R=RITMO,now=()=>performance.now(),EX=typeof REAL!=='undefined'&&REAL.on&&!GB,HD=(devicePixelRatio||1)>=1.5,lee=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
// lo que le cuesta al procesador armar cada cuadro
{const c=ciclo;ciclo=function(t){const a=now();c(t);const d=now()-a;if(d<130)R.cpu+=(d-R.cpu)*.06}}
if(!MOV&&window.FLU&&EX){const F=window.FLU,
// tarjeta: nitidez por dentro, nitidez del cuadro, efectos, sombra
G=R.G=HD?[[.74,1,0,2048],[.62,1,1,2048],[.54,1,1,2048],[.48,1,2,1024],[.44,1,2,1024],[.42,.92,2,1024],[.42,.84,3,1024],[.42,.76,3,512],[.42,.68,4,512]]:[[1,1,0,2048],[.84,1,1,2048],[.72,1,1,2048],[.62,1,2,1024],[.54,1,2,1024],[.5,.92,3,1024],[.5,.82,3,512],[.5,.72,4,512]],
// procesador: cuánta gente y autos, y hasta dónde se carga la ciudad
C=R.C=[[1,720],[.9,660],[.78,590],[.66,520],[.54,450],[.44,380],[.35,330]];let gm=G.length-1,cm=C.length-1,al=0,g=2,c=1,su=0,n=0,t0=0,mal=0,bien=0,esp=14,pr=null,sal=0;const bl={g:0,c:0,a:0},du={g:45,c:45,a:45};
{const q=lee('rit2');if(q&&Number.isFinite(q.g)&&Number.isFinite(q.c)){g=lim(q.g|0,0,G.length-1);c=lim(q.c|0,0,C.length-1);g=Math.max(0,g-1)}else{g=HD?1:2;c=0}}
const sm=q=>{if(sol.shadow.mapSize.x===q)return;sol.shadow.mapSize.set(q,q);if(sol.shadow.map){sol.shadow.map.dispose();sol.shadow.map=null}},guarda_=()=>{try{localStorage.setItem('rit2',JSON.stringify({g,c}))}catch{}};
const pon=(a,b)=>{g=lim(a,0,gm);c=lim(b,0,cm);const q=G[g],p=C[c];LUZ3.es=q[0];LUZ3.tur=g>0?1:0;nivel=al?Math.min(1,q[2]):q[2];sm(al?2048:q[3]);calidad=p[0];RCAR=p[1];if(ren.escala)ren.escala(q[1]);tam();su=n=0;sal=now()+450};
const PI_=HD?4:5,baja=(k,m)=>{const s=m>29?2:1,G0=g,C0=c;if(k!=='c'&&g>=PI_&&m<30)return k==='a'?c<cm&&baja('c',m):false;if(k==='a'?g>=gm&&c>=cm:k==='g'?g>=gm:c>=cm)return false;pr={k,m,g:G0,c:C0,b:1};k==='a'?pon(g+s,c+s):k==='g'?pon(g+s,c):pon(g,c+s);return true};
const paso=(m,s)=>{R.ms=m;const t=now();
 if(pr){const p=pr;pr=null;if(p.b){const ga=(p.m-m)/p.m;if(ga<.03){pon(p.g,p.c);bl[p.k]=t+du[p.k]*1e3;du[p.k]=Math.min(300,du[p.k]*1.7);if(p.k==='a')return;const o=p.k==='g'?'c':'g';if(bl[o]<t)baja(o,p.m);else if(bl.a<t)baja('a',p.m);return}R.lim=p.k==='a'?'los dos':p.k==='g'?'tarjeta':'procesador';if(p.k==='a')bl.g=bl.c=0;du[p.k]=45;guarda_();return}
  p.n=(p.n||0)+1;if(m>19.4){pon(p.g,p.c);esp=Math.min(260,esp*1.9);bien=0;return}if(p.n<5){pr=p;return}esp=Math.max(9,esp*.72);guarda_();return}
 if(m>19.7){bien=0;mal+=s*(m>28?2.5:1);if(mal>1.5){mal=0;const a=R.cpu/m>.68?'c':'g',b=a==='g'?'c':'g';if(!(bl[a]<t&&baja(a,m))&&!(bl[b]<t&&baja(b,m))&&bl.a<t)baja('a',m)}}
 else{mal=Math.max(0,mal-s);if(m<17.5&&(g||c)){bien+=s;if(bien>esp){bien=0;const k=g/G.length>=c/C.length&&g?'g':c?'c':'g';pr={k,m,g,c,b:0};k==='g'?pon(g-1,c):pon(g,c-1)}}else bien=Math.max(0,bien-s*.5)}};
const f=(ms,t)=>{if(!jug||mapaAb||document.hidden||t<7000||now()<sal||SUBE.length>3||ENTRA.length>2||window.ESCENA&&ESCENA.on||window.CAG&&CAG.on){su=n=0;return}if(ms>120)return;if(!n)t0=now();su+=ms;n++;const s=(now()-t0)/1e3;if(n<36||s<.75)return;const m=su/n;su=n=0;R.on&&paso(m,s)};
window.FLU=Object.assign(f,F,{ms:0,ver:()=>[g,nivel,R.ms,esp,pr,c],pon:q=>{g=1;c=0;pon(g,c)}});R.ver=()=>({g,c,es:LUZ3.es,cpu:R.cpu,ms:R.ms,lim:R.lim,esp,pr});R.pon=pon;R.paso_=paso;
// Altos: todos los efectos y toda la distancia, pero la imagen igual se arma con el reescalado, que es lo que más ahorra
R.alto=()=>{al=1;gm=Math.min(HD?3:4,G.length-1);cm=2;if(ren.escala)ren.escala(1);pon(HD?1:2,0)};R.auto=()=>{al=0;gm=G.length-1;cm=C.length-1;pon(Math.max(1,g-1),Math.max(0,c-1))};
addEventListener('load',()=>{if(AJ.q==='auto')pon(g,c)});
R.txt=()=>' · '+(R.lim?'límite '+R.lim+' · ':'')+'nitidez '+Math.round(100*G[g][0]*G[g][1])+'% · carga '+c+' · cpu '+R.cpu.toFixed(1)+' ms';
{const p=pintaMenu;pintaMenu=function(){p();if(tabM!=='ajustes')return;const h=$('menc').querySelector('h2'),d='<div class="fi"><div><b>'+(R.ms?Math.round(1000/R.ms)+' FPS':'Midiendo tu equipo')+'</b><p>'+(R.lim?'Lo que más lo frena es '+(R.lim==='tarjeta'?'la tarjeta gráfica':R.lim==='los dos'?'la tarjeta y el procesador por igual':'el procesador')+'. ':'')+'Nitidez '+Math.round(100*G[g][0]*G[g][1])+'%, distancia '+C[c][1]+' m, procesador '+R.cpu.toFixed(1)+' ms por cuadro. '+(AJ.q==='auto'?'El juego se ajusta solo para no bajar de 50.':AJ.q==='a'?'En Altos se ajusta solo la nitidez, los efectos quedan todos.':'En este modo no se ajusta solo: ponlo en Automático.')+'</p></div></div>';h?h.insertAdjacentHTML('afterend',d):$('menc').insertAdjacentHTML('afterbegin',d)}}}
// en el teléfono y en los otros gráficos queda el ajuste de siempre
else R.txt=()=>' · cpu '+R.cpu.toFixed(1)+' ms'}
// mientras carga, la ciudad que va quedando detrás de la pantalla de carga se dibuja una de cada cinco veces: así carga antes
{const d=dibuja,b=document.getElementById('ir');let n=0;dibuja=function(){if(b&&b.disabled&&!jug&&!window.FUERZA&&++n%5)return;d()}}
