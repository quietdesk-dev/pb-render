# sheet.py out.jpg cols w label:path ...  (small labelled contact sheet; layers over back)
import sys, os
from PIL import Image, ImageDraw, ImageFont
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); items = sys.argv[4:]; h = round(w*16/9); L = 26
f = next(ImageFont.truetype(p, 17) for p in ('C:/Windows/Fonts/arialbd.ttf', '/usr/share/fonts/truetype/msttcorefonts/Arial_Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') if os.path.exists(p)); rows = -(-len(items)//cols); S = Image.new('RGB', (cols*w, rows*(h+L)), '#111')
D = ImageDraw.Draw(S)
for i, d in enumerate(items):
    n = os.path.basename(d.rstrip('/')); im = Image.open(d+'/back.png').convert('RGBA').resize((w,h), Image.LANCZOS)
    import json
    for l in json.load(open(d+'/meta.json'))['layers'][1:]: im.alpha_composite(Image.open(f'{d}/{l}.png').convert('RGBA').resize((w,h), Image.LANCZOS))
    x, y = i%cols*w, i//cols*(h+L); S.paste(im.convert('RGB'), (x, y+L)); D.text((x+6, y+3), n, fill='#fff', font=f)
S.save(out, quality=88)
