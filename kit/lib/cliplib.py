"""kit/lib/cliplib.py (K9 2026-12-21): the CLIP LIBRARY packer for pre-rendered 3D people (transparent PNG frame sequences, e.g. from Blender / K8).
Library root (NOT OneDrive): C:/Users/ycbar/Videos/Powerbound/cliplib  (override: --lib DIR or env PB_CLIPLIB)
  <lib>/index.json            {version, clips: {id: {char, action, angle, fps, n, loop, kind, pxPerM, w, h}}}
  <lib>/<id>/clip.json        the clip meta + per-frame anchors (cropped-frame px, see kit/lib/CLIPS-README.md)
  <lib>/<id>/f0000.png ...    the frames, cropped to the union alpha box (+ margin), RGBA

  python kit/lib/cliplib.py add <id> <frame.png ...> --char hero --action stand --angle front [--fps 15] [--loop 0] [--pxm 745] [--kind feet|seat]
                                 [--anchors anchors.json] [--origin x,y] [--hold 1]      (frames in order; full-frame px anchors)
  python kit/lib/cliplib.py ls                 list the index
  python kit/lib/cliplib.py zip                -> <lib>/../cliplib-<version>.zip (what the cloud downloads)
  python kit/lib/cliplib.py release            zip + upload to the pb-render release 'cliplib-<version>' (gh active account must be quietdesk-dev)
  python kit/lib/cliplib.py bump <version>     set the library version (also writes kit/lib/cliplib.json, which the cloud reads)

anchors.json (optional, from the renderer, FULL-FRAME px; anything missing is found from the alpha):
  {"pxPerM": 745, "origin": [x, y], "mps": 1.4, "facing": "right", "frames": [{"base": [x, y], "head": [x, y, r], "hands": {"R": [x, y], "L": [x, y]},
   "org": [x, y], "root": [dx_m, dz_m], "feet": {"L": [x, y, 1], "R": [x, y, 0]}}, ...]}     (full schema: kit/lib/CLIPS-README.md, "What the Blender exporter must write")
  pxPerM = rendered px per metre at the character's ground point; origin = the root's ground point (feet clip) or the seat contact (seat clip),
  ONE point for the whole clip (motion inside the clip is kept); base = this frame's ground / seat contact (contact shadow); head = centre + radius.
Mixamo motion never goes in here: only rendered PNGs of our own characters (public release assets are fine).
"""
import json, os, sys, glob, shutil, subprocess, zipfile, datetime
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('PB_CLIPLIB', 'C:/Users/ycbar/Videos/Powerbound/cliplib')
REPO = 'quietdesk-dev/pb-render'


def arg(a, k, d=None):
    return a[a.index(k) + 1] if k in a else d


def load_index(lib):
    p = os.path.join(lib, 'index.json')
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {'version': 'v0', 'clips': {}}


def save_index(lib, ix):
    ix['updated'] = datetime.datetime.now().isoformat(timespec='seconds')
    json.dump(ix, open(os.path.join(lib, 'index.json'), 'w', encoding='utf-8'), indent=1)
    json.dump({'version': ix['version']}, open(os.path.join(HERE, 'cliplib.json'), 'w', encoding='utf-8'))


def alpha_info(im, kind, pxm):
    a = im.split()[-1]; bb = a.getbbox()
    if not bb: raise SystemExit('empty frame (no alpha)')
    x0, y0, x1, y1 = bb; A = a.load(); W = im.size[0]
    def xmean(ya, yb):
        s = n = 0
        for y in range(max(ya, 0), min(yb, im.size[1])):
            for x in range(x0, x1):
                if A[x, y] > 128: s += x; n += 1
        return s / n if n else (x0 + x1) / 2
    r = 0.12 * pxm   # the rig convention: head radius ~ 0.12-0.125 m
    head = [round(xmean(y0, int(y0 + 2 * r)), 1), round(y0 + 1.15 * r, 1), round(r, 1)]
    base = [round(xmean(int(y1 - 0.03 * (y1 - y0)), y1), 1), float(y1)] if kind == 'feet' else None
    return [x0, y0, x1, y1], head, base


