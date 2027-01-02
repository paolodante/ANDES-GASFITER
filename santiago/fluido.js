// Más cuadros por segundo: las sombras de lo que no se mueve se guardan y solo se redibujan autos y gente encima. Solo computador.
window.FLUIDO={on:1,es:0,di:0};if(!GB&&!MOV&&REAL.on&&ren.capabilities.isWebGL2){const F=FLUIDO,R=ren.shadowMap,gl=ren.getContext(),W=sol.shadow;
let SM=null,DM=null,sucio=1,hQ='',kS='',tH=0;const C=new WeakMap,ES=[],DY=[];
// firma de algo que cuelga directo de la escena: si no cambia en un rato, es fijo
const firma=o=>{if(o.isInstancedMesh)return o.instanceMatrix.version*64+o.count;if(o.children.length)return NaN;const e=o.matrixWorld.elements;return e[0]*3.1+e[2]*7.7+e[5]*1.3+e[12]*13.7+e[13]*5.9+e[14]};
const grupos=()=>{const s=new Map;for(const q in CUA)if(CUA[q].g)s.set(CUA[q].g,CUA[q].listo?1:0);for(const g of GRUPOS)if(g[0])s.set(g[0],1);return s};
const ordena=t=>{const G=grupos();let h=17;ES.length=DY.length=0;for(const o of esc.children){if(!o.visible||o.isLight||o.esLote)continue;const g=G.get(o);if(g!==undefined){ES.push(o);if(g){const L=o.children;for(let i=0;i<L.length;i++){const q=L[i];if(!q.castShadow||!q.visible)continue;h=(h*31+q.id*7+(q.isInstancedMesh?q.count*3+q.instanceMatrix.version*13:1))|0}}continue}
  if(!o.isMesh&&!o.children.length)continue;if(o.isMesh&&!o.children.length&&!o.castShadow)continue;let c=C.get(o);if(!c)C.set(o,c={f:NaN,n:0,e:0,m:0});const f=firma(o);if(f===c.f)c.n++;else{c.f=f;if(c.e){c.e=0;c.m++}c.n=0}
  if(!c.e&&c.n>4+Math.min(c.m,8)*2&&f===f){c.e=1}if(c.e){ES.push(o);h=(h*31+o.id*7+(o.isInstancedMesh?o.count*3+o.instanceMatrix.version*13:1))|0}else DY.push(o)}
 if(h!==hQ){hQ=h;sucio=1}};
const fb=t=>ren.properties.get(t).__webglFramebuffer,copia=()=>{const a=fb(SM),b=fb(DM);if(!a||!b)return false;gl.bindFramebuffer(gl.READ_FRAMEBUFFER,a);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,b);gl.blitFramebuffer(0,0,SM.width,SM.height,0,0,DM.width,DM.height,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,b);return true};
const SI={test:()=>false},hace=(L,c,l)=>{W.needsUpdate=true;R.needsUpdate=true;o1.call(R,l,{visible:true,layers:SI,children:L},c)};
const o1=R.render;R.render=function(l,s,c){if(!F.on||s!==esc||sub||!l.includes(sol)||!(W.needsUpdate||W.autoUpdate)||!R.autoUpdate&&!R.needsUpdate)return o1.call(R,l,s,c);
 W.needsUpdate=false;const au=W.autoUpdate,ra=R.autoUpdate;W.autoUpdate=false;o1.call(R,l,s,c);const S=[sol],z=W.mapSize.x;if(SM&&SM.width!==z){SM.dispose();SM=null;sucio=1}if(DM&&DM!==W.map){DM=null;sucio=1}if(W.map&&!DM&&W.map.width===z)DM=W.map;
 const P=sol.position,Q=sol.target.position,k=(P.x-Q.x).toFixed(1)+(P.y-Q.y).toFixed(1)+Q.x.toFixed(2)+Q.y.toFixed(2)+Q.z.toFixed(2)+z;if(k!==kS){kS=k;sucio=1}
 R.autoUpdate=true;const cl=ren.clear;const vive=o=>o.parent===esc;try{if(sucio){sucio=0;T.SINLOTE=1;W.map=SM;try{hace(ES.filter(vive),c,S)}finally{T.SINLOTE=0}SM=W.map;W.map=DM;F.es++}
  if(!DM){hace([],c,S);DM=W.map}ren.clear=()=>{if(!copia())cl.call(ren)};hace(DY.filter(vive),c,S);F.di++}finally{ren.clear=cl;R.autoUpdate=ra;W.autoUpdate=au;R.needsUpdate=false;W.needsUpdate=false}};
{const d=dibuja;let n=0;dibuja=function(){if(F.on&&!sub&&++n%12===0)ordena();if(F.on&&!sub&&nivel<2)W.needsUpdate=true;d()}}
// una pieza que ya se botó de la tarjeta gráfica deja de hacer sombra; el resto sigue
F.limpia=c=>{let n=0;const S=[sol],W_=W.autoUpdate,ra=R.autoUpdate,mp=W.map;W.autoUpdate=false;R.autoUpdate=true;const va=q=>{try{hace([q],c,S);return 1}catch(e){return 0}};const E1=new Set(ES);for(const g of new Set([...ES,...DY,...esc.children])){if(g.parent!==esc||g.isLight||g.esLote)continue;T.SINLOTE=E1.has(g)?1:0;if(va(g))continue;if(!g.children.length){g.castShadow=false;n++;continue}g.traverse(q=>{if(q===g||!q.isMesh||!q.castShadow||!q.visible)return;if(!va(q)){q.castShadow=false;n++}})}T.SINLOTE=0;W.autoUpdate=W_;R.autoUpdate=ra;sucio=1;SM=DM=null;return n};
// se apaga solo si algo falla
{const r=R.render;R.render=function(l,s,c){if(!F.on)return r.call(R,l,s,c);try{return r.call(R,l,s,c)}catch(e){T.SINLOTE=0;F.fa=(F.fa||0)+1;const n=F.fa<12?F.limpia(c):0;if(n){F.sa=(F.sa||0)+n;W.map=null;W.needsUpdate=true;return}F.on=0;FALLAS.fluido=String(e.stack||e).slice(0,200);W.map=null;W.needsUpdate=true;return r.call(R,l,s,c)}}}
F.ver=()=>[ES.length,DY.length,F.es,F.di,DY.map(o=>o.type+(o.isInstancedMesh?'I'+o.count:'')+(o.material&&o.material.customProgramCacheKey?':'+String(o.material.customProgramCacheKey()).slice(0,8):'')).slice(0,40).join()]}

