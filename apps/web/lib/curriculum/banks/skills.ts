import { type Bank, long, mcq, short } from "../build";

/** Computer / IT, Art, PE and Vocational — one Basic, one Moderate and one Hard question per unit. */
export const COMPUTER_6: Bank = {
  "Computer Fundamentals: Input, Output and Storage": [
    short("Classify into input and output devices: mouse, printer, scanner, speaker, microphone.", ["Input: mouse, scanner, microphone.", "Output: printer, speaker."], "moderate"),
    long("Compare RAM and a hard disk.", ["RAM is temporary (volatile) memory used while working.", "A hard disk/SSD stores data permanently.", "RAM is faster but smaller; data in RAM is lost when power is off.", "Both are needed — RAM for speed, storage for keeping files."]),
  ],
  "Operating System, Files and Folders": [
    short("Give two functions of an operating system.", ["Manages hardware such as memory, CPU and devices.", "Lets users run apps and organise files."], "moderate"),
    mcq("Which is an operating system?", ["MS Word", "Windows", "Chrome", "Paint"], 1, ["Windows manages the computer's hardware and software."], "basic"),
    long("Write the steps to create a folder, rename it and move a file into it.", ["Right-click on the desktop → New → Folder.", "Type a name and press Enter; to rename, right-click → Rename.", "Drag the file onto the folder (or Cut → open folder → Paste).", "Check the file now appears inside the folder."]),
  ],
  "Word Processing Basics": [
    mcq("The shortcut to make text bold is", ["Ctrl + I", "Ctrl + B", "Ctrl + U", "Ctrl + P"], 1, ["Ctrl + B = Bold."], "basic"),
    short("What is the difference between Save and Save As?", ["Save stores changes in the same file.", "Save As saves a copy with a new name or location."], "moderate"),
    long("Write the steps to type a paragraph, change its font size and colour, and add a picture.", ["Open the word processor and type the paragraph.", "Select the text → choose font size from the Home tab.", "Click Font Colour and pick a colour.", "Insert → Pictures → choose a file.", "Save the document."]),
  ],
  "Internet and Safe Browsing": [
    short("What should you do if a stranger online asks for your address?", ["Do not share it or reply.", "Block the person and tell a trusted adult."], "moderate"),
    mcq("A secure website address begins with", ["http://", "https://", "ftp://", "www only"], 1, ["The 's' means secure (encrypted)."], "basic"),
    long("What is a strong password? Create an example and explain.", ["At least 8–12 characters.", "Mix of capital and small letters, numbers and symbols.", "Not your name or birthday.", "Example: Tiger#River27 — easy to remember, hard to guess."]),
  ],
  "Coding with Scratch: Sprites, Loops and Events": [
    mcq("A character in Scratch is called a", ["block", "sprite", "stage", "loop"], 1, ["Sprites are the characters/objects."], "basic"),
    long("Write a Scratch script so a cat moves and says 'Hello' when the green flag is clicked.", ["When green flag clicked (event block).", "repeat 10 → move 10 steps.", "say 'Hello' for 2 seconds.", "Click the green flag to test; change numbers to see the effect."]),
  ],
};

