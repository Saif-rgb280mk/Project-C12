"""MISSING TOMORROW, one story in four parts.  Shots live in world.py.
Truth: the street is a copy, made by something that wants a son.  It is always 4:12 on the day before he vanished, so the poster from the real world is right: he disappears tomorrow.
The basement door does not lead home.  It leads to the next copy, and this one learned what to say by listening to the phone.
Clues: 4:12 on every clock, a mom who never eats, both moms with one voice, the red hoodie he does not own yet.  Part 4 ends on the last line of Part 1, said by the other mom."""
CAST = {'n': 'boy, telling it', 'q': 'mom, on the phone', 'f': 'mom, in the kitchen', 'w': 'mom, behind the door'}
PARTS = {
1: dict(title='My Missing Poster Says I Disappear Tomorrow', out='MissingTomorrow_Part1.mp4', hush=.85, punch=1, bpm=96, tail=.22, tag={'hello': 'MOM, on the phone', 'plea': 'MOM, on the phone'}, key='missing face tomorrow red own number once him ten mom crying kitchen dinner', low=['date', 'mom'], high=['poster', 'hood', 'last'], at={'hello': 1110, 'call': 1440}, lines=[
 ('poster', 'n', "There's a missing poster with my face on it.", .30, [(0, 0)], {'riser': [.6], 'say': 1.02}),
 ('not', 'n', "But I'm not missing.", .35, [(1, 0)], {'say': .98}),
 ('date', 'n', 'It says I disappear tomorrow.', .40, [(2, 0)], {'say': .96}),
 ('hood', 'n', "And I'm wearing a red hoodie. I don't own a red hoodie.", .40, [(3, 0), (4, .50)], {'say': 1.0}),
 ('call', 'n', 'So I called the number at the bottom. It rang once.', .25, [(5, 0), (50, .27), (52, 2.02)], {'beep': [1.9], 'say': 1.0}),
 ('hello', 'q', 'Hello? Did you find him?', .40, [(6, 0)], {'breath': [1.4]}),
 ('plea', 'q', "Please. He's only ten.", .45, [(7, 0)], {'breath': [.2]}),
 ('mom', 'n', 'That was my mom. And she was crying.', .30, [(5, 0, 3.0)], {'say': .92}),
 ('kitchen', 'n', 'But my mom was in the kitchen, making dinner.', 1.05, [(8, 0), (51, 2.62), (9, 3.42)], {'scare': [3.45], 'say': .94}),
 ('last', 'f', 'Who are you calling, sweetie?', .35, [], {})]),
2: dict(title='I Have Two Moms and Only One of Them Eats', out='MissingTomorrow_Part2.mp4', hush=.85, tail=.22, punch=1, bpm=100, tag={'year': 'MOM, on the phone', 'who': 'MOM, on the phone'}, key='moms phone kitchen morning clock twelve day eat red', low=['clock', 'who', 'last'], high=['eat', 'gift', 'red', 'all'], at={'two': 1250, 'year': 1110}, lines=[
 ('two', 'n', 'I have two moms. One is on the phone. One is in my kitchen.', .25, [(56, 0), (6, 1.25, .9), (53, 2.35)], {'say': 1.02}),
 ('year', 'q', "Baby? You've been gone for a year.", .40, [(11, 0)], {'breath': [.2]}),
 ('saw', 'n', 'I saw her this morning.', .45, [(12, 0)], {'say': .94}),
 ('clock', 'n', 'Then I looked at the clock. Four twelve.', .35, [(13, 0)], {'tap': [.4], 'say': .98}),
 ('all', 'n', "It's been four twelve all day.", .45, [(14, 0)], {'say': .94}),
 ('eat', 'n', 'And I have never seen my mom eat.', .50, [(15, 0)], {'riser': [.6], 'say': .92}),
 ('who', 'q', 'Baby? Who is in there with you?', .45, [(12, 0, 2.2)], {'breath': [.1]}),
 ('gift', 'f', 'I got you something, sweetie.', .40, [(16, 0)], {}),
 ('red', 'n', 'It was a red hoodie.', 1.20, [(17, 0), (18, 2.25)], {'paper': [.2], 'scare': [2.28], 'say': .90}),
 ('last', 'f', "Put it on. It's almost tomorrow.", .35, [(17, 0, 1.5), (18, .42, 1.2)], {})]),
3: dict(title='My Real Mom Is Calling From Under My Floor', out='MissingTomorrow_Part3.mp4', tail=.45, hush=.9, punch=1, bpm=104, tag={'me': 'BEHIND THE DOOR'}, key='real ringing basement door outside facing faces knocked other same', low=['base', 'faces', 'dont', 'last'], high=['me'], lines=[
 ('ring', 'n', 'I called my real mom back. And I heard it ringing under my floor.', .25, [(54, 0), (20, 1.35, 1.35)], {'beep': [.1, 2.0], 'say': 1.0}),
 ('base', 'n', "We don't have a basement. But there was a door.", .40, [(21, 0)], {'crack': [2.2], 'say': .98}),
 ('neigh', 'n', 'I looked outside for help. All my neighbors were facing my house.', .15, [(28, 0, .1), (22, 1.35, .3)], {'say': 1.02}),
 ('faces', 'n', 'None of them had faces.', .50, [(23, 0)], {'riser': [.2], 'say': .92}),
 ('dont', 'f', "That door isn't for you, sweetie.", .45, [(24, 0)], {}),
 ('knock', 'n', 'Then somebody knocked. From the other side.', .45, [(25, 0)], {'thud': [.9, 1.15, 1.4], 'say': .96}),
 ('me', 'w', "It's me, baby. Open it. Before she comes back.", 1.15, [(26, 0), (28, .42, .8), (26, .66, 1.4), (27, 2.87)], {'scare': [2.90]}),
 ('last', 'n', 'They had the same voice.', .60, [(28, 0)], {'say': .86})]),
4: dict(title='Okay, So I Was the Missing Kid', out='MissingTomorrow_Part4.mp4', tail=1.4, hush=.9, punch=1, bpm=92, tag={'hate': 'BEHIND THE DOOR'}, key='moms door wrong both last true real thousand year home everything touch again', low=['love', 'again', 'last'], high=['ate', 'street'], at={'hers': 1400, 'hate': 1310}, lines=[
 ('choose', 'n', 'Two moms. One door. If I pick wrong, I never go home.', .20, [(31, 0, .3), (32, .22, .3), (30, 1.45, .8)], {'say': 1.04}),
 ('ask', 'n', 'So I asked them both. What was the last thing I said to you?', .30, [(30, 0, 2.6), (28, 1.35, 0)], {'say': 1.02}),
 ('love', 'f', 'You said you love me, sweetie.', .30, [(31, 0)], {}),
 ('hate', 'w', "You said you hated me. I don't care. Just come home.", .15, [(32, 0), (28, .50, 1.5)], {'breath': [1.4]}),
 ('open', 'n', 'That was true. So I opened the door.', .35, [(33, 0)], {'door': [1.6], 'say': .96}),
 ('street', 'n', 'And there was my real street. With a thousand posters of me.', .20, [(34, 0), (55, 1.75)], {'say': .98}),
 ('got', 'w', "I've got you.", .35, [(35, 0)], {}),
 ('year', 'n', "I'd been gone for a whole year. And I was finally home.", .12, [(36, 0)], {'say': .98}),
 ('ate', 'n', 'Mom made dinner. I ate everything.', .40, [(37, 0)], {'say': .96}),
 ('hers', 'n', "She didn't touch hers.", .50, [(38, 0)], {'riser': [.3], 'say': .90}),
 ('again', 'n', 'So I called the number again.', 1.05, [(39, 0), (40, 1.90)], {'beep': [1.2], 'scare': [1.93], 'say': .90}),
 ('last', 'w', 'Who are you calling, sweetie?', .60, [(41, 0)], {})]),
}
