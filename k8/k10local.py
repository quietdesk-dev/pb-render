"""K10 local side (laptop, no Blender): pull a k8.yml run's clip frames, check them, make 2 fps sheets, pack them into the clip library.
  python -I k10local.py pull <run_id> <tag>            -> Videos/Powerbound/shorts-v3/K10/_runs/<tag>/  (then deletes that run's k8-<tag>-* artifacts)
  python -I k10local.py check <tag> [id ...]           checks + sheets (K10/sheets/<id>.jpg); prints one line per clip
  python -I k10local.py pack <tag> <id ...>            cliplib.py add (one clip at a time, low memory)
Checks: EDGE (alpha touches the render border = cut off), ISLANDS (stray parts), SLIDE (planted foot moves > 3.5 cm), SEAM (loop end != start),
        HANDS (a hand anchor that never moves = frozen), size.
"""
import sys, os, json, glob, subprocess, math
import numpy as np
from PIL import Image, ImageDraw

ROOT = 'C:/Users/ycbar/Videos/Powerbound/shorts-v3/K10'
CLIPLIB = 'C:/Users/ycbar/OneDrive/Documents/The Trial studio/shorts2d/kit/lib/cliplib.py'
REPO = 'quietdesk-dev/pb-render'


def sh(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def pull(run, tag):
    d = os.path.join(ROOT, '_runs', tag); os.makedirs(d, exist_ok=True)
    r = sh(['gh', 'run', 'download', run, '-R', REPO, '-D', d]); print(r.stdout[-400:], r.stderr[-400:])
    a = sh(['gh', 'api', f'repos/{REPO}/actions/runs/{run}/artifacts', '--jq', '.artifacts[] | "\\(.id) \\(.name)"'])
    for ln in a.stdout.split('\n'):
        if not ln.strip(): continue
        aid, nm = ln.split(' ', 1)
        if nm.startswith(f'k8-{tag}-'):
            x = sh(['gh', 'api', '-X', 'DELETE', f'repos/{REPO}/actions/artifacts/{aid}']); print('deleted', nm, x.returncode)


def clips_in(tag):
    out = {}
    for an in glob.glob(os.path.join(ROOT, '_runs', tag, '*', 'anchors_*.json')):
        cid = os.path.basename(an)[8:-5]; out[cid] = (an, os.path.dirname(an))
    return out


def frames_of(d, cid):
    return sorted(f for f in glob.glob(os.path.join(d, f'{cid}_*.png')) if os.path.basename(f)[len(cid) + 1:-4].isdigit())


def islands(a):
    from collections import deque
    m = a[::4, ::4] > 128; H, W = m.shape; seen = np.zeros_like(m); sizes = []
    for y in range(H):
        for x in range(W):
            if m[y, x] and not seen[y, x]:
                q = deque([(y, x)]); seen[y, x] = 1; n = 0
                while q:
                    cy, cx = q.popleft(); n += 1
                    for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                        if 0 <= ny < H and 0 <= nx < W and m[ny, nx] and not seen[ny, nx]: seen[ny, nx] = 1; q.append((ny, nx))
                sizes.append(n)
    return sorted(sizes, reverse=True)


def check(tag, ids=None):
    os.makedirs(os.path.join(ROOT, 'sheets'), exist_ok=True); res = {}
    for cid, (an, d) in sorted(clips_in(tag).items()):
        if ids and cid not in ids: continue
        A = json.load(open(an)); fs = frames_of(d, cid); n = len(A['frames']); step = max(1, round(A['fps'] / 2))
        ox, oy = A.get('offset', [0, 0]); ppm = A['pxPerM']; notes = []
        if len(fs) not in (n, (n + 1) // 2): notes.append(f'FRAMES {len(fs)}/{n}')
        edge = 0; isl = []; prev = None; diffs = []; first = None; last = None
        tiles = []
        for k, f in enumerate(fs):
            im = Image.open(f).convert('RGBA'); a = np.asarray(im)[:, :, 3]
            if A['camera'] != 'plate' and (a[:2].max() > 40 or a[-2:].max() > 40 or a[:, :2].max() > 40 or a[:, -2:].max() > 40): edge += 1
            if k % 4 == 0:
                s = islands(a); big = [x for x in s[1:] if x > 6]
                if big: isl.append((k, big[:3]))
            if k == 0: first = np.asarray(im.resize((im.size[0] // 4, im.size[1] // 4))).astype(np.float32)
            if k == len(fs) - 1: last = np.asarray(im.resize((im.size[0] // 4, im.size[1] // 4))).astype(np.float32)
            fi = int(os.path.basename(f)[len(cid) + 1:-4])
            if fi % step == 0:
                bg = Image.new('RGBA', im.size, (128, 128, 128, 255)); bg.alpha_composite(im); dr = ImageDraw.Draw(bg)
                q = A['frames'][fi]
                hx, hy, hr = q['head'][0] - ox, q['head'][1] - oy, q['head'][2]; dr.ellipse([hx - hr, hy - hr, hx + hr, hy + hr], outline=(255, 255, 0), width=3)
                for s_, col in (('L', (0, 160, 255)), ('R', (255, 60, 60))):
                    x, y = q['hands'][s_][0] - ox, q['hands'][s_][1] - oy; dr.ellipse([x - 8, y - 8, x + 8, y + 8], fill=col)
                    fx, fy, pl = q['feet'][s_]; fx -= ox; fy -= oy; dr.rectangle([fx - 7, fy - 7, fx + 7, fy + 7], fill=(0, 255, 0) if pl else (255, 0, 255))
                x, y = q['base'][0] - ox, q['base'][1] - oy; dr.line([x - 20, y, x + 20, y], fill=(255, 255, 255), width=3)
                dr.text((10, 10), f'{fi}', fill=(255, 255, 255))
                t = bg.convert('RGB'); t.thumbnail((360, 640)); tiles.append(t)
        # seam + slide + hands
        if A.get('loop') and first is not None and last is not None and first.shape == last.shape:
            seam = float(np.abs(first - last).mean()); notes.append(f'seam {seam:.1f}')
        sl = 0.0
        for i in range(1, n):
            for s_ in 'LR':
                a0, a1 = A['frames'][i - 1]['feet'][s_], A['frames'][i]['feet'][s_]
                if a0[2] and a1[2]: sl = max(sl, math.hypot(a1[0] - a0[0], a1[1] - a0[1]) / ppm)
        if sl > 0.035 and A['kind'] == 'feet': notes.append(f'SLIDE {sl * 100:.1f}cm')
        for s_ in 'LR':
            xs = [q['hands'][s_][0] for q in A['frames']]; ys = [q['hands'][s_][1] for q in A['frames']]
            rng = max(max(xs) - min(xs), max(ys) - min(ys)) / ppm
            if rng < 0.004: notes.append(f'HAND {s_} still ({rng * 100:.1f}cm)')
        if edge: notes.append(f'EDGE {edge} frames')
        if isl: notes.append(f'ISLANDS {isl[:3]}')
        if tiles:
            cols = min(8, len(tiles)); rows = (len(tiles) + cols - 1) // cols; tw = max(t.size[0] for t in tiles); th = max(t.size[1] for t in tiles)
            sheet = Image.new('RGB', (cols * tw, rows * th), (90, 90, 90))
            for i, t in enumerate(tiles): sheet.paste(t, ((i % cols) * tw, (i // cols) * th))
            sheet.save(os.path.join(ROOT, 'sheets', f'{cid}.jpg'), quality=85)
        w, h = Image.open(fs[0]).size if fs else (0, 0)
        print(f'{cid}: {len(fs)}/{n} fr {w}x{h} ppm {ppm:.0f} cam {A["camera"]} loopFrom {A.get("loopFrom")} | ' + ('; '.join(notes) or 'ok'))
        res[cid] = notes
    return res


def pack(tag, ids):
    C = clips_in(tag)
    for cid in ids:
        an, d = C[cid]; A = json.load(open(an)); fs = frames_of(d, cid)
        if len(fs) != len(A['frames']): print('SKIP (not all frames rendered)', cid); continue
        r = sh([sys.executable, CLIPLIB, 'add', cid, *fs, '--char', A.get('char', '?'), '--action', A.get('action', '?'), '--angle', A.get('angle', '?'), '--anchors', an])
        print(r.stdout.strip()[-200:], r.stderr.strip()[-300:])


if __name__ == '__main__':
    c = sys.argv[1]
    if c == 'pull': pull(sys.argv[2], sys.argv[3])
    elif c == 'check': check(sys.argv[2], sys.argv[3:] or None)
    elif c == 'pack': pack(sys.argv[2], sys.argv[3:])
