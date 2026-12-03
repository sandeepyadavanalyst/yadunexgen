import type { ClassNo } from "./types";
import { ch, mcq, part, short, syllabus } from "./build";

/* ─────────────────────── Computer / Information Technology ─────────────────────── */

const COMPUTER_NOTE = "NCERT has no computer textbook for Std 6–8; these units follow the CBSE skill-education framework and common school syllabi.";

export const COMPUTER = [
  syllabus(6, "computer", "School-prescribed Computer Science", [
    ch("Computer Fundamentals: Input, Output and Storage", [
      mcq("Which of these is an input device?", ["Monitor", "Printer", "Keyboard", "Speaker"], 2, ["Input devices send data into the computer.", "Keyboard sends typed characters."]),
      short("Name the three basic operations of a computer.", ["Input — accepting data.", "Processing — the CPU works on data.", "Output — showing results; storage keeps data."], "basic"),
    ]),
    ch("Operating System, Files and Folders", [
      short("Why do we organise files into folders?", ["Keeps related files together.", "Makes files easy to find.", "Avoids clutter and accidental deletion."], "basic"),
    ]),
    ch("Word Processing Basics"),
    ch("Internet and Safe Browsing", [
      short("Give three rules for safe internet use.", ["Never share passwords or personal details.", "Do not click unknown links or downloads.", "Tell a trusted adult about anything upsetting."], "basic"),
    ]),
    ch("Coding with Scratch: Sprites, Loops and Events", [
      short("What is a loop in Scratch?", ["A block that repeats instructions.", "'repeat 10' runs a set number of times; 'forever' never stops.", "Saves writing the same blocks again."]),
    ]),
  ], { note: COMPUTER_NOTE }),

  syllabus(7, "computer", "School-prescribed Computer Science", [
    ch("Presentation Software: Slides, Transitions and Animation"),
    ch("Introduction to Spreadsheets", [
      short("What is a cell address?", ["The column letter followed by the row number.", "Example: B4 is column B, row 4.", "Formulas use cell addresses, e.g. =B4+C4."], "basic"),
    ]),
    ch("Algorithms and Flowcharts", [
      short("Write the flowchart symbols for start, process and decision.", ["Oval — start/end.", "Rectangle — process.", "Diamond — decision (yes/no).", "Parallelogram — input/output."]),
    ]),
    ch("Cyber Safety and Netiquette", [
      mcq("Cyberbullying should be", ["ignored always", "reported to a trusted adult", "replied to angrily", "shared with friends"], 1, ["Report and block the bully.", "Keep evidence (screenshots)."]),
    ]),
    ch("Block Coding: Conditions and Variables"),
  ], { note: COMPUTER_NOTE }),

  syllabus(8, "computer", "School-prescribed Computer Science", [
    ch("Spreadsheets: Formulas, Functions and Charts", [
      short("Write formulas to total and average marks in B2:B6.", ["Total: =SUM(B2:B6).", "Average: =AVERAGE(B2:B6).", "Press Enter; the result updates when marks change."]),
    ]),
    ch("Introduction to Python Programming", [
      short("What does print(3 + 4 * 2) display? Explain.", ["Multiplication is done before addition.", "4 * 2 = 8, then 3 + 8 = 11.", "Output: 11."]),
    ]),
    ch("Computer Networks and the Internet", [
      short("Differentiate LAN and WAN.", ["LAN covers a small area such as a school lab.", "WAN covers large areas — the internet is the biggest WAN.", "LAN is faster and privately owned."]),
    ]),
    ch("Artificial Intelligence Basics", [
      short("Give three examples of AI in daily life.", ["Voice assistants.", "Recommendations on video and shopping apps.", "Map apps predicting traffic."], "basic"),
    ]),
    ch("Digital Footprint and Data Privacy"),
  ], { note: COMPUTER_NOTE }),

  syllabus(9, "computer", "Information Technology (Code 402) — CBSE", [
    ...part("Part A: Employability Skills", [
      ch("Communication Skills – I"),
      ch("Self-Management Skills – I", [
        short("List three self-management skills.", ["Self-awareness of strengths and weaknesses.", "Self-motivation and goal setting.", "Time management and self-regulation."]),
      ]),
      ch("ICT Skills – I"),
      ch("Entrepreneurial Skills – I"),
      ch("Green Skills – I", [
        short("What are green jobs?", ["Jobs that protect or restore the environment.", "Examples: solar technician, waste recycling, organic farming.", "They reduce pollution and use resources sustainably."]),
      ]),
    ]),
    ...part("Part B: Subject Skills", [
      ch("Introduction to IT–ITeS Industry", [
        short("Give three applications of IT in daily life.", ["Online banking and UPI payments.", "e-Governance (DigiLocker, online forms).", "Online education and telemedicine."], "basic"),
      ]),
      ch("Data Entry and Keyboarding Skills", [
        mcq("The home-row keys for the left hand are", ["QWER", "ASDF", "ZXCV", "JKL;"], 1, ["Left-hand fingers rest on A S D F.", "Right-hand fingers rest on J K L ;."]),
      ]),
      ch("Digital Documentation"),
      ch("Electronic Spreadsheet"),
      ch("Digital Presentation"),
    ]),
  ]),

  syllabus(10, "computer", "Information Technology (Code 402) — CBSE", [
    ...part("Part A: Employability Skills", [
      ch("Communication Skills – II"),
      ch("Self-Management Skills – II"),
      ch("ICT Skills – II"),
      ch("Entrepreneurial Skills – II"),
      ch("Green Skills – II"),
    ]),
    ...part("Part B: Subject Skills", [
      ch("Digital Documentation (Advanced)", [
        short("What is mail merge? Give its steps.", ["Creates personalised letters from one main document and a data source.", "Create the main document and the data source (address list).", "Insert merge fields, preview, and merge/print."]),
      ]),
      ch("Electronic Spreadsheet (Advanced)", [
        short("What is the use of Goal Seek?", ["Finds the input value needed to reach a target result.", "Example: marks needed in the last test for a 90% average.", "Found under Tools → Goal Seek."]),
      ]),
      ch("Database Management System", [
        mcq("A field that uniquely identifies each record is the", ["foreign key", "primary key", "index", "query"], 1, ["A primary key cannot repeat or be empty.", "Example: Roll No in a student table."]),
        short("Differentiate a table and a query.", ["Table: stores data in rows (records) and columns (fields).", "Query: asks a question to fetch selected data from tables.", "Queries can sort and filter without changing the table."]),
      ]),
      ch("Web Applications and Security", [
        short("Give three ways to keep your online accounts safe.", ["Use strong, unique passwords.", "Turn on two-factor authentication.", "Keep software updated; beware of phishing."]),
      ]),
    ]),
  ]),
];

