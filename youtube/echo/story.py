"""OUR ECHO COMES FIRST, one story in four parts.  Shots live in world.py.
Truth: in this valley sound runs backwards, the echo arrives before the shout.  Hear yourself and refuse to say it, and the echo has no source and has to find a mouth.  It is not a curse, it is the only warning the valley has.  Grandma's scream, heard thirty years ago, is the scream that saves the boy.
Rules: 1 the warning is always word for word.  2 no bells on the goats.  3 the echo never has a face, only a mouth.  4 Nico wears the blue hat until he loses it in Part 3."""
CAST = {'n': 'Tavi', 'e': 'The echo', 's': 'Nico', 'a': 'Grandma Sol'}
FL = [(0, 57, 3), (3, 60, 1), (4, 64, 4), (9, 62, 1), (10, 60, 2), (12, 59, 4), (18, 57, 2), (20, 56, 2), (22, 57, 5)]
BX = lambda step=.36, v=62, **k: dict(mel=FL, step=step, v=v, slow=.10, len=30, prog=73, **k)
PARTS = {
1: dict(title='In My Valley the Echo Comes First', out='OurEcho_Part1.mp4', hush=.55, tail=1.5, punch=1, bpm=80, scream=0, hit=.28, wind=.9, box=BX(), tag={'hi1': 'THE ECHO', 'hi2': 'TAVI', 'warn': 'THE ECHO'}, key="hello echo first rule scream thirty waiting own nico bells brother", low=['hi1', 'hi2', 'rule', 'wait', 'bells'], high=['warn'], at={'again': 1430}, lines=[
 ('hi1', 'e', 'Hello!', -.35, [(0, 0)], {'say': .95}),
 ('hi2', 'n', 'Hello!', .30, [], {'say': 1.0}),
 ('first', 'n', 'In my valley, the echo comes first.', .15, [(1, 0)], {'say': .96}),
 ('rule', 'n', "You hear it. Then you have to say it. That's the rule.", .20, [(2, 0)], {'say': .98}),
 ('gran', 'n', 'Once, my grandma heard herself scream.', .20, [(3, 0)], {'fire': [0], 'say': .94}),
 ('wait', 'n', "That was thirty years ago. She's still waiting.", .20, [(4, 0)], {'fire': [0], 'say': .94}),
 ('again', 'n', 'And this morning, I heard my own voice again.', .55, [(5, 0)], {'say': .96}),
 ('warn', 'e', "Nico! Don't follow the bells!", .10, [(6, 0)], {'scare': [.0], 'say': .96}),
 ('nico', 'n', 'Nico is my little brother.', .20, [(7, 0)], {'say': .96}),
 ('bells', 'n', "And we don't have any bells.", .5, [(8, 0)], {'belfry': [(2.35, .5, 1.6, .30, .8)], 'say': .90})]),
2: dict(title='He Came Home With a Bell', out='OurEcho_Part2.mp4', hush=.75, tail=2.0, punch=1, bpm=80, scream=0, hit=.10, wind=.8, box=BX(v=58), tag={'look': 'NICO'}, key="found well inside ring empty mountain shout only closed", low=['look', 'well', 'ring', 'bed', 'hat', 'told'], high=['shut'], at={'think': 1500, 'knew': 1500}, lines=[
 ('look', 's', 'Look what I found!', .25, [(9, 0)], {'belfry': [(.9, .9, 2.4, .5, .1)], 'say': 1.0}),
 ('well', 'n', 'I threw it down the well.', .25, [(10, 0)], {'splash': [1.75], 'say': .96}),
 ('told', 'n', 'I told him what I heard. He promised to stay inside.', .20, [(11, 0)], {'fire': [0], 'say': .98}),
 ('ring', 'n', 'That night, the whole valley started to ring.', .20, [(12, 0)], {'belfry': [(.8, None, 11, .20, 1.0)], 'say': .94}),
 ('bed', 'n', 'And his bed was empty.', .20, [(13, 0)], {'belfry': [(0, None, 11, .24, .9)], 'say': .92}),
 ('hat', 'n', 'I saw his blue hat going up the mountain.', .20, [(14, 0)], {'belfry': [(0, None, 12, .26, .8)], 'say': .96}),
 ('knew', 'n', 'I knew exactly what to shout.', .70, [(15, 0)], {'belfry': [(0, 1.7, 12, .28, .8)], 'say': .96}),
 ('think', 'n', 'But what if he only goes, because I shout?', .75, [(16, 0)], {'scare': [-.02], 'say': .90}),
 ('shut', 'n', 'So I closed my mouth.', .5, [(17, 0)], {'say': .84})]),
3: dict(title="I Didn't Say It. So It Came Looking", out='OurEcho_Part3.mp4', hush=.8, tail=1.5, punch=1, bpm=80, scream=0, hit=.42, wind=1.0, box=BX(v=60), tag={'up': 'THE ECHO', 'sol': 'GRANDMA SOL'}, key="nico talking say mouth me hat smiling behind eyes face", low=['mine', 'sol', 'ran', 'hat', 'mouth'], high=['up', 'behind'], lines=[
 ('up', 'e', 'Nico! Up here!', .10, [(18, 0)], {'say': .96}),
 ('mine', 'n', "That's my voice. I'm not talking.", .20, [(19, 0)], {'say': .94}),
 ('sol', 'a', "You didn't say it. So now, it's looking for a mouth.", .20, [(20, 0)], {'say': 1.0}),
 ('ran', 'n', 'And Nico ran to it. Of course he did. It was me.', .20, [(21, 0)], {'say': .98}),
 ('hat', 'n', 'I climbed after him. I found his hat.', .20, [(22, 0)], {'stones': [1.2], 'say': .96}),
 ('gap', 'n', 'He was standing across the gap. Smiling.', .25, [(23, 0)], {'say': .92}),
 ('behind', 'n', 'And there was something behind him.', .85, [(24, 0)], {'breath': [1.4], 'say': .88}),
 ('mouth', 'n', 'It had no eyes. No face. Just my mouth.', .5, [(25, 0)], {'scare': [.0], 'say': .86})]),
4: dict(title='The Scream My Grandma Waited 30 Years For', out='OurEcho_Part4.mp4', hush=.6, tail=1.9, punch=1, bpm=80, scream=0, hit=.32, wind=.8, box=BX(.33, 70, after=1), tag={'warn': 'TAVI'}, key="mouth mine nico bells backwards mornings back screamed edge ready nothing tonight leave", low=['mouth', 'voice', 'step', 'ready', 'quiet', 'leave', 'edge'], high=['warn', 'gran'], lines=[
 ('mouth', 'n', 'An echo needs a mouth. So I gave it mine.', .50, [(26, 0)], {'say': .94}),
 ('warn', 'n', "Nico! Don't follow the bells!", .30, [(27, 0), (28, .90)], {'scare': [.0], 'say': 1.02}),
 ('voice', 'n', 'I heard my voice leave. Backwards. To this morning.', .15, [(29, 0)], {'say': .96}),
 ('step', 'n', 'But Nico stepped back.', .25, [(30, 0)], {'stones': [.9], 'say': .92}),
 ('gran', 'n', 'And down in the valley, my grandma screamed.', 1.05, [(31, 0)], {'shriek': [2.35], 'say': .98}),
 ('edge', 'n', 'He looked down. He saw the edge. He froze.', .15, [(32, 0)], {'say': .98}),
 ('ready', 'n', 'Thirty years. She was never afraid of it. She was ready.', .30, [(33, 0)], {'fire': [0], 'say': .94}),
 ('quiet', 'n', 'This morning, I listened for tomorrow. Nothing.', .55, [(34, 0)], {'say': .92}),
 ('leave', 'n', 'Not one voice in the whole valley. So tonight, we leave.', .5, [(35, 0)], {'say': .92})]),
}
