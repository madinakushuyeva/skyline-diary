/* wish map: opens in astrological windows (new moon + 3 days of the waxing Moon), ranked by the natal chart */
Object.assign(L.ru.ui,{
 wmH:y=>"Карта желаний на "+y,
 wmLead:"Карту собирают на растущей Луне, сразу после новолуния. Мы рассчитали окна года по вашей натальной карте: раздел откроется, когда наступит окно.",
 wmOpensIn:"Раздел откроется через",wmD:n=>plRu(n,"день","дня","дней"),wmHr:n=>plRu(n,"час","часа","часов"),wmMin:n=>plRu(n,"минута","минуты","минут"),
 wmNM:s=>"Новолуние "+s,wmUntil:d=>"окно до "+d,wmHouse:h=>"в вашем "+h+" доме",
 r11:"новолуние в 11 доме: это дом надежд и желаний",r5:"новолуние в 5 доме: радость, творчество, любовь",r2:"новолуние во 2 доме: деньги и ресурсы",rBday:"первое новолуние после дня рождения: ваш личный новый год",
 rVen:s=>"Луна "+s+": знак Венеры, желания легче обретают форму",rJupS:s=>"Луна "+s+": знак Юпитера, время расширения",rJupA:"Юпитер поддерживает новолуние",rBase:"растущая Луна: хорошее время начинать",
 wmBest:"Лучшее окно года",wmBestLeft:"Лучшее из оставшихся окон",wmBestWait:"Если хотите собрать карту в самый сильный момент, дождитесь этого окна.",wmAll:"Все окна",wmPast:"прошло",wmNow:"сейчас",wmTop:"лучшее",
 wmRemind:"Напомнить в календаре",wmRemindOk:"Файл календаря сохранён: откройте его, и напоминание появится в вашем календаре.",wmRemindErr:"Не получилось сохранить файл календаря.",
 wmDemo:"Открыть сейчас (демо)",wmDemoNote:"Демо-режим для проверки прототипа: в рабочей версии раздел ждёт окна.",wmDemoOff:"Выйти из демо",
 wmOpen:(d,s)=>"Окно открыто до "+d+". "+s+": соберите карту, пока Луна растёт.",wmClosed:d=>"Карта собрана. Добавить новые желания можно в следующее окно: "+d+".",wmClosedNo:"Карта собрана. Окна этого года прошли.",
 wmActive:d=>"Карта активирована "+d,wmAdd:"Добавить желание",wmActivate:"Активировать карту",wmWall:"Сохранить как обои",wmWallOk:"Обои сохранены: поставьте их на экран телефона, чтобы карта была перед глазами.",
 wmCount:(n,d)=>"Желаний: "+n+" · сбылось: "+d,wmMax:"На карте до 12 желаний: так каждое получает внимание.",
 wmNew:"Новое желание",wmEditH:"Изменить желание",wmSphere:"Сфера",wmText:"Желание",wmTextPh:"Например: я живу в светлой квартире у моря",wmTip:"Пишите в настоящем времени, от первого лица и без частицы «не», как будто желание уже сбылось.",
 wmNot:"Попробуйте без «не»: опишите то, что хотите получить, а не то, чего избежать.",wmNeed:"Напишите желание",wmPhoto:"Загрузить фото",wmPhotoCh:"Заменить фото",wmPhotoDel:"Убрать фото",wmPhotoErr:"Не получилось открыть фото. Попробуйте JPG или PNG.",
 wmAi:"Улучшить формулировку с ИИ",wmAiBusy:"ИИ думает…",wmPut:"Добавить на карту",wmSaveB:"Сохранить",wmCancel:"Отмена",
 wmWordPh:"Слово года",wmCenterPh:"Ваше фото",wmSun:s=>"Солнце "+s,
 wmDone:"Сбылось",wmMark:"Сбылось",wmUnmark:"Снять отметку",wmGoal:"Сделать целью",wmGoalIn:"Цель в колесе",wmGoalS:"В цели",wmGoalOk:"Желание добавлено в колесо года как цель.",wmFromWish:"Из карты желаний",wmDel:"Удалить",wmEdit:"Изменить",
 wmDrafts:"Черновик желаний",wmDraftsLead:"Пока окно не наступило, записывайте желания здесь, а в день карты перенесите их на доску.",wmDraftPh:"Желание",wmDraftAdd:"Записать",wmToMap:"На карту",wmEmptyDr:"Черновик пуст",
 wmEmpty:"Карта пока пустая. Начните с одного желания: для каждой сферы можно добавить своё.",
 wmBanOpen:d=>"Открылось окно для карты желаний: до "+d,wmBanSoon:d=>"Скоро окно для карты желаний: "+d,wmBanSub:"Лучшее время собрать карту: растущая Луна после новолуния.",wmBanBtn:"Собрать карту",wmBanBtn2:"Подробнее",
 wmWallErr:"Не получилось сохранить обои.",wmIcsT:"Skyline Diary: окно для карты желаний",wmIcsD:"Откройте Skyline Diary, раздел Планер, Карта желаний.",wmGoNow:y=>"Перейти к карте на "+y,wmPastAll:"Окна этого года уже прошли."
});
Object.assign(L.en.ui,{
 wmH:y=>"Wish map for "+y,
 wmLead:"A wish map is made on the waxing Moon, right after the new moon. We calculated this year's windows from your birth chart: the section opens when a window begins.",
 wmOpensIn:"Opens in",wmD:n=>n===1?"day":"days",wmHr:n=>n===1?"hour":"hours",wmMin:n=>n===1?"minute":"minutes",
 wmNM:s=>"New moon "+s,wmUntil:d=>"window until "+d,wmHouse:h=>"in your "+ord(h)+" house",
 r11:"new moon in the 11th house, the house of hopes and wishes",r5:"new moon in the 5th house: joy, creativity, love",r2:"new moon in the 2nd house: money and resources",rBday:"first new moon after your birthday: your personal new year",
 rVen:s=>"Moon "+s+": a Venus sign, wishes take shape more easily",rJupS:s=>"Moon "+s+": a Jupiter sign, a time of expansion",rJupA:"Jupiter supports the new moon",rBase:"waxing Moon: a good time to begin",
 wmBest:"Best window of the year",wmBestLeft:"Best of the remaining windows",wmBestWait:"For the strongest moment, wait for this window.",wmAll:"All windows",wmPast:"passed",wmNow:"now",wmTop:"best",
 wmRemind:"Add a calendar reminder",wmRemindOk:"Calendar file saved: open it and the reminder appears in your calendar.",wmRemindErr:"Could not save the calendar file.",
 wmDemo:"Open now (demo)",wmDemoNote:"Demo mode for testing the prototype: in the working version the section waits for a window.",wmDemoOff:"Leave demo",
 wmOpen:(d,s)=>"Window open until "+d+". "+s+": build your map while the Moon is waxing.",wmClosed:d=>"Your map is made. You can add new wishes in the next window: "+d+".",wmClosedNo:"Your map is made. This year's windows have passed.",
 wmActive:d=>"Map activated on "+d,wmAdd:"Add a wish",wmActivate:"Activate the map",wmWall:"Save as wallpaper",wmWallOk:"Wallpaper saved: set it on your phone to keep the map in sight.",
 wmCount:(n,d)=>"Wishes: "+n+" · come true: "+d,wmMax:"Up to 12 wishes, so each one gets attention.",
 wmNew:"New wish",wmEditH:"Edit wish",wmSphere:"Life area",wmText:"Wish",wmTextPh:"For example: I live in a bright flat by the sea",wmTip:"Write in the present tense, in the first person and without “not”, as if it has already come true.",
 wmNot:"Try it without “not”: describe what you want to have, not what to avoid.",wmNeed:"Write your wish",wmPhoto:"Upload a photo",wmPhotoCh:"Replace photo",wmPhotoDel:"Remove photo",wmPhotoErr:"Could not open the photo. Try JPG or PNG.",
 wmAi:"Improve wording with AI",wmAiBusy:"AI is thinking…",wmPut:"Add to the map",wmSaveB:"Save",wmCancel:"Cancel",
 wmWordPh:"Word of the year",wmCenterPh:"Your photo",wmSun:s=>"Sun "+s,
 wmDone:"Came true",wmMark:"Came true",wmUnmark:"Unmark",wmGoal:"Make it a goal",wmGoalIn:"Goal on the wheel",wmGoalS:"Make a goal",wmGoalOk:"Wish added to the wheel as a goal.",wmFromWish:"From the wish map",wmDel:"Delete",wmEdit:"Edit",
 wmDrafts:"Wish drafts",wmDraftsLead:"Until the window opens, jot wishes down here, then move them onto the board on map day.",wmDraftPh:"Wish",wmDraftAdd:"Save",wmToMap:"To the map",wmEmptyDr:"No drafts yet",
 wmEmpty:"The map is empty. Start with one wish: each life area can have its own.",
 wmBanOpen:d=>"The wish map window is open until "+d,wmBanSoon:d=>"Wish map window soon: "+d,wmBanSub:"The best time to build your map: the waxing Moon after the new moon.",wmBanBtn:"Build the map",wmBanBtn2:"Details",
 wmWallErr:"Could not save the wallpaper.",wmIcsT:"Skyline Diary: wish map window",wmIcsD:"Open Skyline Diary, Planner, Wish map.",wmGoNow:y=>"Go to the "+y+" map",wmPastAll:"This year's windows have passed."
});
function plRu(n,a,b,c){const m=n%100,k=n%10;return m>10&&m<20?c:k===1?a:k>=2&&k<=4?b:c}
function ord(n){return n+(n%10===1&&n!==11?"st":n%10===2&&n!==12?"nd":n%10===3&&n!==13?"rd":"th")}

