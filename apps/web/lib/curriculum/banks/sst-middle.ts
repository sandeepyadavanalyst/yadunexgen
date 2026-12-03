import { type Bank, long, mcq, short } from "../build";

/** Social Science Std 6–8 (Exploring Society) — one Basic, one Moderate and one Hard question per chapter. */
export const SST_6: Bank = {
  "Locating Places on the Earth": [
    mcq("Lines running east–west on a globe are", ["longitudes", "latitudes", "meridians", "time zones"], 1, ["Latitudes (parallels) run east–west."], "basic"),
    short("What are the cardinal directions?", ["North, South, East and West.", "Intermediate ones: NE, NW, SE, SW."], "moderate"),
    long("How do latitudes and longitudes help locate a place? Give India's extent.", ["They form a grid on the globe.", "A place's position = its latitude and longitude, e.g. Delhi ≈ 28.6° N, 77.2° E.", "India lies between about 8°4′ N–37°6′ N and 68°7′ E–97°25′ E.", "This grid is used in maps, GPS and navigation."]),
  ],
  "Oceans and Continents": [
    mcq("The smallest continent is", ["Europe", "Australia", "Antarctica", "South America"], 1, ["Australia is the smallest continent."], "basic"),
    short("Why is the Earth called the 'blue planet'?", ["About 71% of its surface is covered by water.", "It looks blue from space."], "moderate"),
    long("How do oceans affect climate and human life?", ["They store and distribute heat via ocean currents.", "Coastal places have moderate climate.", "Evaporation from oceans brings rain.", "Oceans provide fish, salt, minerals and sea routes for trade."]),
  ],
  "Landforms and Life": [
    mcq("A large flat land at a height is a", ["plain", "plateau", "valley", "delta"], 1, ["A plateau is raised flat land (tableland)."], "basic"),
    short("Why are river plains densely populated?", ["Fertile alluvial soil for farming.", "Water and easy transport; flat land for building."], "moderate"),
    long("Compare life in mountains and in plains.", ["Mountains: cold, steep; terrace farming, herding, tourism; sparse population.", "Transport is difficult; houses built for snow and rain.", "Plains: fertile, flat; intensive farming; dense population.", "Good roads, railways and cities develop in plains."]),
  ],
  "Timeline and Sources of History": [
    mcq("Inscriptions are writings on", ["paper", "hard surfaces like stone or metal", "cloth", "palm leaves only"], 1, ["Inscriptions are carved on stone/metal."], "basic"),
    short("Name two types of historical sources with examples.", ["Archaeological — coins, tools, buildings, inscriptions.", "Literary — Vedas, epics, travellers' accounts."], "moderate"),
    long("Arrange on a timeline: 2500 BCE (Harappan cities), 563 BCE (Buddha's birth), 320 CE (Gupta rule begins), 1947 CE. How many years between Buddha's birth and Gupta rule?", ["Order: 2500 BCE → 563 BCE → 320 CE → 1947 CE.", "From 563 BCE to 1 CE ≈ 563 years (no year 0).", "From 1 CE to 320 CE = 319 years.", "Total ≈ 563 + 319 = 882 years."]),
  ],
  "India, That Is Bharat": [
    mcq("Article 1 of the Constitution says", ["India is a union of states", "India, that is Bharat, shall be a Union of States", "India is a republic", "Hindi is the national language"], 1, ["Article 1: 'India, that is Bharat, shall be a Union of States.'"], "basic"),
    short("Where does the name 'India' come from?", ["From the river Sindhu (Indus).", "Persians called it 'Hindu', Greeks 'Indos', becoming 'India'."], "moderate"),
    long("How did ancient texts describe the land of India?", ["Vishnu Purana describes Bharata as the land north of the sea and south of the snowy mountains.", "Jambudvipa is used in Buddhist and other texts.", "These show an old idea of a shared cultural region.", "The Constitution adopted both names — India and Bharat."]),
  ],
  "The Beginnings of Indian Civilisation": [
    mcq("The Harappan civilisation grew mainly along the", ["Ganga", "Indus and Sarasvati", "Godavari", "Kaveri"], 1, ["Indus and Ghaggar-Hakra (Sarasvati) valleys."], "basic"),
    short("What do Harappan seals tell us?", ["Show animals and a script (not yet deciphered).", "Used in trade to mark goods."], "moderate"),
    long("Suggest reasons for the decline of Harappan cities.", ["Drying up of the Sarasvati river and climate change.", "Floods and shifting rivers.", "Decline of trade with Mesopotamia.", "People moved to smaller villages; the culture continued in new forms."]),
  ],
  "India's Cultural Roots": [
    mcq("The Upanishads are mainly about", ["warfare", "philosophy and the self", "trade", "farming"], 1, ["They discuss the self (atman) and ultimate reality (brahman)."], "basic"),
    short("What are the main teachings of Buddhism?", ["Life has suffering, caused by desire.", "Follow the Eightfold Path and the Middle Way."], "moderate"),
    long("Compare the teachings of Buddhism and Jainism.", ["Both rejected excessive rituals and stressed good conduct.", "Buddhism: Middle Path, Four Noble Truths, Eightfold Path.", "Jainism: strict non-violence (ahimsa), truth, non-possession.", "Both taught in people's languages (Pali, Prakrit)."]),
  ],
  "Unity in Diversity, or 'Many in the One'": [
    mcq("How many languages are in the Eighth Schedule?", ["14", "18", "22", "28"], 2, ["22 languages are listed."], "basic"),
    short("Give two examples of shared festivals across India.", ["Harvest festivals: Pongal, Bihu, Baisakhi, Makar Sankranti.", "Diwali, Eid and Christmas celebrated across communities."], "moderate"),
    long("How does diversity strengthen India?", ["Different regions contribute food, music, crafts and ideas.", "Shared values and Constitution unite people.", "Mixing of cultures creates new art and festivals.", "Respecting differences builds peace."]),
  ],
  "Family and Community": [
    mcq("A family with parents, grandparents and children living together is a", ["nuclear family", "joint family", "community", "society"], 1, ["Joint family includes several generations."], "basic"),
    short("What is the difference between a nuclear and a joint family?", ["Nuclear: parents and children.", "Joint: grandparents, uncles, aunts, cousins too."], "moderate"),
    long("How does a community help in times of need? Give an example.", ["Members share resources and labour.", "During floods, neighbours provide shelter and food.", "Community kitchens (langar) feed all.", "Shared festivals strengthen bonds."]),
  ],
  "Grassroots Democracy — Part 1: Governance": [
    mcq("Which organ of government makes laws?", ["Executive", "Legislature", "Judiciary", "Police"], 1, ["Legislature (Parliament/Assembly)."], "basic"),
    short("Why do we need a government?", ["Maintain law and order.", "Provide services — roads, schools, hospitals."], "moderate"),
    long("What is the separation of powers and why is it important?", ["Legislature makes laws, executive implements, judiciary interprets.", "No organ holds all power.", "Each checks the others.", "Prevents misuse of power and protects citizens' rights."]),
  ],
  "Grassroots Democracy — Part 2: Local Government in Rural Areas": [
    mcq("The head of a gram panchayat is the", ["mayor", "sarpanch", "collector", "MLA"], 1, ["Sarpanch / pradhan heads the gram panchayat."], "basic"),
    short("Name the three tiers of Panchayati Raj.", ["Gram Panchayat (village).", "Panchayat Samiti (block) and Zila Parishad (district)."], "moderate"),
    long("What are the functions of a gram panchayat and how does the gram sabha keep it accountable?", ["Functions: water supply, village roads, drainage, schools, welfare schemes.", "Gram sabha (all adult voters) approves plans and budgets.", "It questions the sarpanch on spending.", "This keeps local government transparent."]),
  ],
  "Grassroots Democracy — Part 3: Local Government in Urban Areas": [
    mcq("A municipal corporation is headed by the", ["sarpanch", "mayor", "governor", "chief minister"], 1, ["Mayor heads a municipal corporation."], "basic"),
    short("Name two sources of income of a municipal corporation.", ["Property tax and water tax.", "Grants from the state government."], "moderate"),
    long("How can citizens help their municipality keep the city clean?", ["Segregate wet and dry waste at home.", "Avoid littering and plastic.", "Report problems via helplines/apps.", "Participate in ward meetings and cleanliness drives."]),
  ],
  "The Value of Work": [
    mcq("Which is a non-economic activity?", ["A doctor treating patients for a fee", "A mother cooking for her family", "A farmer selling crops", "A shopkeeper selling goods"], 1, ["Done out of love, not for money."], "basic"),
    short("Why should all work be respected?", ["Every kind of work contributes to society.", "Cleaners, farmers and teachers are all needed."], "moderate"),
    long("Explain why unpaid household work is valuable even though it is not counted in income.", ["It supports family members' health and education.", "Without it, families would have to pay for these services.", "Mostly done by women; often invisible.", "Recognising it promotes equality."]),
  ],
  "Economic Activities Around Us": [
    mcq("Fishing belongs to the", ["primary sector", "secondary sector", "tertiary sector", "quaternary sector"], 0, ["Uses natural resources directly."], "basic"),
    short("Give one example each of primary, secondary and tertiary activities.", ["Primary: farming.", "Secondary: making sugar from cane.", "Tertiary: transport, banking."], "moderate"),
    long("Trace how cotton becomes a shirt through the three sectors.", ["Primary: farmer grows cotton.", "Secondary: mill spins yarn, weaves cloth, tailor stitches shirt.", "Tertiary: transport, shops and advertising bring it to buyers.", "All sectors depend on each other."]),
  ],
};

