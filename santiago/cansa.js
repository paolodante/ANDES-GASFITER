// A pie caminas normal. Para correr se mantiene Shift (o la palanca a fondo), y te cansas: primero bajas el ritmo y después tienes que parar a respirar.
window.CANSA={on:1};{const C=CANSA;let no=0,tR=0,av=0;{const m=mover;mover=function(dt){const P=window.PARK,sh=tec.ShiftLeft||tec.ShiftRight,ap=TIRO.ver&&TIRO.ver().apu;yo.cam_=yo.aga?2.9:ap?2.7:1.85;if(!P||P.ag===undefined||vuela){yo.cor_=8;return m(dt)}
 const a=P.ag;if(a<=.02)no=1;else if(no&&a>.32)no=0;C.no=no;yo.cor_=no?3.3:a>.38?8:5.7+2.3*a/.38;const v0=yo.v,K=P.K;m(dt);
 if(sh&&yo.v>4.4&&yo.suelo&&!K&&!yo.au&&!yo.tre){const g=(nivel_>0?15:13);P.ag=Math.max(0,a-dt/g);if(P.ag<=.02&&reloj>av){av=reloj+30e3;msj('<small>QUEDASTE SIN AIRE</small>Camina un poco y te recuperas',1900)}}else if(!K&&a<1)P.ag=Math.min(1,a+dt/(yo.v>.4?(no?13:10):6.5));
 if((no||P.ag<.22)&&reloj>tR&&!K){tR=reloj+(no?1500:2100);window.SND&&SND.toca('respira',no?.34:.2)}}}}