/* astronomy: new moons and windows */
const nmCache={};
function newMoonsIn(a,b){const out=[];let pt=null,pe=null;for(let t=a;t<=b;t+=6*36e5){const p=positions(t),e=wrap360(p.moon-p.sun);
 if(pe!=null&&pe<0&&e>=0){let lo=pt,hi=t;for(let i=0;i<9;i++){const m=(lo+hi)/2,q=positions(m);if(wrap360(q.moon-q.sun)<0)lo=m;else hi=m}const q=positions(hi);out.push({t:hi,lon:q.sun,jup:q.jupiter})}pe=e;pt=t}return out}
function wishWins(Y){const key=natKey(profile)+"|"+Y;if(nmCache[key])return nmCache[key];
 const N=natal(profile),asc=N.asc!=null?N.asc:Math.floor(N.sun/30)*30,[,bm,bd]=profile.date.split("-").map(Number);
 const nms=newMoonsIn(new Date(Y-1,11,1).getTime(),new Date(Y,10,30,23).getTime());
 const first=new Set([Y-1,Y].map(yy=>nms.findIndex(n=>n.t>=new Date(yy,bm-1,bd).getTime())).filter(i=>i>=0));
 const wins=nms.map((n,i)=>{const h=Math.floor((((n.lon-asc)%360)+360)%360/30)+1,sg=sign(n.lon),r=[];let sc=1;
  if(h===11){sc+=3;r.push("r11")}else if(h===5){sc+=1.2;r.push("r5")}else if(h===2){sc+=.8;r.push("r2")}
  if(first.has(i)){sc+=2.2;r.push("rBday")}
  if(sg===1||sg===6){sc+=1.5;r.push("rVen")}else if(sg===8||sg===11){sc+=1.2;r.push("rJupS")}
  const d=Math.abs(wrap360(n.jup-n.lon));if(d<8||Math.abs(d-120)<6||Math.abs(d-60)<4){sc+=1;r.push("rJupA")}
  {const jd=(((n.jup-asc)%360)+360)%360;if(jd>=300&&jd<330){sc+=1.5;r.push("rJup11")}}if(0){sc+=1.5;r.push("rJup11")}
  const cd=new Date(n.t+8*36e5),cm=cd.getUTCMonth(),cdd=cd.getUTCDate(),cny=cd.getUTCFullYear()===Y&&((cm===0&&cdd>=21)||(cm===1&&cdd<=20));if(cny){sc+=2.5;r.unshift("rCny")}
  if(!r.length)r.push("rBase");return {t:n.t,e:n.t+(cny?14.8:3)*864e5,h,sg,sc,r,cny}});
 const mx=Math.max(...wins.map(w=>w.sc));wins.forEach(w=>w.rank=w.cny||w.sc>=mx-.01?3:w.sc>=1+(mx-1)*.5?2:1);
 return nmCache[key]=wins}
const whyL=w=>w.r.map(k=>{const f=U(k);return typeof f==="function"?f(T.signP[w.sg]):f});
const dFm=t=>new Date(t).toLocaleDateString(T.loc,{day:"numeric",month:"long"});
const dTm=t=>new Date(t).toLocaleString(T.loc,{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"});
const wmYearOf=t=>{const d=new Date(t);return d.getMonth()===11?d.getFullYear()+1:d.getFullYear()};

/* state */
let wmDemo=false,wmForm=null,wmMsg="",wmLit=false,wmBusy=false,wmPick=null,wmView=null,wmAnim=false;
function wmData(y){const Y=yd(y);if(!Y.wish)Y.wish={wishes:[],drafts:[],word:"",photo:"",act:0};const M=Y.wish;M.wishes=M.wishes||[];M.drafts=M.drafts||[];M.tiles=M.tiles||[];return M}
function wishYear(){const ny=new Date().getFullYear();let y=plYear;if(y===ny){const M=yd(y).wish;if(!(M&&M.wishes&&M.wishes.length)&&wishWins(y).every(w=>w.e<Date.now()))y++}return y}
function wmState(y){const now=Date.now(),W=wishWins(y),open=W.find(w=>now>=w.t&&now<w.e)||null;let next=W.find(w=>w.t>now)||null;
 if(!next&&y<=new Date().getFullYear()+1){const W2=wishWins(y+1);next=W2.find(w=>w.t>now)||null;if(next)next={...next,ny:y+1}}
 const best=W.reduce((a,b)=>b.sc>a.sc?b:a,W[0]),left=W.filter(w=>w.e>now),bestLeft=left.length?left.reduce((a,b)=>b.sc>a.sc?b:a):null;
 return {W,open,next,best,bestLeft,edit:!!open||wmDemo}}

/* images: kept apart from the plan document */
const WIMG={},imgPend={};
function imgGet(id){if(!id)return null;if(WIMG[id])return WIMG[id];try{const v=localStorage.getItem("sd.wimg."+id);if(v)return WIMG[id]=v}catch(e){}imgFetch(id);return null}
async function imgFetch(id){if(imgPend[id]||!db||!uid)return;imgPend[id]=1;try{const s=await db.doc("data/users/"+uid+"/wishimg/"+id).get();if(s.exists&&s.data().d){WIMG[id]=s.data().d;try{localStorage.setItem("sd.wimg."+id,WIMG[id])}catch(e){}if(cur==="planner"&&plTab==="wish")renderPlanner()}}catch(e){delete imgPend[id]}}
function imgPut(id,d){WIMG[id]=d;try{localStorage.setItem("sd.wimg."+id,d)}catch(e){}if(db&&uid)try{db.doc("data/users/"+uid+"/wishimg/"+id).set({d}).catch(()=>{})}catch(e){}}
function imgDel(id){if(!id)return;delete WIMG[id];try{localStorage.removeItem("sd.wimg."+id)}catch(e){}if(db&&uid)try{const r=db.doc("data/users/"+uid+"/wishimg/"+id);if(r.delete)r.delete().catch(()=>{});else r.set({d:""}).catch(()=>{})}catch(e){}}
async function compress(file,max){const url=URL.createObjectURL(file);try{const im=new Image();im.src=url;await im.decode();const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));c.getContext("2d").drawImage(im,0,0,c.width,c.height);return c.toDataURL("image/jpeg",.76)}finally{URL.revokeObjectURL(url)}}

