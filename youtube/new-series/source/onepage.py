import json, html, importlib, sys
from pathlib import Path
H = Path(__file__).parent; sys.path.insert(0, str(H)); import page, text
E = html.escape; D = text.D
CSS = ''':root{color-scheme:dark}*{box-sizing:border-box;min-width:0}html{scroll-padding-top:64px}
body{margin:0;background:#121110;color:#f6f1e8;font:17px/1.6 Archivo,system-ui,sans-serif;overflow-x:clip}
.w{max-width:860px;margin:auto;padding-inline:max(4vw,16px)}h1,h2,h3{font-family:"Archivo Black",Archivo,Impact,sans-serif;font-weight:400;line-height:1.08;margin:0;text-wrap:balance}
h1{font-size:clamp(32px,6vw,48px);padding-top:28px}header p{color:#b9b0a3;margin:10px 0 18px}
.row{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:8px;margin-bottom:28px}.row svg{display:block;width:100%;border-radius:4px;aspect-ratio:2/3}@media(max-width:700px){.row{grid-template-columns:repeat(4,minmax(0,1fr))}}
nav{position:sticky;top:0;background:#121110;border-bottom:1px solid #37332e;z-index:2}nav div{display:flex;gap:4px;overflow-x:auto;padding-block:6px}nav a{flex:none;min-width:44px;min-height:44px;display:grid;place-items:center;color:inherit;text-decoration:none;font-weight:700;border:1px solid #37332e;border-radius:4px}
.s{padding-block:36px}.s h2{font-size:clamp(30px,6vw,46px)}.s p{font-size:20px;line-height:1.4;margin:10px 0 0;max-width:44ch}
h3{font-size:clamp(23px,4vw,30px);margin:40px 0 6px}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;margin:14px 0 0}pre b{color:#ffd640}
article{border-top:1px solid #37332e;padding-bottom:34px}
button{font:600 16px Archivo,system-ui,sans-serif;min-height:44px;padding:0 18px;background:#f6f1e8;color:#121110;border:0;border-radius:4px;cursor:pointer;margin-top:10px}:focus-visible{outline:3px solid #6bd3ff;outline-offset:2px}'''
import re
def pre(t):   # headings stand out, the words stay exactly the same
    return '<pre>'+'\n'.join(f'<b>{E(l)}</b>' if re.match(r'^(SCENE \d+ \(|[A-Z][A-Z ,]+( \((about \d+ seconds|spoilers)\))?$)', l) else E(l) for l in t.strip().split('\n'))+'</pre>'
body = ''; 
for i, (s, t) in enumerate(zip(D, text.al), 1):
    g, a, art = page.ART[s['slug']]; ink = '#1b1310' if s['slug'] in page.light else '#f8f3ea'; bits = t.split(text.L)
    body += f'<section id="s{i}"><div class="s" style="background:{g};color:{ink}"><div class="w"><h2>{i}. {E(s["n"])}</h2><p>{E(s["pre"])}</p></div></div><div class="w"><article><h3>About this series</h3><button>Copy this section</button>{pre(bits[0].split(chr(10)*2, 2)[2])}</article>'
    for n, (e, b) in enumerate(zip(s['eps'], bits[1:]), 1): body += f'<article><h3>Part {n}: {E(e["t"])}</h3><button>Copy this part</button>{pre(b.split(chr(10)*2, 1)[1])}</article>'
    body += '</div></section>'
js = '''document.addEventListener('click',async v=>{const b=v.target.closest('button');if(!b)return;const l=b.textContent,t=b.id?[...document.querySelectorAll('h2,h3,pre')].map(x=>x.textContent).join('\\n\\n'):b.parentNode.querySelector('pre').textContent;try{await navigator.clipboard.writeText(t)}catch(_){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}b.textContent='Copied';setTimeout(()=>b.textContent=l,1200)})'''
arts = ''.join(f'<a href="#s{i}" aria-label="{E(s["n"])}"><svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{page.ART[s["slug"]][2]}</svg></a>' for i, s in enumerate(D, 1))
(H.parent/'page'/'index.html').write_text(f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Eight horror series</title><meta name="claude:search" content="One long page with the full text of eight horror series made for YouTube Shorts, 32 connected parts: title, description, pinned comment, script, scene prompts and captions. Scroll or tap a poster to jump, and copy one part or everything. Dark page with eight illustrated posters. Also works as a script book."><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800&family=Archivo+Black&display=swap"><style>{CSS}</style></head><body><header class="w"><h1>Eight horror series, 32 parts</h1><p>Everything is on this page as text. Scroll down, or tap a poster to jump to that series.</p><div class="row">{arts}</div><button id="all" style="margin:0 0 24px">Copy everything</button></header><nav aria-label="Series"><div class="w">{"".join(f"<a href=#s{i}>{i}</a>" for i in range(1, 9))}</div></nav>{body}<script>{js}</script></body></html>')
