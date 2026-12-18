/* ---------- planner: wheel of the year ---------- */
Object.assign(L.ru.ui,{navPlan:"Планер",plH:"Колесо года",plLead:"Цели, мечты и планы по 12 сферам гороскопа. Раз в месяц отмечайте, как идут дела, а в конце года смотрите итоги и сравнивайте их с прогнозом.",
plTabs:y=>["Колесо","Лента года","Итоги","План на "+y,"Карта желаний"],wHint:"Крутите колесо или нажмите на сферу",wPlay:"Прокрутить год по месяцам",wPause:"Пауза",wNoCheck:"нет сверки",wPrevH:"Предыдущая сфера",wNextH:"Следующая сфера",pwPlan:"Колесо года: годовой планер",plPw:"Колесо года: цели по 12 сферам, ежемесячные сверки, итоги года и план на следующий",
plHN:["Я и образ","Деньги и доход","Учёба и общение","Дом и семья","Любовь и творчество","Здоровье и режим","Партнёрство","Перемены и общие финансы","Путешествия и рост","Карьера и статус","Друзья и мечты","Внутренний мир и отдых"],
plHS:["Я","Деньги","Учёба","Дом","Любовь","Здоровье","Партнёр","Перемены","Рост","Карьера","Друзья","Душа"],
plHouse:n=>n+" дом",plCenter:"целей выполнено",plPick:"Нажмите на сектор колеса, чтобы открыть сферу: цели, мечты, планы и подсказку неба.",plOverH:y=>"Ваш "+y,plGoalsN:(d,t)=>"Выполнено целей: "+d+" из "+t,plChecksN:n=>"Сверок: "+n+" из 12",plBestH:"Главные окна года",plMonTrH:m=>"Тенденция месяца: "+m,plMonTrNote:"Какие сферы планеты поддерживают сейчас и где нужна осторожность.",plMonSup:"Поддержка",plMonTen:"Нагрузка",plMonEven:"Ровный месяц: сильных акцентов нет, всё зависит от вашего ритма.",plYearTrH:y=>"Тенденции "+y+" года",plNoWins:"Сильных окон в этом году не видно: фон ровный.",
plCheckH:"Сверка месяца",plCheckLead:"Оцените каждую сферу от 1 до 10. Это займёт минуту, а колесо сразу покажет, как меняется год.",plNextNM:d=>"Ближайшее новолуние — "+d+": хороший день для сверки.",plCheckBtn:m=>"Отметить: "+m,plCheckEdit:m=>"Изменить сверку: "+m,plMonth:"Месяц",plSave:"Сохранить сверку",plCancel:"Отмена",plSaved:"Сверка сохранена",plDiaryN:n=>"в дневнике: "+n,
plWin:(w,p)=>"Лучшие окна: "+w+(p?" · "+p:""),plHard:(w,p)=>"Напряжённее: "+w+(p?" · "+p:""),plFlat:"В этом году небо не выделяет эту сферу особо: фон ровный, всё решают ваши шаги.",plJupYear:"Юпитер почти весь год в этой сфере — один из её главных годов.",plSatYear:"Сатурн почти весь год в этой сфере: время укреплять основу, результат приходит через усилие.",
plMonths:"Оценки по месяцам",plKinds:{goal:"Цели",dream:"Мечты",plan:"Планы"},plKind1:{goal:"Цель",dream:"Мечта",plan:"План"},plAdd:"Добавить",plAddH:"Новая запись",
plTitlePh:{goal:"Например: выйти на новый уровень дохода",dream:"Например: дом у моря",plan:"Например: пройти курс по финансам"},plDue:"Срок",plStepsL:"Шаги — каждый с новой строки",plEmpty:"Пока пусто",plDel:"Удалить",plStepsN:(d,t)=>"Шагов: "+d+" из "+t,plDueL:d=>"до "+d,plNeedTitle:"Напишите, что хотите.",plClose:"Все сферы",
plTapeLead:"Цвет клетки — ваша оценка месяца. Полоска сверху — прогноз: мятная — благоприятный период для сферы, розовая — напряжённый.",plLegGood:"благоприятно по прогнозу",plLegHard:"напряжённо по прогнозу",plLegScore:"ваша оценка 1–10",plAvg:"Средняя",plMatch:"Совпадение",plMatchAll:p=>"Ваш год совпал с прогнозом на "+p+"%",plMatchFew:"Для расчёта совпадения нужно ещё несколько сверок.",
plRevH:y=>"Итоги "+y+" года",plRevLead:"Анимированные истории о вашем годе: сильная сфера и месяц прорыва, созвездие выполненных целей, совпадение с прогнозом, упущенные возможности и что доработать.",plRevBtn:"Смотреть итоги",plRevDemo:"Посмотреть на примере",plRevNeed:"Для итогов нужны хотя бы 2 сверки или 3 цели. Пока можно посмотреть пример.",plRevStats:"Коротко о годе",
s1:y=>"Ваш "+y,s1sub:"Вот как прошёл ваш год по 12 сферам жизни.",stChecks:"сверок",stGoals:"целей",stEntries:"записей в дневнике",s2:"Самая сильная сфера",s2sc:v=>v+" из 10 в среднем за год",s2br:m=>"Месяц прорыва — "+m,s2none:"Отметьте хотя бы одну сверку, чтобы увидеть сильную сферу.",
s3:"Созвездие года",s3t:(d,t)=>"Выполнено целей: "+d+" из "+t,s3dr:n=>"Мечт сбылось: "+n,s3none:"Каждая выполненная цель зажигает звезду. В следующем году созвездие станет ярче.",
s4:"Год и прогноз",s4t:"В благоприятные периоды вы чаще оценивали сферы выше своего среднего, в напряжённые — ниже. Так небо и жизнь совпали.",s4few:"Сверок пока мало для точной оценки — отмечайте месяцы, и картина станет яснее.",
s5:"Упущенные возможности",s5none:"Вы использовали все сильные окна года. Отличный результат.",missLow:w=>"Окно «"+w+"» было благоприятным, но оценки оказались ниже вашего среднего.",missNoGoal:w=>"Окно «"+w+"» было благоприятным, а целей в этой сфере не было.",
s6:"Где доработать",s6low:v=>"Средняя оценка "+v+" из 10.",s6shadow:"Сфера весь год оставалась в тени: ни целей, ни планов.",s6none:"Все сферы в хорошем балансе.",
s7:"Колесо года",s7t:"Ваш год одним кадром: длина сектора — средняя оценка сферы. Сохраните карточку или сразу составьте план на следующий год.",s7card:"Скачать карточку",s7plan:y=>"План на "+y,s7ai:"Разбор ИИ",s7aiBusy:"ИИ пишет разбор…",sDemo:"Пример",sClose:"Закрыть",sPrev:"Назад",sNext:"Дальше",cardSaved:"Карточка сохранена",
nxLead:"Три шага: перенести незавершённое, выбрать фокусы года по прогнозу и получить готовый план.",nxSteps:["Перенос целей","Фокусы года","Готовый план"],nxCarryH:"Что перенести в следующий год",nxCarryNone:"Незавершённых целей нет — начинаем с чистого листа.",nxNext:"Далее",nxBack:"Назад",
nxFocusH:y=>"Фокусы "+y+" года",nxFocusLead:"Мы сопоставили итоги года с транзитами следующего. Выберите до трёх фокусов.",nxAi:"Подобрать с ИИ",nxAiBusy:"ИИ подбирает фокусы…",nxAiDone:"Формулировки и шаги предложил ИИ.",
nxWhyJup:(y,w)=>"В "+y+" Юпитер поддерживает эту сферу: "+w+".",nxWhyWin:w=>"Благоприятные окна: "+w+".",nxWhyLow:v=>"В этом году средняя оценка была "+v+" — здесь главный потенциал роста.",nxWhyNew:"Сфера почти не была в фокусе — время уделить ей внимание.",
nxFocusT:n=>"Фокус года: "+n.toLowerCase(),nxDefSteps:["Сформулировать результат, который хочу получить","Разбить его на шаги по месяцам","Начать в первое благоприятное окно"],nxPick:n=>"Выбрано: "+n+" из 3",nxSumH:"Ваш план",nxCarryN:n=>"Переносим целей: "+n,nxFocN:n=>"Фокусов года: "+n,
nxCreate:y=>"Создать план на "+y,nxCreated:y=>"План на "+y+" создан",nxCreatedT:"Цели уже на колесе нового года, с шагами и сроками по благоприятным окнам.",nxOpen:y=>"Открыть колесо "+y,nxPdf:"Скачать план (PDF)",nxPdfBusy:"Готовим PDF…",nxExists:y=>"План на "+y+" уже начат — новые цели добавятся к нему.",nxNeedPick:"Выберите хотя бы один фокус.",
pdfPlan:"План на",pdfRev:"Итоги года",pdfFocus:"Фокусы года",pdfGoals:"Цели по сферам",pdfWins:"Окна года по сферам",pdfFail:"Не удалось сохранить PDF.",pdfStrong:"Сильная сфера",pdfMatch:"Совпадение с прогнозом",pdfImprove:"Доработать",
demoGoals:[[10,"goal","Повышение до руководителя",1],[2,"goal","Финансовая подушка на 6 месяцев",1],[6,"goal","Бегать 3 раза в неделю",0],[9,"goal","Поездка в Японию",1],[3,"plan","Курс английского B2",1],[5,"dream","Выставка своих картин",0],[4,"goal","Ремонт в спальне",1],[7,"goal","Отпуск вдвоём без телефонов",1],[11,"dream","Своё сообщество единомышленников",0],[1,"goal","Новый стиль и гардероб",1],[12,"plan","Ретрит тишины",0],[8,"goal","Закрыть кредит",0]]});
Object.assign(L.en.ui,{navPlan:"Planner",plH:"Wheel of the year",plLead:"Goals, dreams and plans across the 12 houses of your chart. Once a month, mark how things are going; at the end of the year, see your review and compare it with the forecast.",
plTabs:y=>["Wheel","Year tape","Review","Plan for "+y,"Wish map"],wHint:"Spin the wheel or tap a sphere",wPlay:"Play the year month by month",wPause:"Pause",wNoCheck:"no check-in",wPrevH:"Previous sphere",wNextH:"Next sphere",pwPlan:"Wheel of the year: annual planner",plPw:"Wheel of the year: goals across 12 life areas, monthly check-ins, a year review and next year's plan",
plHN:["Self and image","Money and income","Learning and communication","Home and family","Love and creativity","Health and routine","Partnership","Change and shared finances","Travel and growth","Career and status","Friends and dreams","Inner world and rest"],
plHS:["Self","Money","Learning","Home","Love","Health","Partner","Change","Growth","Career","Friends","Soul"],
plHouse:n=>"House "+n,plCenter:"goals done",plPick:"Tap a sector of the wheel to open a life area: goals, dreams, plans and a hint from the sky.",plOverH:y=>"Your "+y,plGoalsN:(d,t)=>"Goals done: "+d+" of "+t,plChecksN:n=>"Check-ins: "+n+" of 12",plBestH:"Key windows of the year",plMonTrH:m=>"Trend of the month: "+m,plMonTrNote:"Which areas of life the planets support now, and where to take care.",plMonSup:"Support",plMonTen:"Pressure",plMonEven:"An even month: no strong accents, things run on your own rhythm.",plYearTrH:y=>"Trends of "+y,plNoWins:"No strong windows this year: an even background.",
plCheckH:"Monthly check-in",plCheckLead:"Rate each area from 1 to 10. It takes a minute, and the wheel instantly shows how your year is changing.",plNextNM:d=>"Next new Moon: "+d+" — a good day for a check-in.",plCheckBtn:m=>"Check in: "+m,plCheckEdit:m=>"Edit check-in: "+m,plMonth:"Month",plSave:"Save check-in",plCancel:"Cancel",plSaved:"Check-in saved",plDiaryN:n=>"diary: "+n,
plWin:(w,p)=>"Best windows: "+w+(p?" · "+p:""),plHard:(w,p)=>"More demanding: "+w+(p?" · "+p:""),plFlat:"This year the sky doesn't single out this area: an even background, your own steps decide.",plJupYear:"Jupiter spends most of the year in this area — one of its key years.",plSatYear:"Saturn spends most of the year in this area: time to strengthen foundations; results come through effort.",
plMonths:"Ratings by month",plKinds:{goal:"Goals",dream:"Dreams",plan:"Plans"},plKind1:{goal:"Goal",dream:"Dream",plan:"Plan"},plAdd:"Add",plAddH:"New item",
plTitlePh:{goal:"For example: reach a new income level",dream:"For example: a house by the sea",plan:"For example: take a finance course"},plDue:"Due",plStepsL:"Steps — one per line",plEmpty:"Nothing yet",plDel:"Delete",plStepsN:(d,t)=>"Steps: "+d+" of "+t,plDueL:d=>"by "+d,plNeedTitle:"Write what you want.",plClose:"All areas",
plTapeLead:"Cell colour is your rating for the month. The strip on top is the forecast: mint for a favourable period for the area, rose for a demanding one.",plLegGood:"favourable by forecast",plLegHard:"demanding by forecast",plLegScore:"your rating 1–10",plAvg:"Average",plMatch:"Match",plMatchAll:p=>"Your year matched the forecast by "+p+"%",plMatchFew:"A few more check-ins are needed to calculate the match.",
plRevH:y=>"Your "+y+" in review",plRevLead:"Animated stories about your year: strongest area and breakthrough month, the constellation of goals achieved, the match with the forecast, missed opportunities and what to work on.",plRevBtn:"Watch the review",plRevDemo:"See an example",plRevNeed:"The review needs at least 2 check-ins or 3 goals. Meanwhile, you can see an example.",plRevStats:"Your year in brief",
s1:y=>"Your "+y,s1sub:"Here's how your year went across 12 areas of life.",stChecks:"check-ins",stGoals:"goals",stEntries:"diary entries",s2:"Your strongest area",s2sc:v=>v+" of 10 on average",s2br:m=>"Breakthrough month: "+m,s2none:"Make at least one check-in to see your strongest area.",
s3:"Constellation of the year",s3t:(d,t)=>"Goals done: "+d+" of "+t,s3dr:n=>"Dreams come true: "+n,s3none:"Every goal you complete lights a star. Next year your constellation will shine brighter.",
s4:"The year and the forecast",s4t:"In favourable periods you rated areas above your average more often, and below it in demanding ones. That's how the sky and your life matched.",s4few:"Not enough check-ins yet for an accurate match — keep marking months and the picture will sharpen.",
s5:"Missed opportunities",s5none:"You used every strong window of the year. Excellent.",missLow:w=>"The \""+w+"\" window was favourable, but your ratings were below your average.",missNoGoal:w=>"The \""+w+"\" window was favourable, but you had no goals in this area.",
s6:"What to work on",s6low:v=>"Average rating "+v+" of 10.",s6shadow:"This area stayed in the shadow all year: no goals, no plans.",s6none:"All areas are well balanced.",
s7:"Wheel of the year",s7t:"Your year in one frame: the length of each sector is the area's average rating. Save the card or plan next year right away.",s7card:"Download card",s7plan:y=>"Plan for "+y,s7ai:"AI review",s7aiBusy:"AI is writing…",sDemo:"Example",sClose:"Close",sPrev:"Back",sNext:"Next",cardSaved:"Card saved",
nxLead:"Three steps: carry over unfinished goals, choose the year's focus areas by the forecast and get a ready plan.",nxSteps:["Carry over","Focus areas","Your plan"],nxCarryH:"What to carry into next year",nxCarryNone:"No unfinished goals — starting with a clean slate.",nxNext:"Next",nxBack:"Back",
nxFocusH:y=>"Focus areas for "+y,nxFocusLead:"We matched this year's review with next year's transits. Choose up to three focus areas.",nxAi:"Suggest with AI",nxAiBusy:"AI is choosing focus areas…",nxAiDone:"Wording and steps suggested by AI.",
nxWhyJup:(y,w)=>"In "+y+" Jupiter supports this area: "+w+".",nxWhyWin:w=>"Favourable windows: "+w+".",nxWhyLow:v=>"This year's average rating was "+v+" — the biggest room for growth.",nxWhyNew:"This area was hardly in focus — time to give it attention.",
nxFocusT:n=>"Focus of the year: "+n.toLowerCase(),nxDefSteps:["Define the result I want","Break it into monthly steps","Start in the first favourable window"],nxPick:n=>"Chosen: "+n+" of 3",nxSumH:"Your plan",nxCarryN:n=>"Goals carried over: "+n,nxFocN:n=>"Focus areas: "+n,
nxCreate:y=>"Create the plan for "+y,nxCreated:y=>"Your plan for "+y+" is ready",nxCreatedT:"The goals are already on next year's wheel, with steps and due dates set by favourable windows.",nxOpen:y=>"Open the "+y+" wheel",nxPdf:"Download plan (PDF)",nxPdfBusy:"Preparing PDF…",nxExists:y=>"A plan for "+y+" already exists — new goals will be added to it.",nxNeedPick:"Choose at least one focus area.",
pdfPlan:"Plan for",pdfRev:"Year in review",pdfFocus:"Focus areas",pdfGoals:"Goals by area",pdfWins:"Windows of the year by area",pdfFail:"Couldn't save the PDF.",pdfStrong:"Strongest area",pdfMatch:"Match with forecast",pdfImprove:"To work on",
demoGoals:[[10,"goal","Promotion to team lead",1],[2,"goal","Six-month savings cushion",1],[6,"goal","Run three times a week",0],[9,"goal","Trip to Japan",1],[3,"plan","English course to B2",1],[5,"dream","An exhibition of my paintings",0],[4,"goal","Bedroom renovation",1],[7,"goal","A phone-free holiday together",1],[11,"dream","My own community of like-minded people",0],[1,"goal","A new style and wardrobe",1],[12,"plan","A silent retreat",0],[8,"goal","Pay off the loan",0]]});
L.ru.pwItems.push(L.ru.ui.plPw);L.en.pwItems.push(L.en.ui.plPw);
VIEWS.splice(VIEWS.indexOf("profile"),0,"planner");