/* ─────────────────────── Art Education ─────────────────────── */

const ART_BOOK: Record<ClassNo, string> = {
  6: "Kriti (NCERT)",
  7: "Kriti (NCERT)",
  8: "Kriti (NCERT)",
  9: "Art Education — CBSE guidelines",
  10: "Art Education — CBSE guidelines",
};

export const ART = ([6, 7, 8, 9, 10] as ClassNo[]).map((c) =>
  syllabus(c, "art", ART_BOOK[c], [
    ch("Visual Arts", [
      short(c <= 8 ? "Name the primary and secondary colours." : "What is the difference between warm and cool colours?", c <= 8
        ? ["Primary: red, yellow, blue.", "Secondary: orange (red + yellow), green (yellow + blue), violet (red + blue)."]
        : ["Warm colours (red, orange, yellow) feel energetic and come forward.", "Cool colours (blue, green, violet) feel calm and recede.", "Artists use them to set mood and depth."], "basic"),
      ...(c >= 7 ? [short("Name three folk painting styles of India.", ["Madhubani (Bihar).", "Warli (Maharashtra).", "Pattachitra (Odisha); also Gond (Madhya Pradesh)."], "basic")] : []),
    ]),
    ch("Music", [
      short("Name the seven swaras of Indian music.", ["Sa, Re, Ga, Ma, Pa, Dha, Ni.", "Together they form the saptak (octave)."], "basic"),
    ]),
    ch("Dance", [
      mcq("Bharatanatyam is a classical dance from", ["Kerala", "Tamil Nadu", "Odisha", "Manipur"], 1, ["Bharatanatyam originated in Tamil Nadu.", "Kathakali — Kerala; Odissi — Odisha; Manipuri — Manipur."]),
    ]),
    ch("Theatre", [
      short("What are the elements of a play?", ["Script and dialogue.", "Characters played by actors.", "Stage, costumes, props and audience."], "basic"),
    ]),
  ], { note: "Art is assessed internally through projects, performances and a portfolio." }),
);

