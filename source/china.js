/* Chinese astrology: animal and element of a year, Chinese New Year (new moon between Jan 21 and Feb 20, China time) */
Object.assign(L.ru.ui,{
 czAn:["Крыса","Бык","Тигр","Кролик","Дракон","Змея","Лошадь","Коза","Обезьяна","Петух","Собака","Свинья"],
 czAnG:["Крысы","Быка","Тигра","Кролика","Дракона","Змеи","Лошади","Козы","Обезьяны","Петуха","Собаки","Свиньи"],
 czElF:["Деревянная","Огненная","Земляная","Металлическая","Водяная"],czElM:["Деревянный","Огненный","Земляной","Металлический","Водяной"],
 czElGF:["Деревянной","Огненной","Земляной","Металлической","Водяной"],czElGM:["Деревянного","Огненного","Земляного","Металлического","Водяного"],
 czEl:["Дерево","Огонь","Земля","Металл","Вода"],czCol:["зелёный","красный","жёлтый и бежевый","белый, серебро и золото","синий и чёрный"],
 czTheme:["находчивость, деньги и новые возможности","труд, стабильность и долгие проекты","смелость, перемены и лидерство","дом, дипломатия, мягкость и уют","амбиции, удача и большие начинания","мудрость, интуиция и глубокие перемены","движение, свобода и путешествия","творчество, красота, забота и дом","изобретательность, учёба и гибкость","порядок, точность и признание","верность, справедливость и близкие люди","изобилие, удовольствие и щедрость"],
 czH:"Китайский гороскоп",czYear:(y,n)=>y+": год "+n,czStart:(d,yy)=>"Начинается "+d+" с новолуния, год "+yy+".",czYin:"инь",czYang:"ян",czYou:"Вы",czYr:"Год",
 czFavor:(n,t)=>"Год "+n+" благоволит: "+t+".",czSpheres:"Сферы, которые поддерживает год",czTip:(a,b)=>"Для карты желаний: добавьте цвета стихии года ("+a+") и вашей стихии ("+b+").",
 czRelS:["ваш год","противостояние","гармония","тайные друзья","лёгкое трение","нейтрально"],
 czRel:["Это ваш год, бэньмин нянь. По традиции он просит осторожности: меньше рискованных шагов, больше внутренней работы. На удачу носят красное.","Ваш знак в противостоянии со знаком года: возможны резкие перемены. Хорошее время осознанно менять то, что давно просится, но без резких решений.","Ваш знак в гармоничном треугольнике со знаком года: энергия года на вашей стороне, смело загадывайте большое.","Ваш знак и знак года — тайные друзья: поддержка придёт через людей и связи.","Между вашим знаком и знаком года лёгкое трение: держите договорённости и не обижайтесь по мелочам.","Отношение вашего знака и знака года нейтральное: всё решают ваши шаги."],
 czElR:[(a,b)=>"Стихии совпадают ("+a+"): год усиливает ваши качества, и сильные, и слабые.",(a,b)=>"Стихия года ("+b+") питает вашу ("+a+"): сил и поддержки больше обычного.",(a,b)=>"Ваша стихия ("+a+") питает стихию года ("+b+"): вы много отдаёте, берегите ресурс.",(a,b)=>"Стихия года ("+b+") сдерживает вашу ("+a+"): важны дисциплина и отдых.",(a,b)=>"Ваша стихия ("+a+") управляет стихией года ("+b+"): результат придёт через усилие."],
 czMini:(n,d,r)=>"Китайский год: "+n+", с "+d+". Для вас: "+r+".",
 cnyTag:"Китайский Новый год",cnyH:"Особое окно года",cnyT:(d,n)=>"Китайский Новый год, "+d+": начинается год "+n,cnyLead:d=>"По восточной традиции желания загадывают в первые 15 дней нового года, до Праздника фонарей. Окно открыто до "+d+".",
 rCny:"Китайский Новый год: по восточной традиции самое сильное время, чтобы собрать карту",rJup11:"Юпитер идёт по вашему 11 дому, дому желаний"
});
Object.assign(L.en.ui,{
 czAn:["Rat","Ox","Tiger","Rabbit","Dragon","Snake","Horse","Goat","Monkey","Rooster","Dog","Pig"],
 czEl:["Wood","Fire","Earth","Metal","Water"],czCol:["green","red","yellow and beige","white, silver and gold","blue and black"],
 czTheme:["resourcefulness, money and new chances","work, stability and long projects","courage, change and leadership","home, diplomacy, softness and comfort","ambition, luck and big beginnings","wisdom, intuition and deep change","movement, freedom and travel","creativity, beauty, care and home","ingenuity, learning and flexibility","order, precision and recognition","loyalty, fairness and close people","abundance, pleasure and generosity"],
 czH:"Chinese horoscope",czYear:(y,n)=>y+": the year of the "+n,czStart:(d,yy)=>"Starts on "+d+" with the new moon, a "+yy+" year.",czYin:"yin",czYang:"yang",czYou:"You",czYr:"Year",
 czFavor:(n,t)=>"The year of the "+n+" favours "+t+".",czSpheres:"Life areas the year supports",czTip:(a,b)=>"For your wish map: add the colours of the year's element ("+a+") and of yours ("+b+").",
 czRelS:["your year","clash","harmony","secret friends","slight friction","neutral"],
 czRel:["This is your own year, ben ming nian. Tradition asks for care: fewer risky moves, more inner work. Red is worn for luck.","Your sign clashes with the year's sign: sudden changes are possible. A good time to consciously change what has long needed it, without rash decisions.","Your sign is in a harmonious trine with the year's sign: the year's energy is on your side, wish big.","Your sign and the year's sign are secret friends: support comes through people and connections.","There is slight friction between your sign and the year's: keep agreements and let small things go.","Your sign and the year's sign are neutral to each other: your own steps decide."],
 czElR:[(a,b)=>"Same element ("+a+"): the year amplifies your traits, strong and weak.",(a,b)=>"The year's element ("+b+") feeds yours ("+a+"): more energy and support than usual.",(a,b)=>"Your element ("+a+") feeds the year's ("+b+"): you give a lot, so protect your resources.",(a,b)=>"The year's element ("+b+") restrains yours ("+a+"): discipline and rest matter.",(a,b)=>"Your element ("+a+") governs the year's ("+b+"): results come through effort."],
 czMini:(n,d,r)=>"Chinese year: "+n+", from "+d+". For you: "+r+".",
 cnyTag:"Chinese New Year",cnyH:"The special window of the year",cnyT:(d,n)=>"Chinese New Year, "+d+": the year of the "+n+" begins",cnyLead:d=>"In Eastern tradition wishes are made during the first 15 days of the new year, until the Lantern Festival. The window is open until "+d+".",
 rCny:"Chinese New Year: in Eastern tradition the strongest time to build a wish map",rJup11:"Jupiter is moving through your 11th house, the house of wishes"
});
const CZ_CH="鼠牛虎兔龍蛇馬羊猴雞狗豬",CZ_EL="木火土金水",CZ_FEM=[1,0,0,0,0,1,1,1,1,0,1,1],CZ_H=[[2,3,8],[2,6,10],[1,9,10],[4,7,12],[10,1,9],[8,12,3],[9,1,10],[5,4,12],[3,10,2],[6,10,2],[7,11,4],[5,2,12]];
const czAni=y=>(((y-4)%12)+12)%12,czEl=y=>Math.floor(((((y-4)%10)+10)%10)/2),czYang=y=>((((y-4)%10)+10)%10)%2===0;
const cnyC={};
function cnyOf(y){if(cnyC[y]!=null)return cnyC[y];const n=newMoonsIn(Date.UTC(y,0,19),Date.UTC(y,1,22)).find(n=>{const d=new Date(n.t+8*36e5),m=d.getUTCMonth(),dd=d.getUTCDate();return (m===0&&dd>=21)||(m===1&&dd<=20)});return cnyC[y]=n?n.t:Date.UTC(y,1,1)}
const czDay=t=>{const d=new Date(t+8*36e5);return d.getUTCFullYear()+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+String(d.getUTCDate()).padStart(2,"0")};
function czBirthYear(){const y=+profile.date.slice(0,4);return profile.date<czDay(cnyOf(y))?y-1:y}
function czName(y,gen){const a=czAni(y),e=czEl(y);if(lang!=="ru")return U("czEl")[e]+" "+U("czAn")[a];const f=CZ_FEM[a];return gen?(f?U("czElGF"):U("czElGM"))[e]+" "+U("czAnG")[a]:(f?U("czElF"):U("czElM"))[e]+" "+U("czAn")[a]}
function czRelIdx(a,b){if(a===b)return 0;const d=((a-b)%12+12)%12;if(d===6)return 1;if(d%4===0)return 2;const s=(a+b)%12;if(s===1)return 3;if(s===7)return 4;return 5}
function czElIdx(me,yr){if(me===yr)return 0;if((yr+1)%5===me)return 1;if((me+1)%5===yr)return 2;if((yr+2)%5===me)return 3;return 4}
const czDate=t=>new Date(t).toLocaleDateString(T.loc,{day:"numeric",month:"long"});
const seal=(y,cls)=>`<span class="cz-seal ${cls||""}" aria-hidden="true"><b>${CZ_CH[czAni(y)]}</b><i>${CZ_EL[czEl(y)]}</i></span>`;
function chinaCard(y){const by=czBirthYear(),r=czRelIdx(czAni(by),czAni(y)),er=czElIdx(czEl(by),czEl(y)),el=U("czEl");
 return `<div class="card cz"><span class="small mute up">${U("czH")}</span><h3>${esc(U("czYear")(y,lang==="ru"?czName(y,1):czName(y)))}</h3><p class="small mute">${esc(U("czStart")(czDate(cnyOf(y)),czYang(y)?U("czYang"):U("czYin")))}</p>
  <div class="cz-pair"><div class="cz-s">${seal(by)}<span><span class="small mute">${U("czYou")}</span><b>${esc(czName(by))}</b><span class="small mute">${czYang(by)?U("czYang"):U("czYin")} · ${by}</span></span></div><span class="cz-rel r${r}">${esc(U("czRelS")[r])}</span><div class="cz-s">${seal(y,"yr")}<span><span class="small mute">${U("czYr")}</span><b>${esc(czName(y))}</b><span class="small mute">${czYang(y)?U("czYang"):U("czYin")} · ${y}</span></span></div></div>
  <p>${esc(U("czFavor")(lang==="ru"?U("czAnG")[czAni(y)]:U("czAn")[czAni(y)],U("czTheme")[czAni(y)]))}</p><p>${esc(U("czRel")[r])}</p><p>${esc(U("czElR")[er](el[czEl(by)],el[czEl(y)]))}</p>
  <h5>${U("czSpheres")}</h5><div class="chips">${CZ_H[czAni(y)].map(h=>`<span class="pill"><span class="pdot" style="background:${hCol(h)}"></span>${esc(hName(h))}</span>`).join("")}</div>
  <p class="small cz-tip">${esc(U("czTip")(U("czCol")[czEl(y)],U("czCol")[czEl(by)]))}</p></div>`}
function chinaMini(y){const by=czBirthYear(),r=czRelIdx(czAni(by),czAni(y));return `<p class="cz-mini">${seal(y,"sm")}<span>${esc(U("czMini")(czName(y),czDate(cnyOf(y)),U("czRelS")[r]))}</span></p>`}
function cnyCard(y,S){const now=Date.now(),w=S.W.find(w=>w.cny&&w.e>now);if(!w)return "";const on=now>=w.t;
 return `<div class="card wm-cny-card"><div class="wm-cny-s">${seal(y,"big")}</div><div><span class="small up">${U("cnyH")}${on?" · "+U("wmNow"):""}</span><h3>${esc(U("cnyT")(dFm(w.t),lang==="ru"?czName(y,1):czName(y)))}</h3><p>${esc(U("cnyLead")(dFm(w.e)))}</p><ul class="wm-why">${whyL(w).map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div></div>`}
