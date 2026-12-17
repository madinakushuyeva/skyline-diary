/* dynamic wheel: drag to spin, snaps a sphere to the top, month time-lapse */
let wRot=null,wMon=null,wPlay=null,wTarget=null,wYear=null;
const hRot=h=>105+30*(h-1);
const nearRot=(t,c)=>c+(((t-c)%360+540)%360-180);
const topHouse=r=>((Math.round((r-105)/30)%12)+12)%12+1;
const wK=v=>v?(54+112*Math.min(10,v)/10)/166:.3;
function dynWheel(y,Y){const lastM=curM(y),R0=54,R1=166,FF='font-family="Manrope, Arial, sans-serif"';
 if(wYear!==y){wYear=y;wMon=lastM;stopPlay()}if(wMon==null||wMon>lastM)wMon=lastM;if(wRot==null)wRot=plSel?hRot(plSel):0;
 const sc=Y.checks[mk(y,wMon)]||null,tones=houseTones(y);
 let s=`<svg viewBox="-30 -30 460 460" class="pwheel dyn${plGrow&&!RM?" grow":""}" id="dynW" tabindex="0" role="group" aria-label="${esc(U("plH"))}. ${esc(U("wHint"))}"><g class="wrot" id="wRotG" style="transform:rotate(${wRot}deg)">`;
 for(let h=1;h<=12;h++){const a1=180+(h-1)*30,a2=a1+30,c=hCol(h),on=!plSel||plSel===h,t=tones[h-1][wMon].t;
  s+=`<path class="wbase" data-h="${h}" d="${wedgeP(a1+.7,a2-.7,R0,R1)}" fill="${c}" opacity="${on?.13:.06}"/>`;
  s+=`<path class="wd wd2" data-h="${h}" style="--i:${h};transform:scale(${wK(sc&&sc[h-1]).toFixed(3)})" d="${wedgeP(a1+.7,a2-.7,0,R1)}" fill="${c}" opacity="${on?.85:.28}"/>`;
  s+=`<path class="wtone" data-h="${h}" d="${arcP(a1+3,a2-3,R1+8)}" stroke="${t<0?"#e08aa6":"#4fb89c"}" stroke-width="4" stroke-linecap="round" fill="none" style="opacity:${t?1:0}"/>`}
 const done=Y.goals.filter(g=>g.done).sort((a,b)=>(a.doneAt||0)-(b.doneAt||0)),cnt={},P=[];
 for(const g of done){const k=cnt[g.h]||0;cnt[g.h]=k+1;if(k>8)continue;const a=180+(g.h-1)*30+15+((k%3)-1)*8,r=R1-16-Math.floor(k/3)*20;P.push([...ptW(a,r),g.id])}
 if(P.length>1)s+=`<polyline points="${P.map(p=>f1(p[0])+","+f1(p[1])).join(" ")}" fill="none" stroke="#2d1f3f" stroke-opacity=".3" stroke-width="1" stroke-dasharray="3 3"/>`;
 for(const [x,y2,id] of P)s+=`<g transform="translate(${f1(x)} ${f1(y2)})"><g class="pst${id===plPop&&!RM?" pop":""}"><path transform="scale(.62)" d="${SPD}" fill="#f4f5f8" stroke="#2d1f3f" stroke-width="1.4"/></g></g>`;
 if(plSel){const a1=180+(plSel-1)*30;s+=`<path d="${wedgeP(a1+.7,a1+29.3,R0,R1)}" fill="none" stroke="${hCol(plSel)}" stroke-width="2.2"/>`}
 for(let h=1;h<=12;h++){const a1=180+(h-1)*30,L=ptW(a1+15,R1+31),on=!plSel||plSel===h;
  s+=`<g class="wlab" style="transform-origin:${f1(L[0])}px ${f1(L[1])}px;transform:rotate(${-wRot}deg)"><text x="${f1(L[0])}" y="${f1(L[1]-4)}" text-anchor="middle" ${FF} font-size="10" font-weight="600" fill="#6c5d80">${h}</text><text x="${f1(L[0])}" y="${f1(L[1]+10)}" text-anchor="middle" ${FF} font-size="12" font-weight="${plSel===h?700:500}" fill="#2d1f3f" opacity="${on?1:.45}">${esc(hShort(h))}</text></g>`}
 for(let h=1;h<=12;h++){const a1=180+(h-1)*30;s+=`<path class="phit" data-h="${h}" tabindex="-1" role="button" aria-pressed="${plSel===h}" aria-label="${h} · ${esc(hName(h))}" d="${wedgeP(a1,a1+30,R0,R1+46)}" fill="transparent"/>`}
 const goals=Y.goals.filter(g=>g.kind!=="dream"),gd=goals.filter(g=>g.done).length,pct=goals.length?Math.round(gd/goals.length*100):0;
 s+=`</g><circle cx="200" cy="200" r="${R0}" fill="#fbf9fe"/><circle cx="200" cy="200" r="${R0-5}" fill="#fff" stroke="rgba(58,36,82,.12)"/><text x="200" y="203" text-anchor="middle" font-family="Marcellus, Georgia, serif" font-size="30" fill="#2d1f3f">${goals.length?pct+"%":"—"}</text><text x="200" y="222" text-anchor="middle" ${FF} font-size="9.5" font-weight="600" fill="#6c5d80">${esc(U("plCenter"))}</text>`;
 s+=`<path class="wptr" d="M193 -27 L207 -27 L200 -17 Z" fill="#7656b0"/>`;
 return s+"</svg>"}
