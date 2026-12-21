# K8b local compose (PIL + ffmpeg, no Blender): people PNGs over the plates -> mp4 per look, A|B side by side, 3-moment stills.
#   python -I compose_b.py <runs dir (searched recursively)> <out dir> [moments f1,f2,f3]
import sys, os, glob, json, subprocess, shutil
from PIL import Image, ImageDraw, ImageFont
runs, out = sys.argv[1], sys.argv[2]
LIB = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'plates', 'lib')
W, H = 1080, 1920


def layer(plate, name):
    return Image.open(os.path.join(LIB, plate, name + '.png')).convert('RGBA').resize((W, H), Image.LANCZOS)


BED = layer('bed_teen_s', 'back'); ERB = layer('er_adult_b', 'back'); ERM = layer('er_adult_b', 'mid')
files = {os.path.basename(p): p for p in glob.glob(os.path.join(runs, '**', '*.png'), recursive=True)}
shots = {}
for p in glob.glob(os.path.join(runs, '**', 'shots_*.json'), recursive=True):
    d = json.load(open(p)); shots[os.path.basename(p)[6]] = d
try:
    FONT = ImageFont.truetype('arialbd.ttf', 46)
except Exception:
    FONT = ImageFont.load_default()


def frame(look, f):
    n1 = shots[look]['N1']; ch = Image.open(files[f'{look}_{f:04d}.png']).convert('RGBA')
    if ch.size != (W, H): ch = ch.resize((W, H), Image.LANCZOS)
    if f < n1:
        im = BED.copy(); im.alpha_composite(ch)
    else:
        im = ERB.copy(); im.alpha_composite(ch)
        mk = files.get(f'mask_{look}_{f:04d}.png')
        mid = ERM.copy()
        if mk:
            m = Image.open(mk).convert('L').resize((W, H))
            a = mid.getchannel('A'); a = Image.composite(Image.new('L', (W, H), 0), a, m); mid.putalpha(a)
        im.alpha_composite(mid)
    return im.convert('RGB')


os.makedirs(out, exist_ok=True)
looks = [l for l in 'AB' if l in shots]
nf = min(shots[l]['NF'] for l in looks)
frames = sorted({int(k[2:6]) for k in files if k[:2] in ('A_', 'B_') and k[2:6].isdigit()})
tmp = os.path.join(out, '_frames'); os.makedirs(tmp, exist_ok=True)
NAMES = {'A': 'K8b look A realistic.mp4', 'B': 'K8b look B cartoony.mp4'}
LBL = {'A': 'A  realistic', 'B': 'B  cartoony'}
for look in looks:
    d = os.path.join(tmp, look); os.makedirs(d, exist_ok=True)
    for i, f in enumerate(frames):
        if f'{look}_{f:04d}.png' in files: frame(look, f).save(os.path.join(d, f'{i:04d}.png'))
if len(looks) == 2:
    d = os.path.join(tmp, 'AB'); os.makedirs(d, exist_ok=True)
    pw, ph = 720, 1280
    for i, f in enumerate(frames):
        sb = Image.new('RGB', (pw * 2 + 12, ph + 70), (18, 18, 22)); dr = ImageDraw.Draw(sb)
        for k, look in enumerate('AB'):
            im = Image.open(os.path.join(tmp, look, f'{i:04d}.png')).resize((pw, ph), Image.LANCZOS)
            x = k * (pw + 12); sb.paste(im, (x, 70)); dr.text((x + 20, 10), LBL[look], font=FONT, fill=(255, 255, 255))
        sb.save(os.path.join(d, f'{i:04d}.png'))
step = frames[1] - frames[0] if len(frames) > 1 else 1
fr = 15 / step


def mp4(src, dst, crf):
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-framerate', f'{fr}', '-i', os.path.join(src, '%04d.png'), '-vf', 'fps=30,format=yuv420p',
           '-c:v', 'libx264', '-crf', str(crf), '-preset', 'medium', '-movflags', '+faststart', dst]
    subprocess.run(cmd, check=True)


for look in looks: mp4(os.path.join(tmp, look), os.path.join(out, NAMES[look]), 18)
if len(looks) == 2: mp4(os.path.join(tmp, 'AB'), os.path.join(out, 'K8b A vs B side by side.mp4'), 21)
# the same 3 moments for both looks
mom = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
if mom and len(looks) == 2:
    tw, th = 540, 960; sheet = Image.new('RGB', (tw * 3 + 40, th * 2 + 140), (18, 18, 22)); dr = ImageDraw.Draw(sheet)
    for r, look in enumerate('AB'):
        dr.text((16, 10 + r * (th + 70)), LBL[look], font=FONT, fill=(255, 255, 255))
        for c, f in enumerate(mom):
            sheet.paste(frame(look, f).resize((tw, th), Image.LANCZOS), (c * (tw + 20), 70 + r * (th + 70)))
    sheet.save(os.path.join(out, 'K8b A vs B - 3 moments.jpg'), quality=90)
shutil.rmtree(tmp)
print('composed', looks, len(frames), 'frames ->', out)
