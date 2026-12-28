"""THE LAMP, one story in four parts.  Shots live in world.py.
Truth: the island is a giant anglerfish asleep near the surface and the lighthouse is its lure.  Ships follow the light and are swallowed.  Unfed, it eats what lives on its back.  The villagers understood this two hundred years ago and kept the light burning.
Rules: 1 the tower always bends slowly with the swell.  2 never a boat in the harbour.  3 one low pulse eleven times a minute in all four parts.  4 Wren's hat is the only red thing.  5 the whole creature is never seen."""
CAST = {'n': 'Wren', 'k': 'Tobias', 'q': 'The mother on the radio'}
SHANTY = [(0, 62, 2), (2, 65, 1), (3, 69, 2), (5, 67, 1), (6, 65, 2), (8, 64, 1), (9, 62, 3), (12, 60, 2), (14, 64, 1), (15, 67, 2), (17, 65, 1), (18, 64, 2), (20, 61, 1), (21, 62, 3)]
BX = lambda step=.27, v=74, slow=.12, **k: dict(mel=SHANTY, step=step, v=v, slow=slow, len=26, prog=23, **k)
PARTS = {
1: dict(title='This Lighthouse Has Never Saved a Single Ship', out='TheLamp_Part1.mp4', hush=.75, tail=1.9, punch=1, bpm=80, scream=0, hit=.38, sea=1.0, pulse=[5.45, .1, 99, .26], box=BX(), tag={'rule': 'TOBIAS', 'dont': 'TOBIAS'}, key="never ship hundred fed boat waving out island swallowed", low=['ship', 'log', 'wave', 'gulp'], high=['rule', 'fed', 'dont', 'out'], lines=[
 ('ship', 'n', 'This lighthouse has never saved a single ship.', .20, [(0, 0)], {'say': 1.0}),
 ('rule', 'k', 'One rule. Never let it go out.', .20, [(1, 0)], {'say': 1.0}),
 ('log', 'n', 'The logbook had nine hundred ships. Every one that saw our light.', .20, [(2, 0)], {'paper': [.1, 1.4], 'say': 1.02}),
 ('fed', 'n', 'And next to each one, the word "fed".', .35, [(3, 0)], {'say': .94}),
 ('wave', 'n', 'Then I saw a little boat. They were waving.', .20, [(4, 0)], {'motor': [0], 'say': .98}),
 ('dont', 'k', "Don't wave back.", .30, [(5, 0)], {'say': .92}),
 ('out', 'n', 'Their lantern went out. No crash. No shout.', .75, [(6, 0)], {'say': .94}),
 ('gulp', 'n', 'And the whole island moved. Like it swallowed.', .5, [(7, 0), (8, 2.95)], {'scare': [.0], 'gulp': [.0], 'clink': [.1], 'say': .90})]),
2: dict(title='The Ground Here Is Warm', out='TheLamp_Part2.mp4', hush=.8, tail=2.1, punch=1, bpm=80, scream=0, hit=.42, sea=.8, pulse=[5.45, .3, 99, .26], box=BX(.29, 68), key="warm pulse eleven leave washtub lighthouse growing down teeth", low=['warm', 'pulse', 'leave', 'row', 'see', 'grow'], high=['down', 'teeth'], lines=[
 ('warm', 'n', "The ground on this island is warm.", .15, [(9, 0)], {'beat': [.2], 'say': 1.0}),
 ('pulse', 'n', 'It has a pulse. Eleven beats a minute.', .20, [(10, 0)], {'beat': [.3, 1.9], 'drip': [.35, 1.95], 'say': .98}),
 ('leave', 'n', 'I asked the baker how you leave. He laughed.', .20, [(11, 0)], {'say': 1.0}),
 ('row', 'n', 'So I took a washtub, and rowed out to look.', .20, [(12, 0)], {'splash': [.2, 1.3], 'say': 1.0}),
 ('see', 'n', "The lighthouse isn't standing on the rock.", .20, [(13, 0)], {'say': .98}),
 ('grow', 'n', "It's growing out of it.", .35, [(14, 0)], {'creak': [.1], 'say': .90}),
 ('down', 'n', 'Then I looked down.', .80, [(15, 0)], {'drip': [.2], 'say': .88}),
 ('teeth', 'n', 'And all the way around the island, I saw teeth.', .5, [(16, 0)], {'scare': [.0], 'gulp': [2.6], 'say': .90})]),
3: dict(title='What Happens If We Turn Off the Light', out='TheLamp_Part3.mp4', hush=.8, tail=.9, punch=1, bpm=84, scream=0, hit=.45, sea=.6, pulse=[5.45, .1, 99, .36, 3.2], box=BX(.30, 70), tag={'father': 'TOBIAS', 'night': 'TOBIAS', 'look': 'TOBIAS', 'forty': 'TOBIAS', 'mother': 'THE RADIO'}, key="living light eats one hand radio", low=['live', 'one', 'hand', 'radio', 'forty'], high=['father', 'night', 'look', 'mother'], lines=[
 ('live', 'n', 'We live on something alive. And this light is how it eats.', .20, [(17, 0)], {'say': 1.0}),
 ('father', 'k', 'My father turned it off once.', .20, [(18, 0)], {'say': 1.0}),
 ('night', 'k', 'One night, without a ship.', .25, [(19, 0)], {'click': [-.95], 'say': .96}),
 ('look', 'k', 'Look down. How many streets do you see?', .15, [(20, 0)], {'say': 1.0}),
 ('one', 'n', 'One.', .55, [(22, 0)], {'say': .86}),
 ('forty', 'k', 'There were forty.', .85, [(21, 0)], {'scare': [1.92], 'say': .86}),
 ('hand', 'n', 'So I took my hand off the switch.', .20, [(23, 0)], {'say': .94}),
 ('radio', 'n', 'And then the radio came on.', .15, [(24, 0)], {'click': [.9], 'radio': [.95], 'say': .96}),
 ('mother', 'q', "Hello, lighthouse! We can see you! We've got the kids on board!", .5, [(25, 0)], {'say': 1.0})]),
4: dict(title='If You See Our Light, Turn Around', out='TheLamp_Part4.mp4', hush=.8, tail=1.7, punch=1, bpm=80, scream=0, hit=.55, sea=.9, wind=.25, pulse=[3.6, .1, 13.5, .34, 2.6], box=BX(.28, 78, after=1), key="kids light off on down eyes follows swimming away go", low=['kids', 'off', 'turn', 'eyes', 'swim', 'away', 'go'], high=['follow'], lines=[
 ('kids', 'n', "There are kids on that boat. And they're following my light.", .15, [(26, 0)], {'motor': [0], 'say': 1.02}),
 ('off', 'n', 'Light off, it eats us. Light on, it eats them.', .20, [(27, 0)], {'say': 1.0}),
 ('turn', 'n', "So I didn't turn it off. I turned it down.", .20, [(28, 0), (29, 1.75)], {'grind': [.1], 'splash': [1.95], 'say': .98}),
 ('eyes', 'n', 'Right in front of its own eyes.', .85, [(30, 0)], {'scare': [1.92], 'say': .92}),
 ('follow', 'n', 'And it did what everything does. It followed the light.', .30, [(31, 0), (32, 1.6)], {'notes': [(1.6, 38, 60, 1.6), (2.7, 45, 60, 1.6), (3.8, 50, 60, 2.4)], 'splash': [1.7, 2.6], 'say': .94}),
 ('swim', 'n', "That was nine days ago. It's still swimming.", .25, [(33, 0), (34, 1.6)], {'say': 1.0}),
 ('away', 'n', "So if you see a light out at sea, and it's moving away from you.", .45, [(35, 0)], {'say': .94}),
 ('go', 'n', 'Let it go.', .5, [], {'notes': [(.1, 50, 48, 2.4), (.1, 57, 48, 2.4), (.1, 65, 48, 2.4), (1.85, 26, 95, 2.0), (1.85, 27, 90, 2.0), (1.85, 33, 80, 2.0)], 'splash': [1.62], 'grind': [1.55], 'say': .84})]),
}
