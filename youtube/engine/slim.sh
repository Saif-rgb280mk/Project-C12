#!/bin/bash
# GitHub refuses files over 100 MB. Re-encode any finished video over 70 MB, sound untouched.  Usage: engine/slim.sh a.mp4 b.mp4
for f in "$@"; do [ "$(stat -c %s "$f")" -gt 70000000 ] || continue; ffmpeg -v error -y -i "$f" -c:v libx264 -preset medium -crf 20 -maxrate 17M -bufsize 34M -pix_fmt yuv420p -c:a copy -movflags +faststart "$f.tmp.mp4" && mv "$f.tmp.mp4" "$f"; echo "$f $(($(stat -c %s "$f")/1000000)) MB"; done
