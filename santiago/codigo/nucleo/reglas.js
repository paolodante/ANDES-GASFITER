// Precios, pagos y topes. Lo usan el juego y el servidor: cambiar acá cambia los dos.
(function(r){const R={
 nivel:xp=>Math.floor(Math.pow(Math.max(0,xp)/90,1/1.55))+1,xpDe:n=>Math.ceil(90*Math.pow(n-1,1.55)),
 // motivo: [máximo de plata por vez, máximo de xp, segundos mínimos entre una y otra]
 topes:{reparto:[90000,400,45],taxi:[42000,220,18],encargo:[190000,500,40],servicio:[130000,320,40],carrera:[320000,700,40],cobranza:[70000,260,20],fuga:[900000,900,25],zona:[260000,900,60],calle:[32000,120,.4],recompensa:[62000,300,12],album:[60000,400,.2],camino:[1500000,3000,.4],contrato:[260000,900,1],caja:[4e7,300,.4]},
 casas:[{n:'PIEZA EN RENCA',x:-5350,z:-4700,p:0,v:100},{n:'DEPTO ESTACIÓN CENTRAL',x:-3050,z:900,p:450000,v:115},{n:'CASA EN QUINTA NORMAL',x:-4700,z:-900,p:1200000,v:130},{n:'LOFT BARRIO YUNGAY',x:-2600,z:-100,p:3500000,v:150},{n:'DEPTO EN BELLAVISTA',x:700,z:-930,p:9000000,v:175},{n:'PENTHOUSE EN LASTARRIA',x:330,z:-300,p:30000000,v:220}],
 negocios:[{n:'CARRITO DE SOPAIPILLAS',x:-700,z:150,p:60000,g:900},{n:'PUESTO EN LA FERIA',x:-5700,z:-4500,p:140000,g:1900},{n:'ALMACÉN DE BARRIO',x:-8300,z:-1900,p:320000,g:3900},{n:'BOTILLERÍA',x:-4400,z:-1500,p:700000,g:7600},{n:'LAVADO DE AUTOS',x:-2000,z:1900,p:1300000,g:13000},{n:'PELUQUERÍA URBANA',x:-1000,z:-600,p:2200000,g:20000},{n:'FLOTA DE COLECTIVOS',x:-1300,z:-1900,p:4500000,g:38000},{n:'LOCAL EN MEIGGS',x:-3000,z:1250,p:8500000,g:65000},{n:'DISCO EN EL BELLA',x:560,z:-800,p:18000000,g:125000},{n:'EDIFICIO EN LA ALAMEDA',x:-1500,z:330,p:60000000,g:360000}],
 cajaTope:180,// minutos que junta la caja sin que la cobres
 mejoraNeg:(p,l)=>Math.round(p*.55*Math.pow(1.7,l-1)/1000)*1000,rinde:(g,l)=>Math.round(g*Math.pow(1.62,l-1)),
 taller:{motor:l=>45000*Math.pow(2.3,l)|0,agarre:l=>30000*Math.pow(2.2,l)|0,blindaje:l=>38000*Math.pow(2.2,l)|0,color:()=>12000,neo:()=>15000,reparar:()=>6000},
 cosas:{bate:25000,manopla:90000,chaleco:40000},
 zonaMin:4500};
if(typeof module!=='undefined')module.exports=R;else r.REG=R})(typeof window!=='undefined'?window:globalThis);

// Ajustes de la persona y reloj común: los semáforos y el metro van iguales para todos
const AJ=Object.assign({s:1,i:0,v:1,q:'auto'},(()=>{try{return JSON.parse(localStorage.getItem('santiago-ajustes')||'{}')}catch{return{}}})()),TOFF=Date.now()%864e5-performance.now();
{const N=window.AudioContext||window.webkitAudioContext;if(N){const C=class extends N{constructor(...a){super(...a);try{const g=this.createGain();g.connect(this.destination);g.gain.value=AJ.v;Object.defineProperty(this,'destination',{value:g});AJ.g=g}catch{}}};window.AudioContext=C}}
