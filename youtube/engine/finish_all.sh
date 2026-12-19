#!/bin/bash
# Re-mix every episode (louder music + sound effects) and add the cold open + subscribe prompts. 4 at a time.
cd "$(dirname "$0")/.."
CTA=/tmp/claude-0/-home-user-Project-C12/0031ee46-ad2a-5e58-a84e-60c82abc892a/scratchpad/cta
job() {  # folder final part of mixer
  local d=$1 out=$2 p=$3 n=$4 mixer=$5
  if [ "$mixer" = horror ]; then python3 engine/mix_horror.py $d > /dev/null; elif [ "$mixer" = b1 ]; then (cd $d && python3 mix.py > /dev/null); else python3 engine/mix.py $d > /dev/null; fi
  python3 engine/post.py $d $out $p $n $CTA
}
export -f job; export CTA
{
  for p in 1 2 3 4; do echo "bloxy-part$p Bloxy_Part$p.mp4 $p 4 $([ $p = 1 ] && echo b1 || echo bloxy)"; done
  for p in 1 2 3 4; do echo "mirror-part$p Mirror_Part$p.mp4 $p 4 horror"; done
  for p in 1 2 3 4; do echo "floor13-part$p Floor13_Part$p.mp4 $p 4 horror"; done
  for p in 1 2 3; do echo "unknown-part$p Unknown_Part$p.mp4 $p 3 horror"; done
  for p in 1 2 3; do echo "camera4-part$p Camera4_Part$p.mp4 $p 3 horror"; done
} | xargs -P 2 -L 1 bash -c 'job "$@"' _
echo ALL FINISHED