export const COMPUTER_7: Bank = {
  "Presentation Software: Slides, Transitions and Animation": [
    mcq("A transition is applied to", ["a word", "a slide change", "a picture border", "the file name"], 1, ["Transitions are effects between slides."], "basic"),
    short("Give two tips for a good presentation.", ["Few words per slide, large readable fonts.", "Use pictures and consistent colours."], "moderate"),
    long("Write the steps to create a 3-slide presentation with a title, a picture and an animation.", ["New presentation → choose Title slide; type the title.", "New slide → add text; Insert → Picture.", "Select the picture → Animations → choose an effect.", "Add a third slide for summary.", "Slide Show → From Beginning to preview."]),
  ],
  "Introduction to Spreadsheets": [
    short("What is the difference between a row and a column?", ["Rows run across and are numbered (1, 2, 3).", "Columns run down and are lettered (A, B, C)."], "moderate"),
    mcq("Rows in a spreadsheet are named with", ["letters", "numbers", "symbols", "colours"], 1, ["Rows: 1, 2, 3…; columns: A, B, C…"], "basic"),
    long("Create a marks sheet for 5 students in 3 subjects and find each student's total.", ["Enter names in A2:A6 and subject marks in B, C, D.", "In E2 type =B2+C2+D2 (or =SUM(B2:D2)).", "Drag the fill handle down to E6.", "Totals update automatically if marks change."]),
  ],
  "Algorithms and Flowcharts": [
    mcq("A diamond shape in a flowchart shows", ["start", "a decision", "input", "process"], 1, ["Decision (Yes/No)."], "basic"),
    long("Write an algorithm and describe a flowchart to check whether a number is even or odd.", ["Start; input number N.", "If N mod 2 = 0 → print 'Even'.", "Else → print 'Odd'.", "Stop. Flowchart: oval → parallelogram → diamond → two rectangles/outputs → oval."]),
  ],
  "Cyber Safety and Netiquette": [
    short("What is phishing?", ["Fake messages or sites that trick you into sharing passwords or bank details.", "Check links and never share OTPs."], "moderate"),
    long("List five rules of netiquette.", ["Be polite; avoid ALL CAPS (shouting).", "Do not share others' photos without permission.", "Give credit for others' work.", "Think before posting — it stays online.", "Respect privacy and report bullying."]),
  ],
  "Block Coding: Conditions and Variables": [
    mcq("A variable is used to", ["draw a sprite", "store a value that can change", "end a program", "change the backdrop only"], 1, ["Variables store data like score."], "basic"),
    short("What does an 'if–then–else' block do?", ["Checks a condition.", "Runs one set of blocks if true, another if false."], "moderate"),
    long("Design a simple game in block coding where the score increases by 1 when a sprite touches an apple.", ["Create variable 'score'; set score to 0 when green flag clicked.", "Forever: if touching Apple then change score by 1.", "Move apple to a random position after touching.", "Show score on stage; end game at score 10."]),
  ],
};

export const COMPUTER_8: Bank = {
  "Spreadsheets: Formulas, Functions and Charts": [
    mcq("Which function finds the highest value?", ["MIN", "MAX", "AVG", "COUNT"], 1, ["=MAX(range)."], "basic"),
    long("Explain relative and absolute cell references with an example.", ["Relative (A1) changes when a formula is copied.", "Absolute ($A$1) stays fixed.", "Example: =B2*$E$1 to multiply prices by a fixed tax rate in E1.", "Copying down changes B2→B3 but keeps $E$1."]),
  ],
  "Introduction to Python Programming": [
    mcq("Which symbol starts a comment in Python?", ["//", "#", "/*", "--"], 1, ["# begins a comment."], "basic"),
    long("Write a Python program to input two numbers and print the larger.", ["a = int(input('Enter a: '))", "b = int(input('Enter b: '))", "if a > b: print(a)", "else: print(b)", "Indentation shows which lines belong to if/else."]),
  ],
  "Computer Networks and the Internet": [
    mcq("A device that connects a home network to the internet is a", ["printer", "router/modem", "scanner", "speaker"], 1, ["Router/modem."], "basic"),
    long("What is an IP address and how does a web page reach your browser?", ["IP address — unique number identifying a device on a network.", "You type a URL; DNS converts it to the server's IP address.", "Browser sends a request (HTTP/HTTPS) to the server.", "Server sends the page back in packets; browser displays it."]),
  ],
  "Artificial Intelligence Basics": [
    short("How is AI different from a normal program?", ["A normal program follows fixed rules written by people.", "AI learns patterns from data and improves with examples."], "moderate"),
    mcq("Machine learning means a computer", ["is switched off", "learns patterns from data", "only plays music", "never improves"], 1, ["Learns from examples."], "basic"),
    long("Discuss two benefits and two concerns of AI.", ["Benefits: faster diagnosis in health; translation and accessibility tools.", "Concerns: bias in data can cause unfair results.", "Privacy of personal data; misuse like deepfakes.", "Humans should check AI decisions."]),
  ],
  "Digital Footprint and Data Privacy": [
    mcq("A digital footprint is", ["your shoe size", "the trail of data you leave online", "a virus", "a password"], 1, ["Posts, searches, likes, location."], "basic"),
    short("Give two ways to reduce your digital footprint.", ["Set accounts to private; limit personal info.", "Delete old accounts; think before posting."], "moderate"),
    long("Why should apps' permissions be checked before installing?", ["Apps may ask for contacts, camera, location they don't need.", "Data can be sold or misused.", "Allow only required permissions.", "Install from trusted stores and read reviews."]),
  ],
};

