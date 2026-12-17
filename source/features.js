/* ---------- strings ---------- */
Object.assign(L.ru.ui,{navCal:"Календарь",navCompat:"Совместимость",navAstro:"Астролог",
calH:"Календарь",calLead:n=>"Прогноз по дням для: "+n+". Нажмите на день, чтобы открыть подробный прогноз.",weekH:"Ближайшие 7 дней",mPrev:"Назад",mNext:"Вперёд",bestH:"Лучшие дни месяца по сферам",vocH:"Луна без курса",vocNote:"Периоды, когда Луна не образует аспектов до смены знака. Традиционно в это время не начинают важных дел. Время местное.",yearH:"Важные периоды года",yearNote:"Медленные планеты на 12 месяцев вперёд: самые значимые этапы именно для вашей карты.",periodsH:"Ваши ключевые транзиты",retroH:"Ретроградные планеты",now:"сейчас",noPeriods:"В ближайшие 12 месяцев крупных транзитов к вашей карте нет — стабильный год.",noVoc:"Нет данных.",pwCal:"Календарь на месяц и важные периоды",
wd:["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],
compatH:"Совместимость",compatLead:"Добавьте близкого человека — партнёра, друга, ребёнка или коллегу — и посмотрите, как сочетаются ваши карты.",peopleH:"Близкие люди",addPerson:"Добавить человека",relL:"Кто это",savePerson:"Сохранить",cancel:"Отмена",rels:["Партнёр","Друг","Ребёнок","Родитель","Коллега","Другое"],noPeople:"Пока никого нет. Добавьте близкого человека, чтобы смотреть его прогноз или заказать консультацию по совместимости.",pickPerson:"Выберите человека слева или добавьте нового.",compatOf:(a,b)=>a+" и "+b,compatTotal:"общая совместимость",cAreas:{love:"Любовь и притяжение",emo:"Эмоциональная близость",talk:"Общение и понимание",stab:"Устойчивость и общие цели"},keyAsp:"Ключевые аспекты пары",moreAsp:n=>"Ещё "+n+" аспектов в Premium",aiPair:"ИИ-разбор пары",aiPairBusy:"ИИ анализирует пару…",strengths:"Сильные стороны",challenges:"Зоны роста",advice:"Совет",delPerson:"Удалить",
synT:{harm:(a,b)=>"Гармония между темой «"+a+"» одного и «"+b+"» другого: здесь вам легко вместе.",tense:(a,b)=>"Трение между темой «"+a+"» одного и «"+b+"» другого: здесь нужны терпение и договорённости.",conj:(a,b)=>"Сильное слияние темы «"+a+"» и «"+b+"»: эта связь сразу ощущается обоими."},
synTheme:{sun:"цели и самоуважение",moon:"эмоции и уют",mercury:"общение",venus:"нежность и вкусы",mars:"страсть и инициатива",jupiter:"поддержка и щедрость",saturn:"ответственность",asc:"первое впечатление"},
astroH:"ИИ-астролог",astroLead:n=>"Разбор натальной карты и ответы на вопросы с учётом вашей карты, неба и записей дневника. Профиль: "+n+".",readingH:"Разбор натальной карты",readingBtn:"Получить разбор карты",readingBusy:"ИИ составляет разбор вашей карты…",readingAgain:"Обновить разбор",readingStale:"Данные рождения изменились — обновите разбор.",chatH:"Вопрос астрологу",chatPh:"Например: почему мне сегодня тревожно?",send:"Спросить",chatLeft:n=>"Осталось вопросов в этом месяце: "+n+" из 30",chatLimit:"Лимит вопросов на этот месяц исчерпан.",chatBusy:"Астролог думает…",sugg:["Что меня ждёт на этой неделе?","Почему сегодня мне тревожно?","В чём мои сильные стороны?","Как лучше провести выходные?"],pwAstro:"Живой астролог",
pdfBtn:"Скачать дневник в PDF",pdfBusy:"Готовим PDF…",pdfFail:"Не удалось подготовить PDF. Попробуйте ещё раз.",streak:"дней подряд",monthN:"записей в этом месяце",
patH:"Закономерности",patLead:"Что повторяется в ваших записях и как это связано с небом.",patNeed:n=>"Для поиска закономерностей нужно хотя бы 3 записи. Сейчас: "+n+". Лучше всего они видны после месяца записей.",corrL:"Связь прогноза и настроения",corrTx:r=>r>=.5?"сильная":r>=.25?"заметная":r>-.25?"почти нет":"обратная",goodDays:"Настроение в благоприятные дни",hardDays:"Настроение в напряжённые дни",bestMoon:"Лучшее настроение — когда Луна",topEmo:"Чаще всего вы чувствуете",of5:" из 5",aiPat:"Найти закономерности с ИИ",aiPatH:"Что заметил ИИ",aiPatBusy:"ИИ ищет закономерности в ваших записях…",aiPatNeed:"ИИ-анализ станет доступен после 5 записей.",
shareBtn:"Скачать карточку дня",shareFail:"Не удалось сохранить картинку.",remindH:"Как прошёл ваш день?",remindP:"Запишите настроение, эмоции и события — ИИ сверит их с прогнозом.",remindBtn:"Открыть дневник",forWho:"Прогноз для",me:"Я",
profilesH:"Профили для прогноза",profilesNote:"Смотрите прогноз дня, сферы и календарь для близких. Добавить человека можно ниже, в блоке «Близкие люди».",profilesFree:"Прогнозы для близких доступны в Premium.",showFc:"Показывать прогноз",active:"Активен",
mic:"Голосом",micStop:"Остановить запись",
perTx:{jupiter:["Период роста и удачи в теме «{a}»: открываются возможности, легче получить поддержку.","Период расширения в теме «{a}»: возможностей много, но важно не переоценить силы."],saturn:["Время укреплять фундамент в теме «{a}»: усилия дают долгосрочный результат.","Проверка на прочность в теме «{a}»: ограничения и ответственность в итоге делают вас сильнее."],uranus:["Свежие перемены в теме «{a}»: неожиданные возможности и обновление.","Резкие перемены в теме «{a}»: старое уходит, освобождая место новому."],neptune:["Вдохновение и интуиция в теме «{a}»: время для творчества и мечты.","Туман в теме «{a}»: проверяйте факты и не принимайте решений вслепую."]},
satRet:"Возвращение Сатурна: большой жизненный рубеж, время взросления и пересмотра целей.",jupRet:"Возвращение Юпитера: начало нового 12-летнего цикла роста."});
Object.assign(L.en.ui,{navCal:"Calendar",navCompat:"Compatibility",navAstro:"Astrologer",
calH:"Calendar",calLead:n=>"Day-by-day forecast for "+n+". Tap a day to open its full forecast.",weekH:"The next 7 days",mPrev:"Back",mNext:"Next",bestH:"Best days of the month by life area",vocH:"Void-of-course Moon",vocNote:"Periods when the Moon makes no aspects before changing sign. Traditionally, nothing important is started then. Local time.",yearH:"Key periods of the year",yearNote:"The slow planets over the next 12 months: the most significant stages for your chart.",periodsH:"Your key transits",retroH:"Retrograde planets",now:"now",noPeriods:"No major transits to your chart in the next 12 months — a stable year.",noVoc:"No data.",pwCal:"Monthly calendar and key periods",
wd:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
compatH:"Compatibility",compatLead:"Add someone close — a partner, friend, child or colleague — and see how your charts fit together.",peopleH:"People close to you",addPerson:"Add a person",relL:"Who they are",savePerson:"Save",cancel:"Cancel",rels:["Partner","Friend","Child","Parent","Colleague","Other"],noPeople:"No one yet. Add someone close to see their forecast or order a compatibility consultation.",pickPerson:"Choose a person on the left or add someone new.",compatOf:(a,b)=>a+" & "+b,compatTotal:"overall compatibility",cAreas:{love:"Love & attraction",emo:"Emotional closeness",talk:"Communication",stab:"Stability & shared goals"},keyAsp:"Key aspects of the pair",moreAsp:n=>n+" more aspects in Premium",aiPair:"AI reading of the pair",aiPairBusy:"AI is analysing the pair…",strengths:"Strengths",challenges:"Areas to work on",advice:"Advice",delPerson:"Delete",
synT:{harm:(a,b)=>"Harmony between one person's "+a+" and the other's "+b+": this comes easily to you.",tense:(a,b)=>"Friction between one person's "+a+" and the other's "+b+": this needs patience and clear agreements.",conj:(a,b)=>"A strong merging of "+a+" and "+b+": a bond you both feel straight away."},
synTheme:{sun:"goals and self-esteem",moon:"emotions and comfort",mercury:"communication",venus:"tenderness and taste",mars:"passion and drive",jupiter:"support and generosity",saturn:"responsibility",asc:"first impressions"},
astroH:"AI astrologer",astroLead:n=>"A natal chart reading and answers that take into account your chart, the sky and your diary. Profile: "+n+".",readingH:"Natal chart reading",readingBtn:"Get my chart reading",readingBusy:"AI is writing your chart reading…",readingAgain:"Refresh reading",readingStale:"Birth details have changed — refresh the reading.",chatH:"Ask the astrologer",chatPh:"For example: why do I feel anxious today?",send:"Ask",chatLeft:n=>"Questions left this month: "+n+" of 30",chatLimit:"You've used all questions for this month.",chatBusy:"The astrologer is thinking…",sugg:["What does this week hold for me?","Why do I feel anxious today?","What are my strengths?","How should I spend the weekend?"],pwAstro:"A live astrologer",
pdfBtn:"Download diary as PDF",pdfBusy:"Preparing PDF…",pdfFail:"Couldn't prepare the PDF. Please try again.",streak:"days in a row",monthN:"entries this month",
patH:"Patterns",patLead:"What repeats in your entries and how it relates to the sky.",patNeed:n=>"Patterns need at least 3 entries. You have "+n+". They show best after a month of entries.",corrL:"Link between forecast and mood",corrTx:r=>r>=.5?"strong":r>=.25?"noticeable":r>-.25?"almost none":"inverse",goodDays:"Mood on favourable days",hardDays:"Mood on tense days",bestMoon:"Your best mood comes with the Moon",topEmo:"You most often feel",of5:" of 5",aiPat:"Find patterns with AI",aiPatH:"What AI noticed",aiPatBusy:"AI is looking for patterns in your entries…",aiPatNeed:"AI analysis unlocks after 5 entries.",
shareBtn:"Download today's card",shareFail:"Couldn't save the image.",remindH:"How did your day go?",remindP:"Record your mood, emotions and events — AI will check them against the forecast.",remindBtn:"Open diary",forWho:"Forecast for",me:"Me",
profilesH:"Forecast profiles",profilesNote:"See the daily forecast, life areas and calendar for people close to you. Add people below, under “People close to you”.",profilesFree:"Forecasts for loved ones are part of Premium.",showFc:"Show forecast",active:"Active",
mic:"Dictate",micStop:"Stop recording",
perTx:{jupiter:["A period of growth and luck in {a}: opportunities open and support comes more easily.","A period of expansion in {a}: plenty of opportunity, but don't overestimate your strength."],saturn:["Time to strengthen the foundations of {a}: effort brings lasting results.","A test of resilience in {a}: limits and responsibility make you stronger in the end."],uranus:["Fresh change in {a}: unexpected chances and renewal.","Abrupt change in {a}: the old makes way for the new."],neptune:["Inspiration and intuition in {a}: a time for creativity and dreams.","Fog around {a}: check the facts and don't decide blindly."]},
satRet:"Saturn return: a major life milestone, a time of maturing and rethinking goals.",jupRet:"Jupiter return: the start of a new 12-year cycle of growth."});
L.ru.retroName={mercury:"Меркурий",venus:"Венера",mars:"Марс",jupiter:"Юпитер",saturn:"Сатурн"};L.en.retroName={mercury:"Mercury",venus:"Venus",mars:"Mars",jupiter:"Jupiter",saturn:"Saturn"};

/* ---------- helpers ---------- */
const subj=()=>{if(profile&&profile.premium&&profile.active&&profile.active!=="me"){const p=(profile.people||[]).find(x=>x.id===profile.active);if(p)return p}return profile};
const isPrem=()=>!!(profile&&profile.premium);
const wrap360=x=>((x%360)+540)%360-180;
const addDays=(d,n)=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);return x};
const fmtShort=d=>d.toLocaleDateString(T.loc,{day:"numeric",month:"short"});
const fmtTime=d=>d.toLocaleString(T.loc,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
function gate(id,title){const box=$(id);box.classList.toggle("gated",!isPrem());const pw=box.querySelector(":scope>.paywall");if(pw)pw.remove();if(!isPrem())box.insertAdjacentHTML("beforeend",paywall(title))}
let sampleNS,dlNS,dictNS;
const getSample=async()=>{if(sampleNS===undefined){try{sampleNS=await window.claude?.use?.("sample")||null}catch(e){sampleNS=null}}return sampleNS};
(async()=>{try{dlNS=await window.claude?.use?.("downloads")||null}catch(e){dlNS=null}try{dictNS=await window.claude?.use?.("dictation")||null}catch(e){dictNS=null}if(profile)show(cur);setupMic()})();
const aiMsg=x=>U(x&&x.code==="rate_limited"?"aiRate":"aiErr");
const natKey=p=>[p.date,p.time,p.noTime,p.lat,p.lon].join("|");
function natalBrief(p){const N=natal(p),nm={sun:"Sun",moon:"Moon",mercury:"Mercury",venus:"Venus",mars:"Mars",jupiter:"Jupiter",saturn:"Saturn",asc:"Ascendant",mc:"Midheaven"},S=["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"];
 return Object.keys(nm).filter(k=>N[k]!=null).map(k=>nm[k]+": "+S[sign(N[k])]+" "+Math.floor(N[k]%30)+"°"+(N.asc!=null&&k!=="asc"&&k!=="mc"?", house "+(Math.floor(((N[k]-N.asc)%360+360)%360/30)+1):"")).join("; ")+(p.noTime?" (birth time unknown: no houses or Ascendant)":"")}
const langName=()=>aiLang();

/* ---------- today extras ---------- */
function todayExtras(f,S0){
 const who=$("who"),ppl=profile.people||[];who.hidden=!(isPrem()&&ppl.length);
 if(!who.hidden)who.innerHTML=`<option value="me">${U("forWho")}: ${esc(profile.name)}</option>`+ppl.map(p=>`<option value="${esc(p.id)}"${profile.active===p.id?" selected":""}>${U("forWho")}: ${esc(p.name)}</option>`).join("");
 let h="";const isToday=ymd(day)===ymd(new Date());
 if(isPrem()&&S0===profile&&isToday&&new Date().getHours()>=18&&!entries.some(e=>e.date===ymd(new Date())))h+=`<div class="card remind"><h3>${U("remindH")}</h3><p>${U("remindP")}</p><a class="btn btn-p" href="#diary">${U("remindBtn")}</a></div>`;
 if(dlNS)h+=`<div style="margin-top:18px"><button class="btn-g" id="shareBtn">${U("shareBtn")}</button><p class="err" id="shareErr"></p></div>`;
 $("tExtra").innerHTML=h;const sb=$("shareBtn");if(sb)sb.onclick=()=>shareCard(f,S0)}
$("who").addEventListener("change",async e=>{profile.active=e.target.value;await saveProfile();route()});
function wrapText(ctx,text,w){const out=[];for(const para of String(text).split("\n")){let line="";for(const word of para.split(" ")){const t=line?line+" "+word:word;if(ctx.measureText(t).width>w&&line){out.push(line);line=word}else line=t}out.push(line)}return out}
async function shareCard(f,S0){const c=document.createElement("canvas");c.width=1080;c.height=1350;const x=c.getContext("2d");
 try{await document.fonts.load("64px Marcellus");await document.fonts.load("34px Manrope")}catch(e){}
 x.fillStyle="#f5f1fb";x.fillRect(0,0,1080,1350);const g=x.createRadialGradient(820,330,40,820,330,560);g.addColorStop(0,"#ffffff");g.addColorStop(.6,"#ece4f8");g.addColorStop(1,"#f5f1fb");x.fillStyle=g;x.fillRect(0,0,1080,1350);
 x.strokeStyle="rgba(58,36,82,.16)";x.lineWidth=2;for(const r of [420,330,240]){x.beginPath();x.arc(820,330,r,0,7);x.stroke()}
 x.strokeStyle="rgba(118,86,176,.5)";for(let i=0;i<12;i++){const a=i*Math.PI/6;x.beginPath();x.moveTo(820+330*Math.cos(a),330+330*Math.sin(a));x.lineTo(820+420*Math.cos(a),330+420*Math.sin(a));x.stroke()}
 {x.save();x.translate(64,36);x.scale(1.05,1.05);const SPD="M0 -10C.9 -2.3 2.3 -.9 10 0C2.3 .9 .9 2.3 0 10C-.9 2.3 -2.3 .9 -10 0C-2.3 -.9 -.9 -2.3 0 -10Z",P=[[14,66,.34],[27,49,.46],[38,57,.3],[50,28,0],[62,51,.46],[73,43,.34],[86,66,.32]];x.lineCap="round";x.lineJoin="round";
 x.strokeStyle="#2d1f3f";x.lineWidth=2.8;x.stroke(new Path2D("M6 80Q50 70 94 80"));x.strokeStyle="#a58bd8";x.lineWidth=1.6;x.beginPath();P.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();
 const st=(a,b,s,f)=>{x.save();x.translate(a,b);x.scale(s,s);x.fillStyle=f;x.fill(new Path2D(SPD));x.restore()};P.forEach(([a,b,s])=>s&&st(a,b,s,"#2d1f3f"));const sg=x.createLinearGradient(-10,-10,10,10);sg.addColorStop(0,"#ffffff");sg.addColorStop(.5,"#b3b8c6");sg.addColorStop(1,"#6f768a");st(50,28,1.15,sg);
 {const o=document.createElement("canvas");o.width=o.height=160;const g=o.getContext("2d");g.scale(10,10);g.fillStyle="#4fb89c";g.beginPath();g.arc(8,8,6,0,7);g.fill();g.globalCompositeOperation="destination-out";g.beginPath();g.arc(11,5.5,5.4,0,7);g.fill();x.drawImage(o,16,16,16,16)}x.restore()}
 x.font="700 50px Manrope, sans-serif";x.fillStyle="#2d1f3f";x.fillText("skyline",182,120);const wsk=x.measureText("skyline ").width;x.font="400 50px Manrope, sans-serif";x.fillStyle="#7656b0";x.fillText("diary",182+wsk,120);
 x.fillStyle="#6c5d80";x.font="34px Manrope, sans-serif";x.fillText(fmtDay(day),80,190);x.fillText(S0.name+" · "+U("Sun")+" "+T.signP[sign(f.N.sun)],80,240);
 x.fillStyle=getComputedStyle($("tScore")).color||"#7656b0";x.font="300px Marcellus, serif";x.fillText(String(f.score),70,600);
 x.fillStyle="#6c5d80";x.font="32px Manrope, sans-serif";x.fillText(U("scoreLbl"),84,660);
 x.fillStyle="#2d1f3f";x.font="72px Marcellus, serif";let y=790;for(const l of wrapText(x,T.heads[headIdx(f.score)],920).slice(0,2)){x.fillText(l,80,y);y+=84}
 x.font="36px Manrope, sans-serif";x.fillStyle="#4a3b5c";y+=20;for(const l of wrapText(x,T.moonPre+" "+T.signP[f.moonSign]+" "+T.moonTx[f.moonSign],920).slice(0,4)){x.fillText(l,80,y);y+=52}
 const t=f.list[0];if(t){y+=30;x.fillStyle=t.v>=0?"#1f8a72":"#c24f35";x.font="bold 30px Manrope, sans-serif";x.fillText(T.np[t.n][2],80,y);y+=46;x.fillStyle="#4a3b5c";x.font="32px Manrope, sans-serif";for(const l of wrapText(x,T.tx[t.t][t.v>=0?0:1],920).slice(0,3)){x.fillText(l,80,y);y+=46}}
 x.fillStyle="#6c5d80";x.font="28px Manrope, sans-serif";x.fillText("skyline diary",80,1290);
 const blob=await new Promise(r=>c.toBlob(r,"image/png"));
 try{await dlNS.save({filename:"skyline-diary-"+ymd(day)+".png",data:blob})}catch(e){if(e&&e.code!=="dismissed"&&e.code!=="declined"){const s=$("shareErr");if(s)s.textContent=U("shareFail")}}}

/* ---------- calendar ---------- */
let calMonth=null;
function renderCalendar(){const S0=subj();$("calLead").textContent=U("calLead")(S0.name);
 const t0=new Date();t0.setHours(12,0,0,0);
 $("week").innerHTML=[...Array(7)].map((_,i)=>{const d=addDays(t0,i),f=forecast(S0,d);return `<button class="wd" data-day="${ymd(d)}"><span class="small mute">${U("wd")[(d.getDay()+6)%7]}</span><b>${d.getDate()}</b><span class="num2" style="color:${col(f.score)}">${f.score}</span><i style="background:${col(f.score)};width:${f.score}%"></i><span class="small">${T.heads[headIdx(f.score)]}</span></button>`}).join("");
 gate("calBox",U("pwCal"));
 if(!calMonth)calMonth=new Date(t0.getFullYear(),t0.getMonth(),1,12);
 const y=calMonth.getFullYear(),m=calMonth.getMonth(),n=new Date(y,m+1,0).getDate(),first=(new Date(y,m,1).getDay()+6)%7;
 $("mTitle").textContent=(s=>s[0].toUpperCase()+s.slice(1))(calMonth.toLocaleDateString(T.loc,{month:"long",year:"numeric"}).replace(/\s*г\.$/,""));
 const days=[...Array(n)].map((_,i)=>{const d=new Date(y,m,i+1,12);return{d,f:forecast(S0,d)}});
 $("month").innerHTML=U("wd").map(w=>`<span class="mh">${w}</span>`).join("")+"<span></span>".repeat(first)+days.map(({d,f})=>`<button class="md${ymd(d)===ymd(t0)?" today":""}" data-day="${ymd(d)}" style="--c:${col(f.score)}"><span>${d.getDate()}</span><b>${f.score}</b></button>`).join("");
 $("best").innerHTML=SPH.map(s=>{const top=[...days].sort((a,b)=>b.f.spheres.find(z=>z.k===s.k).score-a.f.spheres.find(z=>z.k===s.k).score).slice(0,3).sort((a,b)=>a.d-b.d);
  return `<div class="brow"><span>${T.sph[s.k][0]}</span><span>${top.map(o=>`<button class="pill" data-day="${ymd(o.d)}">${fmtShort(o.d)}</button>`).join("")}</span></div>`}).join("");
 const v=vocPeriods(y,m);$("voc").innerHTML=v.length?v.map(p=>`<div class="vrow"><span>${esc(fmtTime(p[0]))}</span><span class="mute">—</span><span>${esc(fmtTime(p[1]))}</span></div>`).join(""):`<p class="mute">${U("noVoc")}</p>`;
 renderYear(S0)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-day]");if(!b)return;day=parseYmd(b.dataset.day);location.hash="today";if(cur==="today")route()});
$("mPrev").addEventListener("click",()=>{calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()-1,1,12);renderCalendar()});
$("mNext").addEventListener("click",()=>{calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()+1,1,12);renderCalendar()});
const vocCache={};
function vocPeriods(y,m){const key=y+"-"+m;if(vocCache[key])return vocCache[key];
 const start=new Date(y,m,1,0).getTime()-3*864e5,end=new Date(y,m+1,1,0).getTime(),H=36e5,out=[];let prev=null,last=null;
 for(let t=start;t<=end;t+=H){const p=positions(t),ms=sign(p.moon),ds={};
  for(const k in p)if(k!=="moon")for(const a of [0,60,90,120,180])for(const sgn of a===0||a===180?[1]:[1,-1])ds[k+a+sgn]=wrap360(p.moon-p[k]-sgn*a);
  if(prev){for(const id in ds){const a=prev.ds[id],b=ds[id];if(a<0&&b>=0&&b-a<30)last=t-H+H*(-a/(b-a))}
   if(ms!==prev.ms){const dm=wrap360(ms*30-prev.moon),dd=wrap360(p.moon-prev.moon),ing=t-H+H*Math.max(0,Math.min(1,dm/dd));if(last&&ing-last>20*6e4&&ing>=new Date(y,m,1).getTime())out.push([new Date(last),new Date(ing)])}}
  prev={ms,ds,moon:p.moon}}
 return vocCache[key]=out}
