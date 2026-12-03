import { type Bank, long, mcq, short } from "../build";

const UNSEEN = [
  mcq("While reading an unseen passage, the main idea is usually found in", ["the last word", "the title and opening/closing lines", "the longest sentence", "the punctuation"], 1, ["Writers state or sum up the main idea at the start or end."], "basic"),
  short("Read: 'The old banyan tree gave shade to travellers for a hundred years.' Give a word from the line that means 'people on a journey' and suggest a title.", ["'Travellers' means people on a journey.", "Title: 'The Generous Banyan' (any title showing the tree's kindness)."], "moderate"),
  long("How should you answer inference (reading-between-the-lines) questions in an unseen poem?", ["Read the poem twice; note the speaker, mood and images.", "Ask what the poet suggests but does not say directly.", "Support each answer with a word or line from the poem.", "Write in complete sentences in your own words."]),
];

/** English — one Basic, one Moderate and one Hard question per unit/chapter. */
export const ENGLISH_6: Bank = {
  "Nouns, Pronouns and Articles": [
    short("Identify the nouns and pronouns: 'Riya gave her book to Aman because he had lost his.'", ["Nouns: Riya, book, Aman.", "Pronouns: her, he, his."], "moderate"),
    long("Fill in a/an/the and explain each: ___ sun rises in ___ east. I saw ___ elephant and ___ unicorn in ___ story.", ["The sun, the east — unique things take 'the'.", "an elephant — vowel sound.", "a unicorn — 'u' sounds like 'yoo' (consonant sound).", "the story — a particular story already known."]),
  ],
  "Adjectives and Degrees of Comparison": [
    short("Pick out the adjectives: 'The tall boy wore a bright red shirt.'", ["Adjectives describe nouns.", "tall (boy), bright, red (shirt)."], "moderate"),
    mcq("Choose the correct form: This is the ___ day of the year.", ["hot", "hotter", "hottest", "most hot"], 2, ["Comparing one day with all others → superlative 'hottest'."], "basic"),
    long("Rewrite using the comparative degree: 'No other boy in the class is as tall as Arjun.'", ["The sentence says Arjun is the tallest.", "Comparative form compares him with all others: taller than any other boy.", "Answer: Arjun is taller than any other boy in the class."]),
  ],
  "Verbs and Simple Tenses": [
    short("Identify the main and helping verbs: 'She has finished her homework.'", ["Helping verb: has.", "Main verb: finished."], "moderate"),
    mcq("Yesterday we ___ a movie.", ["watch", "watched", "will watch", "watching"], 1, ["'Yesterday' → simple past."], "basic"),
    long("Change the sentence into past and future tense: 'Meera plays the flute.'", ["Present: Meera plays the flute.", "Past: Meera played the flute.", "Future: Meera will play the flute."]),
  ],
  "Paragraph Writing": [
    mcq("A paragraph should focus on", ["many unrelated ideas", "one main idea", "only examples", "only the conclusion"], 1, ["One paragraph = one central idea."], "basic"),
    long("Write a paragraph (60–80 words) on 'My Favourite Festival' — give the outline you would follow.", ["Topic sentence: name the festival and why you love it.", "When and how it is celebrated — decorations, food, clothes.", "What you do with family and friends.", "Concluding sentence: what the festival teaches or how it makes you feel."]),
  ],
  "Notice and Message Writing": [
    mcq("The word limit for a school notice is usually", ["10 words", "about 50 words", "300 words", "no limit"], 1, ["Notices are short — about 50 words."], "basic"),
    long("Write a message for your mother: her friend called to say the kitty party is shifted to Sunday at 4 pm at her house.", ["Heading: MESSAGE, date and time.", "Mummy, Mrs Sharma called. The kitty party has been shifted to Sunday at 4 pm at her house. She asked you to confirm.", "Sign off with your name.", "Keep it short (≈ 50 words), in a box."]),
  ],
  "Unseen Passage and Poem": UNSEEN,
};

