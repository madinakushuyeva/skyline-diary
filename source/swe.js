/* Swiss Ephemeris (Moshier mode, WebAssembly). Loaded when the page sets window.SD_SWE_URL;
   otherwise, or if loading fails, the built-in approximate formulas from calc.js stay in use. */
const SWE={ok:false,ver:""};
const SWE_IDS={sun:0,moon:1,mercury:2,venus:3,mars:4,jupiter:5,saturn:6,uranus:7,neptune:8,pluto:9};
/* House index 0–11 for an ecliptic longitude: Placidus cusps when known, else equal houses from asc. */
function houseIdx(lon,N,asc){const c=N&&N.cusps;
 if(c){for(let i=0;i<12;i++){const a=c[i],span=norm(c[(i+1)%12]-a);if(norm(lon-a)<span)return i}}
 const A=asc!=null?asc:N.asc;return Math.floor(norm(lon-A)/30)%12}
function sweInit(){const url=window.SD_SWE_URL;if(!url)return Promise.resolve(false);let late=false;
 const load=import(url).then(async m=>{const s=new m.SwissEphemeris();await s.init(url.replace(/[^/]*$/,"")+"swisseph.wasm");
  const mod=s.module,calc=mod._swe_calc_ut_wrap||mod.cwrap("swe_calc_ut_wrap","number",["number","number","number","number","number"]),
   xx=mod._malloc(48),err=mod._malloc(256),FL=4|256;
  const lon=(jd,id)=>{if(calc(jd,id,FL,xx,err)<0)throw new Error(mod.UTF8ToString(err));return mod.getValue(xx,"double")};
  /* self-check against the approximate formulas: a broken module must not replace working ones */
  const t0=Date.UTC(2000,0,1,12),j0=jdOf(t0),ap=positions(t0);
  for(const k of ["sun","moon","mars"]){let d=Math.abs(lon(j0,SWE_IDS[k])-ap[k]);if(d>180)d=360-d;if(!(d<3))throw new Error("self-check "+k)}
  if(late)return false;
  const memo=new Map();
  positions=function(ms){const hit=memo.get(ms);if(hit)return Object.assign({},hit);const jd=jdOf(ms),o={};for(const k in SWE_IDS)o[k]=lon(jd,SWE_IDS[k]);
   if(memo.size>20000)memo.clear();memo.set(ms,o);return Object.assign({},o)};
  angles=function(ms,lat,lng){const h=s.calculateHouses(jdOf(ms),lat,lng,"P"),c=h.cusps.slice(1,13),o={asc:h.ascendant,mc:h.mc};
   if(c.every(Number.isFinite))Object.defineProperty(o,"cusps",{value:c,enumerable:false});return o};
  SWE.ok=true;SWE.ver=s.version();return true});
 return Promise.race([load,new Promise(r=>setTimeout(()=>{late=true;r(false)},8000))]).catch(e=>{console.warn("Swiss Ephemeris not loaded:",e);return false})}
window.SD_ephem=t=>({ok:SWE.ok,ver:SWE.ver,pos:positions(t),ang:t2=>angles(t2.t,t2.lat,t2.lon)});