function renderYear(S0){const N=natal(S0),t0=new Date();t0.setHours(12,0,0,0);const steps=[],D=2;if(!$("periods"))return renderRetro(t0);
 for(let i=-20;i<=366;i+=D){const d=addDays(t0,i);steps.push({d,p:positions(d.getTime())})}
 const pts=["sun","moon","asc","mc"].filter(k=>N[k]!=null),found={};
 const tests=[];for(const t of ["jupiter","saturn","uranus","neptune"])for(const n of pts)for(const a of [0,90,120,180])tests.push([t,n,a]);
 tests.push(["saturn","saturn",0],["saturn","saturn",180],["jupiter","jupiter",0]);
 for(const [t,n,a] of tests){const orb=t==="jupiter"?2:1.5;let run=null;for(const s of steps){let sep=Math.abs(wrap360(s.p[t]-N[n]));const ok=Math.abs(sep-a)<=orb;const id=t+n+a;
   if(ok){if(run&&s.d-run.e<=40*864e5)run.e=s.d;else{if(run)(found[id]=found[id]||[]).push(run);run={t,n,a,s:s.d,e:s.d}}}}
  if(run)(found[t+n+a]=found[t+n+a]||[]).push(run)}
 const all=Object.values(found).flat().filter(r=>r.e>=t0).sort((a,b)=>a.s-b.s);
 if($("periods"))$("periods").innerHTML=all.length?all.map(r=>{let tx;if(r.t===r.n)tx=U(r.t==="saturn"&&r.a===0?"satRet":"jupRet");else{const harm=r.a===120||(r.a===0&&r.t==="jupiter");tx=U("perTx")[r.t][harm?0:1].replace("{a}",lang==="ru"?T.np[r.n][2].toLowerCase():T.np[r.n][2].toLowerCase())}
  if(r.t===r.n&&r.a===180)tx=U("perTx").saturn[1].replace("{a}",T.np.saturn[2].toLowerCase());
  const active=r.s<=t0&&r.e>=t0,harm=r.a===120||(r.a===0&&r.t==="jupiter");
  return `<div class="per"><div class="hd"><b>${aspLine({t:r.t,n:r.n,ang:r.a})}</b>${active?`<span class="verdict good">${U("now")}</span>`:""}</div><span class="small mute">${fmtShort(r.s)} — ${r.e.toLocaleDateString(T.loc,{day:"numeric",month:"short",year:"numeric"})}</span><p class="small"><span class="${harm?"good":"bad"}">■</span> ${tx}</p></div>`}).join(""):`<p class="mute">${U("noPeriods")}</p>`;
 const rl=[];for(const k of ["mercury","venus","mars","jupiter","saturn"]){let run=null;for(let i=-60;i<=366;i++){const d=addDays(t0,i),a=positions(d.getTime())[k],b=positions(d.getTime()+864e5)[k],r=wrap360(b-a)<0;if(r){if(!run)run={k,s:d};run.e=d}else if(run){rl.push(run);run=null}}if(run)rl.push(run)}
 if($("retroList"))$("retroList").innerHTML=rl.filter(r=>r.e>=t0).sort((a,b)=>a.s-b.s).map(r=>`<div class="vrow"><b>${T.retroName[r.k]}</b><span class="mute">${fmtShort(r.s)} — ${fmtShort(r.e)}</span>${r.s<=t0&&r.e>=t0?`<span class="verdict good">${U("now")}</span>`:""}</div>`).join("")}

