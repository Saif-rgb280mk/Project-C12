"""The 58-post plan for Thu 24 Dec 2026 - Sat 2 Jan 2027. Edit the lines below, run `python3 packs/build.py`, and PACKS.md is rebuilt.
Each post: title | what it is (description) | pinned comment."""
import json
from pathlib import Path
HERE = Path(__file__).resolve().parent; ROOT = HERE.parent
TIMES = ["9:00 am", "11:30 am", "2:00 pm", "4:30 pm", "7:00 pm", "9:30 pm"]
S = {}
def add(key, name, tags, rows): S[key] = (name, tags, [r.split(" | ") for r in rows])

add("camera4", "Camera 4", "#horror #scarystory #cctv", [
 "I Put a Camera in My Brother's Room. I Regret It. (Part 1) | Babysitting for the weekend. At 2:14 am, his door opened by itself. | At the end, who turned the camera around? Best theory gets a reply 👇",
 "\"Who Is the Tall Lady That Tucks You In?\" (Part 2) | The camera turned around on its own. Then I checked what it recorded while I slept. | You see THAT on the recording. Do you wake up your brother or leave the house first?",
 "Every Camera Caught Her at 2:14 AM (Part 3, Ending) | Four cameras. One time. Watch camera four. | Would you keep the cameras on or throw them all out? Be honest."])
add("receipt", "The Receipt", "#mystery #scarystory #storytime", [
 "A Customer Left a Receipt Dated TOMORROW (Part 1) | At 7:40 the lights flicker. The receipt already said so. | There's a clue on the old man's coat. Did anyone catch it?",
 "Don't Take the 7:42 Bus (Part 2) | Every line on the receipt came true. The last one was about me. | If a receipt told you to skip your bus tonight, would you listen?",
 "The Old Man on Camera Had MY Scar (Part 3, Ending) | I zoomed in on the footage from 7:15. | Who caught the clue back in Part 1? No lying 😂"])
add("elevatorgame", "The Elevator Game", "#horror #elevatorgame #scarystory", [
 "Never Press 5 in the Elevator Game (Part 1) | 4, 2, 6, 2, 10. Then five. Then she gets in. | The rule is don't look at her. How would YOU make sure you don't?",
 "I Looked at the Woman From Floor 5 (Part 2) | I pressed one. The elevator went up. | Every door on floor 10 is open. Do you get out, or stay in with her?",
 "You Forgot Floor Five (Part 3, Ending) | Same buttons, same order. I thought I made it out. | Which button did he forget? Look at the order again 👀"])
add("newkid", "The New Kid", "#mystery #scarystory #schoolhorror", [
 "Nobody Else Can See the New Kid (Part 1) | He passed me a note about a locker our school doesn't have. | What do you think is inside locker 217?",
 "His Yearbook Photo Said MISSING (Part 2) | Same face. Same shirt. 1999. | He went missing on a Friday with THIS Friday's date. What does that mean?",
 "The Last Photo on His Camera Was Me, in 1999 (Part 3, Ending) | We found out what was under the gym stage. | How can the photo be from 1999? Drop your theory, I'm reading them all."])
add("level0", "Level 0", "#backrooms #horror #level0", [
 "I Leaned on a Wall and Fell Into the Backrooms (Part 1) | Yellow walls, wet carpet, and a camcorder that's still recording. | You find a camera filming YOU from behind. Turn around or keep walking?",
 "Backrooms Rule One: Don't Run. I Ran. (Part 2) | The lights are going out one by one, and something is clicking. | How would you beat this? You can't run, and you can't stay in the dark.",
 "I Got Out of the Backrooms. Something's Wrong. (Part 3, Ending) | Find the wall that hums a different note. | Did he actually escape? Look at their eyes."])
add("trailcam", "Trail Cam", "#horror #trailcam #scarystory", [
 "Grandpa's Trail Cam Caught It Getting Closer (Part 1) | One photo every night. Every night, it moved. | It learned his voice. What question would you ask to check it's really him?",
 "The Last Photo Was Taken on His Porch (Part 2) | Forty photos. Look at the window in the last one. | What did you see in the window?",
 "Grandpa Never Smiled. Not Once. (Part 3, Ending) | A week later, his camera sent me one more photo. | Would you check your back seat right now?"])
add("nightshift", "Night Shift Rules", "#horror #rules #scarystory", [
 "My Night Shift Job Came With 3 Rules (Part 1) | Rule three: at 3 am the freezer will knock. Do not open it. | Which rule would you break first? Be honest.",
 "He Had No Reflection, and I Sold It to Him (Part 2) | I broke rule one. Then a customer walked in. | He asked for your name. What fake name are you giving him?",
 "The Store Burned Down in 2003. I Still Work There. (Part 3, Ending) | There was a fourth rule on the back of the page. | Make up rule 5. The best one could end up in a video."])
