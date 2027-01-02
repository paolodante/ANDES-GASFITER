// Cerros secos de Santiago: peñascos, quiscos y pircas de piedra suelta
if(typeof CERRO!=='undefined'){
const une=L=>{const P=[],N=[],U=[];for(const g0 of L){const g=g0.index?g0.toNonIndexed():g0;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array)}for(let i=0;i<P.length/3;i++)U.push(0,0);const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));return G};
const peña=s=>{const R=azar(s),L=[];for(let j=0;j<(GB?1:3);j++){const g=new T.IcosahedronGeometry(1,j||GB?0:1),a=g.attributes.position,e=j?.3+R()*.3:1,o=[j?(R()-.5)*2.4:0,j?-.1:0,j?(R()-.5)*2.4:0],K=new Map;for(let i=0;i<a.count;i++){const q=[a.getX(i),a.getY(i),a.getZ(i)].map(v=>v.toFixed(2)).join();let k=K.get(q);if(!k)K.set(q,k=.72+R()*.5);a.setXYZ(i,a.getX(i)*k*e+o[0],a.getY(i)*k*e*.72+o[1],a.getZ(i)*k*e+o[2])}g.computeVertexNormals();L.push(g)}return une(L)};
const quisco=s=>{const R=azar(s),L=[],n=GB?3:6;for(let i=0;i<n;i++){const a=i/n*6.28+R(),d=i?.16+R()*.2:0,h=(i?.45+R()*.45:1),r=.085+R()*.03,g=new T.CylinderGeometry(r*.55,r,h,GB?5:7,1),t=new T.SphereGeometry(r*.56,GB?5:7,3,0,6.2832,0,1.57);g.translate(Math.sin(a)*d,h/2,Math.cos(a)*d);t.translate(Math.sin(a)*d,h,Math.cos(a)*d);L.push(g,t)}return une(L)};
const PE=[peña(5),peña(9)],QU=[quisco(3),quisco(8)],MP=new T.MeshLambertMaterial({color:0xffffff}),MQ=new T.MeshLambertMaterial({color:0xffffff});for(const m of[MP,MQ])if('roughness'in m)m.roughness=.95;
window.CERROS=(S,p,ix,R)=>{const K=siembra(S,p,ix,GB?2600:520,GB?40:420,R),Q=siembra(S,p,ix,GB?2400:420,GB?40:460,R),A=[],B=[];
 for(const l of K){if(Math.hypot(l[0],l[2])<340||window.SC&&SC.parque(l[0],l[2]))continue;const q=CERRO(l[0],l[2]);if(R()<.10+.9*q.r)A.push(l)}
 for(const l of Q){if(Math.hypot(l[0],l[2])<340||window.SC&&SC.parque(l[0],l[2]))continue;const q=CERRO(l[0],l[2]);if(q.n<-.05&&q.pe>.012&&q.v<.5&&nce(l[0]+900,l[2],38)>.42)B.push(l)}
 if(A.length)planta(S,A,PE[A.length%2],MP,([x,y,z])=>{const s=.35+R()*R()*R()*2.3;return[x,y-s*.12,z,s,s*(.7+R()*.5),R()*6.28,pick2(['#6f6455','#7a6d5c','#64594c','#857765'],R)]});
 if(B.length)planta(S,B,QU[B.length%2],MQ,([x,y,z])=>{const s=1.1+R()*1.5;return[x,y-.06,z,s*(.9+R()*.3),s,R()*6.28,pick2(['#55632f','#606d38','#4c592c','#6a7342'],R)]})};
}
