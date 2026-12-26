"""Watch GitHub for finished voice recordings and render each episode as soon as its voices are complete.

Usage: python3 autorender.py floor13-part2 camera4-part1 ...   (folder names under youtube/)
Runs up to 3 renders at a time. Writes a line to stdout when each video is done.
"""
import json, subprocess, sys, time
from pathlib import Path

YT = Path(__file__).resolve().parent.parent
REPO = YT.parent
todo = list(sys.argv[1:])
running = {}
MAX = 2


def expected(folder):
    s = json.loads((YT / folder / "script.json").read_text())
    return len(s["lines"]) + len([v for v in s.get("voices", []) if v.get("speaker") != "tv"])


def have(folder):
    d = YT / folder / "voice_hq"
    return len(list(d.glob("*.wav"))) if d.exists() else 0


def pull():
    subprocess.run(["git", "-C", str(REPO), "pull", "-q", "--no-rebase", "--no-edit", "origin", "claude/website-app-idea-2pu8ao"], capture_output=True)


def part_of(folder):  # "level0-part2" -> "2 3"
    base, n = folder.rsplit("-part", 1)
    return f"{n} {len(list(YT.glob(base + '-part*')))}"


def start(folder):
    out = json.loads((YT / folder / "script.json").read_text())["out"]
    cmd = (f"cd {YT} && python3 engine/voice.py {folder} > /dev/null && cd engine && node render.js ../{folder} > /tmp/claude-0/-home-user-Project-C12/0031ee46-ad2a-5e58-a84e-60c82abc892a/scratchpad/yt/auto_{folder}.log 2>&1 "
           f"&& python3 mix_horror.py ../{folder} >> /tmp/claude-0/-home-user-Project-C12/0031ee46-ad2a-5e58-a84e-60c82abc892a/scratchpad/yt/auto_{folder}.log 2>&1 "
           f"&& cd .. && python3 engine/post.py {folder} {out} {part_of(folder)} /tmp/claude-0/-home-user-Project-C12/0031ee46-ad2a-5e58-a84e-60c82abc892a/scratchpad/cta >> /tmp/claude-0/-home-user-Project-C12/0031ee46-ad2a-5e58-a84e-60c82abc892a/scratchpad/yt/auto_{folder}.log 2>&1 && rm -f {folder}/_post_* {folder}/post_audio*.wav && engine/loud.sh {folder}/{out} >> /tmp/claude-0/-home-user-Project-C12/0031ee46-ad2a-5e58-a84e-60c82abc892a/scratchpad/yt/auto_{folder}.log 2>&1")
    running[folder] = (subprocess.Popen(["bash", "-c", cmd]), out)


while todo or running:
    for f, (p, out) in list(running.items()):
        if p.poll() is not None:
            print(f"DONE {f} -> {out} (exit {p.returncode})", flush=True)
            del running[f]
    if todo and len(running) < MAX:
        pull()
        for f in list(todo):
            if len(running) >= MAX:
                break
            if have(f) >= expected(f):
                todo.remove(f); start(f); print(f"START {f}", flush=True)
    time.sleep(20)
print("ALL DONE", flush=True)
