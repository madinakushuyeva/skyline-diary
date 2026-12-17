// Only on the self-hosted site (window.SD_STANDALONE): words for features that arrive with accounts and AI,
// the Premium waitlist inside the paywall, and a link to the About page.
if(window.SD_STANDALONE){
 Object.assign(L.ru.ui,{liveOff:"Консультации астрологов откроются вместе с аккаунтами. Оставьте почту в блоке Premium, и мы напишем, когда запись откроется.",
  foot:"Прогнозы построены по астрологической традиции и носят развлекательный характер. Ранняя версия: данные хранятся только в этом браузере, оплата пока не подключена. Расчёт планет и домов: Swiss Ephemeris (Astrodienst AG), лицензия AGPL-3.0. Данные о городах: GeoNames, лицензия CC BY 4.0.",
  tryPrem:"Открыть Premium бесплатно",earlyNote:"В ранней версии Premium бесплатный. Оставьте почту — при запуске подарим 7 дней и напишем, когда откроются аккаунты и астрологи.",
  wlPh:"Ваша почта",wlBtn:"В список ожидания",wlOk:"Готово, вы в списке. Напишем при запуске.",wlBad:"Введите корректный адрес почты.",wlSoon:"Список ожидания откроется через несколько дней.",wlErr:"Не получилось отправить. Попробуйте через минуту.",
  aboutL:"О Skyline Diary",pricesL:"Цены"});
 Object.assign(L.en.ui,{liveOff:"Astrologer consultations open together with accounts. Leave your email in the Premium box and we'll write when booking opens.",
  foot:"Forecasts follow astrological tradition and are for entertainment. Early version: your data stays in this browser only, and payments aren't connected yet. Planet and house calculations: Swiss Ephemeris (Astrodienst AG), AGPL-3.0. City data: GeoNames, CC BY 4.0.",
  tryPrem:"Unlock Premium for free",earlyNote:"Premium is free in this early version. Leave your email: we'll give you 7 days free at launch and write when accounts and astrologers open.",
  wlPh:"Your email",wlBtn:"Join the waitlist",wlOk:"Done, you're on the list. We'll write at launch.",wlBad:"Please enter a valid email address.",wlSoon:"The waitlist opens in a few days.",wlErr:"Couldn't send. Please try again in a minute.",
  aboutL:"About Skyline Diary",pricesL:"Pricing"});
 XUS.ru.noAi="Перевод на другие языки появится вместе с аккаунтами. Сейчас доступны английский и русский.";
 XUS.en.noAi="Other languages arrive together with accounts. English and Russian are available now.";
 const _pw=paywall;
 paywall=function(t){const h=_pw(t),i=h.lastIndexOf("</div></div>");
  return h.slice(0,i)+`<form class="pwwl" novalidate><p class="small mute">${U("earlyNote")}</p><div class="pwwl-row"><input type="email" name="email" required autocomplete="email" placeholder="${esc(U("wlPh"))}" aria-label="${esc(U("wlPh"))}"><input type="text" name="_gotcha" tabindex="-1" autocomplete="off" hidden><button type="submit" class="btn-g">${U("wlBtn")}</button></div><p class="small pwwl-msg" role="status" aria-live="polite"></p></form>`+h.slice(i)};
 document.addEventListener("submit",async e=>{const f=e.target.closest(".pwwl");if(!f)return;e.preventDefault();
  const em=f.querySelector("input[type=email]"),msg=f.querySelector(".pwwl-msg"),b=f.querySelector("button");msg.textContent="";
  if(!em.value||!em.validity.valid){msg.textContent=U("wlBad");em.focus();return}
  const ep=window.SD_WAITLIST||"";if(!ep){msg.textContent=U("wlSoon");return}
  b.disabled=true;
  try{const fd=new FormData(f);fd.append("source","app");fd.append("lang",lang);const r=await fetch(ep,{method:"POST",headers:{Accept:"application/json"},body:fd});if(!r.ok)throw 0;
   em.value="";msg.textContent=U("wlOk");LS.set("sd.wl",1)}catch(x){msg.textContent=U("wlErr")}b.disabled=false});
 const ft=document.querySelector("footer.band");
 if(ft)ft.insertAdjacentHTML("beforeend",`<div class="wrap small sdlinks"><a href="about/" data-t="aboutL"></a><span aria-hidden="true">·</span><a href="about/#pricing" data-t="pricesL"></a></div>`);
}