const EL4=["#d9849f","#3fa68a","#8f76cf","#6f8fd0"],hCol=h=>EL4[(h-1)%4],hName=h=>U("plHN")[h-1],hShort=h=>U("plHS")[h-1];
const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`};
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const SPD="M0 -10C.9 -2.3 2.3 -.9 10 0C2.3 .9 .9 2.3 0 10C-.9 2.3 -2.3 .9 -10 0C-2.3 -.9 -.9 -2.3 0 -10Z";
const mk=(y,m)=>y+"-"+String(m+1).padStart(2,"0");
const mName=(m,short)=>{const t=new Date(2026,m,1).toLocaleDateString(T.loc,{month:short?"short":"long"}).replace(".","");return t};
const winTxt=([a,b])=>a===b?mName(a):mName(a)+"–"+mName(b);
const nid=()=>"g"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fmtD=s=>parseYmd(s).toLocaleDateString(T.loc,{day:"numeric",month:"long",year:"numeric"});
const fmt1=v=>v==null?"—":(Math.round(v*10)/10).toLocaleString(T.loc);
let PL=LS.get("sd.plan")||{years:{}},plYear=new Date().getFullYear()+(new Date().getMonth()===11?1:0),plTab="wheel",plSel=0,plKind="goal",plCheck=null,plGrow=true,plPop="",plSynced=false,plSaveT=null,plWiz=null,plMsg="";
const yd=y=>PL.years[y]||(PL.years[y]={goals:[],checks:{}});
const curM=y=>{const n=new Date();return y===n.getFullYear()?n.getMonth():y<n.getFullYear()?11:0};
function savePlan(){LS.set("sd.plan",PL);clearTimeout(plSaveT);plSaveT=setTimeout(async()=>{if(db&&uid)try{await db.doc("data/users/"+uid+"/planner/main").set(JSON.parse(JSON.stringify(PL)))}catch(e){}},500)}
async function planSync(){if(plSynced||!db||!uid)return;plSynced=true;try{const s=await db.doc("data/users/"+uid+"/planner/main").get();if(s.exists){const r=s.data();if(r&&r.years){PL=r;LS.set("sd.plan",PL)}}else if(Object.keys(PL.years).length&&!(s.metadata&&s.metadata.fromCache))savePlan()}catch(e){plSynced=false;return}if(cur==="planner")renderPlanner()}
setInterval(()=>{if(!plSynced&&db&&uid)planSync()},1500);

/* sky per house and month: real transits of Jupiter, Saturn, Venus, Sun and Mars through natal houses */
const toneCache={};
function houseTones(y){const key=natKey(profile)+"|"+y;if(toneCache[key])return toneCache[key];const N=natal(profile),asc=N.asc!=null?N.asc:Math.floor(N.sun/30)*30;
 const W={jupiter:3,venus:1,sun:.7,saturn:-1.5,mars:-.5},out=[];for(let h=0;h<12;h++)out.push(Array.from({length:12},()=>({v:0,pl:{}})));
 for(let m=0;m<12;m++)for(const d of [5,15,25]){const p=positions(new Date(y,m,d,12).getTime());for(const k in W){const h=houseIdx(p[k],N,asc),c=out[h][m];c.v+=W[k]/3;c.pl[k]=(c.pl[k]||0)+1}}
 for(const row of out)for(const c of row)c.t=c.v>=1.5?1:c.v<=-1?-1:0;
 return toneCache[key]=out}
function runs(y,h,t){const row=houseTones(y)[h-1],res=[];let s=-1;for(let m=0;m<=12;m++){const g=m<12&&row[m].t===t;if(g&&s<0)s=m;if(!g&&s>=0){res.push([s,m-1]);s=-1}}return res}
const windows=(y,h)=>runs(y,h,1);
function planetsIn(y,h,a,b,neg){const row=houseTones(y)[h-1],c={};for(let m=a;m<=b;m++)for(const k in row[m].pl)c[k]=(c[k]||0)+row[m].pl[k];return Object.keys(c).filter(k=>neg?(k==="saturn"||k==="mars"):(k!=="saturn"&&k!=="mars")).sort((p,q)=>c[q]-c[p]).slice(0,2)}
function skyHint(y,h){const row=houseTones(y)[h-1],out=[],jm=row.filter(c=>c.pl.jupiter).length,sm=row.filter(c=>c.pl.saturn).length;
 if(jm>=27)out.push(U("plJupYear"));if(sm>=27)out.push(U("plSatYear"));
 const w=windows(y,h);if(w.length)out.push(U("plWin")(w.map(winTxt).join(", "),[...new Set(w.flatMap(r=>planetsIn(y,h,r[0],r[1])))].slice(0,2).map(k=>T.pl[k]).join(", ")));
 const hd=runs(y,h,-1);if(hd.length)out.push(U("plHard")(hd.map(winTxt).join(", "),[...new Set(hd.flatMap(r=>planetsIn(y,h,r[0],r[1],1)))].slice(0,2).map(k=>T.pl[k]).join(", ")));
 if(!out.length)out.push(U("plFlat"));return out}
function nextNewMoon(){const n=newMoonsIn(Date.now(),Date.now()+32*864e5)[0];return n?new Date(n.t):null}
const TAGH=[10,7,2,6,3,4,9,3];
function diaryByHouse(y,m){const k=mk(y,m),c=Array(12).fill(0);for(const e of entries)if(e.date.startsWith(k))for(const t of e.tags||[])if(TAGH[t])c[TAGH[t]-1]++;return c}
function latestScores(Y,y){const ks=Object.keys(Y.checks).filter(k=>k.startsWith(y+"-")).sort();return ks.length?Y.checks[ks[ks.length-1]]:null}

/* wheel svg */
const f1=n=>n.toFixed(1);
function ptW(a,r){const t=a*Math.PI/180;return [200+r*Math.cos(t),200-r*Math.sin(t)]}
function wedgeP(a1,a2,r0,r1){const A=ptW(a1,r1),B=ptW(a2,r1),C=ptW(a2,r0),D=ptW(a1,r0);return `M${f1(A[0])} ${f1(A[1])}A${r1} ${r1} 0 0 0 ${f1(B[0])} ${f1(B[1])}L${f1(C[0])} ${f1(C[1])}A${r0} ${r0} 0 0 1 ${f1(D[0])} ${f1(D[1])}Z`}
function arcP(a1,a2,r){const A=ptW(a1,r),B=ptW(a2,r);return `M${f1(A[0])} ${f1(A[1])}A${r} ${r} 0 0 0 ${f1(B[0])} ${f1(B[1])}`}
function wheelSVG(y,Y,o={}){const sc=o.scores||latestScores(Y,y),tm=o.month===undefined?curM(y):o.month,tones=houseTones(y),R0=54,R1=166,FF='font-family="Manrope, Arial, sans-serif"';
 let s=`<svg ${o.static?'xmlns="http://www.w3.org/2000/svg" width="900" height="900" ':""}viewBox="-30 -30 460 460" class="pwheel${o.grow&&!RM?" grow":""}"${o.static?"":` role="group" aria-label="${esc(U("plH"))}"`}>`;
 for(let h=1;h<=12;h++){const a1=180+(h-1)*30,a2=a1+30,c=hCol(h),v=sc?sc[h-1]||0:0,on=!o.sel||o.sel===h;
  s+=`<path d="${wedgeP(a1+.7,a2-.7,R0,R1)}" fill="${c}" opacity="${on?.13:.06}"/>`;
  if(v)s+=`<path class="wd" style="--i:${h}" d="${wedgeP(a1+.7,a2-.7,R0,R0+(R1-R0)*Math.min(10,v)/10)}" fill="${c}" opacity="${on?.85:.28}"/>`;
  const t=tm!=null?tones[h-1][tm].t:0;if(t&&!o.noTone)s+=`<path d="${arcP(a1+3,a2-3,R1+8)}" stroke="${t>0?"#4fb89c":"#e08aa6"}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
  const L2=ptW(a1+15,R1+31);s+=`<text x="${f1(L2[0])}" y="${f1(L2[1]-4)}" text-anchor="middle" ${FF} font-size="10" font-weight="600" fill="#6c5d80">${h}</text><text x="${f1(L2[0])}" y="${f1(L2[1]+10)}" text-anchor="middle" ${FF} font-size="12" font-weight="500" fill="#2d1f3f" opacity="${on?1:.45}">${esc(hShort(h))}</text>`}
 const done=Y.goals.filter(g=>g.done).sort((a,b)=>(a.doneAt||0)-(b.doneAt||0)),cnt={},P=[];
 for(const g of done){const k=cnt[g.h]||0;cnt[g.h]=k+1;if(k>8)continue;const a=180+(g.h-1)*30+15+((k%3)-1)*8,r=R1-16-Math.floor(k/3)*20;P.push([...ptW(a,r),g.id])}
 if(P.length>1)s+=`<polyline points="${P.map(p=>f1(p[0])+","+f1(p[1])).join(" ")}" fill="none" stroke="#2d1f3f" stroke-opacity=".3" stroke-width="1" stroke-dasharray="3 3"/>`;
 for(const [x,y2,id] of P)s+=`<g transform="translate(${f1(x)} ${f1(y2)})"><g class="pst${id===o.pop&&!RM?" pop":""}"><path transform="scale(.62)" d="${SPD}" fill="#f4f5f8" stroke="#2d1f3f" stroke-width="1.4"/></g></g>`;
 const goals=Y.goals.filter(g=>g.kind!=="dream"),gd=goals.filter(g=>g.done).length,pct=goals.length?Math.round(gd/goals.length*100):0;
 s+=`<circle cx="200" cy="200" r="${R0-5}" fill="#fff" stroke="rgba(58,36,82,.12)"/><text x="200" y="${o.center?"204":"203"}" text-anchor="middle" font-family="Marcellus, Georgia, serif" font-size="${o.center?22:30}" fill="#2d1f3f">${o.center||(goals.length?pct+"%":"—")}</text><text x="200" y="222" text-anchor="middle" ${FF} font-size="9.5" font-weight="600" fill="#6c5d80">${esc(o.centerSub||U("plCenter"))}</text>`;
 if(o.sel){const a1=180+(o.sel-1)*30;s+=`<path d="${wedgeP(a1+.7,a1+29.3,R0,R1)}" fill="none" stroke="${hCol(o.sel)}" stroke-width="2.2"/>`}
 if(!o.static)for(let h=1;h<=12;h++){const a1=180+(h-1)*30;s+=`<path class="phit" data-h="${h}" tabindex="0" role="button" aria-pressed="${o.sel===h}" aria-label="${h} · ${esc(hName(h))}" d="${wedgeP(a1,a1+30,R0,R1+46)}" fill="transparent"/>`}
 return s+"</svg>"}

