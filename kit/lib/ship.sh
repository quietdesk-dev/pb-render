#!/bin/bash
# kit/lib/ship.sh (Shorts library, 2026-11-25): final checks + copy a cloud render into READY-NEXT (mp4 named exactly the title + sheets + checks).
#   bash kit/lib/ship.sh <short id e.g. s193> <render download dir> "<Title>"
set -euo pipefail
ID=$1; R=$2; TITLE=$3; RN=/c/Users/ycbar/Videos/Powerbound/shorts-v3/READY-NEXT
D=$(ls -d "$R"/render-* | head -1)
cd "/c/Users/ycbar/OneDrive/Documents/The Trial studio/shorts2d"; mkdir -p "$R/check"
python -X utf8 kit/lib/finalcheck.py "$(cygpath -m "$D/$TITLE.mp4")" "$(cygpath -m "$D/silent.frames.json")" "$(cygpath -m "$D/sound.json")" "$(cygpath -m "$R/check")" | grep -E "MOTION|FRAME 0|FREEZE|LOUD|PICTURE PACE|FRAMING|COLOR" | sort -u | tee "$R/check/summary.txt"
# rules builder A (2026-11-26): VIEW PACE (same place / same view with zooms = not a new picture) + FACE INTRUDE (anything drawn over a face), both blocking;
# every frame of the video as sheets (30 per sheet) in check/allframes for the boss. One heavy step at a time (low-memory PC).
MP4=$(cygpath -m "$D/$TITLE.mp4"); FJ=$(cygpath -m "$D/silent.frames.json"); CK=$(cygpath -m "$R/check")
SPEC=$(ls kit/wide/v3?"${ID#s}".js 2>/dev/null | head -1 || true); SPECARG=(); [ -n "$SPEC" ] && SPECARG=(--spec "$SPEC")
python -X utf8 ../tools/view_pace.py "$MP4" --shots "$FJ" --json "$CK/view_pace.json" > "$R/check/view_pace.txt" 2>&1 || true
python -X utf8 ../tools/face_intrude.py "$MP4" --shots "$FJ" "${SPECARG[@]}" --json "$CK/face_intrude.json" --crops "$CK" 2> /dev/null > "$R/check/face_intrude.txt" || true
for C in "VIEW PACE:view_pace" "FACE INTRUDE:face_intrude"; do grep -hE "^${C%%:*}:" "$R/check/${C##*:}.txt" | tee -a "$R/check/summary.txt" || echo "${C%%:*}: FAIL (the checker did not run: see check/${C##*:}.txt)" | tee -a "$R/check/summary.txt"; done
python -X utf8 ../tools/allframes.py "$MP4" "$CK/allframes" || true
grep -E "FAIL" "$D/silent.checks.txt" | grep -v "^DIAGRAMS.*PASS" | tee -a "$R/check/summary.txt" || echo "ENGINE CHECKS: no FAIL"
# never ship a FAIL into READY-NEXT (it is bulk-uploaded): the sheets go to the check folder only
# PICTURE PACE is info only since 11-26 (boss ruling: VIEW PACE replaced it as the gate; it still prints). COLOR stays blocking.
if grep -v "^PICTURE PACE" "$R/check/summary.txt" | grep -qE "^(SUBJECT MOTION|FRAME 0|LOUDNESS|FREEZE|VIEW PACE|FACE INTRUDE|FRAMING|COLOR).*FAIL|^FAIL|^[A-Z].*: FAIL"; then echo "NOT SHIPPED (a check FAILED): see $R/check"; exit 2; fi
mkdir -p "$RN/sheets"; cp "$D/$TITLE.mp4" "$RN/"
cp "$R/check/final_1fps.jpg" "$RN/sheets/${ID}_final_1fps.jpg"; cp "$R/check/first3s_10fps.jpg" "$RN/sheets/${ID}_first3s_10fps.jpg"
cp "$D/silent.checks.txt" "$RN/sheets/${ID}-engine-checks.txt"; cp "$R/check/finalcheck.txt" "$RN/sheets/${ID}-finalcheck.txt"
echo "SHIPPED $RN/$TITLE.mp4"