function wheelCtl(y){const lastM=curM(y),has=!!yd(y).checks[mk(y,wMon)];
 const ic=wPlay?'<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><rect x="5" y="4" width="3.4" height="12" rx="1" fill="currentColor"/><rect x="11.6" y="4" width="3.4" height="12" rx="1" fill="currentColor"/></svg>':'<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M6 4l10 6-10 6z" fill="currentColor"/></svg>';
 return `<div class="wctl"><button type="button" class="wbtn wplay" data-act="wplay" aria-label="${esc(wPlay?U("wPause"):U("wPlay"))}">${ic}</button>
  <div class="wscrub"><input type="range" id="wMonth" min="0" max="${lastM}" step="1" value="${wMon}" aria-label="${esc(U("plMonth"))}" style="--p:${lastM?wMon/lastM*100:100}%"${lastM?"":" disabled"}><span class="small"><b id="wMonL">${mName(wMon)[0].toUpperCase()+mName(wMon).slice(1)}</b> <span class="mute" id="wMonS">${has?"":U("wNoCheck")}</span></span></div>
  <span class="wnav"><button type="button" class="wbtn" data-act="wturn" data-d="1" aria-label="${esc(U("wPrevH"))}">‹</button><button type="button" class="wbtn" data-act="wturn" data-d="-1" aria-label="${esc(U("wNextH"))}">›</button></span></div>`}
function wApply(){const g=$("wRotG");if(!g)return;g.style.transform=`rotate(${wRot}deg)`;for(const l of g.querySelectorAll(".wlab"))l.style.transform=`rotate(${-wRot}deg)`}
function wSetMonth(m){const y=plYear,Y=yd(y),sv=$("dynW");if(!sv)return;wMon=m;const sc=Y.checks[mk(y,m)]||null,tn=houseTones(y),lastM=curM(y);
 sv.classList.remove("grow");
 for(const p of sv.querySelectorAll(".wd2")){const h=+p.dataset.h;p.style.transform=`scale(${wK(sc&&sc[h-1]).toFixed(3)})`}
 for(const p of sv.querySelectorAll(".wtone")){const t=tn[+p.dataset.h-1][m].t;if(t)p.setAttribute("stroke",t<0?"#e08aa6":"#4fb89c");p.style.opacity=t?1:0}
 const r=$("wMonth");if(r){r.value=m;r.style.setProperty("--p",(lastM?m/lastM*100:100)+"%")}
 $("wMonL").textContent=mName(m)[0].toUpperCase()+mName(m).slice(1);$("wMonS").textContent=sc?"":U("wNoCheck")}
function stopPlay(){if(wPlay){clearInterval(wPlay);wPlay=null}}
function togglePlay(){const y=plYear,lastM=curM(y);if(wPlay){stopPlay()}else{if(wMon>=lastM)wSetMonth(0);wPlay=setInterval(()=>{if(cur!=="planner"||plTab!=="wheel"||!$("dynW")){stopPlay();return}if(wMon>=lastM){stopPlay();refreshCtl();return}wSetMonth(wMon+1)},RM?1200:850)}refreshCtl()}
function refreshCtl(){const c=document.querySelector(".wctl");if(c)c.outerHTML=wheelCtl(plYear)}
function selectHouse(h){plSel=h;plMsg="";if(h)wTarget=nearRot(hRot(h),wRot);renderPlanner()}
function bindDyn(){const sv=$("dynW");if(!sv)return;
 if(wTarget!=null){sv.getBoundingClientRect();requestAnimationFrame(()=>requestAnimationFrame(()=>{if(wTarget==null)return;wRot=wTarget;wTarget=null;wApply()}))}
 let st=null;const ang=e=>{const r=sv.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/Math.PI};
 sv.addEventListener("pointerdown",e=>{if(e.button)return;const a=ang(e);st={la:a,lt:performance.now(),v:0,moved:0,id:e.pointerId,cap:0}});
 sv.addEventListener("pointermove",e=>{if(!st)return;const a=ang(e),d=((a-st.la)%360+540)%360-180,now=performance.now();st.la=a;st.v=st.v*.5+.5*d/Math.max(8,now-st.lt);st.lt=now;st.moved+=Math.abs(d);
  if(!st.cap&&st.moved>7){try{sv.setPointerCapture(st.id)}catch(x){}st.cap=1;sv.classList.add("drag");sv.classList.remove("grow")}
  if(st.cap){wRot+=d;wApply()}});
 const end=()=>{if(!st)return;const s0=st;st=null;if(!s0.cap)return;sv.classList.remove("drag");
  const v=Math.max(-1.6,Math.min(1.6,s0.v)),proj=wRot+v*260,snap=105+30*Math.round((proj-105)/30);wRot=snap;wApply();
  sv.dataset.dragged="1";setTimeout(()=>{delete sv.dataset.dragged},60);
  const h=topHouse(snap);setTimeout(()=>{if(cur==="planner"&&plTab==="wheel"){plSel=h;plMsg="";renderPlanner()}},RM?0:620)};
 sv.addEventListener("pointerup",end);sv.addEventListener("pointercancel",end)}
