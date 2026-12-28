"""It Counts Us guide: who is in each shot, what it shows, how the camera moves, how it is cut in.  Times come from the edit itself."""
NAME = 'It Counts Us'; PRE = 'counts'
WHO = {'n': 'Narrator (the boy)', 't': 'Teacher', 'g': 'Maya', 'm': 'The Counter'}
FX = (('tap', 'finger taps'), ('door', 'roof sliding'), ('breath', 'slow breath'), ('crack', 'roof cracking'), ('riser', 'rising swell')); AMB = 'classroom hum, wind above'
STYLE = 'Vertical 9:16, 24 fps, stylized 3D block-character animation with cinematic horror lighting, pale grey-green classroom, overcast sky, thin fog, light film grain, no text, no logos, no captions.'
WHOIS = {'h': 'The boy: about ten, square block head, messy black hair, teal sweater, dark trousers.', 'g': 'Maya: about ten, orange hair in a top bun, yellow sweater.', 't': 'The teacher: older woman, grey hair in a bun, brown cardigan.', 'k': 'Seven other block-style kids in plain coloured sweaters at wooden desks.', 'c': 'The Counter: a giant pale egg-shaped head as big as a car, small black eyes with a white point, a wide closed-teeth smile, and one very long bony arm.', 'r': 'The other boy: exactly the same face, black hair and teal sweater as the boy, standing outside the window and smiling.', 'm': 'A mother in a dark red dress whose face is completely blank.'}
SHOTS = {
0: ('chgk', 'The roof of the classroom is gone. A giant pale face looks in from the sky.', 'Low, slow push down the desks, 23 mm', 'Cold open'),
1: ('kgc', 'A long bony finger taps one head after another. Each kid sinks a little.', 'Side track along the desks', 'Hard cut on the first tap'),
2: ('t', 'The teacher stands still against the board and warns the class without moving her head.', 'Close, slow push', 'Hard cut'),
3: ('kc', 'The finger moves along the back row.', 'Side track, behind the front desks', 'Hard cut'),
4: ('hc', 'The boy at his desk. The finger comes over his head and stays there.', 'Close, slow push', 'Hard cut'),
5: ('ck', 'The finger points straight at us with the giant smile behind it.', 'Low, still', 'Hard cut, roof crack'),
6: ('hr', 'The boy turns to the window behind him. Somebody stands outside.', 'Over his shoulder, slow push to the glass', 'Hard cut to silence'),
7: ('r', 'His own face at the glass, eyes huge, too many teeth.', 'Fast lunge that settles', 'The one loud scare'),
10: ('ghk', 'The whole class looks at each other. Nobody blinks first.', 'High from the board, slow push', 'Cold open'),
11: ('t', 'The teacher tells them what happens tomorrow.', 'Close, slow push', 'Hard cut'),
12: ('gh', 'Maya leans to the boy and whispers.', 'Two shot, slow push', 'Hard cut'),
13: ('gk', 'Three kids breathe on the cold window, one after another. A cloud for each, on the count.', 'From outside the glass, sliding along', 'Hard cut'),
14: ('hg', 'The boy steps up to the glass. Both neighbours watch him.', 'From outside, slow push', 'Hard cut'),
15: ('hg', 'He breathes with his whole chest. The glass stays clear.', 'Close from outside, very slow push', 'Hard cut, no music'),
16: ('hr', 'He looks at his reflection. It is smiling. He is not.', 'Over his shoulder', 'Hard cut to silence'),
17: ('rc', 'The smile opens. Behind it, outside, the giant face rises.', 'Fast lunge that settles', 'The one loud scare'),
18: ('gk', 'The class at their desks, all of them watching him.', 'Slow slide along the faces', 'Hard cut'),
20: ('hk', 'The boy alone in the middle of the class while the others look away.', 'Push over an empty chair to his face', 'Cold open'),
21: ('gkt', 'The class photo, CLASS 4B. In the middle stands an empty chair.', 'Slow push into the frame', 'Hard cut'),
22: ('m', 'A dark hall. His mother stands with her back to us, then turns round. She has no face.', 'Slow push down the hall', 'Hard cut into warm light'),
23: ('cgk', 'The roof slides off and the giant head comes down much too early.', 'Low, tilting up, shaking a little', 'Cut on the crack'),
24: ('kc', 'The finger counts along the back row.', 'Side track', 'Hard cut'),
25: ('hc', 'The finger stops right over his head.', 'Close, tilting down to his face', 'Hard cut'),
26: ('hc', 'The huge hand pats his head, gently.', 'Low, slow push', 'Hard cut, music thins out'),
27: ('c', 'The giant face drops into the room and smiles.', 'Fast push up', 'The one loud scare'),
28: ('c', 'The Counter slides past the window outside, looking in.', 'From inside, almost still', 'Hard cut, music thins out'),
30: ('hck', 'The hand lifts him off the floor through the open roof.', 'Low, tilting up', 'Cold open'),
31: ('hgk', 'Every kid in the class hangs on to his legs.', 'Side, sliding around the pile', 'Hard cut'),
32: ('g', 'Maya shouts up at the sky.', 'Close, slightly shaking', 'Hard cut on her voice'),
33: ('hgkc', 'All ten in a row, holding still. The finger counts every one.', 'Side track with the finger', 'Hard cut'),
34: ('hc', 'It looks at him, tilts its head, waves, and closes the roof.', 'Low, almost still', 'Hard cut'),
35: ('h', 'He breathes on the window. A cloud appears, and he smiles for the first time.', 'From outside, slow push', 'Hard cut to soft light'),
36: ('gh', 'Ten clouds on the glass in two neat rows.', 'Between the two of them, slow push', 'Hard cut'),
37: ('', 'One more cloud grows above the ten.', 'Push to the glass', 'Hard cut'),
39: ('r', 'The other boy behind his own cloud, face against the glass.', 'Fast lunge that settles', 'The one loud scare'),
41: ('hgc', 'Maya reaches up and grabs his leg while the giant hand holds his chest.', 'Close, low, slow push', 'Hard cut'),
40: ('hr', 'Both of them, one on each side of the window. The one outside lifts his hand.', 'Slow push past the boy', 'Hard cut, then cut to black')}
VOICE = {1: 'Calm, like describing a normal school rule. "One. Two. Three." has a real beat between numbers. Slow on "kept moving". "But I\'ve been in this class all year" is confused, not scared. The last line is almost no voice at all.',
2: 'Suspicious and quick at the start. Count the clouds like a game. Drop the energy on "Then it was my turn". "Nothing" is flat. The last two words are quiet and very fast, like he does not want to hear them.',
3: 'A secret, close to the microphone. Sad on the empty chair, slower on "She doesn\'t have a face". Tense and short once the roof opens. "It patted my head" is pure confusion. The Counter\'s last words are low, warm and slow.',
4: 'Breathless at first. Real relief when the roof closes. Soft and happy on the cloud, so the turn hurts. "Eleven" is Maya, small and puzzled. The last line is slow and certain.'}
MUSIC = {1: 'A plucked, childlike pattern over low strings. It loses a note every time the finger moves on. Silence before he turns.', 2: 'Cold held strings and breath. The pattern from Part 1 comes back slower. Everything stops at the window.', 3: 'The saddest music of the series, then a heavy pulse when the roof opens. One soft chord for the pat.', 4: 'Big strings for the rescue, warm and calm after the roof closes. The Part 1 pattern returns on the clouds, one note too many.'}
CLIFF = {1: ('"He had my face."', 'Who is standing outside the window?'), 2: ('"I wasn\'t."', 'Then whose smile was that?'), 3: ('"Found you."', 'It wants to take its child home.'), 4: ('"That was never my reflection."', 'The Counter had two children. It left without the one who wanted to be found.')}
T_ = '\n\n#horrorstory #scarystories #shorts'
DESC = {1: 'Other schools have fire drills. We have this.\n\nIT COUNTS US, Part 1 of 4. Count the kids yourself.\n\n#horrorstory #scarystories #shorts', 2: "Maya had one idea to find out who isn't real. It worked a little too well.\n\nIT COUNTS US, Part 2 of 4. Watch the glass, not the kids.\n\n#horrorstory #scarystories #shorts", 3: 'Nobody tells you what to do when the weird kid turns out to be you.\n\nIT COUNTS US, Part 3 of 4. Start with Part 1.\n\n#horrorstory #scarystories #shorts', 4: 'My whole class versus the thing on the roof.\n\nIT COUNTS US, the final part. When it ends, look at the window in Part 1 again.\n\n#horrorstory #scarystories #shorts'}
PIN = {1: "Did you count nine or ten?\n\nSubscribe so you don't miss Part 2.", 2: "Be honest: if your breath left nothing on the glass, would you tell your friends or lie?\n\nSubscribe so you don't miss Part 3.", 3: "It found him and it patted his head. Is that scarier than if it just grabbed him?\n\nSubscribe so you don't miss the ending.", 4: 'So who was standing outside the whole time? Tell me your theory.'}
THUMB = {1: ('The giant face looking into the classroom through the open roof.', 'IT GOT TEN', 51.0), 2: ('The boy at the glass, breathing, and nothing there.', 'NO BREATH', 151.0), 3: ('The finger right over the boy\'s head.', 'FOUND YOU', 251.6), 4: ('The hand lifting him while the class hangs on.', 'HE\'S OURS', 312.0)}
THUMB_Y = {1: 1640, 2: 1640, 3: 1640, 4: 250}
LINE = 'Something opens the roof every morning and counts nine children. It is a parent, and it lost two of its own in this school. One sits in class and thinks he is a boy. The other stands outside the window, smiling, and everybody takes him for a reflection.'
PALETTE = '--bg:#141a18;--two:#1c2522;--ink:#eef0e8;--dim:#a9b5ab;--sign:#9fe0d2;--key:#ffd640;--red:#9fe0d2;--line:#34423c'
PEOPLE = (('The boy', 'About ten, messy black hair, teal sweater, dark trousers. He tells the story. He never leaves a cloud on glass until Part 4.'), ('Maya', 'Orange hair in a bun, yellow sweater. Smart, bossy, first to help.'), ('The other boy', 'The same face, hair and clothes, always outside the glass, always smiling. He is on screen in Parts 1, 2 and 4.'), ('The Counter', 'A pale head as big as a car, tiny bright eyes, a patient smile, one very long arm. Careful with children. It says six words in the whole series.'))
RULES = ('It comes at eight in the morning, opens the roof and touches every head once.', 'There are nine real kids. With the boy there are ten. The tenth desk is his.', 'It hates being wrong, so it counts again when somebody says it is wrong.', 'Its own children have no breath until somebody wants them.', 'The class photo in Part 3 shows nine kids and one empty chair.', 'The boy at the window stands outside in every shot. His feet are never on the classroom floor.', 'The two boys never move at the same moment. A reflection would.', 'One loud scare in each part: a face at the glass, a smile that opens, the giant in the room, the cloud.')
LOOK = ('Grey-green walls, white tube light, overcast sky. The teal of the sweater is the only strong cool colour, so two of them stand out.', 'When the roof is open the light comes from above and gets colder.', 'The Counter is always seen from low down, never whole.')
SPOT = ('Roblox Suspense Story Narrator', 'Reddit Story, Steady &amp; Serious')
