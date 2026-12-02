#!/bin/bash
# Baut ein Fabel-Video komplett: Render, Cover, Schnitt direkt nach der Schlussfrage, zweite Fassung „nur Stimme“.
#   bash pipeline/fabel_build.sh <Nummer in fabel.json>
set -e
cd "$(dirname "$0")/.."
N=$1
ID=$(python3 -c "import json,sys;print(json.load(open('content/fabel.json'))[$N-1]['id'])")
TMP=$(mktemp -d)
python3 pipeline/make_all.py --source content/fabel.json --days $N --batch 1 --force 2>&1 | grep -E "✓|Error|Traceback" || true
python3 pipeline/thumbnails.py --source content/fabel.json --days $N 2>&1 | grep "✓" || true
python3 - "$TMP" <<'PY'
import json,sys
d=json.load(open('content/fabel.json'))
for e in d: e['music']='fabel/silence.wav'
json.dump(d,open(sys.argv[1]+'/nomusic.json','w'),ensure_ascii=False)
PY
END=$(python3 -c "import json;print(round(json.load(open('build/$ID/timeline.json'))['segments'][-1]['speech_end']+0.3,2))")
trim(){ ffmpeg -v error -y -i "$1" -t $END -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -af "afade=t=out:st=$(python3 -c "print($END-0.25)"):d=0.25" -movflags +faststart "$2"; }
trim output/videos/$ID.mp4 $TMP/beat.mp4
python3 pipeline/remix.py $TMP/nomusic.json $N 2>&1 | tail -1
trim output/videos/$ID.mp4 output/videos/$ID-nur-stimme.mp4
mv $TMP/beat.mp4 output/videos/$ID.mp4
rm -r "$TMP"; rm -f build/$ID/render.mp4
echo "fertig: $ID ($END s)"
