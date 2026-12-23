"""K13 local packer (laptop, no Blender): a decrypted k13.yml folder -> one clip in a separate small library (never the main cliplib).
  python k13pack.py <folder with the PNGs + anchors> <clip id> <new id> [lib dir]
Adds to the normal clip folder: r%04d.png = one byte per pixel: region id (1 torso, 2 right sleeve, 3 left sleeve, 4/5 hands, 6 head + neck, 7 legs, 8 shoes, 9 props, 10 baked blanket / pillow / phone)
+16 = an edge where something in front overlaps something behind (arm over chest, forearm over upper arm), +32 = in front of the head's depth, +64 = the hard shadow just under an arm;
clip.json gets region: 1, frames[].arms (clavicle, shoulder, elbow, wrist per side + neck, clip px) and collar (collar point - head bone per frame, steady: neck bone + one offset)."""
import sys, os, json, glob
import numpy as np
from multiprocessing import Pool
from PIL import Image, ImageFilter
KIT = os.environ.get('K13_KIT', 'C:/Users/ycbar/OneDrive/Documents/The Trial studio/shorts2d/kit/lib')   # K15: the cloud job sets K13_KIT=kit/lib
ZR = 1.02; MM = ZR * 1000 / 255   # mm per depth level
sys.path.insert(0, KIT); import cliplib
_save = Image.Image.save; Image.Image.save = lambda im, fp, format=None, **k: _save(im, fp, format, compress_level=4)   # optimize=True took most of the packing time


def shift(a, dy, dx, fill):
    o = np.full_like(a, fill); h, w = a.shape
    o[max(0, dy):h + min(0, dy), max(0, dx):w + min(0, dx)] = a[max(0, -dy):h + min(0, -dy), max(0, -dx):w + min(0, -dx)]
    return o


def labels(rgb, M, arms, flat=False):
    a = rgb[..., 3] > 127; R = np.where(a, np.round(rgb[..., 0] / 20), 0).astype(np.int16); R[a & (R == 0)] = 10   # K14: 10 = something baked without a region (blanket, pillow, phone): kept as rendered
    z = np.where(a, rgb[..., 1].astype(np.int16), 999)
    cloth = (R >= 1) & (R <= 3); E = np.zeros(R.shape, bool); th = round(20 / MM)
    for dy, dx in ((0, 1), (1, 0), (1, 1), (1, -1)):
        j = cloth & (np.abs(shift(z, -dy, -dx, 999) - z) >= th) & shift(cloth.astype(np.int16), -dy, -dx, 0).astype(bool); E |= j
    # the sleeve's edge on the chest also counts where the arm lies almost flat on it (small depth step): below the armpit every border sleeve / chest is a real edge
    yy, xx = np.mgrid[0:R.shape[0], 0:R.shape[1]].astype(np.float32)
    step = np.zeros(R.shape, bool)   # K14: a real depth step (12 mm within 3 px): the shoulder seam behind a raised forearm has none
    for dy, dx in ((0, 3), (3, 0), (0, -3), (-3, 0)): q = shift(z, dy, dx, 999); step |= (q < 999) & (np.abs(q - z) >= round(12 / MM))
    for sd, rid in (('R', 2), ('L', 3)):
        _, Sh, El, Wr = [np.array(q, float) for q in arms[sd]]; u = El - Sh; t = ((xx - Sh[0]) * u[0] + (yy - Sh[1]) * u[1]) / max(1.0, float(u @ u))
        v = Wr - El; q = np.clip(((xx - El[0]) * v[0] + (yy - El[1]) * v[1]) / max(1.0, float(v @ v)), 0, 1.6); f = np.hypot(xx - El[0] - q * v[0], yy - El[1] - q * v[1]) < 0.065 * M; pit = (t <= 0.62) & ~f
        bl = np.asarray(Image.fromarray(((R == rid) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.009 * M))); a2 = (R == rid) & ~pit | (bl > 127) & pit   # the painted border is jagged at the armpit
        near = ((R == 1) | (R == rid) & ~a2) & (shift(a2, 0, 1, False) | shift(a2, 0, -1, False) | shift(a2, 1, 0, False) | shift(a2, -1, 0, False))
        E |= near & ((t > 0.42) | f & (step | flat))
    hd = z[R == 6]; front = np.isin(R, (2, 3, 4, 5)) & (z < (np.median(hd) if len(hd) else 0) - 30 / MM)
    cast = np.isin(R, (2, 3, 4, 5)); zc = np.where(cast & (yy > arms['neck'][1] + 0.05 * M), z, 999); S = np.zeros(R.shape, bool); L = int(round(0.026 * M))
    ys, xs = np.nonzero(zc < 999)   # K14: only the part of the picture under the arms
    if len(ys):
        y0, y1, x0, x1 = ys.min(), min(R.shape[0], ys.max() + L + 2), xs.min(), min(R.shape[1], xs.max() + L + 2); zb, Zb, T, Sb = zc[y0:y1, x0:x1], z[y0:y1, x0:x1] - 12 / MM, R[y0:y1, x0:x1] == 1, np.zeros((y1 - y0, x1 - x0), bool); Zb = np.where(T, Zb, -999).astype(np.float32)
        for s in range(1, L + 1): Sb |= shift(zb, s, int(round(0.25 * s)), 999) < Zb   # an arm or hand within L px above (a little to the left), at least 12 mm nearer to the camera
        S[y0:y1, x0:x1] = Sb
    return (R + 16 * E + 32 * front + 64 * S).astype(np.uint8), R, z