export const COMPUTER_9: Bank = {
  "Communication Skills – I": [
    mcq("Which is a non-verbal communication?", ["Letter", "Gesture", "Phone call", "Email"], 1, ["Body language and gestures."], "basic"),
    short("Name the elements of the communication cycle.", ["Sender, message, channel.", "Receiver, feedback."], "moderate"),
    long("What are the 7 Cs of effective communication?", ["Clear, concise, concrete.", "Correct, coherent.", "Complete, courteous.", "Following them avoids misunderstanding."]),
  ],
  "Self-Management Skills – I": [
    mcq("Knowing your strengths and weaknesses is", ["self-awareness", "stress", "teamwork", "networking"], 0, ["Self-awareness."], "basic"),
    long("How can students manage stress before exams?", ["Plan and follow a timetable.", "Exercise, sleep and eat well.", "Practise breathing/yoga.", "Talk to family or teachers; avoid comparing with others."]),
  ],
  "ICT Skills – I": [
    mcq("The shortcut to copy is", ["Ctrl + V", "Ctrl + C", "Ctrl + X", "Ctrl + Z"], 1, ["Ctrl + C copies."], "basic"),
    short("Differentiate hardware and software.", ["Hardware: physical parts (keyboard, CPU).", "Software: programs (OS, apps)."], "moderate"),
    long("List basic computer care and safety practices.", ["Keep away from dust, food and water.", "Shut down properly; use surge protectors.", "Install antivirus and update software.", "Back up important files."]),
  ],
  "Entrepreneurial Skills – I": [
    mcq("An entrepreneur is someone who", ["only works for others", "starts and runs a business", "only invests in shares", "never takes risks"], 1, ["Starts a business and takes risks."], "basic"),
    short("Give two qualities of a successful entrepreneur.", ["Creativity and risk-taking.", "Hard work and decision-making."], "moderate"),
    long("How does entrepreneurship help society?", ["Creates jobs.", "Solves local problems with new products.", "Uses local resources and skills.", "Contributes to economic growth."]),
  ],
  "Green Skills – I": [
    mcq("Which is a renewable energy source?", ["Coal", "Solar", "Diesel", "Natural gas"], 1, ["Solar energy is renewable."], "basic"),
    long("Explain the 3 Rs with examples from school.", ["Reduce — print on both sides, avoid disposable cups.", "Reuse — use old notebooks for rough work.", "Recycle — separate paper and plastic in bins.", "Reduces waste and saves resources."]),
  ],
  "Introduction to IT–ITeS Industry": [
    short("What is BPO?", ["Business Process Outsourcing.", "Companies hire others for tasks like customer support."], "moderate"),
    long("Describe career opportunities in the IT–ITeS sector.", ["Data entry operator, domestic data entry.", "Software developer, web designer.", "Customer support executive (BPO).", "Network/system administrator; growing demand in India."]),
  ],
  "Data Entry and Keyboarding Skills": [
    short("What is touch typing?", ["Typing without looking at the keyboard.", "Uses all fingers with home-row positions."], "moderate"),
    long("Describe correct ergonomics while typing.", ["Sit straight with feet flat on the floor.", "Screen at eye level, about an arm's length away.", "Wrists straight, elbows at 90°.", "Take short breaks to rest eyes and hands."]),
  ],
  "Digital Documentation": [
    mcq("Which software is used for word processing?", ["LibreOffice Writer", "Calc", "Impress", "Base"], 0, ["Writer is the word processor."], "basic"),
    short("What are styles in a document?", ["Sets of formatting (font, size, spacing) saved with a name.", "Apply consistent headings quickly."], "moderate"),
    long("Write steps to insert a table, add a header/footer and page numbers.", ["Table → Insert Table → choose rows and columns.", "Insert → Header and Footer → Header → Default.", "Click in the footer → Insert → Field → Page Number.", "Save the document."]),
  ],
  "Electronic Spreadsheet": [
    mcq("Every formula in a spreadsheet starts with", ["#", "=", "$", "@"], 1, ["Formulas begin with '='."], "basic"),
    short("What is the difference between a function and a formula?", ["Formula: user-written expression (=A1+B1).", "Function: built-in formula (=SUM(A1:B1))."], "moderate"),
    long("Write steps to sort data and create a bar chart of marks.", ["Select the data range.", "Data → Sort → choose column and order.", "Insert → Chart → Bar.", "Add title and axis labels; Finish."]),
  ],
  "Digital Presentation": [
    mcq("Slide Sorter view is used to", ["type text", "rearrange slides", "record audio", "print only"], 1, ["See and reorder all slides."], "basic"),
    short("What is a slide master?", ["Template controlling design of all slides.", "Change once, applies everywhere."], "moderate"),
    long("Write steps to create a presentation with a template, images, transitions and slide show.", ["File → New → Presentation; choose a template.", "Add slides and text; Insert → Image.", "Slide → Slide Transition → choose effect.", "Slide Show → Start from First Slide."]),
  ],
};

