// Gráficos realistas, segunda parte: sol que se mueve, cielo, cordillera, luces de la calle y suelo mojado.
if(REAL.on){(()=>{const S=REAL.sol=new T.Vector3(-.5,.6,-.6).normalize(),SU={value:S},LI={value:0},LL={value:0},SM={value:0},NU={value:0},V=(...a)=>new T.Vector3(...a);
const RUI=`float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float r(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float n(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*r(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}`;
{const L=T.ShaderLib.lambert;L.fragmentShader=L.fragmentShader.replace('vec3(.010,.012,.050)','vec3(.003,.003,.004)').replace('outgoingLight,1.09)','outgoingLight,.96)')}
/* ---- cielo ---- */
const FC=`varying vec3 v;uniform vec3 z,su;uniform float no,at,nu,sm,li,re;${RUI}
void main(){vec3 d=normalize(v);float y=max(d.y,0.),so=max(dot(d,su),0.);vec3 ce=mix(vec3(.23,.43,.70),vec3(.44,.54,.64),sm*.6),k=mix(ce,z,exp(-y*mix(5.2,2.6,sm)));k=mix(k,ce*vec3(.70,.78,.90),smoothstep(.35,1.,y)*.75);
vec2 hd=normalize(d.xz+1e-5),hs=normalize(su.xz+1e-5);float la=dot(hd,hs)*.5+.5;vec3 oc=mix(vec3(.62,.50,.62),vec3(1.,.60,.28),pow(la,1.6));oc=mix(oc,vec3(.36,.42,.62),smoothstep(.02,.55,y));k=mix(k,oc,at*.92);
k+=mix(vec3(1.,.93,.80),vec3(1.,.55,.22),at)*(pow(so,8.)*.10+pow(so,60.)*.22+pow(so,900.)*.6)*(1.-nu)*(1.-no);
vec2 q=d.xz/(y+.16)*.62+re*.0016;float a=n(q*1.15+3.),b=n(q*1.15+3.+hs*.10),ci=n(vec2(q.x*.7+q.y*.5,q.y*2.6-q.x*.6)*.9+20.),w=smoothstep(.52,.74,a)*smoothstep(.015,.16,y);
vec3 lu=mix(vec3(1.,.985,.95),vec3(1.,.66,.42),at),sb=mix(vec3(.60,.65,.72),vec3(.50,.40,.50),at),c=mix(sb,lu,clamp(.62+(a-b)*4.2-(a-.6)*.9,0.,1.));k=mix(k,lu,smoothstep(.46,.84,ci)*.34*smoothstep(.05,.3,y)*(1.-w));k=mix(k,c,w*.9);k+=lu*pow(so,12.)*w*.16;
k+=vec3(1.,.96,.88)*smoothstep(.99955,.99975,so)*(1.-w)*(1.-no)*1.5;
k=mix(k,mix(vec3(.62,.635,.645),vec3(.45,.47,.495),smoothstep(0.,.8,y))*(.86+.30*n(q*.8)),nu);
vec3 nk=mix(vec3(.17,.125,.095),vec3(.022,.030,.060),smoothstep(-.02,.42,y));vec2 sq=d.xz/(y+.3)*170.,si=floor(sq);float st=step(.9972,h(si))*smoothstep(.45,.1,length(fract(sq)-.5))*smoothstep(.10,.45,y);nk+=vec3(.9,.93,1.)*st*(.35+.6*h(si+3.))*(1.-w)*(1.-nu);
vec3 mo=normalize(vec3(.45,.5,-.55));float m=dot(d,mo);nk+=(vec3(.95,.93,.86)*smoothstep(.99965,.99975,m)*(.8+.2*r(d.xy*260.))+vec3(.12,.14,.2)*pow(max(m,0.),90.)*.7)*(1.-nu);nk=mix(nk,vec3(.115,.095,.085),max(w*.6,nu*.8));k=mix(k,nk,no);
if(li>.5){float sk=.05+.10*r(vec2(atan(d.x,d.z)*7.,1.))+.05*r(vec2(atan(d.x,d.z)*23.,4.));vec3 su_=mix(mix(vec3(.34,.32,.29),vec3(.42,.30,.22),at),vec3(.055,.042,.032),no),bo=su_*(.75+.35*r(d.xy*vec2(9.,30.)));k=mix(k,bo,smoothstep(sk+.015,sk-.015,d.y));k=pow(max(k,0.),vec3(2.2))*mix(1.25,.40,no);gl_FragColor=linearToOutputTexel(vec4(k,1.));return;}
k+=(h(gl_FragCoord.xy*.013)-.5)/200.;gl_FragColor=vec4(k,1.);}`;
const mk=li=>new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:FC,uniforms:{z:{value:HAZ},su:SU,no:NOCHE,at:UAT,nu:NU,sm:SM,li:{value:li},re:REAL.re}});CIELO.material=mk(0);
REAL.basto(MSOL,'sol');REAL.basto(MBARR,'bar');REAL.basto(MVC,'mvc');
/* ---- cordillera: roca, nieve arriba y el valle con casas ---- */
{const M=esc2.children.find(o=>o!==CIELO&&o.material&&o.material.vertexColors);if(M)M.material=new T.ShaderMaterial({vertexColors:true,side:T.DoubleSide,uniforms:{z:{value:HAZ},no:NOCHE,at:UAT,sm:SM,nu:NU,su:SU},vertexShader:'varying vec3 c,w;varying float d;void main(){c=color;w=(modelMatrix*vec4(position,1.)).xyz;vec4 q=viewMatrix*vec4(w,1.);d=length(q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:`varying vec3 c,w;varying float d;uniform vec3 z,su;uniform float no,at,sm,nu;${RUI}
void main(){float l=dot(c,vec3(.3,.59,.11)),A=w.y+dot(w.xz,w.xz)/1.48e7+579.,f=n(w.xz/900.),g=n(w.xz/210.);vec3 N=normalize(cross(dFdx(w),dFdy(w)));N*=sign(N.y+1e-6);float di=clamp(dot(N,su),0.,1.),pe=1.-N.y;
vec3 ro=mix(vec3(.33,.30,.20),vec3(.42,.35,.28),smoothstep(900.,2300.,A));ro=mix(ro,vec3(.38,.36,.36),smoothstep(2300.,3600.,A));ro*=.70+.55*g;float va=smoothstep(.02,.008,pe)*step(A,1500.);ro=mix(ro,mix(vec3(.40,.39,.36),vec3(.30,.34,.22),step(.62,f))*(.72+.5*h(floor(w.xz/46.))),va);
float nv=smoothstep(2850.,3500.,A+(f-.5)*1500.-pe*620.);vec3 k=mix(ro*(.42+.85*di),vec3(.90,.93,.97)*(.60+.52*di),nv);k=mix(k,k*vec3(1.35,.74,.66)+vec3(.06,.01,.02),at*.85);float az=1.-exp(-d/mix(62000.,26000.,max(sm,nu)));az*=mix(1.,.55,smoothstep(1500.,4200.,A)*(1.-nu));vec3 q=mix(k,mix(z,vec3(.62,.72,.84),.30*(1.-at)),az*.93);
gl_FragColor=vec4(mix(q,q*vec3(.05,.055,.085)+vec3(.022,.020,.022)+vec3(1.,.62,.28)*step(.988,h(floor(w.xz/38.)))*va*.45*exp(-d/22000.),no),1.);}`,extensions:{derivatives:true}})}
/* ---- reflejo del ambiente: se vuelve a sacar cuando cambia la luz ---- */
let ENV=null,EIN=null,eK='',eT=-1e9;const PMG=MOV?null:new T.PMREMGenerator(ren),EE=new T.Scene;
if(!MOV){const m=mk(1),o=new T.Mesh(new T.SphereGeometry(50,32,20),m);EE.add(o);const X=new T.Scene,g=new T.Mesh(new T.SphereGeometry(50,8,6),new T.MeshBasicMaterial({color:new T.Color(.16,.145,.13),side:T.BackSide}));X.add(g);EIN=PMG.fromScene(X,.03).texture}
const ambiente=t=>{if(MOV)return;const k=[Math.round(S.x*14),Math.round(S.y*14),Math.round(nocheA*8),Math.round(NU.value*6),Math.round(UAT.value*6),Math.round(SM.value*4)].join();if(k===eK||t-eT<900)return;eK=k;eT=t;const v=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;const n=PMG.fromScene(EE,.012);ren.shadowMap.autoUpdate=v;if(ENV)ENV.dispose();ENV=n};
/* ---- luces: postes cercanos y focos del auto ---- */
const POS=[],NL=MOV?0:4;for(let i=0;i<NL;i++){const l=new T.PointLight(0xffb066,0,26,1.7);l.position.set(0,-900,0);esc.add(l);POS.push({l,k:'',o:0})}
const FO=MOV?null:new T.SpotLight(0xfff0d8,0,58,.52,.55,1.3);if(FO){esc.add(FO,FO.target)}
let poT=0,poL=[];const postes=(t,dt)=>{if(!NL)return;const n=nocheA*(1-.0);if(n<.05){for(const p of POS)p.l.intensity=0;FO.intensity=0;return}
 if(t>poT){poT=t+320;const L=[],fx=-Math.sin(vis.yaw)*9,fz=-Math.cos(vis.yaw)*9;for(const q in CUA){const s=CUA[q];if(s.listo&&s.luz)for(const l of s.luz){const d=Math.hypot(l[0]-yo.x-fx,l[2]-yo.z-fz);if(d<62)L.push([d,l])}}L.sort((a,b)=>a[0]-b[0]);poL=L.slice(0,NL).map(q=>q[1]);const id=l=>l[0].toFixed(1)+','+l[2].toFixed(1),q=new Set(poL.map(id));for(const p of POS)p.v=q.has(p.k);for(const l of poL){const k=id(l);if(POS.some(p=>p.k===k))continue;const p=POS.find(p=>!p.v&&p.o<.02);if(p){p.k=k;p.v=true;p.l.position.set(l[0],l[1]-.5,l[2])}}}
 for(const p of POS){p.o+=lim((p.v?1:0)-p.o,-dt*3.2,dt*3.2);p.l.intensity=p.o*.85*n}
 const A=yo.au;if(A){const y=H(A.x,A.z)+A.y;FO.position.set(A.x+A.dx*1.7,y+1,A.z+A.dz*1.7);FO.target.position.set(A.x+A.dx*20,y-.6,A.z+A.dz*20);FO.intensity=1.1*n}else FO.intensity=0};
// humo y polvo: bolas que se deshacen en el borde
{MPT.geometry=new T.SphereGeometry(.5,12,8);const m=MPT.material;m.depthWrite=false;m.opacity=.62;m.customProgramCacheKey=()=>'humo';m.onBeforeCompile=s=>{s.vertexShader='varying float vAl;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec3 n=mat3(modelViewMatrix)*mat3(instanceMatrix)*position;vAl=pow(max(normalize(n).z,0.),1.7);}');s.fragmentShader='varying float vAl;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a*=vAl;')}}
/* ---- por cuadro ---- */
OCH.visible=false;MHOJ&&MHOJ.color.set('#85866c').convertSRGBToLinear();MVEG.color.set('#8a8970').convertSRGBToLinear();
PISOL.material.opacity=.12;const c1=new T.Color,c2=new T.Color,cc=(c,a,b,k)=>c.copy(a).lerp(b,k),K={bl:lin('#fff3df'),na:lin('#ff9a4e'),lu:lin('#8fa6d8'),cz:lin('#a9c4e8'),ct:lin('#f0b49a'),cn:lin(MOV?'#45444c':'#34406a'),cg:lin('#aeb6bf'),sz:lin('#8c8174'),st:lin('#8a6a52'),sn:lin('#4a3a2a')};
REAL.no=[.85,.72,1.76];let an=0,qh=-1;const d0=dibuja;dibuja=function(){const t=performance.now(),dt=Math.min(.1,(t-an)/1000);an=t;const en=sub||NOC.IN();if(en){if(EIN)esc.environment=EIN;for(const p of POS)p.l.intensity=0;if(FO)FO.intensity=0;REAL.ssr=0;const e=ren.toneMappingExposure;ren.toneMappingExposure=1.25;d0();ren.toneMappingExposure=e;return}
 REAL.re.value=t/1000%4000;const h=HOR,n=nocheA,ll=LLU,w=ATAR,sm=Math.max(SMOG,.16*(1-ll)*(1-n));NU.value=ll;SM.value=sm;REAL.moj.value+=lim(ll-REAL.moj.value,-dt*.012,dt*.12);
 // el sol sale por la cordillera, pasa por el norte y se entra en la costa
 const u=lim((h-6.4)/14.2,.035,.965),q=Math.round(u*420)/420;if(q!==qh){qh=q;const a=q*Math.PI,el=Math.sin(a)*.96+.10;S.set(Math.cos(a),el,-.62*Math.sin(a)-.16).normalize()}
 const X=sol.target.position;if(n>.5)sol.position.set(X.x+110,X.y+135,X.z-130);else sol.position.set(X.x+S.x*215,X.y+S.y*215,X.z+S.z*215);
 const ba=Math.max(w,lim(1-(S.y-.1)/.42,0,1)*.75);cc(c1,K.bl,K.na,ba);sol.color.copy(c1).lerp(K.lu,n>.5?1:0);sol.intensity=n>.5?REAL.no[1]*(n-.5)*2*(1-ll*.7):mez(3.1,2.5,ba)*(1-ll*.86)*(1-n*2)*(1-sm*.22);
 cc(c1,K.cz,K.ct,w*.6).lerp(K.cg,ll*.8).lerp(K.cn,n);cieloL.color.copy(c1);cc(c2,K.sz,K.st,w*.6).lerp(K.sn,n);cieloL.groundColor.copy(c2);cieloL.intensity=(MOV?mez(1.5,1.75,n):mez(.46+ba*.42,REAL.no[0],n))*(1-ll*.12);
 HAZ.set(mez(mez(mez(.74,.76,sm),.98,w*.55),.60,ll),mez(mez(mez(.81,.755,sm),.70,w*.55),.635,ll),mez(mez(mez(.87,.71,sm),.56,w*.55),.67,ll));esc.fog.color.setRGB(mez(HAZ.x,.105,n),mez(HAZ.y,.082,n),mez(HAZ.z,.070,n));const al=vuela?Math.max(0,yo.y-H(yo.x,yo.z)):0,fa=mez(mez(5200,2700,Math.max(sm,n*.7)),1300,ll)+al*14;esc.fog.near=fa*.012;esc.fog.far=fa;
 HALO.material.opacity=n*.55;FARO.material.opacity=n*.16;PISOL.material.opacity=MOV?.5:.10;ren.toneMappingExposure=mez(mez(.92,1.02,w),MOV?1.85:REAL.no[2],n)*(1+ll*.2*(1-n));REAL.ssr=MOV?0:REAL.moj.value;
 postes(t,dt);ambiente(t);if(ENV)esc.environment=ENV.texture;d0()};
if(!MOV)ambiente(1e6),esc.environment=ENV?ENV.texture:EIN;
LETR.color.setScalar(.85);
// corteza
{MAFU.color.set('#a39a86').convertSRGBToLinear();MRAY.color.set('#cfc9bd').convertSRGBToLinear();MTRO.color.copy(lin('#6b5a4a'));if(!MOV){MTRO.roughness=.97;MTRO.customProgramCacheKey=()=>'corteza';MTRO.onBeforeCompile=s=>{s.vertexShader='varying vec3 vLo;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLo=position*vec3(14.,1.,14.)+(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;vLo.y+=position.y*24.;');s.fragmentShader='varying vec3 vLo;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat co=rq(vLo)*.6+rq(vLo*vec3(2.3,1.4,2.3))*.4;diffuseColor.rgb*=.62+.95*co;').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=releve(-vViewPosition,normal,co*.05*(1.-smoothstep(12.,35.,length(vViewPosition))));')}}}if(typeof MP!=='undefined'){MP.color.set('#5e604a').convertSRGBToLinear()}
})()}