def one(job):
    """One frame: write its region map, return its arms and (when it can be seen) its collar point relative to the neck."""
    f, d, out, crop, A3, M, fr = job; cx, cy, ox, oy, w, h = crop; act, ar, hd = A3
    r = np.asarray(Image.open(os.path.join(d, 'r_' + os.path.basename(f))).convert('RGBA')); r = r[cy - oy:cy - oy + h, cx - ox:cx - ox + w]
    sh = lambda q: [round(q[0] - cx, 1), round(q[1] - cy, 1)]
    arms = {'neck': sh(ar['neck']), **{s: [sh(q) for q in ar[s]] for s in 'LR'}}; L, R, z = labels(r, M, arms, act.startswith('lie')); Image.fromarray(L, 'L').save(out, optimize=True); n = arms['neck']
    # the collar: where the neck's skin meets the shirt, unless an arm hides it
    # K14: along the neck's own direction, so it also works for a side view and for somebody lying down
    hx, hy = hd[0] - cx - n[0], hd[1] - cy - n[1]; hl = max(1.0, float(np.hypot(hx, hy))); ux, uy = hx / hl, hy / hl
    if uy < -0.5: ux, uy = 0.0, -1.0
    q = (R == 6) & (shift(R, int(round(3 * uy)), int(round(3 * ux)), 0) == 1); ys, xs = np.nonzero(q); du = (xs - n[0]) * ux + (ys - n[1]) * uy; dv = -(xs - n[0]) * uy + (ys - n[1]) * ux; ok = (np.abs(dv) < 0.12 * M) & (np.abs(du) < 0.14 * M); du, dv = du[ok], dv[ok]; c = None
    if len(du) > 0.05 * M and np.ptp(dv) > 0.06 * M: a_, b_ = (np.percentile(dv, 2) + np.percentile(dv, 98)) / 2, np.percentile(du, 3); c = (-a_ * uy + b_ * ux, a_ * ux + b_ * uy)
    return arms, c


def hem(D, m, nb, M, A_side=False):
    """K15: the shirt's lower edge as ONE smooth curve. Some shirts (the teen girl's) end in steps in the 3D. Per frame a parabola through the visible edge (measured from the neck), eased over neighbouring frames,
    moved down to the lowest points of the edge: only pants become shirt, never the other way. A clip whose edge is already smooth is left alone."""
    N = m['n']; P = [f'{D}/r{k:04d}.png' for k in range(N)]; fit = []; dev = []
    for k in range(N):
        R = np.asarray(Image.open(P[k])) & 15; nx, ny = nb[k]; e = (R[:-1] == 1) & (R[1:] == 7); e[:max(0, int(ny + 0.25 * M))] = False
        ys, xs = np.nonzero(e); q = {}
        for x, y in zip(xs, ys): q[x] = max(q.get(x, 0), y)
        if len(q) < 0.10 * M: fit.append(None); continue
        x = np.array(sorted(q), float); y = np.array([q[int(i)] for i in x], float); u = (x - nx) / (0.1 * M); v = (y - ny) / M; w = np.ones(len(u))
        for _ in range(8): c = np.polyfit(u, v, 2, w=np.sqrt(w)); r = v - np.polyval(c, u); w = 1 / np.maximum(0.006, np.abs(r))
        lin = np.polyfit(u, v, 1)
        if abs(lin[0]) * 10 > 0.7: fit.append(None); continue   # bent far over: the edge is not across the picture
        ok = np.abs(r) < 0.05; c[2] += np.percentile(r[ok], 92); c[0] = min(0.004, max(-0.02, c[0])); r = v - np.polyval(c, u); c[2] += max(0.0, np.percentile(r[ok], 92)); dev.append(float(np.std(r[ok]))); fit.append(c)
    med = 1000 * float(np.median(dev)) if dev else 0; use = med > float(os.environ.get('K13_HEM') or (5.5 if A_side else 3.2)); use = use and (med < 9 or m['action'] in ('cough', 'shake_machine')); print(f'hem: edge uneven by {med:.1f} mm (rms), {"smoothed" if use else "left alone"}')
    if not use: return
    g = [0.5, 1.0, 0.5]; n = 0
    for k in range(N):
        if fit[k] is None: continue
        z = [(w, fit[(k + d) % N] if m.get('loop') else fit[min(N - 1, max(0, k + d))]) for d, w in zip((-1, 0, 1), g)]; z = [(w, c) for w, c in z if c is not None]; c = sum(w * c for w, c in z) / sum(w for w, _ in z)
        L = np.array(Image.open(P[k])); R = L & 15; nx, ny = nb[k]; X = np.arange(L.shape[1]); Y = np.round((np.polyval(c, (X - nx) / (0.1 * M))) * M + ny).astype(int); e = (R[:-1] == 1) & (R[1:] == 7); e[:max(0, int(ny + 0.25 * M))] = False
        xs = np.nonzero(e.any(0))[0]
        if not len(xs): continue
        yy = np.arange(L.shape[0])[:, None]; pad = int(0.03 * M); t = (R == 7) & (yy <= Y[None]) & (yy > Y[None] - int(0.24 * M)); t[:, :max(0, xs.min() - pad)] = False; t[:, xs.max() + pad + 1:] = False   # all pants above the curve, the slivers beside the shirt too
        L[t] = 1; n += int(t.sum())
        Image.fromarray(L, 'L').save(P[k], optimize=True)
    m['hem'] = 1; print(f'hem: {n // max(1, N)} px per frame became shirt')