/* pieces */
function coverSVG(w,big){let s=7;for(const ch of w.id)s=(s*31+ch.charCodeAt(0))%2147483647;const r=()=>(s=s*16807%2147483647)/2147483647,c=hCol(w.h);let st="";
 for(let i=0;i<8;i++){const x=r()*300,y=r()*180,k=.22+r()*.5;st+=`<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${k.toFixed(2)})" d="${SPD}" fill="#fff" opacity="${(.45+r()*.55).toFixed(2)}"/>`}
 return `<svg viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"${big?' xmlns="http://www.w3.org/2000/svg" width="600" height="360"':""}><defs><linearGradient id="cg${w.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#e3d8f5"/></linearGradient></defs><rect width="300" height="180" fill="url(#cg${w.id})"/><circle cx="245" cy="36" r="74" fill="#fff" opacity=".16"/><circle cx="245" cy="36" r="40" fill="#fff" opacity=".14"/>${st}<text x="20" y="162" font-family="Marcellus, Georgia, serif" font-size="70" fill="#fff" opacity=".6">${w.h}</text></svg>`}
const moonSVG=(cls)=>`<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="mg${cls}" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e6e8ef"/><stop offset="1" stop-color="#c9ccd8"/></radialGradient><clipPath id="mc${cls}"><circle cx="60" cy="60" r="44"/></clipPath></defs><circle cx="60" cy="60" r="56" fill="#fff" opacity=".35"/><circle cx="60" cy="60" r="44" fill="url(#mg${cls})"/><g clip-path="url(#mc${cls})"><circle class="msh" cx="60" cy="60" r="46" fill="#cbbfe6"/></g><circle cx="60" cy="60" r="44" fill="none" stroke="rgba(58,36,82,.15)"/></svg>`;
function cdHTML(ms){ms=Math.max(0,ms);const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);return [[d,U("wmD")(d)],[h,U("wmHr")(h)],[m,U("wmMin")(m)]].map(([n,l])=>`<div><b>${n}</b><span>${l}</span></div>`).join("")}
const dots=n=>`<span class="wm-dots" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=n?"on":""}"></i>`).join("")}</span>`;
function winRow(w,S){const now=Date.now(),past=w.e<now,on=now>=w.t&&now<w.e;
 return `<li class="${past?"past":""}${on?" on":""}${w.cny?" cny":""}"><span class="wm-wd"><b>${dFm(w.t)}${w.cny?` <span class="wm-cnyb">${U("cnyTag")}</span>`:""}</b><span class="small mute">${esc(U("wmNM")(T.signP[w.sg]))} · ${esc(U("wmHouse")(w.h))}</span></span>${dots(w.rank)}<span class="small wm-tag">${on?U("wmNow"):past?U("wmPast"):w===S.best||w===S.bestLeft?U("wmTop"):""}</span></li>`}
function draftsCard(y,S){const M=wmData(y);
 return `<div class="card wm-drafts"><h3>${U("wmDrafts")}</h3><p class="small mute">${U("wmDraftsLead")}</p>
  ${M.drafts.length?`<ul class="wm-dl">${M.drafts.map(d=>`<li><span class="pdot" style="background:${hCol(d.h)}"></span><span class="wm-dt"><b>${esc(d.text)}</b><span class="small mute">${esc(hName(d.h))}</span></span>${S.edit&&M.wishes.length<12?`<button type="button" class="btn-g sm" data-wm="todraft" data-id="${d.id}">${U("wmToMap")}</button>`:""}<button type="button" class="wm-x" data-wm="deldraft" data-id="${d.id}" aria-label="${esc(U("wmDel"))}">×</button></li>`).join("")}</ul>`:`<p class="small mute">${U("wmEmptyDr")}</p>`}
  <form class="wm-dform" id="wmDraftF"><select id="wmDH" aria-label="${esc(U("wmSphere"))}">${hOpts(plSel||11)}</select><input id="wmDT" maxlength="160" placeholder="${esc(U("wmDraftPh"))}" aria-label="${esc(U("wmDraftPh"))}"><button class="btn-p sm" type="submit">${U("wmDraftAdd")}</button></form></div>`}
const hOpts=sel=>Array.from({length:12},(_,i)=>`<option value="${i+1}"${i+1===sel?" selected":""}>${i+1}. ${esc(hName(i+1))}</option>`).join("");

/* tab */
function wishTab(){const y=wishYear(),S=wmState(y),M=wmData(y),now=Date.now();
 let h=`<div class="wm"><div class="wm-head"><div><span class="small mute up">Skyline Diary</span><h2>${U("wmH")(y)}</h2><p class="mute">${U("wmLead")}</p></div></div>`;
 if(wmMsg)h+=`<p class="wm-msg" role="status">${esc(wmMsg)}</p>`;
 const made=M.wishes.length>0||M.act;
 if(!S.edit&&!made){const nx=S.next;
  h+=`<div class="card wm-lock"><div class="wm-moonw">${moonSVG("wm-moon")}</div><div class="wm-lockt">`;
  if(nx){h+=`<span class="small mute up">${U("wmOpensIn")}</span><div class="wm-cd" id="wmCd" data-t="${nx.t}">${cdHTML(nx.t-now)}</div>
   <p class="wm-nm"><b>${esc(U("wmNM")(T.signP[nx.sg]))}</b> ${esc(U("wmHouse")(nx.h))} · ${dTm(nx.t)}, ${U("wmUntil")(dFm(nx.e))}</p>
   <ul class="wm-why">${whyL(nx).map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
   <div class="wm-btns"><button type="button" class="btn-p" data-wm="ics">${U("wmRemind")}</button><button type="button" class="btn-g" data-wm="demo">${U("wmDemo")}</button></div>`}
  else h+=`<p>${U("wmPastAll")}</p><div class="wm-btns"><button type="button" class="btn-g" data-wm="demo">${U("wmDemo")}</button></div>`;
  h+=`</div></div>${cnyCard(y,S)}<div class="wm-grid2">`;
  const nc=S.W.filter(w=>!w.cny),ncl=nc.filter(w=>w.e>now),B=(ncl.length?ncl:nc).reduce((a,b)=>!a||b.sc>a.sc?b:a,null);
  if(B)h+=`<div class="card wm-best"><span class="small mute up">${S.bestLeft&&S.bestLeft!==S.best?U("wmBestLeft"):U("wmBest")}</span><h3>${dFm(B.t)} — ${dFm(B.e)}</h3>${dots(B.rank)}<p class="small"><b>${esc(U("wmNM")(T.signP[B.sg]))}</b> ${esc(U("wmHouse")(B.h))}</p><ul class="wm-why">${whyL(B).map(t=>`<li>${esc(t)}</li>`).join("")}</ul>${nx&&B!==nx&&B.t>now?`<p class="small mute">${U("wmBestWait")}</p>`:""}</div>`;
  h+=`<div class="card"><h3>${U("wmAll")}</h3><ul class="wm-wins">${S.W.map(w=>winRow(w,S)).join("")}</ul></div></div>${chinaCard(y)}${draftsCard(y,S)}</div>`;
  return h}
 /* board */
 const st=S.open?U("wmOpen")(dTm(S.open.e),U("wmNM")(T.signP[S.open.sg])):wmDemo?U("wmDemoNote"):S.next?U("wmClosed")(dFm(S.next.t)):U("wmClosedNo");
 h+=`<div class="wm-st${S.open?" ok":wmDemo?" demo":""}"><span>${esc(st)}</span>${wmDemo&&!S.open?`<button type="button" class="btn-g sm" data-wm="demooff">${U("wmDemoOff")}</button>`:""}${!S.edit&&S.next?`<button type="button" class="btn-g sm" data-wm="ics">${U("wmRemind")}</button>`:""}</div>`;
 const dn=M.wishes.filter(w=>w.done).length;if(!M.wishes.length)wmView="edit";else if(!wmView)wmView=M.act?"mood":"edit";
 h+=`<div class="wm-vt seg" role="group" aria-label="${esc(U("wmViewL"))}"><button type="button" data-wm="view" data-v="mood" aria-pressed="${wmView==="mood"}"${M.wishes.length?"":" disabled"}>${U("wmMood")}</button><button type="button" data-wm="view" data-v="edit" aria-pressed="${wmView==="edit"}">${U("wmEditor")}</button></div>`;
 h+=`<div class="wm-bar">${S.edit?`<button type="button" class="btn-p" data-wm="add"${M.wishes.length>=12?" disabled":""}>${U("wmAdd")}</button><button type="button" class="btn-g" data-wm="pick" data-for="tile"${M.tiles.length>=8?" disabled":""}>${U("wmAddTile")}</button>`:""}${S.edit&&M.wishes.length&&!M.act?`<button type="button" class="btn-g" data-wm="act">${U("wmActivate")}</button>`:""}${M.wishes.length?`<button type="button" class="btn-g" data-wm="wall">${U("wmWall")}</button>`:""}<span class="small mute">${M.act?U("wmActive")(dFm(M.act))+" · ":""}${U("wmCount")(M.wishes.length,dn)}</span></div>`;
 if(S.edit&&M.wishes.length>=12)h+=`<p class="small mute">${U("wmMax")}</p>`;
 if(wmForm&&S.edit)h+=formHTML();
 if(wmView==="mood"){h+=moodHTML(y);wmAnim=false;h+=`<div class="wm-grid2">${draftsCard(y,S)}<div class="card"><h3>${U("wmAll")}</h3><ul class="wm-wins">${S.W.map(w=>winRow(w,S)).join("")}</ul></div></div>${chinaCard(y)}</div>`+pickHTML(y);return h}
 const N=natal(profile),ph=imgGet(M.photo);
 h+=`<div class="wm-board${wmLit&&!RM?" lit":""}"><div class="wm-center"><div class="wm-phw"><div class="wm-ring"><i></i></div><label class="wm-ph${S.edit?" ed":""}">${ph?`<img src="${ph}" alt="">`:`<span>${esc((profile.name||"·").trim()[0]||"·")}</span>`}${S.edit?`<input type="file" accept="image/*" data-wmfile="center" aria-label="${esc(U("wmCenterPh"))}">`:""}</label></div>
  <span class="small mute">${y}</span><b class="wm-name">${esc(profile.name||"")}</b>${S.edit?`<input class="wm-word" id="wmWord" maxlength="24" value="${esc(M.word||"")}" placeholder="${esc(U("wmWordPh"))}" aria-label="${esc(U("wmWordPh"))}">`:M.word?`<p class="wm-wordv">${esc(M.word)}</p>`:""}<span class="small mute">${esc(U("wmSun")(T.signP[sign(N.sun)]))}</span></div>`;
 M.wishes.forEach((w,i)=>{
  h+=`<article class="wcard${w.done?" done":""}" style="--c:${hCol(w.h)};--i:${i}"><div class="wimg">${wishPic(w)}${w.done?`<span class="wdone"><svg viewBox="-12 -12 24 24" width="14" height="14" aria-hidden="true"><path d="${SPD}" fill="currentColor"/></svg>${U("wmDone")}</span>`:""}</div>
   <div class="wbody"><span class="wsph"><span class="pdot" style="background:${hCol(w.h)}"></span>${w.h} · ${esc(hShort(w.h))}</span><p>${esc(w.text)}</p>
   <div class="wact"><button type="button" class="lnk" data-wm="done" data-id="${w.id}" aria-pressed="${!!w.done}">${w.done?U("wmUnmark"):U("wmMark")}</button>${w.goal&&yd(y).goals.some(g=>g.id===w.goal)?`<button type="button" class="lnk" data-wm="goto" data-h="${w.h}" data-y="${y}">${U("wmGoalIn")}</button>`:`<button type="button" class="lnk" data-wm="goal" data-id="${w.id}" aria-label="${esc(U("wmGoal"))}">${U("wmGoalS")}</button>`}</div></div>${S.edit?`<div class="wtools"><button type="button" class="wtool" data-wm="edit" data-id="${w.id}" aria-label="${esc(U("wmEdit"))}" title="${esc(U("wmEdit"))}"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 13.5V16h2.5l7.4-7.4-2.5-2.5zM15.7 6.8a.9.9 0 000-1.3l-1.2-1.2a.9.9 0 00-1.3 0l-1 1 2.5 2.5z" fill="currentColor"/></svg></button><button type="button" class="wtool" data-wm="del" data-id="${w.id}" aria-label="${esc(U("wmDel"))}" title="${esc(U("wmDel"))}"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5.5 5.5l9 9m0-9l-9 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>`:""}</article>`});
 M.tiles.forEach(t=>{h+=`<article class="wcard xtra${t.t==="word"?" mquote":""}"${t.t==="word"?` style="--a:${WC[t.c||0][0]};--b:${WC[t.c||0][1]};--tc:${WC[t.c||0][2]}"`:""}>${t.t==="word"?`<p>${esc(t.text)}</p>`:`<div class="wimg">${tilePic(t)}</div>`}${S.edit?`<div class="wtools"><button type="button" class="wtool" data-wm="deltile" data-id="${t.id}" aria-label="${esc(U("wmDel"))}" title="${esc(U("wmDel"))}"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5.5 5.5l9 9m0-9l-9 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>`:""}</article>`});
 if(!M.wishes.length)h+=`<div class="wm-emptyc"><p class="mute">${U("wmEmpty")}</p></div>`;
 h+=`</div><div class="wm-grid2">${draftsCard(y,S)}<div class="card"><h3>${U("wmAll")}</h3><ul class="wm-wins">${S.W.map(w=>winRow(w,S)).join("")}</ul></div></div>${chinaCard(y)}</div>`+pickHTML(y);
 return h}
function formHTML(){const f=wmForm,im=f.img||imgGet(f.imgId),pic=im?`<img src="${im}" alt="">`:f.art&&ARTK[f.art]?artSVG(f.art):coverSVG({id:f.id||"new",h:f.h});
 return `<form class="card wm-form" id="wmForm"><h3>${f.id?U("wmEditH"):U("wmNew")}</h3><div class="wm-fg"><div class="wm-fl">
  <label><span>${U("wmSphere")}</span><select id="wmH">${hOpts(f.h)}</select></label>
  <label><span>${U("wmText")}</span><textarea id="wmT" maxlength="160" rows="3" placeholder="${esc(U("wmTextPh"))}">${esc(f.text||"")}</textarea></label>
  <p class="small mute">${U("wmTip")}</p><p class="small wm-warn" id="wmWarn"${notRe().test(f.text||"")?"":" hidden"}>${U("wmNot")}</p>
  ${getSampleSync()?`<button type="button" class="btn-g sm" data-wm="ai"${wmBusy?" disabled":""}>${wmBusy?U("wmAiBusy"):U("wmAi")}</button>`:""}</div>
  <div class="wm-fp"><button type="button" class="wimg wm-pickbtn" data-wm="pick" data-for="form" aria-label="${esc(U("pkChoose"))}">${pic}<span class="wm-pickl">${U("pkChoose")}</span></button><div class="wm-btns"><button type="button" class="btn-g sm" data-wm="pick" data-for="form">${im||f.art?U("pkChange"):U("pkChoose")}</button>${im||f.art?`<button type="button" class="lnk" data-wm="nophoto">${U("wmPhotoDel")}</button>`:""}</div></div></div>
  <p class="small wm-warn" role="alert">${esc(f.err||"")}</p>
  <div class="wm-btns"><button class="btn-p" type="submit">${f.id?U("wmSaveB"):U("wmPut")}</button><button type="button" class="btn-g" data-wm="cancel">${U("wmCancel")}</button></div></form>`}
const notRe=()=>lang==="ru"?/(^|[\s,.;:!?«"(])(не|нет|без)(?=[\s,.;:!?»")]|$)/i:/\b(not|no|never|don't|doesn't|won't|without)\b/i;

/* actions */
function wmSave(){savePlan()}
async function wmIcs(y){const S=wmState(y),L2=[S.next,S.bestLeft].filter((w,i,a)=>w&&a.indexOf(w)===i&&w.t>Date.now()-864e5);if(!L2.length)return;
 const p2=n=>String(n).padStart(2,"0"),loc=d=>d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate())+"T"+p2(d.getHours())+p2(d.getMinutes())+"00",ex=s=>String(s).replace(/([,;\\])/g,"\\$1").replace(/\n/g,"\\n");
 let s="BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Skyline Diary//Wish map//EN\r\nCALSCALE:GREGORIAN\r\n";
 for(const w of L2){const st=new Date(w.t);if(st.getHours()>=10)st.setDate(st.getDate()+1);st.setHours(10,0,0,0);const en=new Date(st.getTime()+30*6e4);
  s+=`BEGIN:VEVENT\r\nUID:wish-${w.t}@skyline-diary\r\nDTSTAMP:${new Date().toISOString().replace(/[-:]/g,"").slice(0,15)}Z\r\nDTSTART:${loc(st)}\r\nDTEND:${loc(en)}\r\nSUMMARY:${ex(U("wmIcsT"))}\r\nDESCRIPTION:${ex(U("wmNM")(T.signP[w.sg])+". "+U("wmUntil")(dTm(w.e))+".\n"+whyL(w).join("\n")+"\n"+U("wmIcsD"))}\r\nBEGIN:VALARM\r\nTRIGGER:PT0M\r\nACTION:DISPLAY\r\nDESCRIPTION:${ex(U("wmIcsT"))}\r\nEND:VALARM\r\nEND:VEVENT\r\n`}
 s+="END:VCALENDAR\r\n";const blob=new Blob([s],{type:"text/calendar"}),fn="skyline-diary-wish-map.ics";
 try{if(dlNS)await dlNS.save({filename:fn,data:blob});else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)}wmMsg=U("wmRemindOk")}catch(e){wmMsg=U("wmRemindErr")}renderPlanner()}
async function wmAi(){const s0=getSampleSync(),f=wmForm;if(!s0||!f||wmBusy)return;f.text=($("wmT")||{}).value||f.text||"";f.h=+(($("wmH")||{}).value||f.h);if(!f.text.trim()){f.err=U("wmNeed");renderPlanner();return}
 wmBusy=true;f.err="";renderPlanner();
 const prompt=`Rewrite this wish for a vision board ("wish map") in ${aiLang()}. Rules: first person, present tense, as if it has already come true, positive wording with no negations, concrete and vivid, at most 110 characters, keep the person's meaning. Life area: ${hName(f.h)}. Wish: """${f.text.slice(0,300)}""". Return JSON: {"text": "..."}`;
 try{const r=await s0.json(prompt,{modelTier:"default"});if(r&&r.text)f.text=String(r.text).slice(0,160)}catch(x){f.err=aiMsg(x)}wmBusy=false;if(cur==="planner"&&plTab==="wish")renderPlanner()}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
