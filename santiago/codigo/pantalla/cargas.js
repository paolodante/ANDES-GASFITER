// Cuando viajas lejos y hay que esperar que cargue el barrio, sale una escena con consejos en vez de quedarse pegado.
{let q=null;const n=nace;nace=function(x,z){const d=Math.hypot(x-yo.x,z-yo.z);n(x,z);if(!window.CGVA||GRAF==='90'||!jug||vuela||d<300||calz(yo.x,yo.z)!==5||$('cg')||MI.on||window.ESCENA&&ESCENA.on)return;const c=window.CANA&&CANA.on&&CANA.on.f==='v';CGVA(c?7:window.CARGAK!==undefined?CARGAK:[0,1,2,3,4,5,6][Math.floor(Math.random()*7)]);window.CARGAK=undefined;q={t:performance.now(),c};for(const k in tec)tec[k]=false};
const m=mundoPaso;mundoPaso=function(dt,t){m(dt,t);if(!q)return;const s=(performance.now()-q.t)/1000,o=window.CANA&&CANA.on;if(s>1.7&&(calz(yo.x,yo.z)!==5&&!yo.pend&&!(o&&o.f==='v')||window.ESCENA&&ESCENA.on)||s>16){q=null;CGLISTO()}}}

// lo tapado por edificios no se dibuja
try{window.TAPA&&TAPA.ini()}catch(e){console.error(e);TAPA.on=0}
