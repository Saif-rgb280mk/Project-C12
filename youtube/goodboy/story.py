"""GOOD BOY, one story in four parts.  Shots live in world.py.
Truth: Biscuit was hit by a car last winter and never noticed he died, because he had a job: guarding the baby.  The man in the wardrobe walks dead animals home.  He came for Biscuit and has waited, politely, ever since.
Rules: 1 no adult ever looks at Biscuit before the last part; Oscar always does.  2 no paw prints, no shadow, never pointed at.  3 dust in the bowl in every kitchen shot; the leash hangs on its hook until the man has it.
4 the man never touches the baby and always speaks to Biscuit.  5 the snow on his shoulders never melts.  6 the narrator never says bark, paw or tail before the end of Part 1."""
CAST = {'n': 'Biscuit, telling it', 'k': 'The man in the wardrobe', 'y': 'Dad'}
PARTS = {
1: dict(title="I'm the Only One Who Can See Him", out='GoodBoy_Part1.mp4', hush=1.1, tail=.35, punch=1, bpm=76, scream=0, hit=.38, tag={'boy': 'THE MAN'}, key='baby past TV every stare winter second standing thing hear', low=['man', 'mom', 'dad', 'crib', 'over', 'did'], high=['boy'], lines=[
 ('man', 'n', "There's a man in the baby's room.", .20, [(0, 0)], {'creak': [.0], 'say': .98}),
 ('mom', 'n', 'I told Mom. She walked right past me.', .20, [(1, 0)], {'say': 1.0}),
 ('dad', 'n', 'I told Dad. He turned up the TV.', .20, [(2, 0)], {'click': [1.55], 'say': 1.0}),
 ('crib', 'n', 'So every night I sit by the crib. I stare at him. He stares at me.', .30, [(3, 0), (4, 1.95)], {'breath': [2.6], 'say': .98}),
 ('winter', 'n', "I haven't slept since winter.", .30, [(5, 0)], {'say': .92}),
 ('eyes', 'n', 'Last night I closed my eyes. Just for a second.', .75, [(6, 0)], {'say': .88}),
 ('over', 'n', 'And he was standing over the crib.', .25, [(7, 0)], {'scare': [.02], 'say': .98}),
 ('did', 'n', 'So I did the only thing I can do.', 1.45, [(4, 0, 2.2), (8, 1.72)], {'bark': [1.75, 2.12, 2.72, 3.05], 'say': .98}),
 ('boy', 'k', "They can't hear you, boy.", .45, [(9, 0)], {'say': .95})]),
2: dict(title='He Learned How My Dad Whistles', out='GoodBoy_Part2.mp4', hush=.6, tail=.75, punch=1, bpm=84, scream=0, hit=.34, key='whistle always empty closed through laugh stairs one leash', low=['whistle', 'come', 'garden', 'mom', 'up', 'hand', 'leash'], high=['door', 'laugh'], lines=[
 ('whistle', 'n', "The man in the wardrobe learned my dad's whistle.", .35, [(10, 0)], {'whistle': [.0], 'say': 1.0}),
 ('come', 'n', "It means come here. I always go. I'm sorry.", .25, [(19, 0), (11, 1.15)], {'whistle': [-.95], 'say': 1.0}),
 ('garden', 'n', 'The garden was empty.', .45, [(12, 0)], {'say': .92}),
 ('door', 'n', 'And the door closed behind me.', .55, [(13, 0)], {'door': [1.75], 'say': .94}),
 ('mom', 'n', 'Mom came to the window. She looked straight through me.', .30, [(14, 0)], {'say': .96}),
 ('laugh', 'n', 'Then I heard the baby laugh.', .55, [(15, 0)], {'laugh': [1.25], 'say': 1.0}),
 ('up', 'n', "And I was upstairs. I don't remember the stairs.", .30, [(16, 0)], {'say': .94}),
 ('hand', 'n', 'He had one hand on the crib.', .30, [(17, 0)], {'scare': [.02], 'laugh': [1.95], 'say': .94}),
 ('leash', 'n', 'And in his other hand, he was holding my leash.', .60, [(18, 0)], {'clip': [1.1, 1.9, 2.8], 'say': .86})]),
3: dict(title='Something Smells Wrong and Nobody Is Waking Up', out='GoodBoy_Part3.mp4', hush=.7, tail=1.3, punch=1, bpm=112, scream=0, hit=.75, tag={'dad': 'DAD'}, key="wrong hurt hear who always teeth running four still here", low=['smell', 'bark', 'who', 'teeth', 'ran', 'four', 'here'], high=['dad', 'baby'], lines=[
 ('smell', 'n', "Something smells wrong. And it isn't him.", .20, [(20, 0)], {'crackle': [0], 'say': 1.04}),
 ('bark', 'n', 'I barked until it hurt. Dad turned over.', .25, [(21, 0)], {'bark': [.05, .42, 1.95, 2.3], 'say': 1.06}),
 ('who', 'n', "They can't hear me. But I know who can.", .25, [(22, 0)], {'crackle': [.5], 'say': 1.02}),
 ('baby', 'n', 'The baby always looks right at me.', .25, [(23, 0)], {'say': 1.0}),
 ('teeth', 'n', "So I showed him all my teeth. I'm sorry.", 1.15, [(24, 0), (29, 2.95)], {'growl': [.1, 1.4], 'scare': [2.98], 'wail': [2.98], 'say': .96}),
 ('ran', 'n', 'And Mom came running.', .25, [(25, 0)], {'wail': [.1], 'say': 1.06}),
 ('four', 'n', 'Four of them got out. I counted.', .45, [(26, 0)], {'say': .94}),
 ('dad', 'y', 'If Biscuit was still here, he would have woken us.', .75, [(27, 0)], {'breath': [2.6], 'say': .90}),
 ('here', 'n', "I'm right here.", 1.0, [(28, 0)], {'say': .82})]),
4: dict(title='He Was Never Here for the Baby', out='GoodBoy_Part4.mp4', hush=.5, tail=2.3, punch=1, bpm=66, scream=0, hit=.4, tag={'work': 'THE MAN', 'walk': 'THE MAN'}, key="dust ball name snow road waited work never me waved best walk", low=['bowl', 'ball', 'never', 'best', 'walk'], high=['road', 'step', 'work', 'waved'], lines=[
 ('bowl', 'n', 'My bowl has dust in it. I should have noticed.', .25, [(30, 0)], {'say': .94}),
 ('ball', 'n', 'Nobody threw the ball all year. Nobody said my name, except to cry.', .30, [(39, 0), (31, 1.85)], {'say': .96}),
 ('road', 'n', 'I remember the snow now. I remember the road.', .75, [(32, 0)], {'scare': [2.75], 'say': .90}),
 ('step', 'n', 'The man was sitting on the step. He had waited the whole time.', .35, [(33, 0)], {'say': .94}),
 ('work', 'k', "You wouldn't come. You had work to do.", .35, [(34, 0)], {'say': .92}),
 ('never', 'n', 'He never wanted the baby. He came for me.', .45, [(35, 0)], {'say': .90}),
 ('waved', 'n', 'I looked back once. The baby waved.', .55, [(36, 0)], {'laugh': [1.9], 'say': .92}),
 ('best', 'n', 'Then the man said the best word there is.', .55, [(37, 0)], {'say': .92}),
 ('walk', 'k', 'Walk?', .3, [(37, 0, 2.75), (38, .75)], {'bark': [1.15], 'clip': [.1], 'say': .95})]),
}