/* render */
function renderPlanner(){if(!profile)return;gate("plBox",U("pwPlan"));planSync();
 $("plYear").textContent=plYear;
 $("plTabs").innerHTML=U("plTabs")(plYear+1).map((t,i)=>{const k=["wheel","tape","review","next","wish"][i];return `<button type="button" data-ptab="${k}" aria-pressed="${plTab===k}">${t}</button>`}).join("");
 const B=$("plBody");if(plTab==="wheel")B.innerHTML=wheelTab();else if(plTab==="tape")B.innerHTML=tapeTab();else if(plTab==="review")B.innerHTML=reviewTab();else if(plTab==="wish")B.innerHTML=wishTab();else B.innerHTML=nextTab();
 if(plTab==="wheel")bindDyn();else stopPlay();if(plTab!=="wish")wmPick=null;wishBind();
 plGrow=false;plPop=""}
function wheelTab(){const Y=yd(plYear),ks=Object.keys(Y.checks).filter(k=>k.startsWith(plYear+"-"));
 const goals=Y.goals.filter(g=>g.kind!=="dream"),gd=goals.filter(g=>g.done).length;
 let side;
 if(plSel)side=houseCard(plSel);
 else{const best=[];for(let h=1;h<=12;h++)for(const w of windows(plYear,h)){const j=planetsIn(plYear,h,w[0],w[1]).includes("jupiter");best.push({h,w,j,len:w[1]-w[0]})}
  best.sort((a,b)=>b.j-a.j||b.len-a.len);
  side=`<div class="card pside"><h2>${U("plOverH")(plYear)}</h2><p class="mute" style="margin-top:6px">${U("plPick")}</p>${chinaMini(plYear)}
   <div class="pstat"><div><b>${gd}/${goals.length}</b><span class="small mute">${U("stGoals")}</span></div><div><b>${ks.length}/12</b><span class="small mute">${U("stChecks")}</span></div><div><b>${Y.goals.filter(g=>g.kind==="dream").length}</b><span class="small mute">${U("plKinds").dream.toLowerCase()}</span></div></div>
   ${Y.focus&&Y.focus.length?`<div class="chips" style="margin-top:4px">${Y.focus.map(h=>`<button type="button" class="pill" data-hsel="${h}"><span class="pdot" style="background:${hCol(h)}"></span>${esc(hName(h))}</button>`).join("")}</div>`:""}
   ${monthTrend()}
   <div class="pytr"><h4>${U("plYearTrH")(plYear)}</h4>${best.length?best.slice(0,4).map(b=>`<button type="button" class="pytl" data-hsel="${b.h}"><span class="pdot" style="background:${hCol(b.h)}"></span><span><b>${esc(hName(b.h))}</b> · ${winTxt(b.w)} · ${planetsIn(plYear,b.h,b.w[0],b.w[1]).map(k=>T.pl[k]).join(", ")}</span></button>`).join(""):`<p class="small mute">${U("plNoWins")}</p>`}</div></div>`}
 return `<div class="plgrid"><div><div class="pwrap">${dynWheel(plYear,Y)}</div>${wheelCtl(plYear)}<div class="plegend small mute"><span><i style="background:#4fb89c"></i>${U("plLegGood")}</span><span><i style="background:#e08aa6"></i>${U("plLegHard")}</span><span class="whint">${U("wHint")}</span></div>${checkCard()}</div>${side}</div>`}
