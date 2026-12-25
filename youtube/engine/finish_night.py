"""Frames + words + mix -> finished Short: 1080x1920, film grade, grain, one bold caption word at a time.  Usage: python3 finish_night.py FRAMES EPISODE [fps] [frame step]"""
import sys, json, subprocess, tempfile, os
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
Image.new('RGBA', (1080, 520)).save(d/'none.png'); L = []
for i in range(n):
    t = i/fps; c = [w for w in W if w[1] <= t < w[2]]; L.append(img(c[-1][0], c[-1][3], min(2, int((t-c[-1][1])*fps)) if (t-c[-1][1])*fps < 3 and int((t-c[-1][1])*fps) in (1, 2) else 0, 250 if any(a-.02 <= c[-1][1] < b-.02 for a, b in LOW) else 0) if c else d/'none.png')
(d/'l.txt').write_text('\n'.join(f"file '{p}'\nduration {1/fps:.6f}" for p in L)+f"\nfile '{L[-1]}'\n")
out = ep/sc['out']; fc = ("[0]scale=1080:1920:flags=lanczos,unsharp=5:5:.55,curves=all='0/0 .06/.075 .14/.185 .5/.575 1/1',vignette=PI/6.5,noise=alls=7:allf=t+u[v];[1]format=rgba[c];[v][c]overlay=0:1130:shortest=1,format=yuv420p[o]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(fps), '-i', str(fr/'%05d.jpg'), '-f', 'concat', '-safe', '0', '-i', str(d/'l.txt'), '-i', str(ep/'mix.wav'), '-filter_complex', fc, '-map', '[o]', '-map', '2:a', '-r', str(fps), '-t', str(q['end']), '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '14M', '-bufsize', '28M', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', str(out)], check=True); print(out, os.path.getsize(out)//10**6, 'MB')