async function loadImg(src){const im=new Image();im.src=src;await im.decode();return im}
function drawCover(x,im,X,Y,w,h){const k=Math.max(w/im.naturalWidth,h/im.naturalHeight),sw=w/k,sh=h/k;x.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)/2,sw,sh,X,Y,w,h)}
const WC=[["#eee8fb","#cbbff0","#2d1f3f"],["#e6f6f0","#bfe8d8","#1d4f43"],["#fde9f0","#f5c2d3","#5a2340"],["#fff1e8","#ffd3bd","#5a3420"],["#e9f2fd","#b9d5f4","#22385a"],["#4a3870","#7656b0","#ffffff"]];
function wishPic(w){const im=imgGet(w.img);if(im)return `<img src="${im}" alt="">`;if(w.art&&ARTK[w.art])return artSVG(w.art);return coverSVG(w)}
function tilePic(t){if(t.t==="img"){const im=imgGet(t.img);return im?`<img src="${im}" alt="">`:""}return artSVG(t.k)}
function moodTiles(y){const M=wmData(y),R=[1.25,.85,1.05,1.3,.95,1.15,.8,1.2],out=[];let ri=0;const r=()=>R[(ri++)%R.length],ex=M.tiles.slice();
 out.push({t:"main",ratio:.92});
 M.wishes.forEach((w,i)=>{out.push({t:"wish",w,ratio:r()});if(i===1&&imgGet(M.photo))out.push({t:"photo",ratio:1.2});if(i%2===0&&ex.length){const x=ex.shift();out.push({t:"x",x,ratio:x.t==="word"?.62:r()})}});
 if(M.wishes.length<2&&imgGet(M.photo))out.push({t:"photo",ratio:1.2});
 for(const x of ex)out.push({t:"x",x,ratio:x.t==="word"?.62:r()});return out}