function checkCard(){const y=plYear,lastM=curM(y),nm=y===new Date().getFullYear()?nextNewMoon():null;
 if(!plCheck){const m=lastM,has=yd(y).checks[mk(y,m)];
  return `<div class="card pcheck"><h3>${U("plCheckH")}</h3><p class="small mute">${U("plCheckLead")}</p>${nm?`<p class="small">${U("plNextNM")(nm.toLocaleDateString(T.loc,{day:"numeric",month:"long"}))}</p>`:""}<button class="btn-p" type="button" data-act="chk-open">${(has?U("plCheckEdit"):U("plCheckBtn"))(mName(m))}</button></div>`}
 const Y=yd(y),prevK=Object.keys(Y.checks).filter(k=>k.startsWith(y+"-")&&k<=mk(y,plCheck.m)).sort(),cur0=Y.checks[mk(y,plCheck.m)]||(prevK.length?Y.checks[prevK[prevK.length-1]]:null),dn=diaryByHouse(y,plCheck.m);
 if(!plCheck.v)plCheck.v=(cur0||Array(12).fill(5)).slice();
 return `<form class="card pcheck" id="pCheckForm"><h3>${U("plCheckH")}</h3><label style="max-width:240px"><span>${U("plMonth")}</span><select id="pcMonth" style="width:100%;border-radius:12px">${Array.from({length:lastM+1},(_,m)=>`<option value="${m}"${m===plCheck.m?" selected":""}>${mName(m)[0].toUpperCase()+mName(m).slice(1)}</option>`).join("")}</select></label>
  <div class="pcrows">${plCheck.v.map((v,i)=>`<div class="pcrow"><span class="pdot" style="background:${hCol(i+1)}"></span><span class="pcn">${i+1}. ${esc(hName(i+1))}${dn[i]?`<small class="mute"> · ${U("plDiaryN")(dn[i])}</small>`:""}</span><input type="range" min="1" max="10" step="1" value="${v}" data-ch="${i}" aria-label="${esc(hName(i+1))}" style="--c:${hCol(i+1)}"><b class="pcv" id="pcv${i}">${v}</b></div>`).join("")}</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn-p" type="submit">${U("plSave")}</button><button class="btn-g" type="button" data-act="chk-cancel">${U("plCancel")}</button></div></form>`}
function houseCard(h){const y=plYear,Y=yd(y),ks=Array.from({length:12},(_,m)=>Y.checks[mk(y,m)]?Y.checks[mk(y,m)][h-1]:null),tn=houseTones(y)[h-1],items=Y.goals.filter(g=>g.h===h);
 const grp=k=>{const it=items.filter(g=>g.kind===k);return `<div class="pgrp"><h4>${U("plKinds")[k]} <span class="mute">${it.length||""}</span></h4>${it.length?it.map(itemH).join(""):`<p class="small mute">${U("plEmpty")}</p>`}</div>`};
 return `<div class="card pside" style="--hc:${hCol(h)}"><div class="phd"><div><span class="small mute">${U("plHouse")(h)}</span><h2><span class="pdot big" style="background:${hCol(h)}"></span>${esc(hName(h))}</h2></div><button type="button" class="btn-g sm" data-act="close">${U("plClose")}</button></div>
  ${skyGuide(y,h)}
  <div><span class="small mute">${U("plMonths")}</span><div class="pmbars">${ks.map((v,m)=>`<div class="pmb" title="${mName(m)}: ${v||"—"}"><i style="height:${v?v*10:4}%;background:${v?hCol(h):"var(--line)"}"></i><span class="pmt ${tn[m].t>0?"g":tn[m].t<0?"h":""}"></span><small>${mName(m,1).slice(0,3)}</small></div>`).join("")}</div></div>
  ${grp("goal")}${grp("plan")}${grp("dream")}
  <form class="padd" id="pAddForm"><h4>${U("plAddH")}</h4><div class="seg" role="group">${["goal","plan","dream"].map(k=>`<button type="button" data-kind="${k}" aria-pressed="${plKind===k}">${U("plKind1")[k]}</button>`).join("")}</div>
   <input id="paTitle" placeholder="${esc(U("plTitlePh")[plKind])}" maxlength="140">
   ${plKind!=="dream"?`<div class="row2"><label><span>${U("plDue")}</span><input type="date" id="paDue"></label></div><label><span>${U("plStepsL")}</span><textarea id="paSteps" style="min-height:70px"></textarea></label>`:""}
   <p class="err" id="paErr">${plMsg}</p><button class="btn-p" type="submit">${U("plAdd")}</button></form></div>`}
function itemH(g){const st=g.steps||[],sd=st.filter(x=>x.d).length;
 return `<div class="pgi${g.done?" done":""}" data-id="${g.id}"><div class="pgh"><label class="chk"><input type="checkbox" data-act="done" ${g.done?"checked":""}><span class="pgt">${esc(g.title)}</span></label><button type="button" class="lnkb" data-act="del">${U("plDel")}</button></div>
  ${g.due?`<span class="small mute">${U("plDueL")(fmtD(g.due))}</span>`:""}${g.note?`<span class="small mute">${esc(g.note)}</span>`:""}
  ${st.length?`<div class="pgbar"><i style="width:${Math.round(sd/st.length*100)}%"></i></div><span class="small mute">${U("plStepsN")(sd,st.length)}</span><ul class="pgsteps">${st.map((x,i)=>`<li><label class="chk"><input type="checkbox" data-act="step" data-i="${i}" ${x.d?"checked":""}><span>${esc(x.t)}</span></label></li>`).join("")}</ul>`:""}</div>`}
function matchStats(y,Y){const ks=Object.keys(Y.checks).filter(k=>k.startsWith(y+"-")),tones=houseTones(y),avg=Array.from({length:12},(_,h)=>{const v=ks.map(k=>Y.checks[k][h]).filter(Boolean);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null}),per=Array.from({length:12},()=>[0,0]);
 for(const k of ks){const m=+k.slice(5)-1;for(let h=0;h<12;h++){const t=tones[h][m].t,v=Y.checks[k][h];if(!t||!v||avg[h]==null)continue;per[h][1]++;if((t>0&&v>=avg[h])||(t<0&&v<=avg[h]))per[h][0]++}}
 const a=per.reduce((s,p)=>s+p[0],0),t=per.reduce((s,p)=>s+p[1],0);return{avg,per,all:t>=4?Math.round(a/t*100):null}}
function tapeTab(){const y=plYear,Y=yd(y),tn=houseTones(y),MS=matchStats(y,Y),cm=y===new Date().getFullYear()?new Date().getMonth():-1;
 let h=`<p class="mute" style="max-width:760px;margin:0 0 14px">${U("plTapeLead")}</p><p class="ptotal">${MS.all!=null?U("plMatchAll")(MS.all):`<span class="mute small">${U("plMatchFew")}</span>`}</p><div class="ptw"><div class="ptape"><span></span>${Array.from({length:12},(_,m)=>`<span class="pth${m===cm?" now":""}">${mName(m,1).slice(0,3)}</span>`).join("")}<span class="pth">${U("plAvg")}</span><span class="pth">${U("plMatch")}</span>`;
 for(let i=1;i<=12;i++){h+=`<button type="button" class="ptl" data-hsel="${i}"><span class="pdot" style="background:${hCol(i)}"></span>${i}. ${esc(hName(i))}</button>`;
  for(let m=0;m<12;m++){const v=Y.checks[mk(y,m)]?Y.checks[mk(y,m)][i-1]:null,t=tn[i-1][m].t;h+=`<span class="ptc${m===cm?" now":""}" style="background:${v?rgba(hCol(i),.1+v*.075):"rgba(58,36,82,.035)"};${t?`box-shadow:inset 0 3px 0 ${t>0?"#4fb89c":"#e08aa6"}`:""}" title="${esc(hName(i))} · ${mName(m)}${v?": "+v:""}"><b style="color:${v>=6?"#fff":"var(--ink)"}">${v||""}</b></span>`}
  const p=MS.per[i-1];h+=`<span class="ptv">${fmt1(MS.avg[i-1])}</span><span class="ptv">${p[1]>=2?Math.round(p[0]/p[1]*100)+"%":"—"}</span>`}
 return h+`</div></div><div class="plegend small mute" style="margin-top:12px"><span><i style="background:#4fb89c"></i>${U("plLegGood")}</span><span><i style="background:#e08aa6"></i>${U("plLegHard")}</span><span><i style="background:linear-gradient(90deg,${rgba("#8f76cf",.2)},#8f76cf)"></i>${U("plLegScore")}</span></div>`}

