"""SOMEONE IS USING SELF CHECKOUT.  Shot numbers live in world.py."""
CAST = {'n': 'boy', 'c': 'teacher'}      # c: the checkout machine, cheerful (engine/machine.py puts it through a small speaker)
PARTS = {
1: dict(title="Someone's Using Self Checkout At 3 AM 😨", out='SelfCheckout_Part1.mp4', scare=14, hush=1.3, punch=1, card=dict(big='FOR PART 2', like="LIKE if you'd run"), lines=[
 ('hook', 'n', 'Someone is using self checkout. We closed three hours ago.', .15, [(0, 0), (1, .52)], {'beep': [.12, 1.05]}),
 ('alone', 'n', 'I work nights. I work alone.', .20, [(2, 0)], {'riser': [.5]}),
 ('four', 'n', 'Register four just turned on.', .55, [(3, 0)], {'thud': [.75]}),
 ('shovel', 'c', 'One shovel.', .55, [(4, -.28)], {'beep': [-.22], 'door': [-.1]}),
 ('tape', 'c', 'One roll of tape.', .30, [(5, -.28)], {'beep': [-.22]}),
 ('nobody', 'n', 'Nobody was standing there.', .20, [(6, 0)], {'breath': [.5]}),
 ('bags', 'n', 'But the bags were filling up.', .60, [(7, 0)], {'paper': [.2, .8, 1.3]}),
 ('tag', 'c', 'One name tag.', .35, [(8, -.28)], {'beep': [-.22]}),
 ('gone', 'n', 'I touched my shirt. Mine was gone.', .35, [(9, 0)], {'riser': [.6]}),
 ('paper', 'n', 'The receipt printed. It said, one item left.', .30, [(10, 0)], {'print': [.1]}),
 ('dark', 'n', 'Then every light went out, except the red scanner.', .30, [(11, 0)], {'thud': [.45, .80, 1.15, 1.50]}),
 ('chest', 'n', 'It was pointing at my chest.', .45, [(12, 0)], {'breath': [.7]}),
 ('place', 'c', 'Please place the item in the', .02, [(13, -.2)], {'crack': [.5]}),
 ('sub', 'n', 'Subscribe for part two.', 0)]),
}
