"""MISSING TOMORROW: a mystery in 4 parts.  Every part plants a clue that the next one pays off; the shots are added when world.py is built.
Truth: his whole street is a copy, made by something that wanted a son.  The real street, and his real mom, are on the other side of the basement door.
Clues: the red hoodie, every clock stopped at 4:12, the phone that rings under the floor, a mom who never eats."""
CAST = {'n': 'boy', 'm': 'lady', 'f': 'lady'}      # m: the real mom, on the phone; f: the one in his kitchen (bent by engine/mimic.py)
PARTS = {
1: dict(title='my missing poster has tomorrows date on it', out='MissingTomorrow_Part1.mp4', scare=8, punch=1, card=dict(big='FOR PART 2', like='LIKE if you saw the clock'), lines=[
 ('poster', 'n', "There's a missing poster with my face on it. But I'm not missing.", .15, []),
 ('date', 'n', 'It says I disappear tomorrow.', .30, []),
 ('hoodie', 'n', "In the picture, I'm wearing a red hoodie. I don't own a red hoodie.", .20, []),
 ('call', 'n', 'So I called the number at the bottom.', .40, []),
 ('mom', 'm', 'Hello? Did you find him?', .30, []),
 ('voice', 'n', 'That was my mom. And she was crying.', .30, []),
 ('kitchen', 'n', 'But my mom was in the kitchen, making dinner. Smiling at me.', .45, []),
 ('sub', 'n', 'Subscribe for part two. And check the clock behind her.', 0)]),
2: dict(title='two of my moms and only one of them eats', out='MissingTomorrow_Part2.mp4', scare=18, punch=1, card=dict(big='FOR PART 3', like='LIKE if you know who is real'), lines=[
 ('two', 'n', 'I have two moms. One is on the phone. One is in my kitchen.', .15, []),
 ('year', 'm', "Baby? You've been gone for a year.", .30, []),
 ('clock', 'n', 'Then I looked at the clock. Four twelve. It was four twelve when I got home.', .20, []),
 ('all', 'n', "Every clock in my house says four twelve.", .25, []),
 ('eat', 'n', 'And I have never seen my mom eat.', .30, []),
 ('gift', 'f', 'I got you a present, sweetie.', .35, []),
 ('red', 'n', 'It was a red hoodie.', .50, []),
 ('sub', 'n', "Subscribe for part three. And don't put it on.", 0)]),
3: dict(title='the phone is ringing under my floor', out='MissingTomorrow_Part3.mp4', scare=28, punch=1, card=dict(big='FOR THE ENDING', like="LIKE if you'd open it"), lines=[
 ('ring', 'n', 'I called my real mom again. And I heard it ringing under my floor.', .20, []),
 ('base', 'n', "We don't have a basement. But there was a door.", .25, []),
 ('street', 'n', 'So I looked outside. All my neighbors were standing still.', .20, []),
 ('facing', 'n', 'Every one of them was facing my house.', .30, []),
 ('dont', 'f', "Sweetie, that door isn't for you.", .30, []),
 ('knock', 'n', 'Then somebody knocked from the other side.', .50, []),
 ('real', 'm', "It's me, baby. Open it.", .35, []),
 ('sub', 'n', 'Subscribe for the ending. Which mom would you trust?', 0)]),
4: dict(title='ok so i was the missing kid', out='MissingTomorrow_Part4.mp4', scare=38, punch=1, card=dict(big='FOR A NEW SERIES', like='LIKE if you guessed it'), lines=[
 ('trust', 'n', 'Two moms are calling me. If I pick wrong, I never go home.', .15, []),
 ('ask', 'n', 'So I asked them both one question. What did I have for breakfast?', .25, []),
 ('panc', 'f', 'Pancakes, sweetie. Your favorite.', .25, []),
 ('nothing', 'm', "Nothing. You were mad at me. I'm so sorry.", .35, []),
 ('open', 'n', 'So I opened the door.', .30, []),
 ('home', 'n', 'And there was my street. My real one. My mom was standing under a thousand posters.', .30, []),
 ('ok', 'n', 'I was the missing kid. And now I was home.', .35, []),
 ('new', 'n', 'But this morning, there was a new poster. It says, come back, sweetie.', .55, []),
 ('sub', 'n', 'Subscribe for the next series. And check your clocks.', 0)]),
}
