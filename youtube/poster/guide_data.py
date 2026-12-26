"""Missing Tomorrow guide: who is in each shot, what it shows, how the camera moves, how it is cut in.  Times come from the edit itself."""
NAME = 'Missing Tomorrow'; PRE = 'poster'
WHO = {'n': 'Narrator (the boy)', 'q': 'Mom, on the phone', 'f': 'Mom, in the kitchen', 'w': 'Mom, behind the door'}
FX = (('beep', 'phone ringing'), ('tap', 'clock tick'), ('thud', 'knocks on the door'), ('paper', 'box opening'), ('door', 'door opening'), ('breath', 'shaky breath'), ('crack', 'floorboard creak'), ('riser', 'rising swell')); AMB = 'warm room hum, no birds'
STYLE = 'Vertical 9:16, 24 fps, stylized 3D block-character animation with cinematic horror lighting, thin haze, soft shadows, light film grain, no logos, no captions.'
W_ = ' Endless late afternoon, thick amber light.'; C_ = ' Cold grey morning, blue fog.'
WHOIS = {'h': 'The boy: about ten, square block head, messy blond hair, green sweater, olive trousers.', 'H': 'The boy: about ten, square block head, messy blond hair, bright red hoodie with white cords, olive trousers.', 'f': 'The kitchen mom: brown hair in a bun, pink cardigan, cream apron, a smile that never changes, eyes that never blink.', 'w': 'The other mom: the same face and brown bun, plain blue sweater.', 'c': 'Neighbours: block characters in plain sweaters with completely blank faces, no eyes, no mouth.', 'p': 'The poster: red bar with MISSING, a photo of the boy in a red hoodie, LAST SEEN TOMORROW.'}
SHOTS = {
0: ('p', 'A missing poster on a wooden pole in an empty amber street.'+W_, 'Slow push from the road to the photo, 30 mm', 'Cold open'),
1: ('h', 'The boy from the photo stands in front of it, frowning.'+W_, 'Seen from beside the pole, slow push', 'Hard cut'),
2: ('p', 'The words LAST SEEN TOMORROW fill the frame.'+W_, 'Macro, sliding down the paper', 'Hard cut'),
3: ('p', 'The photo: he is smiling, in a red hoodie, in front of a cold grey street.'+W_, 'Macro, slow push', 'Hard cut'),
4: ('h', 'He looks down at his own green sweater, then up.'+W_, 'Close, following his eyes', 'Match on his look'),
5: ('hp', 'He puts a phone to his ear, the poster behind him.'+W_, 'Medium, slow push', 'Hard cut'),
6: ('', 'The phone. The name on it changes to MOM. The time is 4:12.'+W_, 'Close, tiny shake', 'Cut on her voice'),
7: ('h', 'His eyes go wide.'+W_, 'Tight, slow push', 'Hard cut'),
8: ('hf', 'Over his shoulder: Mom at the stove with her back to us. The clock above her says 4:12.'+W_, 'Slow push into the kitchen', 'Hard cut to silence'),
9: ('f', 'Mom right against the lens. Too many teeth.'+W_, 'Fast lunge that settles', 'The one loud scare'),
10: ('hf', 'He holds the phone. Behind him in the kitchen, Mom stands and smiles.'+W_, 'Slow push between them', 'Cold open'),
11: ('', 'The phone, connected to MOM.'+W_, 'Close, tiny shake', 'Cut on her voice'),
12: ('h', 'He listens. His eyes move toward the kitchen.'+W_, 'Close, slow push', 'Hard cut'),
13: ('', 'The kitchen clock, 4:12. The hands do not move.'+W_, 'Slow push to the face of the clock', 'Hard cut'),
14: ('hp', 'He looks down the street. The sun has not moved and nothing has a sound.'+W_, 'Behind him, slow push', 'Hard cut to the wide'),
15: ('f', 'Dinner. Her plate is full. She watches ours.'+W_, 'Across the table, slow push', 'Hard cut'),
16: ('f', 'She puts a present with a red ribbon on the table.'+W_, 'Low over the table, slow push', 'Hard cut'),
17: ('', 'The lid lifts. Inside lies a red hoodie, folded.'+W_, 'Looking down into the box', 'Hard cut'),
18: ('hf', 'Her head leans over him on a neck as long as an arm.'+W_, 'Low, fast push up', 'The one loud scare'),
20: ('H', 'He calls. Light flashes up between the floorboards with every ring.'+W_, 'From the floor, slow push', 'Cold open'),
21: ('H', 'At the end of the hall stands a dark red door with light under it.'+W_, 'Past his shoulder, down the hall', 'Hard cut, creak'),
22: ('c', 'The neighbours stand in the road, all turned to the house.'+W_, 'Slow slide across', 'Hard cut to the amber street'),
23: ('c', 'One of them close. There is nothing on the front of his head.'+W_, 'Slow push', 'Hard cut'),
24: ('Hf', 'Mom stands in front of the door, smiling.'+W_, 'Over his shoulder', 'Hard cut'),
25: ('', 'The door jumps with every knock.'+W_, 'Slow push, jolts with the knocks', 'Cut on the first knock'),
26: ('H', 'He reaches for the handle.'+W_, 'Beside him, slow push', 'Hard cut to silence'),
27: ('f', 'Her face drops into the frame upside down from the ceiling.'+W_, 'Fast push', 'The one loud scare'),
28: ('H', 'He looks from one end of the hall to the other.'+W_, 'Close, slow push', 'Sound drops out'),
30: ('Hf', 'The boy in the middle, the door behind him, Mom in front of him.'+W_, 'One long slow push', 'Cold open'),
31: ('f', 'The kitchen mom answers. Her smile grows while she talks.'+W_, 'Close, slow push', 'Hard cut'),
32: ('', 'The light under the door moves as if somebody is kneeling behind it.'+W_, 'Low, slow push to the gap', 'Hard cut'),
33: ('H', 'He opens the door and white light floods the hall.'+W_, 'Behind him, slow push', 'Hard cut'),
34: ('Hp', 'A real, cold street. Posters on every pole and all over the road.'+C_, 'Follows him, rising', 'Hard cut from white'),
35: ('Hw', 'The other mom kneels and holds him.'+C_, 'Close two shot, slow push', 'Hard cut'),
36: ('Hw', 'They walk home between the posters.'+C_, 'Behind them, rising', 'Hard cut'),
37: ('Hw', 'Dinner at home. His plate is empty.'+W_, 'Over his shoulder', 'Hard cut'),
38: ('w', 'Her plate is full.'+W_, 'Tilts from the plate to her smile', 'Hard cut'),
39: ('H', 'He puts the phone to his ear and looks back at her.'+W_, 'Close, slow push', 'Hard cut to silence'),
40: ('', 'The clock. 4:12.'+W_, 'Snap push, then still', 'The one loud hit'),
41: ('w', 'The exact picture that ended Part 1, with the other mom. Her smile keeps going.'+W_, 'Very slow push', 'Hard cut, then cut to black'),
50: ('p', 'Close on the bottom of the poster: CALL MOM 555-0142.'+W_, 'Short push to the number', 'He says "the number"'),
51: ('f', 'Mom from behind, close. She stops cooking and her head tilts. The clock says 4:12.'+W_, 'Slow push to the back of her head', 'Music drops out'),
52: ('p', 'The phone screen: 555-0142, calling.'+W_, 'Small push, the phone shakes', 'It rings once'),
53: ('f', 'Mom in the kitchen, close, smiling. Her head tips over.'+W_, 'Slow push', 'He says "my kitchen"'),
54: ('H', 'The boy holds the phone in the hall. The gaps in the floor light up with every ring.'+W_, 'Low, slow push', 'Cold open'),
55: ('w', 'One pole covered in the same poster, from the bottom to the top.'+W_, 'Slow tilt up', 'He says "a thousand posters"'),
56: ('hf', 'The boy on the phone in front, the kitchen mom smiling right behind him. Both faces fully in frame.'+W_, 'Slow push', 'Cold open')}
VOICE = {1: 'Dry and a little annoyed, like it must be a prank. The joke dies on "tomorrow". Soft on "That was my mom". Put the weight on "making dinner". The kitchen mom is sweet and slightly too slow.', 2: 'Whispered, but with full voice. He is hiding a phone call. Numbers are plain: "Four twelve". "And I have never seen my mom eat" is him realising it while he says it.', 3: 'Fast thinking, short breaths. Cold on "None of them had faces". The voice behind the door is tired and real. The last line is slow, all five words the same weight.', 4: 'Steady, making a decision. The voice behind the door breaks a little on "hated me". Everything after the street is warm and safe. From "She didn\'t touch hers" the warmth leaves, word by word.'}
MUSIC = {1: 'An old, happy kitchen tune, too slow, under low strings. It stops before he looks at the stove.', 2: 'A ticking clock that never changes speed. The strings move around it.', 3: 'Low pulse, ringing from below, then nothing at all for the knocks.', 4: 'The only warm chords of the series for the street and the hug. The slow kitchen tune from Part 1 comes back at dinner.'}
CLIFF = {1: ('"Who are you calling, sweetie?"', 'If she is in the kitchen, who was crying on the phone?'), 2: ('"Put it on. It\'s almost tomorrow."', 'It is the hoodie from the poster.'), 3: ('"They had the same voice."', 'Which one is his mom?'), 4: ('"Who are you calling, sweetie?"', 'The last line of Part 1, said by the mom he chose. The clock says 4:12. He is still not home.')}
T_ = '\n\n#horrorstory #scarystories #shorts'
DESC = {1: 'At least they used a good photo.\n\nMISSING TOMORROW, Part 1 of 4. Look at the clock behind her and remember the time.\n\n#horrorstory #scarystories #shorts', 2: 'One mom is crying on the phone. The other one is watching me eat peas.\n\nMISSING TOMORROW, Part 2 of 4. Start with Part 1.\n\n#horrorstory #scarystories #shorts', 3: 'We do not have a basement. Anyway, here is the basement door.\n\nMISSING TOMORROW, Part 3 of 4. Which voice would you trust?\n\n#horrorstory #scarystories #shorts', 4: 'I asked them both one question. Only one of them got it right.\n\nMISSING TOMORROW, the final part. Watch her plate, then go back to the end of Part 1.\n\n#horrorstory #scarystories #shorts'}
PIN = {1: "You find a missing poster with your own face on it. Are you calling the number?\n\nSubscribe so you don't miss Part 2.", 2: "Phone mom or kitchen mom? Pick one and tell me why.\n\nSubscribe so you don't miss Part 3.", 3: "Same voice on both sides of the door. What would you ask to find out which one is real?\n\nSubscribe so you don't miss the ending.", 4: 'Did he pick the wrong mom, or was there never a right one?'}
THUMB = {1: ('The missing poster with his own face.', 'TOMORROW', 1.9), 2: ('The kitchen mom smiling over a full plate.', 'SHE NEVER EATS', 151.8), 3: ('A neighbour with no face.', 'NO FACE', 231.5), 4: ('The boy in front of the open door full of light.', 'ONE DOOR', 332.6)}
THUMB_Y = {1: 1700, 2: 260, 3: 1700, 4: 1700}
LINE = 'It is always 4:12, one day before he vanished. The street, the kitchen and the mom in it are copies made by something that wants a son. He finds a door out. It leads to the next copy, and that one has been listening to the phone.'
PALETTE = '--bg:#1c120a;--two:#291a0e;--ink:#f6ecdd;--dim:#c9b196;--sign:#ffb35c;--key:#ffd640;--red:#ffb35c;--line:#4d341e'
PEOPLE = (('The boy', 'About ten, messy blond hair, olive trousers. Green sweater in Parts 1 and 2, the red hoodie from the poster in Parts 3 and 4. He blinks. The moms do not.'), ('The mom on the phone', 'Only a voice. The only real person he ever talks to.'), ('The kitchen mom', 'Brown bun, pink cardigan, cream apron. Always "sweetie", never his name. Her neck and her smile get longer when he is not looking.'), ('The other mom', 'The same face in a plain blue sweater. She says "baby", like the phone. She gets the answer right because she heard the calls.'))
RULES = ('Every clock says 4:12: kitchen, phone, and the clock at home in Part 4.', 'Inside a copy the light is amber and the sun never moves.', 'Copies of people do not eat and do not blink.', 'The poster is real and it is right. In here it is always the day before he disappeared.', 'The hoodie is on the poster in Part 1, in a box in Part 2, and on him in Parts 3 and 4.', 'All moms have the same voice.', 'The last picture and the last line of Part 4 repeat the end of Part 1.', 'One loud scare in each part: the smile, the neck, the ceiling, the clock.')
LOOK = ('Amber and brown everywhere. It should feel cosy for one second and then too warm.', 'The street with the posters is the only cold, blue place. That is what makes it feel safe.', 'The kitchen window at home still glows amber in Part 4. Nobody mentions it.')
SPOT = ('Roblox Suspense Story Narrator', 'Reddit Story, Steady &amp; Serious')
