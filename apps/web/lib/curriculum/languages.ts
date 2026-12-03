import type { ClassNo } from "./types";
import { ch, mcq, part, short, syllabus } from "./build";

const LIT = "Literature lessons follow the prescribed textbook; the units below cover the grammar, writing and reading skills examined in every term.";

/* ───────────────────────────── English ───────────────────────────── */

const ENGLISH_BOOK: Record<ClassNo, string> = {
  6: "Poorvi (NCERT)",
  7: "Poorvi (NCERT)",
  8: "Poorvi (NCERT)",
  9: "Kaveri (NCERT, 2026)",
  10: "First Flight & Footprints without Feet (NCERT)",
};

const englishMiddle = (c: 6 | 7 | 8) =>
  syllabus(
    c,
    "english",
    ENGLISH_BOOK[c],
    [
      ...part("Grammar", [
        ch(c === 6 ? "Nouns, Pronouns and Articles" : c === 7 ? "Tenses: Present, Past and Future" : "Active and Passive Voice", [
          c === 6
            ? mcq("Choose the correct article: ___ honest man.", ["a", "an", "the", "no article"], 1, [
                "'Honest' begins with a vowel sound (the 'h' is silent).",
                "Use 'an' before a vowel sound.",
              ])
            : c === 7
              ? mcq("She ___ to school every day.", ["go", "goes", "going", "gone"], 1, [
                  "Habitual action → simple present tense.",
                  "Third-person singular subject 'She' takes verb + s/es → 'goes'.",
                ])
              : short("Change into passive voice: The farmer grows wheat.", [
                  "Object 'wheat' becomes the subject.",
                  "Simple present passive = is/are + past participle.",
                  "Answer: Wheat is grown by the farmer.",
                ]),
        ]),
        ch(c === 6 ? "Adjectives and Degrees of Comparison" : c === 7 ? "Subject–Verb Agreement" : "Reported Speech", [
          c === 6
            ? short("Write the comparative and superlative of 'good' and 'tall'.", [
                "good → better → best (irregular).",
                "tall → taller → tallest (add -er / -est).",
              ], "basic")
            : c === 7
              ? mcq("Neither the teacher nor the students ___ present.", ["was", "were", "is", "has"], 1, [
                  "With 'neither…nor', the verb agrees with the nearer subject.",
                  "'Students' is plural → 'were'.",
                ])
              : short("Report: He said, \"I am tired.\"", [
                  "Remove the quotation marks; use 'that'.",
                  "Change 'I' → 'he' and present 'am' → past 'was'.",
                  "Answer: He said that he was tired.",
                ]),
        ]),
        ch(c === 6 ? "Verbs and Simple Tenses" : c === 7 ? "Prepositions and Conjunctions" : "Modals and Clauses", [
          short(c === 8 ? "Use the correct modal: You ___ not park here (prohibition)." : "Fill in the preposition: The book is ___ the table.", c === 8
            ? ["Prohibition is expressed with 'must not'.", "Answer: You must not park here."]
            : ["'On' shows position touching a surface.", "Answer: The book is on the table."], "basic"),
        ]),
      ]),
      ...part("Writing", [
        ch(c === 6 ? "Paragraph Writing" : c === 7 ? "Informal Letter and Diary Entry" : "Formal Letter and Notice", [
          short(c === 8 ? "List the format of a formal letter." : "What makes a good paragraph?", c === 8
            ? [
                "Sender's address and date.",
                "Receiver's designation and address.",
                "Subject line and salutation (Sir/Madam).",
                "Body in three short paragraphs; complimentary close (Yours faithfully) and name.",
              ]
            : [
                "A clear topic sentence stating the main idea.",
                "Supporting sentences with details and examples.",
                "A concluding sentence; one idea per paragraph.",
              ]),
        ]),
        ch(c === 6 ? "Notice and Message Writing" : c === 7 ? "Story Writing" : "Article and Report Writing", [
          short(c === 6 ? "What should a school notice include?" : c === 7 ? "Give tips for writing a story from an outline." : "How is a report different from an article?", c === 6
            ? ["Name of the institution and the word NOTICE.", "Date and a short heading.", "What, when, where, who to contact.", "Name and designation of the writer; enclosed in a box."]
            : c === 7
              ? ["Expand every hint in order.", "Use past tense and include dialogue.", "Give a suitable title and a moral or ending."]
              : ["A report describes an event that has happened (past tense, facts).", "An article gives views on a topic (opinions, suggestions).", "Both have a heading and the writer's name."]),
        ]),
      ]),
      ...part("Reading", [
        ch("Unseen Passage and Poem", [
          short("How should you attempt an unseen passage?", [
            "Read the questions first, then the passage.",
            "Underline key words and find answers in the text.",
            "Answer in your own words; work out new word meanings from context.",
          ], "basic"),
        ]),
      ]),
    ],
    { note: LIT },
  );

