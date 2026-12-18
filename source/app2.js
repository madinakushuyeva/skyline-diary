const ZG=[..."♈♉♊♋♌♍♎♏♐♑♒♓"].map(c=>c+"︎");
const PG={sun:"☉",moon:"☽",mercury:"☿",venus:"♀",mars:"♂",jupiter:"♃",saturn:"♄",uranus:"♅",neptune:"♆",pluto:"♇"};
const PW={sun:1.5,moon:1,mercury:1,venus:1.2,mars:1.5,jupiter:1.8,saturn:1.8,uranus:1.3,neptune:1.1,pluto:1.2};
const NW={sun:2,moon:2,mercury:1,venus:1.2,mars:1.1,jupiter:.9,saturn:.9,asc:1.6,mc:1.2};
const ASP=[[0,7],[60,4],[90,6],[120,6],[180,7]];
const BENEF={venus:1,jupiter:1},MALEF={mars:1,saturn:1};
const SPH=[{k:"love",p:["venus","moon","mars"],h:[5,7]},{k:"career",p:["sun","saturn","jupiter","mc"],h:[10,6]},{k:"money",p:["venus","jupiter","saturn"],h:[2,8]},{k:"health",p:["mars","sun","moon","asc"],h:[1,6]},{k:"mind",p:["mercury","uranus"],h:[3,9]}];
const L={
ru:{loc:"ru-RU",
signP:["в Овне","в Тельце","в Близнецах","в Раке","во Льве","в Деве","в Весах","в Скорпионе","в Стрельце","в Козероге","в Водолее","в Рыбах"],
pl:{sun:"Солнце",moon:"Луна",mercury:"Меркурий",venus:"Венера",mars:"Марс",jupiter:"Юпитер",saturn:"Сатурн",uranus:"Уран",neptune:"Нептун",pluto:"Плутон"},
np:{sun:["натальному Солнцу","натальным Солнцем","Уверенность и личные цели"],moon:["натальной Луне","натальной Луной","Эмоции и дом"],mercury:["натальному Меркурию","натальным Меркурием","Общение и решения"],venus:["натальной Венере","натальной Венерой","Отношения и удовольствия"],mars:["натальному Марсу","натальным Марсом","Энергия и действия"],jupiter:["натальному Юпитеру","натальным Юпитером","Рост и возможности"],saturn:["натальному Сатурну","натальным Сатурном","Обязательства и карьера"],asc:["Асценденту","Асцендентом","Образ и самочувствие"],mc:["MC, точке карьеры","MC, точкой карьеры","Карьера и репутация"]},
asp:{0:["соединение","в соединении с"],60:["секстиль","в секстиле к"],90:["квадрат","в квадрате к"],120:["трин","в трине к"],180:["оппозиция","в оппозиции к"]},
aspLine:(x,T)=>T.pl[x.t]+" "+T.asp[x.ang][1]+" "+T.np[x.n][x.ang===0?1:0],
tx:{sun:["Вы заметнее обычного, и инициатива встречает поддержку. Хорошее время заявить о себе.","Возможны споры о том, кто главный. Отстаивайте позицию спокойно, без нажима."],moon:["Ровный эмоциональный фон: день для тёплых разговоров и заботы о себе.","Настроение может качаться, реакции острее повода. Сделайте паузу перед ответом."],mercury:["Договорённости даются легко: письма, звонки и переговоры проходят точно.","Легко ошибиться в деталях. Перепроверяйте даты, суммы и формулировки."],venus:["Обстановка смягчается. Хорошо для встреч, примирений и приятных покупок.","Велик соблазн потратить лишнее или ждать от других слишком многого."],mars:["Много энергии: берите сложные задачи, тренируйтесь, делайте решительные шаги.","Риск спешки и конфликтов. Снизьте темп за рулём и в спорах."],jupiter:["Возможности расширяются: удачный момент просить, учиться и планировать рост.","Тянет к излишествам. Не обещайте больше, чем успеете выполнить."],saturn:["Дисциплина даёт ощутимый результат. Хорошо выстраивать опору на будущее.","Возможны задержки и проверки на прочность. Опирайтесь на план, а не на настроение."],uranus:["Свежие идеи и неожиданные повороты окажутся полезными.","Планы могут резко поменяться. Оставьте запас времени и сил."],neptune:["Интуиция обострена: доверяйте первым впечатлениям, хорошо для творчества.","Границы размыты: легко ошибиться в людях и цифрах. Не подписывайте важное вслепую."],pluto:["Глубокие перемены идут вам на пользу: хорошо отпускать отжившее и браться за главное.","Давление обстоятельств и борьба за контроль. Не дожимайте: важнее понять, что пора менять."]},
moonPre:"Луна",
moonTx:["ускоряет темп: хочется действовать сразу. Хорошо начинать, сложнее доводить до конца.","просит стабильности и комфорта. День для практичных дел, денег и спокойных удовольствий.","оживляет общение: много новостей, звонков и мелких дел. Записывайте договорённости.","обостряет чувствительность. Лучше всего — дом, близкие и забота о себе.","добавляет уверенности и желания быть замеченным. Хорошо для творчества и выступлений.","настраивает на порядок: разбирайте задачи, проверяйте детали, займитесь здоровьем.","ищет гармонию. День для переговоров и свиданий, но не для резких решений.","усиливает глубину переживаний. Хорошо для исследований и честных разговоров.","зовёт к простору: поездки, учёба, большие планы. Следите за обещаниями.","дисциплинирует. Подходящий день для работы на результат и серьёзных решений.","приносит свежие идеи и общение с единомышленниками. Возможны внезапные перемены планов.","располагает к отдыху, интуиции и творчеству. Не перегружайте себя делами."],
phases:["Новолуние — время намерений и новых начинаний.","Растущий серп — хорошо закладывать основу задуманного.","Первая четверть — время решительных действий.","Растущая Луна — силы прибывают, доводите начатое.","Полнолуние — пик эмоций и итогов, избегайте резких шагов.","Убывающая Луна — время делиться и подводить итоги.","Последняя четверть — пересматривайте планы, отпускайте лишнее.","Убывающий серп — отдых и подготовка к новому циклу."],
retro:{mercury:"Ретроградный Меркурий: повторно проверяйте документы и технику, хорошо возвращаться к старым делам.",venus:"Ретроградная Венера: время пересмотреть отношения и траты, а не начинать новое.",mars:"Ретроградный Марс: энергия уходит внутрь, не форсируйте события.",jupiter:"Ретроградный Юпитер: рост идёт через переосмысление, а не через экспансию.",saturn:"Ретроградный Сатурн: пересмотрите обязательства и сроки."},
houses:["вы сами и самочувствие","деньги и ресурсы","общение и поездки","дом и семья","любовь и творчество","работа и здоровье","партнёрство","общие финансы и перемены","учёба и путешествия","карьера и репутация","друзья и планы","отдых и уединение"],
moonHouse:(n,h)=>"Луна дня проходит ваш "+n+"-й дом: в фокусе "+h+".",
sph:{love:["Любовь и отношения","Открытость вознаграждается: подходящий день для свидания, признания или примирения.","Спокойный фон. Уделите внимание мелочам и простым знакам заботы.","Возможны недопонимания. Не выясняйте отношения на эмоциях, отложите серьёзный разговор."],career:["Карьера и работа","Ваши усилия заметны — продвигайте идеи и просите ресурсы.","Рабочий день без сюрпризов: хорошо закрывать текущие задачи.","Возможны задержки и критика. Держитесь плана, не берите новых обязательств."],money:["Финансы","Удачный день для переговоров о деньгах и планирования бюджета.","Нейтральный фон: крупные траты лучше спланировать заранее.","Высок риск импульсивных покупок и ошибок в расчётах. Отложите крупные решения."],health:["Здоровье и энергия","Энергии много — хороший день для тренировки и активных дел.","Ровный тонус: поддерживайте режим сна и движения.","Ресурс ниже обычного. Сократите нагрузку и не игнорируйте усталость."],mind:["Общение и учёба","Голова ясная: учитесь, пишите, договаривайтесь.","Обычный информационный фон. Проверяйте важные письма дважды.","Легко отвлечься и неверно понять друг друга. Фиксируйте договорённости письменно."]},
moods:["Тяжело","Непросто","Обычно","Хорошо","Отлично"],
tags:["Работа","Отношения","Деньги","Здоровье","Общение","Семья","Поездки","Учёба"],
heads:["Благоприятный день","Ровный, продуктивный день","День смешанных влияний","День, требующий осторожности"],
verd:["Совпало","Частично","Не совпало"],
pwItems:["Прогноз по пяти сферам жизни каждый день","Календарь на месяц: лучшие дни и Луна без курса","Дневник с ИИ-сверкой и поиском закономерностей","Прогнозы для близких","Скидка 15% на консультации астролога"],
price:"$9.99",
ui:{fsMood:"Настроение дня",fsEmo:"Эмоции",emoPh:"Опишите, что чувствовали (необязательно)",fsEv:"События",aiNote:"После сохранения ИИ сравнит запись с прогнозом этого дня и оценит совпадение в процентах.",entriesH:"Записи и совпадение с прогнозом",avgM:"среднее совпадение",analyzed:"проверено ИИ",aiBtn:"Сверить с прогнозом",aiAgain:"Пересчитать",aiBusy:"ИИ сверяет запись с прогнозом…",aiFit:"Совпало",aiMiss:"Не совпало",aiErr:"Не удалось получить ответ ИИ. Попробуйте ещё раз.",aiRate:"Слишком много запросов. Попробуйте через минуту.",aiOff:"ИИ недоступен в этом просмотре, поэтому показана быстрая оценка по настроению.",quick:"Быстрая оценка без ИИ",matchLbl:"совпадение с прогнозом",moodL:"Настроение",emoL:"Эмоции",evL:"События",navToday:"Сегодня",navSph:"Сферы",navDiary:"Дневник",navProf:"Профиль",obH1:"Ваше небо на каждый день",obLead:"Введите данные рождения: мы построим натальную карту по реальным положениям планет и каждый день будем сравнивать её с текущим небом.",obForm:"Данные рождения",fName:"Имя",fDate:"Дата рождения",fTime:"Время рождения",fNoTime:"Не знаю точного времени",fCity:"Город рождения",fCityPh:"Например, Москва, Париж или Нью-Йорк",cityLoading:"Загружаем базу городов мира",cityReady:n=>"В базе "+n+" городов мира. Выберите город из подсказок.",cityFail:"Не удалось загрузить базу городов: доступны только крупные города.",noCity:"Город не найден. Попробуйте другое написание или ближайший крупный город.",popK:n=>n>=1000?(n/1000).toFixed(1).replace(".0","").replace(".",",")+" млн жителей":n+" тыс. жителей",obGo:"Построить карту и прогноз",obDemo:"Заполнить примером",obNote:"Время нужно для асцендента и домов гороскопа. Без него прогноз строится по положениям планет.",errName:"Введите имя.",errDate:"Укажите дату рождения.",errTime:"Укажите время или отметьте, что не знаете его.",errCity:"Выберите город из подсказок.",wheelNote:"Внутренний круг — ваша натальная карта, внешний — небо выбранного дня. Линии — главные аспекты.",prev:"Назад",todayBtn:"Сегодня",next:"Вперёд",scoreLbl:"Общий фон дня из 100",mainInf:"Главные влияния дня",support:"Поддержка",tension:"Напряжение",noAsp:"Сильных аспектов к вашей карте сегодня нет — спокойный день, когда всё зависит от вашего собственного ритма.",promoH:"Прогноз по сферам жизни и дневник, сверенный с небом",promoBtn:"Открыть Premium",sphH:"Сферы жизни",noHouses:"Без времени рождения дома не рассчитываются: оценка строится только по аспектам планет.",mainAsp:"Главный аспект",pwSph:"Прогноз по сферам жизни",pwDiary:"Дневник, сверенный с небом",perMonth:"в месяц",tryPrem:"Попробовать Premium (демо)",dH:"Дневник",dLead:"Записывайте настроение, эмоции и события дня. ИИ сравнит их с прогнозом и покажет, насколько небо совпало с вашей жизнью.",newEntry:"Новая запись",eDate:"Дата",howDay:"Каким был день",what:"Что происходило",notes:"Заметки",notesPh:"Что произошло: встречи, новости, решения",save:"Сохранить запись",errEntry:"Выберите дату и настроение дня.",check:"Сверка с прогнозом",nEntries:"записей",fullM:"полных совпадений",partM:"с частичными",emptyH:"Записей пока нет",emptyP:"Сделайте первую запись слева: ИИ сразу сверит её с прогнозом.",fc:"Прогноз",yourDay:"Ваш день",skyDay:"Небо дня",del:"Удалить",pH:"Профиль",sub:"Подписка",premActive:"Premium активен (демо-режим).",freePlan:"Бесплатный план: прогноз на день.",premOff:"Отключить Premium (демо)",premOn:"Включить Premium (демо)",edit:"Изменить данные рождения",cloud:"Данные сохраняются в вашем аккаунте и доступны с других устройств.",local:"Данные сохраняются в этом браузере.",noTimeChip:"время рождения не указано",timeUnknown:"время неизвестно",Sun:"Солнце",Moon:"Луна",Asc:"Асцендент",wheelAria:"Колесо зодиака с натальной картой и положениями планет",foot:"Прогнозы построены по астрологической традиции и носят развлекательный характер. Это прототип: оплата в нём не подключена, Premium включается кнопкой для демонстрации. Данные о городах: GeoNames, лицензия CC BY 4.0.",demoName:"Анна"}},
en:{loc:"en-GB",
signP:["in Aries","in Taurus","in Gemini","in Cancer","in Leo","in Virgo","in Libra","in Scorpio","in Sagittarius","in Capricorn","in Aquarius","in Pisces"],
pl:{sun:"Sun",moon:"Moon",mercury:"Mercury",venus:"Venus",mars:"Mars",jupiter:"Jupiter",saturn:"Saturn",uranus:"Uranus",neptune:"Neptune",pluto:"Pluto"},
np:{sun:["natal Sun","","Confidence & personal goals"],moon:["natal Moon","","Emotions & home"],mercury:["natal Mercury","","Communication & decisions"],venus:["natal Venus","","Relationships & pleasure"],mars:["natal Mars","","Energy & action"],jupiter:["natal Jupiter","","Growth & opportunity"],saturn:["natal Saturn","","Commitments & career"],asc:["your Ascendant","","Image & well-being"],mc:["your Midheaven","","Career & reputation"]},
asp:{0:["conjunction","conjunct"],60:["sextile","sextile"],90:["square","square"],120:["trine","trine"],180:["opposition","opposite"]},
aspLine:(x,T)=>T.pl[x.t]+" "+T.asp[x.ang][1]+" "+T.np[x.n][0],
tx:{sun:["You stand out more than usual, and initiative meets support. A good time to make yourself heard.","Expect friction over who leads. Hold your ground calmly, without pressure."],moon:["A steady emotional backdrop: a day for warm conversations and self-care.","Moods may swing and reactions run hotter than the cause. Pause before you answer."],mercury:["Agreements come easily: emails, calls and negotiations land precisely.","Details slip easily. Double-check dates, figures and wording."],venus:["The atmosphere softens. Good for meetings, making up and pleasant purchases.","It's tempting to overspend or to expect too much from others."],mars:["Plenty of energy: take on hard tasks, train, make decisive moves.","Risk of haste and conflict. Slow down on the road and in arguments."],jupiter:["Opportunities widen: a good moment to ask, learn and plan for growth.","A pull toward excess. Don't promise more than you can deliver."],saturn:["Discipline pays off visibly. Good for building foundations for the future.","Delays and tests of resilience are possible. Lean on the plan, not the mood."],uranus:["Fresh ideas and unexpected turns prove useful.","Plans may change abruptly. Leave a margin of time and energy."],neptune:["Intuition is sharp: trust first impressions. Good for creative work.","Boundaries blur: it's easy to misjudge people and numbers. Don't sign anything important blindly."],pluto:["Deep change works in your favour: a good time to let go of what is outdated and focus on what matters.","Pressure from circumstances and power struggles. Don't force things: it matters more to see what needs to change."]},
moonPre:"The Moon",
moonTx:["speeds things up: you want to act at once. Easy to start, harder to finish.","asks for stability and comfort. A day for practical matters, money and simple pleasures.","livens up communication: news, calls and small errands. Write agreements down.","heightens sensitivity. Home, loved ones and self-care work best.","adds confidence and a wish to be seen. Good for creative work and presenting.","tunes you to order: sort tasks, check details, look after your health.","seeks harmony. A day for negotiations and dates, not abrupt decisions.","deepens feelings. Good for research and honest conversations.","calls for open space: travel, study, big plans. Watch your promises.","brings discipline. A fitting day for results-driven work and serious decisions.","brings fresh ideas and like-minded company. Plans may change suddenly.","invites rest, intuition and creativity. Don't overload yourself."],
phases:["New Moon — a time for intentions and new beginnings.","Waxing crescent — good for laying the groundwork.","First quarter — a time for decisive action.","Waxing gibbous — energy builds; finish what you started.","Full Moon — emotions and outcomes peak; avoid abrupt moves.","Waning gibbous — a time to share and take stock.","Last quarter — revise plans and let go of the excess.","Waning crescent — rest and prepare for a new cycle."],
retro:{mercury:"Mercury retrograde: double-check documents and devices; a good time to return to old tasks.",venus:"Venus retrograde: review relationships and spending rather than starting anew.",mars:"Mars retrograde: energy turns inward, so don't force events.",jupiter:"Jupiter retrograde: growth comes through rethinking, not expansion.",saturn:"Saturn retrograde: revisit commitments and deadlines."},
houses:["yourself and well-being","money and resources","communication and short trips","home and family","love and creativity","work and health","partnership","shared finances and change","study and travel","career and reputation","friends and plans","rest and solitude"],
moonHouse:(n,h)=>"Today's Moon moves through your "+n+(n===1?"st":n===2?"nd":n===3?"rd":"th")+" house: the focus is on "+h+".",
sph:{love:["Love & relationships","Openness is rewarded: a good day for a date, a confession or making up.","A calm backdrop. Pay attention to small things and simple gestures of care.","Misunderstandings are possible. Don't sort things out in the heat of the moment; postpone serious talks."],career:["Career & work","Your efforts get noticed — push your ideas and ask for resources.","A workday without surprises: good for closing current tasks.","Delays and criticism are possible. Stick to the plan and take on no new commitments."],money:["Finances","A good day for money talks and budget planning.","A neutral backdrop: plan big purchases in advance.","High risk of impulse buys and miscalculation. Postpone big decisions."],health:["Health & energy","Plenty of energy — a good day for training and active tasks.","A steady tone: keep up your sleep and movement routine.","Reserves are lower than usual. Cut the load and don't ignore fatigue."],mind:["Communication & learning","A clear head: study, write, negotiate.","An ordinary flow of information. Read important emails twice.","Easy to get distracted or misunderstood. Put agreements in writing."]},
moods:["Hard","Tough","Ordinary","Good","Great"],
tags:["Work","Relationships","Money","Health","Communication","Family","Travel","Study"],
heads:["A favourable day","A steady, productive day","A day of mixed influences","A day that calls for caution"],
verd:["Match","Partial","No match"],
pwItems:["Forecasts for five life areas every day","Monthly calendar: best days and void-of-course Moon","A diary with AI checks and pattern finding","Forecasts for loved ones","15% off astrologer consultations"],
price:"$9.99",
ui:{fsMood:"Mood of the day",fsEmo:"Emotions",emoPh:"Describe what you felt (optional)",fsEv:"Events",aiNote:"After you save, AI compares the entry with that day's forecast and rates the match as a percentage.",entriesH:"Entries and forecast match",avgM:"average match",analyzed:"checked by AI",aiBtn:"Check against forecast",aiAgain:"Re-check",aiBusy:"AI is comparing the entry with the forecast…",aiFit:"What fit",aiMiss:"What didn't",aiErr:"Couldn't get an answer from AI. Please try again.",aiRate:"Too many requests. Try again in a minute.",aiOff:"AI isn't available in this view, so a quick estimate from your mood is shown.",quick:"Quick estimate without AI",matchLbl:"match with forecast",moodL:"Mood",emoL:"Emotions",evL:"Events",navToday:"Today",navSph:"Life areas",navDiary:"Diary",navProf:"Profile",obH1:"Your sky, every day",obLead:"Enter your birth details: we build your natal chart from real planetary positions and compare it with the current sky every day.",obForm:"Birth details",fName:"Name",fDate:"Date of birth",fTime:"Time of birth",fNoTime:"I don't know the exact time",fCity:"City of birth",fCityPh:"For example, London, Paris or New York",cityLoading:"Loading the world city database",cityReady:n=>n+" cities worldwide. Choose a city from the suggestions.",cityFail:"The city database didn't load: only major cities are available.",noCity:"City not found. Try another spelling or the nearest large city.",popK:n=>n>=1000?(n/1000).toFixed(1).replace(".0","")+"M people":n+"k people",obGo:"Build my chart and forecast",obDemo:"Fill in an example",obNote:"Birth time is needed for the Ascendant and houses. Without it, the forecast uses planetary positions only.",errName:"Enter your name.",errDate:"Enter your date of birth.",errTime:"Enter a time or tick that you don't know it.",errCity:"Choose a city from the suggestions.",wheelNote:"Inner ring — your natal chart; outer ring — the sky on the selected day. Lines show the main aspects.",prev:"Back",todayBtn:"Today",next:"Next",scoreLbl:"Overall tone of the day, out of 100",mainInf:"Key influences of the day",support:"Support",tension:"Tension",noAsp:"No strong aspects to your chart today — a calm day that runs on your own rhythm.",promoH:"Life-area forecasts and a diary checked against the sky",promoBtn:"Unlock Premium",sphH:"Life areas",noHouses:"Without a birth time, houses can't be calculated: scores use planetary aspects only.",mainAsp:"Key aspect",pwSph:"Forecasts by life area",pwDiary:"A diary checked against the sky",perMonth:"per month",tryPrem:"Try Premium (demo)",dH:"Diary",dLead:"Record the mood, emotions and events of your day. AI compares them with the forecast and shows how closely the sky matched your life.",newEntry:"New entry",eDate:"Date",howDay:"How was your day",what:"What happened",notes:"Notes",notesPh:"What happened: meetings, news, decisions",save:"Save entry",errEntry:"Pick a date and the mood of the day.",check:"Forecast check",nEntries:"entries",fullM:"full matches",partM:"incl. partial",emptyH:"No entries yet",emptyP:"Make your first entry on the left: AI will check it against the forecast right away.",fc:"Forecast",yourDay:"Your day",skyDay:"Sky of the day",del:"Delete",pH:"Profile",sub:"Subscription",premActive:"Premium is active (demo mode).",freePlan:"Free plan: daily forecast.",premOff:"Turn off Premium (demo)",premOn:"Turn on Premium (demo)",edit:"Edit birth details",cloud:"Your data is saved to your account and available on other devices.",local:"Your data is saved in this browser.",noTimeChip:"birth time not given",timeUnknown:"time unknown",Sun:"Sun",Moon:"Moon",Asc:"Ascendant",wheelAria:"Zodiac wheel with the natal chart and planetary positions",foot:"Forecasts follow astrological tradition and are for entertainment. This is a prototype: payments are not connected, and Premium is switched on with a button for demonstration. City data: GeoNames, CC BY 4.0.",demoName:"Anna"}}};

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const parseYmd=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d,12)};
const sign=l=>Math.floor(l/30);
const deg=l=>Math.floor(l%30)+"°";
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let lang=LS.get("nb.lang")||"en";
let T=L[lang];const U=k=>T.ui[k];
const nz=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ё/g,"е").replace(/[’'`]/g,"").trim();
const old=CITIES.map(c=>({ru:c[0],en:c[4],cc:"",lat:c[1],lon:c[2],tz:c[3],pop:0}));
let WORLD=null,selCity=null;
const cname=c=>c?(lang==="ru"?(c.ru||c.en):c.en):"";
const regionN=cc=>{try{return cc?new Intl.DisplayNames([lang],{type:"region"}).of(cc):""}catch(e){return cc}};
const cityByAny=s=>{s=nz(s||"");return old.find(c=>nz(c.ru)===s||nz(c.en)===s)};
const cityName=p=>p.cityRu||p.cityEn?(lang==="ru"?(p.cityRu||p.cityEn):(p.cityEn||p.cityRu)):(c=>c?cname(c):p.city)(cityByAny(p.city));
function searchCities(q){q=nz(q);if(q.length<2)return[];const list=WORLD||old,out=[],sub=[];
 for(const c of list){const a=c.n||(c.n=[nz(c.en),c.ru?nz(c.ru):""]);
  if(a[0].startsWith(q)||a[1].startsWith(q)){out.push(c);if(out.length>=8)break}
  else if(sub.length<8&&(a[0].includes(" "+q)||a[1].includes(" "+q)||a[1].includes("-"+q)||a[0].includes("-"+q)))sub.push(c)}
 return out.concat(sub).slice(0,8)}
function tzOff(tz,ms){const p={};for(const x of new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date(ms)))p[x.type]=x.value;return Date.UTC(+p.year,p.month-1,+p.day,+p.hour%24,+p.minute,+p.second)-ms}
function birthUtc(pr){const [y,m,d]=pr.date.split("-").map(Number),[hh,mm]=(pr.noTime?"12:00":pr.time).split(":").map(Number),g=Date.UTC(y,m-1,d,hh,mm);let u=g-tzOff(pr.tz,g);u=g-tzOff(pr.tz,u);return u}
const natalCache={};
function natal(pr){const key=JSON.stringify([pr.date,pr.time,pr.noTime,pr.lat,pr.lon,pr.tz]);if(natalCache[key])return natalCache[key];const u=birthUtc(pr),pos=positions(u);delete pos.uranus;delete pos.neptune;delete pos.pluto;if(!pr.noTime){const g=angles(u,pr.lat,pr.lon);Object.assign(pos,g);if(g.cusps)Object.defineProperty(pos,"cusps",{value:g.cusps})}return natalCache[key]=pos}
function sky(dd){const t=dd.getTime(),a=positions(t),b=positions(t+864e5),retro={};for(const k in a){let dv=b[k]-a[k];if(dv>180)dv-=360;if(dv<-180)dv+=360;retro[k]=dv<0}return{pos:a,retro}}
function forecast(pr,dd){const N=natal(pr),S=sky(dd),list=[];
 for(const t in S.pos)for(const n in N){if(t==="moon"&&n==="mc")continue;let sep=Math.abs(S.pos[t]-N[n]);if(sep>180)sep=360-sep;
  for(const [ang,orb0] of ASP){const orb=t==="moon"?Math.min(orb0,5):orb0,o=Math.abs(sep-ang);if(o>orb)continue;
   const nat=ang===60||ang===120?1:ang===0?(BENEF[t]?1:MALEF[t]?-.7:.5):-1,w=PW[t]*NW[n]*(1-o/(orb+1));list.push({t,n,ang,o,nat,w,v:nat*w})}}
 list.sort((a,b)=>b.w-a.w);
 const sum=list.reduce((s,x)=>s+x.v,0),score=Math.max(12,Math.min(96,Math.round(58+sum*5.5)));
 const el=((S.pos.moon-S.pos.sun)%360+360)%360,phase=Math.floor(((el+22.5)%360)/45);
 const moonHouse=N.asc!=null?houseIdx(S.pos.moon,N)+1:null;
 const spheres=SPH.map(s=>{let v=0,top=null;for(const x of list)if(s.p.includes(x.t)||s.p.includes(x.n)){v+=x.v;if(!top)top=x}
  if(moonHouse&&s.h.includes(moonHouse))v+=1.2;const sc=Math.max(10,Math.min(96,Math.round(58+v*7)));return{...s,score:sc,top,band:sc>=66?0:sc>=48?1:2}});
 return{N,S,list,score,phase,moonSign:sign(S.pos.moon),moonHouse,spheres}}
const headIdx=s=>s>=75?0:s>=60?1:s>=45?2:3;
const col=s=>s>=60?"var(--good)":s>=45?"var(--acc)":"var(--bad)";
const aspLine=x=>T.aspLine(x,T);

function wheel(N,Tp,asps){const C=200,base=N&&N.asc!=null?N.asc:0;
 const pt=(l,r)=>{const a=Math.PI+(l-base)*Math.PI/180;return[(C+r*Math.cos(a)).toFixed(1),(C-r*Math.sin(a)).toFixed(1)]};
 let s=`<svg viewBox="0 0 400 400" role="img" aria-label="${U("wheelAria")}"><defs><radialGradient id="gw" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ece4f8"/></radialGradient></defs><circle cx="200" cy="200" r="198" fill="url(#gw)" stroke="rgba(58,36,82,.28)"/>`;
 for(let i=0;i<12;i++){const a=pt(i*30,198),b=pt(i*30,168);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="rgba(58,36,82,.28)"/>`;const c=pt(i*30+15,183);s+=`<text x="${c[0]}" y="${c[1]}" class="g" font-size="17" fill="${i%2?"#6c5d80":"#7656b0"}" text-anchor="middle" dominant-baseline="central">${ZG[i]}</text>`}
 s+=`<circle cx="200" cy="200" r="168" fill="none" stroke="rgba(58,36,82,.28)"/><circle cx="200" cy="200" r="128" fill="none" stroke="rgba(58,36,82,.18)"/><circle cx="200" cy="200" r="82" fill="rgba(255,255,255,.7)" stroke="rgba(58,36,82,.18)"/>`;
 for(let i=0;i<72;i++){const a=pt(i*5,168),b=pt(i*5,i%6?163:158);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="rgba(58,36,82,.32)"/>`}
 if(N&&N.asc!=null){const cu=N.cusps||Array.from({length:12},(_,i)=>N.asc+i*30);for(let i=0;i<12;i++){const a=pt(cu[i],128),b=pt(cu[i],82);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="rgba(58,36,82,${i%3?.12:.4})"/>`;const c=pt(cu[i]+norm(cu[(i+1)%12]-cu[i])/2,92);s+=`<text x="${c[0]}" y="${c[1]}" font-size="9" fill="#ab9fc2" text-anchor="middle" dominant-baseline="central">${i+1}</text>`}
  const a=pt(N.asc,198),b=pt(N.asc+180,198);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="rgba(58,36,82,.18)" stroke-dasharray="3 4"/>`}
 const place=(obj,r,fill)=>{const arr=Object.keys(obj).filter(k=>PG[k]).map(k=>({k,l:obj[k],d:obj[k]})).sort((a,b)=>a.l-b.l);
  for(let it=0;it<4;it++)for(let i=0;i<arr.length;i++){const a=arr[i],b=arr[(i+1)%arr.length];const g=((b.d-a.d)%360+360)%360;if(arr.length>1&&g<10){a.d-=(10-g)/2;b.d+=(10-g)/2}}
  for(const a of arr){const p=pt(a.d,r),q=pt(a.l,r+(r>140?-14:14)),m=pt(a.l,r>140?168:82);s+=`<line x1="${m[0]}" y1="${m[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${fill}" opacity=".5"/><text x="${p[0]}" y="${p[1]}" class="g" font-size="17" fill="${fill}" text-anchor="middle" dominant-baseline="central">${PG[a.k]}︎</text>`}};
 if(asps)for(const x of asps.slice(0,6)){const a=pt(N[x.n],82),b=pt(Tp[x.t],82);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${x.v>=0?"#1f8a72":"#c24f35"}" stroke-width="${(.8+x.w*.5).toFixed(1)}" opacity=".8"/>`}
 if(Tp)place(Tp,148,"#7656b0");if(N)place(N,104,"#2d1f3f");
 if(N&&N.asc!=null){const p=pt(N.asc,74);s+=`<text x="${p[0]}" y="${p[1]}" font-size="10" fill="#2d1f3f" text-anchor="middle" dominant-baseline="central">ASC</text>`}
 return s+"</svg>"}

let profile=LS.get("nb.profile"),entries=LS.get("nb.entries")||[],day=new Date(),db=null,uid=null,storeMode="local",cur="start";day.setHours(12,0,0,0);
async function saveProfile(){LS.set("nb.profile",profile);if(db&&uid)try{await db.doc("data/users/"+uid+"/profile").set(profile)}catch(e){}}
async function saveEntry(e){entries=entries.filter(x=>x.id!==e.id).concat(e);LS.set("nb.entries",entries);if(db&&uid)try{await db.doc("data/users/"+uid+"/lists/diary/"+e.id).set(e)}catch(x){}}
async function delEntry(id){entries=entries.filter(x=>x.id!==id);LS.set("nb.entries",entries);if(db&&uid)try{await db.doc("data/users/"+uid+"/lists/diary/"+id).delete()}catch(x){}}

const fmtDay=d=>d.toLocaleDateString(T.loc,{weekday:"long",day:"numeric",month:"long",year:"numeric"});
function renderToday(){const S0=subj(),f=forecast(S0,day),N=f.N;
 $("wheel").innerHTML=wheel(N,f.S.pos,f.list);
 const ch=[[U("Sun"),N.sun],[U("Moon"),N.moon]];if(N.asc!=null)ch.push([U("Asc"),N.asc]);
 $("natalChips").innerHTML=ch.map(([n,l])=>`<span class="chip">${n} ${T.signP[sign(l)]}, ${deg(l)}</span>`).join("")+(S0.noTime?`<span class="chip mute">${U("noTimeChip")}</span>`:"");
 $("tDate").textContent=fmtDay(day)+" · "+S0.name;
 $("tHead").textContent=T.heads[headIdx(f.score)];$("tScore").textContent=f.score;$("tScore").style.color=col(f.score);
 $("tMeter").style.width=f.score+"%";$("tMeter").style.background=col(f.score);
 $("tMoon").textContent=T.moonPre+" "+T.signP[f.moonSign]+" "+T.moonTx[f.moonSign]+" "+T.phases[f.phase];
 $("tRetro").innerHTML=Object.keys(T.retro).filter(k=>f.S.retro[k]).slice(0,2).map(k=>`<p class="note small">${T.retro[k]}</p>`).join("");
 const top=f.list.slice(0,3);
 $("tCards").innerHTML=top.length?top.map(x=>`<div class="card"><span class="tag ${x.v>=0?"good":"bad"}"><span class="g">${PG[x.t]}︎</span>${U(x.v>=0?"support":"tension")} · ${T.asp[x.ang][0]}</span><h3>${T.np[x.n][2]}</h3><p class="small mute">${aspLine(x)}</p><p style="margin-top:6px">${T.tx[x.t][x.v>=0?0:1]}</p></div>`).join(""):`<div class="card">${U("noAsp")}</div>`;
 $("dToday").disabled=ymd(day)===ymd(new Date());todayExtras(f,S0)}
function paywall(t){return `<div class="paywall"><div class="pw"><h2>${t}</h2><ul>${T.pwItems.map(i=>`<li>${i}</li>`).join("")}</ul><div><span class="price">${T.price}</span> <span class="mute">${U("perMonth")}</span></div><p class="pwy">${U("pwYear")}<br><span class="mute">${U("pwTrial")}</span></p><button class="btn-p" data-buy>${U("tryPrem")}</button></div></div>`}
function renderSpheres(){const f=forecast(subj(),day);
 $("sDate").textContent=fmtDay(day)+" · "+subj().name;
 $("sLead").textContent=f.moonHouse?T.moonHouse(f.moonHouse,T.houses[f.moonHouse-1]):U("noHouses");
 $("sGrid").innerHTML=f.spheres.map(s=>{const t=T.sph[s.k];return `<div class="card"><div class="top"><h3>${t[0]}</h3><b style="color:${col(s.score)}">${s.score}</b></div><div class="meter"><i style="width:${s.score}%;background:${col(s.score)}"></i></div><p>${t[1+s.band]}</p>${s.top?`<p class="small mute">${U("mainAsp")}: ${aspLine(s.top)}</p>`:""}</div>`}).join("");
 const box=$("sBox");box.classList.toggle("locked",!profile.premium);const pw=box.querySelector(".paywall");if(pw)pw.remove();
 if(!profile.premium)box.insertAdjacentHTML("beforeend",paywall(U("pwSph")))}
const EMO={ru:["Радость","Спокойствие","Вдохновение","Благодарность","Уверенность","Нежность","Любопытство","Тревога","Раздражение","Усталость","Грусть","Злость"],en:["Joy","Calm","Inspiration","Gratitude","Confidence","Tenderness","Curiosity","Anxiety","Irritation","Fatigue","Sadness","Anger"]};
const busy=new Set(),aiErr={};let aiOff=false;
const tagName=t=>typeof t==="number"?T.tags[t]:t;
const emoName=t=>typeof t==="number"?EMO[lang][t]:t;
const quickPct=e=>Math.max(0,Math.min(100,Math.round(100-Math.abs(+e.score-((e.mood-1)*25)))));
function aiBlock(e){
 if(busy.has(e.id))return `<div class="ai"><p class="mute">${U("aiBusy")}</p></div>`;
 const err=aiErr[e.id]?`<p class="err">${esc(aiErr[e.id])}</p>`:"";
 if(e.ai){const a=e.ai,c=col(a.match);
  return `<div class="ai"><div class="pct" style="color:${c}">${+a.match}%</div><div class="aitx"><b>${esc(a.verdict||"")}</b><span class="small mute"> · ${U("matchLbl")}</span><p>${esc(a.summary||"")}</p>
  ${a.matched&&a.matched.length?`<p class="small"><span class="good">${U("aiFit")}:</span> ${a.matched.map(esc).join("; ")}</p>`:""}
  ${a.missed&&a.missed.length?`<p class="small"><span class="bad">${U("aiMiss")}:</span> ${a.missed.map(esc).join("; ")}</p>`:""}
  ${err}<button class="del" data-ai="${esc(e.id)}">${U("aiAgain")}</button></div></div>`}
 if(aiOff){const q=quickPct(e);return `<div class="ai"><div class="pct" style="color:${col(q)}">${q}%</div><div class="aitx"><b>${U("quick")}</b><p class="small mute">${U("aiOff")}</p></div></div>`}
 return `<div class="ai">${err}<button class="btn-g" data-ai="${esc(e.id)}">${U("aiBtn")}</button></div>`}
function renderDiary(){const box=$("dBox"),di=box.querySelector(".di");box.style.position="relative";
 di.style.filter=profile.premium?"":"blur(6px)";di.style.pointerEvents=profile.premium?"":"none";
 const pw=box.querySelector(".paywall");if(pw)pw.remove();if(!profile.premium)box.insertAdjacentHTML("beforeend",paywall(U("pwDiary")));
 $("eMood").innerHTML=T.moods.map((m,i)=>`<button type="button" data-m="${i+1}" aria-pressed="${mood===i+1}">${m}</button>`).join("");
 $("eEmo").innerHTML=EMO[lang].map((t,i)=>`<button type="button" data-e="${i}" aria-pressed="${emos.has(i)}">${t}</button>`).join("");
 $("eTags").innerHTML=T.tags.map((t,i)=>`<button type="button" data-t="${i}" aria-pressed="${tags.has(i)}">${t}</button>`).join("");
 renderEntries();diaryExtras()}
function renderEntries(){const es=[...entries].sort((a,b)=>b.date.localeCompare(a.date)||(b.savedAt||0)-(a.savedAt||0));
 if(!es.length){$("dStat").innerHTML="";$("dList").innerHTML=`<div class="empty"><h3>${U("emptyH")}</h3><p class="mute small" style="margin-top:8px">${U("emptyP")}</p></div>`;return}
 const done=es.filter(e=>e.ai),avg=done.length?Math.round(done.reduce((s,e)=>s+(+e.ai.match),0)/done.length):null;
 $("dStat").innerHTML=`<div><b>${es.length}</b><span class="small mute">${U("nEntries")}</span></div><div><b style="color:${avg==null?"var(--mute)":col(avg)}">${avg==null?"—":avg+"%"}</b><span class="small mute">${U("avgM")}</span></div><div><b>${done.length}</b><span class="small mute">${U("analyzed")}</span></div>`;
 $("dList").innerHTML=es.map(e=>{const emo=[...(e.emos||[]).map(emoName)].join(", "),ev=(e.tags||[]).map(tagName).join(" · ");
  return `<div class="ent"><div class="hd"><b>${esc(parseYmd(e.date).toLocaleDateString(T.loc,{day:"numeric",month:"long",weekday:"short"}))}</b></div>
  <dl class="fields"><div><dt>${U("moodL")}</dt><dd>${esc(T.moods[e.mood-1]||"")}</dd></div>
  ${emo||e.emoText?`<div><dt>${U("emoL")}</dt><dd>${esc(emo)}${emo&&e.emoText?". ":""}${esc(e.emoText||"")}</dd></div>`:""}
  ${ev||e.text?`<div><dt>${U("evL")}</dt><dd>${ev?`<span class="mute">${esc(ev)}</span>${e.text?"<br>":""}`:""}${esc(e.text||"")}</dd></div>`:""}</dl>
  ${aiBlock(e)}<div><button class="del" data-del="${esc(e.id)}">${U("del")}</button></div></div>`}).join("")}
function forecastBrief(f){const T2=T;return [
 "Overall tone: "+f.score+"/100 ("+T2.heads[headIdx(f.score)]+")",
 "Moon: "+T2.moonPre+" "+T2.signP[f.moonSign]+" "+T2.moonTx[f.moonSign]+" "+T2.phases[f.phase],
 "Key influences: "+(f.list.slice(0,3).map(x=>T2.np[x.n][2]+" — "+aspLine(x)+" ("+(x.v>=0?"supportive":"tense")+"): "+T2.tx[x.t][x.v>=0?0:1]).join(" | ")||"none"),
 "Life areas: "+f.spheres.map(s=>T2.sph[s.k][0]+" "+s.score+"/100: "+T2.sph[s.k][1+s.band]).join(" | ")].join("\n")}
async function analyze(id){const e=entries.find(x=>x.id===id);if(!e||busy.has(id))return;
 let s=null;try{s=await window.claude?.use?.("sample")}catch(x){}
 if(!s){aiOff=true;renderEntries();return}
 busy.add(id);delete aiErr[id];renderEntries();
 const f=forecast(profile,parseYmd(e.date));
 const entry=["Mood of the day: "+e.mood+"/5 ("+T.moods[e.mood-1]+")","Emotions: "+([...(e.emos||[]).map(emoName)].join(", ")||"not noted")+(e.emoText?". "+e.emoText:""),"Event areas: "+((e.tags||[]).map(tagName).join(", ")||"not noted"),"Events: "+(e.text||"not described")].join("\n");
 const prompt=`You are the journaling assistant of an astrology app. Compare a person's diary entry with the daily forecast the app gave them for that date, and judge how well the forecast matched the day as they actually lived it.
Weigh three things: the overall tone of the forecast against their mood; the emotional themes of the forecast (Moon, influences) against the emotions they noted; the influences and life areas of the forecast against the events. Be honest and specific: if the day contradicted the forecast, give a low score; if the entry has little detail, judge on what is there and say so briefly. Do not make predictions or give advice about health, money or relationships beyond what the forecast said.
Write in ${aiLang()}, addressing the person as "${lang==="ru"?"вы":"you"}".
Return only JSON: {"match": integer 0-100, "verdict": a phrase of 2-4 words, "summary": 2-3 sentences, "matched": up to 3 short points where the forecast fit, "missed": up to 3 short points where it did not}.

FORECAST FOR ${e.date}:
${forecastBrief(f)}

DIARY ENTRY:
${entry}`;
 try{const r=await s.json(prompt,{modelTier:"default"});const m=Math.round(+r.match);if(!(m>=0&&m<=100))throw{code:"bad"};
  e.ai={match:m,verdict:String(r.verdict||"").slice(0,60),summary:String(r.summary||"").slice(0,600),matched:(Array.isArray(r.matched)?r.matched:[]).slice(0,3).map(x=>String(x).slice(0,160)),missed:(Array.isArray(r.missed)?r.missed:[]).slice(0,3).map(x=>String(x).slice(0,160)),lang,at:Date.now()};
  busy.delete(id);await saveEntry(e)}
 catch(x){busy.delete(id);if(x&&x.code==="not_granted")aiOff=true;else aiErr[id]=U(x&&x.code==="rate_limited"?"aiRate":"aiErr")}
 renderEntries()}
function renderProfile(){const N=natal(profile);
 $("pInfo").innerHTML=`<h3>${esc(profile.name)}</h3><p class="mute" style="margin-top:6px">${esc(parseYmd(profile.date).toLocaleDateString(T.loc,{day:"numeric",month:"long",year:"numeric"}))}, ${profile.noTime?U("timeUnknown"):esc(profile.time)} · ${esc(cityName(profile))+(profile.cc?", "+esc(regionN(profile.cc)):"")}</p><p style="margin-top:10px">${U("Sun")} ${T.signP[sign(N.sun)]}, ${U("Moon")} ${T.signP[sign(N.moon)]}${N.asc!=null?", "+U("Asc")+" "+T.signP[sign(N.asc)]:""}</p>`;
 $("pPlan").textContent=U(profile.premium?"premActive":"freePlan");
 $("pPrem").textContent=U(profile.premium?"premOff":"premOn");
 $("pStore").textContent=U(storeMode)}

function applyLang(){T=L[lang];document.documentElement.lang=lang;
 for(const el of document.querySelectorAll("[data-t]"))if(T.ui[el.dataset.t]!=null)el.textContent=T.ui[el.dataset.t];
 for(const el of document.querySelectorAll("[data-ph]"))el.placeholder=T.ui[el.dataset.ph];
 for(const b of document.querySelectorAll(".lang button"))b.setAttribute("aria-pressed",b.dataset.l===lang);
 if(selCity)$("fCity").value=cname(selCity);cityStat();
 if($("obErr").textContent)$("obErr").textContent="";}
const VIEWS=["today","calendar","spheres","diary","astro","profile"];
function route(){if(!profile){show("start");return}let v=location.hash.slice(1);if(v==="start"){show("start");return}if(!VIEWS.includes(v))v="today";show(v)}
function show(v){cur=v;{const br=document.querySelector("header .brand");if(br&&L[lang]&&L[lang].ui.logoHome)br.setAttribute("aria-label",U("logoHome"))}for(const s of document.querySelectorAll(".view"))s.classList.toggle("on",s.id==="v-"+v);
 $("nav").hidden=!profile;for(const a of document.querySelectorAll("#nav a")){if(a.getAttribute("href")==="#"+v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")}
 for(const l of document.querySelectorAll("[data-lock]"))l.hidden=!!(profile&&profile.premium);
 $("promo").hidden=!(v==="today"&&profile&&!profile.premium);
 if(v==="start"){$("obWheel").innerHTML=wheel(null,sky(new Date()).pos);$("obBack").hidden=!profile}
 if(v==="today")renderToday();if(v==="calendar")renderCalendar();if(v==="spheres")renderSpheres();if(v==="compat")renderCompat();if(v==="diary")renderDiary();if(v==="astro")renderAstro();if(v==="profile")renderProfile()}

let mood=0;const tags=new Set(),emos=new Set();
function fillForm(p){$("fName").value=p.name;$("fDate").value=p.date;$("fTime").value=p.time||"12:00";$("fNoTime").checked=!!p.noTime;$("fTime").disabled=!!p.noTime;
 selCity=p.lat!=null?{en:p.cityEn||cityName({...p}),ru:p.cityRu||"",cc:p.cc||"",lat:p.lat,lon:p.lon,tz:p.tz}:p.sel||null;
 if(selCity&&!selCity.en&&!selCity.ru)selCity=null;$("fCity").value=selCity?cname(selCity):cityName(p)}
$("fNoTime").addEventListener("change",e=>{$("fTime").disabled=e.target.checked});
$("obDemo").addEventListener("click",()=>fillForm({name:U("demoName"),date:"1992-04-14",time:"07:30",sel:{...old[0],cc:"RU"}}));
$("obForm").addEventListener("submit",async e=>{e.preventDefault();const name=$("fName").value.trim(),date=$("fDate").value,time=$("fTime").value,noTime=$("fNoTime").checked;let c=selCity&&nz(cname(selCity))===nz($("fCity").value)?selCity:null;if(!c){const r=searchCities($("fCity").value);if(r[0]&&(nz(r[0].en)===nz($("fCity").value)||nz(r[0].ru||"")===nz($("fCity").value)))c=r[0]}
 const err=!name?U("errName"):!date?U("errDate"):!noTime&&!time?U("errTime"):!c?U("errCity"):"";$("obErr").textContent=err;if(err)return;
 profile={name,date,time,noTime,city:c.en,cityEn:c.en,cityRu:c.ru||"",cc:c.cc||"",lat:c.lat,lon:c.lon,tz:c.tz,premium:profile?!!profile.premium:false};await saveProfile();location.hash="today";route()});
for(const b of document.querySelectorAll(".lang button[data-l]"))b.addEventListener("click",()=>{lang=b.dataset.l;LS.set("nb.lang",lang);applyLang();show(cur)});
const shift=n=>{day=new Date(day.getTime()+n*864e5);day.setHours(12,0,0,0);route()};
$("dPrev").addEventListener("click",()=>shift(-1));$("dNext").addEventListener("click",()=>shift(1));
$("dToday").addEventListener("click",()=>{day=new Date();day.setHours(12,0,0,0);route()});
$("promoBtn").addEventListener("click",()=>{location.hash="spheres"});
document.addEventListener("click",async e=>{if(e.target.closest("[data-buy]")){profile.premium=true;await saveProfile();route()}const d=e.target.closest("[data-del]");if(d){await delEntry(d.dataset.del);renderDiary()}});
$("pPrem").addEventListener("click",async()=>{profile.premium=!profile.premium;await saveProfile();route()});
$("pEdit").addEventListener("click",()=>{fillForm(profile);show("start")});
$("eMood").addEventListener("click",e=>{const b=e.target.closest("[data-m]");if(!b)return;mood=+b.dataset.m;for(const x of $("eMood").children)x.setAttribute("aria-pressed",x===b)});
$("eTags").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(!b)return;const t=+b.dataset.t;tags.has(t)?tags.delete(t):tags.add(t);b.setAttribute("aria-pressed",tags.has(t))});
$("eEmo").addEventListener("click",e=>{const b=e.target.closest("[data-e]");if(!b)return;const t=+b.dataset.e;emos.has(t)?emos.delete(t):emos.add(t);b.setAttribute("aria-pressed",emos.has(t))});
$("eDate").value=ymd(new Date());$("eDate").max=ymd(new Date());
$("dForm").addEventListener("submit",async e=>{e.preventDefault();const date=$("eDate").value;if(!date||!mood){$("dErr").textContent=U("errEntry");return}$("dErr").textContent="";
 const f=forecast(profile,parseYmd(date)),id="e"+date.replace(/-/g,"")+"_"+Date.now().toString(36);
 await saveEntry({id,date,mood,emos:[...emos],emoText:$("eEmoText").value.trim(),tags:[...tags],text:$("eText").value.trim(),score:f.score,savedAt:Date.now()});
 mood=0;tags.clear();emos.clear();$("eText").value="";$("eEmoText").value="";renderDiary();analyze(id)});
document.addEventListener("click",e=>{const b=e.target.closest("[data-ai]");if(b)analyze(b.dataset.ai)});
let acItems=[],acI=-1;
function cityStat(){$("cityStat").textContent=WORLD?U("cityReady")(WORLD.length.toLocaleString(T.loc)):WORLD===false?U("cityFail"):U("cityLoading")}
function acClose(){$("cityList").hidden=true;$("fCity").setAttribute("aria-expanded","false");acI=-1}
function acRender(){const ul=$("cityList");if(!acItems.length){ul.innerHTML=nz($("fCity").value).length>=2&&WORLD?`<li class="none">${U("noCity")}</li>`:"";ul.hidden=!ul.innerHTML;return}
 ul.innerHTML=acItems.map((c,i)=>`<li role="option" id="co${i}" data-i="${i}" aria-selected="${i===acI}"><span>${esc(cname(c))}${c.cc?", "+esc(regionN(c.cc)):""}</span><small>${c.pop?U("popK")(c.pop):""}</small></li>`).join("");
 ul.hidden=false;$("fCity").setAttribute("aria-expanded","true");$("fCity").setAttribute("aria-activedescendant",acI>=0?"co"+acI:"")}
function acPick(i){const c=acItems[i];if(!c)return;selCity=c;$("fCity").value=cname(c);acClose();$("obErr").textContent=""}
$("fCity").addEventListener("input",()=>{selCity=null;acItems=searchCities($("fCity").value);acI=acItems.length?0:-1;acRender()});
$("fCity").addEventListener("keydown",e=>{if($("cityList").hidden)return;if(e.key==="ArrowDown"){acI=Math.min(acI+1,acItems.length-1);acRender();e.preventDefault()}else if(e.key==="ArrowUp"){acI=Math.max(acI-1,0);acRender();e.preventDefault()}else if(e.key==="Enter"&&acI>=0){acPick(acI);e.preventDefault()}else if(e.key==="Escape")acClose()});
$("cityList").addEventListener("mousedown",e=>{const li=e.target.closest("[data-i]");if(li){e.preventDefault();acPick(+li.dataset.i)}});
$("fCity").addEventListener("blur",()=>setTimeout(acClose,120));
(async()=>{try{const r=await fetch("cities.json");if(!r.ok)throw 0;const rd=r.body.getReader(),parts=[];let got=0;
 for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;$("cityStat").textContent=U("cityLoading")+"… "+(got/1048576).toFixed(1)+" MB"}
 const d=JSON.parse(new TextDecoder().decode(await new Blob(parts).arrayBuffer()));
 WORLD=d.c.map(x=>({en:x[0],ru:x[1]||"",cc:x[2],lat:x[3],lon:x[4],tz:d.tz[x[5]],pop:x[6]}))}catch(e){WORLD=false}cityStat()})();