export const ENGLISH_7: Bank = {
  "Tenses: Present, Past and Future": [
    short("Correct the error: 'I have seen him yesterday.'", ["Present perfect cannot be used with a past time ('yesterday').", "Correct: I saw him yesterday."], "moderate"),
    long("Fill in the correct tense: When I ___ (reach) the station, the train ___ (leave) already.", ["The train left before I reached — earlier past action → past perfect.", "My arrival → simple past.", "Answer: When I reached the station, the train had left already."]),
  ],
  "Subject–Verb Agreement": [
    mcq("The bunch of keys ___ on the table.", ["are", "is", "were", "have"], 1, ["The subject is 'bunch' (singular)."], "basic"),
    short("Choose: 'Mathematics (is/are) my favourite subject.'", ["Subjects ending in -s like mathematics are singular.", "Answer: Mathematics is my favourite subject."], "moderate"),
    long("Explain the agreement in: 'The teacher, along with her students, (is/are) going on a trip.'", ["Phrases like 'along with', 'as well as' do not change the subject.", "The real subject is 'The teacher' (singular).", "Answer: The teacher, along with her students, is going on a trip."]),
  ],
  "Prepositions and Conjunctions": [
    short("Fill in: The cat jumped ___ the wall. I have lived here ___ 2019.", ["over — movement across the top.", "since — a point of time."], "moderate"),
    mcq("He is good ___ painting.", ["in", "at", "on", "for"], 1, ["'Good at' is the correct pairing."], "basic"),
    long("Join using suitable conjunctions: (a) It was raining. We went out. (b) Work hard. You will fail.", ["(a) Contrast → although/but: Although it was raining, we went out.", "(b) Condition → unless/or: Work hard or you will fail. / Unless you work hard, you will fail."]),
  ],
  "Informal Letter and Diary Entry": [
    mcq("An informal letter ends with", ["Yours faithfully", "Yours lovingly / affectionately", "Yours obediently", "Sincerely, the Principal"], 1, ["Informal letters use warm closings."], "basic"),
    short("List the format of a diary entry.", ["Date, day and time at the top.", "'Dear Diary' (optional), personal feelings in first person.", "Your name/initials at the end."], "moderate"),
    long("Write the outline of a letter to your friend describing your visit to a hill station.", ["Your address and date; Dear ___.", "Opening: hope you are well; I recently visited Shimla.", "Body: journey, places seen, weather, food, best moment.", "Closing: invite friend to come along next time; Yours lovingly, name."]),
  ],
  "Story Writing": [
    mcq("A good story must have", ["only dialogues", "a beginning, middle and end", "no characters", "no title"], 1, ["A clear structure keeps the reader interested."], "basic"),
    long("Complete the story from this beginning: 'The power went off just as Anu reached the last page of the mystery novel…' (outline).", ["Set the scene: dark room, sounds outside, Anu's curiosity.", "Rising action: a strange noise; she investigates with a torch.", "Climax: discovers the 'ghost' is her little brother playing a prank.", "Ending: lights return; she reads the last page — the mystery is solved too. Title: 'The Last Page'."]),
  ],
  "Unseen Passage and Poem": UNSEEN,
};

export const ENGLISH_8: Bank = {
  "Active and Passive Voice": [
    mcq("Passive of 'She is writing a letter' is", ["A letter is written by her", "A letter is being written by her", "A letter was written by her", "A letter has been written"], 1, ["Present continuous passive: is/are being + past participle."], "basic"),
    long("Change into passive: (a) Who broke the window? (b) Close the door.", ["(a) Questions with 'who' → 'By whom': By whom was the window broken?", "(b) Imperative → 'Let … be …': Let the door be closed.", "Note how the helping verb changes with tense."]),
  ],
  "Reported Speech": [
    mcq("He said, \"I will come.\" → He said that he ___ come.", ["will", "would", "shall", "can"], 1, ["'Will' changes to 'would' in reported speech."], "basic"),
    long("Report: She said to me, \"Are you coming to the party tonight?\"", ["Yes/no question → 'asked' + if/whether.", "'You' → 'I'; 'are coming' → 'was coming'; 'tonight' → 'that night'.", "Answer: She asked me if I was coming to the party that night."]),
  ],
  "Modals and Clauses": [
    short("Use a modal to give advice: You look tired. You ___ rest.", ["Advice is given with 'should'.", "Answer: You should rest."], "moderate"),
    mcq("___ I come in, madam?", ["Must", "May", "Should", "Would"], 1, ["'May' asks for permission politely."], "basic"),
    long("Identify the clause type: (a) I know that he is honest. (b) The boy who won is my cousin. (c) We stayed indoors because it rained.", ["(a) 'that he is honest' — noun clause (object of 'know').", "(b) 'who won' — adjective (relative) clause describing 'boy'.", "(c) 'because it rained' — adverb clause of reason."]),
  ],
  "Formal Letter and Notice": [
    mcq("A formal letter to the Principal ends with", ["Your loving son", "Yours obediently / sincerely", "Cheers", "With love"], 1, ["Formal closings are polite and impersonal."], "basic"),
    long("Write the outline of a letter to the editor about stray animals on roads.", ["Sender's address, date, The Editor, newspaper address.", "Subject: Menace of stray animals on city roads.", "Body: problem, accidents and traffic jams, suggestions (shelters, municipal action).", "Request publication; Yours truly, name."]),
  ],
  "Article and Report Writing": [
    mcq("A report is written in the", ["future tense", "past tense", "imperative mood", "question form"], 1, ["Reports describe events that have happened."], "basic"),
    long("Write a report outline on your school's Annual Sports Day.", ["Heading and by-line (By: Name, Sports Captain).", "What, when, where, who: chief guest, date, venue.", "Events, winners, highlights (march past, relay).", "Conclusion: prize distribution and vote of thanks."]),
  ],
  "Unseen Passage and Poem": UNSEEN,
};

