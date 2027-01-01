// Manejo más rico: el derrape se sostiene, no se va en trompo y te devuelve nitro; frenada que se siente, viento y vibración a fondo.
window.MAN2={};{const M=MAN2,an=a=>Math.atan2(Math.sin(a),Math.cos(a)),GR=/heli|avion|tanque/;let de=0,dT=0,pu=0,caF=0,caB=0,vi=null,vg=null,giU=0;
{const f=fisica;fisica=function(A,gas,st,hb,dt){if(A!==yo.au||GR.test(A.m)||MOTO[A.m])return f(A,gas,st,hb,dt);const v0=Math.hypot(A.vx,A.vz),av=A.vx*Math.sin(A.a)+A.vz*Math.cos(A.a),sl=v0>5?an(Math.atan2(A.vx,A.vz)-A.a):0;
 // medio giro: freno de mano con el volante a fondo a velocidad media
 if(hb&&Math.abs(st)>.6&&v0>7&&v0<19&&av>0&&!A.gU){A.gU=.55;A.wz-=Math.sign(st)*1.9}if(A.gU>0)A.gU-=dt;else A.gU=0;
 // ayuda: si la cola se pasa de unos 50 grados, el volante se abre solo para que no termines en trompo
 if(Math.abs(sl)>.85&&!hb&&av>0)st=mez(st,-Math.sign(sl)*(st===0?1:.55),.45);
 const g=f(A,gas,st,hb,dt),l=Math.abs(A.lat||0),v1=Math.hypot(A.vx,A.vz);
 // derrapando con gas no pierdes tanta velocidad
 if((A.der||0)>.25&&gas>0&&l>2.2&&v1>6&&v1<v0&&g<1){const k=1+(v0-v1)/Math.max(v1,.1)*.62;A.vx*=k;A.vz*=k}
 if((A.der||0)>.25&&l>2.6&&v1>7&&g<2.5){de+=dt;dT=.35;pu+=l*v1*dt*.9}else if(dT>0)dT-=dt;if(g>3.5&&de>0){if(de>1)VOL.chapa('Se perdió el derrape');de=pu=0;dT=0}
 if(de>0&&dT<=0){const p=Math.round(pu/5)*5;if(de>1.1&&p>90){const t=p>1100?'¡DERRAPE DE LOCOS!':p>600?'¡Derrapón!':p>280?'Buen derrape':'Derrape';VOL.chapa(t+' '+p);BASE.masNi&&BASE.masNi(Math.min(.45,p/1700));subeXP(Math.min(12,Math.round(p/90)))}de=pu=0}
 return g}}
const viento=v=>{try{const S=sonido();if(!S.c)return;if(!vi){vi=S.c.createBufferSource();vi.buffer=S.b;vi.loop=true;const q=S.c.createBiquadFilter();q.type='bandpass';q.Q.value=.5;vg=S.c.createGain();vg.gain.value=0;vi.connect(q).connect(vg).connect(S.c.destination);vi.start();vg.q=q}const k=lim((v-14)/34,0,1);vg.gain.setTargetAtTime(k*k*.11,S.c.currentTime,.15);vg.q.frequency.setTargetAtTime(380+k*900,S.c.currentTime,.2)}catch{}};
{const c=camara;let v0=0;camara=function(dt){c(dt);const A=yo.au;if(!A||!jug||mapaAb||GR.test(A.m)){if(vg)viento(0);v0=0;return}const v=Math.hypot(A.vx,A.vz),ac=lim((v-v0)/Math.max(dt,.001),-26,16);v0=v;
 // al frenar la cámara se va adelante y baja la nariz; al acelerar se queda atrás
 caF+=(lim(-ac*.022,-.32,.5)-caF)*Math.min(1,dt*5);caB+=(lim(-ac*.0014,-.014,.03)-caB)*Math.min(1,dt*6);cam.position.x+=A.dx*caF;cam.position.z+=A.dz*caF;cam.rotation.x-=caB;
 const k=lim((v-22)/30,0,1)+((A.da||0)>90?.3*lim(v/9-.3,0,1):0);if(k>0){const t=reloj;cam.position.x+=Math.sin(t/17)*.012*k;cam.position.y+=Math.sin(t/13)*.016*k;cam.rotation.z+=Math.sin(t/41)*.0026*k}
 // en el derrape se ladea para mostrar hacia dónde va el auto
 const l=lim((A.lat||0)/14,-1,1)*(A.der||0);cam.rotation.z+=(M.la=(M.la||0)+(l*.055-(M.la||0))*Math.min(1,dt*4));viento(v)}}}