/* ─────────────────────── Physical Education & Wellbeing ─────────────────────── */

const PE_BOOK: Record<ClassNo, string> = {
  6: "Khel Yatra (NCERT)",
  7: "Khel Yatra (NCERT)",
  8: "Khel Yatra (NCERT)",
  9: "Health & Physical Education — CBSE",
  10: "Health & Physical Education — CBSE",
};

export const PE = ([6, 7, 8, 9, 10] as ClassNo[]).map((c) =>
  syllabus(
    c,
    "pe",
    PE_BOOK[c],
    c <= 8
      ? [
          ch("Fitness and Warm-up", [
            short("Why should we warm up before exercise?", ["Raises body temperature and heart rate gradually.", "Makes muscles flexible.", "Reduces the risk of injury."], "basic"),
          ]),
          ch("Games and Sports: Rules and Skills", [
            mcq("How many players are on the field per side in football?", ["9", "10", "11", "12"], 2, ["Each team fields 11 players including the goalkeeper."]),
          ]),
          ch("Yoga: Asanas and Pranayama", [
            short("Give two benefits of pranayama.", ["Improves lung capacity and breathing.", "Calms the mind and improves concentration."], "basic"),
          ]),
          ch("Health, Hygiene and Nutrition", [
            short("What is a balanced diet?", ["Food containing all nutrients in the right amounts.", "Carbohydrates, proteins, fats, vitamins, minerals, fibre and water.", "Supports growth and energy."], "basic"),
          ]),
        ]
      : [
          ch("Physical Fitness and Its Components", [
            short("List the components of health-related fitness.", ["Cardiovascular endurance.", "Muscular strength and endurance.", "Flexibility.", "Body composition."]),
          ]),
          ch("Yoga for Healthy Living"),
          ch("Safety and First Aid", [
            short("What is the first-aid for a sprain? (RICE)", ["Rest the injured part.", "Ice for 15–20 minutes.", "Compression with a bandage.", "Elevation above heart level."]),
          ]),
          ch("Health, Nutrition and Lifestyle Diseases"),
          ch("Sports Skills and Training"),
        ],
    { note: "PE is assessed through practical activities, fitness tests and participation." },
  ),
);

/* ─────────────────────── Vocational Education (Std 6–8) ─────────────────────── */

export const VOCATIONAL = ([6, 7, 8] as const).map((c) =>
  syllabus(c, "vocational", "Kaushal Bodh (NCERT)", [
    ch("Work with Life Forms", [
      short(c === 6 ? "How do you start a kitchen garden?" : c === 7 ? "What is vermicomposting?" : "Why are bees important to farming?", c === 6
        ? ["Choose a sunny spot or pots.", "Prepare soil with compost.", "Sow seeds, water regularly and remove weeds."]
        : c === 7
          ? ["Using earthworms to turn kitchen and farm waste into compost.", "Produces nutrient-rich manure.", "Reduces waste and chemical fertiliser use."]
          : ["Bees pollinate crops, increasing yield.", "Beekeeping gives honey and wax as extra income.", "Healthy bees indicate a healthy environment."]),
    ]),
    ch("Work with Machines and Materials", [
      short(c === 6 ? "Name three safety rules in a workshop." : c === 7 ? "What are simple machines? Give examples." : "How do you check a simple electric circuit?", c === 6
        ? ["Wear safety gear and use tools correctly.", "Keep the work area clean.", "Never touch electrical points with wet hands."]
        : c === 7
          ? ["Devices that make work easier.", "Lever, pulley, wheel and axle, inclined plane, wedge, screw."]
          : ["Check the battery and connections.", "Ensure the switch is closed.", "Test the bulb or use a tester."]),
    ]),
    ch("Work in Human Services", [
      short("Give examples of human-service jobs and one skill each needs.", ["Healthcare worker — care and hygiene.", "Shopkeeper — communication and accounting.", "Tour guide — knowledge and courtesy."], "basic"),
    ]),
  ], { note: "Project-based: students complete projects in each of the three work forms during the year." }),
);
