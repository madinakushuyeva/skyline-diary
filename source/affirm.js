/* Affirmation of the day (chosen by the person's tone of the day) and the downloadable picture card */
Object.assign(L.ru.ui,{affH:"Аффирмация дня",recDo:"Используйте",recCare:"Будьте внимательны",cardTone:"Тон дня"});
Object.assign(L.en.ui,{affH:"Affirmation of the day",recDo:"Lean into",recCare:"Take care",cardTone:"Tone of the day"});
/* index matches headIdx: 0 favourable, 1 steady, 2 mixed, 3 needs care */
L.ru.affTone=[
 ["Сегодня мир на моей стороне, и я смело иду навстречу своим желаниям.","Я открываю двери новым возможностям.","Моя энергия притягивает нужных людей и удачные события.","Я позволяю себе мечтать масштабно и действовать уверенно.","Всё, что я начинаю сегодня, наполнено светом и смыслом.","Я доверяю этому дню и беру от него лучшее.","Во мне достаточно смелости, чтобы сказать «да» своей мечте.","Я сияю и делюсь своим светом с другими."],
 ["Я двигаюсь в своём ритме, и у меня всё получается.","Мои усилия приносят плоды, шаг за шагом.","Я замечаю хорошее и умножаю его.","Я спокойно и уверенно делаю то, что важно для меня.","Каждый мой выбор приближает меня к цели.","Я благодарю этот день за возможности и ясность.","У меня есть всё, чтобы справиться с задачами сегодня.","Я действую легко и с удовольствием."],
 ["Я сохраняю равновесие, что бы ни происходило вокруг.","Я выбираю главное и отпускаю лишнее.","Я гибко принимаю перемены и нахожу в них пользу.","Мой внутренний покой — моя опора.","Я слушаю себя и делаю выбор из спокойствия.","Я принимаю этот день таким, какой он есть, и нахожу в нём хорошее.","Я двигаюсь мягко, но уверенно.","Всё складывается в своё время."],
 ["Я бережно отношусь к себе, и этого достаточно.","Сегодня я замедляюсь и берегу свои силы.","Трудности временны, а моя сила остаётся со мной.","Я разрешаю себе отдых, и это тоже движение вперёд.","Я дышу спокойно и делаю один шаг за раз.","Даже в непростой день я остаюсь на своей стороне.","Я выбираю мягкость к себе и к другим.","После любой бури наступает ясное небо."]];
L.en.affTone=[
 ["Today the world is on my side, and I boldly move toward what I want.","I open the door to new opportunities.","My energy attracts the right people and lucky events.","I allow myself to dream big and act with confidence.","Everything I begin today is full of light and meaning.","I trust this day and take the best from it.","I have the courage to say yes to my dream.","I shine and share my light with others."],
 ["I move at my own rhythm, and things work out for me.","My efforts bear fruit, step by step.","I notice the good and multiply it.","I calmly and confidently do what matters to me.","Every choice I make brings me closer to my goal.","I am grateful to this day for its chances and clarity.","I have everything I need to handle today.","I act with ease and enjoyment."],
 ["I keep my balance, whatever happens around me.","I choose what matters and let go of the rest.","I meet change with flexibility and find the good in it.","My inner calm is my anchor.","I listen to myself and choose from a calm place.","I accept this day as it is and find the good in it.","I move gently but surely.","Everything comes together in its own time."],
 ["I treat myself gently, and that is enough.","Today I slow down and protect my energy.","Difficulties pass; my strength stays with me.","I allow myself to rest, and that is progress too.","I breathe calmly and take one step at a time.","Even on a hard day, I stay on my own side.","I choose gentleness toward myself and others.","After every storm comes a clear sky."]];