/* ---------- compatibility ---------- */
let selPerson=null,qSel=null;const busyPair=new Set(),pairErr={};
const SW={sun:2,moon:2,mercury:1,venus:1.6,mars:1.4,jupiter:.8,saturn:1.2,asc:1.2};
function synastry(A,B){const a=natal(A),b=natal(B),list=[],K=Object.keys(SW);
 for(const k1 of K)if(a[k1]!=null)for(const k2 of K)if(b[k2]!=null){const sep=Math.abs(wrap360(a[k1]-b[k2]));for(const [ang,orb] of [[0,6],[60,4],[90,5],[120,5],[180,6]]){const o=Math.abs(sep-ang);if(o>orb)continue;
  const ben=[k1,k2].some(k=>k==="venus"||k==="jupiter"),mal=[k1,k2].some(k=>k==="saturn"||k==="mars");
  const nat=ang===60||ang===120?1:ang===0?(ben?1:mal?-.4:.7):-1,w=SW[k1]*SW[k2]*(1-o/(orb+1));list.push({k1,k2,ang,nat,w,v:nat*w})}}
 list.sort((x,y)=>y.w-x.w);const sc=ks=>{let v=0;for(const x of list)if(ks.includes(x.k1)||ks.includes(x.k2))v+=x.v;return Math.max(10,Math.min(97,Math.round(55+v*3)))};
 return{list,total:Math.max(10,Math.min(97,Math.round(55+list.reduce((s,x)=>s+x.v,0)*1.6))),areas:{love:sc(["venus","mars"]),emo:sc(["moon"]),talk:sc(["mercury"]),stab:sc(["saturn","jupiter","sun"])}}}
function synLine(x){const pn=k=>k==="asc"?U("Asc"):T.pl[k];return pn(x.k1)+" ("+esc(profile.name)+") — "+T.asp[x.ang][0]+" — "+pn(x.k2)+" ("+esc(selPerson.name)+")"}
function renderCompat(){const ppl=profile.people||[];if(!$("pplList"))return;
 $("qRel").innerHTML=U("rels").map((r,i)=>`<option value="${i}">${r}</option>`).join("");
 $("pplList").innerHTML=ppl.length?ppl.map(p=>`<div class="prow"><div class="pbtn"><b>${esc(p.name)}</b><span class="small mute">${U("rels")[p.rel]||""} · ${U("Sun")} ${T.signP[sign(natal(p).sun)]}</span></div><button class="del" data-pdel="${esc(p.id)}" aria-label="${U("delPerson")}">×</button></div>`).join(""):`<p class="mute small">${U("noPeople")}</p>`}
$("pplList").addEventListener("click",async e=>{const b=e.target.closest("[data-pid]");if(b){selPerson=(profile.people||[]).find(p=>p.id===b.dataset.pid);renderCompat();return}
 const d=e.target.closest("[data-pdel]");if(d){profile.people=(profile.people||[]).filter(p=>p.id!==d.dataset.pdel);if(profile.active===d.dataset.pdel)profile.active="me";await saveProfile();renderProfile()}});
$("addPerson").addEventListener("click",()=>{$("pForm").hidden=false;$("addPerson").hidden=true;$("qName").focus()});
$("qCancel").addEventListener("click",()=>{$("pForm").hidden=true;$("addPerson").hidden=false});
$("qNoTime").addEventListener("change",e=>{$("qTime").disabled=e.target.checked});
function makeAC(inp,ul,onPick){let items=[],i=-1;const close=()=>{ul.hidden=true;inp.setAttribute("aria-expanded","false")};
 const draw=()=>{if(!items.length){ul.innerHTML=nz(inp.value).length>=2&&WORLD?`<li class="none">${U("noCity")}</li>`:"";ul.hidden=!ul.innerHTML;return}
  ul.innerHTML=items.map((c,k)=>`<li role="option" data-i="${k}" aria-selected="${k===i}"><span>${esc(cname(c))}${c.cc?", "+esc(regionN(c.cc)):""}</span><small>${c.pop?U("popK")(c.pop):""}</small></li>`).join("");ul.hidden=false;inp.setAttribute("aria-expanded","true")};
 const pick=k=>{const c=items[k];if(!c)return;onPick(c);inp.value=cname(c);close()};
 inp.addEventListener("input",()=>{onPick(null);items=searchCities(inp.value);i=items.length?0:-1;draw()});
 inp.addEventListener("keydown",e=>{if(ul.hidden)return;if(e.key==="ArrowDown"){i=Math.min(i+1,items.length-1);draw();e.preventDefault()}else if(e.key==="ArrowUp"){i=Math.max(i-1,0);draw();e.preventDefault()}else if(e.key==="Enter"&&i>=0){pick(i);e.preventDefault()}else if(e.key==="Escape")close()});
 ul.addEventListener("mousedown",e=>{const li=e.target.closest("[data-i]");if(li){e.preventDefault();pick(+li.dataset.i)}});inp.addEventListener("blur",()=>setTimeout(close,120))}
makeAC($("qCity"),$("qList"),c=>{qSel=c});
$("pForm").addEventListener("submit",async e=>{e.preventDefault();const name=$("qName").value.trim(),date=$("qDate").value,time=$("qTime").value,noTime=$("qNoTime").checked;let c=qSel;
 if(!c){const r=searchCities($("qCity").value);if(r[0]&&(nz(r[0].en)===nz($("qCity").value)||nz(r[0].ru||"")===nz($("qCity").value)))c=r[0]}
 const err=!name?U("errName"):!date?U("errDate"):!noTime&&!time?U("errTime"):!c?U("errCity"):"";$("qErr").textContent=err;if(err)return;
 const p={id:"p"+Date.now().toString(36),name,rel:+$("qRel").value,date,time,noTime,city:c.en,cityEn:c.en,cityRu:c.ru||"",cc:c.cc||"",lat:c.lat,lon:c.lon,tz:c.tz};
 profile.people=(profile.people||[]).concat(p);selPerson=p;await saveProfile();
 for(const id of ["qName","qDate","qCity"])$(id).value="";$("qNoTime").checked=false;$("qTime").disabled=false;qSel=null;$("pForm").hidden=true;$("addPerson").hidden=false;renderProfile()});

