"""IT COUNTS US: 4 parts.  Shot numbers live in world.py."""
CAST = {'n': 'boy', 't': 'teacher', 'm': 'girl'}
PARTS = {
1: dict(title='something counts us every morning and today it got ten', punch=1, out='ItCountsUs_Part1.mp4', scare=7, hush=1.3, card=dict(big='FOR PART 2', like="LIKE if you'd sit still"), lines=[
 ('roof', 'n', 'Every morning, something opens the roof of our school, and counts us.', .15, [(0, 0)], {'crack': [.1], 'breath': [1.4]}),
 ('tap', 'n', 'It touches every head. One. Two. Three.', .25, [(1, 0)], {'tap': [1.4]}),
 ('rule', 't', 'Nobody moves. It hates being wrong.', .20, [(2, 0)]),
 ('nine', 'n', 'There are nine kids in my class. So it always stops at nine.', .15, [(3, 0)], {'tap': [.7, 1.8]}),
 ('kept', 'n', 'But this morning, it got to nine, and the finger kept moving.', .20, [(4, 0)], {'riser': [1.0]}),
 ('ten', 'n', 'Ten.', .75, [(5, -.1)], {'crack': [.05]}),
 ('behind', 'n', 'So I looked behind me. And somebody was smiling.', .55, [(6, 0)], {'breath': [.8]}),
 ('sub', 'n', 'Subscribe for part two. And go count your friends.', 0)]),
2: dict(title='one kid in my class does not breathe', punch=1, out='ItCountsUs_Part2.mp4', scare=17, card=dict(big='FOR PART 3', like='LIKE if you can breathe'), lines=[
 ('fake', 'n', "Somebody in my class isn't real. And we all remember each other.", .15, [(10, 0)], {'breath': [1.6]}),
 ('take', 't', "Tomorrow, it's going to take the extra one.", .20, [(11, 0)]),
 ('maya', 'm', "Fake things can't breathe.", .25, [(12, 0)]),
 ('glass', 'n', 'So we all breathed on the cold window. One cloud. Two clouds. Three.', .30, [(13, 0)], {'breath': [.7, 2.2]}),
 ('turn', 'n', 'Then it was my turn.', .20, [(14, 0)]),
 ('hard', 'n', 'I breathed as hard as I could. And there was nothing.', .30, [(15, 0)], {'breath': [.3], 'riser': [1.5]}),
 ('refl', 'n', "But my reflection was smiling.", .55, [(16, 0)]),
 ('sub', 'n', 'Subscribe for part three. And go breathe on a window.', 0)]),
3: dict(title='turns out i am the extra kid', punch=1, out='ItCountsUs_Part3.mp4', scare=27, hush=1.3, card=dict(big='FOR THE ENDING', like="LIKE if you'd hide him"), lines=[
 ('me', 'n', "I'm the extra kid. And nobody knows, except me.", .15, [(20, 0)], {'breath': [1.2]}),
 ('photo', 'n', "I'm not in our class photo. There's just an empty chair.", .15, [(21, 0)], {'tap': [1.8]}),
 ('mom', 'n', "I tried to remember my mom's face. But she doesn't have one.", .30, [(22, 0)], {'riser': [1.4]}),
 ('early', 'n', 'Then the roof opened early.', .20, [(23, 0)], {'crack': [.2], 'door': [.2]}),
 ('count', 'n', 'Seven. Eight. Nine.', .25, [(24, 0)], {'tap': [.3]}),
 ('stop', 'n', 'And it stopped, right on me.', .25, [(25, 0)], {'riser': [.2]}),
 ('pat', 'n', "But it didn't take me. It patted my head. It was looking for its own kid.", .40, [(26, 0)]),
 ('sub', 'n', 'Subscribe for the ending. It finally found me.', 0)]),
4: dict(title='it came to pick me up from school', punch=1, out='ItCountsUs_Part4.mp4', scare=38, card=dict(big='FOR A NEW SERIES', like='LIKE for Maya'), hush=1.1, lines=[
 ('home', 'n', 'It came to take me home. And its hand was already around me.', .10, [(30, 0)], {'crack': [1.3], 'riser': [.4]}),
 ('grab', 'n', 'Then Maya grabbed my leg. Then everybody did.', .15, [(31, 0)]),
 ('ours', 'm', "He's ours! Count again!", .20, [(32, 0)]),
 ('again', 'n', 'So it did. One. Two. Three. All the way to ten.', .25, [(33, 0)], {'tap': [.8, 2.2]}),
 ('wave', 'n', 'It looked at me for a long time. Then it waved goodbye, and closed the roof.', .25, [(34, 0)], {'door': [3.4]}),
 ('cloud', 'n', 'The next day, I breathed on the window. And I made a cloud.', .20, [(35, 0)], {'breath': [.7]}),
 ('eleven', 'n', 'So Maya counted all ten of our clouds. And she got eleven.', .60, [(36, 0), (37, .60)], {'riser': [2.0]}),
 ('sub', 'n', 'Subscribe for the next series. And check your windows.', 0)]),
}