function moodHTML(y){const M=wmData(y),N=natal(profile);let i=0;
 const tiles=moodTiles(y).map(T2=>{const st=`style="aspect-ratio:1/${T2.ratio};--i:${i++}"`;
  if(T2.t==="main")return `<div class="mt mmain" ${st}><span class="up">${y}</span><b>${esc(M.word||U("wmMoodT"))}</b><span>${esc(profile.name||"")}</span><small>${esc(U("wmSun")(T.signP[sign(N.sun)]))}</small></div>`;
  if(T2.t==="photo")return `<figure class="mt" ${st}><img src="${imgGet(M.photo)}" alt=""></figure>`;
  if(T2.t==="wish"){const w=T2.w;return `<figure class="mt${w.done?" done":""}" ${st}>${wishPic(w)}<figcaption><span>${w.h} · ${esc(hShort(w.h))}</span>${esc(w.text)}</figcaption>${w.done?`<span class="wdone"><svg viewBox="-12 -12 24 24" width="14" height="14" aria-hidden="true"><path d="${SPD}" fill="currentColor"/></svg>${U("wmDone")}</span>`:""}</figure>`}
  const x=T2.x;if(x.t==="word"){const c=WC[x.c||0];return `<div class="mt mquote" style="aspect-ratio:1/${T2.ratio};--i:${i-1};--a:${c[0]};--b:${c[1]};--tc:${c[2]}"><p>${esc(x.text)}</p></div>`}
  return `<figure class="mt" ${st}>${tilePic(x)}</figure>`}).join("");
 return `<div class="wm-mood${wmAnim&&!RM?" in":""}">${tiles}</div>`}