export const COMPUTER_10: Bank = {
  "Communication Skills – II": [
    mcq("Active listening means", ["interrupting often", "paying full attention and giving feedback", "looking away", "thinking of your reply only"], 1, ["Focus and respond."], "basic"),
    short("Name two barriers to effective communication.", ["Physical (noise), language.", "Emotional, cultural."], "moderate"),
    long("How do you write a good professional email?", ["Clear subject line.", "Polite greeting; short, focused body.", "Proper grammar; attachments mentioned.", "Professional closing and signature."]),
  ],
  "Self-Management Skills – II": [
    mcq("SMART goals are", ["vague", "Specific, Measurable, Achievable, Relevant, Time-bound", "secret", "random"], 1, ["SMART framework."], "basic"),
    short("What is time management?", ["Planning and using time effectively.", "Prioritise tasks; avoid procrastination."], "moderate"),
    long("Set a SMART goal for improving your maths score and explain each part.", ["Specific: improve algebra scores.", "Measurable: from 60% to 80%.", "Achievable: practise 30 minutes daily.", "Relevant: needed for board exams; Time-bound: by the pre-boards in January."]),
  ],
  "ICT Skills – II": [
    mcq("Which is an example of an operating system for mobiles?", ["Android", "MS Excel", "Google Docs", "Paint"], 0, ["Android."], "basic"),
    short("What is the use of a file extension?", ["Shows the file type (.docx, .jpg).", "Helps the OS choose the right app."], "moderate"),
    long("Explain the importance of updating software and using antivirus.", ["Updates fix bugs and security holes.", "Antivirus detects and removes malware.", "Prevents data theft and system damage.", "Schedule regular scans and backups."]),
  ],
  "Entrepreneurial Skills – II": [
    mcq("A business plan describes", ["only expenses", "goals, market, finances and strategy", "employee holidays", "only the name"], 1, ["Roadmap for the business."], "basic"),
    short("Differentiate a wage employee and an entrepreneur.", ["Employee works for a salary.", "Entrepreneur owns the business and bears risk."], "moderate"),
    long("Describe the steps to start a small business.", ["Identify a need/idea; research the market.", "Prepare a business plan and budget.", "Arrange funds; register the business.", "Launch, market, and review feedback."]),
  ],
  "Green Skills – II": [
    mcq("Sustainable development meets", ["only present needs", "present needs without harming the future", "only future needs", "industry needs only"], 1, ["Definition of sustainability."], "basic"),
    short("Give two examples of green jobs.", ["Solar panel installer.", "Waste management and recycling workers."], "moderate"),
    long("How can IT reduce environmental impact?", ["Paperless offices and e-documents.", "Video meetings reduce travel.", "Energy-efficient devices and cloud servers.", "Proper e-waste recycling."]),
  ],
  "Digital Documentation (Advanced)": [
    mcq("Mail merge needs a main document and a", ["chart", "data source", "virus", "slide"], 1, ["Data source with names/addresses."], "basic"),
    long("Write the steps to create and use a template in a word processor.", ["Design a document with styles, header, logo.", "File → Templates → Save as Template.", "File → New → Templates → select it.", "Every new document starts with the same format."]),
  ],
  "Electronic Spreadsheet (Advanced)": [
    mcq("Which tool summarises large data by categories?", ["Goal Seek", "Pivot Table", "Spell check", "Find"], 1, ["Pivot Table (DataPilot)."], "basic"),
    long("What is Scenario Manager? Give an example.", ["Stores different sets of input values (scenarios).", "Compare outcomes quickly.", "Example: monthly savings with best, normal and worst income.", "Tools → Scenarios to create and switch."]),
  ],
  "Database Management System": [
    long("Write SQL-style steps (or Base steps) to create a table Student(RollNo, Name, Marks) and list students with marks > 80.", ["Create table with fields RollNo (Integer, primary key), Name (Text), Marks (Integer).", "Enter records in datasheet view.", "Create a query: SELECT Name, Marks FROM Student WHERE Marks > 80;", "Run the query to see results."]),
  ],
  "Web Applications and Security": [
    mcq("Which of these is a web application?", ["Notepad", "Online banking", "Calculator (offline)", "Paint"], 1, ["Runs in a browser over the internet."], "basic"),
    long("Explain cookies, firewalls and how to stay safe while shopping online.", ["Cookies — small files websites store to remember you.", "Firewall — blocks unauthorised network access.", "Shop on https sites; use trusted payment gateways.", "Never save card details on shared computers; check for OTP."]),
  ],
};

