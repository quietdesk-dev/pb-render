# K8 post step (plain python, after Blender): asset thumbnail sheet from the CC0 packs (probe only).
import sys, os, zipfile, glob, io
out, part = sys.argv[1], sys.argv[2]
if part != 'probe':
    sys.exit(0)
from PIL import Image, ImageDraw
items = []
for z in sorted(glob.glob(os.path.expanduser('~/mh/packs/*.zip'))):
    with zipfile.ZipFile(z) as zf:
        for n in zf.namelist():
            p = n.split('/')
            if n.endswith('.thumb') and p[0] in ('clothes', 'hair', 'eyebrows') and len(p) == 3:
                try:
                    im = Image.open(io.BytesIO(zf.read(n))).convert('RGB').resize((160, 160))
                    items.append((p[0][0] + ':' + p[1], im))
                except Exception as e:
                    print('thumb fail', n, e)
cols = 10; rows = (len(items) + cols - 1) // cols
sh = Image.new('RGB', (cols * 160, rows * 180), 'white'); d = ImageDraw.Draw(sh)
for i, (name, im) in enumerate(items):
    x, y = (i % cols) * 160, (i // cols) * 180
    sh.paste(im, (x, y)); d.text((x + 2, y + 162), name[:28], fill='black')
sh.save(os.path.join(out, 'thumbs.jpg'), quality=88)
print('thumbs', len(items))
