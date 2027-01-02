// Cuerpo con 33 huesos para ti: columna que se dobla, hombros que suben, cuello, muñecas, dedos y punta del pie.
// El movimiento sigue saliendo de los 13 de siempre; acá se reparte como en una persona y las manos llegan justo donde tienen que llegar.
window.ESQ={on:true,ma:[null,null],de:[.32,.32],gi:[0,0]};{const Z=ESQ,V=()=>new T.Vector3,Q=()=>new T.Quaternion,MI_=new T.Matrix4,M=Array.from({length:13},()=>new T.Matrix4),p=Array.from({length:13},V),q=Array.from({length:13},Q),q2=Q(),q3=Q(),e=new T.Euler,a=V(),b=V(),c=V(),d=V(),n=V(),s=V(),u1=new T.Vector3(1,1,1),su=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const D={},ped={},baja=k=>{if(ped[k])return;ped[k]=1;fetch('gente/'+k+'.e.bin').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(x=>{const h=JSON.parse(new TextDecoder().decode(new Uint8Array(x,0,1536)));D[k]={j:h.j.map(v=>new T.Vector3(...v)),I:new Uint8Array(x,1536,h.n*4),W:new Uint8Array(x,1536+h.n*4,h.n*4)}}).catch(v=>{FALLAS.esqueleto=k+' '+v})};
const viste33=(v,k)=>{const E=D[k],g0=v.geometry,n=g0.attributes.position.count;if(E.I.length!==n*4){v.e33=-1;return}const g=new T.BufferGeometry;for(const q of['position','normal','uv','hug'])if(g0.attributes[q])g.setAttribute(q,g0.attributes[q]);g.setIndex(g0.index);g.setAttribute('skinIndex',new T.BufferAttribute(E.I,4));g.setAttribute('skinWeight',new T.BufferAttribute(E.W,4,true));v.geometry=g;
 const B=E.j.map(()=>{const o=new T.Bone;o.matrixAutoUpdate=false;yo.g.add(o);return o}),inv=E.j.map(j=>new T.Matrix4().makeTranslation(-j.x,-j.y,-j.z));if(v.hb)for(const o of v.hb)yo.g.remove(o);v.hb=B;v.hj=E.j;v.bind(new T.Skeleton(B,inv),new T.Matrix4);v.e33=1;Z.v=v};
// dos tramos que llegan a un punto, con el codo hacia donde ya iba
const llega=(A,T_,codo,l1,l2,oc,of)=>{a.copy(T_).sub(A);let L=a.length();const mx=(l1+l2)*.999;if(L>mx){a.multiplyScalar(mx/L);L=mx}if(L<.02)L=.02;b.copy(a).divideScalar(L);const co=lim((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1),si=Math.sqrt(1-co*co);n.copy(codo).sub(A);n.addScaledVector(b,-n.dot(b));if(n.lengthSq()<1e-7)n.set(0,0,-1).addScaledVector(b,b.z);n.normalize();oc.copy(A).addScaledVector(b,l1*co).addScaledVector(n,l1*si);of.copy(A).addScaledVector(b,L)};
const AB=new T.Vector3(0,-1,0),hacia=(q0,dir,out)=>{d.copy(AB).applyQuaternion(q0);q3.setFromUnitVectors(d,dir);return out.copy(q3).multiply(q0)};
const pon=(o,j,P,R,S)=>{o.matrix.compose(P,R,S||u1);o.matrixWorldNeedsUpdate=true};
let t0=0,ace=0,v0=0,res=0;const hs=[V(),V()],cs=[V(),V()],ms=[V(),V()],lag=[Q(),Q()],dg=[.32,.32],gp=V();let ok=0;
Z.paso=()=>{const B=yo.hue;if(!B||!B[12]||CREA.ui||!Z.on)return;const v=Z.v&&Z.v.parent===yo.g?Z.v:yo.g.children.find(o=>o.isSkinnedMesh);if(!v||!v.cu)return;if(v.e33===undefined||v.k33!==v.cu){if(!D[v.cu]){baja(v.cu);return}v.k33=v.cu;viste33(v,v.cu)}if(v.e33!==1)return;
 const J=v.hj,E=v.hb,t=performance.now();let dt=(t-t0)/1000;if(!(dt>0)||dt>.2)dt=.016;t0=t;yo.g.updateMatrixWorld(true);MI_.copy(yo.g.matrixWorld).invert();for(let i=0;i<13;i++){M[i].multiplyMatrices(MI_,B[i].matrixWorld);M[i].decompose(p[i],q[i],s)}
 const vel=yo.au?0:yo.v||0;ace+=((vel-v0)/dt-ace)*Math.min(1,dt*7);v0=vel;res+=dt*(1.5+Math.min(vel,8)*.55);const re=Math.sin(res)*(.006+Math.min(.008,vel*.0012));
 // un punto del cuerpo en descanso llevado por uno de los 13
 const en=(i,x,y,z,o)=>o.set(x-HU_(i,0),y-HU_(i,1),z-HU_(i,2)).applyQuaternion(q[i]).add(p[i]);
 pon(E[0],0,en(0,J[0].x,J[0].y,J[0].z,a),q[0]);
 // columna: la mitad del giro en la cintura
 q2.copy(q[0]).slerp(q[1],.52);en(0,J[1].x,J[1].y,J[1].z,a);en(1,J[1].x,J[1].y,J[1].z,b);pon(E[1],1,a.lerp(b,.5),q2);
 en(1,J[2].x,J[2].y,J[2].z,a);s.set(1+re*.6,1+re*.3,1+re*1.6);pon(E[2],2,a,q[1],s);
 // cuello y cabeza
 q2.copy(q[1]).slerp(q[2],.45);en(1,J[3].x,J[3].y,J[3].z,a);en(2,J[3].x,J[3].y,J[3].z,b);pon(E[3],3,a.lerp(b,.35),q2);en(2,J[4].x,J[4].y,J[4].z,a);pon(E[4],4,a,q[2]);
 for(let k=0;k<2;k++){const o=5+k*4,i=7+k*2,sg=k?1:-1,jh=J[o+1],jm=J[o+3],l1=J[o+1].y-J[o+2].y,l2=J[o+2].y-J[o+3].y;
  // brazo en el marco del pecho: cuánto sube y cuánto va adelante
  q3.copy(q[1]).invert();d.copy(AB).applyQuaternion(q[i]).applyQuaternion(q3);const sube=su((d.y+.55)/1.45),ade=d.z*(1-Math.abs(d.y)*.35),afu=d.x*sg;
  e.set(0,-sg*(ade*.26-Math.max(0,-ade)*.05),sg*(sube*(.44+.1*Math.max(0,afu))-.03+re*1.2),'ZYX');q2.setFromEuler(e);if(Z.enc)q2.premultiply(q3.setFromEuler(e.set(0,0,sg*Z.enc)));q2.premultiply(q[1]);
  en(1,J[o].x,J[o].y,J[o].z,a);pon(E[o],o,a,q2);hs[k].copy(jh).sub(J[o]).applyQuaternion(q2).add(a);
  // la mano queda donde la dejó el movimiento, o donde se está agarrando
  en(i+1,jm.x,jm.y,jm.z,ms[k]);en(i,J[o+2].x,J[o+2].y,J[o+2].z,cs[k]);const ag=Z.ma[k];if(ag){gp.copy(ag.p).applyMatrix4(MI_);ms[k].lerp(gp,su(ag.w));if(ag.c){gp.copy(ag.c).applyMatrix4(MI_);cs[k].lerp(gp,su(ag.w))}}
  const P2=c,P3=ms[k];gp.copy(ms[k]);llega(hs[k],gp,cs[k],l1,l2,P2,P3);
  b.copy(P2).sub(hs[k]).normalize();hacia(q[i],b,q2);pon(E[o+1],o+1,hs[k],q2);b.copy(P3).sub(P2).normalize();hacia(q[i+1],b,q2);pon(E[o+2],o+2,P2,q2);
  // muñeca: sigue al antebrazo con un pelo de atraso; agarrada, mira a la pared
  if(ag&&ag.q){q3.setFromRotationMatrix(MI_).multiply(ag.q);q2.slerp(q3,su(ag.w))}else if(!ok||dt>.15)lag[k].copy(q2);else{lag[k].slerp(q2,1-Math.exp(-dt*26));const an=lag[k].angleTo(q2);if(an>.5)lag[k].slerp(q2,1-.5/an);q2.copy(lag[k])}
  pon(E[o+3],o+3,P3,q2);
  // dedos
  dg[k]+=((ag&&ag.d!==undefined?ag.d:Z.de[k])-dg[k])*Math.min(1,dt*14);const f=dg[k],h0=21+6*k;for(let j=0;j<3;j++){const r1=h0+j*2,r2=r1+1;q3.copy(q2);a.copy(J[r1]).sub(jm).applyQuaternion(q2).add(P3);const pu=j===0;e.set(pu?-.25*f:0,pu?-sg*-.5*f:0,-sg*(pu?.55*f:(j===1?1.15:1.35)*f),'XYZ');q3.multiply(lag2.setFromEuler(e));pon(E[r1],r1,a,q3);b.copy(J[r2]).sub(J[r1]).applyQuaternion(q3).add(a);e.set(0,0,-sg*(pu?.75:1.45)*f);q3.multiply(lag2.setFromEuler(e));pon(E[r2],r2,b,q3)}}
 for(let k=0;k<2;k++){const o=13+k*4,i=3+k*2,f=11+k;en(i,J[o].x,J[o].y,J[o].z,a);pon(E[o],o,a,q[i]);en(i+1,J[o+1].x,J[o+1].y,J[o+1].z,a);pon(E[o+1],o+1,a,q[i+1]);en(f,J[o+2].x,J[o+2].y,J[o+2].z,a);pon(E[o+2],o+2,a,q[f]);
  // la punta se dobla al empujar: el talón sube y los dedos quedan en el piso
  b.set(0,0,1).applyQuaternion(q[f]);const ca=Math.asin(lim(-b.y,-1,1));en(f,J[o+3].x,J[o+3].y,J[o+3].z,c);const ce=1-su((c.y-.04)/.14);Z.gi[k]+=(lim(ca,0,.95)*ce-Z.gi[k])*Math.min(1,dt*22);q2.copy(q[f]).multiply(lag2.setFromEuler(e.set(-Z.gi[k],0,0)));pon(E[o+3],o+3,c,q2)}
 ok=1};const lag2=Q();
// descanso de los 13 en el cuerpo
const xh=()=>Math.abs(Z.v?Z.v.hj[6].x:.187),HU_=(i,c)=>c===0&&i>6&&i<11?Math.sign(HUE[i][0])*xh():HUE[i][c];
// qué hacen las manos: sueltas, puño, arma, volante, colgando
const manos=()=>{const la=TIRO.act();let i=.34,d_=.34;if(yo.au)i=d_=.82;else if(TIRO.cai())i=d_=.22;else{const ar=la!=='puno'&&TIRO.lista;if(ar){i=.72;if(/^(esc|rif|fra|coh|mini|ak|sub)$/.test(la)&&TIRO.ver().ap>.05)d_=.66}if(yo.gpe||yo.gol>0||PELEA_())i=d_=1;if(!yo.suelo&&!yo.m&&!yo.tren)i=ar?i:.10,d_=.10;if(yo.v>6&&yo.suelo&&!ar)i=d_=.62;if(window.CELU&&CELU.on)d_=.6}Z.de[0]=i;Z.de[1]=d_},PELEA_=()=>{for(const G of GEN)if(G.es==='pelea'&&!G.ci&&alYo(G)<6)return 1;return 0};
{const d0=yo.dobla;let n=0;yo.dobla=function(){d0&&d0();if(yo.g.visible&&!vuela)try{if(n++%6===0)manos();Z.paso()}catch(x){if(!FALLAS.esq)FALLAS.esq=String(x.stack||x).slice(0,200)}}}
}
