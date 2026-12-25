"""TWO MOONS: 4 parts.  Shot numbers live in world.py."""
CAST = {'n': 'boy', 'd': 'dad', 's': 'girl'}
PARTS = {
1: dict(title='there were two moons and then they blinked', punch=1, out='TwoMoons_Part1.mp4', scare=8, card=dict(big='FOR PART 2', like="LIKE if you'd look up"), lines=[
 ('two', 'n', "If you ever see two moons, don't look up. Last night, my whole town did.", .20, [(0, 0)]),
 ('film', 'n', 'Everybody ran outside to film them.', .15, [(1, 0)], {'door': [.1]}),
 ('blink', 'n', 'Then both of the moons blinked.', .75, [(2, 0)], {'riser': [.1], 'cry': [1.5]}),
 ('phone', 'n', 'Every phone got the same warning. Do not let it see your eyes.', .15, [(3, 0)], {'tap': [.05]}),
 ('down', 'n', 'So everybody looked down. Except my dad.', .15, [(4, 0)], {'breath': [1.0]}),
 ('take', 'n', 'And something came down from the sky, and very gently, picked him up.', .35, [(5, 0)], {'riser': [.2], 'crack': [1.2]}),
 ('home', 'n', 'The next morning, he was back home, making pancakes.', .15, [(6, 0)], {'door': [.2]}),
 ('eyes', 'n', 'But his eyes were two little moons.', .55, [(7, 0)]),
 ('sub', 'n', 'Subscribe for part two. And do not look up.', 0)]),
2: dict(title='my dad has not blinked since tuesday', punch=1, out='TwoMoons_Part2.mp4', scare=19, card=dict(big='FOR PART 3', like="LIKE if you'd run"), lines=[
 ('back', 'n', "My dad came back last night. But he hasn't blinked once.", .15, [(10, 0)], {'breath': [1.4]}),
 ('yard', 'n', 'He just stands outside, smiling at the sky.', .15, [(11, 0)]),
 ('street', 'n', "And he's not the only one. My whole street came back like that.", .15, [(12, 0), (13, .52)], {'crack': [2.6]}),
 ('sis', 's', "They're not people anymore. They're its eyes.", .20, [(14, 0)]),
 ('glass', 'n', 'So I covered my eyes with dark glasses.', .10, [(15, 0)], {'tap': [.5]}),
 ('past', 'n', 'And I walked right past all of them.', .15, [(16, 0)]),
 ('name', 'n', 'It was working. Until my dad turned around.', .25, [(17, 0)], {'riser': [.6], 'crack': [1.8]}),
 ('off', 'd', 'Take those off, buddy. It wants to see you.', .45, [(18, 0)]),
 ('sub', 'n', 'Subscribe for part three. And keep your eyes closed.', 0)]),
3: dict(title='we painted eyes on and it kind of worked', punch=1, out='TwoMoons_Part3.mp4', scare=29, card=dict(big='FOR THE ENDING', like="LIKE if you'd survive"), lines=[
 ('fake', 'n', 'If it sees your real eyes, it takes you. So we painted fake ones.', .15, [(20, 0)], {'tap': [1.9]}),
 ('walk', 'n', "We walked right through them, and nobody noticed.", .15, [(21, 0)]),
 ('dad', 'n', 'Not even my dad.', .25, [(22, 0)], {'breath': [.2]}),
 ('lean', 'n', 'Then the sky went dark. Because it was leaning down to check.', .20, [(23, 0)], {'riser': [.4], 'crack': [1.6]}),
 ('look', 'n', "It looked at us, one by one. We didn't even breathe.", .30, [(24, 0), (25, .55)], {'breath': [1.6]}),
 ('blink', 'n', 'Then it blinked. So everybody else blinked.', .25, [(26, 0), (27, .42)], {'crack': [.5]}),
 ('paint', 'n', "But paint can't blink.", 1.15, [(28, 0)], {'riser': [.9]}),
 ('sub', 'n', "Subscribe for the ending. And don't blink.", 0)]),
4: dict(title='there is not supposed to be a moon tonight', punch=1, out='TwoMoons_Part4.mp4', scare=39, scarelen=1.9, hush=1.2, card=dict(big='FOR A NEW SERIES', like='LIKE if you checked'), lines=[
 ('held', 'n', 'It was holding me so close, I could see inside its eye.', .10, [(30, 0)], {'breath': [.3]}),
 ('lights', 'n', 'And that light was not a moon. It was every lamp in our town, shining back.', .15, [(31, 0)], {'riser': [2.2]}),
 ('scream', 'n', 'So I screamed. Turn everything off!', .10, [(32, 0)]),
 ('dark', 'n', 'One by one, every window went dark. And so did its eyes.', .25, [(33, 0), (34, .60)], {'door': [.3, .9, 1.5]}),
 ('leave', 'n', "It couldn't see anything. So it put me down, and walked away.", .20, [(35, 0)], {'crack': [2.4]}),
 ('dad', 'n', 'And my dad finally blinked.', .45, [(36, 0)]),
 ('one', 'n', 'Tonight, there is only one moon. Everything is normal.', .15, [(37, 0)], {'crow': [1.5]}),
 ('cal', 'n', "Except, there isn't supposed to be a moon tonight.", .25, [(38, 0)], {'tap': [.2]}),
 ('sub', 'n', 'Subscribe for the next series. And go check your moon.', 0)]),
}