export const ENGLISH_9: Bank = {
  "Tenses and Modals": [
    mcq("The Sun ___ in the east.", ["rise", "rises", "rose", "is rising"], 1, ["Universal truth → simple present.", "Singular subject → rises."], "basic"),
    short("Fill in: She ___ (study) for three hours when the guests arrived.", ["Action continuing up to a past point → past perfect continuous.", "Answer: She had been studying for three hours when the guests arrived."], "moderate"),
    long("Use suitable modals: (a) You ___ wear a helmet (law). (b) It ___ rain today (possibility). (c) ___ you help me, please? (polite request)", ["(a) must — obligation by law.", "(b) may/might — possibility.", "(c) Could/Would — polite request."]),
  ],
  "Determiners and Subject–Verb Concord": [
    mcq("There is ___ milk left in the jug.", ["a few", "little", "many", "several"], 1, ["'Milk' is uncountable; 'little' = not much."], "basic"),
    long("Correct the errors: 'Each students have their own locker and a few of the lockers is broken.'", ["'Each' takes a singular noun and verb: Each student has.", "'A few of the lockers' is plural: are broken.", "Corrected: Each student has his/her own locker and a few of the lockers are broken."]),
  ],
  "Reported Speech: Commands, Requests and Questions": [
    mcq("He said to me, \"Please help me.\" → He ___ me to help him.", ["told", "requested", "asked whether", "said"], 1, ["Polite requests use 'requested'."], "basic"),
    long("Report: The doctor said to the patient, \"Don't eat oily food and take this medicine twice a day.\"", ["Command → advised/told + to-infinitive; negative → not to.", "Join the two commands with 'and'.", "Answer: The doctor advised the patient not to eat oily food and to take that medicine twice a day."]),
  ],
  "Editing and Omission": [
    mcq("Find the error: 'She don't like coffee.'", ["She", "don't", "like", "coffee"], 1, ["Third-person singular needs 'doesn't'."], "basic"),
    short("Insert the missing word: 'He is one the best players in the team.'", ["'one' must be followed by 'of' before 'the best'.", "Correct: He is one of the best players in the team."], "moderate"),
    long("Edit the passage (one error per line): 'Yesterday I go to market. / I buyed some fruits / and a apple was rotten.'", ["go → went (past time 'yesterday').", "buyed → bought (irregular verb).", "a apple → an apple (vowel sound).", "Write the incorrect and correct word for each line."]),
  ],
  "Descriptive Paragraph (Person, Place, Event)": [
    mcq("A descriptive paragraph should appeal to the", ["senses", "only numbers", "grammar rules", "title only"], 0, ["Use sight, sound, smell, touch and taste details."], "basic"),
    long("Describe a crowded railway station in about 100 words — list the sensory details you would include.", ["Sight: people rushing, coolies in red, display boards.", "Sound: announcements, whistles, vendors calling 'chai'.", "Smell: tea, food stalls, diesel.", "Feeling: heat, jostling crowds; end with your impression of the place."]),
  ],
  "Story Writing": [
    mcq("The turning point of a story is the", ["introduction", "climax", "title", "moral only"], 1, ["Climax = highest tension or turning point."], "basic"),
    short("Give two ways to make story characters come alive.", ["Show actions and dialogue rather than just telling.", "Describe feelings and reactions."], "moderate"),
    long("Write a story outline with the title 'An Unexpected Friend'.", ["Beginning: a lonely new student in a new school.", "Middle: a stray dog follows her daily; she shares her lunch.", "Climax: the dog alerts people when she falls during a storm.", "End: classmates admire her bond; she makes friends. Moral: kindness returns."]),
  ],
  "Formal and Informal Letters": [
    mcq("Which goes in a formal letter but not an informal one?", ["Date", "Subject line", "Salutation", "Body"], 1, ["Formal letters have a subject line."], "basic"),
    short("What tone should a complaint letter have?", ["Polite but firm.", "Facts stated clearly with a request for action."], "moderate"),
    long("Write the outline of a letter to the Municipal Commissioner about water-logging in your area.", ["Sender's address, date, receiver's address.", "Subject: Water-logging in Sector 5 after rains.", "Body: problem, health risks (mosquitoes), traffic, request drainage repair.", "Yours faithfully, name."]),
  ],
  "Discursive and Case-based Passages": [
    mcq("A discursive passage mainly", ["tells a story", "discusses an issue from different sides", "gives a recipe", "lists dates"], 1, ["It presents arguments and views."], "basic"),
    short("How do you answer a case-based question using data in a passage?", ["Locate the figures or facts mentioned.", "Use them directly to support your answer."], "moderate"),
    long("For a passage on 'Should mobile phones be allowed in schools?', how would you identify the writer's view and arguments?", ["Look for opinion words (should, must, I believe).", "List points for: emergencies, learning apps.", "List points against: distraction, cyberbullying.", "The conclusion usually shows the writer's final stand."]),
  ],
};

