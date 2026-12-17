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
cp "$SRC/kit/wide/people.js" "$SRC/kit/wide/film.js" "$REPO/kit/wide/"   # A2 12-16: the rig + engine (real.js is in kit/lib, copied above)
cp "$SRC/kit/wide/$SPEC.js" "$SRC/kit/wide/v3lmix.py" "$SRC/kit/wide/v3d195gfx.js" "$SRC/kit/wide/v3dacts.js" "$REPO/kit/wide/"
cp "$SRC/v3/$STUB/audio/_take.wav" "$SRC/v3/$STUB/audio/timeline.json" "$REPO/v3/$STUB/audio/"
for a in ${ANG//,/ }; do mkdir -p "$REPO/plates/lib/$a"; cp "$PL/$a"/*.png "$PL/$a/meta.json" "$REPO/plates/lib/$a/"; done
cd "$REPO"; git add -A
if git diff --cached --quiet; then echo "SYNC nothing new"; else git -c user.name=pb-render -c user.email=pb-render@users.noreply.github.com commit -qm "$SPEC $STUB"; git push -q; echo "SYNC pushed $SPEC $STUB ($ANG)"; fi
