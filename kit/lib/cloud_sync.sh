#!/bin/bash
# kit/lib/cloud_sync.sh (Shorts library, 2026-11-25): copy a library Short's inputs into the cloud repo and push (never keys, api-spend.json or mp4s).
#   bash kit/lib/cloud_sync.sh <spec> <stub> <angle,angle,...>        e.g. bash kit/lib/cloud_sync.sh v3l194 s194-swallowed-gum bed_kid_a,er_kid_a,er_kid_b
# Copies: kit/lib/* (code only), kit/wide/<spec>.js + v3lmix.py + the D files the lib imports, v3/<stub>/audio/{_take.wav,timeline.json},
# plates from Videos/Powerbound/shorts-v3/_lib/plates/<angle> -> cloud-repo/plates/lib/<angle>.
set -euo pipefail
SPEC=$1; STUB=$2; ANG=$3
SRC="/c/Users/ycbar/OneDrive/Documents/The Trial studio/shorts2d"; REPO=/c/Users/ycbar/Videos/Powerbound/cloud-repo; PL=/c/Users/ycbar/Videos/Powerbound/shorts-v3/_lib/plates
mkdir -p "$REPO/kit/lib" "$REPO/v3/$STUB/audio" "$REPO/plates/lib"
cp "$SRC"/kit/lib/*.js "$SRC"/kit/lib/*.mjs "$SRC"/kit/lib/*.py "$REPO/kit/lib/"
cp "$SRC/kit/wide/people.js" "$SRC/kit/wide/film.js" "$SRC/kit/wide/v3lib.js" "$REPO/kit/wide/"   # A2 12-16: the rig + engine (real.js is in kit/lib, copied above)
cp "$SRC/kit/wide/$SPEC.js" "$SRC/kit/wide/v3lmix.py" "$SRC/kit/wide/v3d195gfx.js" "$SRC/kit/wide/v3dacts.js" "$REPO/kit/wide/"
# U1 12-17: the engine + plate + gate files that were NOT synced before (a green run on stale cloud code proves nothing)
cp "$SRC"/kit/lib/*.json "$REPO/kit/lib/" 2>/dev/null || true
cp "$SRC/kit/wide/filmc.mjs" "$SRC/kit/wide/filmc.html" "$SRC/kit/wide/v3cplates.js" "$REPO/kit/wide/"; mkdir -p "$REPO/kit/plates"; cp "$SRC/kit/plates/platepage.js" "$REPO/kit/plates/"
cp "$SRC/../tools/"{view_pace,same_view,clip_check,face_zone,sound_lint,face_intrude,framing_check,allframes,color_check,picture_pace,subject_motion}.py "$REPO/tools/"
cp "$SRC/v3/$STUB/audio/_take.wav" "$SRC/v3/$STUB/audio/timeline.json" "$REPO/v3/$STUB/audio/"
for a in ${ANG//,/ }; do mkdir -p "$REPO/plates/lib/$a"; for x in "$PL/$a"/*.png "$PL/$a"/*.jpg "$PL/$a/meta.json"; do [ -e "$x" ] && cp "$x" "$REPO/plates/lib/$a/"; done; done   # U1: orbit plates are .jpg
cd "$REPO"; git pull -q --rebase --autostash || true; git add -A
if git diff --cached --quiet; then echo "SYNC nothing new"; else git -c user.name=pb-render -c user.email=pb-render@users.noreply.github.com commit -qm "$SPEC $STUB"; git push -q || { git pull -q --rebase && git push -q; }; echo "SYNC pushed $SPEC $STUB ($ANG)"; fi