function pickHTML(y){if(!wmPick)return "";const P=wmPick,M=wmData(y),h0=P.for==="form"&&wmForm?wmForm.h:0,tabs=[["gal",U("pkGal")],["up",U("pkUp")]].concat(P.for==="tile"?[["word",U("pkWord")]]:[]);
 const g=a=>`<button type="button" class="wm-gi" data-wm="pkart" data-k="${a.k}" aria-label="${esc(lang==="ru"?a.ru:a.en)}">${artSVG(a.k)}<span>${esc(lang==="ru"?a.ru:a.en)}</span></button>`;
 let body="";
 if(P.tab==="gal"){const mine=h0?ART.filter(a=>a.h===h0):[],rest=ART.filter(a=>!mine.includes(a));
  body=(mine.length?`<h4>${esc(U("pkFor")(hName(h0)))}</h4><div class="wm-gal">${mine.map(g).join("")}</div><h4>${U("pkAll")}</h4>`:"")+`<div class="wm-gal">${rest.map(g).join("")}</div>`}
 else if(P.tab==="up")body=`<label class="wm-drop"><svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${U("pkUpB")}</b><span class="small mute">${U("pkUpS")}</span><input type="file" accept="image/*" data-wmfile="pick"></label>`;
 else body=`<form id="wmWordF" class="wm-wordf"><label><span>${U("pkWordL")}</span><input id="wmWT" maxlength="60" value="${esc(P.text||"")}" placeholder="${esc(U("pkWordPh"))}"></label><div class="wm-sw" role="group" aria-label="${esc(U("pkColor"))}">${WC.map((c,i)=>`<button type="button" class="wm-swb" data-wm="pkc" data-c="${i}" aria-pressed="${(P.c||0)===i}" aria-label="${i+1}" style="background:linear-gradient(135deg,${c[0]},${c[1]})"></button>`).join("")}</div><div class="mt mquote wm-wprev" style="--a:${WC[P.c||0][0]};--b:${WC[P.c||0][1]};--tc:${WC[P.c||0][2]}"><p>${esc(P.text||U("pkWordPh"))}</p></div><button class="btn-p" type="submit">${U("pkAddBoard")}</button></form>`;
 return `<div class="wm-pick" id="wmPick"><div class="wm-sheet" id="wmPickBox" role="dialog" aria-modal="true" aria-label="${esc(P.for==="form"?U("pkChoose"):U("wmAddTile"))}" tabindex="-1"><div class="wm-shh"><h3>${P.for==="form"?U("pkChoose"):U("wmAddTile")}</h3><button type="button" class="wm-x" data-wm="pkclose" aria-label="${esc(U("wmCancel"))}">×</button></div>
  <div class="seg wm-pkt">${tabs.map(([k,t])=>`<button type="button" data-wm="pktab" data-t="${k}" aria-pressed="${P.tab===k}">${t}</button>`).join("")}</div>${P.err?`<p class="small wm-warn" role="alert">${esc(P.err)}</p>`:""}<div class="wm-pkb">${body}</div></div></div>`}
function svgSrc(s){return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s)}
async function wmWallpaper(y){const M=wmData(y),N=natal(profile),c=document.createElement("canvas");c.width=1080;c.height=1920;const x=c.getContext("2d");
 const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,"#fbf9fe");g.addColorStop(.55,"#efe7fa");g.addColorStop(1,"#e4f3ee");x.fillStyle=g;x.fillRect(0,0,1080,1920);
 x.textAlign="center";x.fillStyle="#7656b0";x.font="600 28px Manrope, sans-serif";x.fillText("skyline diary",540,104);x.fillStyle="#2d1f3f";x.font="62px Marcellus, serif";x.fillText(U("wmH")(y),540,182);
 const tiles=moodTiles(y),X0=44,W=992,top=236,H=1610,gap=14,cols=tiles.length<=3?2:3;
 const lay=cw=>{const hs=Array(cols).fill(0),out=[];for(const t of tiles){const ci=hs.indexOf(Math.min(...hs)),h=cw*t.ratio;out.push({t,ci,y:hs[ci],h});hs[ci]+=h+gap}return {out,maxH:Math.max(...hs)-gap}};
 let cw=(W-gap*(cols-1))/cols,L2=lay(cw);for(let k=0;k<4&&L2.maxH>H;k++){cw*=H/L2.maxH*.995;L2=lay(cw)}
 const ox=X0+(W-(cw*cols+gap*(cols-1)))/2,oy=top+Math.max(0,(H-L2.maxH)/2);
 for(const {t,ci,y:ty,h} of L2.out){const X=ox+ci*(cw+gap),Y=oy+ty;
  x.save();x.shadowColor="rgba(58,36,82,.14)";x.shadowBlur=22;x.shadowOffsetY=6;x.fillStyle="#fff";rr(x,X,Y,cw,h,22);x.fill();x.restore();
  x.save();rr(x,X,Y,cw,h,22);x.clip();
  const word=(bg,text,font,lines,col)=>{const gg=x.createLinearGradient(X,Y,X+cw,Y+h);gg.addColorStop(0,bg[0]);gg.addColorStop(1,bg[1]);x.fillStyle=gg;x.fillRect(X,Y,cw,h);x.fillStyle=col};
  if(t.t==="main"){word(["#eee8fb","#d9cdf2"],0,0,0,"#2d1f3f");x.textAlign="center";x.fillStyle="#6c5d80";x.font="600 20px Manrope, sans-serif";x.fillText(String(y),X+cw/2,Y+h*.3);x.fillStyle="#2d1f3f";let fs=Math.min(64,cw*.2);x.font=fs+"px Marcellus, serif";const wl=wrapText(x,M.word||U("wmMoodT"),cw-40).slice(0,2);wl.forEach((s,j)=>x.fillText(s,X+cw/2,Y+h*.52+j*fs*1.05-(wl.length-1)*fs*.5));x.font="600 22px Manrope, sans-serif";x.fillText(profile.name||"",X+cw/2,Y+h*.74);x.fillStyle="#6c5d80";x.font="500 18px Manrope, sans-serif";x.fillText(U("wmSun")(T.signP[sign(N.sun)]),X+cw/2,Y+h*.84)}
  else if(t.t==="x"&&t.x.t==="word"){const cc=WC[t.x.c||0];word([cc[0],cc[1]],0,0,0,cc[2]);x.textAlign="center";x.fillStyle=cc[2];const fs=Math.min(46,cw*.14);x.font=fs+"px Marcellus, serif";const wl=wrapText(x,t.x.text,cw-44).slice(0,4);wl.forEach((s,j)=>x.fillText(s,X+cw/2,Y+h/2+fs*.35+(j-(wl.length-1)/2)*fs*1.15))}
  else{let src;if(t.t==="photo")src=imgGet(M.photo);else if(t.t==="wish"){const w=t.w;src=imgGet(w.img)||svgSrc(w.art&&ARTK[w.art]?artSVG(w.art,{xml:1}):coverSVG(w,1))}else src=t.x.t==="img"?imgGet(t.x.img):svgSrc(artSVG(t.x.k,{xml:1}));
   try{if(src)drawCover(x,await loadImg(src),X,Y,cw,h)}catch(e){x.fillStyle="#e3d8f5";x.fillRect(X,Y,cw,h)}
   if(t.t==="wish"){const w=t.w,fs=Math.max(18,Math.min(24,cw*.075));x.font="600 "+fs+"px Manrope, sans-serif";const wl=wrapText(x,w.text,cw-36).slice(0,3),bh=36+wl.length*fs*1.25+22;
    const gg=x.createLinearGradient(0,Y+h-bh-70,0,Y+h);gg.addColorStop(0,"rgba(45,31,63,0)");gg.addColorStop(.4,"rgba(45,31,63,.42)");gg.addColorStop(1,"rgba(45,31,63,.78)");x.fillStyle=gg;x.fillRect(X,Y+h-bh-70,cw,bh+70);x.shadowColor="rgba(0,0,0,.25)";x.shadowBlur=6;
    x.textAlign="left";x.fillStyle="rgba(255,255,255,.85)";x.font="700 15px Manrope, sans-serif";x.fillText((w.h+" · "+hShort(w.h)).toUpperCase(),X+18,Y+h-bh+24);x.fillStyle="#fff";x.font="600 "+fs+"px Manrope, sans-serif";wl.forEach((s,j)=>x.fillText(s,X+18,Y+h-bh+30+(j+1)*fs*1.25));
    x.shadowBlur=0;if(w.done){x.fillStyle="rgba(255,255,255,.92)";rr(x,X+cw-140,Y+12,126,34,17);x.fill();x.fillStyle="#2d1f3f";x.font="700 16px Manrope, sans-serif";x.textAlign="center";x.fillText(U("wmDone"),X+cw-77,Y+35)}}}
  x.restore()}
 x.textAlign="center";x.fillStyle="#6c5d80";x.font="500 22px Manrope, sans-serif";x.fillText(M.act?U("wmActive")(dFm(M.act)):"",540,1884);
 const blob=await new Promise(r=>c.toBlob(r,"image/png"));const fn="skyline-diary-wish-map-"+y+".png";
 if(dlNS)await dlNS.save({filename:fn,data:blob});else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3)}}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&wmPick&&cur==="planner"){wmPick=null;renderPlanner()}});