/* review */
function reviewData(y,Y,demo){const ks=Object.keys(Y.checks).filter(k=>k.startsWith(y+"-")).sort(),MS=matchStats(y,Y),avg=MS.avg;
 const monthAvg=ks.map(k=>({m:+k.slice(5)-1,v:Y.checks[k].reduce((a,b)=>a+b,0)/12}));let br=null;
 for(let i=1;i<monthAvg.length;i++){const d=monthAvg[i].v-monthAvg[i-1].v;if(!br||d>br.d)br={m:monthAvg[i].m,d}}if(!br&&monthAvg.length)br={m:monthAvg.reduce((a,b)=>b.v>a.v?b:a).m};
 const hs=[...Array(12).keys()].filter(h=>avg[h]!=null),strong=hs.length?hs.reduce((a,b)=>avg[b]>avg[a]?b:a)+1:null,lastM=ks.length?+ks[ks.length-1].slice(5)-1:curM(y);
 const missed=[];for(let h=1;h<=12;h++)for(const [a,b] of windows(y,h)){if(a>lastM)continue;const vs=ks.filter(k=>{const m=+k.slice(5)-1;return m>=a&&m<=b}).map(k=>Y.checks[k][h-1]);
  const low=avg[h-1]!=null&&vs.length&&vs.reduce((x,z)=>x+z,0)/vs.length<avg[h-1]-.3,noGoal=!Y.goals.some(g=>g.h===h&&g.kind!=="dream");if(low||noGoal)missed.push({h,w:[a,b],why:low?"low":"nogoal",j:planetsIn(y,h,a,b).includes("jupiter")?1:0})}
 missed.sort((p,q)=>q.j-p.j||(q.w[1]-q.w[0])-(p.w[1]-p.w[0]));const seen=new Set(),miss=missed.filter(x=>!seen.has(x.h)&&seen.add(x.h));
 const improve=[];for(let h=1;h<=12;h++){const g=Y.goals.filter(x=>x.h===h).length;if(avg[h-1]!=null&&avg[h-1]<5.5)improve.push({h,v:avg[h-1],why:"low"});else if(!g&&(avg[h-1]==null||avg[h-1]<6.5))improve.push({h,v:avg[h-1],why:"shadow"})}
 improve.sort((p,q)=>(p.v==null?5:p.v)-(q.v==null?5:q.v));const goals=Y.goals.filter(g=>g.kind!=="dream");
 return{y,ks,avg,br,strong,match:MS.all,missed:miss.slice(0,3),improve:improve.slice(0,3),gT:goals.length,gD:goals.filter(g=>g.done).length,dreams:Y.goals.filter(g=>g.kind==="dream"&&g.done).length,entries:demo?146:entries.filter(e=>e.date.startsWith(y+"-")).length,Y,demo}}
function demoYear(y){const tones=houseTones(y);let seed=11;const r=()=>(seed=seed*16807%2147483647)/2147483647,Y={goals:[],checks:{}},lastM=curM(y),base=Array.from({length:12},()=>4+r()*3);
 for(let m=0;m<=lastM;m++)Y.checks[mk(y,m)]=base.map((b,h)=>Math.max(1,Math.min(10,Math.round(b+tones[h][m].t*1.8+(r()-.5)*1.6+m*.1))));
 U("demoGoals").forEach(([h,kind,t,dn],i)=>Y.goals.push({id:"d"+i,h,kind,title:t,steps:[],done:!!dn,doneAt:dn?new Date(y,(i*5)%11,8).getTime():0}));return Y}
function reviewTab(){const y=plYear,Y=yd(y),ok=Object.keys(Y.checks).filter(k=>k.startsWith(y+"-")).length>=2||Y.goals.length>=3,R=reviewData(y,Y);
 return `<div class="prev"><div class="prev-hero"><div class="prev-txt"><span class="small mute" style="letter-spacing:.14em;text-transform:uppercase">Skyline Diary</span><h2>${U("plRevH")(y)}</h2><p class="mute">${U("plRevLead")}</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"><button class="btn-p" type="button" data-act="rev"${ok?"":" disabled"}>${U("plRevBtn")}</button><button class="btn-g" type="button" data-act="rev-demo">${U("plRevDemo")}</button></div>${ok?"":`<p class="small mute">${U("plRevNeed")}</p>`}</div>
  <div class="prev-w">${wheelSVG(y,Y,{static:1,scores:R.avg.map(v=>v||0),noTone:1}).replace(' width="900" height="900"','')}</div></div>
  ${ok?`<h3 style="margin-top:26px">${U("plRevStats")}</h3><div class="pstat wide"><div><b>${R.strong?esc(hName(R.strong)):"—"}</b><span class="small mute">${U("pdfStrong")}</span></div><div><b>${R.gD}/${R.gT}</b><span class="small mute">${U("stGoals")}</span></div><div><b>${R.match!=null?R.match+"%":"—"}</b><span class="small mute">${U("pdfMatch")}</span></div><div><b>${R.br?mName(R.br.m):"—"}</b><span class="small mute">${U("s2br")("").replace(/[—:]\s*$/,"").trim()}</span></div></div>`:""}</div>`}

/* stories */
let SS=null;
function constellation(Y,anim){const done=Y.goals.filter(g=>g.done).sort((a,b)=>(a.doneAt||0)-(b.doneAt||0)),cnt={},P=[];
 for(const g of done){const k=cnt[g.h]||0;cnt[g.h]=k+1;const a=180+(g.h-1)*30+15+((k%3)-1)*9,r=118-k*16;const p=ptW(a,r);P.push(p)}
 let s=`<svg viewBox="40 40 320 320" class="scon${anim&&!RM?" an":""}"><circle cx="200" cy="200" r="150" fill="none" stroke="rgba(58,36,82,.12)" stroke-dasharray="2 5"/>`;
 if(P.length>1)s+=`<polyline points="${P.map(p=>f1(p[0])+","+f1(p[1])).join(" ")}" fill="none" stroke="#8f76cf" stroke-width="1.4" pathLength="1" class="scl"/>`;
 P.forEach((p,i)=>{s+=`<g transform="translate(${f1(p[0])} ${f1(p[1])})"><g class="ssp" style="--i:${i}"><circle r="9" fill="#fff" opacity=".7"/><path transform="scale(.8)" d="${SPD}" fill="#2d1f3f"/></g></g>`});
 return s+"</svg>"}
function buildSlides(R){const y=R.y,Y=R.Y,bg=c=>`radial-gradient(circle at 75% 18%,${rgba(c,.38)},transparent 58%),radial-gradient(circle at 10% 90%,rgba(198,238,223,.7),transparent 55%),linear-gradient(165deg,#fdfcff,#efe8f9)`,sl=[],a=(d,h)=>`<div class="sa" style="--d:${d}">${h}</div>`;
 sl.push({bg:bg("#8f76cf"),html:a(0,`<span class="skick">Skyline Diary${R.demo?" · "+U("sDemo"):""}</span>`)+a(.15,`<h2 class="sbig">${U("s1")(y)}</h2>`)+a(.35,`<p class="slead">${U("s1sub")}</p>`)+a(.6,`<div class="snums"><div><b>${R.ks.length}</b><span>${U("stChecks")}</span></div><div><b>${R.gT+Y.goals.filter(g=>g.kind==="dream").length}</b><span>${U("stGoals")}</span></div><div><b>${R.entries}</b><span>${U("stEntries")}</span></div></div>`)});
 if(R.strong){const h=R.strong,vs=Array.from({length:12},(_,m)=>Y.checks[mk(y,m)]?Y.checks[mk(y,m)][h-1]:0);
  sl.push({bg:bg(hCol(h)),html:a(0,`<span class="skick">${U("s2")}</span>`)+a(.15,`<h2 class="sbig" style="color:${hCol(h)}">${esc(hName(h))}</h2>`)+a(.3,`<p class="slead">${U("plHouse")(h)} · ${U("s2sc")(fmt1(R.avg[h-1]))}</p>`)+a(.45,`<div class="sbars2">${vs.map((v,m)=>`<div><i style="height:${v*10}%;background:${hCol(h)};--i:${m}"></i><small>${mName(m,1).slice(0,1).toUpperCase()}</small></div>`).join("")}</div>`)+(R.br?a(.8,`<p class="snote">${U("s2br")(mName(R.br.m))}</p>`):"")})}
 else sl.push({bg:bg("#8f76cf"),html:a(0,`<span class="skick">${U("s2")}</span>`)+a(.2,`<p class="slead">${U("s2none")}</p>`)});
 sl.push({bg:bg("#6f8fd0"),html:a(0,`<span class="skick">${U("s3")}</span>`)+a(.1,`<div class="sconw">${constellation(Y,1)}</div>`)+a(.5,`<h2 class="smid">${R.gD?U("s3t")(R.gD,R.gT):U("s3none")}</h2>`)+(R.dreams?a(.7,`<p class="slead">${U("s3dr")(R.dreams)}</p>`):"")});
 const C=2*Math.PI*70,mp=R.match||0;sl.push({bg:bg("#4fb89c"),html:a(0,`<span class="skick">${U("s4")}</span>`)+a(.15,`<div class="sgauge"><svg viewBox="0 0 180 180"><circle cx="90" cy="90" r="70" fill="none" stroke="rgba(58,36,82,.1)" stroke-width="14"/><circle class="sga" cx="90" cy="90" r="70" fill="none" stroke="#3fa68a" stroke-width="14" stroke-linecap="round" transform="rotate(-90 90 90)" stroke-dasharray="${f1(C)}" style="--o:${f1(C*(1-mp/100))};--c:${f1(C)}"/></svg><b>${R.match!=null?R.match+"%":"—"}</b></div>`)+a(.45,`<p class="slead">${R.match!=null?U("s4t"):U("s4few")}</p>`)});
 sl.push({bg:bg("#e0a96d"),html:a(0,`<span class="skick">${U("s5")}</span>`)+(R.missed.length?R.missed.map((x,i)=>a(.15+i*.18,`<div class="scard"><span class="pdot" style="background:${hCol(x.h)}"></span><div><b>${esc(hName(x.h))}</b><p>${(x.why==="low"?U("missLow"):U("missNoGoal"))(winTxt(x.w))}</p></div></div>`)).join(""):a(.2,`<p class="slead">${U("s5none")}</p>`))});
 sl.push({bg:bg("#d9849f"),html:a(0,`<span class="skick">${U("s6")}</span>`)+(R.improve.length?R.improve.map((x,i)=>a(.15+i*.18,`<div class="scard"><span class="pdot" style="background:${hCol(x.h)}"></span><div><b>${esc(hName(x.h))}</b><p>${x.why==="low"?U("s6low")(fmt1(x.v)):U("s6shadow")}</p></div></div>`)).join(""):a(.2,`<p class="slead">${U("s6none")}</p>`))});
 sl.push({bg:bg("#8f76cf"),last:1,html:a(0,`<span class="skick">${U("s7")} ${y}</span>`)+a(.1,`<div class="swh">${wheelSVG(y,Y,{static:1,scores:R.avg.map(v=>v||0),noTone:1}).replace(' width="900" height="900"','')}</div>`)+a(.35,`<p class="slead small2">${U("s7t")}</p>`)+a(.5,`<div class="sbtns"><button class="btn-p" type="button" data-sact="plan">${U("s7plan")(y+1)}</button><button class="btn-g" type="button" data-sact="card">${U("s7card")}</button>${getSampleSync()?`<button class="btn-g" type="button" data-sact="ai">${U("s7ai")}</button>`:""}</div><p class="small" id="sAi" style="white-space:pre-wrap">${!R.demo&&Y.reviewAi&&Y.reviewAi.y===y?esc(Y.reviewAi.text):""}</p>`)});
 return sl}