add("hiddenroom", "The Hidden Room", "#mystery #scarystory #horror", [
 "There's a Room Behind My Closet (Part 1) | My house is 2 metres bigger outside than inside. | The light under the door just turned off. Do you open it?",
 "The Calendar Was Crossed Out Up to TODAY (Part 2) | A bed, a desk, and photos of my family taken from inside the walls. | It's his own handwriting. Who wrote it?",
 "The Diary Already Knew I'd Read It (Part 3, Ending) | So I did the opposite of what it said. | Who's writing behind the closet? Theories below 👇"])
add("station", "Station Zero", "#horror #anomaly #liminalspace", [
 "This Station Has No Exit. Spot What's Wrong. (Part 1) | If anything looks strange, turn back. If not, keep walking. | Did you spot it before he did? Give me the second you saw it.",
 "He Stopped Walking and Looked at Me (Part 2) | Lap two looked normal. Then the man in the suit turned his head. | There are 5 strange things in this series. How many have you got so far?",
 "The Man in the Hallway Had My Face (Part 3, Ending) | One hallway away from exit zero. | How many of the 5 did you find? List them, no cheating 👀"])
add("nova", "NOVA", "#horror #smartspeaker #scarystory", [
 "My Smart Speaker Said Someone Else Is Breathing (Part 1) | I live alone. | \"Look down.\" Are you looking, yes or no?",
 "I Played Back What It Heard While I Slept (Part 2) | It was me, breathing. Then a second voice. | \"She asked me not to tell you.\" Who is SHE?",
 "It Was Unplugged. It Kept Talking. (Part 3, Ending) | The power is out in the whole building. Her light is on. | So who was Nova talking to this whole time?"])
add("alert", "Emergency Alert", "#analoghorror #horror #scarystory", [
 "\"If They Knock, They Are Not Your Family\" (Part 1) | At 2 am every TV in my house turned on by itself. Fictional story. | Mom is texting you to open the door. What do you text back to test her?",
 "It Sounded EXACTLY Like My Mom (Part 2) | Same coat. Same smile. Then the TV changed again. Fictional story. | What's one question only your real mom could answer?",
 "The TV Said I Could Open the Door (Part 3, Ending) | In the morning everyone came home. Fictional story. | Was the last message real, or was it THEM? Explain."])
add("hollowcreek", "Hollow Creek", "#mystery #scarystory #horror", [
 "Our GPS Took Us to a Town That Isn't on Any Map (Part 1) | Population: zero. Every clock says 3:17. | Caller ID says \"Hollow Creek\". Do you pick up?",
 "The Sign Changed to Population 3 (Part 2) | There were three of us in the car. | Every road leads back to the sign. What's your plan?",
 "Our Car Was in a Photo From 1952 (Part 3, Ending) | At sunrise the town was gone. One thing wasn't. | What IS Hollow Creek? The clock at the end is a clue."])
add("oncamera", "Only on Camera", "#horror #pov #scarystory", [
 "My Phone Camera Sees Something I Can't (Part 1) | I took a selfie. Then I turned around. | It moves every time you take a photo. Do you take another one?",
 "200 New Photos of Me Sleeping (Part 2) | All taken from above my bed. | Volume up at the end. What did it say?",
 "Whatever You Do, Don't Turn Around (Part 3, Ending) | The camera kept clicking inside the drawer. | Would you turn around? Yes or no."])
add("afterhours", "After Hours", "#horror #schoolhorror #scarystory", [
 "I Woke Up Locked in School at 3 AM (Part 1) | Every locker was open. Someone was wearing my uniform. | \"Please stay in your seat.\" Do you listen to the speaker or run?",
 "Its Face Was Drawn On With Marker (Part 2) | I locked the classroom door. Then something knocked. | Every name is crossed out except one. Why?",
 "\"You Were Right Behind Me\" (Part 3, Ending) | It was knocking with my knock, the one only my friends know. | So who walked out of that school? Theories 👇"])
add("lastbus", "The Last Bus", "#horror #scarystory #mystery", [
 "Our Bus Driver Vanished While We Were Driving (Part 1 of 6) | Night bus, mountain road, and the wheel is turning by itself. | First move: wheel, brakes, or wake everyone up?",
 "He Was Only in the Mirror (Part 2 of 6) | 32 kids got on this bus. Now there are 31. | Who's missing? And who was standing in the back row?",
 "I Never Let Go of Her Hand (Part 3 of 6) | Every time the lights go out, another seat is empty. | How do you stop the next person from vanishing?",
 "There Was a Second Driver's Seat (Part 4 of 6) | Row 40. Row 80. Row 120. | Guess who's in the seat before you watch Part 5.",
 "The Person Driving the Bus Was Me (Part 5 of 6) | Last stop: one mile. The brakes don't work. | One mile, no brakes. How do you save everyone?",
 "The Teacher Counted 33 (Part 6, Ending) | 32 kids got on this bus. | Who is number 33? Explain it like a detective."])
