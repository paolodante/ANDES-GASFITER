// Solo computador: sombras de edificios a toda distancia, color de cámara (AgX) y bordes limpios.
if(REAL.on&&!MOV&&!GB){
/* ---- segunda sombra, grande: edificios y árboles hasta 650 m ---- */
const RL=650,s2=window.SOL2=new T.DirectionalLight(0xffffff,0);s2.castShadow=true;s2.shadow.mapSize.set(3072,3072);s2.shadow.bias=-.0009;s2.shadow.normalBias=1.1;s2.shadow.autoUpdate=false;Object.assign(s2.shadow.camera,{left:-RL,right:RL,top:RL,bottom:-RL,near:5,far:3200});esc.add(s2,s2.target);
{const a=T.ShaderChunk.lights_fragment_begin,i=a.indexOf('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )'),j=a.indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )');if(i<0||j<0)console.error('sombras: cambió el shader');else T.ShaderChunk.lights_fragment_begin=a.slice(0,i)+`#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
DirectionalLight directionalLight;directionalLight=directionalLights[0];getDirectionalDirectLightIrradiance(directionalLight,geometry,directLight);
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
if(directLight.visible&&receiveShadow){vec3 c0_=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;float e_=max(abs(c0_.x-.5),abs(c0_.y-.5))*2.,f_=smoothstep(.84,.97,e_),s0_=1.;DirectionalLightShadow d0_=directionalLightShadows[0],d1_=directionalLightShadows[1];if(f_<1.)s0_=getShadow(directionalShadowMap[0],d0_.shadowMapSize,d0_.shadowBias,d0_.shadowRadius,vDirectionalShadowCoord[0]);float s1_=getShadow(directionalShadowMap[1],d1_.shadowMapSize,d1_.shadowBias,d1_.shadowRadius,vDirectionalShadowCoord[1]);directLight.color*=mix(min(s0_,s1_),s1_,f_);}
#elif defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
if(directLight.visible&&receiveShadow){DirectionalLightShadow d0_=directionalLightShadows[0];directLight.color*=getShadow(directionalShadowMap[0],d0_.shadowMapSize,d0_.shadowBias,d0_.shadowRadius,vDirectionalShadowCoord[0]);}
#endif
RE_Direct(directLight,geometry,material,reflectedLight);
#endif
`+a.slice(j).replace('irradiance += getLightProbeIrradiance( lightProbe, geometry );',m=>m+`
#if NUM_DIR_LIGHTS > 0
irradiance+=directionalLights[0].color*vec3(1.,.93,.8)*PI*(.045+.085*(.5-.5*dot(geometry.normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz)));
#endif
`)}
let uk='',ut=-1e9;const lej=()=>{if(sub||NOC.IN()||!sol.visible)return;const t=performance.now(),X=Math.round(cam.position.x/60)*60,Z=Math.round(cam.position.z/60)*60,D=new T.Vector3().copy(sol.position).sub(sol.target.position).normalize(),k=[X,Z,Math.round(D.x*160),Math.round(D.y*160),Math.round(D.z*160),Object.values(CUA).filter(s=>s.listo).length].join();if(k===uk||t-ut<(jug?1100:250))return;uk=k;ut=t;
 const y=H(X,Z);s2.target.position.set(X,y,Z);s2.position.set(X+D.x*1500,y+D.y*1500,Z+D.z*1500);s2.updateMatrixWorld();s2.target.updateMatrixWorld();const L=[],G=[],mete=o=>{if(!o||!o.isMesh)return;const m=o.material,a=REAL.arb;if(m!==MEDI&&m!==MLEJ&&!(a&&(m===a.MH||m===a.MT)))return;if(o.isInstancedMesh&&!o.count)return;G.push([o]);L.push(o)};
 for(const q in CUA){const S=CUA[q];if(S.listo&&S.g)for(const o of S.g.children)mete(o)}for(const q in LEJE)if(!(CUA[q]&&CUA[q].listo))mete(LEJE[q]);for(const g of GRUPOS)if(g[0])g[0].traverse(mete);
 pend=[L,G]};let pend=null;
// se dibuja dentro del cuadro normal, con su propia lista de cosas
{const R=ren.shadowMap,o0=R.render;R.render=function(l,s,c){if(pend&&s===esc&&l.includes(s2)){const[L,G]=pend;pend=null;const au=R.autoUpdate,nu=R.needsUpdate;for(const g of G){g[1]=g[0].castShadow;g[2]=g[0].layers.mask;g[3]=g[0].visible;g[0].castShadow=true;g[0].layers.mask=1;g[0].visible=true}R.autoUpdate=true;s2.shadow.needsUpdate=true;try{o0.call(R,[s2],{visible:true,layers:{test:()=>false},children:L},c)}finally{R.autoUpdate=au;R.needsUpdate=nu;s2.shadow.needsUpdate=false;for(const[o,a,m,v]of G){o.castShadow=a;o.layers.mask=m;o.visible=v}window.SOMB=(window.SOMB||0)+1}}return o0.call(R,l,s,c)}}
{const d=dibuja;dibuja=function(){s2.castShadow=nivel<4;if(s2.castShadow)lej();d()}}
/* ---- color de cámara ---- */
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`vec3 agxC(vec3 x){vec3 a=x*x,b=a*a;return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;}
vec3 CustomToneMapping(vec3 color){color=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*color*toneMappingExposure*1.32;color=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*color;color=clamp((log2(max(color,1e-10))+12.47393)/16.5,0.,1.);color=agxC(color);float l=dot(color,vec3(.2126,.7152,.0722));color=max(vec3(0.),l+(pow(max(color,0.),vec3(1.16))-l)*1.24);color=mat3(1.1271,-.14133,-.14133,-.110607,1.157824,-.110607,-.0164939,-.0164939,1.251936)*color;color=pow(max(vec3(0.),color),vec3(2.2));color=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*color;return clamp(color,0.,1.);}`);
ren.toneMapping=T.CustomToneMapping;
/* ---- hojas y rejas con borde suave ---- */
if(REAL.arb)for(const m of[REAL.arb.MH,window.MATA&&MATA[0][1]])if(m){const f=m.onBeforeCompile,k=m.customProgramCacheKey;m.alphaToCoverage=true;m.onBeforeCompile=function(s,r){f.call(m,s,r);s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>','diffuseColor.a=clamp((diffuseColor.a-.42)/max(fwidth(diffuseColor.a),.0001)+.5,0.,1.);if(diffuseColor.a<.08)discard;')};m.customProgramCacheKey=()=>k.call(m)+'suave';m.needsUpdate=true}}