export const ENGLISH = [
  englishMiddle(6),
  englishMiddle(7),
  englishMiddle(8),
  syllabus(
    9,
    "english",
    ENGLISH_BOOK[9],
    [
      ...part("Grammar", [
        ch("Tenses and Modals", [
          mcq("By next year she ___ her course.", ["completes", "will have completed", "completed", "has completed"], 1, [
            "'By next year' points to an action finished before a future time.",
            "Future perfect: will have + past participle.",
          ], "moderate"),
        ]),
        ch("Determiners and Subject–Verb Concord", [
          short("Correct the error: Each of the boys have a book.", [
            "'Each' is singular.",
            "So the verb must be singular: 'has'.",
            "Answer: Each of the boys has a book.",
          ]),
        ]),
        ch("Reported Speech: Commands, Requests and Questions", [
          short("Report: The teacher said, \"Open your books.\"", [
            "Commands use 'ordered/told' + to-infinitive.",
            "Answer: The teacher told us to open our books.",
          ]),
        ]),
        ch("Editing and Omission"),
      ]),
      ...part("Writing", [
        ch("Descriptive Paragraph (Person, Place, Event)", [
          short("What should a descriptive paragraph on a person cover?", [
            "Physical appearance and personality.",
            "Habits, achievements and your relationship.",
            "Why the person is special — use vivid adjectives.",
          ]),
        ]),
        ch("Story Writing"),
        ch("Formal and Informal Letters"),
      ]),
      ...part("Reading", [ch("Discursive and Case-based Passages")]),
    ],
    { note: LIT },
  ),
  syllabus(
    10,
    "english",
    ENGLISH_BOOK[10],
    [
      ...part("First Flight — Prose", [
        ch("A Letter to God", [
          short("Why did Lencho write a letter to God?", [
            "A hailstorm destroyed his entire crop.",
            "He had deep faith that God would help.",
            "He asked for a hundred pesos to sow again and survive.",
          ]),
        ]),
        ch("Nelson Mandela: Long Walk to Freedom", [
          short("What does Mandela mean by 'twin obligations'?", [
            "Obligation to one's family — parents, wife and children.",
            "Obligation to one's people, community and country.",
            "Under apartheid a black man could not fulfil both.",
          ]),
        ]),
        ch("Two Stories about Flying"),
        ch("From the Diary of Anne Frank"),
        ch("Glimpses of India"),
        ch("Mijbil the Otter"),
        ch("Madam Rides the Bus"),
        ch("The Sermon at Benares", [
          short("What lesson did Kisa Gotami learn?", [
            "Death is common to all; no family is free from it.",
            "Grieving selfishly does not bring back the dead.",
            "Peace comes from accepting the truth (Buddha's sermon).",
          ]),
        ]),
        ch("The Proposal"),
      ]),
      ...part("Footprints without Feet", [
        ch("A Triumph of Surgery"),
        ch("The Thief's Story"),
        ch("The Midnight Visitor"),
        ch("A Question of Trust"),
        ch("Footprints without Feet", [
          short("Why did Griffin become a lawless person?", [
            "Invisibility gave him power without being seen.",
            "He was rejected and poor, so he turned to theft.",
            "He set fire to his landlord's house and robbed shops.",
          ]),
        ]),
        ch("The Making of a Scientist"),
        ch("The Necklace"),
        ch("Bholi"),
      ]),
      ...part("Grammar & Writing", [
        ch("Tenses, Modals, Reported Speech, Determiners", [
          mcq("If I ___ you, I would apologise.", ["am", "was", "were", "be"], 2, [
            "Imaginary/unreal condition → second conditional.",
            "Formal usage takes 'were' for all subjects.",
          ], "moderate"),
        ]),
        ch("Formal Letter (Complaint / Order / Enquiry)"),
        ch("Analytical Paragraph (Chart / Graph Based)", [
          short("How do you write an analytical paragraph from a graph?", [
            "Introduction: what the chart shows and the period.",
            "Body: main trends, highest and lowest values, comparisons with figures.",
            "Conclusion: overall trend in one or two sentences.",
          ]),
        ]),
      ]),
    ],
    { note: "Std 10 lists all prose chapters of First Flight and Footprints without Feet; poems are studied with the same book." },
  ),
];

