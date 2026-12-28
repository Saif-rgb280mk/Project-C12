"""Frames + words + mix -> finished Short: 1080x1920, film grade, grain, one bold caption word at a time.  Usage: python3 finish_night.py FRAMES EPISODE [fps] [frame step]"""
import sys, json, subprocess, tempfile, os, re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
fr, ep = Path(sys.argv[1]), Path(sys.argv[2]); fps = int(sys.argv[3]) if len(sys.argv) > 3 else 24; sc = json.loads((ep/'script.json').read_text()); W = json.loads((ep/'words.json').read_text()); q = json.loads((ep/'score.json').read_text()); n = int(q['end']*fps)
F = ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-Black.otf', 104); d = Path(tempfile.mkdtemp()); cache = {}
LOW = [(a, b) for l, a, b in zip(sc['lines'], sc['starts'], sc['starts'][1:]+[1e9]) if l[0] in sc.get('low', [])]      # lines whose words sit lower, clear of something that has to be read
def img(w, who, pop, dy=0):
    k = (w, who, pop, dy)
    if k not in cache:
        im = Image.new('RGBA', (1080, 520)); dr = ImageDraw.Draw(im); f = F.font_variant(size=int(104*(1, 1.10, 1.05)[pop])); f = f if dr.textlength(w.upper(), f) < 900 else f.font_variant(size=int(f.size*900/dr.textlength(w.upper(), f)))
        dr.text((542, 128+dy), w.upper(), font=f, anchor='mm', fill=(0, 0, 0, 150), stroke_width=16, stroke_fill=(0, 0, 0, 90)); dr.text((540, 120+dy), w.upper(), font=f, anchor='mm', fill={'n': (255, 255, 255, 255), 'm': (255, 72, 60, 255)}.get(who, (255, 206, 120, 255)), stroke_width=10, stroke_fill=(0, 0, 0, 255)); p = d/f'c{len(cache)}.png'; im.save(p); cache[k] = p
    return cache[k]
KEY = {k.lower() for k in sc.get('key', [])}; P_ = []      # phrase captions, when the story names its key words
F2 = ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf', 88)
def phrases():
    i = 0
    for (b, who, text), t0 in zip(sc['lines'], sc['starts']):
        ws = text.split(); tm = W[i:i+len(ws)]; i += len(ws); cur = []
        for j, w in enumerate(ws):
            cur.append((w, tm[j])); left = next((k for k, x in enumerate(ws[j+1:], 1) if x[-1] in '.,?!' and x not in ('Mrs.', 'Mr.', 'Dr.')), len(ws)-j-1); long = sum(len(x[0])+1 for x in cur)
            if (w[-1] in '.,?!' and w not in ('Mrs.', 'Mr.', 'Dr.')) or j == len(ws)-1 or (long >= 19 and left > 1) or (len(cur) >= 4 and left > 1): P_.append([[x[0] for x in cur], cur[0][1][1]-.03, cur[-1][1][2]+.12, who, sc.get('at', {}).get(b) or 'high' if b in sc.get('high', []) or b in sc.get('at', {}) else b in sc.get('low', []), sc.get('tag', {}).get(b)]); cur = []
    if P_ and P_[0][1] < .3: P_[0][1] = -1      # the first caption is there from frame 1
    for a, b in zip(P_, P_[1:]): a[2] = min(b[1], max(a[2], a[1]+.45)) if b[1]-a[2] < .25 or a[2] > b[1] else a[2]
def silent(): [P_.append([tx.split(), a, b, 'n', 'high' if sc.get('silent_high') else None, None]) for tx, a, b in sc.get('silent', [])]
def pimg(p, fade):
    k = (tuple(p[0]), p[3], p[4], fade, p[5])
    if k in cache: return cache[k]
    im = Image.new('RGBA', (1080, 1920)); f = F2; words = p[0]; sp = 24; wd = lambda w: ImageDraw.Draw(im).textlength(w, f); rows = [[]]
    for w in words:
        if rows[-1] and sum(wd(x)+sp for x in rows[-1])+wd(w) > 900: rows.append([])
        rows[-1].append(w)
    while len(rows) == 2 and len(rows[0]) > 2 and sum(map(len, rows[0])) > sum(map(len, rows[1]))+len(rows[0][-1]): rows[1].insert(0, rows[0].pop())      # two even lines, never one word left alone
    base = {'n': (255, 255, 255), 'm': (255, 92, 78), 'o': (255, 168, 150), 'f': (255, 150, 130), 'd': (158, 202, 255), 'w': (255, 226, 170), 'q': (255, 226, 170), 's': (255, 221, 150), 'g': (255, 221, 150), 't': (200, 214, 255)}.get(p[3], (150, 236, 205)); y = (p[4] if type(p[4]) is int else 190 if p[4] == 'high' else 1130+90+(250 if p[4] else 0))+(6 if fade == 0 else 0)
    from PIL import ImageFilter
    for layer in (0, 1):
        dr = ImageDraw.Draw(im); yy = y
        for r in rows:
            x = 540-(sum(wd(w) for w in r)+sp*(len(r)-1))/2
            for w in r:
                hot = p[3] == 'n' and re.sub('[^a-z0-9]', '', w.lower()) in KEY
                if layer == 0: dr.text((x, yy+5), w, font=f, anchor='lm', fill=(0, 0, 0, 235), stroke_width=9, stroke_fill=(0, 0, 0, 235))
                else: dr.text((x, yy), w, font=f, anchor='lm', fill=((255, 214, 64) if hot else base)+(255,), stroke_width=4, stroke_fill=(0, 0, 0, 255))
                x += wd(w)+sp
            yy += 104
        lab = p[5]      # who is talking, for people watching without sound
        if lab: dr.text((540, y-88), lab, font=F2.font_variant(size=58), anchor='mm', fill=(0, 0, 0, 235) if layer == 0 else (255, 214, 64, 255), stroke_width=7 if layer == 0 else 3, stroke_fill=(0, 0, 0, 255))
        if layer == 0: im = im.filter(ImageFilter.GaussianBlur(5))
    if fade == 0: im.putalpha(im.getchannel('A').point(lambda v: int(v*.55)))
    q_ = d/f'c{len(cache)}.png'; im.save(q_); cache[k] = q_; return q_
