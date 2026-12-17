// Any-language translation of the interface through AI. English stays the base language:
// while a translation is on, lang==="en" for all logic and only the string table T is swapped.
const XLS=[["es","Español","Spanish"],["de","Deutsch","German"],["fr","Français","French"],["it","Italiano","Italian"],["pt-BR","Português","Portuguese"],["tr","Türkçe","Turkish"],["pl","Polski","Polish"],["uk","Українська","Ukrainian"],["nl","Nederlands","Dutch"],["sv","Svenska","Swedish"],["cs","Čeština","Czech"],["ro","Română","Romanian"],["el","Ελληνικά","Greek"],["he","עברית","Hebrew"],["ar","العربية","Arabic"],["fa","فارسی","Persian"],["hi","हिन्दी","Hindi"],["id","Bahasa Indonesia","Indonesian"],["vi","Tiếng Việt","Vietnamese"],["th","ไทย","Thai"],["zh-CN","简体中文","Simplified Chinese"],["zh-TW","繁體中文","Traditional Chinese"],["ja","日本語","Japanese"],["ko","한국어","Korean"],["kk","Қазақша","Kazakh"],["ka","ქართული","Georgian"],["hy","Հայերեն","Armenian"],["az","Azərbaycanca","Azerbaijani"],["uz","Oʻzbekcha","Uzbek"]];
const RTL=["ar","he","fa","ur"];
let xl=LS.get("nb.xl"),XT=null,xlBusy=null;
function xlTpl(f){if(f.length<1||f.length>4)return null;if(/[?<>\[]|===|Math\.|toFixed|\.map|\.join|\.replace/.test(f.toString().replace("=>","")))return null;
 try{const a=[...Array(f.length)].map((_,i)=>"{"+i+"}"),r=f(...a);if(typeof r!=="string")return null;for(const x of a)if(r.split(x).length!==2)return null;return r}catch(e){return null}}
const xlOk=(t,f)=>{for(let i=0;i<f.length;i++)if(t.split("{"+i+"}").length!==2)return false;return true};
function xlLeaves(){const out=[];const walk=o=>{if(typeof o==="string")out.push(o);else if(typeof o==="function"){const t=xlTpl(o);if(t!=null)out.push(t)}else if(o&&typeof o==="object")for(const k in o)walk(o[k])};walk(L.en);return out}
const xlWant=s=>/[A-Za-z]/.test(s)&&!/^[a-z]{2}(-[A-Z]{2})?$/.test(s)&&!/^#[0-9a-f]{3,8}$/i.test(s);
function xlHash(a){let h=5381;const s=a.join("\u0001");for(let i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))|0;return (h>>>0).toString(36)+"."+a.length}
function xlBuild(tr){let i=0;const clone=o=>{if(typeof o==="string"){const t=tr[i++];return typeof t==="string"&&t?t:o}if(typeof o==="function"){if(xlTpl(o)==null)return o;const t=tr[i++];return typeof t==="string"&&xlOk(t,o)?(...a)=>t.replace(/\{(\d)\}/g,(m,k)=>a[+k]):o}if(Array.isArray(o))return o.map(clone);if(o&&typeof o==="object"&&typeof o!=="function"){const r={};for(const k in o)r[k]=clone(o[k]);return r}return o};
 const X=clone(L.en);let loc="en-GB";try{if(Intl.DateTimeFormat.supportedLocalesOf([xl.code]).length)loc=xl.code}catch(e){}X.loc=loc;return X}
function xlCache(code){const c=LS.get("sd.tr."+code);return c&&c.h===xlHash(xlLeaves())?c.s:null}
function aiLang(){return xl&&XT?xl.ai:lang==="ru"?"Russian":"English"}
const _al=applyLang;
applyLang=function(){_al();if(xl&&!XT){const s=xlCache(xl.code);if(s)XT=xlBuild(s)}
 const on=!!(xl&&XT);if(on){T=XT;for(const el of document.querySelectorAll("[data-t]"))if(T.ui[el.dataset.t]!=null)el.textContent=T.ui[el.dataset.t];for(const el of document.querySelectorAll("[data-ph]"))if(T.ui[el.dataset.ph]!=null)el.placeholder=T.ui[el.dataset.ph];document.documentElement.lang=xl.code;document.documentElement.dir=RTL.includes(xl.code.split("-")[0])?"rtl":"ltr"}else document.documentElement.dir="ltr";
 const g=$("lX");if(g){g.setAttribute("aria-pressed",on);g.querySelector("span").textContent=on?xl.code.split("-")[0].toUpperCase():"";g.title=on?xl.name:XU("pick")}
 if(on)for(const b of document.querySelectorAll(".lang button[data-l]"))b.setAttribute("aria-pressed","false")};