/* ───────────────────────────── Hindi ───────────────────────────── */

const hindiMiddle = (c: 6 | 7 | 8) =>
  syllabus(
    c,
    "hindi",
    "Malhar (NCERT)",
    [
      ...part("व्याकरण", [
        ch(c === 6 ? "वर्ण विचार और वर्तनी" : c === 7 ? "संज्ञा, सर्वनाम और विशेषण" : "संधि और समास", [
          c === 8
            ? short("'विद्यालय' का संधि-विच्छेद कीजिए और संधि का नाम लिखिए।", [
                "विद्या + आलय = विद्यालय।",
                "आ + आ = आ — दीर्घ स्वर संधि।",
              ])
            : mcq(c === 6 ? "'क्ष' किन वर्णों से मिलकर बना है?" : "'सुंदर' शब्द कौन-सा पद है?", c === 6 ? ["क् + ष", "क् + श", "क + ष", "छ + ष"] : ["संज्ञा", "सर्वनाम", "विशेषण", "क्रिया"], c === 6 ? 0 : 2, c === 6
              ? ["'क्ष' एक संयुक्त व्यंजन है।", "यह क् + ष से बनता है।"]
              : ["जो शब्द संज्ञा की विशेषता बताए वह विशेषण है।", "'सुंदर' गुण बताता है — गुणवाचक विशेषण।"]),
        ]),
        ch(c === 6 ? "संज्ञा और लिंग, वचन" : c === 7 ? "क्रिया और काल" : "वाच्य और पद परिचय", [
          short(c === 8 ? "कर्तृवाच्य से कर्मवाच्य बनाइए: राम पत्र लिखता है।" : "'लड़का' का बहुवचन और स्त्रीलिंग लिखिए।", c === 8
            ? ["कर्म 'पत्र' प्रधान हो जाता है।", "कर्ता के साथ 'द्वारा' लगता है।", "उत्तर: राम द्वारा पत्र लिखा जाता है।"]
            : ["बहुवचन: लड़के।", "स्त्रीलिंग: लड़की।"], "basic"),
        ]),
        ch(c === 6 ? "पर्यायवाची और विलोम शब्द" : c === 7 ? "मुहावरे और लोकोक्तियाँ" : "उपसर्ग और प्रत्यय", [
          short(c === 7 ? "'नौ दो ग्यारह होना' का अर्थ लिखकर वाक्य बनाइए।" : c === 6 ? "'जल' के दो पर्यायवाची और 'दिन' का विलोम लिखिए।" : "'अनुशासन' में उपसर्ग और मूल शब्द अलग कीजिए।", c === 7
            ? ["अर्थ: भाग जाना।", "वाक्य: पुलिस को देखते ही चोर नौ दो ग्यारह हो गया।"]
            : c === 6
              ? ["जल: पानी, नीर।", "दिन का विलोम: रात।"]
              : ["उपसर्ग: अनु।", "मूल शब्द: शासन।"], "basic"),
        ]),
      ]),
      ...part("लेखन", [
        ch(c === 6 ? "अनुच्छेद लेखन" : c === 7 ? "अनौपचारिक पत्र" : "औपचारिक पत्र और सूचना लेखन", [
          short(c === 8 ? "औपचारिक पत्र के मुख्य अंग लिखिए।" : "अच्छे अनुच्छेद की विशेषताएँ लिखिए।", c === 8
            ? ["प्रेषक का पता और दिनांक।", "प्राप्तकर्ता का पद और पता।", "विषय और संबोधन (महोदय/महोदया)।", "मुख्य विषय, धन्यवाद, भवदीय और नाम।"]
            : ["एक ही विचार पर केंद्रित हो।", "भाषा सरल और क्रमबद्ध हो।", "उचित शीर्षक और निष्कर्ष हो।"]),
        ]),
        ch(c === 6 ? "चित्र वर्णन" : c === 7 ? "कहानी लेखन" : "विज्ञापन और संवाद लेखन"),
      ]),
      ...part("पठन", [ch("अपठित गद्यांश और पद्यांश")]),
    ],
    { note: LIT },
  );

