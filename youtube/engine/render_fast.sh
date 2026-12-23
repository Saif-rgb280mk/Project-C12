#!/bin/bash
# Render an episode in 4 side-by-side segments, mix, and set loudness.  Usage: engine/render_fast.sh lostfound-part1
set -e
cd "$(dirname "$0")/.."; ep=$1; pids=(); rm -f "$ep"/seg_?.mp4
for k in 0 1 2 3; do node engine/render.js "$ep" --part $k,4 & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
for k in 0 1 2 3; do echo "file 'seg_$k.mp4'"; done > "$ep/seg.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$ep/seg.txt" -c copy "$ep/video_silent.mp4"; rm -f "$ep"/seg_?.mp4 "$ep/seg.txt"
python3 engine/mix_horror.py "$ep"
engine/loud.sh "$ep/$(python3 -c "import json,sys;print(json.load(open(sys.argv[1]))['out'])" "$ep/script.json")"