def main():
    d, cid, nid = sys.argv[1:4]; lib = sys.argv[4] if len(sys.argv) > 4 else 'C:/Users/ycbar/Videos/Powerbound/cliplib-k13'
    os.makedirs(lib, exist_ok=True); cliplib.LIB = lib; cliplib.HERE = lib   # HERE: its cliplib.json goes here, never over kit/lib/cliplib.json
    an = f'{d}/anchors_{cid}.json'; A = json.load(open(an)); A['id'] = nid; fs = sorted(f for f in glob.glob(f'{d}/{cid}_*.png') if f[-8:-4].isdigit()); assert len(fs) == len(A['frames']), (len(fs), len(A['frames']))
    cliplib.cmd_add([nid, *fs, '--char', A['char'], '--action', A['action'], '--angle', A['angle'], '--anchors', an])
    if A['char'] == 'dog': return   # K15: a dog is drawn as rendered: no region maps, no collar
    p = f'{lib}/{nid}/clip.json'; m = json.load(open(p)); ox, oy = A['offset']; cx, cy = m['crop']; M = m['pxPerM']
    jobs = [(f, d, f'{lib}/{nid}/r{k:04d}.png', (cx, cy, ox, oy, m['w'], m['h']), (A['action'], A['frames'][k]['arms'], A['frames'][k]['head']), M, None) for k, f in enumerate(fs)]; NP = int(os.environ.get('K13_JOBS', '1'))
    if NP > 1:
        with Pool(NP) as P: res = P.map(one, jobs, chunksize=1)
    else: res = [one(j) for j in jobs]
    for k, (arms, _) in enumerate(res): m['frames'][k]['arms'] = arms
    nb = [a['neck'] for a, _ in res]; off = [c for _, c in res if c is not None]
    o = np.median(np.array(off), 0) if off else (0, 0.0); print(f'{nid}: collar seen in {len(off)}/{len(fs)} frames, offset {o}, spread {np.ptp(np.array(off), 0) if off else None}')
    if A['kind'] == 'feet' and not any(k in A['action'] for k in ('fall', 'faint', 'yanked', 'lie', 'crawl', 'dive', 'sink', 'air_flail', 'doorhit', 'duck_walk', 'flying_elbow', 'roll_drop')): hem(f'{lib}/{nid}', m, nb, M, A['angle'] == 'side')
    if A['action'] == 'drive' and A['angle'] == 'side': m['noCuff'] = 'L'   # K15: the far cuff comes and goes behind the near arm: its line flickered
    m['region'] = 1; m['collar'] = [[round(n[0] + o[0] - fr['head'][0], 1), round(n[1] + o[1] - fr['head'][1], 1)] for n, fr in zip(nb, m['frames'])]
    json.dump(m, open(p, 'w'), indent=1); print('collar - head', m['collar'][0], m['collar'][len(fs) // 2])


if __name__ == '__main__': main()
