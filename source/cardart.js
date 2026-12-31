/* Illustrated scenes for the day card, one per tone of the day:
   0 favourable  - golden sunrise over the sea, a meadow of flowers, gulls
   1 steady      - hot-air balloons over a sea of clouds at sunset
   2 mixed       - lavender field running to a soft sunset, a lone tree
   3 needs care  - a cosy window at night: moon, town lights, candles and tea
   Positions and details are seeded by the person and the date. */
function cardScene(x,P,hi,rnd,W,H){
 const lg=(x0,y0,x1,y1,st)=>{const g=x.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>g.addColorStop(o,c));return g};
 const rg=(cx,cy,r0,r1,st)=>{const g=x.createRadialGradient(cx,cy,r0,cx,cy,r1);st.forEach(([o,c])=>g.addColorStop(o,c));return g};
 const glow=(cx,cy,r,c)=>{x.fillStyle=rg(cx,cy,0,r,[[0,c],[1,"rgba(255,255,255,0)"]]);x.fillRect(cx-r,cy-r,2*r,2*r)};
 const SP="M0 -10C.9 -2.3 2.3 -.9 10 0C2.3 .9 .9 2.3 0 10C-.9 2.3 -2.3 .9 -10 0C-2.3 -.9 -.9 -2.3 0 -10Z";
 const sparkle=(sx,sy,s,c)=>{x.save();x.translate(sx,sy);x.scale(s,s);x.fillStyle=c;x.fill(new Path2D(SP));x.restore()};
 const avoidText=(sy)=>sy>250&&sy<640;
 const flower=(fx,fy,r,col,mid,rot)=>{x.save();x.translate(fx,fy);x.rotate(rot);x.fillStyle=col;for(let k=0;k<5;k++){x.rotate(Math.PI*2/5);x.beginPath();x.ellipse(0,-r*.62,r*.42,r*.62,0,0,7);x.fill()}x.fillStyle=mid;x.beginPath();x.arc(0,0,r*.3,0,7);x.fill();x.restore()};
 const puff=(cx,cy,w,h,top,bot)=>{x.fillStyle=lg(0,cy-h,0,cy+h*.6,[[0,top],[1,bot]]);x.beginPath();const n=Math.max(3,Math.round(w/(h*.9)));
  for(let k=0;k<n;k++){const px=cx-w/2+(k+.5)*w/n,rr=h*(.55+rnd()*.5)*(1-Math.abs(k/(n-1||1)-.5)*.6);x.moveTo(px+rr,cy);x.arc(px,cy-rr*.3,rr,0,7)}x.rect(cx-w/2,cy-h*.25,w,h*.5);x.fill()};
 const gull=(gx,gy,s,c)=>{x.strokeStyle=c;x.lineWidth=Math.max(1.6,s/7);x.lineCap="round";x.beginPath();x.moveTo(gx-s,gy-s*.35);x.quadraticCurveTo(gx-s*.45,gy-s*.75,gx,gy);x.quadraticCurveTo(gx+s*.45,gy-s*.75,gx+s,gy-s*.35);x.stroke()};

 if(hi===0){/* ---------- sunrise over the sea ---------- */
  const HZ=800,cx=300+rnd()*480;
  x.fillStyle=lg(0,0,0,HZ,[[0,"#f39aa6"],[.45,"#ffb9a0"],[.8,"#ffd9a8"],[1,"#fff0c9"]]);x.fillRect(0,0,W,HZ);
  x.save();x.translate(cx,HZ);for(let i=0;i<24;i++){x.rotate(Math.PI/12);x.fillStyle=`rgba(255,244,214,${i%2?.07:.12})`;x.beginPath();x.moveTo(0,0);x.lineTo(1400,-70);x.lineTo(1400,70);x.fill()}x.restore();
  glow(cx,HZ,560,"rgba(255,236,190,.95)");
  for(let i=0;i<7;i++){const cy=560+i*32+rnd()*20,w=260+rnd()*380,ccx=rnd()*W;x.fillStyle=lg(0,cy-14,0,cy+14,[[0,"rgba(255,250,240,.55)"],[1,"rgba(240,150,160,.35)"]]);x.beginPath();x.ellipse(ccx,cy,w/2,9+rnd()*8,0,0,7);x.fill()}
  x.fillStyle="#fff7e2";x.beginPath();x.arc(cx,HZ,118,Math.PI,0);x.fill();glow(cx,HZ-20,170,"rgba(255,255,240,.7)");
  x.fillStyle=lg(0,HZ,0,H,[[0,"#f6b9a5"],[.35,"#e79aa6"],[1,"#a8679a"]]);x.fillRect(0,HZ,W,H-HZ);
  x.fillStyle="rgba(150,90,130,.55)";x.beginPath();x.moveTo(0,HZ);x.quadraticCurveTo(120,HZ-46,260,HZ-18);x.quadraticCurveTo(330,HZ-30,380,HZ);x.fill();
  x.save();x.globalCompositeOperation="lighter";for(let i=0;i<140;i++){const t=rnd(),yy=HZ+4+t*t*420,w=(18+t*300)*(.3+rnd()*.9),ox=(rnd()-.5)*(40+t*260);x.fillStyle=`rgba(255,236,200,${.12+(1-t)*.3})`;x.fillRect(cx+ox-w/2,yy,w,2+t*4)}x.restore();
  for(let i=0;i<6;i++)gull(150+rnd()*780,660+rnd()*90,10+rnd()*14,"rgba(110,60,90,.75)");
  x.fillStyle=lg(0,880,0,H,[[0,"#eaa7a2"],[1,"#a5668f"]]);x.beginPath();x.moveTo(0,840);x.quadraticCurveTo(300,860,600,H);x.lineTo(0,H);x.fill();
  x.fillStyle=lg(0,880,0,H,[[0,"#e59aa4"],[1,"#a5668f"]]);x.beginPath();x.moveTo(W,830);x.quadraticCurveTo(780,860,480,H);x.lineTo(W,H);x.fill();
  const inMeadow=(px,py)=>(px<600&&py>850+(px/600)*(H-850)*.85)||(px>480&&py>840+((W-px)/600)*(H-840)*.85);
  x.strokeStyle="rgba(120,70,100,.45)";x.lineWidth=2;for(let i=0;i<260;i++){const px=rnd()*W,py=840+rnd()*510;if(!inMeadow(px,py))continue;const hh=14+(py-840)/12;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+(rnd()-.5)*12,py-hh*.6,px+(rnd()-.5)*18,py-hh);x.stroke()}
  const FC=["#fff8f0","#ffd8e2","#ffc46b","#f7a3b8","#ffffff"];
  for(let i=0;i<320;i++){const px=rnd()*W,py=840+rnd()*510;if(!inMeadow(px,py))continue;const r=4+(py-840)/26+rnd()*3;x.strokeStyle="rgba(110,80,80,.5)";x.lineWidth=1.5;x.beginPath();x.moveTo(px,py);x.lineTo(px+(rnd()-.5)*6,py+r*2.2);x.stroke();flower(px,py,r,FC[Math.floor(rnd()*FC.length)],"#f3a64a",rnd()*6)}
  for(let i=0;i<14;i++){const sx=rnd()*W,sy=rnd()*900;if(!avoidText(sy))sparkle(sx,sy,.6+rnd()*.8,"rgba(255,255,255,.8)")}
 }else if(hi===1){/* ---------- balloons over a sea of clouds ---------- */
  const cx=260+rnd()*560;
  x.fillStyle=lg(0,0,0,H,[[0,"#5f56c2"],[.4,"#a684d6"],[.68,"#f0a9c4"],[.85,"#ffd0b4"],[1,"#ffe6cc"]]);x.fillRect(0,0,W,H);
  for(let i=0;i<40;i++){const sx=rnd()*W,sy=rnd()*420,r=rnd();if(avoidText(sy))continue;x.fillStyle=`rgba(255,255,255,${.3+r*.6})`;x.beginPath();x.arc(sx,sy,.8+r*1.8,0,7);x.fill()}
  sparkle(80+rnd()*200,230,1.4,"rgba(255,255,255,.9)");sparkle(820+rnd()*180,210,1.1,"rgba(255,255,255,.8)");
  glow(cx,900,600,"rgba(255,214,190,.85)");x.fillStyle="#fff2e2";x.beginPath();x.arc(cx,900,105,0,7);x.fill();
  for(let i=0;i<4;i++){const cy=640+rnd()*120,ccx=rnd()*W;x.fillStyle="rgba(255,225,235,.35)";x.beginPath();x.ellipse(ccx,cy,160+rnd()*160,8+rnd()*8,0,0,7);x.fill()}
  [[900,"#fff3f2","#e3b4d0",130],[990,"#ffe9ef","#c99ad0",150],[1090,"#f9dbe8","#a982c4",170],[1200,"#ecd0ea","#8b6ab4",190]].forEach(([cy,t,b,h])=>{for(let px=-80;px<W+120;px+=h*1.2)puff(px+rnd()*60,cy+rnd()*30,h*1.6,h*.55,t,b)});
  const balloon=(bx,by,r,cols)=>{x.save();const env=new Path2D();env.moveTo(bx,by+r*1.32);env.bezierCurveTo(bx-r*.32,by+r*1.06,bx-r*1.02,by+r*.62,bx-r,by);env.arc(bx,by,r,Math.PI,0);env.bezierCurveTo(bx+r*1.02,by+r*.62,bx+r*.32,by+r*1.06,bx,by+r*1.32);
   x.save();x.clip(env);x.fillStyle=cols[0];x.fillRect(bx-r*1.1,by-r*1.1,r*2.2,r*2.6);for(let k=4;k>=1;k--){x.fillStyle=cols[k%cols.length];x.beginPath();x.ellipse(bx,by+r*.2,r*k/4.4,r*1.6,0,0,7);x.fill();x.fillStyle=cols[(k+1)%cols.length];x.beginPath();x.ellipse(bx,by+r*.2,r*(k-.5)/4.4,r*1.6,0,0,7);x.fill()}
   x.fillStyle=rg(bx-r*.4,by-r*.45,r*.1,r*1.6,[[0,"rgba(255,255,255,.45)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(60,30,90,.35)"]]);x.fillRect(bx-r*1.1,by-r*1.1,r*2.2,r*2.6);x.restore();
   x.strokeStyle="rgba(70,40,80,.7)";x.lineWidth=Math.max(1,r/40);x.beginPath();x.moveTo(bx-r*.16,by+r*1.3);x.lineTo(bx-r*.14,by+r*1.62);x.moveTo(bx+r*.16,by+r*1.3);x.lineTo(bx+r*.14,by+r*1.62);x.stroke();
   x.fillStyle="#8a5a4a";x.fillRect(bx-r*.17,by+r*1.6,r*.34,r*.24);x.fillStyle="rgba(255,255,255,.25)";x.fillRect(bx-r*.17,by+r*1.6,r*.34,r*.05);x.restore()};
  const B=[["#ffd36e","#ff8fa3","#fff1d6"],["#7fd3c3","#fff4e6","#ff9f8a"],["#c6a5ff","#ffe1f0","#8f6ae0"],["#ff9f7a","#ffe08a","#ffffff"]];
  const sh=Math.floor(rnd()*4);balloon(560+rnd()*80,860,22,B[(sh+3)%4]);balloon(360+rnd()*60,720,16,B[(sh+2)%4]);balloon(880+rnd()*80,700,62,B[(sh+1)%4]);balloon(190+rnd()*60,830,98,B[sh]);
 }else if(hi===2){/* ---------- lavender field at sunset ---------- */
  const HZ=830,vx=440+rnd()*200,cx=vx+(rnd()-.5)*300;
  x.fillStyle=lg(0,0,0,HZ,[[0,"#86aee8"],[.45,"#b9c2f0"],[.78,"#e9c8e6"],[1,"#ffd4bd"]]);x.fillRect(0,0,W,HZ);
  for(let i=0;i<4;i++){const cy=262+rnd()*26,ccx=i%2?W-40-rnd()*120:40+rnd()*120;puff(ccx,cy,240+rnd()*120,46+rnd()*18,"rgba(255,255,255,.85)","rgba(214,200,240,.7)")}
  for(let i=0;i<3;i++){x.fillStyle="rgba(255,255,255,.4)";x.beginPath();x.ellipse(rnd()*W,680+i*40,200+rnd()*200,7,0,0,7);x.fill()}
  glow(cx,HZ,480,"rgba(255,226,200,.95)");x.fillStyle="#fff4e4";x.beginPath();x.arc(cx,HZ,80,Math.PI,0);x.fill();
  x.fillStyle="#b3a6dc";x.beginPath();x.moveTo(0,HZ);const ph=rnd()*6;for(let px=0;px<=W;px+=20)x.lineTo(px,HZ-22-Math.sin(px*.008+ph)*16);x.lineTo(W,HZ);x.fill();
  const tx=vx>540?180+rnd()*120:780+rnd()*120,ty=HZ+6;x.fillStyle="#5a4a86";x.fillRect(tx-4,ty-60,8,62);for(let k=0;k<10;k++){x.beginPath();x.arc(tx+(rnd()-.5)*76,ty-74-rnd()*50,22+rnd()*14,0,7);x.fill()}
  x.fillStyle=lg(0,HZ,0,H,[[0,"#9c8fc4"],[1,"#4f4f72"]]);x.fillRect(0,HZ,W,H-HZ);
  /* rows converging to the horizon: row i runs from (top) near the vanishing point to (bot) far below the card */
  const rows=26,D=6.2*(H-HZ),SC=["#b18be6","#9a6fdc","#c9a6f2","#8458cc","#d8bff7"];
  for(let i=-rows;i<=rows;i++){x.fillStyle=lg(0,HZ,0,H,[[0,"#a993dc"],[.5,"#8a62c7"],[1,"#6a3fae"]]);x.beginPath();x.moveTo(vx+i*2.2,HZ+1);x.lineTo(vx+(i+.55)*2.2,HZ+1);x.lineTo(vx+(i+.55)*95*6.2,HZ+D);x.lineTo(vx+i*95*6.2,HZ+D);x.fill()}
  for(let i=-rows;i<=rows;i++){const tX=vx+(i+.27)*2.2,bX=vx+(i+.27)*95*6.2;for(let k=0;k<70;k++){const u=Math.pow(k/70,1.7),yy=HZ+3+u*(H-HZ),t=(yy-HZ)/D,px=tX+t*(bX-tX)+(rnd()-.5)*(2+u*50);
    if(px<-20||px>W+20)continue;const s=1.4+u*13;x.fillStyle=SC[Math.floor(rnd()*SC.length)];x.beginPath();x.ellipse(px,yy-s,s*.45,s*1.2,(rnd()-.5)*.3,0,7);x.fill()}}
  for(let i=0;i<40;i++){const side=i%2,px=side?W-rnd()*230:rnd()*230,py=950+rnd()*130;x.strokeStyle="#6f8f6a";x.lineWidth=2.4;x.beginPath();x.moveTo(px,py+90);x.quadraticCurveTo(px+(rnd()-.5)*20,py+40,px+(rnd()-.5)*12,py);x.stroke();
   for(let k=0;k<7;k++){x.fillStyle=SC[k%SC.length];x.beginPath();x.ellipse(px+(k%2?4:-4),py+k*7-10,5.5,8,k%2?.4:-.4,0,7);x.fill()}}
  for(let i=0;i<5;i++)gull(140+rnd()*800,690+rnd()*70,9+rnd()*12,"rgba(80,60,120,.7)");
 }else{/* ---------- cosy window at night ---------- */
  const wx=90,ww=W-180,wtop=250,wbot=1010;
  x.fillStyle=lg(0,0,0,H,[[0,"#2a1f4a"],[1,"#1b1433"]]);x.fillRect(0,0,W,H);
  glow(W/2,700,700,"rgba(255,190,120,.18)");
  const win=new Path2D();win.moveTo(wx,wbot);win.lineTo(wx,wtop+ww/2);win.arc(W/2,wtop+ww/2,ww/2,Math.PI,0);win.lineTo(wx+ww,wbot);win.closePath();
  x.save();x.clip(win);
  x.fillStyle=lg(0,wtop,0,wbot,[[0,"#141243"],[.6,"#3a2c7a"],[1,"#7a5aa8"]]);x.fillRect(0,0,W,H);
  x.save();x.globalCompositeOperation="lighter";for(let k=0;k<2;k++){const y0=380+k*80,ph=rnd()*6;for(let px=wx;px<wx+ww;px+=4){const yy=y0+Math.sin(px*.006+ph)*50,h=110;x.fillStyle=lg(0,yy-h,0,yy,[[0,"rgba(0,0,0,0)"],[.7,k?"rgba(110,230,200,.07)":"rgba(180,130,255,.08)"],[1,"rgba(0,0,0,0)"]]);x.fillRect(px,yy-h,4,h)}}x.restore();
  for(let i=0;i<110;i++){const sx=wx+rnd()*ww,sy=wtop+rnd()*560,r=rnd();x.fillStyle=`rgba(255,255,255,${.3+r*.6})`;if(r>.93&&!avoidText(sy))sparkle(sx,sy,.7+r*.6,"#fff");else{x.beginPath();x.arc(sx,sy,.8+r*1.6,0,7);x.fill()}}
  const mx=rnd()<.5?260+rnd()*80:740+rnd()*80,my=710;glow(mx,my,260,"rgba(220,210,255,.45)");x.fillStyle=rg(mx-18,my-18,10,72,[[0,"#fffdf4"],[1,"#e6dcff"]]);x.beginPath();x.arc(mx,my,62,0,7);x.fill();
  x.fillStyle="rgba(170,150,210,.35)";[[-20,-14,13],[18,10,9],[-6,24,7],[24,-22,6]].forEach(([a,b,r])=>{x.beginPath();x.arc(mx+a,my+b,r,0,7);x.fill()});
  /* sleeping town */
  x.fillStyle="#241b48";x.beginPath();x.moveTo(wx,wbot);let px=wx;while(px<wx+ww){const bw=40+rnd()*70,bh=50+rnd()*110;x.lineTo(px,880-bh);if(rnd()<.3)x.lineTo(px+bw/2,880-bh-30);x.lineTo(px+bw,880-bh);px+=bw}x.lineTo(wx+ww,wbot);x.fill();
  for(let i=0;i<80;i++){x.fillStyle=`rgba(255,${200+rnd()*40|0},${120+rnd()*60|0},${.5+rnd()*.5})`;x.fillRect(wx+rnd()*ww,800+rnd()*160,5,7)}
  x.fillStyle="#1d1640";x.beginPath();x.moveTo(wx,wbot);x.lineTo(wx,960);x.quadraticCurveTo(W/2,900,wx+ww,950);x.lineTo(wx+ww,wbot);x.fill();
  x.restore();
  /* frame and curtains */
  x.strokeStyle="#5b4588";x.lineWidth=22;x.stroke(win);x.strokeStyle="rgba(255,220,180,.18)";x.lineWidth=3;x.stroke(win);
  const curtain=(side)=>{const x0=side?W:0,d=side?-1:1;x.fillStyle=lg(x0,0,x0+d*230,0,[[0,"#6d3f78"],[.5,"#8d5596"],[1,"#5a3366"]]);x.beginPath();x.moveTo(x0,236);x.lineTo(x0+d*200,236);x.bezierCurveTo(x0+d*170,500,x0+d*60,640,x0+d*110,760);x.bezierCurveTo(x0+d*150,880,x0+d*120,980,x0+d*90,1040);x.lineTo(x0,1040);x.fill();
   x.strokeStyle="rgba(40,15,50,.35)";x.lineWidth=3;for(let k=1;k<5;k++){x.beginPath();x.moveTo(x0+d*k*38,236);x.bezierCurveTo(x0+d*k*32,500,x0+d*k*14,660,x0+d*k*24,760);x.stroke()}
   x.fillStyle="#e7c48a";x.beginPath();x.ellipse(x0+d*80,760,20,8,d*.3,0,7);x.fill()};
  curtain(0);curtain(1);
  /* fairy lights */
  x.strokeStyle="rgba(60,40,70,.8)";x.lineWidth=2;x.beginPath();x.moveTo(70,240);for(let k=1;k<=6;k++)x.quadraticCurveTo(70+(k-.5)*156,285,70+k*156,240);x.stroke();
  const FL=["#ffd27a","#ffb0c8","#c9b4ff","#a8f0dc"];for(let k=0;k<25;k++){const seg=Math.floor(k/4.17),lt=k/4.17-seg,bx=70+seg*156+lt*156,by=240+45*lt*(1-lt)*2;const c=FL[k%4];glow(bx,by+8,30,c+"88");x.fillStyle=c;x.beginPath();x.ellipse(bx,by+8,5,7,0,0,7);x.fill()}
  /* sill with candles, tea and a plant */
  x.fillStyle=lg(0,1000,0,1046,[[0,"#7a5a9a"],[1,"#4a356c"]]);x.fillRect(40,1000,W-80,46);x.fillStyle="rgba(255,230,200,.25)";x.fillRect(40,1000,W-80,4);
  const candle=(cx2,h,w)=>{glow(cx2,1000-h-16,140,"rgba(255,190,110,.45)");x.fillStyle=lg(cx2-w/2,0,cx2+w/2,0,[[0,"#f3e6d6"],[1,"#d6c2b0"]]);x.fillRect(cx2-w/2,1000-h,w,h);x.fillStyle="#3a2a2a";x.fillRect(cx2-1,1000-h-6,2,6);
   x.fillStyle=rg(cx2,1000-h-16,1,14,[[0,"#fffbe0"],[.5,"#ffcf6a"],[1,"rgba(255,140,60,0)"]]);x.beginPath();x.ellipse(cx2,1000-h-16,7,14,0,0,7);x.fill()};
  const c0=160+rnd()*60;candle(c0,110,34);candle(c0+52,70,30);
  const tcx=760+rnd()*60;x.fillStyle="#efe6f7";x.beginPath();x.moveTo(tcx-46,940);x.lineTo(tcx+46,940);x.quadraticCurveTo(tcx+44,998,tcx,998);x.quadraticCurveTo(tcx-44,998,tcx-46,940);x.fill();
  x.strokeStyle="#efe6f7";x.lineWidth=7;x.beginPath();x.arc(tcx+50,962,15,-1.3,1.3);x.stroke();x.fillStyle="#b06a4a";x.beginPath();x.ellipse(tcx,943,42,7,0,0,7);x.fill();
  x.strokeStyle="rgba(255,255,255,.35)";x.lineWidth=3;for(let k=0;k<3;k++){const sx=tcx-18+k*18;x.beginPath();x.moveTo(sx,925);x.bezierCurveTo(sx-14,900,sx+14,880,sx,850);x.stroke()}
  const pcx=540+rnd()*60;x.fillStyle="#c98b6a";x.beginPath();x.moveTo(pcx-30,950);x.lineTo(pcx+30,950);x.lineTo(pcx+22,1000);x.lineTo(pcx-22,1000);x.fill();
  x.fillStyle="#7fb39a";for(let k=0;k<7;k++){x.save();x.translate(pcx,950);x.rotate(-1.3+k*.43);x.beginPath();x.ellipse(0,-34,10,30,0,0,7);x.fill();x.restore()}
  x.fillStyle="#1b1433";x.fillRect(0,1046,W,H-1046);
 }
}
/* soft film grain so the picture feels printed rather than flat */
function cardGrain(x,W,H){const d=x.getImageData(0,0,W,H),a=d.data;for(let i=0;i<a.length;i+=4){const n=(Math.random()-.5)*9;a[i]+=n;a[i+1]+=n;a[i+2]+=n}x.putImageData(d,0,0)}