const XUS={ru:{pick:"Другой язык",h:"Язык приложения",lead:"Английский и русский переведены вручную. На любой другой язык приложение переведёт ИИ: один раз, дальше перевод сохранится на этом устройстве.",search:"Найти язык или ввести свой",other:n=>"Перевести на «"+n+"»",busy:"Переводим приложение",busyN:(a,b)=>a+" из "+b+" частей",cancel:"Отмена",close:"Закрыть",noAi:"Перевод на другие языки работает через ИИ в приложении на claude.ai. Здесь доступны английский и русский.",err:"Не удалось перевести часть текста: эти места остались на английском.",fail:"Перевод не получился. Попробуйте ещё раз.",redo:"Перевести заново",note:"Машинный перевод: возможны неточности."},
 en:{pick:"Other language",h:"App language",lead:"English and Russian are translated by hand. For any other language, AI translates the app once, and the translation is kept on this device.",search:"Find a language or type your own",other:n=>"Translate into “"+n+"”",busy:"Translating the app",busyN:(a,b)=>a+" of "+b+" parts",cancel:"Cancel",close:"Close",noAi:"Other languages are translated by AI in the app on claude.ai. English and Russian are available here.",err:"Part of the text couldn't be translated, so it stays in English.",fail:"Translation didn't work. Please try again.",redo:"Translate again",note:"Machine translation: some phrases may be imprecise."}};
const XU=k=>(XUS[lang]||XUS.en)[k];
let xlQ="",xlErr="",xlProg=null;
function xlOpen(){xlQ="";xlErr="";xlProg=null;let m=$("xlPick");if(!m){m=document.createElement("div");m.id="xlPick";m.className="xl-pick";document.body.appendChild(m)}m.hidden=false;document.documentElement.classList.add("wm-noscroll");xlRender();setTimeout(()=>{const i=$("xlQ");if(i)i.focus()},30)}
function xlClose(){if(xlBusy)xlBusy.cancel=true;xlBusy=null;const m=$("xlPick");if(m)m.hidden=true;document.documentElement.classList.remove("wm-noscroll")}
function xlRender(){const m=$("xlPick");if(!m)return;const q=xlQ.trim().toLowerCase();
 if(xlProg){m.innerHTML=`<div class="xl-sheet" role="dialog" aria-modal="true" aria-label="${esc(XU("busy"))}"><h3>${esc(XU("busy"))}: ${esc(xlProg.name)}</h3><div class="xl-bar"><i style="transform:scaleX(${(xlProg.done/xlProg.total).toFixed(3)})"></i></div><p class="small mute">${esc(XU("busyN")(xlProg.done,xlProg.total))}</p><button type="button" class="btn-g" data-xl="close">${esc(XU("cancel"))}</button></div>`;return}
 const br=(navigator.language||"").toLowerCase(),list=XLS.filter(([c,n,e])=>!q||n.toLowerCase().includes(q)||e.toLowerCase().includes(q)||c.toLowerCase().startsWith(q)).sort((a,b)=>(b[0].toLowerCase().split("-")[0]===br.split("-")[0])-(a[0].toLowerCase().split("-")[0]===br.split("-")[0]));
 const cur2=xl&&XT?xl.code:lang;
 m.innerHTML=`<div class="xl-sheet" role="dialog" aria-modal="true" aria-labelledby="xlH"><div class="xl-hd"><h3 id="xlH">${esc(XU("h"))}</h3><button type="button" class="xl-x" data-xl="close" aria-label="${esc(XU("close"))}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
 <p class="small mute">${esc(XU("lead"))}</p>${xlErr?`<p class="err">${esc(xlErr)}</p>`:""}
 <input id="xlQ" type="search" placeholder="${esc(XU("search"))}" value="${esc(xlQ)}" autocomplete="off">
 <div class="xl-list" role="list">${[["en","English","English"],["ru","Русский","Russian"]].filter(([c,n,e])=>!q||n.toLowerCase().includes(q)||e.toLowerCase().includes(q)).concat(list).map(([c,n,e])=>`<button type="button" role="listitem" data-xlc="${c}" aria-pressed="${c===cur2}"><b>${esc(n)}</b><span>${c==="en"||c==="ru"?"":esc(e)}${LS.get("sd.tr."+c)?" · ✓":""}</span></button>`).join("")}
 ${q&&!list.length&&q.length>2?`<button type="button" role="listitem" data-xlc="custom"><b>${esc(XU("other")(xlQ.trim()))}</b></button>`:""}</div>
 ${xl&&XT?`<div class="xl-ft"><span class="small mute">${esc(XU("note"))}</span><button type="button" class="btn-g sm" data-xl="redo">${esc(XU("redo"))}</button></div>`:""}</div>`}
