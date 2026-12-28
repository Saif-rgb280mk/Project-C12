"""TWO MOONS, one story in four parts.  Shots live in world.py.
Truth: the two moons are the eyes of something standing over the town.  It takes whoever looks at it, and then sees through their eyes.  Eyes that never blink are its own.
The boy says he looked down on the first night.  He did not.  From that moment he never blinks once in any part, which is why it always finds them and why it reaches past him.
Rules: 1 look up and it has you.  2 the taken never blink, except when it does, all together.  3 it cannot see through dark glass.  4 its light is only the town's lamps shining back."""
CAST = {'n': 'boy, telling it', 'd': 'dad', 's': 'little sister', 'c': 'emergency alert'}
PARTS = {
1: dict(title='two moons came out last night and then they BLINKED', out='TwoMoons_Part1.mp4', hush=1.5, punch=1, bpm=98, key='two moons blinked everyone filming every phone message looked down except dad came dark gently morning home breakfast turn', low=['alert'], lines=[
 ('two', 'n', 'There were two moons last night. And then they blinked.', .55, [(0, 0), (2, .56)], {'riser': [1.0], 'say': 1.0}),
 ('film', 'n', 'Everyone on our street was outside, filming them.', .30, [(1, 0), (9, .62)], {'say': 1.04}),
 ('phone', 'n', 'Then every phone lit up with the same message.', .30, [(3, 0)], {'beep': [.9], 'say': 1.04}),
 ('alert', 'c', 'Do not let it see your eyes.', .40, [(50, -.10)], {'beep': [-.12]}),
 ('down', 'n', 'So I looked down. We all looked down.', .40, [(4, 0)], {'say': .98}),
 ('except', 'n', 'Except my dad.', .35, [(51, 0)], {'say': .90}),
 ('him', 'd', "Oh, buddy. It's looking right at me.", .45, [], {'breath': [.2]}),
 ('take', 'n', "Something came down out of the dark. And it picked him up. Gently. Like it didn't want to wake him.", .40, [(5, 0)], {'riser': [.3], 'crack': [2.0], 'say': .98}),
 ('home', 'n', 'In the morning, he was home, making breakfast.', .35, [(6, 0)], {'say': 1.0}),
 ('turn', 'n', "He wouldn't turn around.", 1.95, [(7, 0), (8, 2.55)], {'say': .90, 'scare': [2.58]}),
 ('ask', 'd', 'Did you look up?', .25, [], {})]),
2: dict(title='my dad has not blinked in two days but he did make pancakes', out='TwoMoons_Part2.mp4', hush=1.3, punch=1, bpm=100, key='dad blinked once dinner watched outside smiling sky everyone taken same time dark glasses eyes walked past nobody stopped', low=['dinner', 'glass'], lines=[
 ('back', 'n', "My dad has been home for two days. He hasn't blinked once.", .40, [(10, 0)], {'say': 1.0}),
 ('dinner', 'n', "He doesn't eat dinner. He just watches me not eat mine.", .40, [(41, 0)], {'riser': [1.2], 'say': 1.02}),
 ('yard', 'n', 'Then he goes outside, and smiles at the sky.', .35, [(11, 0)], {'say': .98}),
 ('street', 'n', 'Last night, everyone it had taken came and stood with him.', .30, [(12, 0)], {'say': 1.02}),
 ('turned', 'n', 'And they all turned around at the same time.', 1.10, [(13, 0)], {'scare': [1.55], 'say': .98}),
 ('sis', 's', "They're not looking at us. It is.", .50, [(14, 0)], {}),
 ('glass', 'n', "So I put on dark glasses. If it can't see my eyes, it can't find me.", .30, [(15, 0)], {'tap': [.5], 'say': 1.02}),
 ('past', 'n', 'I walked right past them. Nobody moved.', .50, [(16, 0)], {'say': .96}),
 ('stop', 'n', 'Then my dad stopped smiling.', .55, [(17, 0)], {'riser': [.4], 'say': .90}),
 ('off', 'd', "Take those off, buddy.", .45, [(18, 0)], {'breath': [.1]}),
 ('see', 'd', "It can't see.", .30, [], {})]),
3: dict(title='we painted eyes on our glasses and it kind of worked (it did not)', out='TwoMoons_Part3.mp4', hush=1.5, punch=1, bpm=104, key='sees eyes painted new worked right through dad nothing hiding never blink belong already taken down count blinked paint sister past me', low=['dad', 'why', 'took'], lines=[
 ('fake', 'n', 'If it sees your eyes, it takes you. So we painted new ones.', .35, [(20, 0)], {'say': 1.02}),
 ('walk', 'n', 'And it worked. We walked right through them.', .35, [(21, 0)], {'say': 1.0}),
 ('dad', 'n', 'Dad looked straight at us. Nothing.', .45, [(22, 0)], {'breath': [.3], 'say': .96}),
 ('why', 'n', "But the paint wasn't hiding us. Eyes that never blink belong to it.", .30, [(52, 0)], {'riser': [1.6], 'say': .96}),
 ('ours', 'n', 'It thought we were already taken.', .45, [(25, 0)], {'say': .92}),
 ('lean', 'n', 'Then it came down to count.', .55, [(23, 0)], {'riser': [.2], 'crack': [1.6], 'say': .94}),
 ('one', 'n', 'One by one.', .50, [(24, 0)], {'say': .86, 'breath': [.5]}),
 ('blink', 'n', 'And it blinked. So all of them blinked.', .60, [(26, 0), (27, .48)], {'say': .98}),
 ('paint', 'n', "Paint can't blink.", 1.45, [(40, 0), (29, 2.30)], {'say': .86, 'scare': [2.33]}),
 ('took', 'n', 'It took my sister.', .45, [(53, 0)], {'say': .90}),
 ('past', 'n', 'It reached right past me to do it.', .30, [(54, 0)], {'say': .86})]),
4: dict(title='there is no moon tonight. so what is on my WALL', out='TwoMoons_Part4.mp4', hush=1.6, punch=1, bpm=96, key='sister eye light moon every lamp town shining off blind dad blinked normal not supposed tonight wall outside no mirror past me since first', low=['lights', 'dark', 'leave', 'cal'], lines=[
 ('held', 'n', 'It was holding my sister up to its eye.', .25, [(30, 0)], {'breath': [.3], 'say': 1.02}),
 ('lights', 'n', "And that's when I saw it. That light isn't a moon. It's every lamp in our town, shining back.", .35, [(31, 0)], {'riser': [2.2], 'say': 1.0}),
 ('dark', 'n', 'So we turned them off. And it went blind.', .35, [(33, 0), (34, .55)], {'thud': [.3, .8, 1.3], 'say': 1.0}),
 ('leave', 'n', 'It put her down, and it left.', .35, [(35, 0)], {'crack': [2.0], 'say': .98}),
 ('dad', 'n', 'My dad blinked. Everything was normal again.', .45, [(36, 0)], {'say': .96}),
 ('cal', 'n', "Except there's not supposed to be a moon tonight.", .40, [(38, 0)], {'tap': [.2], 'say': .94}),
 ('wall', 'n', "So what's shining on my wall?", .50, [(55, 0)], {'riser': [.6], 'say': .92}),
 ('mirror', 'n', 'I looked in the mirror.', 1.55, [(56, 0), (57, 2.60)], {'say': .90, 'scare': [2.63]}),
 ('why', 'n', "That's why it reached past me.", .40, [], {'say': .90}),
 ('since', 'n', "I haven't blinked since that first night.", .60, [(58, 0)], {'say': .86}),
 ('did', 'd', 'So you did look up.', .20, [(59, 0)], {'breath': [.1]})]),
}
