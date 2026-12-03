import { ch, long, mcq, part, short, syllabus } from "./build";

const H = "History";
const G = "Geography";
const P = "Political Science";
const E = "Economics";

/** Social Science: Exploring Society: India and Beyond (Std 6–8), new NCERT book (Std 9, 2026), four books (Std 10). */
export const SST = [
  syllabus(6, "sst", "Exploring Society: India and Beyond (NCERT)", [
    ch("Locating Places on the Earth", [
      mcq("The 0° longitude is called the", ["Equator", "Prime Meridian", "Tropic of Cancer", "International Date Line"], 1, ["It passes through Greenwich, London."]),
      short("Why is Indian Standard Time 5 h 30 min ahead of GMT?", [
        "IST is based on the 82½° E meridian.",
        "The Earth turns 1° in 4 minutes, so 82.5 × 4 = 330 minutes.",
        "330 minutes = 5 hours 30 minutes ahead of Greenwich.",
      ]),
    ]),
    ch("Oceans and Continents", [
      short("Name the continents and the largest ocean.", [
        "Seven continents: Asia, Africa, North America, South America, Antarctica, Europe, Australia.",
        "The Pacific is the largest and deepest ocean.",
      ], "basic"),
    ]),
    ch("Landforms and Life", [
      short("How do mountains, plateaus and plains affect how people live?", [
        "Plains: fertile soil, so dense population and farming.",
        "Mountains: cold, steep land; terrace farming, tourism, sparse population.",
        "Plateaus: rich in minerals, so mining is common.",
      ]),
    ]),
    ch("Timeline and Sources of History", [
      short("What do BCE and CE mean on a timeline?", [
        "BCE = Before Common Era; years count backwards towards year 1.",
        "CE = Common Era; years count forwards from year 1.",
        "There is no year 0.",
      ]),
    ]),
    ch("India, That Is Bharat", [
      short("Give two ancient names used for the Indian subcontinent.", [
        "Bharata / Bharatavarsha, found in ancient texts and the Constitution.",
        "Jambudvipa, used in old texts.",
        "Outsiders used names like 'Hindu'/'India' from the river Sindhu.",
      ]),
    ]),
    ch("The Beginnings of Indian Civilisation", [
      mcq("The Great Bath was found at", ["Harappa", "Mohenjo-daro", "Lothal", "Kalibangan"], 1, ["One of the best-known structures of the Harappan civilisation."]),
      short("List three features of Harappan cities.", [
        "Planned streets in a grid pattern.",
        "Covered drainage systems and standard baked bricks.",
        "Granaries, dockyards (Lothal) and seals used in trade.",
      ]),
    ]),
    ch("India's Cultural Roots", [
      short("Name some knowledge traditions of ancient India.", [
        "The Vedas and Upanishads (philosophy).",
        "Buddhism and Jainism teaching non-violence.",
        "Ayurveda, mathematics and astronomy.",
      ]),
    ]),
    ch("Unity in Diversity, or 'Many in the One'", [
      short("Give examples of India's unity in diversity.", [
        "Many languages, religions, foods and festivals.",
        "Shared values, epics (Ramayana, Mahabharata) and national symbols.",
        "People celebrate each other's festivals.",
      ]),
    ]),
    ch("Family and Community", [
      short("How does a community help its members?", [
        "Members support each other in good and difficult times.",
        "They share resources and work together (e.g. cleaning a village pond).",
        "Families pass on values and traditions.",
      ], "basic"),
    ]),
    ch("Grassroots Democracy — Part 1: Governance", [
      short("What are the three organs of government?", [
        "Legislature — makes laws.",
        "Executive — implements laws.",
        "Judiciary — interprets laws and settles disputes.",
      ]),
    ]),
    ch("Grassroots Democracy — Part 2: Local Government in Rural Areas", [
      mcq("The Gram Sabha consists of", ["only the sarpanch", "all adult voters of the panchayat area", "ward members only", "government officials"], 1, ["Every adult voter in the panchayat area is a member."]),
    ]),
    ch("Grassroots Democracy — Part 3: Local Government in Urban Areas", [
      short("Name two urban local bodies and two of their functions.", [
        "Municipal Corporation (large cities) and Municipal Council (smaller towns).",
        "Functions: water supply, garbage collection, street lights, roads.",
      ]),
    ]),
    ch("The Value of Work", [
      short("What is the difference between economic and non-economic activities?", [
        "Economic activities earn money (farmer selling crops, teacher's salary).",
        "Non-economic activities are done out of love or duty (cooking for family, volunteering).",
        "Both are valuable to society.",
      ]),
    ]),
    ch("Economic Activities Around Us", [
      short("Classify into sectors: farming, making cloth, banking.", [
        "Farming — primary sector (uses natural resources directly).",
        "Making cloth — secondary sector (manufacturing).",
        "Banking — tertiary sector (services).",
      ]),
    ]),
  ]),

  syllabus(7, "sst", "Exploring Society: India and Beyond Part 1 & Part 2 (NCERT)", [
    ...part("Part 1", [
      ch("Geographical Diversity of India", [
        short("Name the major physical divisions of India.", [
          "The Himalayas, the Northern Plains and the Thar Desert.",
          "The Peninsular Plateau and the Coastal Plains.",
          "The islands — Andaman & Nicobar and Lakshadweep.",
        ]),
      ]),
      ch("Understanding the Weather", [
        short("What is the difference between weather and climate?", [
          "Weather: day-to-day condition of the atmosphere at a place.",
          "Climate: average weather of a place over many years (30+).",
          "Elements: temperature, rainfall, humidity, wind.",
        ]),
      ]),
      ch("Climates of India", [
        mcq("Most of India's rainfall comes from the", ["Western disturbances", "Southwest monsoon", "Northeast trade winds", "Cyclones only"], 1, ["The southwest monsoon (June–September) brings most rain."]),
      ]),
      ch("New Beginnings: Cities and States", [
        short("What were the mahajanapadas?", [
          "Sixteen large kingdoms/republics of about 6th century BCE.",
          "They had capitals, armies and collected taxes.",
          "Examples: Magadha, Kosala, Vajji (a republic).",
        ]),
      ]),
      ch("The Rise of Empires", [
        short("How did Ashoka spread his message of dhamma?", [
          "After the Kalinga war he gave up conquest by force.",
          "He inscribed edicts on rocks and pillars across his empire.",
          "He sent officials and messengers to spread tolerance and non-violence.",
        ]),
      ]),
      ch("The Age of Reorganisation", [
        short("Name two kingdoms that rose after the Mauryas.", [
          "The Shungas in the north and the Satavahanas in the Deccan.",
          "The Kushanas in the northwest (Kanishka).",
        ]),
      ]),
      ch("The Gupta Era: An Age of Tireless Creativity", [
        short("Why is the Gupta period remembered for creativity?", [
          "Advances in mathematics and astronomy (Aryabhata).",
          "Literature by Kalidasa; art at Ajanta.",
          "Iron Pillar of Delhi shows metallurgy skill.",
        ]),
      ]),
      ch("How the Land Becomes Sacred", [
        short("Give examples of sacred places in India linked to nature.", [
          "Rivers like the Ganga and mountains like Kailash.",
          "Sacred groves protected by communities.",
          "Pilgrimage routes connect regions and people.",
        ]),
      ]),
      ch("From the Rulers to the Ruled: Types of Governments", [
        short("Compare monarchy and democracy.", [
          "Monarchy: a king or queen rules, usually by inheritance.",
          "Democracy: people elect their representatives.",
          "In a democracy power can change through elections.",
        ]),
      ]),
      ch("The Constitution of India — An Introduction", [
        mcq("The Constitution of India came into effect on", ["15 August 1947", "26 November 1949", "26 January 1950", "2 October 1950"], 2, ["Adopted on 26 November 1949; in force from 26 January 1950."]),
      ]),
      ch("From Barter to Money", [
        short("What were the problems of the barter system?", [
          "Double coincidence of wants was needed.",
          "No common measure of value.",
          "Goods were hard to divide, store or carry — money solved these.",
        ]),
      ]),
      ch("Understanding Markets", [
        short("Name three types of markets.", [
          "Weekly markets (haats).",
          "Neighbourhood shops and shopping malls.",
          "Online markets and wholesale markets.",
        ], "basic"),
      ]),
    ]),
    ...part("Part 2", [
      ch("The Story of Indian Farming", [
        short("How has Indian farming changed over time?", [
          "Early farming used simple tools and rainfall.",
          "Irrigation tanks, canals and wells expanded agriculture.",
          "The Green Revolution brought high-yield seeds and fertilisers.",
        ]),
      ]),
      ch("India and Her Neighbours", [
        short("Name India's land neighbours.", [
          "Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh, Myanmar.",
          "Sri Lanka and the Maldives are sea neighbours.",
        ], "basic"),
      ]),
      ch("Empires and Kingdoms: 6th to 10th Centuries", [
        short("Name two important dynasties of this period.", [
          "Pallavas and Chalukyas in the south.",
          "Pratiharas, Palas and Rashtrakutas (tripartite struggle for Kannauj).",
        ]),
      ]),
      ch("Turning Tides: 11th and 12th Centuries", [
        short("What were the achievements of the Chola dynasty?", [
          "Strong navy; expeditions to Sri Lanka and Southeast Asia.",
          "Brihadeeswara Temple at Thanjavur.",
          "Village assemblies and bronze sculpture.",
        ]),
      ]),
      ch("India, a Home to Many", [
        short("Why has India been home to many communities?", [
          "Trade and migration brought new people over centuries.",
          "Tolerance allowed different faiths to settle.",
          "Communities enriched language, food and culture.",
        ]),
      ]),
      ch("The State, the Government, and You", [
        short("How does government affect a citizen's daily life?", [
          "Provides roads, schools, hospitals and water.",
          "Makes and enforces laws for safety.",
          "Collects taxes to fund public services.",
        ]),
      ]),
      ch("Infrastructure: Engine of India's Development", [
        short("Why is infrastructure important for development?", [
          "Roads, railways and ports move goods and people.",
          "Electricity and the internet support industry.",
          "It creates jobs and connects markets.",
        ]),
      ]),
      ch("Banks and the Magic of Finance", [
        short("What are two main functions of a bank?", [
          "Accepting deposits and paying interest.",
          "Giving loans to people and businesses.",
          "Also: payments, safe keeping, digital transfers (UPI).",
        ]),
      ]),
    ]),
  ]),

  syllabus(8, "sst", "Exploring Society: India and Beyond Part 1 & Part 2 (NCERT)", [
    ...part("Part 1", [
      ch("Natural Resources and Their Use", [
        mcq("Which is a renewable resource?", ["Coal", "Petroleum", "Solar energy", "Natural gas"], 2, ["Solar energy is continuously replenished."]),
        short("What is sustainable development?", [
          "Meeting present needs without harming future generations.",
          "Using resources carefully and conserving them.",
        ]),
      ]),
      ch("Reshaping India's Political Map", [
        short("How did the Delhi Sultanate and Mughals change India's political map?", [
          "Large parts of north India came under one centralised rule.",
          "New administrative systems (iqta, mansabdari) were set up.",
          "Regional kingdoms resisted and later rose again.",
        ]),
      ]),
      ch("The Rise of the Marathas", [
        short("Why is Shivaji remembered as a great ruler?", [
          "Founded the Maratha kingdom (crowned 1674).",
          "Strong forts, navy and guerrilla warfare.",
          "Efficient administration with Ashtapradhan council.",
        ]),
      ]),
      ch("The Colonial Era in India", [
        mcq("The Battle of Plassey was fought in", ["1757", "1764", "1857", "1799"], 0, ["The East India Company defeated Siraj-ud-Daulah in 1757."]),
      ]),
      ch("Universal Franchise and India's Electoral System", [
        short("What is universal adult franchise?", [
          "Every citizen aged 18 or above can vote.",
          "No discrimination by religion, caste, gender, wealth or education.",
          "Elections are conducted by the Election Commission of India.",
        ]),
      ]),
      ch("The Parliamentary System: Legislature and Executive", [
        short("Name the two Houses of Parliament.", [
          "Lok Sabha — House of the People (elected directly).",
          "Rajya Sabha — Council of States (elected by state legislators).",
        ]),
      ]),
      ch("Factors of Production", [
        short("Name the four factors of production.", [
          "Land (natural resources).",
          "Labour (human effort).",
          "Capital (tools, machines, money).",
          "Entrepreneurship (organising the others).",
        ]),
      ]),
    ]),
    ...part("Part 2", [
      ch("World Geography: Some Glimpses", [
        short("Why do different regions of the world have different climates?", [
          "Distance from the equator (latitude).",
          "Altitude and distance from the sea.",
          "Winds and ocean currents.",
        ]),
      ]),
      ch("India's Long Road to Independence", [
        mcq("The Non-Cooperation Movement was launched in", ["1915", "1920", "1930", "1942"], 1, ["Gandhiji launched it in 1920."]),
      ]),
      ch("A Journey Through Indian Architecture", [
        short("Give two examples of Indian architectural styles.", [
          "Nagara (north Indian) and Dravida (south Indian) temple styles.",
          "Indo-Islamic architecture with domes and arches (Qutub Minar, Taj Mahal).",
        ]),
      ]),
      ch("The Role of the Judiciary in Our Society", [
        mcq("The highest court of India is the", ["High Court", "District Court", "Supreme Court", "Lok Adalat"], 2, ["The Supreme Court is the apex court."]),
      ]),
      ch("Citizenship: Rights and Duties", [
        short("Name two Fundamental Rights and two Fundamental Duties.", [
          "Rights: Right to Equality; Right to Freedom.",
          "Duties: respect the Constitution and national flag; protect the environment.",
        ]),
      ]),
      ch("Dynamics of Population", [
        short("What are the effects of rapid population growth?", [
          "Pressure on land, water and food.",
          "Unemployment and crowded cities.",
          "But a young population can also be a strength if educated.",
        ]),
      ]),
      ch("India's Urban Landscape", [
        short("Why do people migrate to cities?", [
          "Better jobs and higher incomes.",
          "Education and health facilities.",
          "Problems created: slums, traffic, pollution.",
        ]),
      ]),
      ch("Cultural Currents: 13th to 17th Centuries", [
        short("What were the Bhakti and Sufi movements?", [
          "Devotional movements stressing love for God over rituals.",
          "Saints like Kabir, Mirabai, Guru Nanak; Sufis like Nizamuddin Auliya.",
          "They promoted equality and harmony.",
        ]),
      ]),
    ]),
  ]),

  syllabus(9, "sst", "Social Science Part I & Part II (NCERT, 2026)", [
    ...part("Part 1", [
      ch("Understanding Social Science", [
        short("Why do we study social science?", [
          "To understand society, its past and how it works.",
          "To learn how people use land and resources.",
          "To become informed, responsible citizens.",
        ]),
      ]),
      ch("Shaping of the Earth's Surface", [
        short("Name the forces that shape the Earth's surface.", [
          "Endogenic (internal) forces: earthquakes, volcanoes, folding.",
          "Exogenic (external) forces: weathering and erosion by rivers, wind, glaciers.",
        ]),
      ]),
      ch("Atmosphere and Climate", [
        mcq("The ozone layer is in the", ["troposphere", "stratosphere", "mesosphere", "exosphere"], 1, ["It lies in the stratosphere and absorbs UV rays."]),
      ]),
      ch("Early Humans and Beginning of Civilisation", [
        short("How did farming change early human life?", [
          "People settled in villages instead of wandering.",
          "Food surplus allowed population growth and new crafts.",
          "This led to towns and civilisations.",
        ]),
      ]),
      ch("State and Society up to 1000 CE", [
        short("What were the main sources of revenue for early states?", [
          "Land tax from farmers.",
          "Taxes on trade and crafts.",
          "Tribute from defeated rulers.",
        ]),
      ]),
      ch("Democracy", [
        short("Give three features of democracy.", [
          "Rulers are elected by the people.",
          "Free and fair elections; one person, one vote, one value.",
          "Rule of law and respect for rights.",
        ]),
      ]),
      ch("Elections", [
        short("Why are elections necessary in a democracy?", [
          "People choose their representatives.",
          "They can change governments peacefully.",
          "Leaders remain accountable to voters.",
        ]),
      ]),
      ch("Building Blocks in Economics: The Problem of Choice", [
        short("Why do we face the problem of choice?", [
          "Human wants are unlimited.",
          "Resources (money, time, land) are limited.",
          "So we must choose; the next best option given up is the opportunity cost.",
        ]),
      ]),
      ch("The Price Puzzle: What Drives the Market", [
        short("How do demand and supply affect price?", [
          "If demand rises and supply stays the same, price rises.",
          "If supply rises and demand stays the same, price falls.",
          "Price settles where demand equals supply.",
        ]),
      ]),
    ]),
    ...part("Part 2", [
      ch("Oceans and Life", [
        short("Why are oceans important for life?", [
          "They regulate climate and produce much of Earth's oxygen (plankton).",
          "Provide food, minerals and trade routes.",
          "Ocean currents distribute heat around the globe.",
        ]),
      ]),
      ch("Life on Earth", [
        short("What is biodiversity and why should we protect it?", [
          "The variety of plants, animals and micro-organisms in a region.",
          "It keeps ecosystems balanced and provides food and medicine.",
          "Protected through national parks and biosphere reserves.",
        ]),
      ]),
      ch("Resistance and Resilience (1000–1700 CE)", [
        short("Give examples of resistance to invaders in this period.", [
          "Rajput kingdoms resisted the Delhi Sultanate.",
          "Vijayanagara empire in the south.",
          "Ahoms in Assam defeated the Mughals at Saraighat (1671).",
        ]),
      ]),
      ch("Governance and Public Policy", [
        short("What is public policy? Give an example.", [
          "A government plan of action to solve a public problem.",
          "Example: Mid-Day Meal scheme for school nutrition.",
          "Policies are made, implemented and reviewed.",
        ]),
      ]),
      ch("Managing Your Personal Finances", [
        short("Why should students learn to budget and save?", [
          "A budget plans spending within income.",
          "Saving builds funds for emergencies and goals.",
          "Banks pay interest on savings; avoid unnecessary debt.",
        ]),
      ]),
      ch("From Ideas to Startups", [
        short("What steps turn an idea into a startup?", [
          "Identify a real problem and an idea to solve it.",
          "Test the idea with users and build a small prototype.",
          "Arrange funding, form a team and launch.",
        ]),
      ]),
    ]),
  ]),

  syllabus(
    10,
    "sst",
    "India and the Contemporary World – II, Contemporary India – II, Democratic Politics – II, Understanding Economic Development (NCERT)",
    [
      ch("The Rise of Nationalism in Europe", [
        mcq("The architect of German unification was", ["Garibaldi", "Otto von Bismarck", "Mazzini", "Cavour"], 1, ["Bismarck led the unification of Germany (1871)."]),
      ], H),
      ch("Nationalism in India", [
        long("Explain the significance of the Salt March (1930).", [
          "Gandhiji walked from Sabarmati to Dandi (12 March–6 April 1930) and broke the salt law.",
          "Salt was used by everyone, so the tax was a powerful symbol of injustice.",
          "It started the Civil Disobedience Movement — boycotts, tax refusals, picketing.",
          "Wide participation including women; drew international attention.",
        ]),
      ], H),
      ch("The Making of a Global World", [
        short("What were the Bretton Woods institutions?", [
          "The IMF and the World Bank, set up in 1944.",
          "They managed the post-war world economy and financed reconstruction.",
        ]),
      ], H),
      ch("The Age of Industrialisation", [
        short("Why did handloom weavers in India suffer in the 19th century?", [
          "Cheap machine-made British cloth flooded Indian markets.",
          "Weavers could not get good cotton at fair prices.",
          "Export markets collapsed due to tariffs.",
        ]),
      ], H),
      ch("Print Culture and the Modern World", [
        short("How did print help the growth of nationalism in India?", [
          "Newspapers spread ideas across regions.",
          "Reformers and nationalists criticised colonial rule.",
          "Created a reading public that discussed politics.",
        ]),
      ], H),
      ch("Resources and Development", [
        mcq("Which soil is best for cotton?", ["Alluvial", "Black", "Laterite", "Red"], 1, ["Black (regur) soil holds moisture well."]),
      ], G),
      ch("Forest and Wildlife Resources", [
        short("Name two ways communities have conserved forests.", [
          "Chipko movement in the Himalayas.",
          "Sacred groves protected by local communities.",
          "Joint Forest Management with local people.",
        ]),
      ], G),
      ch("Water Resources", [
        short("What is rainwater harvesting? Give two methods.", [
          "Collecting and storing rainwater for later use or recharge.",
          "Rooftop harvesting (Rajasthan), tankas.",
          "Bamboo drip irrigation (Meghalaya).",
        ]),
      ], G),
      ch("Agriculture", [
        mcq("Which is a rabi crop?", ["Rice", "Wheat", "Cotton", "Jute"], 1, ["Sown in winter, harvested in spring."]),
      ], G),
      ch("Minerals and Energy Resources", [
        short("Give two advantages of solar energy in India.", [
          "India receives abundant sunshine.",
          "Renewable and pollution-free.",
          "Reduces dependence on firewood and fossil fuels.",
        ]),
      ], G),
      ch("Manufacturing Industries", [
        short("Why is the cotton textile industry important for India?", [
          "Contributes to industrial production and exports.",
          "Employs millions, from farmers to weavers.",
          "Supports handloom and small-scale sectors.",
        ]),
      ], G),
      ch("Lifelines of National Economy", [
        short("Why are roads important in India?", [
          "Cheaper to build than railways; reach hilly and rural areas.",
          "Provide door-to-door service.",
          "Feed railways, airports and ports.",
        ]),
      ], G),
      ch("Power Sharing", [
        short("Why is power sharing desirable?", [
          "Prudential: reduces conflict between social groups; ensures stability.",
          "Moral: it is the spirit of democracy — people affected should have a say.",
        ]),
      ], P),
      ch("Federalism", [
        mcq("Which subject is on the Union List?", ["Police", "Agriculture", "Defence", "Education"], 2, ["Defence is Union; police/agriculture are State; education is Concurrent."]),
      ], P),
      ch("Gender, Religion and Caste", [
        short("Give two steps taken to improve women's representation.", [
          "One-third seats reserved for women in panchayats and municipalities.",
          "Women's Reservation Act (2023) provides one-third seats in Lok Sabha and state assemblies.",
        ]),
      ], P),
      ch("Political Parties", [
        short("Give three functions of political parties.", [
          "Contest elections and form governments.",
          "Put forward policies and shape public opinion.",
          "Act as opposition and make laws.",
        ]),
      ], P),
      ch("Outcomes of Democracy", [
        short("Why is democracy considered a better form of government?", [
          "Accountable, responsive and legitimate government.",
          "Promotes equality and dignity of citizens.",
          "Allows peaceful resolution of conflicts.",
        ]),
      ], P),
      ch("Development", [
        mcq("Per capita income is", ["total income × population", "total income ÷ population", "population ÷ income", "savings ÷ population"], 1, ["Average income per person."]),
      ], E),
      ch("Sectors of the Indian Economy", [
        short("Classify: farming, manufacturing cloth, banking.", [
          "Farming — primary sector.",
          "Manufacturing cloth — secondary sector.",
          "Banking — tertiary (service) sector.",
        ]),
      ], E),
      ch("Money and Credit", [
        short("Why are formal sources of credit better than informal ones?", [
          "Banks and cooperatives charge lower interest.",
          "Regulated by the RBI.",
          "Borrowers are not exploited as by some moneylenders.",
        ]),
      ], E),
      ch("Globalisation and the Indian Economy", [
        short("What is a multinational corporation?", [
          "A company that owns or controls production in more than one country.",
          "Examples: Ford, Infosys, Unilever.",
          "MNCs spread production to reduce costs.",
        ]),
      ], E),
      ch("Consumer Rights", [
        short("Name three consumer rights.", [
          "Right to safety.",
          "Right to be informed.",
          "Right to choose, to seek redressal and to be heard.",
        ]),
      ], E),
    ],
  ),
];
