"""IT COUNTS US, one story in four parts.  Shots live in world.py.
Truth: the giant is a parent.  It lost two children in this school: one sits in class and thinks he is a boy, the other stands outside the window and smiles.
He looks like the boy's reflection, so nobody ever checks him.  In Parts 1 and 2 he is really there, on the outside of the glass.
Rules: 1 it counts at eight and hates being wrong.  2 nine real kids.  3 its own children have no breath until somebody wants them."""
CAST = {'n': 'boy, telling it', 't': 'teacher', 'g': 'Maya', 'm': 'the Counter'}
PARTS = {
1: dict(title='something counts us every morning and today it counted TEN', out='ItCountsUs_Part1.mp4', hush=1.4, punch=1, bpm=102, key='every counts taps move wrong nine always today kept behind face', low=['kept', 'behind', 'last'], high=['roof', 'tap', 'me'], lines=[
 ('roof', 'n', 'Every morning, something opens the roof of our school and counts us.', .40, [(0, 0)], {'crack': [.1], 'say': 1.02}),
 ('tap', 'n', 'It taps every head. One. Two. Three.', .35, [(1, 0)], {'tap': [1.5], 'say': 1.0}),
 ('rule', 't', "Don't move. It hates being wrong.", .35, [(2, 0)], {}),
 ('nine', 'n', 'There are nine kids in my class. So it always stops at nine.', .35, [(3, 0)], {'tap': [.7, 1.8], 'say': 1.02}),
 ('kept', 'n', 'Today it got to nine. And the finger kept moving.', .45, [(4, 0)], {'riser': [1.2], 'say': .96}),
 ('ten', 'm', 'That makes ten.', .70, [(5, -.1)], {'crack': [.05]}),
 ('me', 'n', "But I've been in this class all year.", .40, [(4, 0, 2.2)], {'breath': [.3], 'say': .98}),
 ('behind', 'n', 'Then everyone looked at the window behind me.', 1.60, [(6, 0), (7, 3.55)], {'scare': [3.58], 'say': .94}),
 ('last', 'n', 'He had my face.', .30, [], {'say': .84})]),
2: dict(title='We Breathed on the Window to Find the Fake Kid', out='ItCountsUs_Part2.mp4', hush=1.4, punch=1, bpm=106, key='real nobody cold window cloud clouds turn hard nothing smiling', low=['fake', 'take', 'glass', 'hard', 'again', 'refl', 'last'], lines=[
 ('fake', 'n', "One kid in my class isn't real. And nobody knows which one.", .40, [(10, 0), (18, 2.1)], {'say': 1.02}),
 ('take', 't', 'Tomorrow, it takes the extra one.', .35, [(11, 0)], {}),
 ('maya', 'g', "Fake things can't breathe.", .40, [(12, 0)], {}),
 ('glass', 'n', 'So we lined up, and breathed on the cold window. One cloud. Two clouds. Three.', .40, [(13, 0)], {'breath': [2.2, 3.1, 3.85], 'say': 1.0}),
 ('turn', 'n', 'Then it was my turn.', .45, [(14, 0)], {'riser': [.4], 'say': .94}),
 ('hard', 'n', 'I breathed as hard as I could. Nothing.', .45, [(15, 0)], {'breath': [.3], 'say': .96}),
 ('again', 'g', 'Do it again.', .55, [], {}),
 ('refl', 'n', 'I looked at the glass. And my reflection was smiling.', 1.60, [(16, 0), (17, 4.05)], {'scare': [4.08], 'say': .92}),
 ('last', 'n', "I wasn't.", .30, [], {'say': .82})]),
3: dict(title="Great News. I'm the Extra Kid", out='ItCountsUs_Part3.mp4', hush=1.5, punch=1, bpm=98, key='extra nobody photo empty chair mom face early roof stopped take patted never counting looking kid', low=['me', 'stop', 'pat', 'why', 'last', 'early', 'count'], high=['photo'], lines=[
 ('me', 'n', "It's me. I'm the extra kid. And I can't tell anybody.", .40, [(20, 0)], {'breath': [1.2], 'say': 1.0}),
 ('photo', 'n', "I'm not in our class photo. There's just an empty chair.", .40, [(21, 0)], {'tap': [1.8], 'say': .98}),
 ('mom', 'n', "I tried to picture my mom. She doesn't have a face.", .50, [(22, 0)], {'riser': [1.4], 'say': .94}),
 ('early', 'n', 'Then the roof opened early.', .35, [(23, 0)], {'crack': [.2], 'door': [.2], 'say': 1.0}),
 ('count', 'm', 'Seven. Eight. Nine.', .40, [(24, 0), (25, 1.9)], {'tap': [.25, .75, 1.3]}),
 ('stop', 'n', "And it stopped, right above me. I waited for it to take me.", .50, [], {'riser': [.6], 'say': .94}),
 ('pat', 'n', 'It patted my head.', .50, [(26, 0)], {'say': .92}),
 ('why', 'n', "It was never counting us. It was looking for its kid.", 1.60, [(20, 0, 3.0), (28, 1.63), (27, 4.30)], {'scare': [4.33], 'say': .92}),
 ('last', 'm', 'Found you.', .40, [], {})]),
4: dict(title='That Is NOT My Parent Picking Me Up', out='ItCountsUs_Part4.mp4', hush=1.5, punch=1, bpm=94, key='take home everybody again ten long waved closed breathed cloud every outside never reflection', low=['ours', 'grab'], high=['cloud', 'eleven', 'out'], lines=[
 ('home', 'n', 'It came to take me home. And its hand was already around me.', .30, [(30, 0)], {'crack': [1.3], 'riser': [.4], 'say': 1.04}),
 ('grab', 'n', 'Then Maya grabbed my leg. Then everybody did.', .25, [(41, 0), (31, 1.75)], {'say': 1.02}),
 ('ours', 'g', "He's ours! Count again!", .35, [(32, 0)], {}),
 ('again', 'n', 'So it counted again. All the way to ten.', .40, [(33, 0)], {'tap': [.8, 2.0], 'say': .98}),
 ('wave', 'n', 'It looked at me for a long time. Then it waved, and closed the roof.', .40, [(34, 0)], {'door': [3.4], 'say': .96}),
 ('cloud', 'n', 'The next day, I breathed on the window. And I made a cloud.', .40, [(35, 0)], {'breath': [.7], 'say': .96}),
 ('all', 'n', 'Ten kids. Ten clouds. Maya counted every one.', .40, [(36, 0)], {'say': .98}),
 ('eleven', 'g', 'Eleven.', .55, [(37, 0)], {'riser': [.1]}),
 ('out', 'n', 'The last one was on the outside.', 2.15, [(37, 0, .9), (39, 3.05)], {'scare': [3.08], 'say': .90}),
 ('last', 'n', 'That was never my reflection.', .70, [(40, 0)], {'say': .84})]),
}
