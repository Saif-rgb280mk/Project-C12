"""WAVE BACK, parts 3 and 4.  Shot numbers live in world.py."""
CAST = {'n': 'recorded', 'h': 'lady', 'd': 'dad', 'g': 'girl'}      # n: recorded by the channel owner on VoiSpark, cut into lines by engine/cut.py
PARTS = {
3: dict(title='The Old Lady Was Waving At It 👵', out='WaveBack_Night_Part3.mp4', scare=7, hush=1.2, card=dict(big='FOR THE ENDING', like='LIKE if you feel bad for it'), lines=[
 ('room', 'n', 'The old lady was in my room. And she was waving at it.', .12, [(0, 0)], {'breath': [.2], 'riser': [.6]}),
 ('knew', 'n', 'And it waved back, like it knew her.', .22, [(1, 0)], {'tap': [.5]}),
 ('said', 'n', 'Then she smiled and said,', .10, [(2, 0)]),
 ('son', 'h', "That's my son.", .45, [], {'crack': [.3]}),
 ('fire', 'n', 'Their house burned down years ago. And everyone got out, except him.', .08, [(3, 0)], {'riser': [1.6]}),
 ('shout', 'd', "Wait! He's still inside!", .22, []),
 ('wave', 'n', "So every night, the whole street waves at him, so he won't feel alone.", .08, [(4, 0)]),
 ('night', 'g', 'Goodnight! We love you!', .22, []),
 ('forgot', 'h', 'But you forgot, honey. And that made him so sad.', .30, [(5, 0)], {'breath': [1.8]}),
 ('open', 'n', 'And then, she opened my window.', .60, [(6, 0)], {'door': [.5], 'crack': [1.2]}),
 ('sub', 'n', "Subscribe for the ending. It's taking me home.", 0)]),
4: dict(title='It Took Me Home 😭', out='WaveBack_Night_Part4.mp4', scare=19, hush=1.2, card=dict(big='FOR A NEW SERIES', like='LIKE if you got the twist'), lines=[
 ('took', 'n', 'It took me. And everybody just waved.', .10, [(10, 0)], {'tap': [.2, 1.1]}),
 ('bed', 'n', 'It carried me into the burned house, and put me to bed.', .25, [(11, 0)], {'crack': [.4, 1.7]}),
 ('beds', 'n', 'There were two beds. One said, son. And the other one said, brother.', .30, [(12, 0)], {'tap': [1.5, 2.8]}),
 ('lady', 'n', 'The old lady smiled. Now he has a brother.', .30, [(13, 0)]),
 ('sleep', 'n', 'So I fell asleep. And I slept for a really long time.', .35, [(14, 0)], {'breath': [.3, 2.0]}),
 ('woke', 'n', 'When I woke up, the whole street was outside, waving at my window.', .25, [(15, 0)]),
 ('up', 'n', "So I waved back, from upstairs. But that house doesn't have an upstairs.", .30, [(16, 0)], {'riser': [2.2]}),
 ('ground', 'n', 'I was standing on the ground.', .60, [(17, 0)], {'crack': [.4, 1.1], 'door': [.2]}),
 ('kid', 'n', 'And one new kid forgot to wave.', .50, [(18, 0)], {'breath': [.4]}),
 ('sub', 'n', 'Subscribe for the next series. And go watch part one again.', 0)]),
}
