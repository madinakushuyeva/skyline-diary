/* Affirmation and recommendations of the day: shown on Today and on the downloadable card */
Object.assign(L.ru.ui,{affH:"Аффирмация дня",recH:"Рекомендации на день",recDo:"Используйте",recCare:"Будьте внимательны",recMood:"Настроение",cardTone:"Тон дня"});
Object.assign(L.en.ui,{affH:"Affirmation of the day",recH:"Recommendations for the day",recDo:"Lean into",recCare:"Take care",recMood:"Mood",cardTone:"Tone of the day"});
L.ru.aff={sun:["Я выбираю себя и смело заявляю о своих целях.","Я сохраняю спокойствие и уважаю свой путь, ничего никому не доказывая."],
 moon:["Я бережно отношусь к своим чувствам и дарю себе тепло и заботу.","Мои эмоции — подсказка, а не приказ. Я делаю паузу и выбираю ответ."],
 mercury:["Мои слова точны и легко находят отклик.","Я говорю спокойно, проверяю детали и слышу других."],
 venus:["Я открываю сердце радости, красоте и любви.","Я ценю себя и не ищу подтверждения своей ценности у других."],
 mars:["Во мне достаточно сил, чтобы сделать главный шаг сегодня.","Я направляю энергию в дело, а не в спор."],
 jupiter:["Я принимаю возможности, которые приходят ко мне сегодня.","Я выбираю главное и расту в своём темпе."],
 saturn:["Каждый мой шаг строит прочное будущее.","Я справляюсь шаг за шагом, и терпение — моя сила."],
 uranus:["Я открываю новое и разрешаю себе меняться.","Я принимаю перемены и нахожу в них свободу."],
 neptune:["Я доверяю интуиции и вдохновению.","Я опираюсь на факты и бережно храню свои границы."],
 pluto:["Я отпускаю старое и освобождаю место для главного.","Мне не нужно всё контролировать: в умении отпускать — моя сила."]};
L.en.aff={sun:["I choose myself and speak my goals out loud.","I stay calm and honour my own path without proving anything to anyone."],
 moon:["I treat my feelings gently and give myself warmth and care.","My emotions are a signal, not a command. I pause and choose my response."],
 mercury:["My words are clear and easily heard.","I slow down, check the details and truly listen."],
 venus:["I open my heart to joy, beauty and love.","I value myself and don't need others to confirm my worth."],
 mars:["I have the strength to take the key step today.","I put my energy into action, not into conflict."],
 jupiter:["I welcome the opportunities coming my way today.","I choose what matters and grow at my own pace."],
 saturn:["Every step I take builds a solid future.","I handle things step by step; patience is my strength."],
 uranus:["I welcome the new and allow myself to change.","I accept change and find freedom in it."],
 neptune:["I trust my intuition and my inspiration.","I rely on facts and gently protect my boundaries."],
 pluto:["I let go of the old and make room for what matters.","I don't need to control everything; letting go is my strength."]};
L.ru.affMoon=["Я смело начинаю то, что давно ждёт моего решения.","Я замедляюсь и наслаждаюсь простыми радостями.","Я с интересом встречаю новые идеи и разговоры.","Мой дом и близкие люди — моя опора.","Я позволяю себе сиять и радоваться.","Я навожу порядок в делах и в мыслях.","Я выбираю гармонию и честные отношения.","Я доверяю своей глубине и силе.","Я вижу шире и верю в свой путь.","Я двигаюсь к цели уверенно и спокойно.","Я ценю свою непохожесть и свободу.","Я слушаю сердце и бережно отношусь к себе."];
L.en.affMoon=["I boldly start what has been waiting for my decision.","I slow down and enjoy simple pleasures.","I meet new ideas and conversations with curiosity.","My home and the people I love are my anchor.","I allow myself to shine and to feel joy.","I bring order to my plans and my thoughts.","I choose harmony and honest relationships.","I trust my depth and my strength.","I see the bigger picture and trust my path.","I move toward my goal with calm confidence.","I value my uniqueness and my freedom.","I listen to my heart and treat myself with care."];
/* the strongest influence sets the affirmation; with none, the Moon's sign does */
/* slow planets stay in aspect for weeks, so the day's choice rotates between the strongest influences and the Moon */
function dayAff(f){const c=[];for(const t of f.list.slice(0,3)){const a=T.aff[t.t]&&T.aff[t.t][t.v>=0?0:1];if(a&&!c.includes(a))c.push(a)}
 const m=T.affMoon[f.moonSign];if(!c.includes(m))c.splice(Math.min(1,c.length),0,m);const n=Math.floor(day.getTime()/864e5);return c[n%c.length]}
function dayRecs(f){const out=[],good=f.list.find(x=>x.v>=0),bad=f.list.find(x=>x.v<0);
 if(good)out.push({k:"good",l:U("recDo"),h:T.np[good.n][2],t:T.tx[good.t][0]});
 if(bad)out.push({k:"bad",l:U("recCare"),h:T.np[bad.n][2],t:T.tx[bad.t][1]});
 out.push({k:"moon",l:U("recMood"),h:"",t:T.moonPre+" "+T.signP[f.moonSign]+" "+T.moonTx[f.moonSign]});return out}
{const _te=todayExtras;todayExtras=function(f,S0){_te(f,S0);const el=$("tAff");if(!el)return;
 el.innerHTML=`<div class="card aff"><p class="aff-k">${U("affH")}</p><p class="aff-t">${esc(dayAff(f))}</p></div>`}}