let sampleReady=null;getSample().then(s=>{sampleReady=s||null});const getSampleSync=()=>sampleReady;
function openStory(R){SS={R,i:0,slides:buildSlides(R)};$("story").hidden=false;document.body.style.overflow="hidden";drawStory();$("sClose").focus()}
function drawStory(){if(!SS)return;const {i,slides}=SS,sl=slides[i];$("sBars").innerHTML=slides.map((_,k)=>`<i class="${k<i||(k===i&&(sl.last||RM))?"done":k===i?"on":""}"><b></b></i>`).join("");
 const box=$("sSlide");box.style.background=sl.bg;box.innerHTML=sl.html;
 if(!sl.last&&!RM){const b=$("sBars").children[i].firstChild;b.addEventListener("animationend",()=>{if(SS&&SS.i===i)stStep(1)},{once:true})}}
function stStep(d){if(!SS)return;const n=SS.i+d;if(n<0||n>=SS.slides.length)return;SS.i=n;drawStory()}
function closeStory(){SS=null;$("story").hidden=true;document.body.style.overflow="";if(cur==="planner")renderPlanner()}
$("story").addEventListener("click",async e=>{const n=e.target.closest("[data-sn]");if(n){stStep(+n.dataset.sn);return}if(e.target.closest("#sClose")){closeStory();return}
 const b=e.target.closest("[data-sact]");if(!b||!SS)return;const R=SS.R;
 if(b.dataset.sact==="plan"){const y=R.y;closeStory();if(!R.demo)plYear=y;plTab="next";plWiz=null;renderPlanner();window.scrollTo(0,0)}
 if(b.dataset.sact==="card"){b.disabled=true;try{await saveYearCard(R);b.textContent=U("cardSaved")}catch(x){b.disabled=false}}
 if(b.dataset.sact==="ai"){const s0=getSampleSync();if(!s0)return;b.disabled=true;b.textContent=U("s7aiBusy");
  const prompt=`You are a warm, practical astrologer. Write a short year-in-review (90-130 words) for ${R.demo?"a user":profile.name} based on their annual planner across the 12 astrological houses. Data: strongest area: ${R.strong?hName(R.strong):"none"}; breakthrough month: ${R.br?mName(R.br.m):"none"}; goals done ${R.gD} of ${R.gT}; match between ratings and forecast: ${R.match??"unknown"}%; missed favourable windows: ${R.missed.map(x=>hName(x.h)+" ("+winTxt(x.w)+")").join("; ")||"none"}; weak areas: ${R.improve.map(x=>hName(x.h)).join(", ")||"none"}. Average ratings by house: ${R.avg.map((v,i)=>(i+1)+": "+fmt1(v)).join(", ")}. Mention one specific thing to celebrate, one lesson and one piece of advice for next year. Plain prose, no lists, no emoji. Write in ${aiLang()}, addressing the person as "${lang==="ru"?"вы":"you"}". Return JSON {"text": string}.`;
  try{const r=await s0.json(prompt,{modelTier:"default"});const t=String(r.text||"").slice(0,1500);$("sAi").textContent=t;if(!R.demo){yd(R.y).reviewAi={y:R.y,text:t};savePlan()}b.remove()}catch(x){$("sAi").textContent=aiMsg(x);b.disabled=false;b.textContent=U("s7ai")}}});
document.addEventListener("keydown",e=>{if(!SS)return;if(e.key==="Escape")closeStory();else if(e.key==="ArrowRight")stStep(1);else if(e.key==="ArrowLeft")stStep(-1)});
async function saveYearCard(R){if(!dlNS)throw 0;const c=document.createElement("canvas");c.width=1080;c.height=1350;const x=c.getContext("2d");
 const g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,"#fbf9fe");g.addColorStop(1,"#ece4f8");x.fillStyle=g;x.fillRect(0,0,1080,1350);
 x.fillStyle="#7656b0";x.font="600 30px Manrope, sans-serif";x.fillText("skyline diary",80,110);x.fillStyle="#2d1f3f";x.font="76px Marcellus, serif";x.fillText(U("s7")+" "+R.y,80,200);
 const svg=wheelSVG(R.y,R.Y,{static:1,scores:R.avg.map(v=>v||0),noTone:1}),img=new Image();img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);await img.decode();x.drawImage(img,90,230,900,900);
 x.font="34px Manrope, sans-serif";x.fillStyle="#2d1f3f";const parts=[R.strong?U("pdfStrong")+": "+hName(R.strong):"",U("plGoalsN")(R.gD,R.gT),R.match!=null?U("pdfMatch")+": "+R.match+"%":""].filter(Boolean);let yy=1190;for(const p of parts){x.fillText(p,80,yy);yy+=48}
 const blob=await new Promise(ok=>c.toBlob(ok,"image/png"));await dlNS.save({filename:"skyline-diary-"+R.y+".png",data:blob})}

/* next year wizard */
function suggestFocus(y){const ny=y+1,Y=yd(y),R=reviewData(y,Y),tn=houseTones(ny),out=[];
 for(let h=1;h<=12;h++){const row=tn[h-1],good=row.filter(c=>c.t>0).length,jup=row.filter(c=>c.pl.jupiter).length,need=R.avg[h-1]==null?5:10-R.avg[h-1],untouched=!Y.goals.some(g=>g.h===h);
  out.push({h,sc:good+jup*.15+need*1.2+(untouched?1:0),jup:jup>=9,avg:R.avg[h-1],untouched,w:windows(ny,h)})}
 return out.sort((a,b)=>b.sc-a.sc).slice(0,5)}
