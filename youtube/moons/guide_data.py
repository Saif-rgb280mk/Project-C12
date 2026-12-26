"""Two Moons guide: what each shot shows, who is in it, how the camera moves, how it is cut in.  Times come from the edit itself."""
NAME = 'Two Moons'; PRE = 'moons'
WHO = {'n': 'Narrator (the boy)', 'd': 'Dad', 's': 'Little sister', 'c': 'Emergency alert'}
FX = (('beep', 'phone alert'), ('thud', 'a street losing power'), ('tap', 'small click'), ('breath', 'slow breath'), ('crack', 'deep creak from above'), ('riser', 'rising swell'))
AMB = 'night wind, distant hum'
STYLE = 'Vertical 9:16, 24 fps, stylized 3D block-character animation with cinematic horror lighting, cold blue night fog, soft moonlight, dim warm windows, light film grain, no text, no logos, no captions.'
WHOIS = {'h': 'The boy: about ten, square block head, messy brown hair, red sweater, dark blue jeans. His eyes never blink.', 's': 'His little sister: smaller, brown hair in a top bun, yellow sweater, purple trousers.', 'd': 'Dad: tall, brown hair, thick brown moustache, bright blue shirt, brown trousers.', 'D': 'Dad after he was taken: brown hair, thick brown moustache, bright blue shirt, and glowing moon-white eyes that never blink.', 'c': 'Neighbours: block characters in plain coloured sweaters.', 'C': 'Taken neighbours: block characters in plain coloured sweaters with glowing moon-white eyes, faces calm.', 't': 'The creature: a tower of smooth black shadow higher than the houses, round head with two small horn-like ridges, and two full moons for eyes with small black pupils.', 'g': 'They wear black glasses with a pale moon painted on each lens.'}
SHOTS = {
0: ('', 'An empty street at night. Two full moons hang side by side over the houses.', 'Low, slow push down the road, 27 mm', 'Cold open, no fade'),
2: ('t', 'The two moons close and open together. Now they have pupils, and there is a head around them.', 'Long lens on the sky, 60 mm, almost still', 'Hard cut on "blinked"'),
1: ('c', 'The whole street stands outside with phones up, filming the two moons.', 'Behind the crowd, slow push between shoulders', 'Hard cut'),
9: ('hdc', 'From above: everyone looking up. Two tiny moons shine in every pair of eyes, the boy\'s too. That is the clue.', 'High, looking down the street, slow drift', 'Hard cut'),
3: ('c', 'A phone lights up red: WARNING. DO NOT LET IT SEE YOUR EYES.', 'Close on the phone, slow push', 'Cut on the alert sound'),
50: ('', 'The same warning, flashing, filling the frame.', 'Tight, tiny handheld shake', 'Cut in on the machine voice'),
4: ('hdc', 'The crowd drops its eyes to the ground, one after another.', 'Eye level, slow push', 'Hard cut'),
51: ('dc', 'Every head is down except Dad\'s. He is smiling up, two moons in his eyes.', 'Low, slow push up to his face', 'Hard cut'),
5: ('dtc', 'A long black arm comes down out of the clouds and lifts Dad off the road, gently.', 'Wide from the ground, tilting up with him', 'Hard cut, music thins out'),
6: ('hD', 'A bright morning kitchen. Dad stands at the stove with his back to us. Pancakes on the table.', 'Over the boy\'s shoulder, 25 mm, slow push', 'Hard cut from black sky to daylight'),
7: ('D', 'Dad starts to turn around. His eyes are two small moons.', 'Slow push as he turns', 'Hard cut to silence'),
8: ('D', 'Dad right against the lens, moon eyes wide, far too many teeth.', 'Fast lunge that settles', 'The one loud scare'),
10: ('Dt', 'Dad outside at night, smiling at us with moon eyes. The creature stands far behind him.', 'Slow push past eye level, 32 mm', 'Cold open'),
41: ('hD', 'Dinner. Dad tilts his head over a plate of pancakes and stares across the table.', 'Slow push along the table', 'Hard cut'),
11: ('hDt', 'Dad in the road smiling up at the creature. The boy watches from behind.', 'Behind the boy, slow drift', 'Hard cut'),
12: ('DC', 'A whole street of taken people stands around Dad, all looking up.', 'Low side view, sliding across', 'Hard cut'),
13: ('DCt', 'They all turn to face us at once. Behind them the creature looks too.', 'Straight on, snap push on the turn', 'The one loud scare'),
14: ('hs', 'The boy and his sister, frozen. She whispers without looking at him.', 'Two shot, very slow push', 'Hard cut to quiet'),
15: ('h', 'The boy puts on black glasses.', 'Close, slow push to the lenses', 'Hard cut, small click'),
16: ('hC', 'He walks straight through the crowd. Nobody turns.', 'Runs backward in front of him at walking pace', 'Hard cut'),
17: ('hDC', 'He passes Dad. Dad\'s smile drops.', 'Side by side, stops when the smile stops', 'Hard cut'),
18: ('Dt', 'Dad bends down to the lens and holds out his hand. The creature is behind his head.', 'Low, looking up, first person', 'Hard cut, then cut to black'),
20: ('hsg', 'The two children in glasses with moons painted on them.', 'Eye level, slow push', 'Cold open'),
21: ('hsgC', 'They walk hand near hand between the taken neighbours.', 'Low, in front of them at walking pace', 'Hard cut'),
22: ('hsgD', 'Dad leans in and looks from one to the other. Nothing happens.', 'Tight, almost still', 'Hard cut'),
52: ('hsgDC', 'The children stand in a row of faces that never blink. They look the same as the rest.', 'Slow slide along the faces', 'Hard cut'),
25: ('hsg', 'The two of them realise it. A searching light slides over their faces.', 'Close two shot, slow push', 'Hard cut'),
23: ('hsgCt', 'The creature bends down over the street.', 'Wide from the ground, tilting up', 'Hard cut, deep creak'),
24: ('hsgt', 'It lowers its head close and goes from one face to the next.', 'Behind the children, still', 'Hard cut'),
26: ('t', 'The two moons shut.', 'Straight into the eyes, 54 mm', 'Hard cut'),
27: ('DC', 'All the taken people shut their eyes at the same time.', 'Straight on, very slow push', 'Match cut on the blink'),
40: ('hsg', 'The painted moons run down his sister\'s cheeks. The boy turns to look.', 'Slow push into her glasses', 'Hard cut to silence'),
29: ('t', 'One huge moon eye rushes the lens and its pupil shrinks to a dot.', 'Fast lunge that settles', 'The one loud scare'),
53: ('st', 'The arm pulls his sister up into the clouds.', 'From the ground, tilting up after her', 'Hard cut'),
54: ('hgt', 'The black arm comes down right beside the boy and passes him.', 'Eye level, slow push to his face', 'Hard cut, then cut to black'),
30: ('st', 'The creature holds his sister up against one glowing eye.', 'Slow push, 40 mm', 'Cold open'),
31: ('t', 'Inside the moon: rows of small warm windows. It is their own town, reflected.', 'Close on the eye, creeping in', 'Hard cut'),
33: ('t', 'The street lamps and windows go dark one block after another.', 'Down the street, slow push', 'Cut on the first power cut'),
34: ('t', 'The two moons fade out like lamps.', 'Long lens on the head, still', 'Hard cut'),
35: ('st', 'The hand sets his sister down. The creature turns away.', 'Wide from the ground, tilting up', 'Hard cut'),
36: ('hd', 'Dad opens his eyes. They are brown again. He blinks and smiles.', 'Medium close, slow push', 'Hard cut, warm light'),
38: ('', 'A calendar on a phone: TONIGHT, NEW MOON, no moon in the sky.', 'Close, slow push', 'Hard cut'),
55: ('h', 'A dark bedroom. Two round lights shine on the wall. They move when he moves.', 'Behind him, slow push', 'Hard cut to near silence'),
56: ('h', 'He walks up to the mirror with his back to us.', 'Follows close behind, eyes hidden', 'Hard cut'),
57: ('h', 'His own face. His eyes are two moons.', 'Fast push to the face, then still', 'The one loud scare'),
58: ('h', 'He lifts a hand to the glass. The boy in the mirror does the same.', 'Over his shoulder, very slow push', 'Sound drops out'),
59: ('hd', 'Dad stands in the lit doorway behind him. The two moons in the mirror blink.', 'Still, looking into the mirror', 'Hard cut, then cut to black')}
VOICE = {1: 'Start plain, like it already happened and nobody believes you. "And then they blinked" is flat, no drama. Say "we all looked down" a little too fast, because it is a lie. Stop before "Except my dad". Gentle and slow for the arm. "He wouldn\'t turn around" is almost a whisper.',
2: 'Tired and careful, someone living with it. "He just watches me not eat mine" is dry, nearly a joke. Slow down for "at the same time". Keep the glasses plan hopeful and quick, then drop everything on "Then my dad stopped smiling". Dad himself is warm and kind. That is what makes it wrong.',
3: 'Proud at first, a clever plan. "Nothing" is held breath. Turn cold on "Eyes that never blink belong to it". Leave a real gap after "One by one". "Paint can\'t blink" is very quiet. The last line is puzzled, not scared: he does not understand it yet.',
4: 'Urgent but controlled at the start, then wonder on "every lamp in our town, shining back". Relief for Dad\'s blink. From "Except" on, slower with every line. "I haven\'t blinked since that first night" is a confession. Dad\'s last line is soft and sad.'}
MUSIC = {1: 'One low held note with a slow pulse, wind above it. A swell before the blink. Music thins to almost nothing for the arm, a small warm tone for the kitchen, then silence until he turns.',
2: 'A music-box feeling that never resolves, low strings under it. Silence before they turn. After the scare only breath and wind, then a soft pulse for the walk.',
3: 'A light ticking pulse while the plan works. It stops dead when the creature leans down. Deep creaks from above. Total silence under "Paint can\'t blink".',
4: 'The biggest strings of the series on the lights of the town, cut one layer at a time as the power goes. Calm warm chord for Dad. A bare room and one low note for the mirror.'}
CLIFF = {1: ('"Did you look up?"', 'Dad asks it like he already knows. The honest answer is in the shot at five seconds.'), 2: ('"It can\'t see."', 'Is Dad warning him, or asking for it?'), 3: ('"It reached right past me to do it."', 'He had real eyes behind that paint. Why did it not want him?'), 4: ('"So you did look up."', 'The boy lied in Part 1. It has been looking through him the whole time, and that is how it always found them.')}
T_ = '\n\n#horrorstory #scarystories #shorts'
TITLES = {1: 'two moons came out last night and then they BLINKED', 2: 'my dad has not blinked in two days but he did make pancakes', 3: 'we painted eyes on our glasses and it kind of worked (it did not)', 4: 'there is no moon tonight. so what is on my WALL'}
DESC = {1: 'the whole street went out to film it like it was fireworks. do not be like our street.\n\npart 1 of 4. watch everybody\'s eyes. everybody\'s.'+T_, 2: 'he just stands outside smiling at the sky. he is having the time of his life.\n\npart 2 of 4. if your dad asks you to take the glasses off, the answer is no'+T_, 3: 'arts and crafts saved our lives for about eleven seconds.\n\npart 3 of 4. paint can\'t blink. we really did not think that one through'+T_, 4: 'good news, everything is normal again. bad news, i own a mirror.\n\npart 4 of 4. go back to part 1. when we all look down, everybody is scared. look who is smiling'+T_}
PIN = {1: 'be honest, you would have looked up too. subscribe, dad comes home in part 2 and he is NOT okay', 2: 'your dad says take the glasses off. are you doing it? subscribe, part 3 is our very bad art project', 3: 'why did it go past HIM?? tell me your theory before part 4. subscribe so you see if you were right', 4: 'the very first thing he told us was that the moons BLINKED. so how did he see that?? subscribe, the next one starts counting'}
THUMB = {1: ('The creature\'s head over the bare trees, two moon eyes wide open.', 'THEY BLINKED', 22.6), 2: ('Dad smiling with moon eyes, the creature behind him.', 'DAD?', 101.0), 3: ('The creature leaning down over the two children.', 'DON\'T BLINK', 241.0), 4: ('The boy in his dark bedroom, two round lights on the wall in front of him.', 'NO MOON TONIGHT', 551.0)}
THUMB_Y = {1: 1560, 2: 1500, 3: 260, 4: 300}