shareCard=async function(f,S0){const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 try{await document.fonts.load("64px Marcellus");await document.fonts.load("34px Manrope");await document.fonts.load("700 34px Manrope")}catch(e){}
 x.fillStyle="#f5f1fb";x.fillRect(0,0,W,H);
 const g=x.createRadialGradient(930,170,30,930,170,420);g.addColorStop(0,"#ffffff");g.addColorStop(.6,"#ece4f8");g.addColorStop(1,"#f5f1fb");x.fillStyle=g;x.fillRect(0,0,W,H);
 x.strokeStyle="rgba(58,36,82,.10)";x.lineWidth=2;for(const r of [250,190,130]){x.beginPath();x.arc(930,170,r,0,7);x.stroke()}
 x.strokeStyle="rgba(118,86,176,.3)";for(let i=0;i<12;i++){const a=i*Math.PI/6;x.beginPath();x.moveTo(930+190*Math.cos(a),170+190*Math.sin(a));x.lineTo(930+250*Math.cos(a),170+250*Math.sin(a));x.stroke()}
 /* logo */
 {x.save();x.translate(64,36);x.scale(1.05,1.05);const SPD="M0 -10C.9 -2.3 2.3 -.9 10 0C2.3 .9 .9 2.3 0 10C-.9 2.3 -2.3 .9 -10 0C-2.3 -.9 -.9 -2.3 0 -10Z",P=[[14,66,.34],[27,49,.46],[38,57,.3],[50,28,0],[62,51,.46],[73,43,.34],[86,66,.32]];x.lineCap="round";x.lineJoin="round";
  x.strokeStyle="#2d1f3f";x.lineWidth=2.8;x.stroke(new Path2D("M6 80Q50 70 94 80"));x.strokeStyle="#a58bd8";x.lineWidth=1.6;x.beginPath();P.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();
  const st=(a,b,s,fl)=>{x.save();x.translate(a,b);x.scale(s,s);x.fillStyle=fl;x.fill(new Path2D(SPD));x.restore()};P.forEach(([a,b,s])=>s&&st(a,b,s,"#2d1f3f"));
  const sg=x.createLinearGradient(-10,-10,10,10);sg.addColorStop(0,"#ffffff");sg.addColorStop(.5,"#b3b8c6");sg.addColorStop(1,"#6f768a");st(50,28,1.15,sg);
  {const o=document.createElement("canvas");o.width=o.height=160;const q=o.getContext("2d");q.scale(10,10);q.fillStyle="#4fb89c";q.beginPath();q.arc(8,8,6,0,7);q.fill();q.globalCompositeOperation="destination-out";q.beginPath();q.arc(11,5.5,5.4,0,7);q.fill();x.drawImage(o,16,16,16,16)}x.restore()}
 x.font="700 50px Manrope, sans-serif";x.fillStyle="#2d1f3f";x.fillText("skyline",182,120);const wsk=x.measureText("skyline ").width;x.font="400 50px Manrope, sans-serif";x.fillStyle="#7656b0";x.fillText("diary",182+wsk,120);
 x.fillStyle="#6c5d80";x.font="32px Manrope, sans-serif";x.fillText(fmtDay(day),80,200);x.fillText(S0.name+" · "+U("Sun")+" "+T.signP[sign(f.N.sun)],80,246);
 /* affirmation */
 let y=350;x.fillStyle="#7656b0";x.font="700 26px Manrope, sans-serif";if("letterSpacing" in x)x.letterSpacing="4px";x.fillText(U("affH").toUpperCase(),80,y);if("letterSpacing" in x)x.letterSpacing="0px";
 x.fillStyle="#2d1f3f";const aq=lang==="ru"?"«"+dayAff(f)+"»":"\u201C"+dayAff(f)+"\u201D";let fs=74,lines;for(;;){x.font=fs+"px Marcellus, serif";lines=wrapText(x,aq,920);if(lines.length<=3||fs<=50)break;fs-=4}
 y+=24;const lh=Math.round(fs*1.22);for(const l of lines.slice(0,5)){y+=lh;x.fillText(l,80,y)}
 /* divider */
 y+=50;x.strokeStyle="rgba(58,36,82,.18)";x.lineWidth=2;x.beginPath();x.moveTo(80,y);x.lineTo(W-80,y);x.stroke();
 /* recommendations */
 y+=62;x.fillStyle="#2d1f3f";x.font="42px Marcellus, serif";x.fillText(U("recH"),80,y);y+=22;
 const col={good:"#1f8a72",bad:"#c24f35",moon:"#7656b0"},bottom=H-120;
 for(const r of dayRecs(f)){if(y>bottom-90)break;y+=48;x.fillStyle=col[r.k];x.beginPath();x.arc(92,y-10,9,0,7);x.fill();
  x.font="700 30px Manrope, sans-serif";x.fillText(r.l,120,y);if(r.h){const wl=x.measureText(r.l+"  ").width;x.fillStyle="#6c5d80";x.font="30px Manrope, sans-serif";x.fillText(r.h,120+wl,y)}
  x.fillStyle="#4a3b5c";x.font="30px Manrope, sans-serif";for(const l of wrapText(x,r.t,880).slice(0,3)){if(y>bottom)break;y+=42;x.fillText(l,120,y)}y+=8}
 /* footer */
 x.fillStyle="#6c5d80";x.font="28px Manrope, sans-serif";x.fillText("skyline diary",80,H-60);
 const tone=U("cardTone")+": "+f.score+"/100 · "+T.heads[headIdx(f.score)];x.textAlign="right";x.fillText(tone,W-80,H-60);x.textAlign="left";
 const blob=await new Promise(r=>c.toBlob(r,"image/png"));
 try{await dlNS.save({filename:"skyline-diary-"+ymd(day)+".png",data:blob})}catch(e){if(e&&e.code!=="dismissed"&&e.code!=="declined"){const s=$("shareErr");if(s)s.textContent=U("shareFail")}}};