export const SST_7: Bank = {
  "Geographical Diversity of India": [
    mcq("The Thar Desert is in", ["Kerala", "Rajasthan", "Assam", "Odisha"], 1, ["Mostly in western Rajasthan."], "basic"),
    short("Why are the Himalayas important to India?", ["Block cold winds from Central Asia.", "Source of rivers; trap monsoon winds causing rain."], "moderate"),
    long("How does geography influence lifestyle in the Himalayas, Thar and coastal regions?", ["Himalayas: woollen clothes, sloping roofs, terrace farming.", "Thar: thick-walled houses, camels, millets, water conservation.", "Coasts: fishing, coconut, rice, houses on stilts in flood areas.", "Food, clothing and work adapt to land and climate."]),
  ],
  "Understanding the Weather": [
    mcq("Rainfall is measured with a", ["thermometer", "rain gauge", "barometer", "anemometer"], 1, ["Rain gauge measures rainfall."], "basic"),
    short("Name the instruments for temperature, air pressure and wind speed.", ["Thermometer — temperature.", "Barometer — pressure; anemometer — wind speed."], "moderate"),
    long("Why is weather forecasting important?", ["Farmers plan sowing and harvesting.", "Fishermen and pilots stay safe.", "Disaster warnings (cyclones, floods) save lives.", "Helps daily planning."]),
  ],
  "Climates of India": [
    mcq("The monsoon arrives first in", ["Punjab", "Kerala", "Rajasthan", "Delhi"], 1, ["Southwest monsoon reaches Kerala around 1 June."], "basic"),
    short("Name India's four seasons.", ["Winter (Dec–Feb), summer (Mar–May).", "Monsoon (Jun–Sep), retreating monsoon (Oct–Nov)."], "moderate"),
    long("Why do Mawsynram and western Rajasthan receive very different rainfall?", ["Mawsynram faces moist winds funnelled by hills — very heavy rain.", "Western Rajasthan is away from moist winds; Aravallis run parallel to them.", "Desert gets very little rain.", "Relief and wind direction cause the difference."]),
  ],
  "New Beginnings: Cities and States": [
    mcq("The most powerful mahajanapada became", ["Kosala", "Magadha", "Vatsa", "Avanti"], 1, ["Magadha grew into an empire."], "basic"),
    short("Why did Magadha become powerful?", ["Fertile land and iron mines nearby.", "Rivers for transport; strong rulers and elephants."], "moderate"),
    long("How did the second urbanisation in the Ganga valley differ from Harappan cities?", ["Based on iron tools and rice farming.", "Cities like Rajagriha, Shravasti grew around rivers and trade routes.", "Coins (punch-marked) came into use.", "Kings collected taxes and kept armies."]),
  ],
  "The Rise of Empires": [
    mcq("Chandragupta Maurya's adviser was", ["Megasthenes", "Chanakya", "Harsha", "Ashoka"], 1, ["Chanakya (Kautilya) wrote the Arthashastra."], "basic"),
    short("What is the Arthashastra about?", ["Statecraft, administration and economy.", "Written by Kautilya (Chanakya)."], "moderate"),
    long("How did the Mauryan administration control a large empire?", ["Divided into provinces governed by princes.", "Officials collected taxes and managed roads.", "Spies kept the king informed.", "Ashoka's edicts spread rules and dhamma."]),
  ],
  "The Age of Reorganisation": [
    mcq("Kanishka belonged to the", ["Guptas", "Kushanas", "Mauryas", "Cholas"], 1, ["Kanishka was a Kushana ruler."], "basic"),
    short("What was the importance of the Silk Route?", ["Linked China, Central Asia, India and Rome.", "Trade in silk, spices and ideas (Buddhism spread)."], "moderate"),
    long("How did trade and religion spread between the Mauryan and Gupta periods?", ["Kushanas controlled the Silk Route; Satavahanas traded with Rome.", "Merchants funded stupas and monasteries.", "Mahayana Buddhism spread to Central Asia and China.", "Gandhara and Mathura art schools developed."]),
  ],
  "The Gupta Era: An Age of Tireless Creativity": [
    mcq("Aryabhata was a", ["poet", "mathematician-astronomer", "king", "traveller"], 1, ["He explained zero and Earth's rotation."], "basic"),
    short("Name two literary works of Kalidasa.", ["Abhijnana Shakuntalam.", "Meghaduta."], "moderate"),
    long("Why is the Gupta period called a 'golden age' and what are its limits?", ["Achievements in maths (decimal system), astronomy, medicine and literature.", "Temple building and Ajanta paintings.", "Iron pillar shows metal skills.", "But caste rigidity and inequality existed — benefits were not shared by all."]),
  ],
  "How the Land Becomes Sacred": [
    mcq("The Char Dham pilgrimage includes", ["Badrinath", "Hampi", "Sanchi", "Ajanta"], 0, ["Badrinath, Dwarka, Puri, Rameswaram."], "basic"),
    short("What are sacred groves?", ["Patches of forest protected by communities for religious reasons.", "Help conserve biodiversity."], "moderate"),
    long("How do pilgrimages connect different parts of India?", ["Pilgrims travel from all regions to the same sites.", "Shared rituals, languages and ideas spread.", "Routes created trade and inns.", "They build a sense of a shared sacred geography."]),
  ],
  "From the Rulers to the Ruled: Types of Governments": [
    mcq("A government ruled by a small group is", ["democracy", "oligarchy", "monarchy", "anarchy"], 1, ["Oligarchy = rule by a few."], "basic"),
    short("Differentiate democracy and dictatorship.", ["Democracy: elected leaders, rights protected.", "Dictatorship: one person rules without elections or accountability."], "moderate"),
    long("Why is democracy considered the best form of government for India?", ["Gives every adult a vote and equal say.", "Protects rights and freedoms.", "Allows peaceful change of government.", "Accommodates India's diversity."]),
  ],
  "The Constitution of India — An Introduction": [
    mcq("The Chairman of the Drafting Committee was", ["Jawaharlal Nehru", "B. R. Ambedkar", "Rajendra Prasad", "Sardar Patel"], 1, ["Dr. B. R. Ambedkar."], "basic"),
    short("What is the Preamble?", ["The introduction to the Constitution.", "States ideals: justice, liberty, equality, fraternity."], "moderate"),
    long("Explain the key ideals in the Preamble: sovereign, socialist, secular, democratic, republic.", ["Sovereign: India decides its own affairs.", "Socialist: reduce inequality.", "Secular: state treats all religions equally.", "Democratic: elected government; Republic: elected head of state."]),
  ],
  "From Barter to Money": [
    mcq("The Reserve Bank of India issues", ["only coins", "currency notes", "cheques", "credit cards"], 1, ["RBI issues notes (coins by the government)."], "basic"),
    short("What are the functions of money?", ["Medium of exchange.", "Measure of value and store of value."], "moderate"),
    long("Trace the evolution of money from barter to UPI.", ["Barter — exchange of goods.", "Commodity money — grain, cattle, shells.", "Metal coins (punch-marked) and paper notes.", "Bank cheques, cards and digital payments (UPI) today."]),
  ],
  "Understanding Markets": [
    mcq("A market where goods are sold in bulk to shopkeepers is a", ["retail market", "wholesale market", "weekly haat", "mall"], 1, ["Wholesale markets sell in large quantities."], "basic"),
    short("Why are prices lower in a weekly haat?", ["Sellers have no permanent shop rent or electricity bills.", "Many sellers compete."], "moderate"),
    long("Trace the chain of markets from farmer to consumer for tomatoes.", ["Farmer sells to a trader at the mandi.", "Wholesaler buys in bulk and sells to retailers.", "Retailers sell to consumers.", "Price rises at each step due to transport and profit."]),
  ],
  "The Story of Indian Farming": [
    mcq("The Green Revolution mainly increased production of", ["pulses", "wheat and rice", "cotton", "tea"], 1, ["HYV seeds of wheat and rice."], "basic"),
    short("Name two traditional irrigation methods.", ["Stepwells (baolis) and tanks.", "Kuhls in the hills; persian wheel."], "moderate"),
    long("What were the benefits and problems of the Green Revolution?", ["Food self-sufficiency; higher yields.", "Farmers in Punjab and Haryana prospered.", "Problems: overuse of fertilisers, groundwater depletion, soil damage.", "Inequality between regions and farmers."]),
  ],
  "India and Her Neighbours": [
    mcq("Which country shares the longest land border with India?", ["China", "Bangladesh", "Pakistan", "Nepal"], 1, ["India–Bangladesh border is the longest."], "basic"),
    short("Why is SAARC important?", ["Promotes cooperation among South Asian countries.", "Trade, culture and development."], "moderate"),
    long("How are India and her neighbours connected historically and culturally?", ["Shared history of empires and trade.", "Buddhism spread from India to Sri Lanka, Nepal, Bhutan, Myanmar.", "Rivers like the Ganga-Brahmaputra flow across borders.", "Shared languages, food and festivals."]),
  ],
  "Empires and Kingdoms: 6th to 10th Centuries": [
    mcq("Harshavardhana's court poet was", ["Kalidasa", "Banabhatta", "Tulsidas", "Kabir"], 1, ["Banabhatta wrote Harshacharita."], "basic"),
    short("What was the tripartite struggle?", ["Fight among Pratiharas, Palas and Rashtrakutas.", "For control of Kannauj."], "moderate"),
    long("What do temples of this period tell us about society?", ["Rulers built temples to show power (e.g. Kailasa at Ellora).", "Temples were centres of art, learning and economy.", "Owned land and employed many people.", "Regional styles — Nagara and Dravida — developed."]),
  ],
  "Turning Tides: 11th and 12th Centuries": [
    mcq("The Brihadeeswara temple was built by", ["Rajaraja Chola", "Prithviraj Chauhan", "Harsha", "Krishnadevaraya"], 0, ["Rajaraja I built it at Thanjavur."], "basic"),
    short("Why did Mahmud of Ghazni raid India?", ["To loot wealth from temples (e.g. Somnath).", "To finance his kingdom in Central Asia."], "moderate"),
    long("Compare the Chola naval expeditions with the raids from the northwest in this period.", ["Cholas sent navies to Sri Lanka and Southeast Asia, expanding trade.", "Northwest raids (Ghaznavids, Ghurids) aimed at plunder and later conquest.", "Battles of Tarain (1191, 1192) led to Ghurid rule in north India.", "South and north followed different paths."]),
  ],
  "India, a Home to Many": [
    mcq("Parsis came to India from", ["Arabia", "Persia", "China", "Greece"], 1, ["Zoroastrians from Persia settled in Gujarat."], "basic"),
    short("Give two examples of communities that settled in India.", ["Parsis in Gujarat.", "Jews and Syrian Christians in Kerala."], "moderate"),
    long("How did migrant communities enrich Indian culture?", ["New foods, crafts and trade skills.", "Architecture and languages mixed (e.g. Urdu).", "Religious tolerance let faiths flourish.", "Communities contributed to industry and freedom movement."]),
  ],
  "The State, the Government, and You": [
    mcq("Which level of government runs a city's water supply?", ["Union", "State", "Local", "Judiciary"], 2, ["Local bodies (municipality) manage it."], "basic"),
    short("Give two duties of citizens towards the government.", ["Pay taxes honestly.", "Obey laws and vote."], "moderate"),
    long("Explain the difference between the State and the Government.", ["State: territory, people, government and sovereignty — permanent.", "Government: people who run the State for a term — changes with elections.", "Government acts on behalf of the State.", "Citizens owe loyalty to the State, can criticise the government."]),
  ],
  "Infrastructure: Engine of India's Development": [
    mcq("Which is social infrastructure?", ["Highways", "Schools and hospitals", "Power plants", "Ports"], 1, ["Social infrastructure = education and health."], "basic"),
    short("Why are ports important?", ["Handle most of India's foreign trade.", "Create jobs and connect to world markets."], "moderate"),
    long("How does good infrastructure help farmers?", ["Roads take crops quickly to markets.", "Cold storage reduces spoilage.", "Electricity runs pumps; internet gives prices and weather.", "Higher incomes and less waste."]),
  ],
  "Banks and the Magic of Finance": [
    mcq("Interest paid by banks on savings is", ["a fine", "a reward for depositing money", "a tax", "a loan"], 1, ["Banks pay interest to depositors."], "basic"),
    short("What is UPI?", ["Unified Payments Interface.", "Instant transfer of money between bank accounts by mobile."], "moderate"),
    long("How do banks earn money and help the economy?", ["They accept deposits and lend money at higher interest.", "The difference is their income.", "Loans help businesses, farmers and home buyers.", "This creates jobs and growth."]),
  ],
};

