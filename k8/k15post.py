"""K15 (12-22) cloud post step: python3 k8/k15post.py <out dir> <clip id> <lib dir>
Packs the rendered frames (k13pack: crop, region maps, collar), runs the number checks, paints the frames like the engine does and makes two check sheets:
  sheet_<id>.jpg = up to 24 frames of the whole clip, big_<id>.jpg = 4 frames at full size (neck to hips + hands). A test render (only=...) packs just its frames and is never released.
Leaves out/ with sheets, logs and anchors only (no frames). Writes <lib>/RELEASE when the clip is complete."""
import sys, os, json, glob, subprocess, shutil, math
import numpy as np
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); KIT = os.path.join(HERE, '..', 'kit', 'lib'); out, cid, lib = sys.argv[1:4]; nid = cid + '_k13'
fs = sorted(f for f in glob.glob(f'{out}/{cid}_*.png') if f[-8:-4].isdigit()); an = f'{out}/anchors_{cid}.json'
if not fs or not os.path.exists(an): print('NO FRAMES', cid); sys.exit(1)
A = json.load(open(an)); full = len(fs) == len(A['frames']); notes = []; ix = [int(f[-8:-4]) for f in fs]; src = out
if not full:
    src = lib + '_src'; os.makedirs(src, exist_ok=True); B = dict(A); B['frames'] = [A['frames'][i] for i in ix]; json.dump(B, open(f'{src}/anchors_{cid}.json', 'w'))
    for f in fs: shutil.copy(f, src); os.path.exists(os.path.join(out, 'r_' + os.path.basename(f))) and shutil.copy(os.path.join(out, 'r_' + os.path.basename(f)), src)
r = subprocess.run([sys.executable, os.path.join(HERE, 'k13pack.py'), src, cid, nid, lib], capture_output=True, text=True, env={**os.environ, 'K13_KIT': KIT, 'K13_JOBS': '4'}); print(r.stdout[-900:], r.stderr[-1500:])
if r.returncode: print('PACKFAIL', cid); sys.exit(2)
m = json.load(open(f'{lib}/{nid}/clip.json')); n = m['n']; M = m['pxPerM']; W = lib + '_raw'; os.makedirs(W, exist_ok=True); json.dump(m, open(f'{W}/{cid}.json', 'w')); shutil.copy(f'{W}/{cid}.json', f'{out}/clip_{cid}.json')
# number checks
edge = 0; big = []
for f in fs:
    a = np.asarray(Image.open(f).convert('RGBA'))[:, :, 3]; edge += bool(A['camera'] != 'plate' and max(a[:2].max(), a[-2:].max(), a[:, :2].max(), a[:, -2:].max()) > 40)
if edge: notes.append(f'EDGE {edge}')
if full and A.get('loop'):
    g = lambda k: np.asarray(Image.open(f'{lib}/{nid}/f{k:04d}.png').convert('RGBA').reduce(4)).astype(np.float32)
    s = [float(np.abs(g(i) - g((i + 1) % n)).mean()) for i in list(range(0, n, max(1, n // 12))) + [n - 1]]; notes.append(f'seam {s[-1]:.1f} (steps {np.mean(s[:-1]):.1f} max {max(s[:-1]):.1f})')
sl = 0.0
for i in range(1, len(A['frames'])):
    for q in 'LR':
        a0, a1 = A['frames'][i - 1]['feet'][q], A['frames'][i]['feet'][q]
        if a0[2] and a1[2]: sl = max(sl, math.hypot(a1[0] - a0[0], a1[1] - a0[1]) / A['pxPerM'])
if A['kind'] == 'feet' and sl > 0.035: notes.append(f'SLIDE {sl * 100:.1f}cm')
for q in ('LR' if A['char'] != 'dog' else ''):   # elbow: how far it stands out sideways from the shoulder (m), widest frame
    o = max(abs(fr['arms'][q][2][0] - fr['arms'][q][1][0]) / M for fr in m['frames']); notes.append(f'elbow{q} {o * 100:.0f}cm')
print(f'CHECK {cid}: {len(fs)}/{len(A["frames"])} fr {m["w"]}x{m["h"]} | ' + '; '.join(notes))
if A['char'] == 'dog':
    T = [Image.open(f'{lib}/{nid}/f{k:04d}.png').convert('RGBA') for k in range(n)]; bg = lambda im, s: (lambda q: (q.paste(im, (0, 0), im), q.resize((int(im.width * s), int(im.height * s))))[1])(Image.new('RGB', im.size, '#C5D6A0'))
    for nm, ks, s in (('sheet', list(range(0, n, max(1, n // 24)))[:24], 0.3), ('big', [0, n // 3, 2 * n // 3, n - 1], 0.8)):
        t = [bg(T[k], s) for k in ks]; c = 8 if nm == 'sheet' else 4; S = Image.new('RGB', (c * (t[0].width + 4), -(-len(t) // c) * (t[0].height + 4)), 'white'); [S.paste(x, (i % c * (x.width + 4), i // c * (x.height + 4))) for i, x in enumerate(t)]; S.save(f'{out}/{nm}_{cid}.jpg', quality=88)
    for f in glob.glob(f'{out}/*.png'): os.remove(f)
    if full: open(f'{lib}/RELEASE', 'w').write(nid)
    sys.exit(0)
# paint (k15sheets.py)
r = subprocess.run([sys.executable, os.path.join(HERE, 'k15sheets.py'), f'{lib}/{nid}', cid, out, ','.join(map(str, ix))])
for f in glob.glob(f'{out}/*.png'): os.remove(f)
if full and not r.returncode: open(f'{lib}/RELEASE', 'w').write(nid)
if r.returncode: print('::error::PAINTFAIL', cid); sys.exit(3)
