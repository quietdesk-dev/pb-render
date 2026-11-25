"""kit/wide/v3lmix.py (Shorts library, 2026-11-25): runs kit/lib/mix.py (the library mixer) with the same arguments.
  python -X utf8 -I kit/wide/v3lmix.py <v3 folder> <sound.json> <silent.mp4> <out.mp4>"""
import pathlib
import runpy

runpy.run_path(str(pathlib.Path(__file__).resolve().parent.parent / "lib" / "mix.py"), run_name="__main__")
