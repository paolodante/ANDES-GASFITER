// Caminos a pie: se mira por dónde se puede caminar cerca tuyo, un obrero aparte arma la malla (Recast Navigation) y los que te siguen rodean las casas en vez de chocar con la muralla.
{const N=161,C=.6,NAV=window.NAV={on:1,rutas:0,sinLinea:0};let W=null,mal=0,ver=0,ok=null,pide=null,ult=0,id=0;const ESP=new Map;
const parte=()=>{if(W||mal)return;try{W=new Worker(new URL('motor/obrero.js',document.baseURI).href);W.onerror=()=>{mal=1;W=null;ok=null};W.onmessage=e=>{const m=e.data;if(m.t==='m'){if(m.ok&&pide&&pide.ver===m.ver){ok=pide;NAV.ok=ok}pide=null}else if(m.t==='r'){const G=ESP.get(m.id);ESP.delete(m.id);if(G&&G.ru_){G.ru_.e=0;G.ru_.p=m.p;G.ru_.i=1;NAV.rutas++}}}}catch{mal=1}};
// se mira el suelo de a poquito, un milisegundo por cuadro
let S=null;const mira=()=>{if(pide)return;if(!S){const x=Math.round(yo.x/12)*12,z=Math.round(yo.z/12)*12;if(ok&&Math.hypot(ok.cx-yo.x,ok.cz-yo.z)<20&&reloj-ok.t<9e4)return;S={cx:x,cz:z,x0:x-(N-1)*C/2,z0:z-(N-1)*C/2,h:new Float32Array(N*N),k:0}}
 const f=performance.now()+(MOV?.7:1.1);while(S.k<N*N){const k=S.k++,x=S.x0+k%N*C,z=S.z0+(k/N|0)*C,p=pisoA(x,z,.4);S.h[k]=p===null||p>2.2?NaN:H(x,z)+p;if(!(k&15)&&performance.now()>f)return}
 S.t=reloj;S.ver=++ver;pide=S;S=null;W.postMessage({t:'m',ver:pide.ver,n:N,x0:pide.x0,z0:pide.z0,c:C,h:pide.h})};
const val=(x,z)=>{const i=Math.round((x-ok.x0)/C),j=Math.round((z-ok.z0)/C);return i>=0&&j>=0&&i<N&&j<N?ok.h[j*N+i]===ok.h[j*N+i]:null};
const recto=(a,b,x,z)=>{const d=Math.hypot(x-a,z-b),n=Math.ceil(d/.45);for(let i=1;i<n;i++)if(val(a+(x-a)*i/n,b+(z-b)*i/n)===false)return false;return true};
let usa=0;NAV.val=(x,z)=>ok&&val(x,z);NAV.recto=(...a)=>ok&&recto(...a);
// dónde tiene que pisar ahora G para llegar a (x,z). null = derecho nomás
NAV.paso=(G,x,z)=>{if(mal||ATR.on)return null;const d=Math.hypot(x-G.x,z-G.z);if(d<1.5||d>90)return null;usa=reloj;if(!ok)return null;const R=G.ru_||(G.ru_={t:0,e:0,p:null,i:0,r:1});
 if(reloj>R.t){R.t=reloj+380+Math.random()*160;const q=val(G.x,G.z),s=val(x,z);if(q===null||s===null){R.r=1;R.p=null}else{R.r=recto(G.x,G.z,x,z);if(R.r)R.p=null;else{NAV.sinLinea++;if(!R.e&&(!R.p||Math.hypot(R.x-x,R.z-z)>2.5||reloj>R.v)){R.e=1;R.x=x;R.z=z;R.v=reloj+4e3;ESP.set(++id,G);W.postMessage({t:'r',id,a:[G.x,H(G.x,G.z),G.z],b:[x,H(x,z),z]})}}}}
 if(R.r||!R.p)return null;while(R.i<R.p.length-1&&Math.hypot(R.p[R.i][0]-G.x,R.p[R.i][1]-G.z)<.75)R.i++;return R.p[R.i]||null};
{const c=camina;camina=function(G,x,z,v,dt){const q=NAV.paso(G,x,z);if(!q)return c(G,x,z,v,dt);c(G,q[0],q[1],v,dt);return Math.hypot(x-G.x,z-G.z)}}
{const p=pacosPie;pacosPie=function(dt){const r=p(dt);if(usa&&reloj-usa<5e3){parte();if(W)mira()}return r}}
}
