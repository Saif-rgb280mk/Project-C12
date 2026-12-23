"""Builds packs/index.html (the copy-and-paste posting page) from posts.json. Thumbnails are frames from the videos."""
import base64, json, subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
R = Path(__file__).resolve().parent.parent; P = json.loads((R / "packs/posts.json").read_text())
def thumb(p):
    j = subprocess.run(["ffmpeg", "-v", "error", "-ss", "4", "-i", str(R / p["file"]), "-frames:v", "1", "-vf", "scale=150:-1,crop=150:200", "-q:v", "7", "-f", "mjpeg", "-"], capture_output=True, check=True).stdout
    return "data:image/jpeg;base64," + base64.b64encode(j).decode()
with ThreadPoolExecutor(2) as ex: th = list(ex.map(thumb, P))
data = [dict(d=p["day"], t=p["time"], s=f"{p['series']}, part {p['part']} of {p['of']}", title=p["title"], desc=p["desc"], pin=p["pin"], f=p["file"], i=i) for p, i in zip(P, th)]
js = json.dumps(data, ensure_ascii=False).replace("<", "\\u003c")
(R / "packs/index.html").write_text('''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Shorts posting planner</title>
<meta name="claude:search" content="A posting planner for 48 horror and mystery Shorts over 8 days, 24 to 31 December, six a day. Pick a day, copy each title, description and pinned comment with one tap, and tick posts off. Teal page with video frames beside each post. Also a content calendar or upload checklist.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;800&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#0c2427);--ink:light-dark(#10282b,#e9f4f3);--soft:light-dark(#4a6265,#a5c0c0);--teal:light-dark(#0e6a72,#0a4c53);--panel:light-dark(#e3f0ee,#14363a);--hot:light-dark(#c93f1f,#ff8a62)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Rubik,system-ui,sans-serif;overflow-x:clip}
header,main{padding-inline:max(16px,calc(50vw - 560px))}header{background:var(--teal);color:#fff;padding-block:30px 0}h1{font-size:clamp(32px,5vw,48px);line-height:1.05;margin:0 0 8px;font-weight:800}header p{margin:0 0 20px;max-width:60ch}
nav{display:flex;gap:6px;overflow-x:auto;padding-bottom:14px}button{font:500 16px Rubik,system-ui,sans-serif;min-height:44px;border:0;border-radius:10px;padding:8px 14px;cursor:pointer}
nav button{flex:none;background:#ffffff26;color:#fff}nav button[aria-pressed=true]{background:#fff;color:#0a4c53}:focus-visible{outline:3px solid var(--hot);outline-offset:2px}
main{padding-block:22px 60px}article{display:grid;grid-template-columns:120px minmax(0,1fr);gap:16px;padding:20px 0;border-bottom:2px solid var(--panel)}article img{width:100%;border-radius:10px;display:block}article.done{opacity:.5}
h2{font-size:21px;line-height:1.25;margin:2px 0 10px}.t{font-weight:700;color:var(--hot)}.s{color:var(--soft)}.b{background:var(--panel);border-radius:10px;padding:10px 12px;margin:0 0 8px;white-space:pre-line;overflow-wrap:anywhere}.f{font-size:14px;color:var(--soft);overflow-wrap:anywhere;margin:10px 0 0}
.r{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.r button{background:var(--teal);color:#fff}label{display:inline-flex;align-items:center;gap:8px;min-height:44px}input{width:22px;height:22px;accent-color:var(--hot)}
@media(max-width:560px){article{grid-template-columns:76px minmax(0,1fr);gap:12px}h2{font-size:18px}}
</style></head><body><header><h1>8 days, 48 Shorts</h1><p id="n"></p><nav aria-label="Day" id="nav"></nav></header><main id="m"></main>
<script>{
const D=''' + js + ''',days=[...new Set(D.map(p=>p.d))],$=i=>document.getElementById(i);let done={};try{done=JSON.parse(localStorage.posted||'{}')}catch{}
const key=p=>p.f.split('/').pop(),esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');let day=days.find(d=>D.some(p=>p.d===d&&!done[key(p)]))||days[0];
const draw=()=>{const k=D.filter(p=>done[key(p)]).length;$('n').textContent=`${k} of 48 posted. Tap to copy, paste into YouTube, then tick it off. Times are your local time.`;
$('nav').innerHTML=days.map(d=>`<button aria-pressed="${d===day}" data-d="${d}">${d}</button>`).join('');
$('m').innerHTML=D.map((p,i)=>p.d!==day?'':`<article class="${done[key(p)]?'done':''}"><img alt="Frame from ${esc(p.s)}" src="${p.i}"><div><span class="t">${p.t}</span> <span class="s">${esc(p.s)}</span><h2>${esc(p.title)}</h2><div class="b">${esc(p.desc)}</div><div class="b"><b>Pinned comment:</b> ${esc(p.pin)}</div><div class="r"><button data-c="title" data-i="${i}">Copy title</button><button data-c="desc" data-i="${i}">Copy description</button><button data-c="pin" data-i="${i}">Copy comment</button><label><input type="checkbox" id="c${i}" data-k="${i}" ${done[key(p)]?'checked':''}>Posted</label></div><p class="f">File: ${esc(p.f)}</p></div></article>`).join('')};
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d){day=b.dataset.d;draw();return}const o=b.textContent;try{await navigator.clipboard.writeText(D[b.dataset.i][b.dataset.c]);b.textContent='Copied'}catch{b.textContent='Select the text to copy'}setTimeout(()=>b.textContent=o,1300)});
document.addEventListener('change',e=>{const i=e.target.dataset.k;if(i==null)return;done[key(D[i])]=e.target.checked;try{localStorage.posted=JSON.stringify(done)}catch{}draw()});draw();
}</script></body></html>''')
print((R / "packs/index.html").stat().st_size // 1024, "KB")
