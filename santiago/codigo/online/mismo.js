// Lo que le pasa al mundo le pasa a todos: postes, árboles, vitrinas, basureros, autos estacionados, kioscos y explosiones.
// Cada cambio se avisa altiro, y además se repasa de a poco la lista completa, así el que entra después también lo ve.
window.MUN={imp:0};{const M=MUN,JS=()=>RED&&RED.JUG?[...RED.JUG.values()].filter(j=>j.pe&&j.q):[],PU=o=>RED&&RED.pres&&RED.pres(o),r2=v=>Math.round(v*100)/100,EV=[],PS=new Map;let nE=Date.now()%1e9,suc=0,tE=0,tR=0,pag=0,tA=0,avU='';
const DUR={p:480,a:480,s:480,k:480,v:480,e:300,c:360,o:480},NA={p:5,a:4,s:4,k:4,v:4,e:2,c:4,q:4,r:1,b:2,u:2,o:4},cu=(x,z)=>CUA[Math.floor(x/LADO)+'_'+Math.floor(z/LADO)],ky=(t,a)=>t==='c'?'c'+a[0]:t+Math.round(a[0]*2)+','+Math.round(a[1]*2);
const anota=(t,a)=>{// deja escrito lo que no se arregla solo
 if(t==='c'||t==='r'){const k='c'+a[0];if(t==='r')PS.set(k,{t:'c',a:[a[0],1,0,0],f:Date.now()});return}if(t==='q'){PS.set('c'+a[0],{t:'c',a:[a[0],0,a[1],a[2]],f:Date.now()});return}if(!DUR[t])return;PS.set(ky(t,a),{t,a,f:Date.now()});if(PS.size>140)PS.delete(PS.keys().next().value)};
M.di=(t,...a)=>{if(M.imp)return;a=a.map(v=>typeof v==='number'?r2(v):v);anota(t,a);if(!RED||!RED.sala)return;EV.push([++nE,t,Date.now(),...a]);if(EV.length>40)EV.shift();suc=1};
M.rota=(k)=>{if(k)PS.set('c'+k,{t:'c',a:[k,1,0,0],f:Date.now()})};// se hizo pedazos
const vale=(t,a)=>NA[t]===a.length&&a.every((v,i)=>(t==='c'||t==='q'||t==='r')&&!i?typeof v==='string'&&/^-?\d{1,6},-?\d{1,6}$/.test(v):Number.isFinite(v)&&Math.abs(v)<15e4);
const con=f=>{M.imp=1;try{f()}catch(e){PEG.e++;FALLAS.mismo=String(e).slice(0,90)}finally{M.imp=0}},ce=(x,z,r=260)=>Math.hypot(x-yo.x,z-yo.z)<r;
const AP={p:([x,z,dx,dz,f])=>{const p=ROMPE.cercaP&&ROMPE.cercaP(x,z,.7)[0];p&&ROMPE.bota(p,dx,dz,lim(f,0,60))},v:([x,z,vx,vz])=>ROMPE.locs&&ROMPE.locs(x,z,.3,(L,i)=>Math.hypot(L[i]-x,L[i+1]-z)<.3&&ROMPE.quiebra(L,i,vx,vz)),
 c:([k,vx,vy,vz])=>{const o=COSAS.TO.get(k);if(o&&!o.k_&&!(o.hT>reloj)){o.hT=reloj+300;COSAS.lanza(o,lim(vx,-60,60),lim(vy,-20,20),lim(vz,-60,60))}},q:([k,x,z,r])=>{const o=COSAS.TO.get(k);if(o&&!o.k_&&Math.hypot(o.x-x,o.z-z)<40){o.va=[x,z,r];o.vt=1}},r:([k])=>{const o=COSAS.TO.get(k);o&&!o.k_&&COSAS.revienta(o)},
 e:([x,z])=>quitaE(cu(x,z),x,z),b:([x,z])=>TIRO.boom(x,z,7,0,1),u:([x,z])=>PUESTOS.bu(x,z,2),a:a=>window.CHO&&CHO.arbol(...a),s:a=>window.CHO&&CHO.pieza('sem',...a),k:a=>window.CHO&&CHO.pieza('par',...a),o:a=>window.CHO&&CHO.kiosco(...a)};
const quitaE=(S,x,z)=>{if(!S||!S.est)return;const i=S.est.findIndex(e=>Math.hypot(e[0]-x,e[1]-z)<.8);if(i>=0){S.est.splice(i,1);estT=0}};
// al cargar una manzana, o al enterarse tarde: queda como está para los demás, sin repetir el choque
const QUI={p:([x,z],S)=>{const p=(S.pos||[]).find(p=>Math.hypot(p[0]-x,p[1]-z)<.7);if(p&&!p[6]){p[6]=1;ROMPE.corta&&S.g&&ROMPE.corta(S,p)}},e:([x,z],S)=>quitaE(S,x,z),a:(a)=>window.CHO&&CHO.arbol(...a,1),s:a=>window.CHO&&CHO.pieza('sem',...a,1),k:a=>window.CHO&&CHO.pieza('par',...a,1),o:a=>window.CHO&&CHO.kiosco(...a,1),v:a=>AP.v(a)};
const viejo=q=>Date.now()-q.f>DUR[q.t]*1e3;
const callado=q=>{if(q.t==='c'){const o=COSAS.TO.get(q.a[0]);o&&M.cosa(q.a[0],o);return}const S=cu(q.a[0],q.a[1]);if(S&&S.listo&&S.g&&QUI[q.t])con(()=>QUI[q.t](q.a,S))};
M.cosa=(k,o)=>{const q=PS.get('c'+k);if(!q||viejo(q)||!o)return;if(q.a[1])o.k_=1;else if(!o.on){o.x=q.a[2];o.z=q.a[3];o.y=H(o.x,o.z)+(calz(o.x,o.z)===0?.15:0);o.rx=o.rz=0}};
const lee=j=>{const ev=j.q.ev,rt=j.q.rt;if(Array.isArray(ev)){const n0=j.evN;let mx=n0||0;for(const e of ev.slice(-16)){if(!Array.isArray(e)||!Number.isFinite(e[0])||!NA[e[1]]||!Number.isFinite(e[2]))continue;if(e[0]>mx)mx=e[0];const a=e.slice(3);if(!vale(e[1],a)||n0!==undefined&&e[0]<=n0)continue;anota(e[1],a);if(e[1]==='c'||e[1]==='q'||e[1]==='r'||ce(a[0],a[1]))con(()=>AP[e[1]](a))}if(n0===undefined||mx!==n0)j.evN=mx}
 if(Array.isArray(rt)&&rt[0]!==j.rtN){j.rtN=rt[0];for(const e of(Array.isArray(rt[1])?rt[1]:[]).slice(0,12)){if(!Array.isArray(e)||!DUR[e[0]]||!Number.isFinite(e[1]))continue;const a=e.slice(2);if(!vale(e[0],a))continue;const k=ky(e[0],a),h=PS.get(k),f=Date.now()-lim(e[1],0,900)*1e3;if(h&&Date.now()-h.f<DUR[h.t]*1e3)continue;const q={t:e[0],a,f};if(viejo(q))continue;PS.set(k,q);callado(q)}}
 // volcado y abollado del auto del compa
 const av=j.q.av;if(j.A&&Array.isArray(av)&&av.length===2&&av.every(Number.isFinite)){j.A.vol=(j.A.vol||0)+(Math.atan2(Math.sin(av[0]/100-(j.A.vol||0)),Math.cos(av[0]/100-(j.A.vol||0))))*.3;if(Math.abs(j.A.vol)<.02)j.A.vol=0;j.A.da=lim(av[1],0,300)}else if(j.A&&j.A.vol)j.A.vol=0};
{const m=mundoPaso;mundoPaso=function(dt,t){m(dt,t);if(!jug)return;
 if(t>tA){tA=t+400;for(const q in CUA){const S=CUA[q];if(!S||!S.listo||!S.g||S.mun)continue;S.mun=1;for(const p of PS.values())if(p.t!=='c'&&!viejo(p)&&cu(p.a[0],p.a[1])===S)callado(p)}for(const[k,q]of PS)if(viejo(q))PS.delete(k)}
 for(const o of COSAS.TO.values())if(o&&o.vt){if(o.k_){o.vt=0;continue}const[x,z,r]=o.va,k=Math.min(1,dt*7);o.on=0;o.x+=(x-o.x)*k;o.z+=(z-o.z)*k;o.ry+=Math.atan2(Math.sin(r-o.ry),Math.cos(r-o.ry))*k;o.y=H(o.x,o.z)+(calz(o.x,o.z)===0?.15:0);if(Math.hypot(x-o.x,z-o.z)<.03)o.vt=0}
 if(!RED||!RED.sala||HIS.on)return;const L=JS();for(const j of L)lee(j);if(!L.length)return;const a=Date.now();
 if(t>tE&&(suc||EV.length&&a-EV[0][2]>12e3)){tE=t+90;suc=0;while(EV.length&&a-EV[0][2]>12e3)EV.shift();PU({ev:EV.length?EV.slice(-16):null})}
 if(t>tR){tR=t+900;const P=[...PS.values()];if(P.length){pag=pag*10>=P.length?0:pag;PU({rt:[a%1e9,P.slice(pag*10,pag*10+10).map(q=>[q.t,Math.round((a-q.f)/1e3),...q.a])]});pag++}}
 const A=yo.au,v=A?[Math.round(Math.atan2(Math.sin(A.vol||0),Math.cos(A.vol||0))*100),Math.round(A.da||0)]:null,s=String(v);if(s!==avU){avU=s;PU({av:v})}}}
Object.assign(M,{EV,PS})}
