"""allframes.py (2026-11-26, rules builder A): EVERY frame of a video as tiled contact sheets, so the boss can look at every single frame.

  python -X utf8 tools/allframes.py <video.mp4> <outdir> [--cols 10] [--rows 3] [--w 216] [--q 5]

30 frames per sheet by default (10 x 3 tiles, 216 px wide = 1 s of a 30 fps Short per sheet), each tile stamped with its frame number and time.
One ffmpeg process (decode -> scale -> drawtext -> tile -> jpg), streaming: ~100 MB memory, no frame is held in Python. Sheets are named
allframes_000.jpg (frames 0-29), allframes_001.jpg (frames 30-59), ... A 28 s Short = 29 sheets of 2160 x 1152.
"""
import os
import subprocess
import sys


def opt(args, k, d):
    return type(d)(args[args.index(k) + 1]) if k in args else d


def main():
    args = sys.argv[1:]
    if len(args) < 2:
        print(__doc__)
        sys.exit(2)
    src, out = args[0], args[1]
    cols, rows, w, q = opt(args, '--cols', 10), opt(args, '--rows', 3), opt(args, '--w', 216), opt(args, '--q', 5)
    os.makedirs(out, exist_ok=True)
    for f in os.listdir(out):
        if f.startswith('allframes_') and f.endswith('.jpg'):
            os.remove(os.path.join(out, f))
    fps = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', src],
                         capture_output=True, text=True).stdout.replace(',', ' ').split()
    fps = fps[0] if fps else '30/1'
    a, b = (fps.split('/') + ['1'])[:2]
    rate = float(a) / float(b or 1)
    font = 'C\\:/Windows/Fonts/arialbd.ttf' if os.name == 'nt' else '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
    fs = max(12, w // 9)
    draw = (f"drawtext=fontfile='{font}':text='%{{frame_num}}  %{{eif\\:n/{rate:g}\\:d}}.%{{eif\\:mod(n*100/{rate:g}\\,100)\\:d\\:2}}s':"
            f"x=4:y=4:fontsize={fs}:fontcolor=yellow:box=1:boxcolor=black@0.7:boxborderw=3")
    vf = f'scale={w}:-2:flags=area,{draw},tile={cols}x{rows}:padding=2:color=0x202020'
    cmd = ['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', vf, '-q:v', str(q), '-start_number', '0', os.path.join(out, 'allframes_%03d.jpg')]
    r = subprocess.run(cmd)
    n = len([f for f in os.listdir(out) if f.startswith('allframes_')])
    print(f'ALLFRAMES: {n} sheets ({cols * rows} frames each) in {out}' if r.returncode == 0 else 'ALLFRAMES: ffmpeg failed')
    sys.exit(r.returncode)


if __name__ == '__main__':
    main()
