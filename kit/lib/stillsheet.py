"""kit/lib/stillsheet.py (Shorts library, 2026-11-25): a phone-size contact sheet of PNG stills (filmc --stills output: t0001.50.png ...),
or of frames pulled from an mp4 at a given fps.
  python -X utf8 kit/lib/stillsheet.py <stills dir> <out.jpg> [--tile 240] [--cols 8]
  python -X utf8 kit/lib/stillsheet.py <video.mp4> <out.jpg> --fps 1 [--from 0 --to 3] [--tile 180] [--cols 10]"""
import pathlib
import subprocess
import sys
import tempfile

from PIL import Image, ImageDraw

a = sys.argv[1:]
src, out = pathlib.Path(a[0]), pathlib.Path(a[1])
opt = lambda k, d: type(d)(a[a.index(k) + 1]) if k in a else d
tile, cols = opt('--tile', 240), opt('--cols', 8)
items = []
if src.suffix.lower() == '.mp4':
    fps, t0, t1 = opt('--fps', 1.0), opt('--from', 0.0), opt('--to', 0.0)
    tmp = pathlib.Path(tempfile.mkdtemp())
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(t0), '-i', str(src)] + (['-t', str(t1 - t0)] if t1 else []) + ['-vf', f'fps={fps},scale={tile}:-1', str(tmp / 'f%05d.png')]
    subprocess.run(cmd, check=True)
    for i, p in enumerate(sorted(tmp.glob('f*.png'))):
        items.append((Image.open(p).convert('RGB'), f'{t0 + i / fps:.2f}s'))
else:
    for p in sorted(src.glob('*.png')):
        im = Image.open(p).convert('RGB')
        items.append((im.resize((tile, int(tile * im.size[1] / im.size[0])), Image.LANCZOS), p.stem.lstrip('t').lstrip('0') + 's'))
th = max(i[0].size[1] for i in items)
rows = (len(items) + cols - 1) // cols
sheet = Image.new('RGB', (cols * (tile + 4) + 4, rows * (th + 22) + 4), (12, 12, 16))
d = ImageDraw.Draw(sheet)
for k, (im, lab) in enumerate(items):
    x, y = 4 + (k % cols) * (tile + 4), 4 + (k // cols) * (th + 22)
    sheet.paste(im, (x, y))
    d.text((x + 3, y + th + 4), lab, fill=(230, 230, 230))
out.parent.mkdir(parents=True, exist_ok=True)
sheet.save(out, quality=86)
print('SHEET', out, len(items))