PV.addEventListener("click",e=>{if(e.target.id==="wmPick"){wmPick=null;renderPlanner()}});
PV.addEventListener("input",e=>{if(e.target.id==="wmWT"&&wmPick){wmPick.text=e.target.value;const pv=document.querySelector(".wm-wprev p");if(pv)pv.textContent=e.target.value||U("pkWordPh")}});
Object.assign(L.ru.ui,{wmViewL:"Вид карты",wmMood:"Мудборд",wmEditor:"Редактор",wmAddTile:"Картинка или слово",wmMoodT:"Мой год",pkChoose:"Выбрать картинку",pkChange:"Сменить картинку",pkGal:"Галерея",pkUp:"Своё фото",pkWord:"Слово",pkFor:n=>"Для сферы «"+n+"»",pkAll:"Вся галерея",pkUpB:"Загрузить фото с устройства",pkUpS:"JPG или PNG, можно снимок экрана",pkWordL:"Слово или фраза",pkWordPh:"Например: я в потоке",pkColor:"Цвет",pkAddBoard:"Добавить на доску",pkNeedWord:"Напишите слово или фразу"});
Object.assign(L.en.ui,{wmViewL:"Map view",wmMood:"Moodboard",wmEditor:"Editor",wmAddTile:"Image or word",wmMoodT:"My year",pkChoose:"Choose an image",pkChange:"Change image",pkGal:"Gallery",pkUp:"Your photo",pkWord:"Word",pkFor:n=>"For “"+n+"”",pkAll:"Full gallery",pkUpB:"Upload a photo from your device",pkUpS:"JPG or PNG, a screenshot works too",pkWordL:"Word or phrase",pkWordPh:"For example: I am in flow",pkColor:"Colour",pkAddBoard:"Add to the board",pkNeedWord:"Write a word or phrase"});
PV.addEventListener("click",async e=>{const b=e.target.closest("[data-wm]");if(!b||plTab!=="wish")return;const a=b.dataset.wm,y=wishYear(),M=wmData(y),id=b.dataset.id;wmMsg="";
 if(a==="demo"){wmDemo=true;renderPlanner();return}
 if(a==="view"){wmView=b.dataset.v;wmAnim=wmView==="mood";wmForm=null;renderPlanner();return}
 if(a==="pick"){if(wmForm){wmForm.text=($("wmT")||{}).value??wmForm.text;wmForm.h=+(($("wmH")||{}).value||wmForm.h)}wmPick={for:b.dataset.for,tab:"gal",c:0};renderPlanner();setTimeout(()=>$("wmPickBox")?.focus(),20);return}
 if(a==="pkclose"){wmPick=null;renderPlanner();return}
 if(a==="pktab"&&wmPick){wmPick.tab=b.dataset.t;renderPlanner();setTimeout(()=>$("wmPickBox")?.focus(),20);return}
 if(a==="pkc"&&wmPick){wmPick.c=+b.dataset.c;const v=($("wmWT")||{}).value;wmPick.text=v;renderPlanner();setTimeout(()=>$("wmWT")?.focus(),20);return}
 if(a==="pkart"&&wmPick){const k=b.dataset.k;if(wmPick.for==="form"&&wmForm){wmForm.art=k;wmForm.img="";wmForm.dropImg=true}else{M.tiles.push({id:nid(),t:"art",k});wmSave()}wmPick=null;renderPlanner();return}
 if(a==="deltile"){const t=M.tiles.find(t=>t.id===id);if(t){if(t.img)imgDel(t.img);M.tiles=M.tiles.filter(x=>x!==t);wmSave();renderPlanner()}return}
 if(a==="demooff"){wmDemo=false;wmForm=null;renderPlanner();return}
 if(a==="ics"){wmIcs(y);return}
 if(a==="add"){wmForm={h:plSel||11,text:""};renderPlanner();setTimeout(()=>{const f=$("wmForm");if(f){f.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"});$("wmT").focus({preventScroll:true})}},30);return}
 if(a==="cancel"){wmForm=null;renderPlanner();return}
 if(a==="ai"){wmAi();return}
 if(a==="nophoto"&&wmForm){wmForm.img="";wmForm.imgId="";wmForm.art="";wmForm.dropImg=true;renderPlanner();return}
 if(a==="edit"){const w=M.wishes.find(w=>w.id===id);if(w){wmForm={id:w.id,h:w.h,text:w.text,imgId:w.img||"",art:w.art||""};renderPlanner();setTimeout(()=>$("wmForm")?.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"}),30)}return}
 if(a==="del"){const i=M.wishes.findIndex(w=>w.id===id);if(i>=0){imgDel(M.wishes[i].img);M.wishes.splice(i,1);wmSave();renderPlanner()}return}
 if(a==="done"){const w=M.wishes.find(w=>w.id===id);if(w){w.done=!w.done;w.doneAt=w.done?Date.now():0;wmSave();renderPlanner()}return}
 if(a==="goal"){const w=M.wishes.find(w=>w.id===id);if(w){const g={id:nid(),h:w.h,kind:"goal",title:w.text,note:U("wmFromWish"),steps:[],due:"",done:false,createdAt:Date.now(),wish:w.id};yd(y).goals.push(g);w.goal=g.id;wmSave();wmMsg=U("wmGoalOk");renderPlanner()}return}
 if(a==="goto"){plYear=+b.dataset.y;plTab="wheel";selectHouse(+b.dataset.h);window.scrollTo({top:0,behavior:RM?"auto":"smooth"});return}
 if(a==="act"){M.act=Date.now();const S=wmState(y);M.win=S.open?S.open.t:0;wmLit=true;wmSave();renderPlanner();setTimeout(()=>{wmLit=false},2600);return}
 if(a==="wall"){b.disabled=true;try{await wmWallpaper(y);wmMsg=U("wmWallOk")}catch(x){wmMsg=U("wmWallErr")}renderPlanner();return}
 if(a==="deldraft"){M.drafts=M.drafts.filter(d=>d.id!==id);wmSave();renderPlanner();return}
 if(a==="todraft"){const d=M.drafts.find(d=>d.id===id);if(d){wmForm={h:d.h,text:d.text,draft:d.id};renderPlanner();setTimeout(()=>$("wmForm")?.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"}),30)}return}
});
PV.addEventListener("input",e=>{if(plTab!=="wish")return;const t=e.target;
 if(t.id==="wmT"&&wmForm){wmForm.text=t.value;const w=$("wmWarn");if(w)w.hidden=!notRe().test(t.value)}
 if(t.id==="wmWord"){const M=wmData(wishYear());M.word=t.value.slice(0,24);clearTimeout(wmWordT);wmWordT=setTimeout(wmSave,500)}});
let wmWordT=null;
PV.addEventListener("change",async e=>{if(plTab!=="wish")return;const t=e.target;
 if(t.id==="wmH"&&wmForm){wmForm.h=+t.value;wmForm.text=$("wmT").value;renderPlanner();return}
 if(t.dataset&&t.dataset.wmfile){const f=t.files&&t.files[0];if(!f)return;
  try{if(t.dataset.wmfile==="center"){const d=await compress(f,420),M=wmData(wishYear()),id="p"+nid();imgDel(M.photo);imgPut(id,d);M.photo=id;wmSave()}
   else if(t.dataset.wmfile==="pick"&&wmPick){const d=await compress(f,900);if(wmPick.for==="form"&&wmForm){wmForm.img=d;wmForm.art="";wmForm.dropImg=false;wmForm.err=""}else{const M=wmData(wishYear()),iid="t"+nid();imgPut(iid,d);M.tiles.push({id:nid(),t:"img",img:iid});wmSave()}wmPick=null}
   else if(wmForm){wmForm.text=($("wmT")||{}).value||wmForm.text;wmForm.img=await compress(f,900);wmForm.art="";wmForm.dropImg=false;wmForm.err=""}}
  catch(x){if(wmPick)wmPick.err=U("wmPhotoErr");else if(wmForm)wmForm.err=U("wmPhotoErr");else wmMsg=U("wmPhotoErr")}renderPlanner()}});
PV.addEventListener("submit",e=>{if(plTab!=="wish")return;const y=wishYear(),M=wmData(y);
 if(e.target.id==="wmWordF"&&wmPick){e.stopImmediatePropagation();e.preventDefault();const t=$("wmWT").value.trim();if(!t){wmPick.err=U("pkNeedWord");renderPlanner();return}M.tiles.push({id:nid(),t:"word",text:t.slice(0,60),c:wmPick.c||0});wmPick=null;wmSave();renderPlanner();return}
 if(e.target.id==="wmDraftF"){e.stopImmediatePropagation();e.preventDefault();const t=$("wmDT").value.trim();if(!t)return;M.drafts.push({id:nid(),h:+$("wmDH").value,text:t.slice(0,160)});wmSave();renderPlanner();setTimeout(()=>$("wmDT")?.focus(),0);return}
 if(e.target.id==="wmForm"&&wmForm){e.stopImmediatePropagation();e.preventDefault();const f=wmForm,text=$("wmT").value.trim(),h=+$("wmH").value;if(!text){f.err=U("wmNeed");f.text="";renderPlanner();return}
  let w=f.id?M.wishes.find(w=>w.id===f.id):null;if(!w){if(M.wishes.length>=12)return;w={id:nid(),createdAt:Date.now()};M.wishes.push(w)}
  w.h=h;w.text=text.slice(0,160);
  if(f.img){const iid="w"+nid();imgDel(w.img);imgPut(iid,f.img);w.img=iid;w.art=""}else{if(f.dropImg){imgDel(w.img);w.img=""}w.art=f.art||""}
  if(f.draft)M.drafts=M.drafts.filter(d=>d.id!==f.draft);
  wmForm=null;wmSave();renderPlanner()}},true);
function wishBind(){document.documentElement.classList.toggle("wm-noscroll",!!wmPick);const el=$("wmCd");if(el)el.innerHTML=cdHTML(+el.dataset.t-Date.now())}

/* reminders inside the app: banner on Today and a dot on the planner link */
function wmNowInfo(){if(!profile||!profile.date)return null;const now=Date.now(),ny=new Date().getFullYear();
 for(const y of [ny,ny+1]){for(const w of wishWins(y)){if(now>=w.t&&now<w.e)return {w,y,open:true};if(w.t>now&&w.t-now<2*864e5)return {w,y,open:false}}}return null}
function wishBanner(){const nav=document.querySelector('nav a[href="#planner"]'),I=wmNowInfo(),M=I?yd(I.y).wish:null,show2=I&&!(M&&M.act&&I.open&&M.win===I.w.t);
 if(nav)nav.classList.toggle("wm-on",!!(show2&&I.open));
 const sec=$("v-today");if(!sec)return;let el=$("wmBan");
 if(!show2){if(el)el.remove();return}
 const html=`<div class="card wm-ban">${moonSVG("wm-bmoon")}<div class="wm-bt"><b>${I.open?U("wmBanOpen")(dTm(I.w.e)):U("wmBanSoon")(dTm(I.w.t))}</b><span class="small mute">${esc(U("wmNM")(T.signP[I.w.sg]))} ${esc(U("wmHouse")(I.w.h))}. ${U("wmBanSub")}</span></div><a class="btn-p sm" href="#planner" data-wmgo="${I.y}">${I.open?U("wmBanBtn"):U("wmBanBtn2")}</a></div>`;
 if(!el){el=document.createElement("div");el.id="wmBan";el.className="wrap wm-banw";sec.insertBefore(el,sec.firstChild);el.addEventListener("click",e=>{const a=e.target.closest("[data-wmgo]");if(a){plYear=+a.dataset.wmgo;plTab="wish";plSel=0}})}
 el.innerHTML=html}
const _showW=show;show=function(v){if(v!=="planner"){wmPick=null;document.documentElement.classList.remove("wm-noscroll")}_showW(v);try{wishBanner()}catch(e){}};
setInterval(()=>{try{wishBanner()}catch(e){}if(cur==="planner"&&plTab==="wish"){const el=$("wmCd");if(el){const left=+el.dataset.t-Date.now();if(left<=0)renderPlanner();else el.innerHTML=cdHTML(left)}}},30000);