export const HINDI = [
  hindiMiddle(6),
  hindiMiddle(7),
  hindiMiddle(8),
  syllabus(
    9,
    "hindi",
    "Ganga (NCERT, 2026) · Course A / Course B",
    [
      ...part("व्याकरण", [
        ch("शब्द निर्माण: उपसर्ग, प्रत्यय, समास", [
          short("'राजपुत्र' का समास-विग्रह कीजिए और भेद बताइए।", [
            "विग्रह: राजा का पुत्र।",
            "'का' विभक्ति लुप्त है — तत्पुरुष समास।",
          ]),
        ]),
        ch("अर्थ के आधार पर वाक्य भेद", [
          mcq("'क्या तुम कल आओगे?' कौन-सा वाक्य है?", ["विधानवाचक", "प्रश्नवाचक", "आज्ञावाचक", "इच्छावाचक"], 1, ["वाक्य में प्रश्न पूछा गया है।", "अंत में प्रश्नचिह्न (?) है।"]),
        ]),
        ch("अलंकार (अनुप्रास, यमक, श्लेष, उपमा, रूपक)"),
      ]),
      ...part("लेखन", [
        ch("अनुच्छेद, पत्र और संवाद लेखन", [
          short("संवाद लेखन में किन बातों का ध्यान रखें?", [
            "पात्रों के नाम स्पष्ट लिखें।",
            "वाक्य छोटे, स्वाभाविक और विषय से जुड़े हों।",
            "संवाद का आरंभ और अंत स्पष्ट हो।",
          ]),
        ]),
        ch("सूचना और विज्ञापन लेखन"),
      ]),
      ...part("पठन", [ch("अपठित गद्यांश और काव्यांश")]),
    ],
    { note: "CBSE offers Hindi Course A and Course B. " + LIT },
  ),
  syllabus(
    10,
    "hindi",
    "Kshitij & Kritika (Course A) · Sparsh & Sanchayan (Course B) — NCERT",
    [
      ...part("व्याकरण", [
        ch("रचना के आधार पर वाक्य भेद", [
          short("सरल, संयुक्त और मिश्र वाक्य का एक-एक उदाहरण दीजिए।", [
            "सरल: वह पढ़कर सो गया।",
            "संयुक्त: वह पढ़ा और सो गया।",
            "मिश्र: जब वह पढ़ चुका, तब सो गया।",
          ]),
        ]),
        ch("वाच्य", [
          mcq("'मुझसे चला नहीं जाता।' में कौन-सा वाच्य है?", ["कर्तृवाच्य", "कर्मवाच्य", "भाववाच्य", "कोई नहीं"], 2, ["क्रिया का भाव प्रधान है।", "अकर्मक क्रिया और असमर्थता — भाववाच्य।"], "moderate"),
        ]),
        ch("पद परिचय"),
        ch("रस"),
      ]),
      ...part("लेखन", [
        ch("पत्र लेखन (औपचारिक)"),
        ch("ई-मेल लेखन", [
          short("ई-मेल के मुख्य भाग लिखिए।", [
            "प्रति (To), विषय (Subject)।",
            "संबोधन और मुख्य संदेश।",
            "समापन, नाम और संपर्क विवरण।",
          ]),
        ]),
        ch("विज्ञापन और संदेश लेखन"),
      ]),
      ...part("पठन", [ch("अपठित गद्यांश और काव्यांश")]),
    ],
    { note: LIT },
  ),
];