export const SST_8: Bank = {
  "Natural Resources and Their Use": [
    mcq("Which is a non-renewable resource?", ["Sunlight", "Coal", "Wind", "Water"], 1, ["Coal takes millions of years to form."], "basic"),
    short("Give two ways to conserve resources.", ["Reduce, reuse, recycle.", "Use renewable energy; avoid wastage."], "moderate"),
    long("Why is unequal distribution of resources a problem and how can it be addressed?", ["Some regions have minerals, others water or fertile land.", "Leads to dependence and conflicts.", "Trade and fair sharing help.", "Sustainable use and technology reduce shortages."]),
  ],
  "Reshaping India's Political Map": [
    mcq("The Delhi Sultanate was founded in", ["1206", "1526", "1757", "1001"], 0, ["Qutb-ud-din Aibak, 1206."], "basic"),
    short("What was the mansabdari system?", ["Akbar's system of ranks for officials.", "Rank decided salary and number of cavalry."], "moderate"),
    long("How did the Mughals consolidate their empire?", ["Military conquest and alliances (Rajput marriages).", "Mansabdari and land revenue system (Todar Mal).", "Policy of tolerance (sulh-i-kul).", "Efficient provinces (subas) under governors."]),
  ],
  "The Rise of the Marathas": [
    mcq("Shivaji was crowned at", ["Pune", "Raigad", "Delhi", "Satara"], 1, ["Coronation at Raigad in 1674."], "basic"),
    short("What was the Ashtapradhan?", ["Shivaji's council of eight ministers.", "Helped run administration."], "moderate"),
    long("How did the Marathas expand after Shivaji?", ["Peshwas (e.g. Baji Rao I) led expansion north.", "Collected chauth and sardeshmukhi.", "Became the strongest power by mid-18th century.", "Defeat at Panipat (1761) checked their growth."]),
  ],
  "The Colonial Era in India": [
    mcq("The Revolt of 1857 began at", ["Delhi", "Meerut", "Kanpur", "Lucknow"], 1, ["Sepoys rose at Meerut on 10 May 1857."], "basic"),
    short("What was the 'drain of wealth'?", ["Transfer of India's wealth to Britain.", "Through taxes, salaries, profits and trade policies."], "moderate"),
    long("How did British policies affect Indian farmers and artisans?", ["High land revenue (Permanent Settlement) pushed farmers into debt.", "Forced cultivation of indigo and cash crops.", "Cheap British goods ruined handicrafts.", "Famines worsened due to policies."]),
  ],
  "Universal Franchise and India's Electoral System": [
    mcq("Elections in India are conducted by the", ["President", "Election Commission", "Supreme Court", "Parliament"], 1, ["An independent body."], "basic"),
    short("What is EVM and VVPAT?", ["Electronic Voting Machine records votes.", "VVPAT gives a paper slip to verify the vote."], "moderate"),
    long("Why was universal adult franchise a bold step in 1950?", ["Many democracies had restricted voting by property, gender, education.", "India gave every adult the vote from the start.", "It ensured political equality despite poverty and illiteracy.", "Built faith in democracy among all."]),
  ],
  "The Parliamentary System: Legislature and Executive": [
    mcq("The real executive power at the Centre is with the", ["President", "Prime Minister and Council of Ministers", "Chief Justice", "Speaker"], 1, ["President is the nominal head."], "basic"),
    short("How does a bill become a law?", ["Passed by both Houses of Parliament.", "Signed by the President."], "moderate"),
    long("How does Parliament keep the government accountable?", ["Question Hour — ministers answer questions.", "Debates and committees examine policies.", "Approval of budget is needed.", "No-confidence motion can remove the government."]),
  ],
  "Factors of Production": [
    mcq("Machines and tools are", ["land", "labour", "capital", "entrepreneurship"], 2, ["Physical capital."], "basic"),
    short("What does an entrepreneur do?", ["Brings land, labour and capital together.", "Takes risks to start a business."], "moderate"),
    long("Using a bakery as an example, explain all four factors of production.", ["Land: shop space and raw materials (wheat).", "Labour: bakers and helpers.", "Capital: ovens, mixers, money.", "Entrepreneur: owner who organises and bears risk."]),
  ],
  "World Geography: Some Glimpses": [
    mcq("The largest hot desert is the", ["Thar", "Sahara", "Gobi", "Kalahari"], 1, ["Sahara, North Africa."], "basic"),
    short("Why are equatorial regions hot and rainy throughout the year?", ["Direct sunlight all year.", "Rising hot air causes daily rain."], "moderate"),
    long("Compare life in polar and equatorial regions.", ["Polar: extreme cold; Inuit live in igloos, hunt seals.", "Equatorial: hot, wet; dense forests; shifting cultivation.", "Clothing, food, housing adapt.", "Both regions are sparsely populated."]),
  ],
  "India's Long Road to Independence": [
    mcq("The Quit India Movement began in", ["1920", "1930", "1942", "1947"], 2, ["August 1942."], "basic"),
    short("What was the Jallianwala Bagh massacre?", ["13 April 1919, Amritsar.", "General Dyer fired on a peaceful crowd, killing hundreds."], "moderate"),
    long("Describe three phases of the national movement.", ["Moderates (1885–1905): petitions, reforms.", "Extremists/Swadeshi (1905–1918): boycott, self-rule.", "Gandhian mass movements (1919–1947): non-cooperation, civil disobedience, Quit India.", "Led to independence on 15 August 1947."]),
  ],
  "A Journey Through Indian Architecture": [
    mcq("The Sun Temple at Konark is in", ["Odisha", "Gujarat", "Tamil Nadu", "Rajasthan"], 0, ["Konark, Odisha."], "basic"),
    short("What are stupas?", ["Dome-shaped Buddhist monuments containing relics.", "E.g. Sanchi stupa."], "moderate"),
    long("Compare Nagara and Dravida temple styles.", ["Nagara (north): curved shikhara tower over sanctum.", "Dravida (south): pyramid-like vimana; tall gateways (gopurams).", "Examples: Khajuraho (Nagara), Brihadeeswara (Dravida).", "Both have garbhagriha and mandapa."]),
  ],
  "The Role of the Judiciary in Our Society": [
    mcq("A PIL can be filed to", ["only the President", "the Supreme Court or High Court", "Parliament", "police"], 1, ["Public Interest Litigation."], "basic"),
    short("Why must the judiciary be independent?", ["To give fair judgments without pressure.", "Protects citizens' rights against misuse of power."], "moderate"),
    long("Describe the structure of courts in India.", ["Supreme Court at the top (Delhi).", "High Courts in states.", "District courts below them.", "Appeals go from lower to higher courts."]),
  ],
  "Citizenship: Rights and Duties": [
    mcq("Right to Education applies to children aged", ["3–6", "6–14", "14–18", "all ages"], 1, ["Article 21A."], "basic"),
    short("What is the Right to Constitutional Remedies?", ["Citizens can go to court if rights are violated.", "Ambedkar called it the heart of the Constitution."], "moderate"),
    long("Why are rights and duties two sides of the same coin?", ["My right to free speech is matched by a duty to respect others.", "Rights can be enjoyed only if others perform duties.", "Duties like protecting the environment benefit all.", "A responsible citizen balances both."]),
  ],
  "Dynamics of Population": [
    mcq("Population density = ", ["area ÷ population", "population ÷ area", "births − deaths", "total population"], 1, ["People per sq km."], "basic"),
    short("What is a demographic dividend?", ["Benefit when working-age people are a large share of the population.", "Needs education and jobs."], "moderate"),
    long("Why is population density uneven in India?", ["Plains: fertile soil, water — high density (UP, Bihar).", "Deserts and mountains — low density.", "Cities attract jobs.", "Climate, relief and resources decide where people live."]),
  ],
  "India's Urban Landscape": [
    mcq("A city with over 10 million people is a", ["town", "megacity", "village", "suburb"], 1, ["Megacity."], "basic"),
    short("Name two problems of rapid urbanisation.", ["Slums and housing shortage.", "Traffic and pollution."], "moderate"),
    long("Suggest ways to make Indian cities sustainable.", ["Good public transport and cycle lanes.", "Affordable housing.", "Waste segregation and recycling.", "Green spaces and rainwater harvesting."]),
  ],
  "Cultural Currents: 13th to 17th Centuries": [
    mcq("Guru Nanak founded", ["Jainism", "Sikhism", "Buddhism", "Sufism"], 1, ["First Sikh Guru."], "basic"),
    short("What did Kabir teach?", ["One God; rejected rituals and caste.", "Wrote simple dohas."], "moderate"),
    long("How did Bhakti and Sufi movements influence society?", ["Promoted devotion over ritual.", "Challenged caste inequality.", "Used local languages, enriching literature.", "Brought Hindus and Muslims closer."]),
  ],
};
