# To do once all 8 new series are sent (user's audit, 2026-12-27)
## The Longest Red Light, re-cut
1. Part 1: no fade-in, cut dead air before the pickup lifts, show the six-legged walking-man sign early (visual beat, small caption at most).
2. Part 2: hard cut right after "pressing the button", zero tail. Punch in or cut to eyes / mirrors / wet asphalt if any giant or hand shot looks wrong.
3. Part 3: six-legged walking man at second 5-8, dread after it, end on a tighter question or cut to black. New line order: check that the story still makes sense.
4. Part 4: trim both ends, last frame and sound match the opening of Part 1.
Then check all four like every part (score, POST or FIX FIRST, title, description, pin) and send them again.
## All series, check pass
- No title carries a part number; each title works for someone who never saw the series.
- No spoken or written "subscribe" and no outro card in any video. Series link and debate question in the pinned comment.
- Cut or clear new visual every 3-4 s. Captions 2-4 words from frame 1, one clue word highlighted. 1080x1920, no watermark.
- Fps: rendered at 24; converting to 30 only doubles frames and judders. Keep 24 and say so.
## Final overview for the user
- Playlist names, which Related Video goes on which part, two-a-day calendar, altered-content label advice, cross-post list.
- Launch order: Locks, One More Step, Red Light, Clapping, Good Boy, Lamp, Yard Sale, Echo (after Self Checkout, Two Moons, It Counts Us, Missing Tomorrow).
- Compilation (full story + hidden clues) for a series that takes off.
- Later series: sound rules, time loops, claustrophobia, truly hostile threats; no more kindly monsters or stay-behind sacrifices for now.
## Scarier faces (user, 2026-12-27: "the faces or horror scenes need to be more like horror feeling")
- Tools in stage.py: leer(p, k, kind) with kind 'terror' (pinprick eyes), 'wrong' (running black eyes), None (own eyes); faces0() resets, call it in base().
- Done before rendering: Yard Sale seller, One More Step (Theo in frame 1, Grandpa on the stairs), Clapping audience, Echo mouth.
- Yard Sale Part 1: re-render shot 4 after it finishes (it started with the old face).
- Go back to the sent series too: Locks Part 3 last shot (Mrs. Finch's sleeping smile), Locks Part 4, Red Light during its re-cut, Good Boy's man. Only scary moments, keep the touching ones soft.
## Locks: black corner squares (found 2026-12-27)
- Window and door frames had two boxes in exactly the same plane: small black squares at the corners. Fixed in locks/world.py; re-render the affected shots of all 4 Locks parts FIRST, before the Red Light re-cut (posting starts Dec 30).
- 2026-12-28: `$S/locksfix.sh` runs by itself after "DONE clapping 4" and re-renders the Locks shots (log: `$S/locksfix.log`, one "FIXED n" per part). If it is not running and FIXED 4 is missing, start it again. Then check and send all four Locks parts again.
- 2026-12-28: Red Light re-cut is written (story.py, world.py: early sign, sign line at second 3-8 of Part 3, hard cut in Part 2, Part 4 ends on the opening picture of Part 1, scared faces). `$S/rlfix.sh` renders it by itself after the Locks shots (log `$S/rlfix.log`, "FIXED n"). Then check and send all four parts again.
- 2026-12-28, user: no pictures any more; send each series only when Parts 1-4 are all done, all four MP4s in one message, titles listed under the series name.
- 2026-12-28: Good Boy had black squares on the outside window corners; fixed in goodboy/world.py. `$S/gbfix.sh` re-renders the shots by itself after "DONE echo 4" (log `$S/gbfix.log`). Then check and send all four Good Boy parts again (Part 1 unchanged). Locks and Red Light are sent. All other series were scanned: only invisible dots where window bars cross, nothing to fix.
