"""kit/lib/platesheet.py (Shorts library, 2026-11-25): a contact sheet of rendered plates: every angle composited (back + its cut layers),
the 9:16 frame at z=1 (the camera's default view) outlined, the named points drawn as dots, the label under each tile.

  python -X utf8 kit/lib/platesheet.py <plates dir> <out.jpg> [--tile 360] [--only a,b,c] [--crop]   (--crop = only the 9:16 frame part)
Tile 360 px wide = phone size (review it harshly at that size)."""
import json
import pathlib
import sys

from PIL import Image, ImageDraw, ImageFont

a = sys.argv[1:]
src, out = pathlib.Path(a[0]), pathlib.Path(a[1])
tile = int(a[a.index('--tile') + 1]) if '--tile' in a else 360
only = a[a.index('--only') + 1].split(',') if '--only' in a else None
crop = '--crop' in a
dirs = [d for d in sorted(src.iterdir()) if (d / 'meta.json').exists() and (only is None or d.name in only)]
tiles = []
for d in dirs:
    m = json.loads((d / 'meta.json').read_text())
    im = Image.open(d / 'back.png').convert('RGBA')
    for L in m.get('layers', ['back'])[1:]:
        p = d / f'{L}.png'
        if p.exists():
            im.alpha_composite(Image.open(p).convert('RGBA'))
    W, H = im.size
    dr = ImageDraw.Draw(im)
    fw, fh = W / 1.5, H / 1.5                      # the 1080x1920 frame at z = 1 (plate = 1.5x a frame)
    fx, fy = (W - fw) / 2, (H - fh) / 2
    for k, (x, y, *_) in m.get('points', {}).items():
        x, y = x * m.get('px', 1), y * m.get('px', 1)
        dr.ellipse([x - 9, y - 9, x + 9, y + 9], outline=(255, 255, 0, 255), width=4)
        dr.text((x + 12, y - 10), k, fill=(255, 255, 0, 255))
    if crop:
        im = im.crop((int(fx), int(fy), int(fx + fw), int(fy + fh)))
    else:
        dr.rectangle([fx, fy, fx + fw, fy + fh], outline=(0, 255, 255, 255), width=5)
    im = im.convert('RGB')
    th = int(tile * im.size[1] / im.size[0])
    im = im.resize((tile, th), Image.LANCZOS)
    can = Image.new('RGB', (tile, th + 26), (20, 20, 26))
    can.paste(im, (0, 0))
    ImageDraw.Draw(can).text((6, th + 6), d.name, fill=(240, 240, 240))
    tiles.append(can)
cols = min(5, len(tiles))
rows = (len(tiles) + cols - 1) // cols
th = max(t.size[1] for t in tiles)
sheet = Image.new('RGB', (cols * (tile + 8) + 8, rows * (th + 8) + 8), (10, 10, 14))
for i, t in enumerate(tiles):
    sheet.paste(t, (8 + (i % cols) * (tile + 8), 8 + (i // cols) * (th + 8)))
out.parent.mkdir(parents=True, exist_ok=True)
sheet.save(out, quality=88)
print('SHEET', out, len(tiles), 'plates')
