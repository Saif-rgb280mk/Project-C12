#!/bin/bash
# Bring finished videos up to YouTube's loudness target (-14 LUFS, peaks under -1 dB).
# YouTube turns loud videos down but never turns quiet ones up, so quiet uploads sound weak on phones.
# Usage: engine/loud.sh video1.mp4 video2.mp4 ...   (video stream is copied, only audio is re-encoded)
set -e
for f in "$@"; do
  tmp="${f%.mp4}_loud_tmp.mp4"
  ffmpeg -v error -y -i "$f" -c:v copy -af "loudnorm=I=-14:TP=-1.0:LRA=11,aresample=48000,alimiter=limit=0.7:level=disabled:attack=1:release=40" \
    -c:a aac -b:a 192k -ac 2 -movflags +faststart "$tmp"
  mv "$tmp" "$f"
  echo "$f: $(ffmpeg -i "$f" -af loudnorm=print_format=summary -f null - 2>&1 | grep 'Input Integrated' | tr -s ' ')"
done
