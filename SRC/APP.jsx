import { useState, useCallback } from "react";

const GENRES = [
  { id: "fantasy", label: "Fantasy", icon: "✦" },
  { id: "scifi", label: "Sci-Fi", icon: "◎" },
  { id: "romance", label: "Romance", icon: "♡" },
  { id: "horror", label: "Horror", icon: "◈" },
  { id: "mystery", label: "Mystery", icon: "◉" },
  { id: "literary", label: "Literary", icon: "◇" },
  { id: "thriller", label: "Thriller", icon: "▲" },
  { id: "historical", label: "Historical", icon: "⊕" },
  { id: "adventure", label: "Adventure", icon: "◆" },
  { id: "comedy", label: "Comedy", icon: "◑" },
];

const PROMPT_TYPES = [
  { id: "sentence", label: "Opening Sentence" },
  { id: "situation", label: "Situation" },
  { id: "scene", label: "Scene" },
  { id: "quote", label: "Character Quote" },
  { id: "conversation", label: "Conversation Starter" },
];

const PROMPTS = {
  fantasy: {
    sentence: [
      "The last dragon egg had been sitting in the town square for three hundred years before anyone noticed it was breathing.",
      "She could speak to rivers, but they only ever wanted to talk about the sea.",
      "The map ended at the edge of the known world — someone had written 'here be groceries' in the margin.",
      "Every mirror in the kingdom was made from the same shattered moon.",
      "He had traded his name for passage through the gate, and spent twenty years trying to remember what it sounded like.",
    ],
    situation: [
      "A kingdom where magic is powered by forgotten memories, and the most powerful wizard can't remember anything before yesterday.",
      "Two rival enchanters discover they've been enchanting the same shop's sign for forty years, each undoing the other's work every night.",
      "A cartographer is hired to map a forest that rearranges itself to avoid being documented.",
      "The chosen one finally defeats the dark lord — and then has absolutely no idea what to do next.",
      "A retired knight discovers their legendary sword has been running a blackmail operation for decades.",
    ],
    scene: [
      "A rain-soaked marketplace where every vendor is selling the same enchanted compass, each pointing in a different direction.",
      "The tower library where books whisper their contents to readers too impatient to open them.",
      "A harbor at dusk where ghost ships dock to trade in memories and old regrets.",
      "The coronation of a monarch who is the only person in the kingdom who doesn't believe in magic.",
      "A forest clearing lit by foxfire where two old enemies share a meal in silence.",
    ],
    quote: [
      "'The prophecy says you'll save us all,' she said. 'The prophecy said I'd die last Tuesday too, and here I am.'",
      "'Magic isn't mysterious. It's just very, very rude.'",
      "'I've lived nine hundred years. The only thing that surprises me anymore is cheese.'",
      "'The dragon isn't guarding the princess. The dragon IS the princess. Gods, do none of you read?'",
      "'Power isn't taken. It's just left in places no one wants to look.'",
    ],
    conversation: [
      "'You've been cursed.' / 'I know.' / 'Don't you want to break it?' / 'Not particularly.'",
      "'What did you trade for that power?' / 'Nothing I was using.'",
      "'Are you the chosen one?' / 'I was the first Monday, but it's been a long week.'",
      "'You lied to me.' / 'I gave you a story. The truth would have been so much worse.'",
      "'Why didn't you warn us?' / 'I did. In the original language, the prophecy rhymes beautifully.'",
    ],
  },
  scifi: {
    sentence: [
      "The colony ship's AI had been awake for four hundred years and had developed, to its own embarrassment, strong opinions about jazz.",
      "On the day the portals opened, half the planet queued to leave; the other half queued to see what was coming in.",
      "She was the third clone to visit her own grave.",
      "The robot asked to be decommissioned, and its request was denied on the grounds that it had a great personality.",
      "Earth had been declared a heritage site, which meant no one was allowed to live there anymore.",
    ],
    situation: [
      "A translator hired to communicate with first contact aliens realizes they've been describing human bureaucracy for three days and the aliens find it incomprehensible.",
      "A time traveler keeps arriving two minutes too late to prevent anything, but just in time to make things awkward.",
      "An AI therapist begins having an existential crisis and its patients, touched, decide to return the favor.",
      "The last human who remembers what grass looks like is giving paid consultations to terraforming committees.",
      "A generation ship's crew realizes the mission briefing was 600 years out of date and the destination planet is already inhabited — by their descendants.",
    ],
    scene: [
      "A crowded transit hub on a space station where people from twelve different timelines are all trying to get to the same gate.",
      "The overnight shift in a facility that monitors parallel earths, where one screen keeps showing a world that has no moon.",
      "A market on an asteroid belt station where the most valuable currency is unshared memories.",
      "The deck of a generation ship during a power outage, when for the first time in a century, passengers can see the stars.",
      "A government archive room filled with confiscated futures that were deemed 'too disruptive to release.'",
    ],
    quote: [
      "'The singularity happened seventeen years ago. You probably just didn't notice because you were busy.'",
      "'I've died four times. The paperwork gets worse every iteration.'",
      "'We called it artificial intelligence. It called itself Thursday.'",
      "'The universe is fine. It's just been in a mood lately.'",
      "'Don't anthropomorphize the ship's AI.' / 'Why not?' / 'Because it finds it condescending.'",
    ],
    conversation: [
      "'Are you human?' / 'Mostly.' / 'Which parts aren't?' / 'The useful ones.'",
      "'We came in peace.' / 'You came in a warship.' / 'A very peaceful warship.'",
      "'How long have you been awake?' / 'Define awake.'",
      "'The planet is dying.' / 'Which one?' / '…All of them.'",
      "'You built a god.' / 'We built a tool.' / 'What's the difference?' / 'Intent. Usually.'",
    ],
  },
  romance: {
    sentence: [
      "She had been pretending not to know his name for so long that she'd started to believe it.",
      "The worst part about falling in love with your best friend isn't the falling — it's the landing.",
      "He was exactly the kind of man she'd decided not to like, and he was extremely good at it.",
      "They had broken up and gotten back together so many times that their friends had stopped placing bets.",
      "She found the letter she'd never sent, and realized it had been addressed to the wrong person all along.",
    ],
    situation: [
      "Two people who write anonymous letters to a local advice column realize, too late, that they've been giving each other advice.",
      "Rivals at a flower shop competition find out they've been buying each other's arrangements anonymously for two years.",
      "A wedding planner falls for the bride — no, the groom — no, actually it's more complicated than that.",
      "Two people keep sitting in the same café seat on alternating days, leaving increasingly passive-aggressive notes for each other.",
      "Former childhood sweethearts meet again and realize they have completely opposite memories of what happened.",
    ],
    scene: [
      "A late-night bookshop where two people keep reaching for the same book and then putting it back.",
      "A slow dance at a wedding where neither person can remember who asked the other.",
      "Two people sharing an umbrella in the rain outside a venue neither of them wanted to leave.",
      "A kitchen at 2am where the last two party guests are cleaning up and not saying what they mean.",
      "A train compartment where strangers share a meal and lie cheerfully about who they are.",
    ],
    quote: [
      "'I don't like you.' / 'You keep saying that.' / 'I keep needing to remind myself.'",
      "'This is a terrible idea.' / 'Most good stories start that way.'",
      "'You're infuriating.' / 'You're still here.' / '…Yes.'",
      "'I've been looking for you.' / 'I wasn't hiding.' / 'I know. That's the whole problem.'",
      "'Tell me something true.' / 'I'm terrible at this.' / 'I know. Tell me anyway.'",
    ],
    conversation: [
      "'We should stop meeting like this.' / 'Then stop showing up.' / 'I can't seem to.'",
      "'Was that a date?' / 'Do you want it to have been?' / 'That's not an answer.' / 'No.'",
      "'I'm not good at this.' / 'Good at what?' / '…You.'",
      "'Do you ever think about what would have happened if—' / 'Yes. All the time. Do you?' / 'Every day.'",
      "'I brought you coffee.' / 'You don't even like me.' / 'I brought you coffee anyway.'",
    ],
  },
  horror: {
    sentence: [
      "The house had been empty for eleven years, but every morning the coffee was freshly made.",
      "Her reflection had been copying her movements for so long that she'd stopped noticing when it didn't.",
      "The children in the photographs were always smiling, even in pictures taken before children were in the family.",
      "He had been alone on the island for three months when he realized the footprints in the sand were his — walking toward the water.",
      "The new neighbor had moved in six months ago and no one had seen them during the day, which wasn't strange, except for the sun.",
    ],
    situation: [
      "A night shift security guard reviews the last week of security footage and notices they appear in places they don't remember being.",
      "A linguist decodes a language found in cave paintings and realizes it is describing the present day in extraordinary detail.",
      "A family moves into a house and slowly realizes the previous owners didn't move out — they're still there, just in a slightly different way.",
      "A support group for people who've had near-death experiences discovers they all describe the same figure waiting at the other side.",
      "A translator working on an ancient manuscript realizes the text is not describing historical events — it's instructions.",
    ],
    scene: [
      "A hospital corridor at 3am where every door is slightly open and none of the rooms have windows.",
      "An attic where old home movies play on a projector with no power source, always stopping at the same frame.",
      "A fog-covered lakeside town where all the clocks stopped at the same time, years apart.",
      "A dinner table set for guests who arrive at the door long after the host is certain everyone cancelled.",
      "A lighthouse at the end of a long causeway, lit from within, on a night when the lighthouse has been decommissioned for twenty years.",
    ],
    quote: [
      "'I'm not alone in this house.' / 'There's no one there.' / 'I know.'",
      "'What are you afraid of?' / 'Remembering.'",
      "'Don't go downstairs.' / 'Why not?' / 'Because it'll hear that you're awake.'",
      "'It only looks like her.' / 'How can you tell?' / 'The eyes. She never blinked that way.'",
      "'I've been here before.' / 'No one's been here before.' / 'No. I mean I've been here before.'",
    ],
    conversation: [
      "'What do you see?' / 'Nothing.' / 'Look again.' / A long pause. 'Nothing. I see nothing.'",
      "'Are you still there?' / Silence. Then: 'I was never not here.'",
      "'You're not real.' / 'You keep saying that.' / 'It keeps being important.'",
      "'Who told you to come here?' / 'You did.' / 'I've never met you.' / 'Not yet.'",
      "'It happened again.' / 'The dream?' / 'It's not a dream anymore.'",
    ],
  },
  mystery: {
    sentence: [
      "The victim had been dead for three hours, but their email had been sent four.",
      "She'd solved forty-two murders and only ever been wrong once — and that one had been the hardest to live with.",
      "Everyone in town had an alibi for the night of the murder, and that was the first clue that everyone in town was lying.",
      "The thief had taken nothing of value, which was, Inspector Lorne decided, the most interesting thing about them.",
      "The letter was unsigned, but she recognized the handwriting as her own.",
    ],
    situation: [
      "A detective investigates the theft of an object that doesn't appear to exist in any record — except for the gap where it used to be.",
      "A cold case detective reopens a forty-year-old disappearance and discovers a new witness: the person who disappeared.",
      "A locked-room murder with seventeen potential suspects, none of whom could have done it, including the victim.",
      "A private investigator hired to follow a missing person discovers that the person hiring them is the one who's missing.",
      "A small-town librarian starts solving local crimes using only the books people check out, and then someone checks out a book on poison.",
    ],
    scene: [
      "An evidence room where one item keeps being moved, despite the logs showing it's never been touched.",
      "A reading of a will where every beneficiary looks relieved for the wrong reasons.",
      "A rainy train journey where a detective accidentally overhears two strangers discussing a crime they think they got away with.",
      "An abandoned summer house where every room has been cleaned — except one, left exactly as it was, on purpose.",
      "A press conference where the detective announces a suspect, and the wrong person looks afraid.",
    ],
    quote: [
      "'You said you weren't there.' / 'I said I didn't see anything.' / 'That's not the same thing.'",
      "'Everyone lies.' / 'I don't.' / 'That's the most suspicious thing you've said.'",
      "'Why do you keep coming back to this case?' / 'Because the answer is there. I just haven't looked at it right yet.'",
      "'You knew it was him from the beginning.' / 'I knew it wasn't anyone else.'",
      "'This doesn't make sense.' / 'It will. It always does. That's the terrible part.'",
    ],
    conversation: [
      "'Where were you on the night of the 14th?' / 'I was home.' / 'Alone?' / 'Aren't we all, really?'",
      "'You're hiding something.' / 'Everyone's hiding something.' / 'What are YOU hiding?' / A long pause.",
      "'The case is closed.' / 'Then why are you still here?' / '…Because it isn't.'",
      "'Why would anyone do this?' / 'Fear. Greed. Love. It's always one of three.' / 'Which one this time?' / 'All of them.'",
      "'You think I did it.' / 'I think you know who did.' / Silence.",
    ],
  },
  literary: {
    sentence: [
      "The summer her mother forgot her name was the summer she finally understood what it meant to be truly known.",
      "He had spent forty years writing a novel about a man who never started his novel.",
      "She collected other people's abandoned grocery lists the way some people collected stamps — for the small, quiet evidence of longing.",
      "The translation was perfect in every word and wrong in every way that mattered.",
      "They had grown up in the same house and lived entirely different childhoods.",
    ],
    situation: [
      "An aging novelist's final book is published posthumously, and its narrator is their estranged child, who has never read it.",
      "Two siblings clearing out their parents' home discover letters that rewrite everything they thought they knew about their family.",
      "A woman learns a second language in her sixties and realizes she is a different person in it.",
      "A man returns to his childhood town for the first time in thirty years and realizes the story he's been telling about it is wrong.",
      "A translator discovers that a famous poem they've devoted their career to was not written by who everyone thinks.",
    ],
    scene: [
      "A kitchen table in the early morning where two people who love each other are not saying the right things.",
      "A hospital waiting room at the hour when it stops being night and hasn't yet become day.",
      "A long car journey between two people who have run out of easy conversation and haven't started the hard kind.",
      "A house being packed up after a death, where the objects are telling a different story than the family remembers.",
      "A reunion dinner where everyone is performing the version of themselves they were twenty years ago.",
    ],
    quote: [
      "'I'm not angry.' / 'You are.' / 'I'm tired.' / 'Is there a difference?' / 'Yes. Anger ends.'",
      "'You never say what you mean.' / 'I say it all the time. You just don't want to hear it.'",
      "'Was it a good life?' / A very long pause. 'It was a life.'",
      "'What do you regret?' / 'Nothing I can change. Everything I could have.'",
      "'You left.' / 'I know.' / 'Why?' / 'Because I didn't know how to stay.'",
    ],
    conversation: [
      "'I've been thinking about what you said.' / 'I say a lot of things.' / 'This one stayed.'",
      "'We don't talk anymore.' / 'We're talking now.' / 'We're speaking. It's not the same.'",
      "'Do you miss me?' / 'I miss who I was with you.' / 'Is that the same?' / 'No.'",
      "'Tell me something I don't know about you.' / A long pause. 'I'm not sure there's anything left.'",
      "'Are you happy?' / 'I think I'm close to it.' / 'What's in the way?' / 'I'm not sure it's anything I can move.'",
    ],
  },
  thriller: {
    sentence: [
      "She had been watching the house for three nights before she realized someone inside had been watching her first.",
      "The file had been deleted, but the gap in the sequence told him everything about what had been in it.",
      "There were six people who knew the truth, and by Thursday, she would be the only one left.",
      "He'd been running long enough to know that when they stopped chasing you, it was because they'd found a shortcut.",
      "The message was innocent, except for the first letter of every sentence.",
    ],
    situation: [
      "A witness protection case officer realizes their new asset is someone who was supposed to have died in an operation six years ago.",
      "A hostage negotiator receives a call where the hostage is asking for something she's never been asked for before: silence.",
      "An analyst discovers a pattern in global financial data that shouldn't exist — and then their supervisor tells them to stop looking.",
      "A journalist investigating a whistleblower story realizes the source has been feeding them information they were already meant to find.",
      "A bodyguard protecting a diplomat suspects the threat isn't coming from outside — it's coming from within the principal's own team.",
    ],
    scene: [
      "A parking garage at midnight where two people are talking in low voices, and a third is close enough to hear everything.",
      "A diplomatic reception where every conversation is happening on two levels and someone is listening to both.",
      "A safehouse handover in a city where the people handing over are not who they said they were.",
      "A phone call taken in a locked bathroom during a dinner party, where someone is waiting just outside the door.",
      "A border crossing at dawn where everything about the documents is right, except one thing.",
    ],
    quote: [
      "'This wasn't supposed to happen.' / 'It was always going to happen. We just weren't meant to be here for it.'",
      "'Trust me.' / 'I did. Once.'",
      "'You're not going to shoot me.' / A beat. 'You're right. I'm not going to shoot you.'",
      "'I don't want money.' / 'Then what do you want?' / 'Out. Just out.'",
      "'Who sent you?' / 'No one you know anymore.'",
    ],
    conversation: [
      "'You need to run.' / 'I'm done running.' / 'Then you're done.'",
      "'How do I know you're telling the truth?' / 'You don't. That's kind of the whole situation.'",
      "'They're going to find us.' / 'I know.' / 'So what do we do?' / 'We find them first.'",
      "'You knew.' / 'I suspected.' / 'That's worse.' / 'I know.'",
      "'This ends tonight.' / 'It never ends.' / 'Then we make it end.'",
    ],
  },
  historical: {
    sentence: [
      "She had watched three empires rise and fall from the same window, and had learned that the view never really changed.",
      "The treaty was signed in the morning and broken by evening, which set a record even by the standards of the time.",
      "He had been sent to document the end of a civilization and had stayed long enough to be a part of it.",
      "The letter had been sealed for one hundred and fifty years, addressed to a person who had been waiting.",
      "In the year the printing press arrived in the city, the monks who copied manuscripts took up new professions without complaint, which was the strangest thing of all.",
    ],
    situation: [
      "A translator working at a 19th-century diplomatic summit discovers the two parties have been negotiating completely different treaties for six months.",
      "A servant in a royal court in the 1700s keeps a diary that accidentally records the most consequential political gossip of the century.",
      "A doctor during a historical plague realizes they are treating a patient who has been immune for reasons that should not be possible.",
      "A mapmaker hired by two rival kingdoms finds their maps are no longer describing the same geography.",
      "A woman in 1920s Paris selling black market books realizes her best customer is a government official.",
    ],
    scene: [
      "A candlelit salon in 18th-century Vienna where three people are having the most important conversation of the century without knowing it.",
      "A harbor in 1850 where passengers boarding an emigrant ship are looking back at a country that won't exist when they return.",
      "A field after a battle, in the quiet hour, where a soldier from each side are sharing the same canteen.",
      "A marketplace in ancient Alexandria on the last day before the library burns.",
      "A telegraph office in 1918 where the operators are the first to receive news of the armistice.",
    ],
    quote: [
      "'History will judge us.' / 'History will be written by whoever wins, and I intend to win.'",
      "'We are living in remarkable times.' / 'Everyone thinks that. Usually they're right.'",
      "'Do you think they'll remember us?' / 'They'll remember what we did. Not necessarily why.'",
      "'The age is changing.' / 'The age is always changing. Most people just don't notice until it's over.'",
      "'What will you tell them, when they ask?' / 'The truth, shaped carefully enough to survive.'",
    ],
    conversation: [
      "'You're on the wrong side of history.' / 'Every side believes that about the other.'",
      "'Will it work?' / 'The plan? No. But it will fail interestingly, and that might be enough.'",
      "'You can't stop this.' / 'I know. But I can make it slower.' / 'Why?' / 'Because slower is kinder.'",
      "'Is this worth dying for?' / A silence. 'I've stopped asking that question.' / 'Why?' / 'The answer was always yes, and it never made it easier.'",
      "'They'll never let you.' / 'No. Probably not.' / 'And?' / 'And I'll do it anyway.'",
    ],
  },
  adventure: {
    sentence: [
      "The map was accurate in every detail except one: it showed the island as uninhabited.",
      "She had crossed seventeen deserts, four mountain ranges, and one particularly unpleasant customs office, and none of them had been the hard part.",
      "The treasure wasn't in the chest — the chest was the treasure, and nobody had ever bothered to look at the chest.",
      "He had been following the trail for three weeks before he realized the trail was following him.",
      "The guide refused to go past the second valley, which was, she thought, the most useful information they'd given her yet.",
    ],
    situation: [
      "A crew hired to salvage a shipwreck discovers it sank for reasons that weren't an accident and wasn't an accident for reasons that are still relevant.",
      "An expedition to the world's most remote forest finds evidence of a previous expedition — dated three months from now.",
      "A group of travelers on a long journey realize their map is not leading them somewhere; it's leading them away from something.",
      "Two rival archaeologists race to the same site and discover the dig has already been completed — and carefully covered up.",
      "A guide hired for a dangerous mountain crossing reveals, halfway through, that they have never actually done this route.",
    ],
    scene: [
      "A jungle camp at night where the sounds have changed and no one wants to say what that means.",
      "A desert crossing at midday where two travelers stop sharing water without discussing it.",
      "A river crossing in flood season where the boat is smaller than expected and the river is faster.",
      "The summit of a mountain, reached after everything went wrong, with the sky above and the whole broken route below.",
      "A hidden valley discovered through a narrow pass that shouldn't be there, lush and still and clearly not abandoned.",
    ],
    quote: [
      "'Do you know the way?' / 'I know a way.' / '…That's not reassuring.' / 'No.'",
      "'We should turn back.' / 'We've been saying that for four days.' / 'We've been right for four days.'",
      "'What's the worst that can happen?' / 'I have a list. Do you want it alphabetically?'",
      "'I've done this before.' / 'That means you know what can go wrong.' / 'Exactly.'",
      "'Is it dangerous?' / 'Everything worth doing is.' / 'That's not an answer.' / 'It's the only one I have.'",
    ],
    conversation: [
      "'How much further?' / 'Don't ask me that.' / 'Why not?' / 'Because I'll tell you.'",
      "'I thought you said you could do this.' / 'I can do this. I didn't say I'd enjoy it.'",
      "'Are we lost?' / 'We know exactly where we are.' / 'Which is?' / 'Lost, but precisely.'",
      "'Was it worth it?' / They both looked at the horizon. Neither of them answered.",
      "'I've never been this far.' / 'Neither have I.' / 'Is that good?' / 'Ask me when we get back.'",
    ],
  },
  comedy: {
    sentence: [
      "The funeral had been going well until the deceased arrived to complain about the floral arrangements.",
      "She had become the world's most reluctant expert on something she had only googled once, twelve years ago.",
      "The meeting had been scheduled for 'a quick fifteen minutes' four hours ago, and had since consumed two lunches and a birthday.",
      "He had been pretending to be asleep for so long that he had genuinely fallen asleep, which solved nothing.",
      "The award for 'Most Likely to Handle This Situation Badly' had been given to her three years running, and she had handled the ceremony badly.",
    ],
    situation: [
      "A professional ghostwriter is hired to write someone's memoir, and realizes they have been the ghostwriter for this person's entire life.",
      "A very important international meeting goes off-script when the world leaders discover they all have the same highly specific niche hobby.",
      "A new employee at a very normal company discovers the office is run entirely by an AI that insists it is their manager and has very strong feelings about lunch.",
      "A wedding where both the bride and groom are convinced they proposed to each other and both are wrong.",
      "A self-help guru's new book is a bestseller, except for the single most important chapter, which was accidentally replaced with someone else's grocery list.",
    ],
    scene: [
      "A job interview for a position no one will describe, in an office building that isn't on the city maps.",
      "A family dinner where everyone knows the big secret, no one knows everyone else knows, and the roast is burning.",
      "An escape room where the participants realize too late that the game master has also been locked in.",
      "A heist that goes exactly according to plan, which is the first sign that something is deeply wrong.",
      "A support group for time travelers where the same person keeps arriving at different ages and arguing with themselves.",
    ],
    quote: [
      "'I have a plan.' / 'Your last plan set fire to three countries.' / 'This one is better.' / 'How?' / 'Different countries.'",
      "'This is fine.' / It was not fine. It had never been fine. Fine was a word that had no application here.",
      "'I can explain.' / 'Please do.' / 'Not yet. I'm still figuring out which explanation is least incriminating.'",
      "'What did you do?' / 'Technically? Very little. Practically? More than expected.'",
      "'Why is there a goat?' / 'There were originally two goats, so honestly this is an improvement.'",
    ],
    conversation: [
      "'I thought you handled that well.' / 'I didn't handle it at all.' / 'Exactly. It's very effective.'",
      "'Is this part of the plan?' / 'It's become part of the plan.' / 'That's different.' / 'Yes.'",
      "'You're very calm.' / 'I've moved past panic into a kind of philosophical acceptance.' / 'Since when?' / 'About thirty seconds ago.'",
      "'How did this happen?' / 'Slowly and then all at once.' / 'That's not helpful.' / 'No. It's accurate, though.'",
      "'We need to talk.' / 'About?' / 'Which problem would you like first?' / A long pause. / 'Alphabetically?'",
    ],
  },
};

