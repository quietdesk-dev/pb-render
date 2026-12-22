"""K10: re-encode the clip library's PNGs LOSSLESSLY (flat cartoon art: PNG filter 0 + cleared RGB under alpha 0 = about half the size).
python -I k10shrink.py [n_workers]   Every frame is decoded again and compared before it replaces the old one. A done-list keeps re-runs short."""
import os, io, sys, json, glob, zlib, struct
from multiprocessing import Pool
import numpy as np
from PIL import Image
LIB = 'C:/Users/ycbar/Videos/Powerbound/cliplib'; DONE = 'C:/Users/ycbar/Videos/Powerbound/shorts-v3/K10/shrunk.json'


def png0(a, lv=7):
    h, w = a.shape[:2]; raw = np.zeros((h, 1 + w * 4), np.uint8); raw[:, 1:] = a.reshape(h, -1)
    def ch(t, d): return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d))
    return b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 6, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw.tobytes(), lv)) + ch(b'IEND', b'')


def one(f):
    try:
        old = os.path.getsize(f); a = np.asarray(Image.open(f).convert('RGBA')).copy(); a[a[..., 3] == 0] = 0; b = png0(a)
        if not (np.asarray(Image.open(io.BytesIO(b))) == a).all(): return f, old, old, 'MISMATCH'
        if len(b) < old:
            with open(f + '.tmp', 'wb') as h: h.write(b)
            os.replace(f + '.tmp', f)
        return f, old, min(old, len(b)), ''
    except Exception as e: return f, 0, 0, repr(e)[:80]


if __name__ == '__main__':
    done = json.load(open(DONE)) if os.path.exists(DONE) else {}
    key = lambda f: os.path.relpath(f, LIB).replace('\\', '/')
    fs = [f for f in sorted(glob.glob(LIB + '/*/f*.png')) if done.get(key(f)) != os.path.getsize(f)]
    A = B = 0; bad = []
    with Pool(int(sys.argv[1]) if len(sys.argv) > 1 else 3) as P:
        for i, (f, o, n, e) in enumerate(P.imap_unordered(one, fs, chunksize=8)):
            A += o; B += n
            if e: bad.append((key(f), e))
            else: done[key(f)] = os.path.getsize(f)
            if i % 500 == 499: json.dump(done, open(DONE, 'w'))
    json.dump(done, open(DONE, 'w')); print(f'{len(fs)} frames: {A / 1e6:.0f} -> {B / 1e6:.0f} MB; problems {bad[:5]} ({len(bad)})')