const ART_MID: Bank = {
  "Visual Arts": [
    short("What is the difference between warm and cool colours? Give two of each.", ["Warm colours (red, orange) feel lively.", "Cool colours (blue, green) feel calm."], "moderate"),
    long("Describe how to make a simple Warli painting.", ["Use a brown/red background (mud colour).", "Draw with white paint using basic shapes — circles, triangles, lines.", "Human figures: two triangles joined at tips with a circle head.", "Show daily life — farming, dancing in a circle.", "Fill the space with patterns of trees and animals."]),
  ],
  Music: [
    short("What is a raga?", ["A set of notes arranged in a pattern to create a mood.", "Each raga has its own ascent and descent (aroha, avaroha)."], "moderate"),
    mcq("A tabla is a", ["string instrument", "percussion instrument", "wind instrument", "keyboard"], 1, ["Played by striking — percussion."], "basic"),
    long("Name the four families of musical instruments with examples.", ["Tat (string) — sitar, veena.", "Sushir (wind) — flute, shehnai.", "Avanaddha (membrane) — tabla, mridangam.", "Ghana (solid) — manjira, ghatam."]),
  ],
  Dance: [
    short("What are mudras in Indian dance?", ["Hand gestures that express meaning.", "Used to tell stories — e.g. lotus, deer."], "moderate"),
    long("Name four folk dances of India with their states.", ["Bhangra — Punjab.", "Garba — Gujarat.", "Bihu — Assam.", "Ghoomar — Rajasthan; Lavani — Maharashtra."]),
  ],
  Theatre: [
    short("Why are costumes and props important in a play?", ["They show who the character is and when/where the story happens.", "They help the audience imagine the scene."], "moderate"),
    mcq("A short play without words, using only actions, is", ["mime", "opera", "monologue", "radio drama"], 0, ["Mime uses gestures and expressions."], "basic"),
    long("How would you plan a 5-minute class skit on 'Save Water'?", ["Write a simple script with 3–4 characters.", "Assign roles; decide props (bucket, tap).", "Rehearse dialogues and movements.", "Begin with a problem, show a solution, end with a message."]),
  ],
};

const ART_SEC: Bank = {
  "Visual Arts": [
    short("What is the difference between a sketch and a painting?", ["A sketch is a quick drawing, usually in pencil, to plan ideas.", "A painting uses colour and is a finished work."], "moderate"),
    long("Explain the elements of art.", ["Line, shape and form.", "Colour and value (light/dark).", "Texture and space.", "Artists combine them using principles like balance and contrast."]),
  ],
  Music: [
    short("What is tala in Indian music?", ["The rhythmic cycle of beats.", "Example: Teentaal has 16 beats."], "moderate"),
    mcq("Hindustani and Carnatic are", ["dance forms", "classical music traditions", "painting styles", "instruments"], 1, ["North and South Indian classical music."], "basic"),
    long("Differentiate Hindustani and Carnatic music.", ["Hindustani — North India; Persian influence; ragas linked to time of day.", "Carnatic — South India; composition-based (kritis).", "Instruments: sitar, tabla vs veena, mridangam.", "Both are based on raga and tala."]),
  ],
  Dance: [
    short("Name the eight classical dances recognised by the Sangeet Natak Akademi.", ["Bharatanatyam, Kathak, Kathakali, Kuchipudi.", "Odissi, Manipuri, Mohiniyattam, Sattriya."], "moderate"),
    long("What is the role of abhinaya in classical dance?", ["Abhinaya is expression.", "Angika — body; vachika — speech/song.", "Aharya — costume/make-up; sattvika — emotions.", "Together they communicate the story (rasa) to the audience."]),
  ],
  Theatre: [
    short("Name two traditional theatre forms of India.", ["Yakshagana (Karnataka).", "Nautanki (Uttar Pradesh); Tamasha (Maharashtra)."], "moderate"),
    mcq("Nukkad natak is", ["a stage opera", "street theatre", "a puppet show", "a film"], 1, ["Performed in public streets."], "basic"),
    long("Why is street theatre an effective tool for social awareness?", ["Performed where people gather — no tickets needed.", "Simple language, songs and slogans.", "Direct interaction with the audience.", "Used for topics like cleanliness, girl education, voting."]),
  ],
};

