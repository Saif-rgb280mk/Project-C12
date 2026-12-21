"""Fast upgrade of a finished episode without re-rendering every frame:
  1. re-voice the character lines with the new voice designs (same lengths, so the timing stays identical)
  2. re-render only the jump-scare windows (new 3D face) and splice those frames into video_silent.mp4
  3. re-mix, re-finish (cold open, prompts, faster end card) and bring to YouTube loudness
Usage: python3 engine/patch.py <folder> [<folder> ...]   (run from youtube/)
"""
import json, os, subprocess, sys, shutil
from pathlib import Path

YT = Path(__file__).resolve().parent.parent
SP = Path("/tmp/claude-0/-home-user-Project-C12/0031ee46-ad2a-5e58-a84e-60c82abc892a/scratchpad")
NODE_PATH = subprocess.run(["npm", "root", "-g"], capture_output=True, text=True).stdout.strip()


def part_of(folder):
    base, n = folder.rsplit("-part", 1)
    return f"{n} {len(list(YT.glob(base + '-part*')))}"


def run(cmd, log):
    r = subprocess.run(["bash", "-c", cmd], cwd=YT, stdout=log, stderr=log)
    if r.returncode: raise RuntimeError(f"failed: {cmd}")


for folder in sys.argv[1:]:
    d = YT / folder
    out = json.loads((d / "script.json").read_text())["out"]
    log = open(SP / "yt" / f"patch_{folder}.log", "w")
    try:
        env = "KEEP_LEN=1"
        run(f"{env} python3 engine/voice.py {folder} > /dev/null", log)
        sdir = SP / "yt" / f"scares_{folder}"; shutil.rmtree(sdir, ignore_errors=True)
        run(f"cd engine && NODE_PATH={NODE_PATH} node render.js ../{folder} --scares {sdir}", log)
        info = json.loads((sdir / "list.json").read_text())
        if info["list"]:
            ins, chain, last = [], [], "[0:v]"
            for k in sorted({x["k"] for x in info["list"]}):
                frames = [x for x in info["list"] if x["k"] == k]; i0 = frames[0]["i"]; i1 = frames[-1]["i"]
                ins += ["-framerate", "30", "-start_number", str(i0), "-i", str(sdir / f"s{k}_%05d.jpg")]
                n = len(ins) // 6
                chain.append(f"[{n}:v]scale=1080:1920,setpts=PTS-STARTPTS+{i0}/30/TB[s{k}];{last}[s{k}]overlay=0:0:eof_action=pass:enable='between(n,{i0},{i1})'[v{k}]")
                last = f"[v{k}]"
            tmp = d / "video_silent_patch.mp4"
            subprocess.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-i", str(d / "video_silent.mp4")] + ins +
                           ["-filter_complex", ";".join(chain), "-map", last, "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", str(tmp)], check=True, stdout=log, stderr=log)
            tmp.replace(d / "video_silent.mp4")
        run(f"cd engine && python3 mix_horror.py ../{folder}", log)
        run(f"python3 engine/post.py {folder} {out} {part_of(folder)} {SP / 'cta'} && rm -f {folder}/_post_* {folder}/post_audio*.wav && engine/loud.sh {folder}/{out}", log)
        print("PATCHED", folder, len(info["list"]), "scare frames", flush=True)
    except Exception as e:
        print("FAIL", folder, e, flush=True)
