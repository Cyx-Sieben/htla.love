// Edit these names, dates, letters and stories before gifting the site.
// Use YYYY-MM-DD for the anniversary. Name tokens inside strings update automatically.
window.GIFT = {
her: "[HER NAME]", me: "[MY NAME]", anniversary: "", spotifyClientId: "",
messages: `I saved you the sunny seat in my daydream today. Come sit with me a minute.
If today feels like too much, give me the heavy end. We can carry it slowly.
I love the little pause before you tell me something funny. I'm already smiling by then.
You can show up sleepy, quiet and halfway through a thought. I'll be glad you came.
[HER NAME], I hope something tiny and ridiculous makes you laugh today. Tell me about it later.
I'm proud of the things you did that nobody thought to clap for.
If all you have left today is enough energy to get under a blanket, I'll tuck in the corners.
I would still pick your company on the most ordinary Tuesday.
You can change your mind. I'll move my chair and meet you where you are.
Sometimes I remember your smile in the middle of doing absolutely nothing. It improves the nothing considerably.
There is room beside me for every version of your day.
I miss you in small practical ways, like seeing two empty seats and wanting both.
You don't have to find the perfect words. A sleepy hello is plenty.
I love how you notice when someone needs a little extra kindness.
Take the long way home if the sky looks pretty. I want you to have that sky.
I'm sending you the kind of hug where neither person checks the time.
Something can go badly and you can still be doing your best. I see how much you care.
If I could put my hand through this envelope, it would be holding yours.
A little note from [MY NAME], who remains extremely fond of you, even before breakfast.
I hope you eat something you actually enjoy today, down to the last bite.
I like hearing the whole story, including the side story you think is taking too long.
No need to be brave for me tonight. Come as you are.
When you doubt your progress, I remember how far you've walked. I'm proud of those feet.
One of my favourite places is the quiet after we've both finished laughing.
I love you today a little more than yesterday. Apparently my heart keeps finding extra pockets.
When the world asks for a quick answer, you're allowed to take a sip of water first.
I want to know about your boring days too. They belong to the person I love.
I'd happily spend an afternoon beside you doing two entirely different things.
Some days I wish I could fold the distance between us like a paper map.
There's no score to keep with me. You've already got my heart.
The thought of you arriving makes waiting feel a little warmer.
When you have ten things to do, you may begin with putting your feet on the floor.
I like the way your face lights up before you tell me good news.
I have a soft spot for your thoughtful silences. Take as long as you need.
If your plans got tangled, we'll sit down and loosen one knot together.
Somewhere in my future is a cup of tea going cold because I'm listening to you.
Give your shoulders permission to come down a little. Imagine my hand resting there.
You can bring me a problem before you know what to call it.
I think choosing rest was a kind thing you did for someone I love.
[HER NAME], if I had a spare pocket of sunshine, I'd slip it into your tote.
I don't need a highlight reel. Tell me what you saw out the window.
I'll keep you company through the untidy middle of things.
There is a very specific laugh of yours that I wish I could keep in a little music box.
I hope you get five quiet minutes that belong completely to you today.
I love how seriously you take the people you care about. I see you doing it.
Today can be a fresh page even if yesterday ended in the middle of a sentence.
If the next step feels big, squeeze my imaginary hand. We'll count to three together.
Your sleepy voice is one of my favourite sounds in the world.
You are allowed a good moment in a difficult week. Let it stay awhile.
I would lend you my eyes for a minute so you could see how lovely you look just being yourself.
I keep thinking of little things to show you. My whole day has bookmarks.
You can tell me the same worry twice. I'll listen twice.
There is something wonderfully yours about how you tell a story. I would recognise it anywhere.
Rest your head here, love. I have nowhere else I need to be in this letter.
I like making plans with you, even when the entire plan is buying snacks.
Nothing you have to finish today makes you any more deserving of love than you already are.
I'm cheering for the small choice you made to look after yourself.
I hope tonight your pillow is cool and your thoughts have somewhere soft to land.
My favourite part of saying goodnight is knowing I get to love you again tomorrow.
When we next sit side by side, I want an extra minute before either of us gets up.
I made this little home so even on a busy day you can find a piece of me waiting.
If today was a wash, we'll hang it on the line and start again after it's dry.
I love you with your glasses slipping down and three unfinished thoughts on the go.
Just in case you forgot between breakfast and now, I'm very glad it's you.`.split("\n"),
hugs: ["There you are. I've missed the weight of your head on my shoulder.", "Stay right here for one more squeeze, love.", "I wish this little pixel hug could reach your side of the screen.", "Found you. Now let me hold you until your shoulders soften.", "I miss you so much that even my little sprite leaned in first.", "Here is the hug I've been saving all day."],
reassurances: ["I'll sit with you through this minute.", "You can breathe at your own pace, love.", "There's room to set one thing down.", "We can take tonight one small piece at a time."],
papers: ["Pastel notebook","Starry night","Cherry blossoms","Cozy café","Sea lions","Sleepy cats","Cloud garden","Lavender gingham"],
reasons: ["You make ordinary errands feel like little dates.", "You listen for the part of a story that matters to someone.", "You laugh with your whole face.", "You make room for people to be themselves.", "I can sit quietly beside you and feel understood."],
openWhen: {"You're sad":"I wish I could bring a blanket and sit on the floor beside you. You can tell me the story or just borrow my sleeve.","You're anxious":"Put both feet somewhere comfortable. Tell me one tiny thing you can see. We can stay with that one thing for a moment.","You can't sleep":"Pretend we're listening to rain on a little tin roof. I'll take the first watch while you get comfortable.","You miss me":"I keep a place for you in all my ordinary plans. Next time I see you, I'm collecting a very long hug.","You need a laugh":"Two sea lions tried to write you a love letter. They got as far as the seal of approval.","You feel disappointed in yourself":"I can love you through a mistake. You have so much room to try again, and I'll be here for that part too."},
moods: {"☀️":"I'm glad there's light in your day. Save me a little story about it.","🌤️":"An ordinary day with you in it sounds good to me.","🌧️":"Come under my imaginary umbrella. There's room.","🌙":"You can be tired here, love. Put your bag down."},
goodnight:"I'm turning the little lamp down now. If you wake, my love will still be here. Goodnight, sayang.",
secret:"Five little taps, and you found the note under the floorboards. In every house I imagine for myself, I leave a key for you.",

mazes: [
  [
    "#########",
    "#.......#",
    "#.###.#.#",
    "#...#.#.#",
    "###...#.#",
    "#...#...#",
    "#.#.###.#",
    "#.......#",
    "#########"
  ],
  [
    "#########",
    "#.......#",
    "#..##.###",
    "#...#.#.#",
    "###...#.#",
    "#...#...#",
    "#.#.###.#",
    "#.......#",
    "#########"
  ],
  [
    "#########",
    "#.......#",
    "####..#.#",
    "#...#.#.#",
    "###...#.#",
    "#...#...#",
    "#.#.###.#",
    "#.......#",
    "#########"
  ],
  [
    "#########",
    "#.......#",
    "#.#.#.#.#",
    "#.#.#.#.#",
    "###...#.#",
    "#...#...#",
    "#.#.###.#",
    "#.......#",
    "#########"
  ],
  [
    "#########",
    "#.......#",
    "#.###.#.#",
    "#...#.#.#",
    "###...#.#",
    "#.#.#...#",
    "#.#.###.#",
    "#.......#",
    "#########"
  ],
  [
    "#########",
    "#.......#",
    "#.#####.#",
    "#...#...#",
    "###...#.#",
    "#...#...#",
    "#.#.###.#",
    "#.......#",
    "#########"
  ],
  [
    "#########",
    "#.#.....#",
    "#.###.#.#",
    "#...#.#.#",
    "#.#...#.#",
    "#...#...#",
    "#.#.###.#",
    "#.......#",
    "#########"
  ],
  [
    "#########",
    "#.......#",
    "#.###.#.#",
    "#...#.#.#",
    "#.#...#.#",
    "#...#...#",
    "#.#.###.#",
    "#.#.....#",
    "#########"
  ],
  [
    "#########",
    "#.......#",
    "#.###.#.#",
    "#...#.#.#",
    "##....#.#",
    "#...##..#",
    "#.#.###.#",
    "#.......#",
    "#########"
  ],
  [
    "#########",
    "#.......#",
    "#.###.#.#",
    "#...#.#.#",
    "###.....#",
    "#...#...#",
    "#.#.###.#",
    "#...#...#",
    "#########"
  ]
],
stories: [
{"title":"The Platform for Staying Here","text":"At the end of a short railway line stood a station with two platforms. One was for going somewhere. The other had been built by mistake, years ago, on a side where there weren't any rails. Somebody had planted mint along its edge. Somebody else had brought a bench. In time a sign appeared above it, painted a careful green. Staying Here, it said.\n\nWe arrived carrying two oranges and a paper bag of warm buns. The station keeper was watering the mint with a blue enamel kettle. He lifted one hand to say hello. The kettle went on tipping a slender rope of water into the leaves. It made the sort of sound you could hear only when everything else agreed to be quiet for a moment.\n\nYou picked the end of the bench where one square of sunlight had slipped through the roof. I sat down beside you and began to peel an orange. The peel came away in a spiral almost to the bottom, where it broke into two small pieces. You laid the pieces on the paper bag and gave the orange peel creature two ears. We considered its face for a while. It looked very pleased with its afternoon.\n\nAcross the way, a train came quietly into the other platform. A woman got off carrying a box tied with string. Two men climbed on with their fishing rods wrapped in old towels. The conductor stood in the doorway until a man had finished kissing his baby's forehead. Then he tucked his watch back in his pocket. The train rolled out. The last window held a small hand waving at nobody in particular. We waved back.\n\nWe shared the first bun. A little sugar fell onto the bench and a black ant came to investigate. It walked all the way around a grain, as if measuring it for a new front room. You cupped your hand under your chin and watched. I liked that you could give one ant your whole attention. The sunlight moved from your knee to the edge of your shoe.\n\nAfter a while the station keeper came back. Would we mind holding the ladder while he changed the board? I held it and you passed him the little wooden letters. On the side for travelling, the names of towns fitted into narrow slots. On our side there was a single long slot. He arranged five letters, read them once, and climbed down. Later, said the board. It seemed a satisfactory answer to almost everything.\n\nWe stayed for the second orange. We stayed until the shadow of the kettle stretched halfway across the bricks. We stayed for the pleasure of getting up only when we felt like walking home. By then the small creature on our paper bag had grown quite fragrant. We put its peel in the compost pot beside the mint, where it could have an interesting second career.\n\nAt home you found a grain of sugar on your sleeve. You showed it to me like a souvenir from a very distant journey. I brushed it into my palm. Then we sat by our own open window, listening to a train somewhere beyond the roofs. There was nowhere else to get to. We had brought the lovely part home."},
{"title":"The Recipe on the Windowsill","text":"In a little kitchen above a shop that sold thread, there lived a baker who made one loaf each evening. She made it at the hour when the thread seller downstairs began putting the spools back in their drawers. Through the floor she could hear the wooden drawers closing one at a time. Blue, she imagined. Green. The soft grey of rain on a pavement. Then the front door bell would ring once and the street would settle down.\n\nOne evening she opened her recipe book and found a leaf between the pages. It was a real leaf, brown and thin and nearly the size of her thumb. Under it, on a slip of paper in her grandmother's writing, were the words: Leave enough room. That was all. There wasn't a quantity or a list of things to buy. She thought this was a curious sort of recipe and set it on the windowsill to think about later.\n\nInto a wide bowl went the flour. Into a little hollow in the middle went the water, still comfortably warm. She stirred it with her fingers, which was how her grandmother had done it. At first the dough clung to her hand like a rather needy mitten. Then it began to gather itself together. She tipped it onto the table and turned it over slowly, pressing and folding, pressing and folding, while the last small sounds rose up from the shop.\n\nThe thread seller came upstairs with a parcel. A customer had brought three pears from a garden outside town, and he could only eat two. Would she like the third? She cleared a place on the windowsill beside the note. The pear stood there with its stem bent to one side, as though it were trying to read what her grandmother had written. The baker cleared a little more space on the table and invited the thread seller to sit.\n\nWhile the dough rose beneath a clean cloth, they peeled the pear into a saucer. They remembered, between them, six different things a pear smelled like. Rain on dry earth was one. The inside of a wooden cupboard was another. The sixth thing was a pear, and they agreed that counted. They ate the slices slowly with their fingers. Outside, a bicycle went past with its lamp making a small yellow circle on the cobbles.\n\nWhen the baker uncovered the bowl, the dough filled it almost to the rim. She turned it into a tin and put it in the oven. The two of them washed the bowl, dried the saucer and found room on the shelf for both. Soon the kitchen smelled like a place that had been expecting them. She took the loaf out when its crust sounded hollow under her knuckle.\n\nBefore going downstairs, the thread seller cut two generous slices. One went on her plate and one on his. The baker found a pin and pinned the recipe above the windowsill. There was room for a pear there tomorrow, or a little jar of flowers, or nothing for a while. She left it empty for the night. Then she ate her warm bread by the window and watched the light come on downstairs."},
{"title":"Two Sea Lions and a Button","text":"A button washed up on the beach one morning, a little blue button with four neat holes. The smaller sea lion found it in an empty shell. She had been inspecting the shell because yesterday it had contained a very interesting shrimp. The shrimp had moved house during the night. In its place lay this round blue thing, glossy with seawater and exactly the colour of the sky just before it goes dark.\n\nShe carried it carefully to the flat rock where the other sea lion was resting. He opened one eye. He opened the other eye. Between them they had seen pieces of driftwood shaped like hats, strips of seaweed shaped like ribbons and one perfectly good red bucket. This was an entirely new sort of find. They touched noses over it and considered the matter in the serious way sea lions consider things on a warm morning.\n\nPerhaps it belonged to the sea. They pushed it to the water's edge. A wave came in with a polite little sigh, turned the button over and pushed it right back. Perhaps it belonged to the sand. They made a shallow hollow and laid it inside. The wind took a pinch of sand from beside it, dusted the blue surface, and went on along the shore. This didn't feel particularly conclusive either.\n\nNear noon the lighthouse keeper came down carrying her lunch in a cloth. She sat on the beach steps, where she could see the whole sweep of the bay. Her coat was the same blue as the button. Down its front ran a row of small blue circles, except for one place where there were only two pale threads. The smaller sea lion noticed the threads because they fluttered when the keeper opened her lunch.\n\nShe nudged the button across the sand. Her companion nudged it a little farther. It was slow work and the button had a habit of turning up on its edge and falling over. Nobody was in a hurry. The tide had a whole afternoon to come in. The keeper had a whole pear left to eat. They pushed it, rested their chins together, and pushed it again until it touched the lowest step.\n\nThe keeper looked down. She picked up the button, rubbed it on her sleeve and held it over the place where the threads were. It fitted exactly. She laughed so softly that the sea lions heard only the last little breath of it. Then she put the button in her pocket, finished her pear and went upstairs to find a needle and some blue thread.\n\nThat evening the light began its slow turn across the bay. The keeper came out in her mended coat and sat on the steps with her hands wrapped around a mug. On their flat rock the sea lions lay with one flipper across the other. Each time the lamp came round, a blue button winked for a moment on the steps. Each time it turned away, the first star winked above the sea. Soon both sea lions were asleep, warm from nose to tail, while the two small lights took turns keeping them company."},
{"title":"The Book of Borrowed Quiet","text":"The smallest library in town had a drawer in the bottom of the desk where people returned things they had found between the pages of books. There were bus tickets and pressed leaves and shopping lists. There was a photograph of someone's washing line on a bright windy day. Nobody knew whose washing line it was, but everyone who saw it agreed that it looked like an excellent day for drying sheets.\n\nOne rainy evening the librarian opened a returned book and a little square of paper slid into her lap. On it someone had written, The sound between the kettle switching off and the first cup being poured. She read it twice. It was a very particular sound, mostly the small tick of the cooling metal and the movement of somebody crossing the kitchen in slippers. She knew it as soon as she read it.\n\nInstead of putting the paper away, she laid it beside the desk lamp. A gentleman returning a book about bridges read it while she stamped his receipt. He asked for a pencil. On the back of the square he wrote, My dog turning three times on the rug before he lies down. He showed her what he had written, put on his hat and walked home in the rain under an umbrella large enough for two.\n\nBy the following Thursday there were seven squares. A girl with a bicycle had written about listening to her tyres on the path after the leaves were swept away. A woman from the bakery remembered the noise a clean sheet of paper made when she folded it around a loaf. On one square there was only a drawing of a cat looking through a window at another cat looking through a different window.\n\nThe librarian found a book with empty pages and a moss green cover. She pasted the squares inside, leaving plenty of space around each one. She called it The Book of Borrowed Quiet and made it a proper library card. The first person to borrow it was the postman. He took it home on Friday and brought it back on Monday with a little sketch of the view from his favourite doorstep stuck inside.\n\nWhen I brought you to that library it was nearly closing time. Rain was making little circles in a puddle outside the window. You took the green book to the chair nearest the desk lamp. I sat on the low footstool beside you. We read very slowly, turning a page only when both of us had finished with the picture it made inside our heads.\n\nBefore we left you asked for a square of paper and a pencil. You wrote something on it with your hand curved around the words so I couldn't see. You tucked it into the back of the book. The librarian smiled at us and closed the cover. We walked home beneath the same umbrella, listening to the rain find its way down one spoke and drip from the tip.\n\nA week later I went back on my own. I opened the book at the last page. Your square said, Somebody waiting for me to finish the page before they turn it. I sat there under the lamp for a while. Then I took the book home so we could read it again."},
{"title":"A Quilt for the Moon","text":"In the bedroom at the back of the house there was a square of moonlight on the floor. Every night it arrived somewhere slightly different. Sometimes it fell across the rug. Sometimes it climbed the foot of the bed. Once, when a cupboard door had been left open, it went all the way into the cupboard and lit up a row of old shoes as if they were important visitors waiting to be introduced.\n\nMina liked to sew in that room, at a little table under the window. She was making a quilt from the pieces of cloth left over from other things. There was a piece of yellow from the kitchen curtains, their colour mellowed by years of sun. There was a blue square from the good part of a shirt with worn elbows. There was a green piece that nobody could remember buying or wearing or seeing before.\n\nShe had meant to sew the pieces into a pattern, but every time she laid them out, one colour wanted to sit beside a different neighbour. The yellow looked lovely next to the blue. It looked lovely next to the green, too. She tried putting the colours in rows, then in wide stripes, then in small islands surrounded by white. Each arrangement was pleasant. Each one made her curious about the next.\n\nOn the evening the moonlight found the shoes, her sister came to stay. She put her bag on the bed and sat on the floor among the pieces of cloth. She recognised the blue shirt. Their father had worn it to the beach, where he had sat reading a newspaper upside down because a small child on the blanket beside him had wanted to read it the other way round.\n\nMina remembered the curtains. On hot afternoons they had billowed into the kitchen and tickled the back of anyone who happened to be standing at the sink. The sisters told each other everything they remembered about that kitchen. By the time they had remembered the chipped blue jug and the stool with one shorter leg, the square of moonlight had moved quietly out of the cupboard and onto the green piece of cloth.\n\nNeither sister could remember the green. After a while Mina said perhaps it could belong to this evening. It could be the colour of sitting on the floor with somebody who remembered the same curtains. Her sister laid the yellow on one side of it and the blue on the other. They left the pieces just as they had fallen and threaded two needles. Each worked from one end of the row toward the middle.\n\nThey sewed for three evenings. The quilt came out a little narrower at one end, which turned out to be exactly right for the armchair under the window. They tucked the narrow end around the cushion and spread the rest over their knees. There was enough to cover the toes of two people if they sat quite close.\n\nThat night the moonlight found the yellow square first. It travelled across the blue and rested for a while on the green. Mina set her sewing basket down. Her sister leaned her head against the back of the chair. By the time the moon reached the rug, they were both asleep beneath the small, uneven history they had sewn together."},
]};
// Flower stall and annual birthday card. Month uses January = 1.
window.GIFT.flowers = {
  types: {
    tulip: {name:"Tulip", color:"#dc829e"},
    daisy: {name:"Daisy", color:"#d5ad5e"},
    lavender: {name:"Lavender", color:"#9984bd"},
    poppy: {name:"Poppy", color:"#e18e80"}
  },
  wraps: {"Peach paper":"#eac19d","Lilac paper":"#cfbddf","Sky paper":"#b5d2de"},
  note: "For you, [HER NAME]. If we passed a flower stall on the way home, I would stop and wait while you chose every stem. I like seeing what catches your eye."
};
window.GIFT.birthday = {
  month:12, day:22, greeting:"Happy birthday, [HER NAME]!",
  letter:"If I were beside you right now, I would hold the cake steady while you made your wish, then save the corner with the most icing for you. I am so glad you were born. Whatever this next year brings, I want to hear the little stories along the way. I love you. Always."
};
