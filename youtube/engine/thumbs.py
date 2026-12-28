"""Finished thumbnails.  python3 thumbs.py SERIES STILLSDIR OUTDIR"""
import sys, os; from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parent.parent/sys.argv[1])]; import guide_data as g
F = ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf', 150); Y = getattr(g, "THUMB_Y", {1: 1330, 2: 760, 3: 150, 4: 1330})
for n, (_, words, t) in g.THUMB.items():
    f = Path(sys.argv[2])/f's_{t}.jpg'
    if not f.exists(): continue
    im = Image.open(f).convert('RGB').resize((1080, 1920), Image.LANCZOS); im = ImageEnhance.Contrast(ImageEnhance.Brightness(im).enhance(1.42)).enhance(1.12); im = ImageEnhance.Color(im).enhance(1.12).filter(ImageFilter.UnsharpMask(3, 60)); f_ = F
    while ImageDraw.Draw(im).textlength(words, f_) > 960: f_ = f_.font_variant(size=f_.size-4)
    sh = Image.new('RGBA', im.size); ImageDraw.Draw(sh).text((540, Y[n]+8), words, font=f_, anchor='mm', fill=(0, 0, 0, 255), stroke_width=22, stroke_fill=(0, 0, 0, 220)); im.paste(sh.filter(ImageFilter.GaussianBlur(12)), (0, 0), sh.filter(ImageFilter.GaussianBlur(12)))
    ImageDraw.Draw(im).text((540, Y[n]), words, font=f_, anchor='mm', fill=(255, 214, 64) if n in (1, 3) else (255, 255, 255), stroke_width=8, stroke_fill=(0, 0, 0)); os.makedirs(sys.argv[3], exist_ok=True); im.save(f'{sys.argv[3]}/thumb{n}.jpg', quality=88)
