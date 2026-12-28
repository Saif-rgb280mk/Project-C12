#!/bin/bash
# One series, part after part: wait for the voices, lay out, render, score, finish.  Usage: make.sh SCRATCH SERIES FIRST LAST
S=$1; SER=$2; Y=$(cd "$(dirname "$0")/.." && pwd); A=$S/tts2/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8; O=$S/fr_$SER; mkdir -p $O; export SIZE=${SIZE:-576x1024} SPP=${SPP:-8}
for ((n=$3; n<=$4; n++)); do E=$Y/$SER-part$n; cd $Y; want=$(python3 -c "import json;print(len(json.load(open('$E/script.json'))['lines']))")
  while [ "$(ls $E/voice/*.wav 2>/dev/null | wc -l)" -lt $want ]; do sleep 3; done; sleep 2
  python3 engine/layout.py $SER $n final
  (python3 engine/words.py $A $E; python3 engine/score_night.py $E; python3 engine/hear.py $A $E) > $S/$SER$n.snd.log 2>&1
  for i in 0 1; do (cd $S; bv/bin/python $Y/$SER/world.py m $O edit $E $i/2 > $S/$SER$n.r$i.log 2>&1) & done; wait
  (cd $S; bv/bin/python $Y/$SER/world.py m $O edit $E > $S/$SER$n.r2.log 2>&1)      # picks up anything missed
  python3 engine/finish_night.py $O $E 24; echo "DONE $SER $n"
done
