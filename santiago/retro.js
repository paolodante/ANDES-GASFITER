// Gráficos de los 90. Se carga antes que el juego y cambia el motor, no el juego: así sirve en cualquier versión.
// Va con retro-fin.js. Para apagarlo: botón "Gráficos" del menú, o ?graf=normal en la dirección.
const R90=(()=>{const q=/[?&]graf=(\w+)/.exec(location.search);let g=q&&q[1];try{if(g)localStorage.setItem('graf',g);else g=localStorage.getItem('graf')}catch{}return g!=='normal'})();
if(R90){(()=>{const T=THREE,PAL=31;
/* ---- menos lados: cabezas, ruedas, postes y árboles con pocas caras ---- */
const menos=(n,f)=>{const B=T[n];T[n]=class extends B{constructor(...a){super(...f(a))}}};
const tope=(a,i,m,d)=>{a[i]=Math.min(a[i]===undefined?d:a[i],m);return a};
menos('SphereGeometry',a=>a[0]>900?a:tope(tope(a,1,6,8),2,4,6));menos('CylinderGeometry',a=>{while(a.length<4)a.push([1,1,1][a.length]);return tope(a,3,6,8)});menos('ConeGeometry',a=>{while(a.length<3)a.push(1);return tope(a,2,6,8)});menos('CircleGeometry',a=>{if(!a.length)a.push(1);return tope(a,1,7,8)});menos('IcosahedronGeometry',a=>tope(a,1,0,0));menos('TorusGeometry',a=>{while(a.length<4)a.push([1,.4,8,6][a.length]);return tope(tope(a,2,4,8),3,8,6)});
/* ---- texturas chicas, de pocos colores y sin suavizar ---- */
const fija=(o,k,v)=>Object.defineProperty(o,k,{get:()=>v,set(){},configurable:true,enumerable:true});
const sucio=(D,w,h,n)=>{let s=7;for(let i=0;i<w*h;i++){s=s*16807%2147483647;const r=1+(s/2147483647-.5)*n;for(let c=0;c<3;c++)D[i*4+c]=Math.min(255,Math.round(Math.min(255,D[i*4+c]*r)/255*PAL)*255/PAL)}};
const chica=c=>{const m=Math.max(c.width,c.height),cu=c.width===c.height&&!c.letras,k=m>=3000?1:c.letras?Math.min(1,m>1500?.5:Math.max(.4,200/m)):m>1024?.5:m>512?.42:cu?64/m:Math.min(1,Math.max(.34,72/Math.min(c.width,c.height)*.5));if(k>=1)return c;
 let a=c;let w=c.width,h=c.height;const W=Math.max(8,Math.round(w*k)),H=Math.max(8,Math.round(h*k));
 while(w>W*2){const b=document.createElement('canvas');w=Math.ceil(w/2);h=Math.ceil(h/2);b.width=w;b.height=h;b.getContext('2d').drawImage(a,0,0,w,h);a=b}
 const o=document.createElement('canvas');o.width=W;o.height=H;const g=o.getContext('2d',{willReadFrequently:true});g.drawImage(a,0,0,W,H);const I=g.getImageData(0,0,W,H);sucio(I.data,W,H,cu?.2:.05);g.putImageData(I,0,0);return o};
const FT=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(...a){this.canvas.letras=true;return FT.apply(this,a)};
// un lienzo vacío es de datos (se dibuja después): ese no se toca
const vacio=c=>{const m=document.createElement('canvas');m.width=m.height=16;const g=m.getContext('2d');g.drawImage(c,0,0,16,16);return!g.getImageData(0,0,16,16).data.some(v=>v)};
const CT=T.CanvasTexture;T.CanvasTexture=function(c,...a){const dat=vacio(c);const t=new CT(dat?c:chica(c),...a);if(!dat){fija(t,'magFilter',T.NearestFilter);fija(t,'minFilter',T.NearestMipmapLinearFilter);fija(t,'anisotropy',1)}return t};T.CanvasTexture.prototype=CT.prototype;
// fachadas: de 512 a 64 puntos por piso, con mugre abajo de las ventanas
const DA=T.DataTexture2DArray;T.DataTexture2DArray=function(D,w,h,n){const S=64,q=w/S,E=new Uint8Array(S*S*4*n);for(let k=0;k<n;k++){for(let y=0;y<S;y++)for(let x=0;x<S;x++){let r=0,g=0,b=0,a=0,m=0;for(let v=0;v<q;v++)for(let u=0;u<q;u++){const s=((k*h+y*q+v)*w+x*q+u)*4;r+=D[s];g+=D[s+1];b+=D[s+2];a+=D[s+3];m++}const d=((k*S+y)*S+x)*4;E[d]=r/m;E[d+1]=g/m;E[d+2]=b/m;E[d+3]=a/m>127?255:0}
  for(let x=0;x<S;x++){let c=0;const f=.75+.25*Math.abs(Math.sin(x*12.9+k));for(let y=S-1;y>=0;y--){const d=((k*S+y)*S+x)*4;if(!E[d+3])c=1;else{const l=1-.2*c*f;E[d]*=l;E[d+1]*=l;E[d+2]*=l;c*=.86}}}sucio(E.subarray(k*S*S*4,(k+1)*S*S*4),S,S,.13)}
 const t=new DA(E,S,S,n);fija(t,'magFilter',T.NearestFilter);fija(t,'minFilter',T.NearestMipmapLinearFilter);fija(t,'anisotropy',1);return t};T.DataTexture2DArray.prototype=DA.prototype;
/* ---- vértices que tiritan, 32 niveles por color y tramado ---- */
const C=T.ShaderChunk,LIN=()=>{const a=Math.min(innerWidth,innerHeight),d=devicePixelRatio||1;return a*d/Math.max(1,Math.round(a*d/(typeof MOV!=='undefined'&&MOV?270:300)))};
const l=LIN(),as=innerWidth/innerHeight,RX=as>1?l*as:l,RY=as>1?l:l/as;
C.project_vertex+=`\n#ifndef SIN_TIRITON\nif(gl_Position.w>.4){vec2 rj=vec2(${(RX/2).toFixed(1)},${(RY/2).toFixed(1)});gl_Position.xy=floor(gl_Position.xy/gl_Position.w*rj+.5)/rj*gl_Position.w;}\n#endif`;
R90COLOR=`{vec3 kk=clamp(gl_FragColor.rgb,0.,1.);float ll=dot(kk,vec3(.3,.59,.11));kk=mix(vec3(ll),kk,.84)*vec3(1.03,1.,.93);kk=mix(kk,kk*kk*(3.-2.*kk),.35);
 vec2 pp=mod(gl_FragCoord.xy,4.);vec2 p2=mod(pp,2.),p4=floor(pp*.5);float b2=2.*p2.x+3.*p2.y-4.*p2.x*p2.y,b4=2.*p4.x+3.*p4.y-4.*p4.x*p4.y;gl_FragColor.rgb=floor(kk*${PAL}.+(b2*4.+b4+.5)/16.)/${PAL}.;}`;
C.premultiplied_alpha_fragment+='\n'+R90COLOR;
/* ---- pantalla de pocas líneas, sin bordes suaves ---- */
const W=T.WebGLRenderer;T.WebGLRenderer=function(o){const r=new W({...o,antialias:false}),pr=r.setPixelRatio.bind(r),sz=r.setSize.bind(r),k=()=>LIN()/Math.min(innerWidth,innerHeight);let en=0;r.setPixelRatio=()=>{en=1;pr(k());en=0};r.setSize=(...a)=>{if(!en)r.setPixelRatio();sz(...a)};r.capabilities.getMaxAnisotropy=()=>1;fija(r.shadowMap,'type',T.BasicShadowMap);return r};
document.body.classList.add('r90')})()}
var R90COLOR;