if (ep/'edit.json').exists():     # lay the rendered frames out in the order of the edit
    e = json.loads((ep/'edit.json').read_text()); sh = e['shots']; (d/'f').mkdir()
    for i in range(n): o, src = [x for x in sh if round(x[0]*fps) <= i][-1]; os.symlink((fr/f'{round(src*24)+(i-round(o*fps))*24//fps:05d}.jpg').resolve(), d/'f'/f'{i:05d}.jpg')
    for x in e.get('punch', []):      # a quick push-in that settles, on every cut and hit
        for j, z in enumerate((.075, .05, .03, .015, .006)):
            p = d/'f'/f'{round(x*fps)+j:05d}.jpg'
            if not p.exists() or not p.is_symlink(): continue
            im = Image.open(p).convert('RGB'); a, b = im.size; im = im.crop((a*z/2, b*z/2, a-a*z/2, b-b*z/2)).resize((a, b), Image.LANCZOS); p.unlink(); im.save(p, quality=95)
    fr = d/'f'
if 'card' in sc:     # the end card: the last picture stays behind, dark and creeping closer, with the subscribe button and the like line
    from endcard import cards
    e0 = round(sc['card']['from']*fps); g = d/'g'; g.mkdir(); files = sorted(fr.glob('*.jpg'))[:e0]
    for i, p in enumerate(files): os.symlink(p.resolve(), g/f'{i:05d}.jpg')
    cards(files[-1], sc['card'], n-e0, fps, lambda i: g/f'{e0+i:05d}.jpg'); fr = g; W = [w for w in W if w[1] < sc['card']['from']-.01]
Image.new('RGBA', (1080, 1920 if KEY else 520)).save(d/'none.png'); L = []
if KEY: phrases(); silent()
for i in range(n):
    if KEY:
        c = [p for p in P_ if p[1] <= i/fps < p[2]]; L.append(pimg(c[-1], 0 if i/fps-c[-1][1] < 1/fps else 1) if c else d/'none.png'); continue
    t = i/fps; c = [w for w in W if w[1] <= t < w[2]]; L.append(img(c[-1][0], c[-1][3], min(2, int((t-c[-1][1])*fps)) if (t-c[-1][1])*fps < 3 and int((t-c[-1][1])*fps) in (1, 2) else 0, 250 if any(a-.02 <= c[-1][1] < b-.02 for a, b in LOW) else 0) if c else d/'none.png')
(d/'l.txt').write_text('\n'.join(f"file '{p}'\nduration {1/fps:.6f}" for p in L)+f"\nfile '{L[-1]}'\n")
out = ep/sc['out']; fc = ("[0]scale=1080:1920:flags=lanczos,unsharp=5:5:.55,curves=all='0/0 .06/.075 .14/.185 .5/.575 1/1',vignette=PI/6.5,noise=alls=7:allf=t+u[v];[1]format=rgba[c];[v][c]overlay=0:%d:shortest=1,format=yuv420p[o]" % (0 if KEY else 1130))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(fps), '-i', str(fr/'%05d.jpg'), '-f', 'concat', '-safe', '0', '-i', str(d/'l.txt'), '-i', str(ep/'mix.wav'), '-filter_complex', fc, '-map', '[o]', '-map', '2:a', '-r', str(fps), '-t', str(q['end']), '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '14M', '-bufsize', '28M', '-c:a', 'aac', '-aac_coder', 'fast', '-b:a', '320k', '-movflags', '+faststart', str(out)], check=True); print(out, os.path.getsize(out)//10**6, 'MB')
