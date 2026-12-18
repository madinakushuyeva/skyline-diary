#!/usr/bin/env python3
"""Build the self-hosted site: the app at /, the landing page at /about/.
Run after build.py. Output: the folder above source/"""
import os, re, shutil
from PIL import Image

SRC = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(SRC)
APP = OUT
os.makedirs(APP, exist_ok=True)
os.makedirs(os.path.join(OUT, "img"), exist_ok=True)

html = open(os.path.join(SRC, "index.html"), encoding="utf-8").read()
html = re.sub(r"<title>[^<]*</title>", "<title>Skyline Diary — your sky, every day</title>", html, count=1)
html = re.sub(r'<meta name="claude:search"[^>]*>\n?', "", html, count=1)
html = re.sub(r'<html lang="[^"]*">', '<html lang="en">', html, count=1)
head_extra = """<meta name="description" content="Daily astrology forecast from your birth chart, a diary checked against the sky, a yearly planner and a wish map timed to the new moon.">
<meta name="theme-color" content="#faf7fd">
<link rel="icon" href="img/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="img/icon-180.png">
<link rel="manifest" href="manifest.webmanifest">
"""
html = html.replace("<head>\n", "<head>\n" + head_extra, 1)
shim = """<script src="config.js"></script>
<script>window.SD_STANDALONE=1;
window.SD_SWE_URL=new URL("vendor/swisseph/swisseph-browser.js",location.href).href;
window.claude={use:async function(cap){if(cap==="sample"){if(!window.SD_AI_URL)return null;return{json:async function(prompt){var r;try{r=await fetch(window.SD_AI_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt:prompt})})}catch(e){throw{code:"network"}}var j={};try{j=await r.json()}catch(e){}if(r.status===429)throw{code:"rate_limited"};if(!r.ok||j.error)throw{code:j.error||"error"};return j.data}}}if(cap!=="downloads")return null;return{save:async function(o){var b=o.data instanceof Blob?o.data:new Blob([o.data]);var u=URL.createObjectURL(b);var a=document.createElement("a");a.href=u;a.download=o.filename||"download";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}}}};
if("serviceWorker" in navigator)addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
</script>
"""
i = html.index("<script>{")
html = html[:i] + shim + html[i:]
open(os.path.join(APP, "index.html"), "w", encoding="utf-8").write(html)
# Swiss Ephemeris (AGPL-3.0), served from the site itself
VD = os.path.join(OUT, "vendor", "swisseph")
os.makedirs(VD, exist_ok=True)
for f in ("swisseph-browser.js", "swisseph.js", "swisseph.wasm", "LICENSE"):
    shutil.copy(os.path.join(SRC, "vendor", "swisseph", f), os.path.join(VD, f))
if os.path.exists(os.path.join(SRC, "cities.json")):
    shutil.copy(os.path.join(SRC, "cities.json"), os.path.join(APP, "cities.json"))

open(os.path.join(APP, "manifest.webmanifest"), "w").write("""{
  "name": "Skyline Diary",
  "short_name": "Skyline",
  "description": "Your sky, every day: daily forecast, diary, yearly planner and wish map.",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "background_color": "#faf7fd",
  "theme_color": "#faf7fd",
  "icons": [
    {"src": "img/icon-192.png", "sizes": "192x192", "type": "image/png"},
    {"src": "img/icon-512.png", "sizes": "512x512", "type": "image/png"},
    {"src": "img/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable"}
  ]
}
""")

# Offline support: the page itself is network-first (updates show at once), other files cache-first.
open(os.path.join(APP, "sw.js"), "w").write("""const C="sd-v4";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","cities.json","manifest.webmanifest","config.js","vendor/swisseph/swisseph-browser.js","vendor/swisseph/swisseph.js","vendor/swisseph/swisseph.wasm"])));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(r.mode==="navigate"||u.pathname.endsWith("/config.js")){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("./"):undefined))));return}
 if(u.origin===location.origin||u.hostname.endsWith("gstatic.com")||u.hostname.endsWith("googleapis.com")||u.hostname==="cdnjs.cloudflare.com")
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))});
""")

# Icons
icon = Image.open(os.path.join(SRC, "brand", "skyline-diary-icon-1024.png")).convert("RGBA")
for s in (180, 192, 512):
    icon.resize((s, s), Image.LANCZOS).save(os.path.join(OUT, "img", f"icon-{s}.png"), optimize=True)
shutil.copy(os.path.join(SRC, "brand", "skyline-diary-icon.svg"), os.path.join(OUT, "img", "icon.svg"))
shutil.copy(os.path.join(SRC, "brand", "skyline-diary-logo.svg"), os.path.join(OUT, "img", "logo.svg"))
open(os.path.join(OUT, ".nojekyll"), "w").write("")
cfg = os.path.join(OUT, "config.js")
if not os.path.exists(cfg):
    open(cfg, "w").write('// Waitlist: paste your Formspree form URL between the quotes, e.g. "https://formspree.io/f/abcdwxyz"\nwindow.SD_WAITLIST = "";\n// AI: the address of your Cloudflare Worker, e.g. "https://skyline-ai.yourname.workers.dev/ai"\nwindow.SD_AI_URL = "";\n')
if "SD_AI_URL" not in open(cfg).read():
    open(cfg, "a").write('// AI: the address of your Cloudflare Worker, e.g. "https://skyline-ai.yourname.workers.dev/ai"\nwindow.SD_AI_URL = "";\n')
print("site built:", OUT)