def cmd_add(a):
    cid = a[0]; files = [f for f in a[1:] if f.lower().endswith('.png')]
    if not files: raise SystemExit('no frames')
    kind = arg(a, '--kind', 'feet'); fps = float(arg(a, '--fps', '15')); pxm = float(arg(a, '--pxm', '745'))
    an = json.load(open(arg(a, '--anchors'), encoding='utf-8')) if arg(a, '--anchors') else {}
    pxm = float(an.get('pxPerM', pxm)); AF = an.get('frames', [])
    fps = float(an.get('fps', fps)); kind = an.get('kind', kind)   # K9b: the exporter's anchors.json wins over the CLI defaults
    if AF and len(AF) != len(files): raise SystemExit(f'anchors.json has {len(AF)} frames for {len(files)} PNGs')
    ims = [Image.open(f).convert('RGBA') for f in files]
    infos = [alpha_info(im, kind, pxm) for im in ims]
    M = 6; ux0 = max(0, min(i[0][0] for i in infos) - M); uy0 = max(0, min(i[0][1] for i in infos) - M)
    ox, oy = an.get('offset', [0, 0])   # K10: the PNGs are already cropped by the renderer; offset = their top-left in the full frame
    ux1 = min(ims[0].size[0], max(i[0][2] for i in infos) + M); uy1 = min(ims[0].size[1], max(i[0][3] for i in infos) + M)
    sh = lambda p: [round(p[0] - ux0 - ox, 1), round(p[1] - uy0 - oy, 1)] + list(p[2:])
    shl = lambda p: [round(p[0] - ux0, 1), round(p[1] - uy0, 1)] + list(p[2:])   # alpha-found points (PNG px)
    if arg(a, '--origin'): org = [float(v) for v in arg(a, '--origin').split(',')]
    elif an.get('origin'): org = an['origin']
    elif kind == 'feet': org = infos[0][2]
    else: raise SystemExit('a seat clip needs --origin x,y (the seat contact, full-frame px) or anchors.json origin')
    out = os.path.join(LIB, cid); shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
    frames = []
    for k, (im, (bb, head, base)) in enumerate(zip(ims, infos)):
        q = AF[k] if k < len(AF) else {}
        nm = f'f{k:04d}.png'; im.crop((ux0, uy0, ux1, uy1)).save(os.path.join(out, nm), optimize=True)
        fr = {'f': nm, 'box': shl([bb[0], bb[1]]) + shl([bb[2], bb[3]]), 'head': sh(q['head']) if q.get('head') else shl(head), 'base': sh(q['base']) if q.get('base') else (shl(base) if base else sh(org))}
        if q.get('hands'): fr['hands'] = {s: sh(v) for s, v in q['hands'].items()}
        if q.get('feet'): fr['feet'] = {s: sh(v) for s, v in q['feet'].items()}   # K9b: [x, y, planted 0/1] per foot (FOOT SLIDE)
        if q.get('org'): fr['org'] = sh(q['org'])                                   # K9b: this frame's root ground point (px)
        if q.get('root'): fr['root'] = [round(float(v), 4) for v in q['root']]      # K9b: root travel since frame 0, metres [dx right, dz toward camera]
        frames.append(fr)
    meta = {'id': cid, 'char': arg(a, '--char', '?'), 'action': arg(a, '--action', '?'), 'angle': arg(a, '--angle', 'front'), 'fps': fps, 'n': len(frames),
            'loop': bool(an['loop']) if 'loop' in an else arg(a, '--loop', '0') == '1', 'camera': an.get('camera', 'inplace'), 'kind': kind, 'pxPerM': pxm, 'w': ux1 - ux0, 'h': uy1 - uy0, 'origin': sh(org), 'crop': [ux0 + ox, uy0 + oy], 'full': list(an.get('full', ims[0].size)), 'plate': an.get('plate'), 'mps': an.get('mps'), 'facing': an.get('facing', arg(a, '--facing', 'front')), 'src': [os.path.basename(f) for f in files], 'frames': frames}
    for k in ('loopFrom', 'seatH', 'gaze', 'note'):   # K10 extras (CLIPS-README: clip.json extras)
        if an.get(k) is not None: meta[k] = an[k]
    json.dump(meta, open(os.path.join(out, 'clip.json'), 'w', encoding='utf-8'), indent=1)
    ix = load_index(LIB); ix['clips'][cid] = {k: meta.get(k) for k in ('char', 'action', 'angle', 'fps', 'n', 'loop', 'loopFrom', 'kind', 'seatH', 'camera', 'plate', 'pxPerM', 'w', 'h', 'mps', 'facing', 'gaze')}; save_index(LIB, ix)
    print(f'ADDED {cid}: {len(frames)} frame(s) {meta["w"]}x{meta["h"]} -> {out}')


def cmd_zip(a):
    ix = load_index(LIB); z = os.path.join(os.path.dirname(LIB.rstrip('/\\')), f'cliplib-{ix["version"]}.zip')
    with zipfile.ZipFile(z, 'w', zipfile.ZIP_STORED) as Z:   # PNGs are already compressed
        Z.write(os.path.join(LIB, 'index.json'), 'index.json')
        for cid in ix['clips']:
            for f in sorted(glob.glob(os.path.join(LIB, cid, '*'))): Z.write(f, f'{cid}/{os.path.basename(f)}')
    print(f'ZIP {z} {os.path.getsize(z) / 1e6:.1f} MB'); return z, ix['version']


def cmd_release(a):
    st = subprocess.run(['gh', 'api', 'user', '--jq', '.login'], capture_output=True, text=True)   # gh auth status can still show a renamed account's old name
    if st.stdout.strip() != 'quietdesk-dev': raise SystemExit('gh active account is not quietdesk-dev: stop (do not switch it)')
    z, v = cmd_zip(a); tag = f'cliplib-{v}'
    if subprocess.run(['gh', 'release', 'view', tag, '-R', REPO], capture_output=True).returncode != 0:
        subprocess.run(['gh', 'release', 'create', tag, '-R', REPO, '--title', tag, '--notes', 'K9 clip library (rendered PNG frames of our own characters only).'], check=True)
    subprocess.run(['gh', 'release', 'upload', tag, z, '-R', REPO, '--clobber'], check=True); print('RELEASED', tag)


def main():
    global LIB
    a = sys.argv[1:]
    if '--lib' in a: LIB = arg(a, '--lib'); i = a.index('--lib'); del a[i:i + 2]
    os.makedirs(LIB, exist_ok=True)
    c = a[0] if a else 'ls'
    if c == 'add': cmd_add(a[1:])
    elif c == 'zip': cmd_zip(a)
    elif c == 'release': cmd_release(a)
    elif c == 'bump': ix = load_index(LIB); ix['version'] = a[1]; save_index(LIB, ix); print('VERSION', a[1])
    else:
        ix = load_index(LIB); print('version', ix['version'])
        for k, v in ix['clips'].items(): print(f'  {k}: {v}')


if __name__ == '__main__':
    main()
