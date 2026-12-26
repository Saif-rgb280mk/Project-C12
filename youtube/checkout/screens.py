"""The pictures on the checkout's screen, cut from the camera shots.  python3 screens.py STILLSDIR   (stills s_831.0, s_841.6, s_832.0, s_842.4)"""
import sys, os; from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
d, o = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), 'screens'); os.makedirs(o, exist_ok=True); W, H = 960, 680; F = lambda s: ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-Black.otf', s)
def cam(t, tm, day, size=(W, H), k=1):
    im = Image.open(f'{d}/s_{t}.jpg').convert('RGB'); a, b = im.size; h = a*H/W; y = b*.50-h/2; im = im.crop((0, int(y), a, int(y+h))).resize((W, H), Image.LANCZOS); im = ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(.45)).enhance(1.55); dr = ImageDraw.Draw(im, 'RGBA')
    [dr.line((0, y, W, y), fill=(0, 0, 0, 60), width=2) for y in range(0, H, 6)]; dr.ellipse((34, 34, 62, 62), fill=(230, 40, 30)); dr.text((78, 48), 'CAM 04', font=F(42), anchor='lm', fill='white'); dr.text((W-34, 48), tm, font=F(42), anchor='rm', fill='white')
    if day: w = dr.textlength(day, F(78)); dr.rectangle((W/2-w/2-26, H-138, W/2+w/2+26, H-32), fill=(0, 0, 0, 210)); dr.text((W/2, H-85), day, font=F(78), anchor='mm', fill=(255, 214, 64))
    return im
cam('831.0', '3:07 AM', '').save(o+'/v307.jpg', quality=92); cam('831.0', '3:07 AM', 'YESTERDAY').save(o+'/yest.jpg', quality=92); cam('841.6', '3:08 AM', '').save(o+'/v308.jpg', quality=92)
g = Image.new('RGB', (W, H), (8, 14, 16)); T = [cam(t, '', '').resize((180, 128)) for t in ('831.0', '832.0')]; dr = ImageDraw.Draw(g); n = 400
for j in range(4):
    for i in range(5): x, y = 12+i*189, 84+j*148; g.paste(T[(i+j) % 2], (x, y)); dr.text((x+6, y+124), f'NIGHT {n}', font=F(20), anchor='ls', fill='white'); n -= 1
dr.text((W/2, 44), '400 VIDEOS  -  SAM', font=F(50), anchor='mm', fill=(255, 214, 64)); g.save(o+'/grid.jpg', quality=92)
def say(name, rows, bg, fg):
    im = Image.new('RGB', (W, H), bg); dr = ImageDraw.Draw(im); y = H/2-(len(rows)-1)*75
    for t, s in rows: dr.text((W/2, y), t, font=F(s), anchor='mm', fill=fg); y += 150
    im.save(f'{o}/{name}.jpg', quality=92)
say('wel', [('WELCOME', 130), ('BACK, SAM', 150)], (120, 4, 4), 'white'); say('own', [('USE YOUR', 130), ('OWN BAG?', 140)], (120, 4, 4), 'white'); say('take', [('PLEASE TAKE', 118), ('YOUR BAG', 140)], (120, 4, 4), 'white')