async function xlTranslate(code,name,ai,force){const s0=getSampleSync();
 if(!force){const c=xlCache(code);if(c){xl={code,name,ai};LS.set("nb.xl",xl);XT=xlBuild(c);xlClose();applyLang();show(cur);return}}
 if(!s0){xlErr=XU("noAi");xlRender();return}
 const all=xlLeaves(),idx=[];all.forEach((s,i)=>{if(xlWant(s))idx.push(i)});
 const parts=[];let cur3=[],len=0;for(const i of idx){cur3.push(i);len+=all[i].length;if(cur3.length>=60||len>2200){parts.push(cur3);cur3=[];len=0}}if(cur3.length)parts.push(cur3);
 const job={cancel:false};xlBusy=job;xlProg={name,done:0,total:parts.length};xlRender();
 const out=all.slice();let miss=0;
 const one=async p=>{const src=p.map(i=>all[i]);const prompt=`Translate the interface strings of an astrology app ("Skyline Diary": daily horoscope, birth chart, diary, yearly planner, wish map, astrologer consultations) from English into ${ai}. Return JSON {"t":[...]} with exactly ${src.length} strings in the same order. Rules: natural, concise app wording, polite form; keep HTML tags and placeholders such as {a}, {0}, {1} exactly (move them where the grammar needs), numbers, "$" prices, "Premium", "Skyline Diary" and the brand unchanged; keep astrological terms standard for ${ai}; do not add emoji or quotes. Strings: ${JSON.stringify(src)}`;
  for(let a=0;a<2;a++){try{const r=await s0.json(prompt,{modelTier:"default"});if(r&&Array.isArray(r.t)&&r.t.length===src.length){r.t.forEach((t,k)=>{if(typeof t==="string"&&t.trim())out[p[k]]=t});return}}catch(e){if(e&&e.code==="rate_limited")await new Promise(r=>setTimeout(r,4000))}}miss++};
 let next=0;const worker=async()=>{while(next<parts.length&&!job.cancel){const p=parts[next++];await one(p);if(job.cancel)return;xlProg.done++;xlRender()}};
 await Promise.all([worker(),worker(),worker(),worker()]);if(job.cancel)return;
 xlBusy=null;xlProg=null;if(miss===parts.length){xlErr=XU("fail");xlRender();return}
 LS.set("sd.tr."+code,{h:xlHash(all),s:out});xl={code,name,ai};LS.set("nb.xl",xl);XT=xlBuild(out);applyLang();show(cur);
 if(miss){xlErr=XU("err");xlRender()}else xlClose()}
document.addEventListener("click",e=>{
 const lb=e.target.closest(".lang button[data-l]");if(lb&&xl){xl=null;XT=null;LS.set("nb.xl",null)}
 if(e.target.closest("#lX")){xlOpen();return}
 const m=$("xlPick");if(!m||m.hidden)return;
 if(e.target===m&&!xlProg){xlClose();return}
 const a=e.target.closest("[data-xl]");if(a){if(a.dataset.xl==="close")xlClose();if(a.dataset.xl==="redo")xlTranslate(xl.code,xl.name,xl.ai,true);return}
 const c=e.target.closest("[data-xlc]");if(c){const k=c.dataset.xlc;
  if(k==="en"||k==="ru"){xl=null;XT=null;LS.set("nb.xl",null);lang=k;LS.set("nb.lang",k);xlClose();applyLang();show(cur);return}
  if(k==="custom"){const n=xlQ.trim().slice(0,40);xlTranslate("x-"+n.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"-"),n,n);return}
  const L3=XLS.find(x=>x[0]===k);if(L3)xlTranslate(L3[0],L3[1],L3[2])}},true);
document.addEventListener("input",e=>{if(e.target.id==="xlQ"){xlQ=e.target.value;const pos=e.target.selectionStart;xlRender();const i=$("xlQ");i.focus();i.setSelectionRange(pos,pos)}});
document.addEventListener("keydown",e=>{const m=$("xlPick");if(e.key==="Escape"&&m&&!m.hidden&&!xlProg)xlClose();if(e.key==="Enter"&&e.target.id==="xlQ"){const b=m&&m.querySelector("[data-xlc]");if(b)b.click()}});
