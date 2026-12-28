"""NEVER STOP CLAPPING, one story in four parts.  Shots live in world.py.
Truth: the town has always been a show for something enormous behind the hill.  Whoever breaks the minute of clapping does something new, and is taken up into the seats to watch.  A show without an ending can never stop; the way out is a bow.
Rules: 1 every front door faces the hill in every shot.  2 six o'clock is always sunset, the light from the left like a spotlight.  3 the seats on the hill are never empty if you look closely.  4 one gap in the rows for each missing person.  5 the audience is never seen whole."""
CAST = {'n': 'Juno', 's': 'Pip', 'u': 'The audience'}
Q = dict(mel=[(0, 38, .01)], step=1.0, v=1, slow=0, len=60, prog=21, after=0)
AC = lambda t, *n, d=2.6: [(t, x, 21, d) for x in n]
ALL = lambda a=0, d=None, g=1.0, n=150, r=3.6, l=1.0, w=0: (a, d, r, n, g, l, w)
PARTS = {
1: dict(ceil=.74, title='Never Be the First One to Stop Clapping', out='NeverStopClapping_Part1.mp4', hush=.8, tail=1.5, punch=1, bpm=80, scream=0, hit=.30, wind=.5, dry=1, box=Q, key="claps nothing minute babies stop first sneezed gap warm sitting", low=['bell', 'six', 'gap', 'shop', 'minute', 'first', 'sneeze'], high=['hill', 'sit'], lines=[
 ('six', 'n', 'Every day at six, my whole town claps.', .15, [(0, 0)], {'claps': [ALL()], 'say': 1.0}),
 ('hill', 'n', "We clap at the hill. There's nothing on the hill.", .15, [(1, 0)], {'claps': [ALL(g=.8, w=.4)], 'say': 1.0}),
 ('minute', 'n', 'One minute. Babies too. Nobody tells you why.', .15, [(2, 0)], {'claps': [ALL(g=.7), (0, None, 3.1, 1, .16, .2, 0)], 'say': 1.0}),
 ('bell', 'n', 'Then the bell rings, and we all stop together.', .25, [(3, 0)], {'claps': [ALL(d=1.55, g=.8)], 'toll': [.9], 'say': .98}),
 ('first', 'n', 'Because you never want to be first.', .30, [(4, 0)], {'say': .92}),
 ('sneeze', 'n', 'Yesterday, the baker sneezed.', 1.15, [(5, 0)], {'claps': [ALL(d=2.35, g=.8)], 'scare': [2.40], 'sneeze': [2.40], 'say': .98}),
 ('gap', 'n', 'And everybody heard the gap.', .35, [(6, 0)], {'steps': [.4], 'say': .88}),
 ('shop', 'n', 'This morning, his shop was open. The bread was still warm.', .20, [(7, 0)], {'say': .98}),
 ('sit', 'n', 'And up on the hill, somebody was sitting down.', .5, [(8, 0)], {'notes': AC(1.6, 45, 52, 57, 60, d=3.4), 'say': .92})]),
2: dict(ceil=.74, title='The Bell Never Rang', out='NeverStopClapping_Part2.mp4', hush=.9, tail=1.2, punch=1, bpm=80, scream=0, hit=.12, wind=.4, dry=1, box=Q, key="bell stop minutes funny hour laughing elbows six asleep both slipped relieved", low=['ten', 'hour', 'elbows', 'both', 'slip'], high=['bell', 'heard', 'relief'], lines=[
 ('bell', 'n', "The bell didn't ring. So nobody can stop clapping.", .15, [(9, 0)], {'claps': [ALL(g=.95, r=4.0)], 'say': 1.02}),
 ('ten', 'n', 'Ten minutes. People laughed, like it was funny.', .15, [(10, 0)], {'claps': [ALL(g=.8, r=3.8)], 'say': 1.0}),
 ('hour', 'n', 'One hour. Nobody was laughing.', .20, [(11, 0)], {'claps': [ALL(g=.75, r=2.8, w=.5)], 'say': .94}),
 ('elbows', 'n', 'Mrs. Oke was using her elbows.', .20, [(12, 0)], {'claps': [ALL(g=.55, r=2.6, w=.8), (0, None, 1.7, 1, .20, .3, 2.5)], 'say': .96}),
 ('asleep', 'n', 'And my brother is six. He was falling asleep standing up.', .20, [(13, 0)], {'claps': [ALL(g=.45, r=2.4, w=1), (0, None, 1.3, 1, .18, 1, 0)], 'say': .98}),
 ('both', 'n', 'So I put my hands around his. And I clapped for both of us.', .20, [(14, 0)], {'claps': [ALL(g=.4, r=2.3, w=1.2), (0, None, 1.8, 1, .22, .1, .8)], 'say': .94}),
 ('slip', 'n', 'And then my hand slipped.', 1.10, [(15, 0)], {'claps': [ALL(d=1.75, g=.4, r=2.2, w=1.2)], 'scare': [1.75], 'say': .88}),
 ('heard', 'n', 'Everybody stopped. And I heard it. Two hundred people.', .30, [(16, 0)], {'breath': [2.0, 2.4], 'steps': [.2], 'say': .90}),
 ('relief', 'n', 'They were relieved.', .5, [(17, 0)], {'steps': [.6, 1.3], 'notes': AC(.9, 45, 52, 57, 60, d=2.6), 'say': .84})]),
3: dict(ceil=.74, title='My Brother Is Sitting on the Hill', out='NeverStopClapping_Part3.mp4', hush=.8, tail=2.3, punch=1, bpm=80, scream=0, hit=.40, wind=1.0, dry=1, box=Q, tag={'shh': 'PIP'}, key="warm hill nobody taken dead watching starting town door show breathed", low=['bed', 'taken', 'dead', 'sat', 'show', 'shh'], high=['up', 'doors', 'breath'], lines=[
 ('bed', 'n', "My brother's bed was still warm.", .15, [(18, 0)], {'say': .98}),
 ('up', 'n', 'So I went up the hill. Nobody ever goes up the hill.', .15, [(19, 0)], {'say': 1.0}),
 ('taken', 'n', 'Every seat was taken.', .30, [(20, 0)], {'notes': AC(.2, 45, 52, 57, d=2.0), 'say': .90}),
 ('dead', 'n', "Everyone who ever stopped. They weren't dead. They were watching.", .20, [(21, 0)], {'say': .94}),
 ('shh', 's', "Shh. It's starting.", .30, [(22, 0)], {'say': .92}),
 ('sat', 'n', 'So I sat down, and I looked at my town.', .25, [(23, 0)], {'say': .94}),
 ('doors', 'n', 'Every single front door faces us.', .35, [(24, 0)], {'claps': [ALL(d=None, g=.22, w=2.0)], 'say': .92}),
 ('show', 'n', "It was never a prayer. We're the show.", .85, [(25, 0)], {'notes': AC(1.6, 45, 52, 57, 60, d=2.0), 'say': .90}),
 ('breath', 'n', 'And then, the row behind us breathed.', .5, [(26, 0)], {'scare': [.0], 'gulp': [1.9], 'say': .86})]),
4: dict(ceil=.74, title='The Day Nobody Clapped', out='NeverStopClapping_Part4.mp4', hush=.95, tail=1.7, punch=1, bpm=80, scream=0, hit=.55, wind=.7, dry=1, box=Q, tag={'encore': 'BEHIND THE HILL'}, key="six down ends ending bow all one clap stood curtain over encore", low=['six', 'ends', 'bow', 'all', 'stood', 'came', 'over'], high=['clap', 'encore'], lines=[
 ('six', 'n', "Six o'clock. And I told everyone, keep your hands down.", .20, [(27, 0)], {'say': .98}),
 ('ends', 'n', "A show can't let you go until it ends. And ours never had an ending.", .25, [(28, 0), (29, .55)], {'say': .98}),
 ('bow', 'n', 'So I took a bow.', .45, [(30, 0)], {'say': .88}),
 ('all', 'n', 'Then Mrs. Oke. Then all of them.', .95, [(31, 0)], {'say': .90}),
 ('clap', 'n', 'And from behind the hill, one clap.', .70, [(32, 0)], {'scare': [2.05], 'giant': [2.05], 'say': .92}),
 ('stood', 'n', 'And everyone in the seats stood up.', .15, [(33, 0)], {'claps': [ALL(g=.7, n=260, r=5)], 'say': .96}),
 ('came', 'n', 'They came down for the curtain call.', .20, [(34, 0)], {'claps': [ALL(g=.45, n=260, r=5)], 'notes': AC(.3, 45, 52, 57, 61, 64, d=3.0), 'say': .98}),
 ('over', 'n', 'The sun went down. It was finally over.', .95, [(35, 0)], {'crickets': [.2], 'say': .90}),
 ('encore', 'u', 'Encore.', .5, [(36, 0)], {'click': [-.02], 'say': 1.18})]),
}
