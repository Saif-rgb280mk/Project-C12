"""End card for a part: SUBSCRIBE button that gets pressed, FOR PART N, and a like line, over the dark last picture."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
B = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'; EM = ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf', 109)
def emoji(ch, h): im = Image.new('RGBA', (136, 128)); ImageDraw.Draw(im).text((0, 0), ch, font=EM, embedded_color=True); im = im.crop(im.getbbox()); return im.resize((int(im.width*h/im.height), h), Image.LANCZOS)
def label(text, size, icon=None, fill='white', maxw=940):
    f = ImageFont.truetype(B, size); w = int(f.getlength(text)); ic = emoji(icon, int(size*1.05)) if icon else None; W = w+(ic.width+24 if ic else 0)+40; im = Image.new('RGBA', (W, int(size*1.6))); d = ImageDraw.Draw(im); d.text((20, im.height//2), text, font=f, anchor='lm', fill=fill, stroke_width=max(6, size//11), stroke_fill='black')
    if ic: im.alpha_composite(ic, (W-ic.width-6, (im.height-ic.height)//2))
    return im if im.width <= maxw else im.resize((maxw, int(im.height*maxw/im.width)), Image.LANCZOS)
def button(on):
    im = Image.new('RGBA', (860, 200)); d = ImageDraw.Draw(im); d.rounded_rectangle((10, 10, 850, 190), 90, fill=(70, 70, 74) if on else (232, 14, 20), outline='white', width=6); t = 'SUBSCRIBED' if on else 'SUBSCRIBE'; f = ImageFont.truetype(B, 96 if on else 104); ic = emoji('\U0001F514', 96); w = f.getlength(t)+24+ic.width; x = 430-w/2
    d.text((x, 100), t, font=f, anchor='lm', fill='white'); im.alpha_composite(ic, (int(x+f.getlength(t)+24), 52)); return im
def pop(t, t0): u = (t-t0)/.16; return 0 if u <= 0 else 1 if u >= 1.6 else min(u, 1)*(1+.10*max(0, 1-abs(u-1)/.6))
def cards(last, c, n, fps, path):
    bg = Image.open(last).convert('RGB').resize((1080, 1920), Image.LANCZOS); b0, b1 = button(False), button(True); two = label(c['big'], 150); lk = label(c['like'], 88, '\U0001F44D', (255, 224, 90))
    for i in range(n):
        t = i/fps; z = 1+.10*t; w, h = 1080/z, 1920/z; im = bg.crop((540-w/2, 760-760/z, 540+w/2, 760-760/z+h)).resize((1080, 1920), Image.BICUBIC); im = ImageEnhance.Brightness(im.filter(ImageFilter.GaussianBlur(min(7, t*40)))).enhance(max(.42, 1-t*4)); pr = c['press']; s = pop(t, .04)*(.90 if pr-.08 < t < pr+.05 else 1)
        for a, y, k in ((b1 if t >= pr else b0, 760, s), (two, 965, pop(t, .16)), (lk, 1145, pop(t, .55)*(1+.05*(int(t*4) % 2)))):
            if k > .02: a = a.resize((max(1, int(a.width*k)), max(1, int(a.height*k))), Image.LANCZOS); im.paste(a, (540-a.width//2, y-a.height//2), a)
        im.save(path(i), quality=95)