const PE_MID: Bank = {
  "Fitness and Warm-up": [
    short("Name two components of fitness and one exercise for each.", ["Strength — push-ups.", "Endurance — skipping or jogging."], "moderate"),
    mcq("Which is a warm-up activity?", ["Sleeping", "Light jogging", "Eating", "Reading"], 1, ["Raises heart rate gradually."], "basic"),
    long("Plan a 10-minute warm-up and cool-down routine.", ["Warm-up: 3 min jogging, 2 min arm/leg swings.", "Dynamic stretches — high knees, lunges.", "Cool-down: slow walk 3 min.", "Static stretches for hamstrings, calves, shoulders (hold 15–20 s)."]),
  ],
  "Games and Sports: Rules and Skills": [
    short("Name two skills in basketball.", ["Dribbling and passing.", "Shooting and rebounding."], "moderate"),
    long("What is sportsmanship? Give examples.", ["Playing fairly and respecting rules.", "Shaking hands with opponents.", "Accepting the referee's decision.", "Helping an injured player; being humble in victory."]),
  ],
  "Yoga: Asanas and Pranayama": [
    short("Give two rules to follow while doing yoga.", ["Practise on an empty stomach, on a mat.", "Breathe normally and do not force the body."], "moderate"),
    mcq("Tadasana is also called the", ["tree pose", "mountain pose", "cobra pose", "child pose"], 1, ["Tada = mountain."], "basic"),
    long("Describe the steps and benefits of Vrikshasana.", ["Stand straight; place right sole on the inner left thigh.", "Join palms above the head; balance and breathe normally.", "Hold 20–30 s; repeat on the other leg.", "Benefits: balance, concentration, strong legs."]),
  ],
  "Health, Hygiene and Nutrition": [
    short("Why is drinking enough water important?", ["Keeps the body cool and hydrated.", "Helps digestion and removes wastes."], "moderate"),
    mcq("Which food is rich in protein?", ["Rice", "Pulses", "Sugar", "Oil"], 1, ["Dals/pulses."], "basic"),
    long("List good personal hygiene habits and why they matter.", ["Wash hands before eating and after toilet.", "Bathe daily, brush twice, trim nails.", "Wear clean clothes.", "Prevents infections and keeps you healthy and confident."]),
  ],
};