// en lo que no brilla (murallas, pavimento) el reflejo del ambiente es casi igual a su luz pareja: se usa esa y se ahorran 8 lecturas por punto
if(!GB&&REAL.on){const K='lights_fragment_maps',a=T.ShaderChunk[K],b=/radiance \+= getLightProbeIndirectRadiance\( geometry\.viewDir, geometry\.normal, material\.specularRoughness, maxMipLevel \);/;if(!b.test(a)||!a.includes('iblIrradiance'))console.warn('fluido: cambió la luz del ambiente');else T.ShaderChunk[K]=a.replace(b,'if(material.specularRoughness>.68)radiance+=iblIrradiance*RECIPROCAL_PI;else radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );')}

/* ---- lo que queda a tu espalda no se dibuja, y lo que no se mueve no se vuelve a calcular ---- */
if(!GB){const F=FLUIDO,V={x:0,z:0,a:0,b:1,c:-2},D=new T.Vector3,nada=()=>{};window.FUERA_=A=>{if(V.c<-1)return false;const x=A.x-V.x,z=A.z-V.z,d=x*x+z*z;if(d<1100)return false;return x*V.a+z*V.b<Math.sqrt(d)*V.c-7};
const mira=()=>{cam.getWorldDirection(D);const l=Math.hypot(D.x,D.z);if(l<.72||sub||!F.on){V.c=-2;return}V.x=cam.position.x;V.z=cam.position.z;V.a=D.x/l;V.b=D.z/l;const h=Math.atan(Math.tan(cam.fov*Math.PI/360)*Math.max(1,cam.aspect))+.20;V.c=h>1.5?-2:Math.cos(h)};
{const v=vida;vida=function(dt,t){mira();v(dt,t)}}
// la distancia al de adelante, para autos lejanos, se mira cada tres cuadros
{const l=libre;let n=0;const m=muevAutos;muevAutos=function(dt,t,N,R){n++;F.dt=dt;m(dt,t,N,R)};libre=function(A,t,la){const x=A.x-V.x,z=A.z-V.z;if(x*x+z*z<6400||V.c<-1&&x*x+z*z<14400){A.lb_=undefined;return l(A,t,la)}if(A.lb_!==undefined&&(n+(A.li_||0))%3)return A.lb_=Math.max(.05,A.lb_-A.v*(F.dt||.016)*.5);A.li_=A.li_===undefined?Math.floor(Math.random()*3):A.li_;return A.lb_=l(A,t,la)}}
// piezas fijas: su lugar se calcula una vez
const pr=T.Object3D.prototype.updateMatrixWorld,fijo=o=>{o.updateMatrixWorld=function(f){if(f||this.fj_!==3){pr.call(this,f);this.fj_=(this.fj_||0)+1}}},solo=o=>{o.updateMatrixWorld=function(f){if(this.visible||f)pr.call(this,f)}};const ya=new WeakSet;let q=0;const cu=()=>{for(const e of TESELAS)if(!ya.has(e[0])){ya.add(e[0]);fijo(e[0])}for(const k in LEJE){const o=LEJE[k];if(o&&!ya.has(o)){ya.add(o);fijo(o)}}for(const g of GRUPOS)if(g[0]&&!ya.has(g[0])){ya.add(g[0]);solo(g[0])}};
{const d=dibuja;dibuja=function(){if(q++%40===0)cu();d()}}
// los cerros: los que no se ven no entran ni a la revisión
F.cerros=t=>{for(const e of TESELAS){const o=e[0];if(!o.dv_)continue;if(t||V.c<-1){o.visible=true;continue}const x=e[1]-V.x,z=e[2]-V.z,d=Math.sqrt(x*x+z*z),r=e.r_||(e.r_=(o.geometry.boundingSphere?o.geometry.boundingSphere.radius:400)*1.5+60);o.visible=d<r||x*V.a+z*V.b>d*V.c-r}}}
