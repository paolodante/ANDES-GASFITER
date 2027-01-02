// Solo computador: sombras de edificios a toda distancia, color de cámara (AgX) y bordes limpios.
if(REAL.on&&!MOV&&!GB){
/* ---- segunda sombra, grande: edificios y árboles hasta 650 m ---- */
const RL=650,s2=window.SOL2=new T.DirectionalLight(0xffffff,0);s2.castShadow=true;s2.shadow.mapSize.set(2048,2048);s2.shadow.bias=-.0009;s2.shadow.normalBias=1.1;s2.shadow.autoUpdate=false;Object.assign(s2.shadow.camera,{left:-RL,right:RL,top:RL,bottom:-RL,near:5,far:3200});esc.add(s2,s2.target);
// sombra blanda con 9 miradas en vez de 17, y la lejana con 4
{const k='shadowmap_pars_fragment',a=T.ShaderChunk[k],i=a.lastIndexOf('#endif');T.ShaderChunk[k]=a.slice(0,i)+`
float som9_(sampler2D m,vec2 z,float b,vec4 q){vec3 p=q.xyz/q.w;p.z+=b;if(p.x<0.||p.x>1.||p.y<0.||p.y>1.||p.z>1.)return 1.;vec2 e=1./z,t=p.xy*z-.5,f=fract(t+.5);vec2 o=(floor(t+.5)+.5)*e;
vec3 wx=vec3(1.-f.x,1.,f.x)*.5,wy=vec3(1.-f.y,1.,f.y)*.5;float s=0.;for(int j=0;j<3;j++)for(int i=0;i<3;i++)s+=texture2DCompare(m,o+vec2(float(i)-1.,float(j)-1.)*e,p.z)*(i==0?wx.x:i==1?wx.y:wx.z)*(j==0?wy.x:j==1?wy.y:wy.z);return s;}
float som4_(sampler2D m,vec2 z,float b,vec4 q){vec3 p=q.xyz/q.w;p.z+=b;if(p.x<0.||p.x>1.||p.y<0.||p.y>1.||p.z>1.)return 1.;vec2 e=1./z,t=p.xy*z-.5,f=fract(t),o=(floor(t)+.5)*e;return mix(mix(texture2DCompare(m,o,p.z),texture2DCompare(m,o+vec2(e.x,0.),p.z),f.x),mix(texture2DCompare(m,o+vec2(0.,e.y),p.z),texture2DCompare(m,o+e,p.z),f.x),f.y);}
float pcs_(sampler2D m,vec2 z,float b,float r,vec3 p,vec3 dx,vec3 dy){p.z+=b;if(p.x<0.||p.x>1.||p.y<0.||p.y>1.||p.z>1.)return 1.;float dt=dx.x*dy.y-dx.y*dy.x;vec2 g=abs(dt)<1e-14?vec2(0.):clamp(vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/dt,-1.,1.);
float e=1./z.x,R=.0062;p.z-=(abs(g.x)+abs(g.y))*e*1.1+.00006;float a0=fract(52.9829*fract(dot(gl_FragCoord.xy+fract(r)*vec2(37.6,90.5),vec2(.06711056,.00583715))))*6.2832,s=0.,n=0.;for(int i=0;i<6;i++){float t=a0+float(i)*2.39996;vec2 o=vec2(cos(t),sin(t))*sqrt((float(i)+.5)/6.)*R;float d=unpackRGBAToDepth(texture2D(m,p.xy+o));if(d<p.z+min(dot(o,g),0.)-.0002){s+=d;n+=1.;}}
if(n<.5)return 1.;if(n>5.5)return 0.;float w=clamp((p.z-s/n)*.105,e*.8,R);s=0.;for(int i=0;i<9;i++){float t=a0+1.7+float(i)*2.39996;vec2 o=vec2(cos(t),sin(t))*sqrt((float(i)+.5)/9.)*w;s+=texture2DCompare(m,p.xy+o,p.z+min(dot(o,g),0.));}return s/9.;}
`+a.slice(i)}
{const a=T.ShaderChunk.lights_fragment_begin,i=a.indexOf('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )'),j=a.indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )');if(i<0||j<0)console.error('sombras: cambió el shader');else T.ShaderChunk.lights_fragment_begin=a.slice(0,i)+`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
DirectionalLight directionalLight;directionalLight=directionalLights[0];getDirectionalDirectLightIrradiance(directionalLight,geometry,directLight);
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
vec3 sx_=dFdx(vDirectionalShadowCoord[0].xyz),sy_=dFdy(vDirectionalShadowCoord[0].xyz);if(directLight.visible&&receiveShadow&&dot(geometry.normal,directLight.direction)>0.){vec3 c0_=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;float e_=max(abs(c0_.x-.5),abs(c0_.y-.5))*2.,f_=smoothstep(.84,.97,e_),s0_=1.;DirectionalLightShadow d0_=directionalLightShadows[0],d1_=directionalLightShadows[1];if(f_<1.)s0_=d0_.shadowRadius>1.5?pcs_(directionalShadowMap[0],d0_.shadowMapSize,d0_.shadowBias,d0_.shadowRadius,c0_,sx_,sy_):som9_(directionalShadowMap[0],d0_.shadowMapSize,d0_.shadowBias,vDirectionalShadowCoord[0]);if(f_>0.)s0_=mix(s0_,som4_(directionalShadowMap[1],d1_.shadowMapSize,d1_.shadowBias,vDirectionalShadowCoord[1]),f_);directLight.color*=s0_;}
#elif defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
if(directLight.visible&&receiveShadow){DirectionalLightShadow d0_=directionalLightShadows[0];directLight.color*=som9_(directionalShadowMap[0],d0_.shadowMapSize,d0_.shadowBias,vDirectionalShadowCoord[0]);}
#endif
RE_Direct(directLight,geometry,material,reflectedLight);
#endif
`+a.slice(j).replace('irradiance += getLightProbeIrradiance( lightProbe, geometry );',m=>m+`
#if NUM_DIR_LIGHTS > 0
irradiance+=directionalLights[0].color*vec3(1.,.93,.8)*PI*(.045+.075*(.5-.5*dot(geometry.normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz)));
#endif
`)}
let uk='',ut=-1e9;const lej=()=>{if(sub||NOC.IN()||!sol.visible)return;const t=performance.now(),X=Math.round(cam.position.x/60)*60,Z=Math.round(cam.position.z/60)*60,D=new T.Vector3().copy(sol.position).sub(sol.target.position).normalize(),k=[X,Z,Math.round(D.x*160),Math.round(D.y*160),Math.round(D.z*160),Object.values(CUA).filter(s=>s.listo).length].join();if(k===uk||t-ut<(jug?3600:250))return;uk=k;ut=t;
 const y=H(X,Z);s2.target.position.set(X,y,Z);s2.position.set(X+D.x*1500,y+D.y*1500,Z+D.z*1500);s2.updateMatrixWorld();s2.target.updateMatrixWorld();const L=[],G=[],mete=o=>{if(!o||!o.isMesh||o.fi)return;const m=o.material,a=REAL.arb;if(m!==MEDI&&m!==MLEJ&&!(a&&(m===a.MH||m===a.MT)))return;if(o.isInstancedMesh&&!o.count)return;G.push([o]);L.push(o)};
 const cerc=(q,r)=>{const i=q.indexOf('_'),a=(+q.slice(0,i)+.5)*LADO-X,b=(+q.slice(i+1)+.5)*LADO-Z;return Math.abs(a)<r&&Math.abs(b)<r};for(const q in CUA){const S=CUA[q];if(S.listo&&S.g&&cerc(q,980))for(const o of S.g.children)mete(o)}for(const q in LEJE)if(!(CUA[q]&&CUA[q].listo)&&cerc(q,980))mete(LEJE[q]);for(const g of GRUPOS)if(g[0])g[0].traverse(mete);
 pend=[L,G]};let pend=null;
// se dibuja dentro del cuadro normal, con su propia lista de cosas
{const R=ren.shadowMap,o0=R.render;R.render=function(l,s,c){if(pend&&s===esc&&l.includes(s2)){const vivo=o=>{let r=o;while(r.parent)r=r.parent;return r===esc},[L0,G0]=pend,L=L0.filter(vivo),G=G0.filter(g=>vivo(g[0]));pend=null;const au=R.autoUpdate,nu=R.needsUpdate;for(const g of G){g[1]=g[0].castShadow;g[2]=g[0].layers.mask;g[3]=g[0].visible;g[0].castShadow=true;g[0].layers.mask=1;g[0].visible=true}R.autoUpdate=true;s2.shadow.needsUpdate=true;T.SINLOTE=1;try{o0.call(R,[s2],{visible:true,layers:{test:()=>false},children:L},c)}finally{T.SINLOTE=0;R.autoUpdate=au;R.needsUpdate=nu;s2.shadow.needsUpdate=false;for(const[o,a,m,v]of G){o.castShadow=a;o.layers.mask=m;o.visible=v}window.SOMB=(window.SOMB||0)+1}}return o0.call(R,l,s,c)}}
{const d=dibuja;let par=0,lx=0,lz=0;dibuja=function(){if(nivel>3&&reloj>3e4)window.SIN2=1;const q=!window.SIN2;if(s2.castShadow!==q){s2.castShadow=q;uk=''}if(q)lej();
 // la sombra de cerca se rehace cuadro por medio, salvo si te mueves de golpe
 par^=1;const w=sol.shadow,au=yo.au;w.autoUpdate=false;if(par||!GB&&(au?Math.abs(au.vx||0)+Math.abs(au.vz||0)>2:yo.mic&&yo.mic.v>2)||!w.map||Math.abs(yo.x-lx)+Math.abs(yo.z-lz)>4)w.needsUpdate=true;if(w.needsUpdate){lx=yo.x;lz=yo.z}d()}}
/* ---- color de cámara ---- */
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`vec3 agxC(vec3 x){vec3 a=x*x,b=a*a;return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;}
vec3 CustomToneMapping(vec3 color){color=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*color*toneMappingExposure*1.32;color=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*color;color=clamp((log2(max(color,1e-10))+12.47393)/16.5,0.,1.);color=agxC(color);float l=dot(color,vec3(.2126,.7152,.0722));color=max(vec3(0.),l+(pow(max(color,0.),vec3(1.16))-l)*1.20);color=mat3(1.1271,-.14133,-.14133,-.110607,1.157824,-.110607,-.0164939,-.0164939,1.251936)*color;color=pow(max(vec3(0.),color),vec3(2.2));color=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*color;return clamp(color,0.,1.);}`);
ren.toneMapping=T.CustomToneMapping;
// menos luz pareja en la sombra de día, para que el sol mande
if(REAL.on&&!GB)T.ShaderChunk.envmap_physical_pars_fragment=T.ShaderChunk.envmap_physical_pars_fragment.replace('return PI * envMapColor.rgb * envMapIntensity;','float aL_=dot(envMapColor.rgb,vec3(.3333));return PI*envMapColor.rgb*envMapIntensity*mix(1.,.62,smoothstep(.16,.36,aL_));');
/* ---- hojas y rejas con borde suave ---- */
if(REAL.arb)for(const m of[REAL.arb.MH,window.MATA&&MATA[0][1]])if(m){const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.alphaToCoverage=true;m.onBeforeCompile=function(s,r){f.call(m,s,r);s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>','diffuseColor.a=clamp((diffuseColor.a-.42)/max(fwidth(diffuseColor.a),.0001)+.5,0.,1.);if(diffuseColor.a<.08)discard;')};m.customProgramCacheKey=()=>k.call(m)+'suave';m.needsUpdate=true}}
