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
    for f in fs: shutil.copy(f, src); shutil.copy(os.path.join(out, 'r_' + os.path.basename(f)), src)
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
for q in 'LR':   # elbow: how far it stands out sideways from the shoulder (m), widest frame
    o = max(abs(fr['arms'][q][2][0] - fr['arms'][q][1][0]) / M for fr in m['frames']); notes.append(f'elbow{q} {o * 100:.0f}cm')
print(f'CHECK {cid}: {len(fs)}/{len(A["frames"])} fr {m["w"]}x{m["h"]} | ' + '; '.join(notes))
# paint
pick = sorted({round(i * (n - 1) / min(23, max(1, n - 1))) for i in range(min(24, n))}); bigk = sorted({pick[round(q * (len(pick) - 1))] for q in (0.0, 0.34, 0.67, 1.0)}); C = {}
for k in pick:
    a = np.asarray(Image.open(f'{lib}/{nid}/f{k:04d}.png').convert('RGBA')); g = np.asarray(Image.open(f'{lib}/{nid}/r{k:04d}.png').convert('L')); open(f'{W}/{cid}_{k}.a', 'wb').write(a.tobytes()); open(f'{W}/{cid}_{k}.r', 'wb').write(g.tobytes())
jobs = [f'{cid}:{k}' for k in pick]; ps = [subprocess.Popen(['node', os.path.join(HERE, 'k15paint.mjs'), KIT, W, *jobs[i::4]]) for i in range(4) if jobs[i::4]]; [p.wait() for p in ps]
def img(k):
    f = f'{W}/{cid}_{k}.o'
    if not os.path.exists(f): return Image.new('RGB', (m['w'], m['h']), 'red')
    I = Image.fromarray(np.frombuffer(open(f, 'rb').read(), np.uint8).reshape(m['h'], m['w'], 4), 'RGBA'); b = Image.new('RGB', I.size, (196, 214, 160)); b.paste(I, (0, 0), I); return b
def sheet(T, width, path, q=86):
    rows = [[]]; x = 0
    for t in T:
        if x + t.width > width and rows[-1]: rows.append([]); x = 0
        rows[-1].append(t); x += t.width + 6
    H = [max(t.height for t in r) for r in rows]; S = Image.new('RGB', (max(sum(t.width + 6 for t in r) for r in rows), sum(H) + 6 * len(rows)), 'white'); y = 0
    for r, h in zip(rows, H):
        x = 0
        for t in r: S.paste(t, (x, y)); x += t.width + 6
        y += h + 6
    S.save(path, quality=q)
T = []
for k in pick:
    b = img(k); s = min(300 / b.height, 330 / b.width); b = b.resize((max(1, int(b.width * s)), max(1, int(b.height * s))), Image.LANCZOS); ImageDraw.Draw(b).text((3, 3), f'{cid} {ix[k]}', fill='black'); T.append(b)
sheet(T, 1900, f'{out}/sheet_{cid}.jpg')
T = []
for k in bigk:
    b = img(k); s = min(1.0, 900 / b.height, 900 / b.width); b = b.resize((int(b.width * s), int(b.height * s)), Image.LANCZOS); ImageDraw.Draw(b).text((3, 3), f'{cid} {ix[k]}', fill='black'); T.append(b)
sheet(T, 1900, f'{out}/big_{cid}.jpg', 90)
for f in glob.glob(f'{out}/*.png'): os.remove(f)
if full: open(f'{lib}/RELEASE', 'w').write(nid)
