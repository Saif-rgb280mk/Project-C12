"""HE CHECKS THE LOCKS, one story in four parts.  Shots live in world.py.
Truth: something under the field calls the street in its sleep at one.  Everybody gets up with closed eyes and digs.  The night man locks every house from outside and fills in what they manage to dig.
At the bottom lies a door.  On its other side something checks every night that ITS door is locked too.  It is afraid of us.
Rules: 1 the streetlight buzzes at one.  2 the same steel bolt on the outside of all nine doors.  3 Mark's trouser hems are muddy from Part 1 on, never mentioned.  4 the breath in Part 1 and in Part 4 is the same sound.  5 sleepers never make a sound."""
CAST = {'n': 'Mark', 'h': 'The night man'}
PARTS = {
1: dict(title='A Man Checks Our Front Door Every Night', out='HeChecksTheLocks_Part1.mp4', hush=.9, tail=1.35, punch=1, bpm=80, scream=0, hit=.7, key='one nine second waited handle breathe relieved lock outside', low=['one', 'nine', 'locks', 'out'], high=['wait', 'turn', 'held', 'relief', 'found'], lines=[
 ('one', 'n', 'Every night at one, a man tries our front door.', .20, [(0, 0)], {'buzz': [0], 'handle': [.15], 'say': 1.0}),
 ('nine', 'n', 'Then he does the next house. All nine.', .20, [(1, 0)], {'keys': [.1, 1.3], 'say': 1.0}),
 ('locks', 'n', 'So I put in a second lock. A chain. A bolt.', .20, [(2, 0), (3, 1.30), (4, 1.95)], {'lock': [.75, 2.3], 'keys': [1.4], 'say': .98}),
 ('wait', 'n', 'And I sat down in the hall, and I waited.', .25, [(5, 0)], {'say': .98}),
 ('turn', 'n', "One o'clock. The handle turned.", .55, [(6, 0)], {'buzz': [0], 'scare': [1.75], 'handle': [1.72], 'say': .92}),
 ('held', 'n', 'It held. And I heard him breathe out.', 1.35, [(7, 0)], {'sigh': [2.05], 'say': .92}),
 ('relief', 'n', 'Like he was relieved.', .45, [(8, 0)], {'keys': [.6], 'say': .86}),
 ('found', 'n', 'In the morning I found the lock he put in.', .30, [(9, 0)], {'handle': [.0], 'say': .96}),
 ('out', 'n', "It's on the outside.", .5, [(19, 0)], {'lock': [.95, 1.14, 1.33, 1.52, 1.71, 1.90, 2.09, 2.28], 'say': .84})]),
2: dict(title='So I Cut the Lock Off', out='HeChecksTheLocks_Part2.mp4', hush=1.0, tail=.9, punch=1, bpm=84, scream=0, hit=.34, tag={'which': 'THE NIGHT MAN'}, key='locked cut fourth midnight blinked morning mud daughter sitting which', low=['cut', 'fourth', 'sat', 'morn', 'feet', 'girl', 'step'], high=['which'], lines=[
 ('cut', 'n', 'A stranger locked my family in. So I cut it off.', .20, [(10, 0)], {'fall': [2.25], 'lock': [1.95], 'say': 1.02}),
 ('fourth', 'n', "Mine wasn't even new. It was the fourth one.", .20, [(11, 0)], {'say': .98}),
 ('sat', 'n', 'At midnight I sat down to catch him.', .20, [(12, 0)], {'say': 1.0}),
 ('blink', 'n', 'I blinked.', .75, [(13, 0)], {'say': .86}),
 ('morn', 'n', 'It was morning. I was in bed.', .35, [(14, 0)], {'scare': [.0], 'say': .96}),
 ('feet', 'n', 'And my feet were covered in mud.', .35, [(15, 0)], {'say': .92}),
 ('girl', 'n', "So were my daughter's.", .45, [(16, 0)], {'say': .86}),
 ('step', 'n', 'And he was sitting on our step.', .35, [(17, 0)], {'keys': [.4], 'say': .92}),
 ('which', 'h', 'Please. Which of you cut the lock?', .5, [(18, 0)], {'say': .94})]),
3: dict(title='My Whole Street Gets Up at One', out='HeChecksTheLocks_Part3.mp4', hush=.55, tail=1.0, punch=1, bpm=96, scream=0, hit=.7, tag={'fill': 'THE NIGHT MAN', 'tell': 'THE NIGHT MAN'}, key="shake awake held broken dig eleven there before something wood", low=['shake', 'van', 'dig', 'asked', 'hit'], high=['eight', 'fill', 'tell', 'wood'], lines=[
 ('shake', 'n', "One o'clock. Every door on my street starts to shake.", .20, [(20, 0)], {'buzz': [0], 'rattle': [.1, 1.5], 'say': 1.02}),
 ('van', 'n', 'He kept me awake in his van so I could watch.', .20, [(21, 0)], {'rattle': [.2], 'say': 1.02}),
 ('eight', 'n', 'Eight doors held. Mrs. Finch had a broken lock.', .75, [(29, 0), (22, 3.0)], {'rattle': [0], 'scare': [3.02], 'say': 1.0}),
 ('dig', 'n', 'She went into the field. And she started to dig.', .25, [(22, 0, .80), (23, 1.45)], {'dig': [1.5, 2.0, 2.5], 'say': .96}),
 ('fill', 'h', 'They dig it. I fill it in. Eleven years.', .30, [(24, 0)], {'dig': [2.9], 'say': 1.0}),
 ('asked', 'n', "I asked him what's down there.", .25, [(25, 0)], {'say': .96}),
 ('tell', 'h', 'I always filled it before they could tell me.', .35, [(26, 0)], {'say': 1.0}),
 ('hit', 'n', 'Then her hands hit something.', .55, [(27, 0)], {'dig': [.0, .5, 1.0], 'knock': [1.75], 'say': .94}),
 ('wood', 'n', 'It was wood.', .6, [(28, 0)], {'knock': [1.5], 'say': .84})]),
4: dict(title='Tonight Nobody Checked the Doors', at={'done': 1000}, out='HeChecksTheLocks_Part4.mp4', hush=.8, tail=1.7, punch=1, bpm=70, scream=0, hit=.6, key="nobody closed sound door back turned breathed relieved locks both", low=['open', 'street', 'done', 'down', 'both'], high=['old', 'bottom', 'held', 'same'], lines=[
 ('open', 'n', "One o'clock. And nobody checked the doors.", .25, [(30, 0)], {'buzz': [0], 'say': .98}),
 ('old', 'n', 'The old man was already in the field. His eyes were closed.', .25, [(31, 0)], {'dig': [.1, .7, 1.4, 2.1], 'say': .98}),
 ('street', 'n', 'The whole street. And nobody made a sound.', .30, [(32, 0)], {'dig': [0, .3, .8, 1.2, 1.6], 'say': .94}),
 ('bottom', 'n', 'At the bottom there was a door.', .35, [(33, 0)], {'say': .92}),
 ('done', 'n', 'They all stepped back. Like they were done.', .35, [(34, 0)], {'thud': [.45], 'say': .92}),
 ('down', 'n', 'I climbed down. And the handle turned.', .65, [(39, 0), (35, 1.0)], {'scare': [1.95], 'handle': [1.92], 'say': .90}),
 ('held', 'n', 'It held. And something breathed out.', 1.45, [(36, 0)], {'sigh': [2.0], 'say': .88}),
 ('same', 'n', 'Like it was relieved.', .75, [(37, 0)], {'say': .82}),
 ('both', 'n', 'So now I do the locks. For both of us.', 1.0, [(38, 0)], {'keys': [.1, 1.2], 'handle': [2.6], 'buzz': [0], 'say': .90})]),
}