function whyTxt(s,ny){const p=[];if(s.jup&&s.w.length)p.push(U("nxWhyJup")(ny,s.w.map(winTxt).join(", ")));else if(s.w.length)p.push(U("nxWhyWin")(s.w.map(winTxt).join(", ")));if(s.avg!=null&&s.avg<6.5)p.push(U("nxWhyLow")(fmt1(s.avg)));else if(s.untouched)p.push(U("nxWhyNew"));return p.join(" ")}
function nextTab(){const y=plYear,ny=y+1,Y=yd(y);if(!plWiz||plWiz.y!==y){const open=Y.goals.filter(g=>!g.done&&g.kind!=="dream");plWiz={y,step:1,carry:new Set(open.map(g=>g.id)),sugg:suggestFocus(y),ai:{},pick:new Set(),busy:false,err:"",created:false,aiNote:false}}
 const W=plWiz,steps=U("nxSteps");let h=`<div class="pwiz"><p class="mute" style="max-width:720px;margin:0">${U("nxLead")}</p><ol class="pwsteps">${steps.map((s,i)=>`<li class="${W.step===i+1?"on":W.step>i+1?"ok":""}"><b>${i+1}</b>${s}</li>`).join("")}</ol>`;
 if(PL.years[ny]&&PL.years[ny].goals.length&&!W.created)h+=`<p class="small mute">${U("nxExists")(ny)}</p>`;
 if(W.created){h+=`<div class="card pdone"><h2>${U("nxCreated")(ny)}</h2><p class="mute">${U("nxCreatedT")}</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn-p" type="button" data-wz="open">${U("nxOpen")(ny)}</button>${dlNS?`<button class="btn-g" type="button" data-wz="pdf">${U("nxPdf")}</button>`:""}</div><p class="err" id="wzErr">${W.err}</p></div></div>`;return h}
 if(W.step===1){const open=Y.goals.filter(g=>!g.done&&g.kind!=="dream");h+=`<div class="card"><h3>${U("nxCarryH")}</h3>${open.length?`<div class="pcarry">${open.map(g=>`<label class="chk"><input type="checkbox" data-carry="${g.id}" ${W.carry.has(g.id)?"checked":""}><span><span class="pdot" style="background:${hCol(g.h)}"></span>${esc(g.title)} <small class="mute">· ${esc(hShort(g.h))}</small></span></label>`).join("")}</div>`:`<p class="mute">${U("nxCarryNone")}</p>`}<div class="pwnav"><button class="btn-p" type="button" data-wz="next">${U("nxNext")}</button></div></div>`}
 else if(W.step===2){h+=`<div class="card"><div class="phd"><h3>${U("nxFocusH")(ny)}</h3>${getSampleSync()?`<button class="btn-g sm" type="button" data-wz="ai"${W.busy?" disabled":""}>${W.busy?U("nxAiBusy"):U("nxAi")}</button>`:""}</div><p class="small mute">${U("nxFocusLead")}</p>${W.aiNote?`<p class="small" style="color:var(--good)">${U("nxAiDone")}</p>`:""}
  <div class="pfoc">${W.sugg.map(s=>{const a=W.ai[s.h],on=W.pick.has(s.h);return `<button type="button" class="pfc" data-fh="${s.h}" aria-pressed="${on}" style="--hc:${hCol(s.h)}"><span class="small mute">${U("plHouse")(s.h)}</span><b>${esc(a&&a.title||hName(s.h))}</b><span class="small">${esc(a&&a.why||whyTxt(s,ny))}</span>${s.w.length?`<span class="pfw">${s.w.map(winTxt).join(", ")}</span>`:""}</button>`}).join("")}</div>
  <p class="small mute">${U("nxPick")(W.pick.size)}</p><p class="err">${W.err}</p><div class="pwnav"><button class="btn-g" type="button" data-wz="back">${U("nxBack")}</button><button class="btn-p" type="button" data-wz="next">${U("nxNext")}</button></div></div>`}
 else{const fs=[...W.pick].map(hh=>({h:hh,s:W.sugg.find(x=>x.h===hh),a:W.ai[hh]}));h+=`<div class="card"><h3>${U("nxSumH")}</h3><p class="small mute">${U("nxCarryN")(W.carry.size)} · ${U("nxFocN")(fs.length)}</p>
  <div class="pfsum">${fs.map(f=>`<div class="pgi" style="border-left:4px solid ${hCol(f.h)}"><span class="small mute">${U("plHouse")(f.h)} · ${esc(hName(f.h))}</span><b>${esc(f.a&&f.a.title||U("nxFocusT")(hName(f.h)))}</b><span class="small">${esc(f.a&&f.a.why||whyTxt(f.s,ny))}</span><ul class="pgsteps dots">${(f.a&&f.a.steps||U("nxDefSteps")).map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>`).join("")}</div>
  <div class="pwnav"><button class="btn-g" type="button" data-wz="back">${U("nxBack")}</button><button class="btn-p" type="button" data-wz="create">${U("nxCreate")(ny)}</button></div></div>`}
 return h+"</div>"}
async function wizAi(){const W=plWiz,y=W.y,ny=y+1,s0=getSampleSync();if(!s0||W.busy)return;W.busy=true;W.err="";renderPlanner();const R=reviewData(y,yd(y));
 const prompt=`You are an astrologer-coach helping a person plan ${ny} with an annual planner built on the 12 astrological houses. Their ${y}: average self-ratings by house (1-10): ${R.avg.map((v,i)=>(i+1)+" "+hName(i+1)+": "+fmt1(v)).join("; ")}. Goals done ${R.gD} of ${R.gT}. Unfinished goals: ${yd(y).goals.filter(g=>!g.done&&g.kind!=="dream").map(g=>g.title).join("; ")||"none"}. Candidate focus houses for ${ny} with favourable transit windows: ${W.sugg.map(s=>s.h+" "+hName(s.h)+" — windows: "+(s.w.map(winTxt).join(", ")||"none")+(s.jup?" (Jupiter year)":"")).join("; ")}. For EACH candidate house give a concrete, inspiring focus title (max 60 chars), one sentence why (mention the window), and exactly 3 practical steps (max 70 chars each). Write in ${aiLang()}. No emoji. Return JSON {"focuses":[{"house":number,"title":string,"why":string,"steps":[string,string,string]}]}.`;
 try{const r=await s0.json(prompt,{modelTier:"default"});for(const f of r.focuses||[]){const hh=+f.house;if(W.sugg.some(s=>s.h===hh))W.ai[hh]={title:String(f.title||"").slice(0,80),why:String(f.why||"").slice(0,300),steps:(f.steps||[]).slice(0,4).map(t=>String(t).slice(0,100)).filter(Boolean)}}W.aiNote=true}catch(x){W.err=aiMsg(x)}W.busy=false;if(cur==="planner"&&plTab==="next")renderPlanner()}
function wizCreate(){const W=plWiz,y=W.y,ny=y+1,Y=yd(y),NY=yd(ny);if(!W.pick.size){W.err=U("nxNeedPick");W.step=2;renderPlanner();return}
 for(const g of Y.goals.filter(g=>W.carry.has(g.id)))if(!NY.goals.some(x=>x.from===g.id))NY.goals.push({...g,id:nid(),done:false,doneAt:0,steps:(g.steps||[]).map(s=>({t:s.t,d:false})),due:"",from:g.id,createdAt:Date.now()});
 for(const h of W.pick){const a=W.ai[h],s=W.sugg.find(x=>x.h===h),w=windows(ny,h)[0];NY.goals.push({id:nid(),h,kind:"goal",title:a&&a.title||U("nxFocusT")(hName(h)),note:a&&a.why||whyTxt(s,ny),steps:(a&&a.steps&&a.steps.length?a.steps:U("nxDefSteps")).map(t=>({t,d:false})),due:w?ymd(new Date(ny,w[1]+1,0)):ny+"-12-31",done:false,focus:true,createdAt:Date.now()})}
 NY.focus=[...new Set([...(NY.focus||[]),...W.pick])].slice(0,6);savePlan();W.created=true;W.err="";renderPlanner()}
async function planPdf(ny){if(!window.jspdf)await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");try{await document.fonts.load("40px Marcellus");await document.fonts.load("bold 24px Manrope");await document.fonts.load("24px Manrope")}catch(e){}
 const W=1240,H=1754,M=110,CW=W-2*M,pages=[];let c,x,y;const newPage=()=>{c=document.createElement("canvas");c.width=W;c.height=H;x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,W,H);pages.push(c);y=M};newPage();
 const block=(hgt)=>{if(y+hgt>H-M&&y>M+10)newPage()};
 const wrapH=(t,font,w)=>{x.font=font;return wrapText(x,t,w)};
 x.fillStyle="#7656b0";x.font="600 26px Manrope, sans-serif";x.fillText("skyline diary",M,y+10);y+=70;x.fillStyle="#1a1726";x.font="60px Marcellus, serif";x.fillText(U("pdfPlan")+" "+ny+" · "+profile.name,M,y);y+=46;
 x.font="24px Manrope, sans-serif";x.fillStyle="#6b6280";x.fillText(new Date().toLocaleDateString(T.loc,{day:"numeric",month:"long",year:"numeric"}),M,y);y+=60;
 const head=t=>{block(90);x.fillStyle="#1a1726";x.font="40px Marcellus, serif";x.fillText(t,M,y+30);y+=50;x.strokeStyle="#ddd6e8";x.lineWidth=2;x.beginPath();x.moveTo(M,y);x.lineTo(W-M,y);x.stroke();y+=30};
 const py=ny-1,PY=PL.years[py];if(PY&&(Object.keys(PY.checks).length||PY.goals.length)){const R=reviewData(py,PY);head(U("pdfRev")+" "+py);
  const rows=[[U("pdfStrong"),R.strong?hName(R.strong)+" · "+fmt1(R.avg[R.strong-1]):"—"],[U("stGoals").replace(/^./,s=>s.toUpperCase()),R.gD+" / "+R.gT],[U("pdfMatch"),R.match!=null?R.match+"%":"—"],[U("pdfImprove"),R.improve.map(i=>hName(i.h)).join(", ")||"—"]];
  for(const [k,v] of rows){const ls=wrapH(v,"26px Manrope, sans-serif",CW-330);block(ls.length*36+8);x.fillStyle="#6b6280";x.font="24px Manrope, sans-serif";x.fillText(k,M,y+26);x.fillStyle="#1a1726";x.font="26px Manrope, sans-serif";ls.forEach((l,i)=>x.fillText(l,M+330,y+26+i*36));y+=ls.length*36+10}y+=30}
 const NY=yd(ny),foc=NY.goals.filter(g=>g.focus);if(foc.length){head(U("pdfFocus"));
  for(const g of foc){const tl=wrapH(g.title,"bold 30px Manrope, sans-serif",CW-30),nl=g.note?wrapH(g.note,"24px Manrope, sans-serif",CW-30):[],sl=(g.steps||[]).flatMap(s=>wrapH("—  "+s.t,"24px Manrope, sans-serif",CW-60));const bh=40+tl.length*40+nl.length*34+sl.length*34+(g.due?36:0)+30;block(bh);const y0=y;
   x.fillStyle=hCol(g.h);x.fillRect(M,y0,6,bh-30);x.fillStyle="#6b6280";x.font="22px Manrope, sans-serif";x.fillText(U("plHouse")(g.h)+" · "+hName(g.h),M+30,y+24);y+=40;
   x.fillStyle="#1a1726";x.font="bold 30px Manrope, sans-serif";tl.forEach(l=>{x.fillText(l,M+30,y+28);y+=40});x.font="24px Manrope, sans-serif";x.fillStyle="#4a3b5c";nl.forEach(l=>{x.fillText(l,M+30,y+26);y+=34});
   if(g.due){x.fillStyle="#0f7a68";x.fillText(U("plDueL")(fmtD(g.due)),M+30,y+26);y+=36}x.fillStyle="#1a1726";sl.forEach(l=>{x.fillText(l,M+50,y+26);y+=34});y+=30}}
 head(U("pdfGoals"));for(let h=1;h<=12;h++){const gs=NY.goals.filter(g=>g.h===h&&!g.focus);if(!gs.length)continue;const lines=gs.flatMap(g=>wrapH((g.kind==="dream"?"◇  ":"○  ")+g.title+(g.due?" — "+U("plDueL")(fmtD(g.due)):""),"24px Manrope, sans-serif",CW-30));block(50+lines.length*34);
  x.fillStyle=hCol(h);x.beginPath();x.arc(M+8,y+18,8,0,7);x.fill();x.fillStyle="#1a1726";x.font="bold 26px Manrope, sans-serif";x.fillText(h+". "+hName(h),M+30,y+27);y+=44;x.font="24px Manrope, sans-serif";x.fillStyle="#4a3b5c";lines.forEach(l=>{x.fillText(l,M+30,y+24);y+=34});y+=16}
 head(U("pdfWins")+" "+ny);for(let h=1;h<=12;h++){const t=skyHint(ny,h).join(" "),ls=wrapH(t,"23px Manrope, sans-serif",CW-330);block(ls.length*32+18);x.fillStyle="#1a1726";x.font="bold 24px Manrope, sans-serif";x.fillText(h+". "+hName(h),M,y+26);x.fillStyle="#4a3b5c";x.font="23px Manrope, sans-serif";ls.forEach((l,i)=>x.fillText(l,M+330,y+26+i*32));y+=ls.length*32+18}
 const doc=new window.jspdf.jsPDF({unit:"mm",format:"a4"});pages.forEach((p,i)=>{const g=p.getContext("2d");g.fillStyle="#9a91ad";g.font="20px Manrope, sans-serif";g.fillText((i+1)+" / "+pages.length,W-M-60,H-60);if(i)doc.addPage();doc.addImage(p.toDataURL("image/jpeg",.92),"JPEG",0,0,210,297)});
 await dlNS.save({filename:"skyline-diary-plan-"+ny+".pdf",data:doc.output("blob")})}

