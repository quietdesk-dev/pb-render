"""K15: check sheets of ONE packed clip, painted like the engine does: python k15sheets.py <clip folder> <clip id without _k13> <out dir> [source frame numbers]
sheet_<id>.jpg = up to 24 frames, big_<id>.jpg = 4 frames at full size. Works on the runner and on the PC (needs node; kit = ../kit/lib next to this file). Exit 3 = a frame could not be painted."""
import sys, os, json, subprocess, tempfile, shutil
import numpy as np
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); KIT = os.environ.get('K13_KIT') or os.path.join(HERE, '..', 'kit', 'lib'); D, cid, out = sys.argv[1:4]; m = json.load(open(f'{D}/clip.json')); n = m['n']
ix = [int(x) for x in sys.argv[4].split(',')] if len(sys.argv) > 4 else list(range(n)); W = tempfile.mkdtemp(); shutil.copy(f'{D}/clip.json', f'{W}/{cid}.json'); bad = 0
pick = sorted({round(i * (n - 1) / min(23, max(1, n - 1))) for i in range(min(24, n))}); bigk = sorted({pick[round(q * (len(pick) - 1))] for q in (0.0, 0.34, 0.67, 1.0)}); C = {}
for k in pick:
    a = np.asarray(Image.open(f'{D}/f{k:04d}.png').convert('RGBA')); g = np.asarray(Image.open(f'{D}/r{k:04d}.png').convert('L')); open(f'{W}/{cid}_{k}.a', 'wb').write(a.tobytes()); open(f'{W}/{cid}_{k}.r', 'wb').write(g.tobytes())
J = [f'{cid}:{k}' for k in pick]; P = int(os.environ.get('K13_JOBS', '4')); ps = [subprocess.Popen(['node', os.path.join(HERE, 'k15paint.mjs'), KIT, W, *J[i::P]]) for i in range(P) if J[i::P]]; [p.wait() for p in ps]
def img(k):
    global bad
    f = f'{W}/{cid}_{k}.o'
    if not os.path.exists(f): bad += 1; return Image.new('RGB', (m['w'], m['h']), 'red')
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
for ks, mh, mw, name, q in ((pick, 300, 330, 'sheet', 86), (bigk, 900, 900, 'big', 90)):
    T = []
    for k in ks:
        b = img(k); s = min(1.0, mh / b.height, mw / b.width); b = b.resize((max(1, int(b.width * s)), max(1, int(b.height * s))), Image.LANCZOS); ImageDraw.Draw(b).text((3, 3), f'{cid} {ix[k]}', fill='black'); T.append(b)
    sheet(T, 1900, f'{out}/{name}_{cid}.jpg', q)
shutil.rmtree(W, ignore_errors=True); sys.exit(3 if bad else 0)