window.addEventListener("hashchange",route);

(async()=>{try{if(!window.claude||!window.claude.use)return;const [d,u]=await Promise.all([window.claude.use("db"),window.claude.use("user")]);if(!d||!u)return;const id=await u.id();if(!id)return;db=d;uid=id;storeMode="cloud";liveInit(u);
 const ps=await db.doc("data/users/"+uid+"/profile").get();
 if(ps.exists){profile={...ps.data()}}else if(profile&&!ps.metadata?.fromCache){await saveProfile()}
 const es=await db.collection("data/users/"+uid+"/lists/diary").get();
 if(es.docs.length){entries=es.docs.map(s=>({...s.data()}))}else if(entries.length&&!es.metadata?.fromCache){for(const e of entries)await saveEntry(e)}
 LS.set("nb.profile",profile);LS.set("nb.entries",entries);route()}catch(e){}})();

/* the logo opens the start screen with an empty form; saved data stays until a new chart is built */
Object.assign(L.ru.ui,{obBack:"Вернуться к моему прогнозу",logoHome:"На главный экран"});Object.assign(L.en.ui,{obBack:"Back to my forecast",logoHome:"Go to the start screen"});
{const br=document.querySelector("header .brand");br.setAttribute("role","link");br.tabIndex=0;br.setAttribute("aria-label",U("logoHome"));
 const go=()=>{$("obForm").reset();$("fTime").disabled=false;selCity=null;$("obErr").textContent="";acClose();if(location.hash==="#start")route();else location.hash="start";scrollTo(0,0)};
 br.addEventListener("click",go);br.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}});
 $("obBack").addEventListener("click",()=>{location.hash="today"})}