/* events */
const PV=$("v-planner");
PV.addEventListener("click",async e=>{const t=e.target;let b;
 if(b=t.closest("[data-py]")){plYear+=+b.dataset.py;plSel=0;plCheck=null;plGrow=true;plWiz=null;renderPlanner();return}
 if(b=t.closest("[data-ptab]")){plTab=b.dataset.ptab;plGrow=plTab==="wheel";renderPlanner();return}
 if(b=t.closest("[data-hsel]")){plTab="wheel";selectHouse(+b.dataset.hsel);if(innerWidth<900)document.querySelector(".pside")?.scrollIntoView({block:"start",behavior:RM?"auto":"smooth"});return}
 if(b=t.closest(".phit")){if($("dynW")&&$("dynW").dataset.dragged)return;selectHouse(plSel===+b.dataset.h?0:+b.dataset.h);if(plSel&&innerWidth<900)document.querySelector(".pside")?.scrollIntoView({block:"start",behavior:RM?"auto":"smooth"});return}
 if(b=t.closest("[data-kind]")){plKind=b.dataset.kind;const v=$("paTitle")?.value||"";plMsg="";renderPlanner();if($("paTitle")){$("paTitle").value=v;$("paTitle").focus()}return}
 if(b=t.closest("[data-act]")){const a=b.dataset.act,Y=yd(plYear);
  if(a==="close"){plSel=0;renderPlanner();return}
  if(a==="wplay"){togglePlay();return}
  if(a==="wturn"){const h0=plSel||topHouse(wRot);selectHouse((h0-1+(+b.dataset.d)+12)%12+1);return}
  if(a==="chk-open"){plCheck={m:curM(plYear),v:null};renderPlanner();$("pCheckForm")?.scrollIntoView({block:"nearest",behavior:RM?"auto":"smooth"});return}
  if(a==="chk-cancel"){plCheck=null;renderPlanner();return}
  if(a==="rev"){openStory(reviewData(plYear,Y));return}
  if(a==="rev-demo"){openStory(reviewData(plYear,demoYear(plYear),1));return}
  const it=b.closest(".pgi");if(!it)return;const g=Y.goals.find(x=>x.id===it.dataset.id);if(!g)return;
  if(a==="del"){Y.goals=Y.goals.filter(x=>x!==g);savePlan();renderPlanner();return}
  if(a==="done"){g.done=b.checked;g.doneAt=g.done?Date.now():0;if(g.done)plPop=g.id;savePlan();renderPlanner();return}
  if(a==="step"){const s=g.steps[+b.dataset.i];if(s)s.d=b.checked;if(g.steps.length&&g.steps.every(x=>x.d)&&!g.done){g.done=true;g.doneAt=Date.now();plPop=g.id}savePlan();renderPlanner();return}}
 if(b=t.closest("[data-carry]")){b.checked?plWiz.carry.add(b.dataset.carry):plWiz.carry.delete(b.dataset.carry);return}
 if(b=t.closest("[data-fh]")){const h=+b.dataset.fh,W=plWiz;if(W.pick.has(h))W.pick.delete(h);else if(W.pick.size<3)W.pick.add(h);W.err="";renderPlanner();return}
 if(b=t.closest("[data-wz]")){const a=b.dataset.wz,W=plWiz;
  if(a==="next"){if(W.step===2&&!W.pick.size){W.err=U("nxNeedPick");renderPlanner();return}W.step=Math.min(3,W.step+1);W.err="";renderPlanner();return}
  if(a==="back"){W.step=Math.max(1,W.step-1);renderPlanner();return}
  if(a==="ai"){wizAi();return}
  if(a==="create"){wizCreate();return}
  if(a==="open"){plYear=W.y+1;plTab="wheel";plSel=0;plGrow=true;plWiz=null;renderPlanner();window.scrollTo(0,0);return}
  if(a==="pdf"){b.disabled=true;b.textContent=U("nxPdfBusy");try{await planPdf(W.y+1)}catch(x){if(!(x&&(x.code==="dismissed"||x.code==="declined"))){W.err=U("pdfFail")}}if(cur==="planner")renderPlanner();return}}});
PV.addEventListener("keydown",e=>{if(e.target.id==="dynW"&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();const h0=plSel||topHouse(wRot);selectHouse((h0-1+(e.key==="ArrowLeft"?1:-1)+12)%12+1);requestAnimationFrame(()=>$("dynW")&&$("dynW").focus({preventScroll:true}));return}if(e.target.id==="dynW"&&(e.key==="Enter"||e.key===" ")){e.preventDefault();selectHouse(topHouse(wRot));return}const b=e.target.closest(".phit");if(b&&(e.key==="Enter"||e.key===" ")){e.preventDefault();b.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
PV.addEventListener("input",e=>{if(e.target.id==="wMonth"){const was=!!wPlay;stopPlay();wSetMonth(+e.target.value);if(was)refreshCtl();return}const r=e.target.closest("[data-ch]");if(r&&plCheck){plCheck.v[+r.dataset.ch]=+r.value;$("pcv"+r.dataset.ch).textContent=r.value}});
PV.addEventListener("change",e=>{if(e.target.id==="pcMonth"&&plCheck){plCheck={m:+e.target.value,v:null};renderPlanner()}});
PV.addEventListener("submit",e=>{e.preventDefault();const Y=yd(plYear);
 if(e.target.id==="pCheckForm"&&plCheck){Y.checks[mk(plYear,plCheck.m)]=plCheck.v.slice();plCheck=null;plGrow=true;savePlan();renderPlanner();return}
 if(e.target.id==="pAddForm"&&plSel){const title=$("paTitle").value.trim();if(!title){$("paErr").textContent=U("plNeedTitle");return}
  const steps=($("paSteps")?.value||"").split("\n").map(s=>s.trim()).filter(Boolean).slice(0,12).map(t=>({t:t.slice(0,140),d:false}));
  Y.goals.push({id:nid(),h:plSel,kind:plKind,title:title.slice(0,140),due:$("paDue")?.value||"",steps,done:false,doneAt:0,createdAt:Date.now()});plMsg="";savePlan();renderPlanner()}});
const _showP=show;show=function(v){_showP(v);if(v==="planner"){plGrow=true;renderPlanner()}};

/* trend of the current calendar month: houses the planets support or load right now */
function monthTrend(){const d=new Date(),y=d.getFullYear(),m=d.getMonth(),T0=houseTones(y),sup=[],ten=[];
 for(let h=1;h<=12;h++){const c=T0[h-1][m];if(c.t===1)sup.push({h,c});else if(c.t===-1)ten.push({h,c})}
 sup.sort((a,b)=>b.c.v-a.c.v);ten.sort((a,b)=>a.c.v-b.c.v);
 const pl=(c,neg)=>Object.keys(c.pl).filter(k=>neg?(k==="saturn"||k==="mars"):(k!=="saturn"&&k!=="mars")).map(k=>T.pl[k]).join(", ");
 const row=(x,neg)=>`<button type="button" class="pwin" data-hsel="${x.h}"><span class="pdot" style="background:${neg?"var(--bad)":"var(--good)"}"></span><span><b>${esc(hName(x.h))}</b><span class="small mute">${U(neg?"plMonTen":"plMonSup")}${pl(x.c,neg)?" · "+pl(x.c,neg):""}</span></span></button>`;
 const rows=sup.slice(0,3).map(x=>row(x,0)).concat(ten.slice(0,2).map(x=>row(x,1)));
 return `<h3 style="margin-top:18px">${U("plMonTrH")(mName(m)+(y!==plYear?" "+y:""))}</h3><p class="small mute" style="margin-top:4px">${U("plMonTrNote")}</p>${rows.length?`<div class="pwins">${rows.join("")}</div>`:`<p class="mute small">${U("plMonEven")}</p>`}`}