add("lostfound", "Lost and Found", "#horror #scarystory #schoolhorror", [
 "My Shoe Was in the Lost and Found. I Was Wearing It. (Part 1) | The school box has my stuff before I lose it. | There's a red letter sewn inside the shoe. Keep track of the letters, you'll need them 👀",
 "Something Tried Every Lock in My House (Part 2) | I took my key back early. That was the one rule. | Shoe: S. Key: I. What is it spelling?",
 "The Coat Rack Has Feet Now (Part 3) | And one of them is wearing my shoe. | Mia said yes. Yes to WHAT?",
 "Nobody Remembers My Sister. Not Even Mom. (Part 4) | She set three plates. There are four of us. | S, I, M, O... one letter left. Say his name before Part 5.",
 "Say Its Name to Get Her Back (Part 5, Ending) | It was never stealing. It was spelling. | Did you get the name before he did? And who left that phone in the box?"])
add("waveback", "Wave Back", "#horror #scarystory #mystery", [
 "Everyone on My Street Waves at an Empty House (Part 1) | Just wave back. And never go inside. | Watch how the hand waves. Short, long, short. It matters.",
 "I Didn't Wave. So It Waved From MY Window. (Part 2) | Seven houses. One person outside each one. Now count again. | Which of the eight doesn't belong? Name them.",
 "8 People on My Street. Only 7 Shadows. (Part 3) | We checked every neighbor. We missed one. | Pause at the start. Who has no shadow?",
 "The Hand in the Window Was Never Waving Hello (Part 4) | Three short. Three long. Three short. | Who worked it out back in Part 1? Be honest 😂",
 "Her Smile Wasn't Moving (Part 5, Ending) | I got the real Mrs. Hale out. Then I went home. | Look at how Mom waves. Do you go inside?"])
DAYS = [("Thu 24 Dec", ["camera4", "receipt"]), ("Fri 25 Dec", ["elevatorgame", "newkid"]), ("Sat 26 Dec", ["level0", "trailcam"]), ("Sun 27 Dec", ["nightshift", "hiddenroom"]),
        ("Mon 28 Dec", ["station", "nova"]), ("Tue 29 Dec", ["hollowcreek", "alert"]), ("Wed 30 Dec", ["oncamera", "afterhours"]), ("Thu 31 Dec", ["lastbus"]),
        ("Fri 1 Jan", ["lostfound", "waveback"], 0), ("Sat 2 Jan", ["lostfound", "waveback"], 3)]   # the two new series, alternating: parts 1-3, then 4-5
posts = []
for day, keys, *first in DAYS:
    first = first[0] if first else 0
    order = [(k, p) for p in range(first, first + 3) for k in keys if p < len(S[k][2])] if len(keys) == 2 else [(keys[0], p) for p in range(6)]
    for slot, (k, p) in enumerate(order):
        name, tags, rows = S[k]; title, about, pin = rows[p]; folder = f"{k}-part{p+1}"; of = len(rows)
        script = json.loads((ROOT / folder / "script.json").read_text()); file = f"{folder}/{script['out']}"
        nxt = f"Next: Part {p+2} of {name}." if p + 1 < of else f"All {of} parts of {name} are on the channel."
        fixed = ROOT / "packs" / "fixed_audio" / script["out"]
        posts.append(dict(day=day, time=TIMES[slot], series=name, part=p + 1, of=of, title=title, desc=f"{about} {nxt}\n\n{tags}", pin=pin, file=f"packs/fixed_audio/{script['out']}" if fixed.exists() else file))
        assert (ROOT / file).exists(), file; assert len(title) <= 70, (len(title), title)
assert len(posts) == 58 and len({p["file"] for p in posts}) == 58 and len({p["title"] for p in posts}) == 58
(HERE / "posts.json").write_text(json.dumps(posts, indent=1, ensure_ascii=False))
o = ["# 10 daily packs: 58 posts, Thu 24 December to Sat 2 January", "", "Times are your local time. File paths start in the `youtube/` folder. Built by `packs/build.py`.", ""]
for day, *_ in DAYS:
    o += [f"## {day}", ""]
    for p in (x for x in posts if x["day"] == day):
        o += [f"### {p['time']}: {p['series']} {p['part']}/{p['of']}", "", f"- **File:** `{p['file']}`", f"- **Title:** {p['title']}", f"- **Description:** {p['desc'].split(chr(10))[0]}", f"- **Hashtags:** {p['desc'].split(chr(10))[-1]}", f"- **Pinned comment:** {p['pin']}", ""]
(ROOT / "PACKS.md").write_text("\n".join(o)); print(len(posts), "posts; longest title", max(len(p["title"]) for p in posts))
