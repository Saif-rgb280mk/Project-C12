"""THE LONGEST RED LIGHT, one story in four parts.  Shots live in world.py.
Truth: once a year a herd of huge invisible animals crosses this road.  The crossing was built for them, and somebody presses the button all night so the light stays red.
Rules: 1 the sign has six legs in every shot, nobody says so before the end of Part 3.  2 eleven cars, Cole second in line, Ruth beside him, the pickup behind him, a milk truck first.
3 a yellow coat stands at the pole from the first frame.  4 rain from Part 2 on.  5 all car lights stay off from the end of Part 1 until Cole's in Part 4."""
CAST = {'n': 'Cole, telling it', 'r': 'Ruth', 'a': 'Mrs. Ade'}
PARTS = {
1: dict(title='This Light Has Been Red for an Hour and Nobody Will Drive', out='LongestRedLight_Part1.mp4', hush=.95, tail=.30, punch=1, bpm=84, tag={'off': 'RUTH, next car'}, key='hour nobody police staring road behind halfway crash up', low=['red', 'half', 'crash', 'off', 'honk'], high=['up'], lines=[
 ('red', 'n', 'This light has been red for an hour.', .15, [(0, 0)], {'click': [.05], 'say': 1.02}),
 ('drive', 'n', 'And nobody will drive.', .20, [(1, 0)], {'say': .98}),
 ('honk', 'n', 'No traffic. No police. Nobody even honks.', .20, [(2, 0), (9, 1.70)], {'say': 1.0}),
 ('stare', 'n', 'I thought they were asleep. They were all staring at the road.', .30, [(3, 0), (4, 1.75)], {'riser': [2.2], 'say': 1.0}),
 ('guy', 'n', 'Then the guy behind me had enough.', .20, [(5, 0)], {'engine': [0], 'say': 1.04}),
 ('half', 'n', 'He got halfway.', .20, [(6, 0)], {'say': .94}),
 ('crash', 'n', "He didn't crash.", .42, [(6, 0, 1.5), (7, 1.30)], {'scare': [1.33], 'say': .90}),
 ('up', 'n', 'Then his car went up.', .55, [], {'creak': [.1], 'say': .86}),
 ('off', 'r', 'Lights off. They hate the lights.', .30, [(8, 0)], {'click': [.9, 1.15, 1.4, 1.65]})]),
2: dict(title='It Started Raining and Now I Can See Them', out='LongestRedLight_Part2.mp4', hush=.9, tail=.02, punch=1, bpm=80, scream=0, hit=.7, rain=5.6, key='sky wipers eleven practiced rain something six next gently broken crossing button', low=['sky', 'dark', 'six', 'cross'], high=['press', 'put'], at={'press': 1560}, lines=[
 ('sky', 'n', "There's a truck in the sky. And his wipers are still going.", .30, [(10, 0), (11, 1.6)], {'creak': [.2], 'say': 1.0}),
 ('dark', 'n', "Eleven cars went dark at once. Like they'd practiced.", .25, [(12, 0)], {'click': [.3, .5, .7, .9, 1.1], 'say': 1.0}),
 ('rain', 'n', 'Then it started to rain.', .30, [(13, 0)], {'say': .96}),
 ('land', 'n', 'And the rain was landing on something.', 1.40, [(44, 0), (14, 1.80)], {'scare': [1.83], 'say': .92}),
 ('six', 'n', 'I counted six legs. Then I counted the next one.', .30, [(15, 0), (16, 1.5)], {'creak': [.2, 1.7], 'say': .92}),
 ('put', 'n', 'It put the truck down on the other side. So gently.', .30, [(17, 0)], {'say': .94}),
 ('cross', 'n', "The light wasn't broken. They were still crossing.", .35, [(18, 0), (16, 1.5, 2.2)], {'creak': [2.0], 'say': .94}),
 ('press', 'n', 'And somebody was pressing the button.', .30, [(19, 0)], {'click': [1.75], 'say': .90})]),
3: dict(title='Do Not Let Go of the Button', out='LongestRedLight_Part3.mp4', hush=.5, tail=.22, punch=1, bpm=120, scream=0, hit=.8, rain=0, key='eight night fell green milk see ran red stop little six', low=['fell', 'green', 'ran', 'sign'], high=['six', 'milk', 'press', 'red'], lines=[
 ('press', 'n', 'She presses that button every eight seconds. All night.', .20, [(20, 0)], {'click': [.15], 'say': 1.02}),
 ('sign', 'n', 'You know the little walking man on the sign?', .30, [(43, 0)], {'say': .96}),
 ('six', 'n', 'This one has six legs.', .35, [(29, 0)], {'creak': [.2], 'say': .86}),
 ('fell', 'n', 'And then she fell.', .25, [(21, 0)], {'thud': [.95], 'say': 1.0}),
 ('green', 'n', 'The light went green.', .20, [(22, 0)], {'click': [.05], 'riser': [.2], 'say': 1.04}),
 ('milk', 'n', "The milk truck started to roll. He couldn't see what I could see.", .15, [(23, 0), (24, 1.75)], {'engine': [0], 'creak': [1.8], 'say': 1.08}),
 ('ran', 'n', 'So I ran.', 1.15, [(25, 0), (26, 1.85)], {'breath': [.6], 'scare': [1.88], 'say': 1.06}),
 ('red', 'n', 'Red.', .55, [], {'say': .92}),
 ('good', 'a', "Good. Now don't stop.", .30, [(27, 0)], {'click': [.6]})]),
4: dict(title='A Small One Stopped Next to Me', out='LongestRedLight_Part4.mp4', hush=.8, tail=.42, punch=1, bpm=72, scream=0, hit=.55, rain=0, dry=1, key='never one bell forty small scared lights behind on mother go green next wait me', low=['stop', 'forty', 'mother', 'year', 'just'], high=['hate', 'ade', 'never', 'go'], lines=[
 ('never', 'n', 'It was never our crosswalk.', .25, [(30, 0)], {'click': [.1], 'creak': [.4], 'say': .96}),
 ('ade', 'a', 'One night a year. My mother pressed it. Her mother rang a bell.', .30, [(31, 0), (41, 2.0)], {}),
 ('forty', 'n', 'I counted forty. Then came a small one.', .30, [(16, 0, 4.2), (32, 1.35)], {'creak': [.2], 'say': .96}),
 ('stop', 'n', 'And it stopped. It was scared.', .40, [(33, 0)], {'breath': [1.2], 'say': .90}),
 ('hate', 'n', 'They hate the lights. So I ran behind it. And I turned mine on.', 1.50, [(42, 0), (34, 2.30), (35, 3.45)], {'scare': [3.48], 'say': 1.02}),
 ('mother', 'n', 'It ran to its mother.', .35, [(36, 0)], {'creak': [.6], 'say': .92}),
 ('go', 'n', 'She let go. And it went green.', .40, [(37, 0)], {'click': [1.15], 'say': .90}),
 ('year', 'n', "Next year came. She didn't.", .45, [(38, 0)], {'say': .88}),
 ('just', 'n', "So if you're ever stuck at a red light, and nobody's there. Just wait. That's me.", .70, [(39, 0), (40, 2.9), (0, 3.80)], {'click': [3.80], 'say': .92})]),
}