const PE_SEC: Bank = {
  "Physical Fitness and Its Components": [
    mcq("Which test measures flexibility?", ["Sit and reach", "50 m dash", "Push-ups", "Shuttle run"], 0, ["Sit-and-reach test."], "basic"),
    long("Differentiate health-related and skill-related fitness.", ["Health-related: endurance, strength, flexibility, body composition.", "Skill-related: speed, agility, balance, coordination, reaction time, power.", "Health fitness prevents disease.", "Skill fitness improves sports performance."]),
  ],
  "Yoga for Healthy Living": [
    mcq("Anulom-Vilom is a type of", ["asana", "pranayama", "meditation pose", "dance"], 1, ["Alternate nostril breathing."], "basic"),
    short("Give two benefits of regular yoga.", ["Improves flexibility and posture.", "Reduces stress and improves focus."], "moderate"),
    long("Suggest yoga practices for managing stress and explain how they help.", ["Pranayama (anulom-vilom, bhramari) calms breathing.", "Balasana and shavasana relax muscles.", "Meditation improves attention.", "Regular practice balances hormones and sleep."]),
  ],
  "Safety and First Aid": [
    long("A classmate faints in the assembly. What first aid will you give?", ["Lay the person on their back in a cool, airy place.", "Raise the legs about 30 cm to send blood to the brain.", "Loosen tight clothing; keep people away.", "If they do not recover in a minute, call the school nurse/doctor; give water only after they are fully conscious."]),
    mcq("The first step for a nosebleed is to", ["tilt head back", "lean forward and pinch the nose", "lie flat", "drink water"], 1, ["Prevents swallowing blood."], "basic"),
    short("What should you do for a minor burn?", ["Cool under running water for 10–20 minutes.", "Cover with a clean cloth; don't apply ice or butter."], "moderate"),
  ],
  "Health, Nutrition and Lifestyle Diseases": [
    mcq("Which is a lifestyle disease?", ["Malaria", "Type 2 diabetes", "Cholera", "Measles"], 1, ["Linked to diet and inactivity."], "basic"),
    short("What is BMI?", ["Body Mass Index = weight (kg) ÷ height² (m²).", "Normal range ≈ 18.5–24.9."], "moderate"),
    long("How can lifestyle diseases be prevented among teenagers?", ["Balanced diet; less junk food and sugar.", "60 minutes of physical activity daily.", "Limit screen time; adequate sleep.", "Avoid tobacco and alcohol; regular check-ups."]),
  ],
  "Sports Skills and Training": [
    mcq("Training that alternates hard effort and rest is", ["interval training", "sleeping", "stretching only", "massage"], 0, ["Interval training."], "basic"),
    short("What is the principle of progression in training?", ["Gradually increase load/intensity.", "Avoids injury and improves fitness steadily."], "moderate"),
    long("Plan a weekly training schedule for a school athlete.", ["Mon/Thu: endurance runs.", "Tue/Fri: strength training (body-weight exercises).", "Wed: skill drills and flexibility.", "Sat: practice match; Sun: rest and recovery."]),
  ],
};

const VOCATIONAL: Bank = {
  "Work with Life Forms": [
    mcq("Composting turns kitchen waste into", ["plastic", "manure", "metal", "glass"], 1, ["Organic manure."], "basic"),
    long("Plan a school project to grow vegetables in containers.", ["Choose crops like spinach, tomato, coriander.", "Prepare pots with soil and compost; ensure drainage.", "Sow seeds; water and place in sunlight.", "Keep a growth log; harvest and share produce."]),
  ],
  "Work with Machines and Materials": [
    mcq("Which tool is used to tighten screws?", ["Hammer", "Screwdriver", "Saw", "Pliers only"], 1, ["Screwdriver."], "basic"),
    long("Describe how to make a simple bird feeder from a plastic bottle.", ["Clean a bottle; make two holes near the bottom with adult help.", "Push a stick through for a perch.", "Make small holes above for seeds to come out.", "Fill with grains, tie with string, hang from a tree."]),
  ],
  "Work in Human Services": [
    short("Why are communication skills important in human-service jobs?", ["Workers deal with people directly.", "Clear, polite talk builds trust and avoids mistakes."], "moderate"),
    mcq("Which is a human-service job?", ["Nurse", "Robot", "Tractor", "Computer chip"], 0, ["Nurses care for people."], "basic"),
    long("Plan a 'Kitchen Garden Café' or school stall: list roles and skills needed.", ["Cashier — counting money, honesty.", "Cook/helper — hygiene, food handling.", "Server — politeness and communication.", "Manager — planning, inventory, teamwork."]),
  ],
};

export const SKILL_BANKS: Record<string, Bank> = {
  "6-computer": COMPUTER_6,
  "7-computer": COMPUTER_7,
  "8-computer": COMPUTER_8,
  "9-computer": COMPUTER_9,
  "10-computer": COMPUTER_10,
  "6-art": ART_MID,
  "7-art": ART_MID,
  "8-art": ART_MID,
  "9-art": ART_SEC,
  "10-art": ART_SEC,
  "6-pe": PE_MID,
  "7-pe": PE_MID,
  "8-pe": PE_MID,
  "9-pe": PE_SEC,
  "10-pe": PE_SEC,
  "6-vocational": VOCATIONAL,
  "7-vocational": VOCATIONAL,
  "8-vocational": VOCATIONAL,
};
