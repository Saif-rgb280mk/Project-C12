#!/bin/bash
# Even out finished videos: measure the loudness, then turn the whole track up or down to exactly -14 LUFS.  Usage: engine/trim.sh a.mp4 ...
for f in "$@"; do i=$(ffmpeg -hide_banner -nostats -i "$f" -vn -af ebur128 -f null - 2>&1 | grep -E "^ +I:" | tail -1 | awk '{print $2}'); g=$(python3 -c "print(round(-14-($i),2))")
python3 -c "import sys;sys.exit(abs($g)<0.4)" && ffmpeg -v error -y -i "$f" -c:v copy -af "volume=${g}dB,alimiter=limit=0.8:level=disabled:attack=1:release=40" -c:a aac -b:a 192k -movflags +faststart "$f.tmp.mp4" && mv "$f.tmp.mp4" "$f"; echo "$f was $i LUFS, changed by $g dB"; done
