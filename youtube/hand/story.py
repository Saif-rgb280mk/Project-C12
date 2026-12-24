"""OUR TOWN IS IN ITS HAND: 4 parts.  Shot numbers live in world.py."""
CAST = {'n': 'boy', 'g': 'dad', 'v': 'teacher'}
PARTS = {
1: dict(title='Never Touch The Towers 🖐️', out='InItsHand_Part1.mp4', scare=6, hush=1.2, card=dict(big='FOR PART 2', like="LIKE if you'd run"), lines=[
 ('five', 'n', 'There are five towers around our town. And nobody knows who built them.', .10, [(0, 0)], {'breath': [2.0]}),
 ('warm', 'n', 'So I touched one. And it was warm.', .25, [(1, 0)], {'tap': [.9], 'breath': [1.6]}),
 ('gp', 'g', 'Those are not towers, buddy.', .25, [(2, 0)]),
 ('siren', 'n', 'Then every siren in town went off.', .15, [(3, 0)], {'riser': [.6]}),
 ('bend', 'n', 'And all five of the towers started to bend.', .25, [(4, 0)], {'crack': [.4, 1.6]}),
 ('fing', 'n', 'They were fingers.', .75, [(5, -.1)], {'crack': [.2]}),
 ('sub', 'n', 'Subscribe for part two. Our whole town is in its hand.', 0)]),
2: dict(title='Our Whole Town Is In Its Hand 😨', out='InItsHand_Part2.mp4', scare=16, card=dict(big='FOR PART 3', like="LIKE if you'd look outside"), lines=[
 ('close', 'n', 'Our whole town is sitting in a giant hand. And it just closed.', .10, [(10, 0)], {'crack': [.6, 1.8]}),
 ('why', 'n', 'Everybody thought it was going to crush us. But it stopped.', .25, [(11, 0)], {'riser': [.2]}),
 ('gap', 'n', 'So I looked out, between two of the fingers.', .25, [(12, 0)], {'breath': [1.0]}),
 ('walks', 'n', 'And something else was out there, walking around us.', .25, [(13, 0)], {'tap': [.5, 1.7]}),
 ('knock', 'n', 'Then it knocked.', .35, [(14, 0)], {'tap': [.35, .68, 1.0]}),
 ('hide', 'n', "The hand wasn't trapping us. It was hiding us.", .60, [(15, 0)], {'breath': [1.4]}),
 ('sub', 'n', "Subscribe for part three. And don't answer if it knocks.", 0)]),
3: dict(title='We Made It Let Go 💀', out='InItsHand_Part3.mp4', scare=26, hush=1.2, card=dict(big='FOR THE ENDING', like='LIKE if you believed him'), lines=[
 ('burn', 'n', "I told everyone the hand was protecting us. So they burned it.", .10, [(20, 0)], {'breath': [.5]}),
 ('open', 'v', "Make it open! Keep hitting it!", .20, [(21, 0)], {'tap': [.4, 1.2]}),
 ('shake', 'n', "And I could feel it shaking. It was hurt.", .30, [(22, 0)], {'riser': [.5]}),
 ('fell', 'n', 'Then one of its fingers fell.', .60, [(23, 0)], {'crack': [.2], 'door': [1.7]}),
 ('gap', 'n', 'The others closed even tighter. But now there was a hole.', .25, [(24, 0)], {'breath': [2.0]}),
 ('in', 'n', 'And something reached in through it.', .60, [(25, 0)], {'riser': [.3]}),
 ('sub', 'n', "Subscribe for the ending. It's inside with us.", 0)]),
4: dict(title='I Said Sorry To The Giant Hand 😭', out='InItsHand_Part4.mp4', scare=38, hush=1.2, card=dict(big='FOR A NEW SERIES', like='LIKE for the hand'), lines=[
 ('in', 'n', 'It was inside the hand with us, and everybody ran.', .10, [(30, 0)], {'tap': [.3, 1.1, 1.9]}),
 ('hug', 'n', 'But I ran to the finger we burned, and I hugged it.', .20, [(31, 0)]),
 ('sorry', 'n', "I'm so sorry. Please help us.", .45, [(32, 0)]),
 ('other', 'n', 'And then its other hand came down.', .35, [(33, 0)], {'riser': [.1], 'door': [2.0]}),
 ('dark', 'n', 'It held us all night, and nobody made a sound.', .30, [(34, 0)], {'breath': [.8, 2.4]}),
 ('morn', 'n', 'In the morning, it finally opened. And we were safe.', .25, [(35, 0)]),
 ('field', 'n', "Then I saw where we really live. Every hand out there was holding a town.", .30, [(36, 0)]),
 ('one', 'n', "But one of them is still closed. And something's knocking, from the inside.", .60, [(37, 0)], {'tap': [2.0, 2.6, 3.2]}),
 ('sub', 'n', 'Subscribe for the next series. And never let it out.', 0)]),
}