/* ---------- live astrologer ---------- */
Object.assign(L.ru.ui,{astroH:"Астролог",astroLeadC:"Задайте вопрос профессиональному астрологу, закажите разбор карты или консультацию по видеосвязи. Ответ приходит сюда же.",astroLeadP:"Кабинет астролога: обращения клиентов, их карты и ваши ответы.",modeClient:"Как клиент",modePanel:"Кабинет астролога",
newReq:"Новое обращение",reqType:"Что вас интересует",reqTypes:["Вопрос астрологу","Разбор натальной карты","Совместимость пары","Консультация по видеосвязи"],reqPerson:"С кем совместимость",reqWhen:"Удобные дата и время",reqText:"Ваш вопрос",reqPh:"Опишите ситуацию и что хотите узнать",reqDiary:"Показать астрологу мои записи дневника за 14 дней",reqPrivacy:"Астролог увидит ваше имя, данные рождения, текст обращения и, если отметите, записи дневника.",reqSend:"Отправить астрологу",reqLeft:"Консультации оплачиваются отдельно от Premium, подписчикам скидка 15%. В прототипе оплата не подключена, заявка уходит астрологу без списания денег.",reqLimit:"Лимит обращений на этот месяц исчерпан.",reqNeed:"Опишите вопрос.",reqNeedWhen:"Укажите удобное время.",reqNeedPerson:"Сначала добавьте человека в профиле, в блоке «Близкие люди».",reqFail:"Не удалось отправить. Попробуйте ещё раз.",
myReqs:"Мои обращения",noReqs:"Обращений пока нет.",stWait:"Ожидает ответа",stDone:"Ответ получен",stSet:t=>"Консультация назначена: "+t,sent:"Отправлено",astroAnswer:"Ответ астролога",
noAstro:"Профиль астролога ещё не заполнен. Обращения уже можно отправлять — астролог увидит их в своём кабинете.",astroExp:"Опыт",how:"Как это работает",howList:["Опишите вопрос или выберите консультацию","Астролог изучит вашу карту и ответит здесь, обычно в течение суток","Ссылку на видеозвонок астролог пришлёт в ответе"],
liveOff:"Связь с астрологом работает в опубликованном приложении для вошедших пользователей.",
apProfileH:"Ваш профиль астролога",apName:"Имя",apExp:"Опыт",apExpPh:"Например, 8 лет практики",apAbout:"О себе",apSave:"Сохранить профиль",apSaved:"Сохранено",
clientsH:"Клиенты",noClients:"Обращений пока нет.",waiting:n=>n+" ждут ответа",pickClient:"Выберите клиента слева.",birthL:"Рождение",chartL:"Карта",diaryL:"Дневник за 14 дней",personL:"Второй человек",replyPh:"Ваш ответ клиенту",confirmL:"Назначить время консультации (необязательно)",replyBtn:"Отправить ответ",replied:"Отвечено"});
Object.assign(L.en.ui,{astroH:"Astrologer",astroLeadC:"Ask a professional astrologer a question, order a chart reading or a video consultation. The answer arrives right here.",astroLeadP:"Astrologer's desk: client requests, their charts and your answers.",modeClient:"As a client",modePanel:"Astrologer's desk",
newReq:"New request",reqType:"What you need",reqTypes:["A question","Natal chart reading","Couple compatibility","Video consultation"],reqPerson:"Compatibility with",reqWhen:"Preferred date and time",reqText:"Your question",reqPh:"Describe the situation and what you want to know",reqDiary:"Show the astrologer my diary entries from the last 14 days",reqPrivacy:"The astrologer will see your name, birth details, your request and, if you tick it, your diary entries.",reqSend:"Send to astrologer",reqLeft:"Consultations are paid separately from Premium; subscribers get 15% off. Payment isn't connected in this prototype, so requests reach the astrologer without any charge.",reqLimit:"You've used all requests for this month.",reqNeed:"Describe your question.",reqNeedWhen:"Choose a preferred time.",reqNeedPerson:"First add a person in your profile, under “People close to you”.",reqFail:"Couldn't send. Please try again.",
myReqs:"My requests",noReqs:"No requests yet.",stWait:"Awaiting answer",stDone:"Answered",stSet:t=>"Consultation booked: "+t,sent:"Sent",astroAnswer:"Astrologer's answer",
noAstro:"The astrologer's profile isn't filled in yet. You can already send requests — the astrologer will see them on their desk.",astroExp:"Experience",how:"How it works",howList:["Describe your question or choose a consultation","The astrologer studies your chart and answers here, usually within a day","For video calls, the astrologer sends the link in the answer"],
liveOff:"Contact with the astrologer works in the published app for signed-in users.",
apProfileH:"Your astrologer profile",apName:"Name",apExp:"Experience",apExpPh:"For example, 8 years of practice",apAbout:"About you",apSave:"Save profile",apSaved:"Saved",
clientsH:"Clients",noClients:"No requests yet.",waiting:n=>n+" awaiting answer",pickClient:"Choose a client on the left.",birthL:"Born",chartL:"Chart",diaryL:"Diary, last 14 days",personL:"Second person",replyPh:"Your answer to the client",confirmL:"Book a consultation time (optional)",replyBtn:"Send answer",replied:"Answered"});
let isAdmin=false,astroMode="client",myDoc=null,myReplies=[],astroProf=null,clients=[],answered={},selClient=null,clientReplies=[],unRep=null,liveReady=false;
const linkify=s=>esc(s).replace(/https:\/\/[^\s<]+/g,u=>`<a class="lnk" href="${u}" target="_blank" rel="noopener">${u}</a>`);
const fmtDT=ms=>new Date(ms).toLocaleString(T.loc,{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"});
function chartText(p){const N=natal(p),k=["sun","moon","mercury","venus","mars","jupiter","saturn"];const parts=k.map(x=>T.pl[x]+" "+T.signP[sign(N[x])]+" "+deg(N[x])+(N.asc!=null?", "+(Math.floor(((N[x]-N.asc)%360+360)%360/30)+1)+(lang==="ru"?"-й дом":" house"):""));if(N.asc!=null)parts.push(U("Asc")+" "+T.signP[sign(N.asc)]+" "+deg(N.asc));return parts.join("; ")}
const birthText=p=>parseYmd(p.date).toLocaleDateString(T.loc,{day:"numeric",month:"long",year:"numeric"})+", "+(p.noTime?U("timeUnknown"):p.time)+", "+cityName(p)+(p.cc?", "+regionN(p.cc):"");
function liveInit(u){(async()=>{try{isAdmin=!!(await u.canEdit())}catch(e){isAdmin=false}liveReady=true;
 db.doc("astro/profile").onSnapshot(s=>{astroProf=s.exists?{...s.data()}:null;if(cur==="astro")renderAstro()},()=>{});
 db.doc("consult/"+uid).onSnapshot(s=>{myDoc=s.exists?{...s.data()}:null;astroBadge();if(cur==="astro"&&astroMode==="client")renderReqs()},()=>{});
 db.collection("consult/"+uid+"/replies").onSnapshot(s=>{myReplies=s.docs.map(d=>({...d.data(),id:d.id}));astroBadge();if(cur==="astro"&&astroMode==="client")renderReqs()},()=>{});
 if(isAdmin){db.collection("consult").onSnapshot(s=>{clients=s.docs.map(d=>({...d.data(),id:d.id}));astroBadge();if(cur==="astro"&&astroMode==="panel")renderPanel()},()=>{});
  db.doc("consultadm/index").onSnapshot(s=>{answered=s.exists?{...(s.data().answered||{})}:{};astroBadge();if(cur==="astro"&&astroMode==="panel")renderPanel()},()=>{})}
 if(cur==="astro")renderAstro()})()}
function waitingCount(){let n=0;for(const c of clients)for(const r of c.requests||[])if(!answered[r.id])n++;return n}
function astroBadge(){const seen=LS.get("nb.seenReplies")||0,nNew=myReplies.filter(r=>r.at>seen).length,n=(isAdmin?waitingCount():0)+(cur==="astro"&&astroMode==="client"?0:nNew),b=$("astroBadge");b.hidden=!n;b.textContent=n}

Object.assign(L.ru.ui,{tagline:"Ваше небо, каждый день",astroLeadC:"Выберите консультацию у профессионального астролога: разбор карты, соляр, прогноз на год, совместимость, предназначение и другие. Ответ или ссылка на видеозвонок придут сюда же.",
svcH:"Выберите консультацию",svSel:"Ваш выбор",fmtL:"Формат",fmts:{text:"Письменный разбор",video:"Видеоконсультация"},fmtS:{text:"Письменно",video:"Видео"},svPick:"Выбрать",svPicked:"Выбрано",
svCats:["Все","Личность","Прогнозы","Отношения и решения"],
svc:{question:{t:"Вопрос астрологу",d:"Один конкретный вопрос: астролог ответит с учётом вашей карты и текущего неба.",inc:["Ответ на один вопрос","Транзиты, которые влияют сейчас","Практический совет"],time:"В течение суток",tl:"Ваш вопрос",ph:"Опишите ситуацию и что хотите узнать"},
 natal:{t:"Разбор натальной карты",d:"Портрет личности: характер, сильные стороны, уязвимые места и жизненные задачи.",inc:["Солнце, Луна, Асцендент и планеты в домах","Таланты и внутренние ресурсы","Повторяющиеся сценарии и как с ними работать"],time:"2–3 дня или 90 минут",tl:"Что для вас важно (необязательно)",ph:"Например: хочу понять, почему повторяются одни и те же ситуации"},
 purpose:{t:"Профессиональное предназначение",d:"В какой сфере вы раскроетесь лучше всего, какой формат работы вам подходит и откуда приходят деньги.",inc:["MC, X дом и его управитель","Подходящие профессии и формат работы","Денежные дома и периоды роста карьеры"],time:"2–3 дня или 60 минут",tl:"Что хотите прояснить (необязательно)",ph:"Например: думаю уйти из найма в своё дело"},
 solar:{t:"Соляр: прогноз от дня рождения",d:"Карта возвращения Солнца: главные темы года, который начинается с вашего дня рождения.",inc:["Темы года по домам соляра","Ключевые месяцы и события","Совет, где лучше встретить день рождения"],time:"3–4 дня или 60 минут",tl:"Ваши ожидания от года (необязательно)",ph:"Например: планирую переезд и смену работы"},
 year:{t:"Прогноз на год",d:"Транзиты и прогрессии на 12 месяцев: когда действовать, когда отдыхать и на что обратить внимание.",inc:["Обзор по месяцам","Благоприятные и сложные периоды","Затмения и ретроградные планеты лично для вас"],time:"3–4 дня или 60 минут",tl:"Вопросы к году (необязательно)",ph:"Например: когда лучше менять работу"},
 sphere:{t:"Консультация по сфере жизни",d:"Глубокий разбор одной темы: любовь, карьера, деньги, здоровье, семья или самореализация.",inc:["Что в карте отвечает за эту сферу","Что происходит сейчас и в ближайшие месяцы","Конкретные шаги"],time:"1–2 дня или 60 минут",tl:"Ваш вопрос",ph:"Опишите ситуацию в этой сфере"},
 synastry:{t:"Совместимость пары",d:"Синастрия двух карт: что притягивает, где возникают конфликты и как их сглаживать.",inc:["Сравнение карт и ключевые аспекты","Сильные стороны союза","Зоны напряжения и рекомендации"],time:"2–3 дня или 60 минут",tl:"Что хотите понять об отношениях (необязательно)",ph:"Например: почему часто ссоримся из-за мелочей"},
 date:{t:"Выбор благоприятной даты",d:"Подбор удачного дня и времени для важного события: свадьбы, переезда, запуска проекта или сделки.",inc:["2–3 лучшие даты в выбранном периоде","Время, которое лучше избегать","Пояснение к каждой дате"],time:"2–3 дня",tl:"Подробности (необязательно)",ph:"Например: роспись в ЗАГСе, удобны только выходные"},
 reloc:{t:"Астрокартография и переезд",d:"Как меняется ваша карта в разных городах: где легче строить карьеру и отношения, где спокойнее жить.",inc:["Сравнение до трёх городов","Линии планет на карте мира","Рекомендация по месту"],time:"3–4 дня или 60 минут",tl:"Что для вас важно в новом месте (необязательно)",ph:"Например: работа в IT и спокойный ритм"}},
svFocus:"На чём сделать акцент",focusL:["Характер","Таланты","Отношения","Деньги","Жизненные задачи"],
svNow:"Чем занимаетесь сейчас",svConsider:"Какие варианты рассматриваете",
svSolarYear:"Какой год",svBday:d=>"С дня рождения "+d,svSolarCity:"Где встретите день рождения",svSolarHint:"Соляр зависит от места, где вы будете в день рождения. Если пока не знаете — оставьте пустым, астролог подскажет.",svSolarNone:"Пока не знаю",
svFrom:"С какого месяца",svSpheres:"Какие сферы важнее",svSphere:"Сфера",sphL:["Любовь","Карьера","Деньги","Здоровье","Семья","Самореализация"],
svEvent:"Событие",events:["Свадьба","Переезд","Запуск проекта","Сделка или договор","Путешествие","Другое"],svRange:"Период",svFromD:"С",svToD:"По",
svCities:"Города",svCitiesPh:"До трёх городов через запятую",
needSphere:"Выберите сферу.",needRange:"Укажите период.",needCities:"Укажите хотя бы один город.",howList:["Выберите консультацию и формат","Астролог изучит вашу карту и ответит здесь, обычно за 1–3 дня","Для видеоконсультации астролог подтвердит время и пришлёт ссылку"]});
Object.assign(L.en.ui,{tagline:"Your sky, every day",astroLeadC:"Choose a consultation with a professional astrologer: chart reading, solar return, year ahead, compatibility, life purpose and more. The answer or video call link arrives right here.",
svcH:"Choose a consultation",svSel:"Your choice",fmtL:"Format",fmts:{text:"Written reading",video:"Video consultation"},fmtS:{text:"Written",video:"Video"},svPick:"Choose",svPicked:"Chosen",
svCats:["All","Personality","Forecasts","Relationships & decisions"],
svc:{question:{t:"Ask an astrologer",d:"One specific question, answered with your chart and the current sky in mind.",inc:["An answer to one question","Transits affecting you now","Practical advice"],time:"Within a day",tl:"Your question",ph:"Describe the situation and what you want to know"},
 natal:{t:"Natal chart reading",d:"A portrait of your personality: character, strengths, weak spots and life tasks.",inc:["Sun, Moon, Ascendant and planets in houses","Talents and inner resources","Recurring patterns and how to work with them"],time:"2–3 days or 90 minutes",tl:"What matters to you (optional)",ph:"For example: I want to understand why the same situations keep repeating"},
 purpose:{t:"Career and life purpose",d:"Where you thrive, which way of working suits you and where your income comes from.",inc:["MC, the 10th house and its ruler","Suitable professions and work formats","Money houses and career growth periods"],time:"2–3 days or 60 minutes",tl:"What you want to clarify (optional)",ph:"For example: thinking of leaving my job to start a business"},
 solar:{t:"Solar return",d:"The chart of the Sun's return: the main themes of the year that starts on your birthday.",inc:["Themes of the year by solar houses","Key months and events","Advice on where to spend your birthday"],time:"3–4 days or 60 minutes",tl:"Your expectations for the year (optional)",ph:"For example: planning a move and a job change"},
 year:{t:"Year-ahead forecast",d:"Transits and progressions for 12 months: when to act, when to rest and what to watch.",inc:["Month-by-month overview","Favourable and difficult periods","Eclipses and retrogrades for you personally"],time:"3–4 days or 60 minutes",tl:"Questions about the year (optional)",ph:"For example: when is the best time to change jobs"},
 sphere:{t:"Life area consultation",d:"An in-depth look at one theme: love, career, money, health, family or self-realisation.",inc:["What in your chart governs this area","What's happening now and in the coming months","Concrete steps"],time:"1–2 days or 60 minutes",tl:"Your question",ph:"Describe the situation in this area"},
 synastry:{t:"Couple compatibility",d:"Synastry of two charts: what attracts you, where conflicts arise and how to ease them.",inc:["Chart comparison and key aspects","Strengths of the relationship","Tension points and advice"],time:"2–3 days or 60 minutes",tl:"What you want to understand (optional)",ph:"For example: why we often argue over small things"},
 date:{t:"Choosing an auspicious date",d:"The best day and time for an important event: a wedding, a move, a launch or a deal.",inc:["2–3 best dates in your period","Times better avoided","An explanation for each date"],time:"2–3 days",tl:"Details (optional)",ph:"For example: civil ceremony, weekends only"},
 reloc:{t:"Astrocartography and relocation",d:"How your chart changes in different cities: where career and relationships come easier, where life is calmer.",inc:["Comparison of up to three cities","Planet lines on the world map","A recommendation on where to live"],time:"3–4 days or 60 minutes",tl:"What matters in a new place (optional)",ph:"For example: IT work and a calm pace of life"}},
svFocus:"What to focus on",focusL:["Character","Talents","Relationships","Money","Life tasks"],
svNow:"What you do now",svConsider:"Options you're considering",
svSolarYear:"Which year",svBday:d=>"From the birthday on "+d,svSolarCity:"Where you'll spend your birthday",svSolarHint:"A solar return depends on where you are on your birthday. If you don't know yet, leave it empty and the astrologer will advise.",svSolarNone:"Not decided yet",
svFrom:"Starting month",svSpheres:"Most important areas",svSphere:"Area",sphL:["Love","Career","Money","Health","Family","Self-realisation"],
svEvent:"Event",events:["Wedding","Move","Project launch","Deal or contract","Trip","Other"],svRange:"Period",svFromD:"From",svToD:"To",
svCities:"Cities",svCitiesPh:"Up to three cities, comma-separated",
needSphere:"Choose an area.",needRange:"Set the period.",needCities:"Enter at least one city.",howList:["Choose a consultation and format","The astrologer studies your chart and answers here, usually within 1–3 days","For a video consultation the astrologer confirms the time and sends a link"]});
const SV=[["question",0,["text"]],["natal",0,["text","video"]],["purpose",0,["text","video"]],["solar",1,["text","video"]],["year",1,["text","video"]],["sphere",1,["text","video"]],["synastry",2,["text","video"]],["date",2,["text"]],["reloc",2,["text","video"]]];
const SVI={question:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>',
 natal:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3v4.5M12 16.5V21M3 12h4.5M16.5 12H21"/>',
 purpose:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 solar:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
 year:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/>',
 sphere:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="3"/>',
 synastry:'<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',
 date:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M12 12.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z"/>',
 reloc:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>'};
const svIcon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVI[k]}</svg>`;
let svSel="natal",svCat=0,svFmt="text",svCity=null;
const reqTitle=r=>r.svc?(U("svc")[r.svc]||{}).t||"":U("reqTypes")[r.type]||"";
const detHTML=r=>r.det&&r.det.length?`<dl class="rdet">${r.det.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>`:"";
function renderSvc(){
 $("svCats").innerHTML=U("svCats").map((x,i)=>`<button type="button" data-cat="${i}" aria-pressed="${i===svCat}">${x}</button>`).join("");
 $("svGrid").innerHTML=SV.filter(s=>!svCat||s[1]===svCat).map(([k,c,fm])=>{const s=U("svc")[k],on=k===svSel;return `<article class="sv" aria-current="${on}"><div class="top"><span class="ic">${svIcon(k)}</span><div><span class="cat">${U("svCats")[c+1]}</span><h3>${s.t}</h3></div></div><p>${s.d}</p><ul>${s.inc.map(x=>`<li>${x}</li>`).join("")}</ul><div class="meta"><span>${fm.map(x=>U("fmtS")[x]).join(" · ")}</span><span>${s.time}</span></div><div class="svp">${svPriceH(k,fm)}<span class="svn">${U(isPrem()?"svPriceP":"svPriceN")}</span></div><button type="button" class="${on?"btn-p":"btn-g"}" data-sv="${k}" aria-pressed="${on}">${on?U("svPicked"):U("svPick")}</button></article>`}).join("");
 renderReqForm()}
function nextBdays(){const [y,m,d]=(profile.date||"2000-01-01").split("-").map(Number),now=new Date();let yy=now.getFullYear();if(new Date(yy,m-1,d,23)<now)yy++;return [yy,yy+1].map(Y=>new Date(Y,m-1,d,12))}
function chipsH(id,arr,single){return `<div class="tags" id="${id}" data-single="${single?1:""}" style="display:flex;flex-wrap:wrap;gap:8px">${arr.map((x,i)=>`<button type="button" data-chip="${i}" aria-pressed="false">${x}</button>`).join("")}</div>`}
function renderReqForm(){const s=U("svc")[svSel],fm=SV.find(x=>x[0]===svSel)[2];if(!fm.includes(svFmt))svFmt=fm[0];
 $("rSvcT").textContent=s.t;$("rTextL").textContent=s.tl;$("rText").placeholder=s.ph;
 $("rFmtL").hidden=fm.length<2;$("rFmt").innerHTML=fm.map(x=>`<button type="button" data-fmt="${x}" aria-pressed="${x===svFmt}">${U("fmts")[x]}</button>`).join("");
 $("rWhenL").hidden=svFmt!=="video";
 const X=$("rExtra");let h="";svCity=null;
 if(svSel==="natal")h=`<div style="display:grid;gap:6px"><span class="small mute">${U("svFocus")}</span>${chipsH("cFocus",U("focusL"))}</div>`;
 else if(svSel==="purpose")h=`<label><span>${U("svNow")}</span><input id="xNow"></label><label><span>${U("svConsider")}</span><input id="xCons"></label>`;
 else if(svSel==="solar"){const bd=nextBdays();h=`<label><span>${U("svSolarYear")}</span><select id="xYear" style="width:100%;border-radius:12px">${bd.map((d,i)=>`<option value="${i}">${U("svBday")(d.toLocaleDateString(T.loc,{day:"numeric",month:"long",year:"numeric"}))}</option>`).join("")}</select></label><div class="ac"><label for="xCity">${U("svSolarCity")}</label><input id="xCity" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="xList" aria-autocomplete="list" placeholder="${U("fCityPh")}"><ul id="xList" class="aclist" role="listbox" hidden></ul></div><p class="note2">${U("svSolarHint")}</p>`}
 else if(svSel==="year"){const now=new Date();h=`<label><span>${U("svFrom")}</span><select id="xFrom" style="width:100%;border-radius:12px">${[0,1,2,3,4,5].map(i=>{const d=new Date(now.getFullYear(),now.getMonth()+i,1);const t=d.toLocaleDateString(T.loc,{month:"long",year:"numeric"}).replace(/ г\.$/,"");return `<option>${t[0].toUpperCase()+t.slice(1)}</option>`}).join("")}</select></label><div style="display:grid;gap:6px"><span class="small mute">${U("svSpheres")}</span>${chipsH("cSph",U("sphL"))}</div>`}
 else if(svSel==="sphere")h=`<div style="display:grid;gap:6px"><span class="small mute">${U("svSphere")}</span>${chipsH("cSph",U("sphL"),1)}</div>`;
 else if(svSel==="synastry"){const ps=profile.people||[];h=ps.length?`<label><span>${U("reqPerson")}</span><select id="rPerson" style="width:100%;border-radius:12px">${ps.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("")}</select></label>`:`<p class="note2" style="margin:0">${U("reqNeedPerson")}</p>`}
 else if(svSel==="date")h=`<label><span>${U("svEvent")}</span><select id="xEv" style="width:100%;border-radius:12px">${U("events").map(x=>`<option>${x}</option>`).join("")}</select></label><div class="row2"><label><span>${U("svFromD")}</span><input type="date" id="xD1"></label><label><span>${U("svToD")}</span><input type="date" id="xD2"></label></div>`;
 else if(svSel==="reloc")h=`<label><span>${U("svCities")}</span><input id="xCities" placeholder="${U("svCitiesPh")}"></label>`;
 X.innerHTML=h;X.hidden=!h;
 if($("xCity"))makeAC($("xCity"),$("xList"),c=>{svCity=c});$("rErr").textContent=""}
$("svCats").addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(!b)return;svCat=+b.dataset.cat;renderSvc()});
$("svGrid").addEventListener("click",e=>{const b=e.target.closest("[data-sv]");if(!b)return;if(svSel!==b.dataset.sv)svFmt="text";svSel=b.dataset.sv;renderSvc();$("reqForm").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})});
$("rFmt").addEventListener("click",e=>{const b=e.target.closest("[data-fmt]");if(!b)return;svFmt=b.dataset.fmt;for(const x of $("rFmt").children)x.setAttribute("aria-pressed",x===b);$("rWhenL").hidden=svFmt!=="video"});
$("rExtra").addEventListener("click",e=>{const b=e.target.closest("[data-chip]");if(!b)return;const g=b.parentNode;if(g.dataset.single)for(const x of g.children)if(x!==b)x.setAttribute("aria-pressed","false");b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true")});
const chipVals=id=>$(id)?[...$(id).querySelectorAll("[aria-pressed=true]")].map(x=>x.textContent):[];
function renderAstro(){$("astroMode").hidden=!isAdmin;for(const x of document.querySelectorAll("#astroMode button"))x.setAttribute("aria-pressed",x.dataset.mode===astroMode);
 const panel=isAdmin&&astroMode==="panel";$("astroPanel").hidden=!panel;$("astroClient").hidden=panel;$("astroLead").textContent=U(panel?"astroLeadP":"astroLeadC");
 if(panel){renderPanel();return}
 {const bx=$("astroBox");bx.classList.remove("gated");const pw=bx.querySelector(":scope>.paywall");if(pw)pw.remove()}
 const ap=astroProf;$("astroCard").innerHTML=(ap&&ap.name?`<h2>${esc(ap.name)}</h2>${ap.exp?`<p class="mute" style="margin-top:4px">${U("astroExp")}: ${esc(ap.exp)}</p>`:""}${ap.about?`<p style="margin-top:12px;white-space:pre-wrap">${esc(ap.about)}</p>`:""}`:`<p class="mute">${U("noAstro")}</p>`)+`<h3 style="margin-top:22px">${U("how")}</h3><ol class="steps">${U("howList").map(x=>`<li>${x}</li>`).join("")}</ol>`;
 renderSvc();
 renderReqs();LS.set("nb.seenReplies",Date.now());astroBadge()}
const monthReqs=()=>(myDoc&&myDoc.requests||[]).filter(r=>ymd(new Date(r.at)).slice(0,7)===ymd(new Date()).slice(0,7)).length;
function renderReqs(){$("rLeft").textContent=liveReady?U("reqLeft"):U("liveOff");$("reqForm").querySelector("button[type=submit]").disabled=!liveReady;
 const rs=[...(myDoc&&myDoc.requests||[])].sort((a,b)=>b.at-a.at);
 $("reqList").innerHTML=rs.length?rs.map(r=>{const reps=myReplies.filter(x=>x.to===r.id).sort((a,b)=>a.at-b.at),conf=reps.find(x=>x.confirm);
  const st=conf?["good",U("stSet")(fmtDT(conf.confirm))]:reps.length?["good",U("stDone")]:["mute",U("stWait")];
  return `<div class="card req"><div class="hd"><b>${esc(reqTitle(r))}</b><span class="verdict ${st[0]}">${esc(st[1])}</span></div><span class="small mute">${U("sent")}: ${esc(fmtDT(r.at))}${r.person?" · "+esc(r.person.name):""}${r.when?" · "+U("reqWhen").toLowerCase()+": "+esc(fmtDT(r.when)):""}</span>${detHTML(r)}${r.text?`<p style="white-space:pre-wrap">${esc(r.text)}</p>`:""}
  ${reps.map(x=>`<div class="answer"><span class="small mute">${U("astroAnswer")}${x.by?" · "+esc(x.by):""} · ${esc(fmtDT(x.at))}</span><p style="white-space:pre-wrap;margin-top:4px">${linkify(x.text)}</p></div>`).join("")}</div>`}).join(""):`<p class="mute">${liveReady?U("noReqs"):U("liveOff")}</p>`}
$("reqForm").addEventListener("submit",async e=>{e.preventDefault();if(!db||!uid)return;const text=$("rText").value.trim(),when=$("rWhen").value,err=$("rErr"),k=svSel,video=svFmt==="video";
 const fail=m=>{err.textContent=m};
 const det=[];if(SV.find(x=>x[0]===k)[2].length>1)det.push([U("fmtL"),U("fmts")[svFmt]]);
 if(k==="natal"){const v=chipVals("cFocus");if(v.length)det.push([U("svFocus"),v.join(", ")])}
 if(k==="purpose"){const a=$("xNow").value.trim(),b=$("xCons").value.trim();if(a)det.push([U("svNow"),a.slice(0,300)]);if(b)det.push([U("svConsider"),b.slice(0,300)])}
 if(k==="solar"){det.push([U("svSolarYear"),$("xYear").selectedOptions[0].textContent]);det.push([U("svSolarCity"),svCity?cname(svCity)+(svCity.cc?", "+regionN(svCity.cc):""):($("xCity").value.trim().slice(0,100)||U("svSolarNone"))])}
 if(k==="year"){det.push([U("svFrom"),$("xFrom").value]);const v=chipVals("cSph");if(v.length)det.push([U("svSpheres"),v.join(", ")])}
 if(k==="sphere"){const v=chipVals("cSph");if(!v.length)return fail(U("needSphere"));det.push([U("svSphere"),v[0]])}
 if(k==="date"){const a=$("xD1").value,b=$("xD2").value;if(!a||!b)return fail(U("needRange"));det.push([U("svEvent"),$("xEv").value]);det.push([U("svRange"),[a,b].map(x=>parseYmd(x).toLocaleDateString(T.loc,{day:"numeric",month:"long",year:"numeric"})).join(" — ")])}
 if(k==="reloc"){const v=$("xCities").value.trim();if(!v)return fail(U("needCities"));det.push([U("svCities"),v.slice(0,300)])}
 if((k==="question"||k==="sphere")&&!text)return fail(U("reqNeed"));
 if(video&&!when)return fail(U("reqNeedWhen"));
 const per=k==="synastry"?(profile.people||[]).find(p=>$("rPerson")&&p.id===$("rPerson").value):null;if(k==="synastry"&&!per)return fail(U("reqNeedPerson"));err.textContent="";
 const r={id:"r"+Date.now().toString(36),svc:k,fmt:svFmt,det,text:text.slice(0,3000),at:Date.now()};if(video)r.when=new Date(when).getTime();
 if(per)r.person={name:per.name,rel:U("rels")[per.rel]||"",birth:birthText(per),chart:chartText(per)};
 if($("rDiary").checked){const lim=ymd(addDays(new Date(),-14));r.diary=[...entries].filter(x=>x.date>=lim).sort((a,b)=>a.date.localeCompare(b.date)).map(x=>({date:x.date,mood:T.moods[x.mood-1]||"",emo:[...(x.emos||[]).map(emoName)].join(", ")+(x.emoText?". "+x.emoText:""),ev:[(x.tags||[]).map(tagName).join(", "),x.text].filter(Boolean).join(". ")}))}
 const doc={name:profile.name,lang,birth:birthText(profile),chart:chartText(profile),requests:(myDoc&&myDoc.requests||[]).concat(r).slice(-40),updatedAt:Date.now()};
 const btn=e.submitter||$("reqForm").querySelector("button[type=submit]");btn.disabled=true;
 try{await db.doc("consult/"+uid).set(doc);myDoc=doc;$("rText").value="";$("rWhen").value="";$("rDiary").checked=false;renderReqForm();renderReqs();$("reqList").scrollIntoView({block:"start"})}catch(x){err.textContent=U("reqFail")}btn.disabled=false});
document.querySelector("#astroMode").addEventListener("click",e=>{const b=e.target.closest("[data-mode]");if(!b)return;astroMode=b.dataset.mode;renderAstro()});
/* astrologer desk */
function renderPanel(){const ap=astroProf||{};if(document.activeElement.closest&&!document.activeElement.closest("#apForm")){$("apName").value=ap.name||"";$("apExp").value=ap.exp||"";$("apAbout").value=ap.about||""}
 const list=[...clients].map(c=>({c,w:(c.requests||[]).filter(r=>!answered[r.id]).length})).sort((a,b)=>(b.w>0)-(a.w>0)||(b.c.updatedAt||0)-(a.c.updatedAt||0));
 $("clientList").innerHTML=(list.length?`<p class="small mute">${U("waiting")(waitingCount())}</p>`:"")+(list.length?list.map(({c,w})=>`<div class="prow${selClient===c.id?" on":""}"><button class="pbtn" data-cid="${esc(c.id)}"><b>${esc(c.name||"—")}</b><span class="small mute">${esc(fmtDT(c.updatedAt||0))}</span></button>${w?`<span class="badge">${w}</span>`:""}</div>`).join(""):`<p class="mute small">${U("noClients")}</p>`);
 const c=clients.find(x=>x.id===selClient);const V=$("clientView");
 if(!c){V.innerHTML=`<div class="empty"><p class="mute">${U("pickClient")}</p></div>`;return}
 const rs=[...(c.requests||[])].sort((a,b)=>b.at-a.at);
 if(V.contains(document.activeElement)&&document.activeElement.tagName==="TEXTAREA")return;
 V.innerHTML=`<div class="card"><h2>${esc(c.name||"—")}</h2><dl class="fields" style="margin-top:10px"><div><dt>${U("birthL")}</dt><dd>${esc(c.birth||"")}</dd></div><div><dt>${U("chartL")}</dt><dd>${esc(c.chart||"")}</dd></div></dl></div>`+
 rs.map(r=>{const reps=clientReplies.filter(x=>x.to===r.id).sort((a,b)=>a.at-b.at);return `<div class="card req" style="margin-top:14px"><div class="hd"><b>${esc(reqTitle(r))}</b><span class="verdict ${answered[r.id]?"good":"bad"}">${answered[r.id]?U("replied"):U("stWait")}</span></div>
  <span class="small mute">${esc(fmtDT(r.at))}${r.when?" · "+U("reqWhen").toLowerCase()+": "+esc(fmtDT(r.when)):""}</span>${detHTML(r)}${r.text?`<p style="white-space:pre-wrap">${esc(r.text)}</p>`:""}
  ${r.person?`<dl class="fields"><div><dt>${U("personL")}</dt><dd>${esc(r.person.name)} (${esc(r.person.rel)}) — ${esc(r.person.birth)}<br><span class="small mute">${esc(r.person.chart)}</span></dd></div></dl>`:""}
  ${r.diary&&r.diary.length?`<details><summary class="small">${U("diaryL")} (${r.diary.length})</summary>${r.diary.map(d=>`<p class="small" style="margin-top:6px"><b>${esc(d.date)}</b> · ${esc(d.mood)} · ${esc(d.emo)}<br>${esc(d.ev)}</p>`).join("")}</details>`:""}
  ${reps.map(x=>`<div class="answer"><span class="small mute">${esc(fmtDT(x.at))}${x.confirm?" · "+esc(U("stSet")(fmtDT(x.confirm))):""}</span><p style="white-space:pre-wrap;margin-top:4px">${linkify(x.text)}</p></div>`).join("")}
  <form class="rep" data-rid="${esc(r.id)}" style="display:grid;gap:8px"><textarea data-ph="replyPh" placeholder="${U("replyPh")}" style="min-height:80px"></textarea>${r.type===3||r.fmt==="video"?`<label><span>${U("confirmL")}</span><input type="datetime-local"${r.when?` value="${esc(new Date(r.when-new Date(r.when).getTimezoneOffset()*6e4).toISOString().slice(0,16))}"`:""}></label>`:""}<button class="btn-p" type="submit">${U("replyBtn")}</button></form></div>`}).join("")}
$("clientList").addEventListener("click",e=>{const b=e.target.closest("[data-cid]");if(!b)return;selClient=b.dataset.cid;if(unRep)unRep();clientReplies=[];
 unRep=db.collection("consult/"+selClient+"/replies").onSnapshot(s=>{clientReplies=s.docs.map(d=>({...d.data(),id:d.id}));if(cur==="astro"&&astroMode==="panel")renderPanel()},()=>{});renderPanel()});
$("clientView").addEventListener("submit",async e=>{const f=e.target.closest("form.rep");if(!f)return;e.preventDefault();const text=f.querySelector("textarea").value.trim();if(!text)return;const inp=f.querySelector("input"),rid=f.dataset.rid,btn=f.querySelector("button");btn.disabled=true;
 const rep={to:rid,text:text.slice(0,5000),at:Date.now(),by:(astroProf&&astroProf.name)||""};if(inp&&inp.value)rep.confirm=new Date(inp.value).getTime();
 try{await db.doc("consult/"+selClient+"/replies/x"+Date.now().toString(36)).set(rep);answered={...answered,[rid]:Date.now()};await db.doc("consultadm/index").set({answered});f.querySelector("textarea").value="";document.activeElement.blur&&document.activeElement.blur();renderPanel()}catch(x){btn.disabled=false}});
$("apForm").addEventListener("submit",async e=>{e.preventDefault();const p={name:$("apName").value.trim().slice(0,80),exp:$("apExp").value.trim().slice(0,80),about:$("apAbout").value.trim().slice(0,1500)};try{await db.doc("astro/profile").set(p);astroProf=p;$("apMsg").textContent=U("apSaved")}catch(x){$("apMsg").textContent=U("reqFail")}});

/* ---------- diary extras ---------- */
let patBusy=false,patErr="";
function streak(){const set=new Set(entries.map(e=>e.date));let d=new Date();d.setHours(12,0,0,0);if(!set.has(ymd(d)))d=addDays(d,-1);let n=0;while(set.has(ymd(d))){n++;d=addDays(d,-1)}return n}
function diaryExtras(){
 const mk=ymd(new Date()).slice(0,7),inMonth=entries.filter(e=>e.date.startsWith(mk)).length;
 $("dStat").insertAdjacentHTML("beforeend",entries.length?`<div><b>${streak()}</b><span class="small mute">${U("streak")}</span></div><div><b>${inMonth}</b><span class="small mute">${U("monthN")}</span></div>`:"");
 $("pdfBtn").hidden=!(dlNS&&isPrem()&&entries.length);
 for(const b of document.querySelectorAll("[data-mic]")){b.hidden=!dictNS;if(!micOn)b.textContent=U("mic")}
 renderPatterns()}
function pearson(xs,ys){const n=xs.length,mx=xs.reduce((a,b)=>a+b,0)/n,my=ys.reduce((a,b)=>a+b,0)/n;let sxy=0,sx=0,sy=0;for(let i=0;i<n;i++){sxy+=(xs[i]-mx)*(ys[i]-my);sx+=(xs[i]-mx)**2;sy+=(ys[i]-my)**2}return sx&&sy?sxy/Math.sqrt(sx*sy):0}
function renderPatterns(){const P=$("patterns");if(!isPrem()){P.innerHTML="";return}const es=entries;
 let h=`<h2>${U("patH")}</h2><p class="mute" style="margin:8px 0 18px">${U("patLead")}</p>`;
 if(es.length<3){P.innerHTML=h+`<div class="empty"><p class="mute">${U("patNeed")(es.length)}</p></div>`;return}
 const rows=es.map(e=>{const f=forecast(profile,parseYmd(e.date));return{e,score:f.score,ms:f.moonSign}});
 const r=pearson(rows.map(x=>x.score),rows.map(x=>x.e.mood)),avg=a=>a.length?(a.reduce((s,x)=>s+x.e.mood,0)/a.length).toFixed(1).replace(".",lang==="ru"?",":"."):"—";
 const good=rows.filter(x=>x.score>=60),hard=rows.filter(x=>x.score<45),bySign={};for(const x of rows)(bySign[x.ms]=bySign[x.ms]||[]).push(x.e.mood);
 const bs=Object.entries(bySign).sort((a,b)=>b[1].reduce((s,v)=>s+v,0)/b[1].length-a[1].reduce((s,v)=>s+v,0)/a[1].length)[0];
 const ec={};for(const e of es)for(const m of e.emos||[])ec[m]=(ec[m]||0)+1;const te=Object.entries(ec).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>emoName(isNaN(+x[0])?x[0]:+x[0]));
 h+=`<div class="pgrid"><div class="card"><span class="small mute">${U("corrL")}</span><b class="big">${U("corrTx")(r)}</b><span class="small mute">r = ${r.toFixed(2)}</span></div>
 <div class="card"><span class="small mute">${U("goodDays")}</span><b class="big good">${avg(good)}${good.length?U("of5"):""}</b><span class="small mute">${good.length} · ${U("hardDays").toLowerCase()}: ${avg(hard)}</span></div>
 <div class="card"><span class="small mute">${U("bestMoon")}</span><b class="big">${T.signP[bs[0]]}</b><span class="small mute">${avg(bs[1].map(m=>({e:{mood:m}})))}${U("of5")}</span></div>
 ${te.length?`<div class="card"><span class="small mute">${U("topEmo")}</span><b class="big">${te.map(esc).join(", ")}</b></div>`:""}</div>`;
 const pa=profile.patterns;
 h+=`<div class="card" style="margin-top:14px">${patBusy?`<p class="mute">${U("aiPatBusy")}</p>`:pa?`<h3>${U("aiPatH")}</h3>${pa.items.map(i=>`<p style="margin-top:10px"><b>${esc(i.title)}.</b> ${esc(i.text)}</p>`).join("")}<button class="del" id="patBtn" style="padding-left:0;margin-top:8px">${U("aiAgain")}</button>`:es.length<5?`<p class="mute">${U("aiPatNeed")}</p>`:`<button class="btn-g" id="patBtn">${U("aiPat")}</button>`}${patErr?`<p class="err">${esc(patErr)}</p>`:""}</div>`;
 P.innerHTML=h;const b=$("patBtn");if(b)b.onclick=findPatterns}
async function findPatterns(){const s0=await getSample();if(!s0){patErr=U("aiOff");renderPatterns();return}patBusy=true;patErr="";renderPatterns();
 const data=[...entries].sort((a,b)=>a.date.localeCompare(b.date)).slice(-60).map(e=>{const f=forecast(profile,parseYmd(e.date));return e.date+" | forecast "+f.score+"/100, Moon in "+["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"][f.moonSign]+", top: "+f.list.slice(0,2).map(x=>x.t+" "+x.ang+"° natal "+x.n).join(", ")+" | mood "+e.mood+"/5; emotions: "+((e.emos||[]).map(emoName).join(", ")||"-")+"; areas: "+((e.tags||[]).map(tagName).join(", ")||"-")+"; events: "+(e.text||"-").slice(0,160)+(e.ai?" | AI match "+e.ai.match+"%":"")}).join("\n");
 const prompt=`You analyse a personal diary kept in an astrology app. Find recurring patterns: how mood and emotions relate to the forecast score, Moon signs and specific transits; which life areas the forecast predicts well or poorly for this person; any rhythms in emotions or events. Only claim patterns the data supports, mention how many entries back each one, and say plainly when the sample is too small. Write in ${langName()}, addressing the person directly.
Return only JSON: {"items":[{"title": 2-5 words, "text": 1-3 sentences}]} with 3 to 5 items.
NATAL CHART: ${natalBrief(profile)}
ENTRIES (${entries.length}):
${data}`;
 try{const r=await s0.json(prompt,{modelTier:"complex"});const items=(r.items||[]).slice(0,5).map(i=>({title:String(i.title||"").slice(0,80),text:String(i.text||"").slice(0,600)})).filter(i=>i.text);if(!items.length)throw{};profile.patterns={items,n:entries.length,lang,at:Date.now()};await saveProfile()}catch(e){patErr=aiMsg(e)}
 patBusy=false;if(cur==="diary")renderPatterns()}

/* ---------- dictation ---------- */
let micOn=null;
function setupMic(){if(!dictNS)return;for(const b of document.querySelectorAll("[data-mic]")){b.hidden=false;b.textContent=U("mic")}
 dictNS.onFinal(({text})=>{if(!micOn)return;const t=$(micOn);t.value=(t.value?t.value.replace(/\s*$/," "):"")+text});
 dictNS.onState(({state})=>{if(state==="idle"){micOn=null;for(const b of document.querySelectorAll("[data-mic]")){b.textContent=U("mic");b.classList.remove("rec")}}})}
document.addEventListener("click",e=>{const b=e.target.closest("[data-mic]");if(!b||!dictNS)return;
 if(micOn){dictNS.stop().catch(()=>{});return}
 micOn=b.dataset.mic;dictNS.start().catch(()=>{micOn=null;b.textContent=U("mic");b.classList.remove("rec")});b.textContent=U("micStop");b.classList.add("rec")});

/* ---------- PDF export ---------- */
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
$("pdfBtn").addEventListener("click",async()=>{const btn=$("pdfBtn");btn.disabled=true;btn.textContent=U("pdfBusy");$("pdfErr").textContent="";
 try{if(!window.jspdf)await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");try{await document.fonts.load("40px Marcellus");await document.fonts.load("bold 24px Manrope");await document.fonts.load("24px Manrope")}catch(e){}
  const W=1240,H=1754,M=110,CW=W-2*M,pages=[];let c,x,y;
  const newPage=()=>{c=document.createElement("canvas");c.width=W;c.height=H;x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,W,H);pages.push(c);y=M};
  const es=[...entries].sort((a,b)=>a.date.localeCompare(b.date));newPage();
  x.fillStyle="#1a1726";x.font="56px Marcellus, serif";x.fillText((lang==="ru"?"Дневник":"Diary")+" · "+profile.name,M,y+40);y+=80;
  x.font="24px Manrope, sans-serif";x.fillStyle="#6b6280";x.fillText("Skyline Diary · "+parseYmd(es[0].date).toLocaleDateString(T.loc,{day:"numeric",month:"long",year:"numeric"})+" — "+parseYmd(es[es.length-1].date).toLocaleDateString(T.loc,{day:"numeric",month:"long",year:"numeric"}),M,y);y+=30;
  const done=es.filter(e=>e.ai);if(done.length){x.fillText(U("avgM")+": "+Math.round(done.reduce((s,e)=>s+e.ai.match,0)/done.length)+"% · "+es.length+" "+U("nEntries"),M,y+10);y+=30}
  y+=30;
  for(const e of es){const lines=[];x.font="24px Manrope, sans-serif";
   const add=(label,text,color)=>{if(!text)return;const ls=wrapText(x,text,CW-200);ls.forEach((l,i)=>lines.push({label:i?"":label,l,color}))};
   add(U("moodL"),T.moods[e.mood-1]);add(U("emoL"),[...(e.emos||[]).map(emoName)].join(", ")+((e.emos||[]).length&&e.emoText?". ":"")+(e.emoText||""));
   add(U("evL"),[(e.tags||[]).map(tagName).join(", "),e.text].filter(Boolean).join(". "));
   if(e.ai)add(U("matchLbl").replace(/^./,c=>c.toUpperCase()),e.ai.match+"% — "+e.ai.verdict+". "+e.ai.summary,e.ai.match>=60?"#0f7a68":e.ai.match>=45?"#a3365c":"#b4441f");
   const bh=60+lines.length*36+30;if(y+bh>H-M&&y>M+10){newPage()}
   x.fillStyle="#1a1726";x.font="bold 28px Manrope, sans-serif";x.fillText(parseYmd(e.date).toLocaleDateString(T.loc,{weekday:"long",day:"numeric",month:"long",year:"numeric"}),M,y+28);y+=60;
   for(const ln of lines){if(y+36>H-M){newPage()}x.font="22px Manrope, sans-serif";x.fillStyle="#6b6280";if(ln.label)x.fillText(ln.label,M,y+24);x.font="24px Manrope, sans-serif";x.fillStyle=ln.color||"#1a1726";x.fillText(ln.l,M+200,y+24);y+=36}
   y+=14;x.strokeStyle="#ddd6e8";x.lineWidth=2;x.beginPath();x.moveTo(M,y);x.lineTo(W-M,y);x.stroke();y+=30}
  const doc=new window.jspdf.jsPDF({unit:"mm",format:"a4"});pages.forEach((p,i)=>{const g=p.getContext("2d");g.fillStyle="#9a91ad";g.font="20px Manrope, sans-serif";g.fillText((i+1)+" / "+pages.length,W-M-60,H-60);if(i)doc.addPage();doc.addImage(p.toDataURL("image/jpeg",.92),"JPEG",0,0,210,297)});
  await dlNS.save({filename:"skyline-diary-"+ymd(new Date())+".pdf",data:doc.output("blob")})}
 catch(e){if(!(e&&(e.code==="dismissed"||e.code==="declined")))$("pdfErr").textContent=U("pdfFail")}
 btn.disabled=false;btn.textContent=U("pdfBtn")});

/* ---------- profile: profiles ---------- */
const _rp=renderProfile;
renderProfile=function(){_rp();renderCompat();const ppl=profile.people||[];$("profilesNote").textContent=U(isPrem()?"profilesNote":"profilesFree");
 const all=[{id:"me",name:profile.name,me:1}].concat(ppl);const act=profile.active||"me";
 $("profiles").innerHTML=all.map(p=>`<div class="vrow"><b>${esc(p.name)}</b><span class="small mute">${p.me?U("me"):U("rels")[p.rel]||""}</span>${isPrem()?(act===p.id?`<span class="verdict good">${U("active")}</span>`:`<button class="del" data-act="${esc(p.id)}">${U("showFc")}</button>`):""}</div>`).join("")};
$("profiles").addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;profile.active=b.dataset.act;await saveProfile();location.hash="today"});


(function sky(){const el=$("sky");if(!el)return;let seed=7;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const cols=["#8a90a0","#a3a9b7","#b9bec9","#959bab","#7e8596"];let h=`<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="silv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#cdd1db"/><stop offset="1" stop-color="#868c9d"/></linearGradient></defs></svg>`;
 const P=[
  {c:"o1",x:"90%",y:"20%",r:70,s:140,t:80,l:-20,rt:9,ring:1,base:"radial-gradient(circle at 50% 50%,#ece3f9,#cdbcec)",tex:"linear-gradient(180deg,transparent 18%,rgba(118,86,176,.16) 18% 26%,transparent 26% 44%,rgba(255,255,255,.5) 44% 52%,transparent 52% 64%,rgba(118,86,176,.14) 64% 72%,transparent 72%),radial-gradient(ellipse 18% 9% at 30% 60%,rgba(118,86,176,.28),transparent 70%)"},
  {c:"o2",x:"9%",y:"84%",r:46,s:80,t:60,l:-35,rt:7,base:"radial-gradient(circle,#e8faf3,#a6dcc8)",tex:"linear-gradient(180deg,transparent 22%,rgba(31,138,114,.14) 22% 34%,transparent 34% 58%,rgba(255,255,255,.55) 58% 66%,transparent 66%),radial-gradient(ellipse 16% 12% at 70% 40%,rgba(31,138,114,.25),transparent 70%)"},
  {c:"o3",x:"4%",y:"42%",r:34,s:34,t:45,l:-10,rt:5,base:"radial-gradient(circle,#fff2f6,#eab6c8)",tex:"radial-gradient(ellipse 22% 16% at 40% 45%,rgba(194,79,120,.25),transparent 70%)"},
  {c:"o4",x:"62%",y:"92%",r:28,s:22,t:38,l:-25,rt:4,base:"radial-gradient(circle,#fff7ea,#f1d2a6)",tex:"radial-gradient(ellipse 24% 18% at 50% 50%,rgba(180,120,40,.25),transparent 70%)"}];
 for(const p of P){h+=`<div class="orbit ${p.c}" style="left:${p.x};top:${p.y};--r:${p.r}px;--s:${p.s}px;--t:${p.t}s;--l:${p.l}s"><div class="arm"><div class="pl">${p.ring?'<i class="ring"></i>':""}<div class="surf" style="--base:${p.base};--tex:${p.tex};--rt:${p.rt}s"><span class="roll"></span></div><span class="shade"></span>${p.ring?'<i class="ring f"></i>':""}</div></div></div>`}
 for(let i=0;i<70;i++){const z=1.5+r()*2.5;h+=`<span class="st" style="left:${(r()*100).toFixed(2)}%;top:${(r()*100).toFixed(2)}%;width:${z.toFixed(1)}px;height:${z.toFixed(1)}px;background:${cols[i%5]};--d:${(2.5+r()*4).toFixed(1)}s;--l:-${(r()*7).toFixed(1)}s;--hi:${(.5+r()*.45).toFixed(2)}"></span>`}
 for(let i=0;i<18;i++){const z=10+r()*12,c=cols[i%4];h+=`<span class="sp" style="left:${(r()*100).toFixed(2)}%;top:${(r()*100).toFixed(2)}%;width:${z.toFixed(0)}px;height:${z.toFixed(0)}px;--c:${c};--d:${(3.5+r()*4).toFixed(1)}s;--l:-${(r()*8).toFixed(1)}s;--hi:${(.65+r()*.3).toFixed(2)}"><svg viewBox="0 0 20 20"><path d="M10 0C10.8 6.5 13.5 9.2 20 10 13.5 10.8 10.8 13.5 10 20 9.2 13.5 6.5 10.8 0 10 6.5 9.2 9.2 6.5 10 0Z" fill="url(#silv)" stroke="#9097a8" stroke-width=".5"/></svg></span>`}
 for(const [x,y,a,t,l] of [["12%","8%",22,13,-3],["55%","4%",30,19,-11],["30%","40%",18,23,-17]])h+=`<span class="shoot" style="left:${x};top:${y};--a:${a}deg"><i style="--t:${t}s;--l:${l}s"></i></span>`;
 el.innerHTML=h})();

(function intro(){const el=$("intro");if(!el)return;let seen=false;try{seen=sessionStorage.getItem("sd.intro")==="1";sessionStorage.setItem("sd.intro","1")}catch(e){}
 if(seen||matchMedia("(prefers-reduced-motion: reduce)").matches){el.remove();return}
 const done=()=>el.remove();el.addEventListener("click",()=>{el.classList.add("skip")});
 el.addEventListener("animationend",e=>{if(e.target===el)done()});setTimeout(done,4200)})();

const SVP={question:[19],natal:[69,119],purpose:[69,119],solar:[79,129],year:[89,139],sphere:[39,79],synastry:[79,129],date:[39],reloc:[69,119]};
const svDisc=v=>isPrem()?Math.round(v*85)/100:v,svUsd=v=>"$"+(Number.isInteger(v)?v:v.toFixed(2));
function svPriceH(k,fm){const P=SVP[k];return fm.map((f,i)=>`<span class="svq"><small>${U("fmtS")[f]}</small><b>${isPrem()?`<s>${svUsd(P[i])}</s> `:""}${svUsd(svDisc(P[i]))}</b></span>`).join("")}
Object.assign(L.ru.ui,{svPriceN:"Оплата отдельно · с Premium скидка 15%",svPriceP:"Цена с вашей скидкой Premium 15%",pwYear:"или $59.99 в год — выгода 50%",pwTrial:"Первые 7 дней бесплатно"});Object.assign(L.en.ui,{svPriceN:"Paid separately · 15% off with Premium",svPriceP:"Price with your 15% Premium discount",pwYear:"or $59.99 a year — save 50%",pwTrial:"First 7 days free"});

function renderRetro(t0){const B=$("retroList");if(!B)return;const rl=[];for(const k of ["mercury","venus","mars","jupiter","saturn"]){let run=null;for(let i=-60;i<=366;i++){const d=addDays(t0,i),a=positions(d.getTime())[k],b=positions(d.getTime()+864e5)[k],r=wrap360(b-a)<0;if(r){if(!run)run={k,s:d};run.e=d}else if(run){rl.push(run);run=null}}if(run)rl.push(run)}
 const L2=rl.filter(r=>r.e>=t0).sort((a,b)=>a.s-b.s),fy=d=>d.toLocaleDateString(T.loc,{day:"numeric",month:"short",year:"numeric"});
 B.innerHTML=L2.length?L2.map(r=>{const now=r.s<=t0&&r.e>=t0;return `<div class="rtr${now?" on":""}"><div class="hd"><b>${T.retroName[r.k]}</b>${now?`<span class="verdict good">${U("now")}</span>`:""}</div><span class="small mute">${fmtShort(r.s)} — ${fy(r.e)}</span><p class="small">${esc((t=>t.charAt(0).toUpperCase()+t.slice(1))((T.retro[r.k]||"").replace(/^[^:]*:\s*/,"")))}</p></div>`}).join(""):`<p class="mute">${U("noRetro")}</p>`}
Object.assign(L.ru.ui,{retroNote:"Периоды на 12 месяцев вперёд: когда планета идёт попятно и что в это время лучше пересматривать, а не начинать.",noRetro:"В ближайшие 12 месяцев ретроградных периодов нет."});
Object.assign(L.en.ui,{retroNote:"Periods over the next 12 months: when a planet moves backwards and what is better reviewed than started.",noRetro:"No retrograde periods in the next 12 months."});