/* ───────────────────────────── Sanskrit ───────────────────────────── */

const SANSKRIT_BOOK: Record<ClassNo, string> = {
  6: "Deepakam (NCERT)",
  7: "Deepakam (NCERT)",
  8: "Deepakam (NCERT)",
  9: "Sanskrit (NCERT, 2026)",
  10: "Shemushi Part 2 & Abhyasvan Bhav (NCERT)",
};

const sanskritUnits = (c: ClassNo) => [
  ...part("व्याकरणम्", [
    ch(c <= 7 ? "वर्णविचारः तथा शब्दरूपाणि (बालक, लता, फल)" : "शब्दरूपाणि तथा सर्वनामरूपाणि", [
      mcq("'बालक' शब्दस्य प्रथमा बहुवचनम्?", ["बालकः", "बालकौ", "बालकाः", "बालकम्"], 2, ["अकारान्त पुंलिङ्ग शब्दः।", "प्रथमा: बालकः, बालकौ, बालकाः।"]),
    ]),
    ch(c <= 7 ? "धातुरूपाणि (लट्, लृट्, लङ्)" : "धातुरूपाणि तथा लकाराः", [
      short("'पठ्' धातोः लट्लकारे प्रथमपुरुषस्य रूपाणि लिखत।", ["पठति (एकवचनम्)।", "पठतः (द्विवचनम्)।", "पठन्ति (बहुवचनम्)।"]),
    ]),
    ch(c <= 7 ? "संख्याः तथा समयः" : c === 8 ? "सन्धिः" : "सन्धिः, समासः, प्रत्ययाः", [
      short(c <= 7 ? "संस्कृते 1 तः 5 पर्यन्तं संख्याः लिखत।" : "'हिमालयः' इत्यस्य सन्धिविच्छेदं कुरुत।", c <= 7
        ? ["एकम्, द्वे, त्रीणि, चत्वारि, पञ्च।"]
        : ["हिम + आलयः।", "अ + आ = आ — दीर्घसन्धिः।"], "basic"),
    ]),
    ch("कारकाणि तथा उपपदविभक्तयः"),
  ]),
  ...part("रचना", [
    ch(c <= 7 ? "चित्रवर्णनम्" : "पत्रलेखनम् तथा अनुच्छेदलेखनम्"),
    ch("अनुवादः (हिन्दी / आङ्ग्ल → संस्कृतम्)", [
      short("अनुवादं कुरुत: राम पुस्तक पढ़ता है।", ["कर्ता 'रामः' (प्रथमा), कर्म 'पुस्तकम्' (द्वितीया)।", "क्रिया: पठति।", "उत्तरम्: रामः पुस्तकं पठति।"]),
    ]),
  ]),
  ...part("पठनम्", [ch("अपठितगद्यांशः")]),
];

export const SANSKRIT = ([6, 7, 8, 9, 10] as ClassNo[]).map((c) =>
  syllabus(c, "sanskrit", SANSKRIT_BOOK[c], sanskritUnits(c), {
    note: c === 9 ? "Std 9 Sanskrit textbook title for 2026 is yet to be confirmed. " + LIT : LIT,
  }),
);
