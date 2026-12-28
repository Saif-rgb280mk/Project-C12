"""ONE MORE STEP, one story in four parts.  Shots live in world.py.
Truth: the house was built with one floor.  The staircase makes itself out of people: whoever walks it half asleep and takes one step more than there are becomes the next step and is wiped from everyone's memory.  Saying a name aloud lets that person go and takes the step away.
Rules: 1 thirteen steps in the first shot of the series, fourteen until the end of Part 2, fifteen in Part 3, none at the end.  2 Theo sits on the top step for one second in the very first shot; nobody mentions it.  3 five toothbrushes in every bathroom shot.  4 new steps are pale, have no carpet and a name on the front.  5 one piano note per step, going down; going up only in Part 4."""
CAST = {'n': 'Nell', 'y': 'Dad', 'k': 'Grandpa', 'g': 'Theo', 'r': 'Mom'}
DOWN = [86, 84, 82, 81, 79, 77, 76, 74, 72, 70, 69, 67, 65]; UP = DOWN[::-1]
PARTS = {
1: dict(title='Our Stairs Had 13 Steps Yesterday', out='OneMoreStep_Part1.mp4', hush=.8, tail=.75, punch=1, bpm=84, scream=0, hit=.45, box=dict(tune=DOWN, step=.34, v=88, slow=.1), tag={'dad': 'DAD'}, key="thirteen fourteen fell toothbrushes five four wet scratched theo", low=['steps', 'brushes', 'wet', 'dont'], high=['fell', 'dad', 'count', 'five', 'word', 'theo'], lines=[
 ('steps', 'n', 'Our stairs had thirteen steps yesterday.', .20, [(0, 0)], {'say': 1.0}),
 ('fell', 'n', 'Today I fell on number fourteen.', .20, [(1, 0)], {'thud': [.62], 'say': 1.0}),
 ('dad', 'y', 'Then count them again, Nell.', .15, [(2, 0)], {'paper': [.1], 'say': 1.0}),
 ('count', 'n', 'Twelve. Thirteen. Fourteen.', .25, [(3, 0)], {'notes': [(.0, 67), (.75, 65), (1.5, 62)], 'say': .92}),
 ('brushes', 'n', 'Then I saw the toothbrushes.', .15, [(4, 0)], {'brush': [0], 'say': 1.0}),
 ('five', 'n', 'Five of them. There are four of us.', .15, [(5, 0)], {'say': .98}),
 ('wet', 'n', 'And the little one was still wet.', .20, [(6, 0)], {'drip': [1.5], 'say': .96}),
 ('word', 'n', 'So I went back to the new step. Somebody had scratched a word in it.', .75, [(7, 0), (8, 2.0)], {'creak': [.2], 'say': .98}),
 ('theo', 'n', 'It said Theo.', .55, [(9, 0)], {'scare': [.42], 'say': .86}),
 ('dont', 'n', "Nobody here is named Theo.", .5, [(10, 0)], {'say': .90})]),
2: dict(title='There Is a Bedroom in My House Nobody Remembers', out='OneMoreStep_Part2.mp4', hush=.9, tail=2.5, punch=1, bpm=76, scream=0, hit=.5, box=dict(tune=DOWN, step=.40, v=80, slow=.1), tag={'dad': 'DAD', 'gcount': 'GRANDPA'}, key="nobody storage chart sunday theo handwriting stairs counting more", low=['door', 'chart', 'mine', 'watch', 'gdown', 'more'], high=['dad', 'note', 'gcount'], lines=[
 ('door', 'n', "There's a door in my hallway that nobody opens.", .15, [(11, 0)], {'say': 1.0}),
 ('dad', 'y', "It's just storage, Nell.", .15, [(12, 0)], {'creak': [.2], 'say': .98}),
 ('chart', 'n', "There's a height chart. It goes up to last Sunday.", .15, [(13, 0)], {'say': 1.0}),
 ('note', 'n', 'And next to it, a note. Theo is taller than my elbow.', .20, [(14, 0)], {'say': .98}),
 ('mine', 'n', "That's my handwriting.", .35, [(15, 0)], {'say': .90}),
 ('watch', 'n', 'So that night I stayed up to watch the stairs.', .20, [(16, 0)], {'say': .98}),
 ('gdown', 'n', 'At three, Grandpa came down. He was counting.', .20, [(17, 0)], {'notes': [(.3, 74), (1.0, 72), (1.7, 70), (2.4, 69)], 'say': .96}),
 ('gcount', 'k', 'Twelve. Thirteen. Fourteen.', .45, [(18, 0)], {'notes': [(.0, 67), (1.0, 65), (2.0, 62)], 'say': .90}),
 ('more', 'n', 'Then he took one more.', .5, [(19, 0)], {'scare': [1.62], 'notes': [(1.60, 50)], 'roll': [2.05], 'say': .84})]),
3: dict(title="Who's Grandpa?", out='OneMoreStep_Part3.mp4', hush=.8, tail=1.3, punch=1, bpm=88, scream=0, hit=.45, box=dict(tune=DOWN, step=.32, v=88, slow=.1), tag={'mom': 'MOM'}, key="grandpa writing carpet name fifteen old photo year one upstairs", low=['asked', 'write', 'photo', 'one', 'up'], at={'write': 1560}, high=['mom', 'carpet', 'names', 'old', 'year'], lines=[
 ('asked', 'n', 'I asked where Grandpa was.', .10, [(20, 0)], {'say': 1.02}),
 ('mom', 'r', 'Whose grandpa?', .25, [(21, 0)], {'say': .96}),
 ('write', 'n', "So this time I'm writing it down.", .15, [(22, 0)], {'say': 1.0}),
 ('carpet', 'n', 'Then I pulled up the carpet.', .20, [(23, 0)], {'crack': [.55, .85, 1.1], 'say': 1.0}),
 ('names', 'n', 'Every step has a name. All fifteen.', .20, [(24, 0)], {'notes': [(.2, 62), (.5, 65), (.8, 67), (1.1, 69), (1.4, 70), (1.7, 72)], 'say': .98}),
 ('old', 'n', 'The first thirteen are old. They were here before us.', .20, [(25, 0)], {'creak': [.4], 'say': .98}),
 ('photo', 'n', 'Under the last one, I found a photo.', .20, [(26, 0)], {'paper': [1.0], 'say': .98}),
 ('year', 'n', "It's our house. The year it was built.", .60, [(27, 0)], {'say': .96}),
 ('one', 'n', "There's only one floor.", .75, [(28, 0)], {'scare': [.0], 'say': .88}),
 ('up', 'n', "I'm upstairs right now.", .5, [(29, 0)], {'creak': [.6], 'say': .84})]),
4: dict(title="I Live on a Floor That Doesn't Exist", out='OneMoreStep_Part4.mp4', hush=.7, tail=1.9, punch=1, bpm=80, scream=0, hit=.35, box=dict(tune=UP, step=.34, v=90, slow=.0), tag={'five': 'THEO', 'four': 'MOM'}, key="people first ada walt theo stairs upstairs above name nell", low=['makes', 'ada', 'walt', 'theo', 'five', 'above', 'say'], high=['names', 'gone', 'four'], lines=[
 ('makes', 'n', "This house doesn't have stairs. It makes them. Out of people.", .20, [(30, 0)], {'creak': [.3], 'say': 1.0}),
 ('ada', 'n', 'So I read the first name out loud. Ada.', .25, [(31, 0)], {'notes': [(-.8, 62)], 'say': 1.0}),
 ('names', 'n', 'John. May. Otto. Ruth.', .15, [(32, 0), (33, .29), (34, .53), (35, .77)], {'notes': [(.05, 65), (.75, 67), (1.4, 69), (2.0, 70)], 'say': 1.0}),
 ('walt', 'n', 'Walt.', .30, [(36, 0)], {'notes': [(.05, 74)], 'say': .94}),
 ('theo', 'n', 'And Theo.', .85, [(37, 0)], {'notes': [(.35, 86)], 'say': .90}),
 ('gone', 'n', 'And then there were no stairs. And I was still upstairs.', .40, [(38, 0)], {'scare': [1.62], 'say': .92}),
 ('five', 'g', 'Mom? Why do we have five toothbrushes?', .15, [(39, 0)], {'drip': [.1], 'say': 1.0}),
 ('four', 'r', "I don't know, sweetheart. There are four of us.", .45, [(40, 0)], {'say': .94}),
 ('above', 'n', 'If your house only has one floor, and you hear footsteps above you.', .30, [(41, 0)], {'tap': [2.4], 'click': [1.3], 'say': .94}),
 ('say', 'n', "Say my name. It's Nell.", .5, [(42, 0)], {'click': [-.05], 'say': .84})]),
}
