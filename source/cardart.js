/* Illustrated scenes for the day card. The scene comes from the element of the person's Sun sign
   (fire: dunes, earth: mountains and pines, air: sea of clouds with birds, water: sea with a light path),
   the colours from the tone of the day; shapes are seeded by the person and the date. */
const ZOD_CON=[
 [[[0,.6],[.45,.32],[.75,.28],[1,.45]]],
 [[[0,0],[.35,.45],[.5,.58],[.62,.45],[1,.08]],[[.5,.58],[.58,.95]]],
 [[[.1,0],[.15,.5],[.22,1]],[[.55,0],[.6,.5],[.7,1]],[[.1,0],[.55,0]],[[.15,.5],[.6,.5]]],
 [[[.5,.45],[.5,0]],[[.5,.45],[.12,1]],[[.5,.45],[.9,1]]],
 [[[.28,.42],[.12,.22],[.25,0],[.42,.1],[.38,.36],[.28,.42],[.72,.52],[1,.85],[.62,.85],[.38,.36]]],
 [[[0,.2],[.3,.3],[.5,.18],[.72,.4],[1,.3]],[[.5,.18],[.55,.7],[.3,1]],[[.55,.7],[.85,.92]]],
 [[[.1,.6],[.5,0],[.9,.6],[.1,.6]],[[.1,.6],[.16,1]],[[.9,.6],[.84,1]]],
 [[[0,.05],[.15,.25],[.3,.36],[.45,.52],[.55,.76],[.7,.92],[.9,.86],[1,.66]],[[0,.05],[.06,-.1]]],
 [[[0,.5],[.3,.3],[.6,.35],[.7,.62],[.4,.76],[0,.5]],[[.6,.35],[.82,0]],[[.7,.62],[1,.52]]],
 [[[0,.1],[.42,.92],[1,.3],[.62,.36],[0,.1]]],
 [[[0,.3],[.2,.1],[.4,.3],[.6,.1],[.8,.3],[1,.15]],[[.4,.3],[.46,.8],[.72,1]]],
 [[[0,0],[.12,.12],[.5,1],[.86,.5],[1,.42]],[[0,0],[-.06,.12],[.08,.2],[.12,.12]]]];
