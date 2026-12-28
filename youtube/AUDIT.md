# Honest audit: the 10 biggest weaknesses

Based on contact sheets (12 frames per video) for 45 of the 69 rendered videos, every script's hook and
ending, the engine code, and measurements of all 69 files. No view or retention stats have been supplied
yet, so this says what looks weak, NOT what has been proven to cost views.

1. **One monster face, used 56 times.** 56 of 69 episodes call `HW.jumpScare`. The `seed` passed in only
   changes skin texture; eyes, mouth, skull and lunge are identical (`engine/horror.js`, `HW.head3d`).
2. **People are capsules.** `HW.person` is a pill torso, tube arms, ball head, helmet hair, with no hands,
   neck, clothing folds or moving face. "He smiled" and "she hadn't blinked" cannot land on this face.
3. **The scare is predictable.** Calm, red tint, red shaking whisper, face lunge for 0.55 s, "PART X".
   64 of 69 videos have a creature whisper, nearly all placed near the end.
4. **Too dark in the wrong places.** Mirror 2 averages 35/255 brightness and Unknown Number about 38.
   In Closing Time 5, 47% of sampled frames are near black. Dark is fine; no readable subject is not.
5. **Weak pictures even when bright.** Many shots are a blank door, wall, sign or phone UI filling the
   frame. Several first frames (After Hours 1, Trail Cam 1, New Kid 1) have a tiny or missing subject.
6. **The text fights the picture.** Series label, HUD, big red title, captions and subscribe button stack
   up. Titles run off screen ("ON'T PLAY TH", "PULATIO", "O REFLECTIO") and captions cover faces.
7. **The same ideas keep coming back.** 2-3 AM in 16 videos, a camera or CCTV in 17, a wrong smile in 15,
   "behind me" in 12, mirrors in 11. Too many finales are "it was me" or "it's still here".
8. **Endings announce themselves.** 49 of 69 last lines say "part X" or "stay tuned", then fade to a card.
   That tells people when to swipe, and it prevents a clean loop.
9. **Little human emotion.** The narrator has no name, want, or relationship at risk. Things happen TO
   them; they rarely make a choice the viewer can argue with in the comments.
10. **It looks template-made.** Same caption style, layout, narrator and structure in every series, posted
    6 a day. That is a viewer-fatigue problem and a monetization risk (policy sources in RESEARCH.md).

**Keep:** strong first-person premises, clear captions, real clue planting (The Receipt), the smiling
poster and hallway in Station Zero, and Trail Cam's idea of "closer in every photo".


## Sound levels (measured on all 48 videos in the 8-day pack)

- Camera 4 is far too quiet: about -20 LUFS on all three parts, when YouTube plays at about -14 and never turns quiet videos up.
- 14 others peak above 0 dB, so they can crackle. Station Zero 3 was the worst at +3.2 dB.
- Corrected copies of these 17 are in `packs/fixed_audio/`. The originals were not changed.
