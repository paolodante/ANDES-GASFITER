// Reescalado con memoria: la ciudad se dibuja más chica, cada cuadro corrido medio punto, y se junta con los anteriores en una imagen del tamaño de la pantalla. Así con la mitad de los puntos se ve casi entera.
window.TSR={on:0,pu:0};if(REAL.on&&!GB&&!MOV&&LUZ3.x&&ren.capabilities.isWebGL2&&window.IMAGEN&&LUZ3.taa){const S=TSR,{mFi,paso,rt,M,P}=LUZ3.x,hf=()=>{const t=rt();t.texture.type=T.HalfFloatType;return t},B=[hf(),hf()];let e=0,ok=0,W=0,H_=0,w_=0,uo=null,ox=0,oy=0,oz=0,fA=0;const PN=new T.Matrix4,PA=new T.Matrix4,pC=new T.Vector3,qC=new T.Quaternion,ob=new T.Vector4,dO=new T.Vector3,V2=T.Vector2;
S.puede=!!(ren.extensions.get('EXT_color_buffer_float')||ren.extensions.get('EXT_color_buffer_half_float'));try{S.quiere=localStorage.getItem('tsr')!=='0'}catch{S.quiere=true}
const mT=M(`uniform sampler2D c,d,h;uniform vec2 px,pf,th,nf,ji;uniform mat4 pa,cw;uniform vec4 ob;uniform vec3 dO;uniform float k;varying vec2 u;
float lz(float z){z=z*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
vec3 Y(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}vec3 R(vec3 c){return vec3(c.x+c.y-c.z,c.x+c.z,c.x-c.y-c.z);}
vec3 hi(vec2 p){vec2 s=p/pf,t=floor(s-.5)+.5,f=s-t,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,a=(t-1.)*pf,b=(t+w2/w)*pf,g=(t+2.)*pf;vec4 r=vec4(0.);
r+=vec4(texture2D(h,vec2(b.x,a.y)).rgb,1.)*w.x*w0.y;r+=vec4(texture2D(h,vec2(a.x,b.y)).rgb,1.)*w0.x*w.y;r+=vec4(texture2D(h,b).rgb,1.)*w.x*w.y;r+=vec4(texture2D(h,vec2(g.x,b.y)).rgb,1.)*w3.x*w.y;r+=vec4(texture2D(h,vec2(b.x,g.y)).rgb,1.)*w.x*w3.y;return clamp(r.rgb/r.a,0.,1.);}
void main(){vec2 jj=texture2D(d,u).x>=.99999?vec2(0.):ji,uj=u+jj,s=uj/px,b=floor(s);vec3 q=vec3(0.),m=vec3(0.),v2=vec3(0.),mn=vec3(9.),mx=vec3(-9.);float wt=0.,cf=0.,z=1.;vec2 zo=uj;
for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 t=b+vec2(float(i),float(j))+.5,o=t-s;vec2 p=t*px;vec3 n=texture2D(c,p).rgb;float r2=dot(o,o),w=exp(-r2*3.2);q+=n*w;wt+=w;cf=max(cf,exp(-r2*6.));vec3 y=Y(n);float g=exp(-r2*.7);m+=y*g;v2+=y*y*g;mn=min(mn,y);mx=max(mx,y);float a=texture2D(d,p).x;if(a<z){z=a;zo=p;}}
q/=wt;float G=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 o=b+vec2(float(i),float(j))+.5-s;G+=exp(-dot(o,o)*.7);}m/=G;vec3 sd=sqrt(max(v2/G-m*m,0.));
if(k>=1.){gl_FragColor=vec4(q,1.);return;}
float l=lz(z);vec2 v=zo-jj;vec3 Wp=(cw*vec4((v*2.-1.)*th*l,-l,1.)).xyz,e=Wp-ob.xyz;if(ob.w>0.&&dot(e.xz,e.xz)<ob.w*ob.w&&e.y>.10&&e.y<2.6)Wp-=dO;vec4 g=pa*vec4(Wp,1.);vec2 mo=g.xy/g.w*.5+.5-v,p=u+mo;
if(p.x<0.||p.y<0.||p.x>1.||p.y>1.||g.w<=0.){gl_FragColor=vec4(q,1.);return;}
float mv=length(mo/pf);vec3 a=Y(hi(p));float qu=1.-min(mv*2.,1.);vec3 ba=max(sd*mix(1.15,2.1,qu),vec3(.004)),lo=max(mn-.01,m-ba),hi_=min(mx+.01,m+ba);lo=mix(lo,mn-sd*.35,qu);hi_=mix(hi_,mx+sd*.35,qu);vec3 ac=clamp(a,lo,hi_);float rec=clamp(length(a-ac)*7.,0.,1.);
float al=k*(.22+.78*cf);al=mix(al,max(al,.16),min(mv/18.,1.));al=mix(al,min(al*1.9,.34),rec);gl_FragColor=vec4(mix(R(ac),q,al),1.);}`,{c:{value:null},d:P.d,h:{value:null},px:P.px,pf:{value:new V2},th:P.th,nf:P.nf,ji:{value:new V2},pa:{value:PA},cw:{value:cam.matrixWorld},ob:{value:ob},dO:{value:dO},k:{value:1}});
S.corta=()=>{ok=0};S.B=B;
// junta: F1 es la imagen chica ya terminada, sin limpiar. Devuelve la grande
S.junta=(F1,CW,CH,J)=>{if(W!==CW||H_!==CH||w_!==F1.width){W=CW;H_=CH;w_=F1.width;for(const t of B)t.setSize(CW,CH);ok=0}PN.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 if(cam.position.distanceTo(pC)>6||cam.quaternion.angleTo(qC)>.5||Math.abs(cam.fov-fA)>6)ok=0;pC.copy(cam.position);qC.copy(cam.quaternion);fA=cam.fov;const o=yo.au||yo,x=o.x,z=o.z,y=H(x,z)+(o.y||0);if(uo===o)dO.set(x-ox,y-oy,z-oz);else dO.set(0,0,0);uo=o;ox=x;oy=y;oz=z;ob.set(x,y,z,yo.au?3.1:.85);
 const U=mT.uniforms;U.c.value=F1.texture;U.h.value=B[e].texture;U.pf.value.set(1/CW,1/CH);U.ji.value.set(J?J[0]*.5*S.sg:0,J?J[1]*.5*S.sg:0);U.k.value=ok?.16:1;e^=1;paso(mT,B[e]);PA.copy(PN);ok=1;return B[e]};S.sg=-1;
S.va=ea=>S.quiere&&S.puede&&LUZ3.taaOn&&!sub&&ea<.9}