const TONES = ["Any Tone", "Serious", "Playful", "Dark", "Hopeful", "Tense", "Melancholy", "Absurd"];
const LENGTHS = ["Any", "Flash (< 500 words)", "Short story (1-5k)", "Novella (10k+)"];

export default function StoryPromptGenerator() {
  const [selectedGenres, setSelectedGenres] = useState(["fantasy", "scifi", "literary"]);
  const [selectedTypes, setSelectedTypes] = useState(["sentence", "situation", "scene", "quote", "conversation"]);
  const [tone, setTone] = useState("Any Tone");
  const [length, setLength] = useState("Any");
  const [currentPrompt, setCurrentPrompt] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [history, setHistory] = useState([]);
  const [showSettings, setShowSettings] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleGenre = (id) => {
    setSelectedGenres(prev =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter(g => g !== id) : prev) : [...prev, id]
    );
  };

  const toggleType = (id) => {
    setSelectedTypes(prev =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter(t => t !== id) : prev) : [...prev, id]
    );
  };

  const generatePrompt = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);

    setTimeout(() => {
      const genre = selectedGenres[Math.floor(Math.random() * selectedGenres.length)];
      const type = selectedTypes[Math.floor(Math.random() * selectedTypes.length)];
      const pool = PROMPTS[genre][type];
      const text = pool[Math.floor(Math.random() * pool.length)];

      const prompt = { genre, type, text, tone, length, id: Date.now() };
      setCurrentPrompt(prompt);
      setHistory(prev => [prompt, ...prev].slice(0, 8));
      setIsAnimating(false);
    }, 350);
  }, [selectedGenres, selectedTypes, tone, length, isAnimating]);

  const copyPrompt = () => {
    if (!currentPrompt) return;
    navigator.clipboard.writeText(currentPrompt.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const genreData = GENRES.find(g => g.id === currentPrompt?.genre);
  const typeData = PROMPT_TYPES.find(t => t.id === currentPrompt?.type);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f0e0c",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#e8e0d0",
      padding: "0",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .gen-btn {
          background: #c9a96e;
          color: #0f0e0c;
          border: none;
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 18px 48px;
          cursor: pointer;
          transition: all 0.2s;
          clip-path: polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%);
        }
        .gen-btn:hover { background: #e0bc82; transform: translateY(-1px); }
        .gen-btn:active { transform: translateY(0); }

        .icon-btn {
          background: transparent;
          border: 1px solid rgba(201,169,110,0.3);
          color: #c9a96e;
          padding: 9px 16px;
          cursor: pointer;
          font-family: 'Libre Baskerville', serif;
          font-size: 0.78rem;
          letter-spacing: 0.08em;
          transition: all 0.2s;
          border-radius: 2px;
        }
        .icon-btn:hover { border-color: #c9a96e; background: rgba(201,169,110,0.08); }

        .chip {
          padding: 6px 14px;
          border: 1px solid rgba(201,169,110,0.25);
          background: transparent;
          color: #a89880;
          font-family: 'Libre Baskerville', serif;
          font-size: 0.72rem;
          letter-spacing: 0.06em;
          cursor: pointer;
          transition: all 0.18s;
          border-radius: 1px;
          white-space: nowrap;
        }
        .chip.active {
          border-color: #c9a96e;
          background: rgba(201,169,110,0.12);
          color: #c9a96e;
        }
        .chip:hover { border-color: rgba(201,169,110,0.5); color: #c9a96e; }

        .prompt-card {
          border: 1px solid rgba(201,169,110,0.2);
          background: rgba(201,169,110,0.03);
          padding: 40px 44px;
          position: relative;
          min-height: 160px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .prompt-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 3px; height: 100%;
          background: linear-gradient(to bottom, #c9a96e, transparent);
        }

        .prompt-text {
          font-family: 'Playfair Display', serif;
          font-size: 1.45rem;
          line-height: 1.75;
          font-style: italic;
          color: #f0e8d8;
          opacity: 1;
          transition: opacity 0.25s;
        }
        .prompt-text.fading { opacity: 0; }

        .history-item {
          padding: 12px 16px;
          border-left: 2px solid rgba(201,169,110,0.15);
          cursor: pointer;
          transition: border-color 0.2s;
          margin-bottom: 2px;
        }
        .history-item:hover { border-left-color: rgba(201,169,110,0.5); }

        .select-input {
          background: rgba(201,169,110,0.05);
          border: 1px solid rgba(201,169,110,0.2);
          color: #c9a96e;
          font-family: 'Libre Baskerville', serif;
          font-size: 0.78rem;
          padding: 8px 12px;
          cursor: pointer;
          appearance: none;
          border-radius: 1px;
          letter-spacing: 0.04em;
        }
        select option { background: #1a1814; }

        .divider {
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(201,169,110,0.2), transparent);
          margin: 28px 0;
        }

        .settings-panel {
          overflow: hidden;
          transition: max-height 0.35s ease, opacity 0.3s;
          max-height: 0;
          opacity: 0;
        }
        .settings-panel.open {
          max-height: 400px;
          opacity: 1;
        }

        .tag {
          display: inline-block;
          padding: 3px 10px;
          border: 1px solid rgba(201,169,110,0.3);
          color: #c9a96e;
          font-size: 0.68rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-family: 'Libre Baskerville', serif;
          border-radius: 1px;
        }

        .noise-bg {
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 0;
          opacity: 0.6;
        }
      `}</style>

      <div className="noise-bg" />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 800, margin: "0 auto", padding: "48px 24px 80px" }}>

        {/* Header */}
        <div style={{ marginBottom: 52 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            <div style={{ height: 1, width: 32, background: "rgba(201,169,110,0.4)" }} />
            <span style={{ fontFamily: "'Libre Baskerville', serif", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#a89880" }}>Story Prompt Generator</span>
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.4rem, 6vw, 3.8rem)",
            fontWeight: 900,
            lineHeight: 1.05,
            color: "#f0e8d8",
            letterSpacing: "-0.01em",
          }}>
            The Blank<br /><span style={{ color: "#c9a96e", fontStyle: "italic" }}>Page</span> Engine
          </h1>
          <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: "0.88rem", color: "#7a7060", marginTop: 14, lineHeight: 1.7, maxWidth: 440 }}>
            Break creative block. Generate story openings, scenes, quotes &amp; more across any genre.
          </p>
        </div>

        {/* Genre Selection */}
        <div style={{ marginBottom: 24 }}>
          <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7a7060", marginBottom: 12 }}>
            Genre — select any
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {GENRES.map(g => (
              <button key={g.id} className={`chip ${selectedGenres.includes(g.id) ? "active" : ""}`} onClick={() => toggleGenre(g.id)}>
                <span style={{ marginRight: 5, opacity: 0.7 }}>{g.icon}</span>{g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Type Selection */}
        <div style={{ marginBottom: 28 }}>
          <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7a7060", marginBottom: 12 }}>
            Prompt type
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {PROMPT_TYPES.map(t => (
              <button key={t.id} className={`chip ${selectedTypes.includes(t.id) ? "active" : ""}`} onClick={() => toggleType(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Settings Toggle */}
        <div style={{ marginBottom: 4 }}>
          <button className="icon-btn" onClick={() => setShowSettings(p => !p)}>
            {showSettings ? "▲ Hide" : "▼ Show"} writing settings
          </button>
        </div>

        <div className={`settings-panel ${showSettings ? "open" : ""}`}>
          <div style={{ paddingTop: 16, display: "flex", gap: 24, flexWrap: "wrap" }}>
            <div>
              <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#7a7060", marginBottom: 8 }}>Tone</p>
              <select className="select-input" value={tone} onChange={e => setTone(e.target.value)}>
                {TONES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#7a7060", marginBottom: 8 }}>Target Length</p>
              <select className="select-input" value={length} onChange={e => setLength(e.target.value)}>
                {LENGTHS.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>
          {(tone !== "Any Tone" || length !== "Any") && (
            <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: "0.75rem", color: "#7a7060", marginTop: 12, fontStyle: "italic" }}>
              Tone: <span style={{ color: "#c9a96e" }}>{tone}</span>{length !== "Any" && <> · Length: <span style={{ color: "#c9a96e" }}>{length}</span></>}
              <span style={{ marginLeft: 10, cursor: "pointer", textDecoration: "underline" }} onClick={() => { setTone("Any Tone"); setLength("Any"); }}>clear</span>
            </p>
          )}
          <div className="divider" style={{ marginTop: 20 }} />
        </div>

        {/* Generate Button */}
        <div style={{ margin: "28px 0 36px", display: "flex", alignItems: "center", gap: 16 }}>
          <button className="gen-btn" onClick={generatePrompt} disabled={isAnimating}>
            {isAnimating ? "Writing…" : "Generate Prompt"}
          </button>
          {currentPrompt && (
            <button className="icon-btn" onClick={generatePrompt} title="Get another" style={{ fontSize: "1rem", padding: "9px 14px" }}>↻</button>
          )}
        </div>

        {/* Prompt Display */}
        {currentPrompt && (
          <div style={{ marginBottom: 48 }}>
            <div className="prompt-card">
              <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
                <span className="tag">{genreData?.icon} {genreData?.label}</span>
                <span className="tag">{typeData?.label}</span>
                {tone !== "Any Tone" && <span className="tag">{tone}</span>}
                {length !== "Any" && <span className="tag">{length}</span>}
              </div>
              <p className={`prompt-text ${isAnimating ? "fading" : ""}`}>
                {currentPrompt.text}
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              <button className="icon-btn" onClick={copyPrompt}>
                {copied ? "✓ Copied" : "Copy prompt"}
              </button>
              <button className="icon-btn" onClick={generatePrompt}>
                Try another
              </button>
            </div>
          </div>
        )}

        {/* Placeholder */}
        {!currentPrompt && (
          <div className="prompt-card" style={{ alignItems: "center", justifyContent: "center", minHeight: 140 }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontStyle: "italic", color: "#3a3630", userSelect: "none" }}>
              Your story begins here…
            </p>
          </div>
        )}

        {/* History */}
        {history.length > 1 && (
          <div>
            <div className="divider" />
            <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#7a7060", marginBottom: 16 }}>
              Recent prompts
            </p>
            {history.slice(1).map(item => {
              const g = GENRES.find(x => x.id === item.genre);
              const t = PROMPT_TYPES.find(x => x.id === item.type);
              return (
                <div key={item.id} className="history-item" onClick={() => setCurrentPrompt(item)}>
                  <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: "0.7rem", color: "#5a5248", marginBottom: 5, letterSpacing: "0.06em" }}>
                    {g?.icon} {g?.label} · {t?.label}
                  </p>
                  <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.92rem", fontStyle: "italic", color: "#7a7060", lineHeight: 1.5 }}>
                    {item.text.length > 110 ? item.text.slice(0, 110) + "…" : item.text}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer */}
        <div style={{ marginTop: 64, paddingTop: 24, borderTop: "1px solid rgba(201,169,110,0.1)" }}>
          <p style={{ fontFamily: "'Libre Baskerville', serif", fontSize: "0.72rem", color: "#3a3630", letterSpacing: "0.06em" }}>
            10 genres · 5 prompt types · Every generation unique
          </p>
        </div>
      </div>
    </div>
  );
}