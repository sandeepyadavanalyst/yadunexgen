import { type Bank, long, mcq, short } from "../build";

/** Social Science Std 9–10 — one Basic, one Moderate and one Hard question per chapter. */
export const SST_9: Bank = {
  "Understanding Social Science": [
    mcq("Which subject studies how people make choices with scarce resources?", ["History", "Economics", "Geography", "Civics"], 1, ["Economics."], "basic"),
    short("How are history and geography connected?", ["Geography shaped where civilisations grew.", "History records how people used land over time."], "moderate"),
    long("Why should Social Science use evidence and multiple perspectives?", ["Events affect different groups differently.", "Sources can be biased.", "Comparing evidence gives a fuller picture.", "Builds critical thinking and empathy."]),
  ],
  "Shaping of the Earth's Surface": [
    mcq("Earthquakes are caused mainly by", ["wind", "movement of tectonic plates", "rain", "tides"], 1, ["Plate movement releases energy."], "basic"),
    short("How do rivers create landforms?", ["Erosion in the upper course — V-shaped valleys, waterfalls.", "Deposition in the lower course — floodplains, deltas."], "moderate"),
    long("Explain how the Himalayas were formed.", ["The Indian plate moved north and collided with the Eurasian plate.", "Sediments in the Tethys Sea were folded and pushed up.", "This formed young fold mountains.", "The process continues — Himalayas are still rising and earthquake-prone."]),
  ],
  "Atmosphere and Climate": [
    mcq("The lowest layer of the atmosphere is the", ["stratosphere", "troposphere", "mesosphere", "thermosphere"], 1, ["Weather occurs in the troposphere."], "basic"),
    short("Why does temperature decrease with altitude?", ["Air is heated mainly from the ground.", "Thinner air higher up holds less heat (≈ 6.5 °C per km)."], "moderate"),
    long("What are the causes and effects of climate change?", ["Burning fossil fuels and deforestation raise greenhouse gases.", "Global temperatures rise.", "Glaciers melt, sea levels rise, extreme weather increases.", "Agriculture and coastal areas are affected."]),
  ],
  "Early Humans and Beginning of Civilisation": [
    mcq("The Neolithic Age is known for", ["use of iron", "beginning of farming", "printing", "steam engines"], 1, ["Farming and settled life began."], "basic"),
    short("Why did early civilisations develop near rivers?", ["Fertile soil and water for farming.", "Rivers aided transport and trade."], "moderate"),
    long("Compare the Palaeolithic and Neolithic ways of life.", ["Palaeolithic: hunting-gathering, rough stone tools, caves, nomadic.", "Neolithic: farming, polished tools, villages, domesticated animals.", "Pottery and weaving developed.", "Surplus food led to towns."]),
  ],
  "State and Society up to 1000 CE": [
    mcq("The Mauryan capital was", ["Ujjain", "Pataliputra", "Kanchi", "Taxila"], 1, ["Pataliputra (Patna)."], "basic"),
    short("What were guilds (shrenis)?", ["Associations of merchants and artisans.", "Set rules, quality and acted as banks."], "moderate"),
    long("How did land grants change society in early medieval India?", ["Kings gave land to Brahmins and officials.", "Created new landlords and local power.", "Agriculture expanded into forests.", "Temple-centred economies grew."]),
  ],
  Democracy: [
    mcq("In a democracy, final power lies with", ["the army", "the people", "the king", "judges"], 1, ["Sovereignty of the people."], "basic"),
    short("Give two arguments in favour of democracy.", ["More accountable and responsive government.", "Allows correction of mistakes and protects dignity."], "moderate"),
    long("Why is Pakistan under Musharraf (1999–2008) not considered a democracy?", ["Power came through a military coup, not elections.", "Elected bodies' decisions could be overruled.", "The army and president held final power.", "Elections alone don't make a democracy — people must have real power."]),
  ],
  Elections: [
    mcq("The minimum voting age in India is", ["16", "18", "21", "25"], 1, ["18 years (61st Amendment, 1989)."], "basic"),
    short("What is a constituency?", ["An area from which voters elect one representative.", "Lok Sabha has 543 constituencies."], "moderate"),
    long("What makes elections in India democratic?", ["Universal adult franchise.", "Independent Election Commission.", "Free competition among parties.", "Results accepted by losers; high voter turnout."]),
  ],
  "Building Blocks in Economics: The Problem of Choice": [
    mcq("The value of the next best alternative given up is", ["profit", "opportunity cost", "interest", "price"], 1, ["Opportunity cost."], "basic"),
    short("Why is scarcity the basic economic problem?", ["Resources are limited, wants unlimited.", "Choices must be made."], "moderate"),
    long("Explain the three central economic questions with examples.", ["What to produce — food or weapons?", "How to produce — labour or machines?", "For whom to produce — rich or poor?", "Every economy must answer these."]),
  ],
  "The Price Puzzle: What Drives the Market": [
    mcq("When the price of a good rises, demand usually", ["rises", "falls", "stays same", "doubles"], 1, ["Law of demand."], "basic"),
    short("Why do vegetable prices rise in the off-season?", ["Supply falls.", "Demand stays the same, so price rises."], "moderate"),
    long("How is market equilibrium price determined? Explain shortage and surplus.", ["Equilibrium: quantity demanded = quantity supplied.", "Price above equilibrium → surplus → price falls.", "Price below equilibrium → shortage → price rises.", "Market moves back to equilibrium."]),
  ],
  "Oceans and Life": [
    mcq("The largest ocean is the", ["Atlantic", "Indian", "Pacific", "Arctic"], 2, ["Pacific Ocean."], "basic"),
    short("What causes tides?", ["Gravitational pull of the Moon (and Sun).", "Leads to high and low tides twice a day."], "moderate"),
    long("How do ocean currents affect climate? Give an example.", ["Warm currents raise coastal temperatures (Gulf Stream warms Europe).", "Cold currents cool coasts and cause deserts (Peru, Atacama).", "Mixing of warm and cold water creates fishing grounds.", "Currents redistribute heat globally."]),
  ],
  "Life on Earth": [
    mcq("A region with a large variety of species is a", ["desert", "biodiversity hotspot", "glacier", "city"], 1, ["E.g. Western Ghats."], "basic"),
    short("Name two biodiversity hotspots in India.", ["Western Ghats.", "Himalayas / Indo-Burma region."], "moderate"),
    long("What threats does biodiversity face and how can it be conserved?", ["Habitat loss, poaching, pollution, invasive species, climate change.", "Protected areas — national parks, sanctuaries.", "Laws like the Wildlife Protection Act.", "Community efforts and seed banks."]),
  ],
  "Resistance and Resilience (1000–1700 CE)": [
    mcq("The Vijayanagara capital was", ["Hampi", "Delhi", "Agra", "Golconda"], 0, ["Hampi, Karnataka."], "basic"),
    short("Why is the Battle of Saraighat (1671) important?", ["Ahom general Lachit Borphukan defeated the Mughals.", "Protected Assam's independence."], "moderate"),
    long("How did regional kingdoms show resilience in this period?", ["Rajputs, Vijayanagara, Ahoms, Marathas resisted larger empires.", "Preserved local culture, languages and temples.", "Developed strong forts and armies.", "Many later rebuilt after defeats."]),
  ],
  "Governance and Public Policy": [
    mcq("Which is a public policy?", ["A shop's discount offer", "Mid-Day Meal Scheme", "A family budget", "A school timetable"], 1, ["Government plan for public good."], "basic"),
    short("What are the steps in making public policy?", ["Identify problem; frame policy.", "Implement; evaluate and revise."], "moderate"),
    long("How can citizens influence public policy?", ["Voting and contacting representatives.", "RTI applications for information.", "Public consultations and petitions.", "Media and peaceful protests."]),
  ],
  "Managing Your Personal Finances": [
    mcq("Money set aside for emergencies is a(n)", ["loan", "emergency fund", "EMI", "tax"], 1, ["Emergency fund."], "basic"),
    short("What is the 50-30-20 budgeting rule?", ["50% needs, 30% wants.", "20% savings."], "moderate"),
    long("How can students protect themselves from financial fraud?", ["Never share OTP, PIN or passwords.", "Verify links and calls claiming to be from banks.", "Use secure apps and check statements.", "Report fraud quickly to bank/helpline 1930."]),
  ],
  "From Ideas to Startups": [
    mcq("Startup India was launched in", ["2010", "2016", "2020", "2004"], 1, ["January 2016."], "basic"),
    short("What qualities does an entrepreneur need?", ["Creativity and risk-taking.", "Persistence and problem-solving."], "moderate"),
    long("Why are startups important for India?", ["Create jobs.", "Solve local problems with innovation.", "Attract investment.", "Boost exports and economic growth."]),
  ],
};

