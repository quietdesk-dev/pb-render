"""kit/lib/finalcheck.py (Shorts library, 2026-11-25): every final check on a rendered Short, one command, one report.
  python -X utf8 kit/lib/finalcheck.py <final.mp4> <silent.frames.json> <sound.json> <out dir>
Runs: framing_check (tools/framing_check.py on the render's frames.json), picture_pace, color_check (tools/color_check.py, the gold-standard saturation), subject_motion (default --short AND --short-v2 with the caption masks from sound.json + the render's shots), FRAME 0 (inside subject_motion),
ffmpeg freezedetect (0.4 s) + blackdetect, loudness (ebur128: integrated LUFS + true peak), ffprobe, a 1 fps sheet and a 10 fps sheet of 0-3 s.
Writes <out dir>/finalcheck.txt and the two sheets (LOOK at them). Light: no browser, ~1-2 min on the laptop."""
import json
import pathlib
import subprocess
import sys

mp4, frames, sound, out = map(pathlib.Path, sys.argv[1:5])
out.mkdir(parents=True, exist_ok=True)
STUDIO = pathlib.Path(__file__).resolve().parents[3]          # The Trial studio
LIB = pathlib.Path(__file__).resolve().parent
rep = []
def run(cmd, label):
    r = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', errors='replace')
    rep.append(f'## {label}\n' + (r.stdout + r.stderr).strip()[-3000:] + '\n')
    return r.stdout + r.stderr
masks = json.load(open(sound, encoding='utf-8')).get('masks', [])
mj = out / 'masks.json'; mj.write_text(json.dumps(masks))
sm = str(STUDIO / 'tools' / 'subject_motion.py')
run([sys.executable, '-X', 'utf8', sm, str(mp4), '--short'], 'subject_motion (default)')
run([sys.executable, '-X', 'utf8', sm, str(mp4), '--short-v2', '--masks', str(mj), '--shots', str(frames)], 'subject_motion --short-v2')
run([sys.executable, '-X', 'utf8', str(STUDIO / 'tools' / 'picture_pace.py'), str(mp4), '--quiet'], 'picture_pace (creator rule: a new picture every 1.5-2.5 s)')
run([sys.executable, '-X', 'utf8', str(STUDIO / 'tools' / 'framing_check.py'), str(frames)], 'framing_check (creator 11-26: medium shots, no long close-ups, no cut subject, boards inside the story)')
run([sys.executable, '-X', 'utf8', str(STUDIO / 'tools' / 'color_check.py'), str(mp4), '--quiet'], 'color_check (creator 11-26: gold-standard saturation, kit/lib/GOLD-STANDARD.md)')
fz = run(['ffmpeg', '-v', 'info', '-i', str(mp4), '-vf', 'freezedetect=n=-60dB:d=0.4,blackdetect=d=0.1:pix_th=0.05', '-an', '-f', 'null', '-'], 'freeze + black (raw)')
nf, nb = fz.count('freeze_start'), fz.count('black_start')
rep.append(f'FREEZE (>= 0.4 s): {nf} hit(s) | BLACK: {nb} hit(s) -> {"PASS" if nf == 0 and nb == 0 else "CHECK"}\n')
ld = run(['ffmpeg', '-nostats', '-v', 'info', '-i', str(mp4), '-af', 'ebur128=peak=true', '-f', 'null', '-'], 'loudness (raw)')
s = ld[ld.rfind('Summary:'):]
try:
    I = float(s.split('I:')[1].split('LUFS')[0]); TP = float(s.split('Peak:')[1].split('dBFS')[0])
    rep.append(f'LOUDNESS: {I:.1f} LUFS (target -14 +-1), true peak {TP:.1f} dBTP (<= -1.5) -> {"PASS" if abs(I + 14) <= 1 and TP <= -1.5 else "FAIL"}\n')
except Exception as e:  # noqa
    rep.append(f'LOUDNESS: could not parse ({e})\n')
run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_name,width,height,r_frame_rate,sample_rate,channels', '-show_entries', 'format=duration', '-of', 'compact', str(mp4)], 'ffprobe')
sheet = str(LIB / 'stillsheet.py')
run([sys.executable, '-X', 'utf8', sheet, str(mp4), str(out / 'final_1fps.jpg'), '--fps', '1', '--tile', '180', '--cols', '10'], 'sheet 1 fps')
run([sys.executable, '-X', 'utf8', sheet, str(mp4), str(out / 'first3s_10fps.jpg'), '--fps', '10', '--from', '0', '--to', '3', '--tile', '150', '--cols', '10'], 'sheet 10 fps 0-3 s')
txt = '\n'.join(rep)
(out / 'finalcheck.txt').write_text(txt, encoding='utf-8')
for line in txt.splitlines():
    if any(k in line for k in ('PASS', 'FAIL', 'COLOR CHECK', 'LOUDNESS', 'FREEZE', 'FRAME', 'PICTURE PACE', 'FRAMING', 'active', 'Active', 'longest', 'Longest', 'events', 'codec', 'SHEET')):
        print(line)
