"""THE YARD SALE, one story in four parts.  Shots live in world.py.
Truth: Ivy was born and did not breathe.  Her mother ran, found the sale, and bought her life with everything that made her herself; her singing voice went last.  Sold things are gone as if they never existed.  Unsold things come back to the tables.
Rules: 1 one bell for one sale.  2 every red thing turns grey after the bell in Part 2, for good.  3 Mom salts her coffee in Part 1, explained in Part 3.  4 her pale blue scarf comes off only when she sings.  5 the music box stands on the last table from Part 1.  6 the Seller's eyes are never seen.  7 the tune never reaches its last note until Part 4."""
CAST = {'n': 'Ivy', 'r': 'Mom', 'v': 'The Seller'}
PARTS = {
1: dict(title='Somebody Is Selling My Entire Room', out='TheYardSale_Part1.mp4', hush=.8, tail=1.5, punch=1, bpm=84, scream=0, hit=.36, day=1, box=dict(step=.30, slow=.25), tag={'honey': 'MOM'}, key="mine tooth dollars freckles empty dust everything last mom", low=['all', 'things', 'tags', 'home', 'back', 'box'], high=['paid', 'honey', 'said'], lines=[
 ('all', 'n', 'Everything at this yard sale is mine.', .20, [(0, 0)], {'say': 1.0}),
 ('things', 'n', 'My lamp. My bike. The tooth I lost in second grade.', .20, [(1, 0), (2, .183), (3, 1.30)], {'say': 1.0}),
 ('tags', 'n', "And the tags didn't say dollars.", .20, [(4, 0)], {'paper': [.6], 'say': .98}),
 ('paid', 'n', 'A boy bought my bike. He paid with his freckles.', .75, [(5, 0)], {'bell': [2.75], 'say': .98}),
 ('home', 'n', 'I ran home. The hook was empty. It even had dust on it.', .20, [(6, 0)], {'say': 1.02}),
 ('honey', 'r', "Honey, you've never had a bike.", .30, [(7, 0)], {'salt': [.1], 'say': .98}),
 ('back', 'n', 'So I ran back to buy everything.', .20, [(8, 0)], {'bell': [.3, 1.0], 'say': 1.02}),
 ('box', 'n', 'And on the very last table, there was a box.', .75, [(9, 0)], {'say': .92}),
 ('said', 'n', 'It said Mom.', .5, [(10, 0)], {'scare': [1.30], 'paper': [.0], 'knock': [1.62, 2.05, 2.25], 'say': .84})]),
2: dict(title='What Would You Pay for Your Mom', out='TheYardSale_Part2.mp4', hush=.7, tail=1.2, punch=1, bpm=78, scream=0, hit=.40, day=1, box=dict(step=.34, slow=.2, n=9), tag={'offer': 'THE SELLER', 'no': 'THE SELLER'}, key="mom room birthday red nothing tags dozens handwriting", low=['buy', 'mine', 'no', 'sold', 'light', 'hand'], high=['offer', 'tags'], lines=[
 ('buy', 'n', 'Somebody is about to buy my mom.', .20, [(11, 0)], {'paper': [.1], 'say': 1.0}),
 ('offer', 'v', "He's offering his whole childhood, sweetheart.", .20, [(12, 0)], {'say': 1.0}),
 ('mine', 'n', 'I offered my room. My birthday. She shook her head.', .20, [(13, 0)], {'say': 1.0}),
 ('no', 'v', "No. Something you'd miss.", .30, [(14, 0)], {'say': .96}),
 ('sold', 'n', 'So I sold her the color red.', 2.7, [(15, 0), (16, 2.15), (17, 3.40)], {'scare': [2.15], 'bell': [2.15], 'say': .90}),
 ('light', 'n', 'She gave me the box. It weighed nothing.', .20, [(18, 0)], {'say': .96}),
 ('tags', 'n', "Mom wasn't in it. Just old tags. Dozens of them.", .25, [(19, 0)], {'paper': [.6, 1.6], 'say': .98}),
 ('hand', 'n', "And every one was in Mom's handwriting.", .5, [(20, 0)], {'say': .90})]),
3: dict(title='My Mom Has Been Here Before', out='TheYardSale_Part3.mp4', hush=.7, tail=1.7, punch=1, bpm=72, scream=0, hit=.35, box=dict(step=.36, slow=.15, n=13), tag={'gown': 'THE SELLER', 'quiet': 'THE SELLER'}, key="forty-one night sugar rain name salt sing never birthday bought sold", low=['forty', 'things', 'sing', 'date', 'left', 'bought'], high=['gown', 'quiet', 'salt'], lines=[
 ('forty', 'n', 'My mom sold forty-one things. All in one night.', .20, [(21, 0)], {'say': 1.0}),
 ('things', 'n', 'The taste of sugar. The smell of rain. Her own middle name.', .20, [(22, 0), (23, 1.30), (24, 2.45)], {'paper': [0, 1.3, 2.5], 'say': .98}),
 ('salt', 'n', "That's why she puts salt in her coffee.", .20, [(25, 0)], {'salt': [.5], 'say': .98}),
 ('sing', 'n', 'I asked her to sing something. She said she never learned.', .25, [(26, 0)], {'say': .98}),
 ('date', 'n', 'And every tag had the same date. My birthday.', .35, [(27, 0), (28, .28), (29, 1.75)], {'paper': [0, .4, .8, 1.2], 'say': .98}),
 ('gown', 'v', 'She came in running. In her hospital gown.', .25, [(30, 0)], {'crickets': [0], 'say': .96}),
 ('quiet', 'v', 'With something very quiet in a blanket.', .45, [(31, 0)], {'crickets': [0], 'say': .90}),
 ('left', 'n', 'One tag was left. Not something she sold.', .75, [(32, 0)], {'paper': [.2], 'say': .94}),
 ('bought', 'n', 'Something she bought.', .5, [(33, 0)], {'scare': [.0], 'say': .84})]),
4: dict(title='The Most Beautiful Thing I Have Ever Seen', out='TheYardSale_Part4.mp4', hush=.6, tail=2.95, punch=1, bpm=66, scream=0, hit=.25, box=dict(step=.38, slow=.10, full=1), tag={'price': 'THE SELLER'}, key="breathe everything voice nobody listened hands hear beautiful", low=['born', 'sold', 'still', 'listen', 'hands'], high=['price'], lines=[
 ('born', 'n', "The night I was born, I didn't breathe.", .25, [(34, 0)], {'crickets': [0], 'say': .96}),
 ('sold', 'n', 'So my mom sold everything she was. Her voice went last.', .95, [(35, 0)], {'scare': [3.35], 'bell': [3.35], 'wail': [-.45], 'say': .96}),
 ('still', 'n', 'It was still on the table. Nobody ever wanted it.', .25, [(36, 0)], {'say': .96}),
 ('price', 'v', 'For her singing? Your hearing, sweetheart.', .30, [(37, 0)], {'say': .94}),
 ('listen', 'n', 'I listened to everything one more time.', 1.0, [(38, 0)], {'say': .90}),
 ('hands', 'n', 'Then I went home, and I put it in her hands.', .3, [(39, 0), (40, 3.0)], {'bell': [2.2], 'sing': [3.15], 'say': .88})],
 mute=[(41, 2.3, "I can't hear her."), (42, 2.9, "It's the most beautiful thing"), (None, 2.2, "I have ever seen.")]),
}