export const ENGLISH_10: Bank = {
  "A Letter to God": [
    mcq("Lencho compared the raindrops to", ["pearls", "new coins", "diamonds", "stars"], 1, ["Big drops — 'new coins'; small — 'five cents'."], "basic"),
    long("What is ironic about the ending of 'A Letter to God'?", ["The postmaster and staff collected money to keep Lencho's faith.", "Lencho got 70 pesos, not 100.", "He thought post office employees stole the rest — calling them 'a bunch of crooks'.", "The people who helped him were the ones he suspected."]),
  ],
  "Nelson Mandela: Long Walk to Freedom": [
    mcq("Mandela became South Africa's first black President in", ["1990", "1994", "1999", "1984"], 1, ["Inauguration on 10 May 1994."], "basic"),
    long("How did Mandela's idea of freedom change over time?", ["As a boy, freedom meant running in fields and swimming.", "As a young man, it meant earning a living, marrying.", "Then he realised his people were not free.", "Freedom became freedom for all — oppressor and oppressed alike."]),
  ],
  "Two Stories about Flying": [
    mcq("The young seagull flew for the first time because", ["his father pushed him", "he was hungry and dived for food", "it was windy", "his brother taught him"], 1, ["Hunger made him dive towards the fish his mother held."], "basic"),
    short("What did the black aeroplane do in the second story?", ["Guided the lost pilot through the storm.", "Disappeared mysteriously after he landed."], "moderate"),
    long("What common theme connects the two stories?", ["Overcoming fear: the seagull's first flight, the pilot's storm.", "Help comes when needed (mother, mysterious plane).", "Courage grows through experience.", "Both end with success after a difficult moment."]),
  ],
  "From the Diary of Anne Frank": [
    mcq("Anne called her diary", ["Margot", "Kitty", "Peter", "Lies"], 1, ["She named it Kitty."], "basic"),
    short("Why did Anne feel she needed a diary?", ["She had no true friend to confide in.", "Paper has more patience than people."], "moderate"),
    long("How did Anne respond to Mr Keesing's punishment essays?", ["First 'An Incorrigible Chatterbox' — argued talking is inherited.", "Then 'Incurable Chatterbox'.", "Then a poem 'Quack, Quack, Quack, said Mistress Chatterbox'.", "Mr Keesing laughed and stopped punishing her — her wit won."]),
  ],
  "Glimpses of India": [
    mcq("Coorg is in", ["Kerala", "Karnataka", "Assam", "Goa"], 1, ["Kodagu district, Karnataka."], "basic"),
    short("Who were the baker's family in Goa and why were they important?", ["Paders — traditional bakers.", "Their bread was part of festivals and daily life."], "moderate"),
    long("What picture of India's diversity do the three parts of 'Glimpses of India' give?", ["Goa: Portuguese-influenced bread culture.", "Coorg: martial Kodavus, coffee, rivers, wildlife.", "Assam: tea history and plantations.", "Together they show varied cultures, landscapes and traditions."]),
  ],
  "Mijbil the Otter": [
    mcq("Mijbil was brought from", ["Africa", "Iraq (Basra)", "Scotland", "India"], 1, ["Maxwell got him near Basra, Iraq."], "basic"),
    short("How did Mijbil travel to London?", ["In a box on the aeroplane.", "He escaped and caused a commotion in the plane."], "moderate"),
    long("Describe Maxwell's bond with Mijbil.", ["Mijbil was initially aloof but soon became playful and affectionate.", "Loved water — played in the bath.", "Invented games with a rubber ball.", "Maxwell cared for him patiently, showing deep human–animal friendship."]),
  ],
  "Madam Rides the Bus": [
    mcq("Valli saved money for her bus ride for", ["a week", "many months", "one day", "a year"], 1, ["She saved coins over months."], "basic"),
    short("Why did Valli not want to see the cow again on the way back?", ["The young cow she laughed at earlier was dead on the road.", "It made her sad and thoughtful."], "moderate"),
    long("What does Valli's journey teach about growing up?", ["Curiosity and planning — she saved and researched.", "Independence — travelled alone.", "Confidence — handled adults' teasing.", "Encounter with death brought sudden maturity."]),
  ],
  "The Sermon at Benares": [
    mcq("Kisa Gotami was asked to bring mustard seeds from a house where", ["there was wealth", "no one had died", "a child lived", "the Buddha stayed"], 1, ["No such house existed."], "basic"),
    short("What does Buddha mean by 'the world is afflicted with death and decay'?", ["Everyone who is born must die.", "The wise accept this and do not grieve endlessly."], "moderate"),
    long("How did Kisa Gotami's search change her understanding of grief?", ["She went from house to house for mustard seeds.", "Every family had lost someone.", "She realised death is universal and selfish grief is useless.", "She accepted the truth and found peace, as Buddha intended."]),
  ],
  "The Proposal": [
    mcq("Lomov and Natalya first quarrel over", ["a dog", "Oxen Meadows", "money", "a horse"], 1, ["Both claim the meadows."], "basic"),
    short("Why does Lomov want to marry Natalya?", ["He is 35 and wants a settled life.", "She is a good housekeeper and not bad-looking."], "moderate"),
    long("How is 'The Proposal' a satire on marriage among the rich?", ["Marriage is seen as a property deal.", "Characters quarrel over petty things — land, dogs.", "Chubukov is eager to marry off his daughter.", "Chekhov mocks greed and pride of the landed class."]),
  ],
  "A Triumph of Surgery": [
    mcq("Tricki was a", ["cat", "dog", "horse", "parrot"], 1, ["Mrs Pumphrey's pet dog."], "basic"),
    short("What was wrong with Tricki?", ["He was overfed and got no exercise.", "Became lethargic and ill."], "moderate"),
    long("Why does Dr Herriot call Tricki's recovery a 'triumph of surgery'?", ["He did no surgery — only diet and exercise.", "The title is ironic.", "Tricki recovered with proper care.", "The lesson: pampering is not love."]),
  ],
  "The Thief's Story": [
    mcq("Anil taught Hari to", ["steal", "read and write", "cook only", "swim"], 1, ["Also to cook and do sums."], "basic"),
    short("Why did Hari return the money?", ["He realised education could give him a better life.", "Anil's trust touched him."], "moderate"),
    long("How does Anil's trust transform Hari?", ["Anil knew Hari stole but did not shame him.", "He gave him a ₹50 note next day as wages.", "Hari's guilt and wish to learn grew.", "Trust brought out goodness in him."]),
  ],
  "The Midnight Visitor": [
    mcq("Ausable was a", ["thief", "secret agent", "policeman", "writer"], 1, ["A fat secret agent."], "basic"),
    short("What was the 'balcony' trick?", ["Ausable claimed police were coming and there was a balcony.", "Max jumped out of the window and fell."], "moderate"),
    long("How does Ausable outwit Max using presence of mind?", ["Invents a balcony that doesn't exist.", "Pretends the knock is the police.", "Max panics and jumps out of the window.", "Ausable keeps the document safe without a fight."]),
  ],
  "A Question of Trust": [
    mcq("Horace Danby stole to buy", ["a car", "rare books", "a house", "jewels"], 1, ["Rare and expensive books."], "basic"),
    short("How was Horace tricked?", ["A young woman pretended to be the house owner.", "She got him to open the safe."], "moderate"),
    long("Why is the story titled 'A Question of Trust'?", ["Horace trusted the woman, believing she was the owner.", "He was himself a thief.", "She was a better thief and fooled him.", "Ironic: a thief learns there's no honour among thieves."]),
  ],
  "Footprints without Feet": [
    mcq("Griffin was a", ["teacher", "scientist", "thief", "doctor"], 1, ["Brilliant but lawless scientist."], "basic"),
    short("How did Griffin become invisible?", ["He swallowed rare drugs.", "His body became as transparent as glass."], "moderate"),
    long("Why could Griffin not use his invisibility for good? Give examples of his actions.", ["He was a lawless man who used it for selfish ends.", "Set fire to his landlord's house.", "Robbed a shop and stole clothes from a theatrical company.", "Attacked Mrs Hall and the constable; he ended as a fugitive."]),
  ],
  "The Making of a Scientist": [
    mcq("Richard Ebright's first interest was in", ["rockets", "butterflies", "plants", "chemistry"], 1, ["Collected butterflies."], "basic"),
    short("What was Ebright's discovery about the monarch butterfly?", ["Found the role of the gold spots on pupae.", "They produce a hormone needed for development."], "moderate"),
    long("What qualities make a good scientist, according to the story?", ["Curiosity and a first-rate mind.", "Hard work and persistence.", "Competitive spirit (science fairs).", "Support from mother and mentors."]),
  ],
  "The Necklace": [
    mcq("Matilda borrowed a necklace from", ["Mrs Pumphrey", "Mrs Forestier", "her mother", "a jeweller"], 1, ["Her friend Mrs Forestier."], "basic"),
    short("How did the Loisels repay the debt?", ["Borrowed money for a new necklace.", "Worked hard for ten years to repay."], "moderate"),
    long("What is the irony at the end of 'The Necklace'?", ["The lost necklace was fake, worth 500 francs.", "The Loisels spent ten years repaying 36,000 francs.", "Matilda's pride and vanity ruined her life.", "Honesty early would have saved them."]),
  ],
  Bholi: [
    mcq("Bholi's real name was", ["Radha", "Sulekha", "Mangla", "Champa"], 1, ["Sulekha."], "basic"),
    short("Why did Bholi refuse to marry Bishamber?", ["He demanded dowry of ₹5,000.", "She saw his greed."], "moderate"),
    long("How did education change Bholi?", ["She was a stammering, neglected child.", "Her teacher gave her confidence.", "She refused a greedy groom and spoke clearly.", "She chose to serve her parents and teach in the school."]),
  ],
  "Tenses, Modals, Reported Speech, Determiners": [
    mcq("___ apple a day keeps the doctor away.", ["A", "An", "The", "Some"], 1, ["'Apple' begins with a vowel sound → 'An'."], "basic"),
    short("Report: The teacher said, \"The Earth revolves around the Sun.\"", ["Universal truths keep the present tense.", "Answer: The teacher said that the Earth revolves around the Sun."], "moderate"),
    long("Fill in with correct determiners and modals: '___ (Few/A few) students passed, so the teacher ___ (must/may) revise the chapter.'", ["'Few' = hardly any — negative sense fits if results were poor.", "Need for revision suggests obligation → 'must'.", "Answer: Few students passed, so the teacher must revise the chapter."]),
  ],
  "Formal Letter (Complaint / Order / Enquiry)": [
    mcq("A letter placing an order should include", ["only greetings", "list of items with quantity and delivery details", "a story", "your diary entry"], 1, ["Clear item list, quantity, mode of payment, delivery date."], "basic"),
    short("Write the subject line for a complaint about a defective mixer-grinder.", ["Subject: Complaint regarding defective mixer-grinder (Invoice No. ___).", "Be specific and concise."], "moderate"),
    long("Outline a letter of enquiry to a coaching institute about summer computer courses.", ["Sender's address, date, receiver's address.", "Subject: Enquiry about summer computer courses.", "Ask about courses, duration, fees, timings, certificates.", "Request a prospectus; Yours faithfully."]),
  ],
  "Analytical Paragraph (Chart / Graph Based)": [
    mcq("An analytical paragraph should mainly", ["give personal opinions", "describe trends using data", "tell a story", "copy the chart title"], 1, ["Use figures to describe trends and comparisons."], "basic"),
    long("A bar graph shows students' favourite sports: cricket 45%, football 25%, badminton 20%, others 10%. Write the key sentences.", ["Introduction: the graph shows sport preferences of students.", "Cricket leads with 45%, nearly half the students.", "Football (25%) and badminton (20%) follow.", "Only 10% prefer others; conclusion: cricket dominates."]),
  ],
};