export const SST_10: Bank = {
  "The Rise of Nationalism in Europe": [
    mcq("The Treaty of Vienna (1815) aimed to", ["unify Germany", "restore monarchies", "spread democracy", "end slavery"], 1, ["Undo Napoleonic changes."], "basic"),
    short("What was the role of Giuseppe Mazzini?", ["Founded Young Italy.", "Inspired Italian unification."], "moderate"),
    long("How did the French Revolution spread nationalism?", ["Ideas of la patrie and le citoyen.", "Tricolour flag, national anthem.", "Uniform laws and weights; French as common language.", "Napoleon's code spread these ideas across Europe."]),
  ],
  "Nationalism in India": [
    mcq("The Rowlatt Act (1919) allowed", ["free speech", "detention without trial", "elections", "salt making"], 1, ["Arrest without trial."], "basic"),
    short("Why was the Non-Cooperation Movement called off?", ["Violence at Chauri Chaura (1922).", "Gandhiji wanted non-violent struggle."], "moderate"),
    long("How did different groups participate in Civil Disobedience?", ["Rich peasants protested revenue; poor peasants wanted rent cut.", "Business classes supported against colonial controls.", "Women joined in large numbers.", "Dalits and some Muslims had limited participation due to their concerns."]),
  ],
  "The Making of a Global World": [
    mcq("The Great Depression began in", ["1914", "1929", "1945", "1919"], 1, ["Wall Street crash, 1929."], "basic"),
    short("What was the impact of the Silk Routes?", ["Trade in silk, spices, ideas.", "Spread of religions like Buddhism."], "moderate"),
    long("How did the Great Depression affect India?", ["Exports and imports halved.", "Agricultural prices fell sharply.", "Peasants fell into debt; sold gold.", "Increased anger against colonial rule."]),
  ],
  "The Age of Industrialisation": [
    mcq("The first factories in England were for", ["steel", "cotton", "cars", "paper"], 1, ["Cotton mills."], "basic"),
    short("Who was a jobber?", ["Person who recruited workers for factories.", "Often from his village; took money or gifts."], "moderate"),
    long("How did industrialisation in India differ from Britain?", ["Britain had machines and capital; India's handicrafts declined.", "Indian industry grew after WWI with Swadeshi.", "Small-scale production remained important.", "Indian entrepreneurs (Tatas) emerged despite colonial limits."]),
  ],
  "Print Culture and the Modern World": [
    mcq("Gutenberg invented the printing press around", ["1450", "1650", "1850", "1250"], 0, ["c. 1450 in Germany."], "basic"),
    short("Why did the British pass the Vernacular Press Act (1878)?", ["To censor Indian newspapers.", "Criticism of colonial rule was growing."], "moderate"),
    long("How did print affect women and the poor in India?", ["Women's education and writings (Rashsundari Debi).", "Cheap books and libraries reached workers.", "Reformers like Phule wrote on caste.", "Print spread new ideas widely."]),
  ],
  "Resources and Development": [
    mcq("Which soil is formed by river deposits?", ["Black", "Alluvial", "Laterite", "Desert"], 1, ["Alluvial soil."], "basic"),
    short("What is soil erosion? Name two methods to prevent it.", ["Removal of topsoil by water or wind.", "Contour ploughing, terrace farming, shelter belts."], "moderate"),
    long("Why is resource planning important in India?", ["Resources are unevenly distributed.", "Identify, plan and use them wisely.", "Prevents over-use and waste.", "Supports sustainable development."]),
  ],
  "Forest and Wildlife Resources": [
    mcq("Project Tiger was launched in", ["1973", "1990", "2000", "1947"], 0, ["1973."], "basic"),
    short("What are reserved forests?", ["Most valuable forests for conservation.", "No cutting or grazing without permission."], "moderate"),
    long("Explain the role of communities in conservation with examples.", ["Bishnois of Rajasthan protect animals and trees.", "Chipko movement against tree felling.", "Sacred groves in many states.", "Joint Forest Management involves villagers."]),
  ],
  "Water Resources": [
    mcq("Which is a multipurpose project?", ["Bhakra Nangal", "Taj Mahal", "Qutub Minar", "India Gate"], 0, ["Irrigation, power, flood control."], "basic"),
    short("Why is water scarce even in areas with rainfall?", ["Overuse and pollution.", "Growing population and poor management."], "moderate"),
    long("Give arguments for and against big dams.", ["For: irrigation, electricity, flood control.", "Against: displacement of people.", "Loss of forests and river ecology.", "Sedimentation reduces dam life."]),
  ],
  Agriculture: [
    mcq("Which is a kharif crop?", ["Wheat", "Rice", "Mustard", "Barley"], 1, ["Sown with monsoon."], "basic"),
    short("What is shifting agriculture?", ["Clearing forest, farming a few years, then moving.", "Called jhumming in the northeast."], "moderate"),
    long("What reforms have been made to improve Indian agriculture?", ["Land reforms; abolition of zamindari.", "Green Revolution and White Revolution.", "Kisan Credit Card, crop insurance.", "MSP and weather information services."]),
  ],
  "Minerals and Energy Resources": [
    mcq("Which is a ferrous mineral?", ["Copper", "Iron ore", "Bauxite", "Mica"], 1, ["Contains iron."], "basic"),
    short("Why should we use non-conventional energy?", ["Renewable and less polluting.", "Saves limited fossil fuels."], "moderate"),
    long("How can mineral resources be conserved?", ["Use recycled metals.", "Use substitutes.", "Improve mining technology to reduce waste.", "Plan sustainable use for future."]),
  ],
  "Manufacturing Industries": [
    mcq("Which is an agro-based industry?", ["Steel", "Sugar", "Cement", "Aluminium"], 1, ["Raw material from agriculture."], "basic"),
    short("Why is the iron and steel industry called a basic industry?", ["Provides raw material for other industries.", "Machinery, construction, transport depend on it."], "moderate"),
    long("How can industrial pollution be reduced?", ["Treat waste water before release.", "Use filters and scrubbers in chimneys.", "Use cleaner fuels.", "Reduce noise with machines and plantations."]),
  ],
  "Lifelines of National Economy": [
    mcq("The Golden Quadrilateral connects", ["4 metro cities", "4 ports", "4 states", "4 airports"], 0, ["Delhi–Mumbai–Chennai–Kolkata."], "basic"),
    short("Why is pipeline transport useful?", ["Carries oil and gas cheaply over long distances.", "Few losses and delays."], "moderate"),
    long("Why are efficient transport and communication called lifelines of the economy?", ["Move raw materials and goods.", "Connect markets and people.", "Support trade and tourism.", "Help in disasters and national integration."]),
  ],
  "Power Sharing": [
    mcq("Belgium accommodated linguistic groups by", ["majoritarianism", "power sharing", "dictatorship", "partition"], 1, ["Community governments."], "basic"),
    short("What is majoritarianism? Give an example.", ["Majority community dominates.", "Sri Lanka's 1956 Sinhala-only policy."], "moderate"),
    long("Describe forms of power sharing in modern democracies.", ["Horizontal: among legislature, executive, judiciary.", "Vertical: central, state, local governments.", "Among social groups — reserved seats.", "Among parties and pressure groups — coalitions."]),
  ],
  Federalism: [
    mcq("Which subject is in the Concurrent List?", ["Defence", "Education", "Police", "Banking"], 1, ["Both Union and States make laws."], "basic"),
    short("What are residuary subjects?", ["Subjects not in any list (e.g. computer software).", "Union government makes laws on them."], "moderate"),
    long("How has decentralisation strengthened democracy in India?", ["73rd and 74th Amendments (1992) gave constitutional status.", "Regular elections to local bodies.", "One-third seats reserved for women; SC/ST reservation.", "People participate directly in local decisions."]),
  ],
  "Gender, Religion and Caste": [
    mcq("A secular state", ["has an official religion", "treats all religions equally", "bans religion", "follows only majority religion"], 1, ["No official religion."], "basic"),
    short("What is the sexual division of labour?", ["Household work assigned to women.", "Paid outside work to men."], "moderate"),
    long("How does caste still affect politics in India?", ["Parties choose candidates by caste composition.", "Appeals to caste sentiment for votes.", "Universal franchise gave voice to lower castes.", "But no party wins only on one caste's votes."]),
  ],
  "Political Parties": [
    mcq("A recognised national party must", ["contest only one state", "meet Election Commission criteria in several states", "have no symbol", "be in power"], 1, ["Vote share/seats in multiple states."], "basic"),
    short("Why is a multi-party system common in India?", ["Social and geographical diversity.", "Different interests are represented."], "moderate"),
    long("Suggest reforms to strengthen political parties.", ["Internal democracy and organisational elections.", "Reserve tickets for women.", "State funding of elections.", "Anti-defection law and disclosure of assets/criminal cases."]),
  ],
  "Outcomes of Democracy": [
    mcq("Democracy is better at", ["quick decisions always", "accountable government", "eliminating all poverty", "preventing all conflict"], 1, ["Accountable and legitimate."], "basic"),
    short("Why may decisions in a democracy be slower?", ["Need for discussion and consultation.", "But decisions are more acceptable."], "moderate"),
    long("How does democracy accommodate social diversity?", ["Respects minority rights.", "Majority is not fixed by religion or language.", "Free elections let all groups win.", "Peaceful resolution of conflicts."]),
  ],
  Development: [
    mcq("HDI is published by", ["World Bank", "UNDP", "IMF", "RBI"], 1, ["UNDP."], "basic"),
    short("Why is per capita income not enough to measure development?", ["Ignores distribution.", "Ignores health, education, environment."], "moderate"),
    long("Compare Kerala and Punjab on development indicators.", ["Punjab has higher per capita income.", "Kerala has higher literacy and lower infant mortality.", "Kerala's public health and PDS are strong.", "Shows non-income factors matter."]),
  ],
  "Sectors of the Indian Economy": [
    mcq("Disguised unemployment is common in", ["tertiary sector", "agriculture", "IT", "banking"], 1, ["More people than needed on farms."], "basic"),
    short("Differentiate organised and unorganised sectors.", ["Organised: registered, fixed hours, benefits.", "Unorganised: low pay, no job security."], "moderate"),
    long("Why has the tertiary sector become the largest in India's GDP?", ["Basic services (health, education) needed.", "Growth of transport, trade, banking.", "Rising incomes create demand.", "IT and communication growth."]),
  ],
  "Money and Credit": [
    mcq("Collateral is", ["interest", "an asset pledged for a loan", "a bank account", "a tax"], 1, ["Security for a loan."], "basic"),
    short("What are Self-Help Groups?", ["Small groups (15–20) of poor, mostly women, who save together.", "Give small loans to members."], "moderate"),
    long("Why do the poor depend on informal credit and how can this change?", ["No collateral or documents for banks.", "Moneylenders lend easily but at high interest.", "Debt traps result.", "Expanding banks, SHGs and cooperatives provides cheaper credit."]),
  ],
  "Globalisation and the Indian Economy": [
    mcq("The WTO aims to", ["restrict trade", "liberalise international trade", "print currency", "fix wages"], 1, ["Free trade rules."], "basic"),
    short("What is liberalisation?", ["Removing government barriers to trade and investment.", "India began in 1991."], "moderate"),
    long("Discuss the effects of globalisation on Indian workers and producers.", ["Consumers get more choice and lower prices.", "MNCs created jobs; Indian companies became global.", "Small producers face tough competition.", "Workers face insecure, flexible jobs."]),
  ],
  "Consumer Rights": [
    mcq("The Consumer Protection Act was first passed in", ["1986", "2000", "1950", "1991"], 0, ["COPRA 1986 (new Act 2019)."], "basic"),
    short("What do ISI and Agmark logos indicate?", ["Certified quality standards.", "ISI for industrial goods, Agmark for farm products."], "moderate"),
    long("How can a consumer get redressal against a faulty product?", ["Keep the bill and warranty.", "Complain to the seller or company.", "File a complaint with the Consumer Commission (district/state/national).", "Can claim replacement, refund or compensation."]),
  ],
};