function affSeed(S0){const s=(S0&&(S0.name||"")+natKey(S0))+"|"+ymd(day);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
/* each person gets their own phrase: the tone of their day picks the set, their chart and the date pick the phrase */
function dayAff(f,S0){const set=T.affTone[headIdx(f.score)];return set[affSeed(S0||profile)%set.length]}
function dayRecs(f){const out=[],good=f.list.find(x=>x.v>=0),bad=f.list.find(x=>x.v<0);
 if(good)out.push({k:"good",l:U("recDo"),h:T.np[good.n][2],t:T.tx[good.t][0]});
 if(bad)out.push({k:"bad",l:U("recCare"),h:T.np[bad.n][2],t:T.tx[bad.t][1]});return out}
{const _te=todayExtras;todayExtras=function(f,S0){_te(f,S0);const el=$("tAff");if(!el)return;
 el.innerHTML=`<div class="card aff aff-${headIdx(f.score)}"><p class="aff-k">${U("affH")}</p><p class="aff-t">${esc(dayAff(f,S0))}</p></div>`}}
/* scene palettes by tone: dawn, lavender sunset, soft morning, starry night */
const CARD_PAL=[
 {sky:["#f59a9a","#ffc2a6","#ffe6c6"],sun:"#fff4d6",glow:"rgba(255,222,170,.9)",ridge:["#efa3b2","#cf7fa4","#9c5a92"],txt:"#3a1d3f",acc:"#9c4f7d",stars:8,clouds:true,sunY:800},
 {sky:["#7d6fd6","#c592d2","#ffcdbd"],sun:"#fff0dc",glow:"rgba(255,210,190,.85)",ridge:["#b385cc","#8461ae","#4f3a7d"],txt:"#ffffff",acc:"#ffe3f1",stars:30,clouds:true,sunY:810},
 {sky:["#8fb8ea","#c3d3f4","#efe6fb"],sun:"#ffffff",glow:"rgba(255,255,255,.9)",ridge:["#b3bfe9","#8d93d3","#5f5ea8"],txt:"#24204f",acc:"#5b50a8",stars:10,clouds:true,sunY:250},
 {sky:["#16143f","#33296f","#6b4f9e"],sun:"#f4ecff",glow:"rgba(200,180,255,.55)",ridge:["#4d3f8a","#33296b","#1d1945"],txt:"#ffffff",acc:"#d9c8ff",stars:90,clouds:false,sunY:230,moon:true}];
shareCard=async function(f,S0){const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 try{await document.fonts.load("64px Marcellus");await document.fonts.load("34px Manrope");await document.fonts.load("700 34px Manrope")}catch(e){}
 const hi=headIdx(f.score),P=CARD_PAL[hi];let sd=affSeed(S0)||1;const rnd=()=>{sd=Math.imul(sd^sd>>>15,1|sd);sd^=sd+Math.imul(sd^sd>>>7,61|sd);return((sd^sd>>>14)>>>0)/4294967296};
 /* sky */
 const sg=x.createLinearGradient(0,0,0,H);sg.addColorStop(0,P.sky[0]);sg.addColorStop(.55,P.sky[1]);sg.addColorStop(1,P.sky[2]);x.fillStyle=sg;x.fillRect(0,0,W,H);
 /* stars */
 const SPD="M0 -10C.9 -2.3 2.3 -.9 10 0C2.3 .9 .9 2.3 0 10C-.9 2.3 -2.3 .9 -10 0C-2.3 -.9 -.9 -2.3 0 -10Z";
 for(let i=0;i<P.stars;i++){const sx=rnd()*W,sy=rnd()*820,r=rnd();x.fillStyle=`rgba(255,255,255,${.35+r*.55})`;
  if(r>.9){x.save();x.translate(sx,sy);x.scale(.8+r,.8+r);x.fill(new Path2D(SPD));x.restore()}else{x.beginPath();x.arc(sx,sy,1+r*2.2,0,7);x.fill()}}
 /* sun or moon */
 const cx=hi===2?760+rnd()*160:hi===3?720+rnd()*200:240+rnd()*600,cy=P.sunY,R=hi===3?70:hi===2?90:130;
 const gl=x.createRadialGradient(cx,cy,R*.6,cx,cy,R*4);gl.addColorStop(0,P.glow);gl.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=gl;x.fillRect(0,0,W,H);
 if(P.moon){const o=document.createElement("canvas");o.width=o.height=R*2+4;const q=o.getContext("2d");q.fillStyle=P.sun;q.beginPath();q.arc(R+2,R+2,R,0,7);q.fill();q.globalCompositeOperation="destination-out";q.beginPath();q.arc(R+2+R*.45,R+2-R*.3,R*.88,0,7);q.fill();x.drawImage(o,cx-R-2,cy-R-2)}
 else{x.fillStyle=P.sun;x.globalAlpha=.95;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.globalAlpha=1}
 /* clouds */
 if(P.clouds)for(let i=0;i<4;i++){const kx=i%2?W-60-rnd()*200:60+rnd()*200,ky=(i<2?250:330)+rnd()*60,s=.8+rnd()*1.4;x.fillStyle=`rgba(255,255,255,${.18+rnd()*.22})`;x.beginPath();x.ellipse(kx,ky,130*s,26*s,0,0,7);x.ellipse(kx-40*s,ky-14*s,60*s,30*s,0,0,7);x.ellipse(kx+38*s,ky-20*s,70*s,36*s,0,0,7);x.fill()}
 /* mountain ridges, unique to the person and the day */
 P.ridge.forEach((col,i)=>{const base=860+i*120,amp=150-i*30,a=rnd()*6,b=rnd()*6,fq=.004+rnd()*.003;x.fillStyle=col;x.beginPath();x.moveTo(0,H);
  for(let px=0;px<=W;px+=6){const t=Math.abs(Math.sin(px*fq+a))*.65+Math.abs(Math.sin(px*fq*2.3+b))*.35;x.lineTo(px,base-amp*t+i*10)}x.lineTo(W,H);x.closePath();x.fill()});
 /* logo */
 {x.save();x.translate(64,36);x.scale(1.05,1.05);const PP=[[14,66,.34],[27,49,.46],[38,57,.3],[50,28,0],[62,51,.46],[73,43,.34],[86,66,.32]];x.lineCap="round";x.lineJoin="round";
  x.strokeStyle=P.txt;x.lineWidth=2.8;x.stroke(new Path2D("M6 80Q50 70 94 80"));x.strokeStyle=P.acc;x.lineWidth=1.6;x.beginPath();PP.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();
  const st=(a,b,s,fl)=>{x.save();x.translate(a,b);x.scale(s,s);x.fillStyle=fl;x.fill(new Path2D(SPD));x.restore()};PP.forEach(([a,b,s])=>s&&st(a,b,s,P.txt));st(50,28,1.15,"#ffffff");x.restore()}
 x.font="700 50px Manrope, sans-serif";x.fillStyle=P.txt;x.fillText("skyline",182,120);const wsk=x.measureText("skyline ").width;x.font="400 50px Manrope, sans-serif";x.fillStyle=P.acc;x.fillText("diary",182+wsk,120);
 x.fillStyle=P.txt;x.globalAlpha=.85;x.font="30px Manrope, sans-serif";x.fillText(fmtDay(day)+" · "+S0.name,80,192);x.globalAlpha=1;
 /* affirmation, centred over the sky */
 const aq=lang==="ru"?"«"+dayAff(f,S0)+"»":"\u201C"+dayAff(f,S0)+"\u201D";let fs=88,lines;for(;;){x.font=fs+"px Marcellus, serif";lines=wrapText(x,aq,920);if(lines.length<=3||fs<=56)break;fs-=4}
 const lh=Math.round(fs*1.22),top=hi===0||hi===1?300:360,blockH=lh*lines.length;let y=top+Math.max(0,(420-blockH)/2);
 x.textAlign="center";x.fillStyle=P.acc;x.font="700 24px Manrope, sans-serif";if("letterSpacing" in x)x.letterSpacing="5px";x.fillText(U("affH").toUpperCase(),W/2,y);if("letterSpacing" in x)x.letterSpacing="0px";
 y+=30;x.fillStyle=P.txt;x.font=fs+"px Marcellus, serif";x.shadowColor=P.txt==="#ffffff"?"rgba(20,10,50,.35)":"rgba(255,255,255,.5)";x.shadowBlur=18;
 for(const l of lines){y+=lh;x.fillText(l,W/2,y)}x.shadowBlur=0;x.textAlign="left";
 /* small recommendations panel at the bottom */
 const recs=dayRecs(f),px=60,pw=W-120,pad=30;x.font="23px Manrope, sans-serif";
 const rl=recs.map(r=>({r,lines:wrapText(x,r.t,pw-2*pad-28).slice(0,2)}));
 const ph=pad*2+rl.reduce((s,o)=>s+32+o.lines.length*31+10,0)+40,py=H-50-ph;
 x.fillStyle="rgba(255,255,255,.82)";x.beginPath();x.roundRect?x.roundRect(px,py,pw,ph,28):x.rect(px,py,pw,ph);x.fill();
 let yy=py+pad+6;const col={good:"#1f8a72",bad:"#c24f35"};
 for(const o of rl){yy+=22;x.fillStyle=col[o.r.k];x.beginPath();x.arc(px+pad+8,yy-8,7,0,7);x.fill();x.font="700 23px Manrope, sans-serif";x.fillText(o.r.l,px+pad+28,yy);const w1=x.measureText(o.r.l+"  ").width;
  x.fillStyle="#6c5d80";x.font="23px Manrope, sans-serif";x.fillText(o.r.h,px+pad+28+w1,yy);yy+=10;x.fillStyle="#3d2c55";for(const l of o.lines){yy+=31;x.fillText(l,px+pad+28,yy)}yy+=20}
 x.fillStyle="#6c5d80";x.font="22px Manrope, sans-serif";x.fillText("skyline diary",px+pad,py+ph-pad+4);x.textAlign="right";x.fillText(U("cardTone")+": "+f.score+"/100 · "+T.heads[hi],px+pw-pad,py+ph-pad+4);x.textAlign="left";
 const blob=await new Promise(r=>c.toBlob(r,"image/png"));
 try{await dlNS.save({filename:"skyline-diary-"+ymd(day)+".png",data:blob})}catch(e){if(e&&e.code!=="dismissed"&&e.code!=="declined"){const s=$("shareErr");if(s)s.textContent=U("shareFail")}}};