function cardConst(x,si,P,X,Y,S){x.save();x.strokeStyle=P.acc;x.globalAlpha=.75;x.lineWidth=1.6;x.lineJoin="round";const pts=new Map();
 for(const ln of ZOD_CON[si]){x.beginPath();ln.forEach(([a,b],i)=>{const px=X+a*S,py=Y+b*S*.7;pts.set(px+","+py,[px,py]);i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()}
 x.globalAlpha=1;x.fillStyle="#fff";for(const [px,py] of pts.values()){x.beginPath();x.arc(px,py,4.2,0,7);x.fill()}
 x.fillStyle=P.acc;x.font="600 20px Manrope, sans-serif";x.textAlign="right";if("letterSpacing" in x)x.letterSpacing="3px";x.fillText(T.signN[si].toUpperCase(),X+S,Y+S*.7+44);if("letterSpacing" in x)x.letterSpacing="0px";x.textAlign="left";x.restore()}
function cardScene(x,P,hi,el,rnd,W,H){const HZ=800,night=hi===3;
 const grad=(y0,y1,a,b)=>{const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
 /* aurora on night cards */
 if(night){for(let k=0;k<3;k++){const y0=150+k*90+rnd()*40,ph=rnd()*6;x.save();x.globalCompositeOperation="lighter";
  for(let px=0;px<W;px+=4){const yy=y0+Math.sin(px*.006+ph)*60+Math.sin(px*.017+ph*2)*18,h=120+Math.sin(px*.01+ph)*50;
   const g=x.createLinearGradient(0,yy-h,0,yy);g.addColorStop(0,"rgba(120,90,255,0)");g.addColorStop(.7,k%2?"rgba(110,230,200,.07)":"rgba(170,120,255,.08)");g.addColorStop(1,"rgba(110,230,200,0)");x.fillStyle=g;x.fillRect(px,yy-h,4,h)}x.restore()}}
 /* light rays on the brightest days */
 const cx=200+rnd()*680,cy=el===3?HZ:el===0?HZ-40:HZ-70,R=night?64:hi===2?88:120;
 if(hi===0){x.save();x.translate(cx,cy);for(let i=0;i<18;i++){x.rotate(Math.PI/9);x.fillStyle="rgba(255,240,210,.10)";x.beginPath();x.moveTo(0,0);x.lineTo(900,-40);x.lineTo(900,40);x.fill()}x.restore()}
 const gl=x.createRadialGradient(cx,cy,R*.6,cx,cy,R*4.2);gl.addColorStop(0,P.glow);gl.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=gl;x.fillRect(0,0,W,H);
 if(night){const o=document.createElement("canvas");o.width=o.height=R*2+4;const q=o.getContext("2d");q.fillStyle=P.sun;q.beginPath();q.arc(R+2,R+2,R,0,7);q.fill();q.globalCompositeOperation="destination-out";q.beginPath();q.arc(R+2+R*.45,R+2-R*.3,R*.88,0,7);q.fill();x.drawImage(o,cx-R-2,cy-R-40)}
 else{x.fillStyle=P.sun;x.beginPath();x.arc(cx,cy,R,0,7);x.fill()}
 const [c1,c2,c3]=P.ridge;
 if(el===0){/* fire: desert dunes */
  [[HZ-10,c1,90],[HZ+110,c2,110],[HZ+240,c3,120]].forEach(([b,col,amp],i)=>{const p1=rnd()*W,p2=rnd()*W;x.fillStyle=col;x.beginPath();x.moveTo(0,H);x.lineTo(0,b);
   x.bezierCurveTo(p1*.6,b-amp,p1,b-amp*.2,W*.5,b+10);x.bezierCurveTo(W*.5+p2*.3,b-amp*1.1,W-p2*.2,b-amp*.4,W,b-20);x.lineTo(W,H);x.fill();
   x.strokeStyle="rgba(255,255,255,.28)";x.lineWidth=3;x.beginPath();x.moveTo(0,b);x.bezierCurveTo(p1*.6,b-amp,p1,b-amp*.2,W*.5,b+10);x.stroke();
   x.strokeStyle="rgba(255,255,255,.12)";x.lineWidth=2;for(let r=0;r<5;r++){const yy=b+40+r*26+i*6;x.beginPath();x.moveTo(60+rnd()*200,yy);x.quadraticCurveTo(W/2,yy-30,W-60-rnd()*200,yy+10);x.stroke()}});
 }else if(el===1){/* earth: peaks, snow and pines */
  const ridge=(base,amp,col,snow)=>{const n=9,pts=[];for(let i=0;i<=n;i++)pts.push([i*W/n+(rnd()-.5)*50,base-(i%2?amp*(.55+rnd()*.45):amp*.15*rnd())]);
   x.fillStyle=col;x.beginPath();x.moveTo(0,H);pts.forEach(([a,b])=>x.lineTo(a,b));x.lineTo(W,H);x.fill();
   if(snow){x.fillStyle="rgba(255,255,255,.75)";for(let i=1;i<n;i+=2){const [a,b]=pts[i],[a0,b0]=pts[i-1],[a1,b1]=pts[i+1],t=.22;x.beginPath();x.moveTo(a,b);x.lineTo(a+(a1-a)*t,b+(b1-b)*t);x.lineTo(a+(a1-a)*t*.5,b+(b1-b)*t*.7);x.lineTo(a+(a0-a)*t*.4,b+(b0-b)*t*.8);x.lineTo(a+(a0-a)*t,b+(b0-b)*t);x.fill()}}};
  ridge(HZ+20,300,c1,true);ridge(HZ+150,180,c2,false);
  x.fillStyle=c3;x.beginPath();x.moveTo(0,H);x.lineTo(0,HZ+260);x.quadraticCurveTo(W*.5,HZ+180+rnd()*60,W,HZ+250);x.lineTo(W,H);x.fill();
  for(let i=0;i<26;i++){const tx=rnd()*W,base=HZ+240+rnd()*120,h=70+rnd()*110,w=h*.36;x.beginPath();for(let k=0;k<4;k++){const yy=base-h+k*h*.24;x.moveTo(tx,yy);x.lineTo(tx-w*(.45+k*.2),yy+h*.36);x.lineTo(tx+w*(.45+k*.2),yy+h*.36)}x.fill();x.fillRect(tx-3,base,6,14)}
 }else if(el===2){/* air: sea of clouds and birds */
  [[HZ-20,"rgba(255,255,255,.55)",70],[HZ+90,c1,85],[HZ+200,c2,95],[HZ+320,c3,105]].forEach(([b,col,r])=>{x.fillStyle=col;x.beginPath();x.moveTo(0,H);x.lineTo(0,b);
   for(let px=-r;px<W+r;px+=r*1.1){const rr=r*(.7+rnd()*.6);x.arc(px+r/2,b+10*rnd(),rr,Math.PI,0)}x.lineTo(W,b);x.lineTo(W,H);x.fill()});
  x.strokeStyle=P.txt==="#ffffff"?"rgba(255,255,255,.85)":"rgba(40,30,70,.6)";x.lineWidth=3;x.lineCap="round";const bx=150+rnd()*600,by=640+rnd()*60;
  for(let i=0;i<7;i++){const s=12+rnd()*10,px=bx+i*48+rnd()*30,py=by-Math.abs(i-3)*22+rnd()*14;x.beginPath();x.moveTo(px-s,py-s*.4);x.quadraticCurveTo(px-s*.4,py-s*.6,px,py);x.quadraticCurveTo(px+s*.4,py-s*.6,px+s,py-s*.4);x.stroke()}
 }else{/* water: sea, distant hills, path of light */
  x.fillStyle=c1;x.beginPath();x.moveTo(0,HZ);for(let px=0;px<=W;px+=10)x.lineTo(px,HZ-30-Math.abs(Math.sin(px*.006+rnd()*.02+1))*60*(px<W*.45?1:.3));x.lineTo(W,HZ);x.fill();
  x.fillStyle=grad(HZ,H,c2,c3);x.fillRect(0,HZ,W,H-HZ);
  x.save();x.globalCompositeOperation="lighter";for(let i=0;i<90;i++){const t=rnd(),yy=HZ+6+t*t*(H-HZ),w=(20+t*260)*(.4+rnd()*.8),ox=(rnd()-.5)*t*200;x.fillStyle=`rgba(255,240,230,${.10+(1-t)*.25})`;x.fillRect(cx+ox-w/2,yy,w,2+t*4)}x.restore();
  x.strokeStyle="rgba(255,255,255,.14)";x.lineWidth=2;for(let i=0;i<40;i++){const t=rnd(),yy=HZ+20+t*(H-HZ),px=rnd()*W,w=30+t*120;x.beginPath();x.moveTo(px,yy);x.quadraticCurveTo(px+w/2,yy-6,px+w,yy);x.stroke()}}
}
/* soft film grain so the gradients feel printed rather than flat */
function cardGrain(x,W,H){const d=x.getImageData(0,0,W,H),a=d.data;for(let i=0;i<a.length;i+=4){const n=(Math.random()-.5)*10;a[i]+=n;a[i+1]+=n;a[i+2]+=n}x.putImageData(d,0,0)}
L.ru.signN=["Овен","Телец","Близнецы","Рак","Лев","Дева","Весы","Скорпион","Стрелец","Козерог","Водолей","Рыбы"];
L.en.signN=["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
