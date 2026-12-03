import { ch, long, mcq, part, short, tx } from "../build";
import { mh } from "./build";

const NOTE = "Organised by the skill areas of the Balbharati English activity sheet: reading, poetry, grammar, vocabulary and writing.";

/** Maharashtra State Board English (second language), Std 6–10. */
export const MH_ENGLISH = [
  mh(6, "english", "My English Book Six (Balbharati)", [
    ...part("Reading and Poetry", [
      ch("Reading Comprehension", [
        tx(short("What should you do first when you get an unseen passage?", ["Read the questions first.", "Then read the passage carefully and underline key words.", "Answer in your own words in complete sentences."], "basic")),
        mcq("A 'true or false' activity tests …", ["Spelling", "Understanding of facts in the passage", "Handwriting", "Grammar only"], 1, ["You check each statement against the passage."]),
        short("How do you find the main idea of a paragraph?", ["Look for the topic sentence, usually the first or last.", "Ask: what is the paragraph mostly about?"]),
        long("Write the steps to prepare a web/flow chart from a passage.", ["Identify the central idea and put it in the centre.", "Find supporting points from the passage.", "Arrange them in boxes around/after the centre.", "Use short phrases, not full sentences."]),
      ]),
      ch("Poetry Appreciation", [
        tx(short("What is rhyme scheme? Find it: 'The cat sat on the mat / It wore a little hat'.", ["The pattern of rhyming words at line ends.", "mat/hat → aa."], "basic")),
        mcq("Repetition of the same consonant sound at the start of words is …", ["Simile", "Alliteration", "Metaphor", "Rhyme"], 1, ["e.g. 'Peter Piper picked'."]),
        short("What is a simile? Give an example.", ["A comparison using 'like' or 'as'.", "'As brave as a lion.'"]),
        long("Write the points included in poetry appreciation.", ["Title and poet.", "Theme / central idea.", "Rhyme scheme.", "Figures of speech.", "Language/style and why you like the poem."]),
      ]),
    ]),
    ...part("Grammar and Vocabulary", [
      ch("Nouns, Pronouns and Articles", [
        tx(short("Fill in with a/an/the: ___ elephant, ___ sun, ___ book.", ["an elephant (vowel sound), the sun (only one), a book."], "basic")),
        mcq("Which is a proper noun?", ["city", "Mumbai", "river", "girl"], 1, ["Names of particular persons/places begin with capitals."]),
        short("Replace nouns with pronouns: 'Riya met Sam. Riya gave Sam a pen.'", ["Riya met Sam. She gave him a pen."]),
        long("Classify nouns: team, honesty, Pune, sugar, flock.", ["Collective: team, flock.", "Abstract: honesty.", "Proper: Pune.", "Material: sugar."]),
      ]),
      ch("Verbs and Simple Tenses", [
        tx(short("Write the past tense of: go, eat, write, play.", ["went, ate, wrote, played."], "basic")),
        mcq("She ___ to school every day.", ["go", "goes", "going", "gone"], 1, ["Simple present with he/she/it takes -s/-es."]),
        short("Change into simple past: 'I walk to the park.'", ["I walked to the park."]),
        long("Write five sentences about your daily routine in the simple present tense.", ["I wake up at six o'clock.", "I brush my teeth and take a bath.", "I eat breakfast with my family.", "I go to school by bus.", "I do my homework in the evening."]),
      ]),
      ch("Vocabulary and Word Formation", [
        tx(short("Give opposites: happy, big, early, open.", ["unhappy/sad, small, late, closed/shut."], "basic")),
        mcq("Synonym of 'begin' is …", ["end", "start", "stop", "finish"], 1, ["Begin and start mean the same."]),
        short("Make new words using the prefix 'un-': kind, safe, tidy.", ["unkind, unsafe, untidy."]),
        long("Make a word chain where each word starts with the last letter of the previous one (6 words).", ["apple → egg → goat → table → elephant → train.", "Each new word begins with the last letter of the word before."]),
      ]),
    ]),
    ...part("Writing Skills", [
      ch("Paragraph and Story Writing", [
        tx(short("What are the parts of a story?", ["Title, beginning, middle (problem), end (solution) and moral."], "basic")),
        mcq("A paragraph should have …", ["Many ideas", "One main idea", "No sentences", "Only dialogues"], 1, ["Stay on one idea with supporting sentences."]),
        short("Write a topic sentence for a paragraph on 'My School'.", ["My school is a beautiful place where I learn and play every day."]),
        long("Develop a story from the outline: a thirsty crow — pitcher — little water — pebbles — drinks.", ["Title: The Clever Crow.", "On a hot day a crow was very thirsty.", "It found a pitcher with very little water.", "It dropped pebbles one by one; the water rose.", "It drank and flew away. Moral: where there's a will, there's a way."]),
      ]),
    ]),
  ], { note: NOTE }),

  mh(7, "english", "My English Book Seven (Balbharati)", [
    ...part("Reading and Poetry", [
      ch("Reading Comprehension", [
        tx(short("What is an inference question?", ["A question whose answer is not stated directly; you work it out from clues in the passage."], "basic")),
        mcq("'Guess the meaning from context' means …", ["Use a dictionary", "Use nearby words to understand", "Skip the word", "Ask a friend"], 1, ["Context clues help find meaning."]),
        short("How should you answer 'Give reasons' questions?", ["Find the cause in the passage.", "Begin with 'because' and keep it brief."]),
        long("Explain how to write a summary of a passage.", ["Read and find the main points.", "Leave out examples and repetitions.", "Write in your own words in about one-third length.", "Give a suitable title."]),
      ]),
      ch("Poetry Appreciation", [
        tx(short("What is personification? Give an example.", ["Giving human qualities to non-living things.", "'The wind whispered through the trees.'"], "basic")),
        mcq("'The classroom was a zoo' is an example of …", ["Simile", "Metaphor", "Alliteration", "Onomatopoeia"], 1, ["Direct comparison without like/as."]),
        short("What is onomatopoeia?", ["Words that imitate sounds — buzz, hiss, splash."]),
        long("Write an appreciation of any poem you studied in five points.", ["Title and poet.", "Central idea in one or two lines.", "Rhyme scheme and rhythm.", "Two figures of speech with lines.", "Message and personal opinion."]),
      ]),
    ]),
    ...part("Grammar and Vocabulary", [
      ch("Tenses: Continuous and Perfect", [
        tx(short("Change into present continuous: 'They play cricket.'", ["They are playing cricket."], "basic")),
        mcq("I ___ my homework already.", ["have finished", "finishing", "am finish", "finishes"], 0, ["Present perfect with 'already'."]),
        short("Write the structure of the present perfect tense.", ["Subject + has/have + past participle (V3).", "e.g. She has eaten."]),
        long("Rewrite in all three continuous tenses: 'Meera reads a book.'", ["Present continuous: Meera is reading a book.", "Past continuous: Meera was reading a book.", "Future continuous: Meera will be reading a book."]),
      ]),
      ch("Adjectives, Adverbs and Degrees", [
        tx(short("Write the degrees: tall, good, beautiful.", ["tall – taller – tallest.", "good – better – best.", "beautiful – more beautiful – most beautiful."], "basic")),
        mcq("He runs ___.", ["quick", "quickly", "quicker than", "quickness"], 1, ["An adverb describes the verb."]),
        short("Change the degree: 'Mount Everest is the highest peak.' (comparative)", ["Mount Everest is higher than any other peak."]),
        long("Identify adjectives and adverbs: 'The little girl sang sweetly and the large crowd clapped loudly.'", ["Adjectives: little, large.", "Adverbs: sweetly, loudly."]),
      ]),
      ch("Prepositions, Conjunctions and Punctuation", [
        tx(short("Fill in: The book is ___ the table. He came ___ Monday.", ["on; on."], "basic")),
        mcq("Join: 'He was ill. He went to school.'", ["and", "but", "so", "because"], 1, ["Contrast → 'but' (or 'though')."]),
        short("Punctuate: where are you going asked the teacher", ["\"Where are you going?\" asked the teacher."]),
        long("Use five conjunctions in sentences: and, but, or, because, so.", ["I like tea and biscuits.", "She is poor but honest.", "Will you have tea or coffee?", "He stayed home because it was raining.", "It was late, so we left."]),
      ]),
    ]),
    ...part("Writing Skills", [
      ch("Letter and Notice Writing", [
        tx(short("Write the format of an informal letter.", ["Sender's address and date.", "Salutation (Dear …).", "Body.", "Closing (Yours lovingly) and name."], "basic")),
        mcq("A notice must have …", ["A title, date and issuing authority", "Only pictures", "A long story", "A poem"], 0, ["Notice: heading, date, details, signature/designation."]),
        short("Write a notice heading for a lost wristwatch.", ["NOTICE — LOST — Date — 'A blue wristwatch has been lost in the playground…'"]),
        long("Write a letter to your friend inviting him to your birthday party.", ["Address and date.", "Dear Rahul,", "Body: date, time, venue; mention games and food.", "Request him to come.", "Yours lovingly, Arjun."]),
      ]),
    ]),
  ], { note: NOTE }),

  mh(8, "english", "My English Book Eight (Balbharati)", [
    ...part("Reading and Poetry", [
      ch("Reading Comprehension", [
        tx(short("How do you answer 'Complete the table/chart' activities?", ["Locate exact information in the passage.", "Write short phrases matching the headings."], "basic")),
        mcq("A 'Personal response' question asks for …", ["Exact lines from the text", "Your own opinion with reason", "Grammar", "Spellings"], 1, ["Give your view and justify it."]),
        short("What is a 'note-making' activity?", ["Writing main points in short form with headings and sub-points."]),
        long("Read 'Honesty is the best policy' as a theme. Write a personal response on why honesty matters.", ["Honesty builds trust with family and friends.", "It gives peace of mind.", "Dishonesty may give short-term gain but causes long-term loss.", "So I believe in being honest even when it is hard."]),
      ]),
      ch("Poetry Appreciation", [
        tx(short("What is a refrain in a poem?", ["A line or phrase repeated at regular intervals."], "basic")),
        mcq("'I wandered lonely as a cloud' contains …", ["Metaphor", "Simile", "Hyperbole", "Pun"], 1, ["'as a cloud' — comparison with 'as'."]),
        short("What is hyperbole?", ["Exaggeration for effect — 'I have told you a million times.'"]),
        long("Explain the steps to compose a short poem of four lines.", ["Choose a theme (rain, friendship).", "Decide a rhyme scheme (aabb).", "Use images and a figure of speech.", "Give it a title."]),
      ]),
    ]),
    ...part("Grammar and Vocabulary", [
      ch("Voice: Active and Passive", [
        tx(short("Change into passive: 'Ravi wrote a letter.'", ["A letter was written by Ravi."], "basic")),
        mcq("Passive of 'They are building a bridge' is …", ["A bridge is built", "A bridge is being built by them", "A bridge was built", "A bridge has built"], 1, ["Present continuous passive: is/are being + V3."]),
        short("Change into active: 'The match was won by our team.'", ["Our team won the match."]),
        long("Write rules for changing active into passive.", ["Object becomes subject.", "Use correct form of 'be' + past participle.", "Subject goes after 'by' (can be omitted).", "Tense remains the same."]),
      ]),
      ch("Direct and Indirect Speech", [
        tx(short("Change into indirect: He said, \"I am tired.\"", ["He said that he was tired."], "basic")),
        mcq("She said, \"I will come.\" → She said that she ___ come.", ["will", "would", "shall", "can"], 1, ["Will → would in reported speech after past reporting verb."]),
        short("Change: The teacher said to me, \"Open the window.\"", ["The teacher told me to open the window."]),
        long("Report the question: Mother said to Riya, \"Have you finished your work?\"", ["Mother asked Riya if she had finished her work.", "'said to' → 'asked'; use 'if/whether'.", "Present perfect → past perfect; question order becomes statement."]),
      ]),
      ch("Articles, Modals and Question Tags", [
        tx(short("Add question tags: 'You are a student, ___?' 'He can swim, ___?'", ["aren't you?", "can't he?"], "basic")),
        mcq("You ___ obey traffic rules.", ["must", "might", "would", "could"], 0, ["'Must' shows necessity/duty."]),
        short("Use 'may' for permission and possibility.", ["May I come in? (permission)", "It may rain today. (possibility)"]),
        long("Write five sentences using different modals: can, could, should, must, might.", ["I can speak three languages.", "Could you help me, please?", "We should respect elders.", "You must wear a helmet.", "She might be late today."]),
      ]),
    ]),
    ...part("Writing Skills", [
      ch("Report, Email and Dialogue Writing", [
        tx(short("Write the format of a news report.", ["Headline, byline (by …), place and date, body (who, what, when, where, why, how)."], "basic")),
        mcq("An email must have …", ["To, Subject, Body", "Only pictures", "A stamp", "A postal address"], 0, ["Plus greeting and signature."]),
        short("Write a subject line for an email asking for a library book.", ["Subject: Request to issue 'Wings of Fire'."]),
        long("Write a report on the Annual Sports Day of your school.", ["Headline: Sports Day Celebrated with Enthusiasm.", "By — student reporter; Pune, 15 Jan.", "Chief guest, events (races, relay, long jump).", "Prize distribution; vote of thanks.", "Students enjoyed and learned team spirit."]),
      ]),
    ]),
  ], { note: NOTE }),

  mh(9, "english", "My English Coursebook — Std 9 (Balbharati)", [
    ...part("Reading and Poetry", [
      ch("Prose Comprehension", [
        tx(short("How many marks and activities appear in a seen prose extract (general pattern)?", ["Several activities: comprehension, global understanding, personal response, grammar and vocabulary from the extract."], "basic")),
        mcq("'Global understanding' activity tests …", ["Overall meaning of the extract", "Spelling", "Handwriting", "Punctuation"], 0, ["Complex factual/inferential questions about the whole extract."]),
        short("What is the difference between a fact and an opinion?", ["Fact: can be proved — 'Water boils at 100 °C'.", "Opinion: personal view — 'Summer is the best season'."]),
        long("Explain how to attempt a personal response question.", ["Read the question carefully.", "Connect the theme to your life.", "Give a clear opinion.", "Support with a reason/example in 3–4 lines."]),
      ]),
      ch("Poetry Appreciation", [
        tx(short("List the figures of speech commonly asked: give one example each of apostrophe and antithesis.", ["Apostrophe: addressing an absent/non-human thing — 'O Death!'", "Antithesis: contrast in balanced words — 'Man proposes, God disposes.'"], "basic")),
        mcq("'The pen is mightier than the sword' is …", ["Metonymy", "Simile", "Onomatopoeia", "Alliteration"], 0, ["Pen = writing, sword = force."]),
        short("What is inversion?", ["Changing normal word order for effect — 'Into the valley rode the six hundred.'"]),
        long("Write a poetry appreciation format with headings.", ["Title, Poet, Rhyme scheme, Figure of speech, Theme/central idea, Special features (language, style), Why I like/dislike the poem."]),
      ]),
    ]),
    ...part("Grammar and Vocabulary", [
      ch("Transformation of Sentences", [
        tx(short("Make it negative without changing meaning: 'He is always late.'", ["He is never on time."], "basic")),
        mcq("Exclamatory form of 'It is a very beautiful day':", ["Is it a beautiful day?", "What a beautiful day it is!", "It is not beautiful.", "Beautiful day."], 1, ["Use 'What a …!'"]),
        short("Change into a question: 'She plays the guitar.'", ["Does she play the guitar?"]),
        long("Combine using 'not only … but also': 'He is intelligent. He is hardworking.'", ["He is not only intelligent but also hardworking.", "Both qualities are joined with correlative conjunctions."]),
      ]),
      ch("Clauses and Types of Sentences", [
        tx(short("Identify the clause: 'I know that he is honest.'", ["'that he is honest' — noun clause (object of 'know')."], "basic")),
        mcq("'Although it rained, we played' is a … sentence.", ["Simple", "Compound", "Complex", "Fragment"], 2, ["Main clause + subordinate clause."]),
        short("Change into simple: 'When he saw the police, he ran away.'", ["On seeing the police, he ran away."]),
        long("Explain simple, compound and complex sentences with examples.", ["Simple: one main clause — 'I like mangoes.'", "Compound: two main clauses with and/but/or — 'I like mangoes but she likes apples.'", "Complex: main + subordinate clause — 'I like mangoes because they are sweet.'"]),
      ]),
    ]),
    ...part("Writing Skills", [
      ch("Letter, Speech and Expansion of Ideas", [
        tx(short("Write the format of a formal letter.", ["Sender's address, date, receiver's address, subject, salutation (Sir/Madam), body, 'Yours faithfully', name and signature."], "basic")),
        mcq("A speech begins with …", ["Addressing the audience", "A conclusion", "Bibliography", "Signature"], 0, ["'Respected Principal, teachers and my dear friends…'"]),
        short("What is 'expansion of an idea'?", ["Explaining a proverb/thought with meaning, examples and conclusion in a paragraph."]),
        long("Expand the idea: 'Health is wealth.'", ["Meaning: good health is more valuable than money.", "A sick rich man cannot enjoy wealth.", "Exercise, balanced diet and sleep keep us healthy.", "Thus we should care for our health first."]),
      ]),
      ch("Information Transfer and Drafting a Virtual Message", [
        tx(short("What is information transfer?", ["Converting information from one form to another — table to paragraph, paragraph to web/chart."], "basic")),
        mcq("A virtual message is usually …", ["Very long", "Short and clear", "Handwritten", "Poetic"], 1, ["Like SMS/WhatsApp — brief."]),
        short("Convert into a sentence: Name — Lata Mangeshkar; Born — 1929; Field — Music.", ["Lata Mangeshkar, born in 1929, was a legendary singer in the field of music."]),
        long("Draft a message to your mother that you will be late due to a practice session.", ["Mom, I'll be late today.", "We have an extra practice for the sports meet till 6 p.m.", "Will reach home by 6:30. Don't worry.", "— Aarav."]),
      ]),
    ]),
  ], { note: NOTE }),

  mh(10, "english", "English Kumarbharati — Std 10 (Balbharati)", [
    ...part("Reading and Poetry", [
      ch("Prose Comprehension", [
        tx(short("Name the types of activities in Section 1 (prose) of the board paper.", ["Simple factual, complex factual, vocabulary, grammar, personal response, theme-based."], "basic")),
        mcq("An unseen passage tests …", ["Only memory", "Reading skill and understanding", "Handwriting", "Drawing"], 1, ["You have not read it before."]),
        short("How do you write a summary of an unseen passage for the board exam?", ["One paragraph, about one-third of the original, own words, with a title."]),
        long("What strategy helps finish Section 1 on time?", ["Read activities before the extract.", "Underline answers while reading.", "Answer in complete but short sentences.", "Keep grammar answers exactly as asked."]),
      ]),
      ch("Poetry Appreciation", [
        tx(short("Give an example of a transferred epithet.", ["'Sleepless night' — the person is sleepless, not the night."], "basic")),
        mcq("Paradox means …", ["Exaggeration", "A seemingly contradictory but true statement", "Comparison", "Sound word"], 1, ["'The child is father of the man.'"]),
        short("What is an oxymoron?", ["Two opposite words together — 'deafening silence', 'sweet sorrow'."]),
        long("Write points of an appreciation for a poem on nature.", ["Title, poet.", "Rhyme scheme (if any; free verse otherwise).", "Figures of speech with lines.", "Theme: beauty of nature and its lessons.", "Language: simple, vivid imagery.", "Opinion."]),
      ]),
    ]),
    ...part("Grammar and Vocabulary", [
      ch("Do as Directed: Grammar", [
        tx(short("Use 'unless': 'If you do not work hard, you will fail.'", ["Unless you work hard, you will fail."], "basic")),
        mcq("'He is too weak to walk' using 'so…that':", ["He is so weak that he cannot walk.", "He is weak to walk.", "He so weak walk.", "He cannot so weak."], 0, ["too…to → so…that … cannot."]),
        short("Change the voice: 'Who wrote this book?'", ["By whom was this book written?"]),
        long("Rewrite using 'No sooner … than': 'As soon as the bell rang, the students ran out.'", ["No sooner did the bell ring than the students ran out.", "Use inversion: No sooner + did + subject + V1 … than …"]),
      ]),
      ch("Vocabulary and Language Study", [
        tx(short("Make nouns from: decide, able, happy.", ["decision, ability, happiness."], "basic")),
        mcq("Prefix in 'impossible' is …", ["im-", "-ible", "poss", "-ble"], 0, ["'im-' means not."]),
        short("Give phrasal verbs with 'give': give up, give in — meanings.", ["give up = stop trying/quit.", "give in = surrender/yield."]),
        long("Use any three idioms in sentences.", ["'Once in a blue moon': I go to the cinema once in a blue moon.", "'A piece of cake': The test was a piece of cake.", "'Break the ice': He told a joke to break the ice."]),
      ]),
    ]),
    ...part("Writing Skills", [
      ch("Letter Writing (Formal and Informal)", [
        tx(short("Write the closing for formal and informal letters.", ["Formal: Yours faithfully / Yours sincerely.", "Informal: Yours lovingly / Your loving friend."], "basic")),
        mcq("A complaint letter is a … letter.", ["Formal", "Informal", "Personal", "Friendly"], 0, ["Written to an authority."]),
        short("Write a subject line for a letter to the Municipal Commissioner about garbage.", ["Subject: Complaint regarding irregular garbage collection in our area."]),
        long("Write a letter to the Principal requesting permission to organise a cleanliness drive.", ["Sender, date, receiver, subject.", "Respected Sir/Madam,", "Purpose, date, area, volunteers, material needed.", "Assurance of discipline.", "Yours obediently, name, class."]),
      ]),
      ch("Drafting a Speech, Report and Expansion of Ideas", [
        tx(short("What are the parts of a speech?", ["Address to audience, introduction, body, conclusion, thanks."], "basic")),
        mcq("A report is written in the … tense.", ["Future", "Past", "Present continuous", "Future perfect"], 1, ["Events already happened."]),
        short("Write an opening line for a speech on 'Save Water'.", ["Respected Principal, teachers and dear friends, today I want to talk about our most precious resource — water."]),
        long("Expand: 'Where there is a will, there is a way.'", ["Meaning: determination finds solutions.", "Example: Dr Kalam rose from humble beginnings.", "Obstacles are overcome by effort.", "So we must never give up."]),
      ]),
      ch("Creative Writing: Story and Interview", [
        tx(short("What are the elements of a good story?", ["Title, characters, setting, plot (conflict), climax, ending and moral."], "basic")),
        mcq("An interview is written as …", ["A dialogue of questions and answers", "A poem", "A list", "A table"], 0, ["Interviewer and interviewee."]),
        short("Write three interview questions for a doctor.", ["What inspired you to become a doctor?", "What is the most challenging part of your work?", "What advice do you give to students?"]),
        long("Write a story beginning: 'It was the last day of the exams…'", ["It was the last day of the exams and Neha was nervous.", "On the way she saw an injured puppy.", "She took it to a vet and reached school just in time.", "She did well and adopted the puppy.", "Moral: kindness is always rewarded. Title: The Last Exam."]),
      ]),
    ]),
  ], { note: NOTE }),
];
