// Gráficos de calle, estilo consola de 2004: texturas sucias, colores apagados, aire tibio y smog.
// Se carga antes que el juego y cambia el motor, no el juego. Va con calle-2004-fin.js.
// GRAF: 'real' (el de siempre, real.js), 'calle' (2004), '90' (retro.js) o 'normal' (dibujado). También sirve ?graf=normal en la dirección.
const GRAF=(()=>{const q=/[?&]graf=(\w+)/.exec(location.search);let g=q&&q[1];try{if(g)localStorage.setItem('graf2',g);else g=localStorage.getItem('graf2')}catch{}return g==='90'||g==='normal'||g==='calle'?g:'real'})();
if(GRAF==='calle'){(()=>{const T=THREE;
/* ---- colores de los edificios: pintura vieja, no de juguete ---- */
LEJOS.pal=LEJOS.pal.map((c,i)=>{const n=parseInt(c.slice(1),16),q=[n>>16,n>>8&255,n&255],l=q[0]*.3+q[1]*.59+q[2]*.11,k=.34+.12*(i%3);return'#'+q.map((v,j)=>Math.max(0,Math.min(255,Math.round((l+(v-l)*k)*[.93,.88,.79][j]*(.86+.05*(i%4))))).toString(16).padStart(2,'0')).join('')});
/* ---- ruido que calza en los bordes ---- */
let s_=11;const az=()=>(s_=s_*16807%2147483647)/2147483647;
const N=256,RU=(()=>{const o=new Float32Array(N*N);let a=.5;for(const f of[4,8,16,32,64,128]){const g=Array.from({length:f*f},az);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x*f/N,v=y*f/N,i=u|0,j=v|0,c=u-i,d=v-j,p=c*c*(3-2*c),q=d*d*(3-2*d),G=(m,n)=>g[(n%f)*f+m%f];o[y*N+x]+=a*((G(i,j)*(1-p)+G(i+1,j)*p)*(1-q)+(G(i,j+1)*(1-p)+G(i+1,j+1)*p)*q-.5)}a*=.62}return o})();
const ru=(x,y)=>RU[((y%N+N)%N)*N+(x%N+N)%N];
const fija=(o,k,v)=>Object.defineProperty(o,k,{get:()=>v,set(){},configurable:true,enumerable:true}),r8=v=>v<0?0:v>255?255:v;
/* ---- suelos y letreros ---- */
const FT=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(...a){this.canvas.letras=true;return FT.apply(this,a)};
const vacio=c=>{const m=document.createElement('canvas');m.width=m.height=16;const g=m.getContext('2d');g.drawImage(c,0,0,16,16);return!g.getImageData(0,0,16,16).data.some(v=>v)};
const curte=c=>{const m=Math.max(c.width,c.height),piso=c.width===c.height&&!c.letras&&m<=512&&m>=200;if(m>2100)return c;const k=piso?256/m:m>1500?.6:m>600?.6:.75,W=Math.max(8,Math.round(c.width*k)),H=Math.max(8,Math.round(c.height*k)),o=document.createElement('canvas');o.width=W;o.height=H;const g=o.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(c,0,0,W,H);
 if(piso){for(let i=0;i<7;i++){const x=az()*W,y=az()*H,r=8+az()*26;for(const X of[-W,0,W])for(const Y of[-H,0,H]){const q=g.createRadialGradient(x+X,y+Y,1,x+X,y+Y,r);q.addColorStop(0,'rgba(24,20,16,'+(.05+az()*.09)+')');q.addColorStop(1,'rgba(24,20,16,0)');g.globalCompositeOperation='source-atop';g.fillStyle=q;g.fillRect(x+X-r,y+Y-r,r*2,r*2)}}g.strokeStyle='rgba(20,17,15,.34)';g.lineWidth=.8;for(let i=0;i<4;i++){let x=az()*W,y=az()*H;g.beginPath();g.moveTo(x,y);for(let j=0;j<9;j++)g.lineTo(x+=az()*22-11,y+=az()*22-11);g.stroke()}}
 const I=g.getImageData(0,0,W,H),D=I.data,sa=piso?.5:.72;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=(y*W+x)*4;if(!D[d+3])continue;const l=D[d]*.3+D[d+1]*.59+D[d+2]*.11,v=ru(x,y),f=piso?.86*(1+v*.6+(az()-.5)*.17):.88*(1+v*.4);D[d]=r8((l+(D[d]-l)*sa)*f*1.04);D[d+1]=r8((l+(D[d+1]-l)*sa)*f*.985);D[d+2]=r8((l+(D[d+2]-l)*sa)*f*.88)}g.putImageData(I,0,0);return o};
const CT=T.CanvasTexture;T.CanvasTexture=function(c,...a){const t=new CT(vacio(c)?c:curte(c),...a);if(t.image!==c)fija(t,'anisotropy',4);return t};T.CanvasTexture.prototype=CT.prototype;
/* ---- fachadas: estuco manchado, chorreo bajo las ventanas, vidrios oscuros ---- */
const DA=T.DataTexture2DArray;T.DataTexture2DArray=function(D,w,h,n){n=n||D.length/(w*h*4);const S=256,q=w/S,E=new Uint8Array(S*S*4*n);for(let k=0;k<n;k++){const arte=k>=39,loc=k>=32&&k<39,te=k>=15&&k<=18,o=k*S*S*4,ch=new Float32Array(S);
  for(let y=S-1;y>=0;y--)for(let x=0;x<S;x++){let r=0,g=0,b=0,a=0;for(let v=0;v<q;v++)for(let u=0;u<q;u++){const s=((k*h+y*q+v)*w+x*q+u)*4;r+=D[s];g+=D[s+1];b+=D[s+2];a+=D[s+3]}const m=q*q;r/=m;g/=m;b/=m;a/=m;const d=o+(y*S+x)*4,l=r*.3+g*.59+b*.11,v=ru(x+k*37,y+k*91),fi=(az()-.5)*.09;E[d+3]=a;
   if(arte){const f=.86*(1+v*.35);E[d]=r8((l+(r-l)*.78)*f);E[d+1]=r8((l+(g-l)*.78)*f*.98);E[d+2]=r8((l+(b-l)*.78)*f*.92);continue}
   if(a>127){const c=ch[x];ch[x]*=.976;const pie=k<5?Math.max(0,1-y/42)*.34:0,f=(.86+(l/255-.86)*1.25)*(1+v*.5+fi)*(1-c*(.55+.9*Math.abs(ru(x*3,k*7))))*(1-pie*(.7+v));E[d]=r8(255*f);E[d+1]=r8(251*f);E[d+2]=r8(243*f)}
   else{ch[x]=.34;if(b>r*1.12){const f=.6*(1+v*.5);E[d]=r8((l*.35+r*.4)*f*1.0);E[d+1]=r8((l*.35+g*.45)*f*1.04);E[d+2]=r8((l*.35+b*.45)*f*1.24)}else{const sa=te?.62:loc?.75:.5,f=(te?.74:.8)*(1+v*.55+fi);E[d]=r8((l+(r-l)*sa)*f*1.02);E[d+1]=r8((l+(g-l)*sa)*f*.97);E[d+2]=r8((l+(b-l)*sa)*f*.88)}}}}
 const t=new DA(E,S,S,n);fija(t,'anisotropy',4);return t};T.DataTexture2DArray.prototype=DA.prototype;
/* ---- acabado de pantalla y cielo: sin contorno de dibujo, aire tibio con smog ---- */
CALLE_COLOR=`{q=clamp(q,0.,1.);float l=dot(q,vec3(.3,.59,.11));float sa=max(q.r,max(q.g,q.b))-min(q.r,min(q.g,q.b));q=mix(vec3(l),q,.86-.34*sa);q=pow(q,vec3(.84))*1.05;q=mix(q,q*q*(3.-2.*q),.34);q=mix(q*vec3(1.0,1.0,1.02),q*vec3(1.13,1.0,.80),smoothstep(.08,.65,l)*(1.-no*.55));q+=vec3(.026,.020,.010)*(1.-l);}`;
if(MOV)T.ShaderChunk.premultiplied_alpha_fragment+='\n{vec3 q=gl_FragColor.rgb*.86;const float no=.25;'+CALLE_COLOR+'gl_FragColor.rgb=q;}';
const SM=T.ShaderMaterial;T.ShaderMaterial=class extends SM{constructor(p){if(p&&p.fragmentShader){let f=p.fragmentShader;
 if(f.includes('bo*co')){f=f.replace('q*=1.-bo*co;','').replace('vec3(.30,.27,.50)','vec3(.50,.47,.46)');const i=f.indexOf('q=mix(q,q*q*(3.-2.*q),.30);'),j=f.lastIndexOf('gl_FragColor');if(i>0&&j>i)f=f.slice(0,i)+CALLE_COLOR+'vec2 v=u-.5;q*=1.-dot(v,v)*.5;'+f.slice(j)}
 else if(f.includes('vec3(.30,.66,.96)'))f=f.replace('vec3(.30,.66,.96)','vec3(.55,.67,.76)').replace('vec3(.13,.40,.86)','vec3(.31,.47,.67)').replace('smoothstep(.56,.62,a)*smoothstep(.02,.14,y)','smoothstep(.46,.80,a)*smoothstep(.03,.30,y)*.8').replace('smoothstep(-.05,.07,a-b+.02)','smoothstep(-.16,.16,a-b+.02)');
 if(MOV&&/uniform float no;/.test(f)&&/uniform vec3 z;/.test(f)){const i=f.lastIndexOf('}');f=f.slice(0,i)+'{vec3 q=gl_FragColor.rgb;'+CALLE_COLOR+'gl_FragColor.rgb=q;}}'}p={...p,fragmentShader:f}}super(p)}};
/* ---- resolución de tele vieja, estirada suave ---- */
const W=T.WebGLRenderer;T.WebGLRenderer=function(o){const r=new W({...o,antialias:false}),pr=r.setPixelRatio.bind(r),sz=r.setSize.bind(r),k=()=>Math.min(devicePixelRatio||1,600/Math.min(innerWidth,innerHeight));let en=0;r.setPixelRatio=v=>{en=1;pr(Math.min(k(),(v||1)<1?k()*v:9));en=0};r.setSize=(...a)=>{if(!en)r.setPixelRatio();sz(...a)};return r};
document.body.classList.add('calle')})()}
var CALLE_COLOR;
