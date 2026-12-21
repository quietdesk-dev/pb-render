# K8 local compose (light, PIL only): turnaround sheets + plate composites (1080x1920) from the cloud PNGs.
#   python -I compose.py <run download dir> <out dir>
import sys, os, glob, json, shutil
from PIL import Image, ImageDraw, ImageFont

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True); os.makedirs(os.path.join(out, 'transparent'), exist_ok=True)
PL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'plates', 'lib')
files = {os.path.basename(f)[:-4]: f for f in glob.glob(os.path.join(src, '**', '*.png'), recursive=True)}
try:
    FONT = ImageFont.truetype('arialbd.ttf', 34); FS = ImageFont.truetype('arial.ttf', 26)
except OSError:
    FONT = FS = ImageFont.load_default()


def sheet(tag, title):
    names = sorted((k for k in files if k.startswith(tag + '_turn')), key=lambda k: int(k.split('_turn')[1].split('_')[0]))
    if not names: return
    ims = [Image.open(files[k]).convert('RGBA') for k in names]
    for k in names: shutil.copy(files[k], os.path.join(out, 'transparent', f'{k}.png'))
    bbs = [im.getbbox() for im in ims]
    top = min(b[1] for b in bbs); bot = max(b[3] for b in bbs); wmax = max(b[2] - b[0] for b in bbs)
    S = min(840 / (bot - top), 340 / wmax)
    bg = Image.new('RGBA', (1080, 1920), (236, 233, 227, 255)); d = ImageDraw.Draw(bg)
    d.text((40, 30), title, fill=(40, 34, 48), font=FONT)
    labels = ['front', '3/4 front', 'side', '3/4 back', 'back']
    cells = [(180, 960), (540, 960), (900, 960), (360, 1880), (720, 1880)]
    for i, (im, b) in enumerate(zip(ims, bbs)):
        cx = (b[0] + b[2]) / 2
        cr = im.crop((int(cx - wmax / 2 - 4), top, int(cx + wmax / 2 + 4), bot))
        cr = cr.resize((int(cr.width * S), int(cr.height * S)), Image.LANCZOS)
        x, yb = cells[i]
        d.ellipse((x - 110, yb - 14, x + 110, yb + 10), fill=(214, 209, 200, 255))
        bg.alpha_composite(cr, (int(x - cr.width / 2), int(yb - cr.height)))
        d.text((x - 60, yb - cr.height - 40), labels[i], fill=(90, 84, 96), font=FS)
    bg.convert('RGB').save(os.path.join(out, f'K8 {title} turnaround.png'))


def plate(name, layers, png, outname):
    if png not in files: return
    lay = [Image.open(os.path.join(PL, name, l + '.png')).convert('RGBA').resize((1080, 1920), Image.LANCZOS) for l in layers]
    ch = Image.open(files[png]).convert('RGBA')
    base = lay[0].copy(); base.alpha_composite(ch)
    for l in lay[1:]: base.alpha_composite(l)
    base.convert('RGB').save(os.path.join(out, outname))
    shutil.copy(files[png], os.path.join(out, 'transparent', png + '.png'))


sheet('hero', 'HERO'); sheet('doctor', 'DOCTOR')
plate('bed_teen_a', ['back', 'mid'], 'scene_bed', 'K8 hero sitting in bed with the medicine box.png')
plate('er_adult_b', ['back', 'mid'], 'scene_er', 'K8 hero in the ER bed + doctor.png')
plate('kitchen2_e', ['back', 'mid', 'island'], 'scene_kitchen', 'K8 hero standing 3-4 idle.png')
for k in files:
    if '_face_' in k or k.endswith('_hand'):
        os.makedirs(os.path.join(out, 'checks'), exist_ok=True); shutil.copy(files[k], os.path.join(out, 'checks', k + '.png'))
print('composed ->', out)
