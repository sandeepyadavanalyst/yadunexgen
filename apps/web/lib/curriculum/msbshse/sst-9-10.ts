import { ch, long, mcq, part, short, tx } from "../build";
import { mh } from "./build";

/** Maharashtra State Board History & Political Science and Geography, Std 9–10 (Balbharati). */
export const MH_SST_9_10 = [
  mh(9, "sst", "History and Political Science; Geography — Std 9 (Balbharati)", [
    ...part("History", [
      ch("Sources of History", [
        tx(short("Name the types of sources for the history of contemporary India.", ["Material, written, oral, audio-visual and digital sources (internet, archives)."], "basic")),
        mcq("Which institution preserves government records?", ["Museum", "Archives", "Library", "Court"], 1, ["Archives preserve official documents."]),
        short("Why is the internet a useful but risky source?", ["Easy access to vast information.", "Information may be unverified or false — cross-check it."]),
        long("Explain the importance of oral sources in modern history.", ["Interviews of freedom fighters and common people.", "Show experiences not in official records.", "Must be verified as memory may be faulty."]),
      ]),
      ch("India: Events after 1960", [
        tx(short("Name two important events of the 1960s.", ["Liberation of Goa (1961); India–China war (1962); India–Pakistan war (1965)."], "basic")),
        mcq("The Tashkent Agreement was signed after the … war.", ["1962", "1965", "1971", "1999"], 1, ["Between India and Pakistan in 1966."]),
        short("What was the Emergency of 1975?", ["Internal emergency declared under Article 352 (1975–77); civil liberties suspended."]),
        long("Explain the creation of Bangladesh.", ["Discrimination against East Pakistan.", "1971 liberation struggle and refugee crisis.", "India supported; Pakistan surrendered on 16 December 1971.", "Bangladesh became independent."]),
      ]),
      ch("India's Internal Challenges", [
        tx(short("Name two internal challenges faced by India.", ["Regionalism, naxalism, communalism, terrorism."], "basic")),
        mcq("Operation Blue Star took place in …", ["1975", "1984", "1991", "1999"], 1, ["At the Golden Temple, Amritsar."]),
        short("What is regionalism?", ["Excessive loyalty to one's region over the nation."]),
        long("Suggest ways to meet internal challenges.", ["Balanced regional development.", "Dialogue and political solutions.", "Strong law and order.", "Promote national integration and education."]),
      ]),
      ch("Economic Development", [
        tx(short("What is a mixed economy?", ["Both public and private sectors operate together."], "basic")),
        mcq("Economic reforms (LPG) began in India in …", ["1951", "1969", "1991", "2000"], 2, ["Liberalisation, Privatisation, Globalisation in 1991."]),
        short("Why were banks nationalised in 1969?", ["To make credit available to agriculture and small industries and reach rural areas."]),
        long("Explain the green revolution and its effects.", ["High-yielding varieties, fertilisers, irrigation in the 1960s.", "Wheat and rice production rose; India self-sufficient.", "Drawbacks: soil degradation, regional inequality."]),
      ]),
      ch("Education", [
        tx(short("Name two institutions of higher education established after independence.", ["IITs, IIMs, AIIMS, UGC (University Grants Commission)."], "basic")),
        mcq("Right to Education Act came into force in …", ["2002", "2010", "1986", "1968"], 1, ["RTE Act 2009, in force from 1 April 2010."]),
        short("What was the aim of the Kothari Commission?", ["To reform education for national development (1964–66); recommended 10+2+3."]),
        long("Describe the progress of education after 1947.", ["Universal primary education, mid-day meal.", "Expansion of colleges and universities.", "Open universities and technical education.", "NEP 2020 for holistic learning."]),
      ]),
      ch("Empowerment of Women and other Weaker Sections", [
        tx(short("What reservation exists for women in local bodies?", ["At least one-third (Maharashtra: 50%) seats reserved for women."], "basic")),
        mcq("The 73rd Amendment relates to …", ["Panchayati Raj", "Emergency", "Voting age", "Fundamental duties"], 0, ["Gave constitutional status to Panchayati Raj (1992)."]),
        short("Name two laws protecting women.", ["Dowry Prohibition Act, Domestic Violence Act, maternity benefit laws."]),
        long("What measures were taken for the welfare of SC, ST and other weaker sections?", ["Reservation in education, jobs, legislatures.", "Scholarships and hostels.", "Prevention of Atrocities Act.", "Development schemes for tribal areas."]),
      ]),
      ch("Science and Technology", [
        tx(short("Name two Indian scientists and their contribution.", ["Dr Homi Bhabha — atomic energy.", "Dr Vikram Sarabhai — space research.", "Dr A. P. J. Abdul Kalam — missiles."], "basic")),
        mcq("India's first satellite was …", ["Rohini", "Aryabhata", "INSAT-1", "Bhaskara"], 1, ["Launched in 1975."]),
        short("What is the full form of DRDO?", ["Defence Research and Development Organisation."]),
        long("Explain India's progress in space and nuclear technology.", ["ISRO: satellites, Chandrayaan, Mangalyaan.", "Atomic power stations at Tarapur and elsewhere.", "Pokhran tests (1974, 1998).", "Peaceful uses in medicine, agriculture, power."]),
      ]),
      ch("Industry and Trade", [
        tx(short("What are public sector undertakings?", ["Industries owned and run by the government — BHEL, SAIL, ONGC."], "basic")),
        mcq("SEZ stands for …", ["Special Economic Zone", "State Export Zone", "Small Enterprise Zone", "Special Energy Zone"], 0, ["Areas with special trade and tax rules."]),
        short("Write two features of India's foreign trade after 1991.", ["Reduced tariffs and more exports.", "Growth of IT and service exports."]),
        long("Describe the growth of industries in India after independence.", ["Heavy industries under five-year plans.", "Small-scale and cottage industries.", "Liberalisation brought private and foreign investment.", "Make in India encourages manufacturing."]),
      ]),
      ch("Changing Life: 1", [
        tx(short("Name changes in food habits in modern India.", ["Fast food, packaged food, international cuisines."], "basic")),
        mcq("Which has made communication fastest?", ["Post", "Mobile phones and internet", "Telegraph", "Messengers"], 1, ["Instant calls, messages, video."]),
        short("How has urbanisation changed lifestyle?", ["Nuclear families, apartment living, faster pace."]),
        long("Explain changes in clothing and housing since independence.", ["Western and traditional clothes both popular; readymade garments.", "Concrete buildings, flats, modern amenities.", "Better sanitation and electricity."]),
      ]),
      ch("Changing Life: 2", [
        tx(short("How have festivals changed?", ["Public celebrations with technology; greater awareness of eco-friendly celebrations."], "basic")),
        mcq("Which has changed entertainment most?", ["Television and internet", "Folk drama", "Circus", "Radio only"], 0, ["OTT, TV and social media dominate."]),
        short("What changes have occurred in the status of women?", ["More education and jobs.", "Participation in politics and sports."]),
        long("What are the positive and negative effects of changing life?", ["Positive: better health, education, communication.", "Negative: stress, pollution, decline of joint family, screen addiction.", "Balance tradition and modernity."]),
      ]),
    ]),
    ...part("Political Science", [
      ch("Post World War Political Developments", [
        tx(short("What was the Cold War?", ["Tension between USA and USSR (1945–1991) without direct war."], "basic")),
        mcq("NAM stands for …", ["Non-Aligned Movement", "National Alliance Movement", "New Asian Movement", "None"], 0, ["Founded in 1961; India was a founder."]),
        short("What is decolonisation?", ["Colonies in Asia and Africa gaining independence after WWII."]),
        long("Explain the end of the Cold War and its effects.", ["Disintegration of USSR in 1991.", "USA became the sole superpower.", "Globalisation and new countries emerged.", "Rise of regional organisations."]),
      ]),
      ch("India's Foreign Policy", [
        tx(short("Name the principles of India's foreign policy.", ["Non-alignment, Panchsheel, peaceful co-existence, opposition to colonialism and racism."], "basic")),
        mcq("Panchsheel was signed between India and …", ["Pakistan", "China", "USA", "Nepal"], 1, ["In 1954."]),
        short("What is non-alignment?", ["Not joining either military bloc; independent decisions."]),
        long("What are the determinants of foreign policy?", ["Geography and security.", "Economic needs.", "History and culture.", "Leadership and international situation."]),
      ]),
      ch("India's Security System", [
        tx(short("Name the three wings of the armed forces.", ["Army, Navy, Air Force."], "basic")),
        mcq("The Supreme Commander of the armed forces is the …", ["Prime Minister", "President", "Defence Minister", "Chief of Army Staff"], 1, ["The President of India."]),
        short("What is human security?", ["Protecting people from threats like poverty, hunger, disease and violence, not just borders."]),
        long("What are the threats to India's security and how are they met?", ["Border disputes, terrorism, cyber threats.", "Strong armed forces and paramilitary forces (BSF, CRPF).", "Intelligence agencies.", "Diplomacy and international cooperation."]),
      ]),
      ch("The United Nations", [
        tx(short("When was the UN founded? Where is its headquarters?", ["24 October 1945; New York."], "basic")),
        mcq("Permanent members of the Security Council are …", ["5", "10", "15", "193"], 0, ["USA, UK, France, Russia, China — with veto power."]),
        short("Name two UN agencies.", ["UNICEF, WHO, UNESCO, FAO."]),
        long("Explain the role of the UN in maintaining peace.", ["Peacekeeping forces (India a big contributor).", "Resolving disputes through dialogue.", "Disarmament and human rights.", "Sustainable development goals."]),
      ]),
      ch("India and Other Countries", [
        tx(short("Name India's neighbours.", ["Pakistan, China, Nepal, Bhutan, Bangladesh, Myanmar, Sri Lanka, Maldives, Afghanistan."], "basic")),
        mcq("SAARC is an organisation of …", ["South Asian countries", "European countries", "African countries", "Oil exporters"], 0, ["South Asian Association for Regional Cooperation, 1985."]),
        short("Write about India–USA relations.", ["Strategic partnership, trade, technology and defence cooperation."]),
        long("Explain India's 'Look East / Act East' policy.", ["Stronger ties with ASEAN countries.", "Trade, connectivity and security cooperation.", "Benefits north-east India."]),
      ]),
      ch("International Problems", [
        tx(short("Name two international problems.", ["Terrorism, climate change, refugees, human rights violations."], "basic")),
        mcq("The Paris Agreement relates to …", ["Trade", "Climate change", "Nuclear weapons", "Space"], 1, ["2015 agreement to limit global warming."]),
        short("Why is terrorism a global problem?", ["It crosses borders and threatens peace everywhere."]),
        long("How can countries solve global problems?", ["International cooperation through the UN.", "Treaties on climate and arms.", "Sharing technology and aid.", "Respect for human rights."]),
      ]),
    ]),
    ...part("Geography", [
      ch("Distributional Maps", [
        tx(short("What are distributional maps? Name methods.", ["Maps showing spread of a feature.", "Dot method, choropleth method, isopleth method."], "basic")),
        mcq("Isotherms join places of equal …", ["Rainfall", "Temperature", "Pressure", "Height"], 1, ["Iso = equal, therm = heat."]),
        short("When is the choropleth method used?", ["To show density by shades for administrative areas, e.g. population density."]),
        long("Compare dot, choropleth and isopleth methods.", ["Dot: one dot = fixed value; shows distribution.", "Choropleth: shades for areas; shows density.", "Isopleth: lines of equal value; for continuous data like rainfall."]),
      ]),
      ch("Endogenetic Movements", [
        tx(short("What are endogenetic movements?", ["Movements caused by forces inside the earth — slow (mountain building) and sudden (earthquakes, volcanoes)."], "basic")),
        mcq("The Himalayas are … mountains.", ["Block", "Fold", "Volcanic", "Residual"], 1, ["Formed by folding of the crust."]),
        short("What is the focus and epicentre of an earthquake?", ["Focus: point inside the earth where it starts.", "Epicentre: point on the surface directly above."]),
        long("Explain the types of volcanoes and their effects.", ["Active, dormant, extinct.", "Effects: lava, ash, loss of life.", "Benefits: fertile soil, minerals, geothermal energy."]),
      ]),
      ch("Exogenetic Processes Part 1", [
        tx(short("What is weathering? Name its types.", ["Breaking of rocks in place.", "Physical, chemical and biological weathering."], "basic")),
        mcq("Exfoliation is common in …", ["Cold regions", "Hot deserts", "Oceans", "Forests"], 1, ["Daily temperature changes peel rock layers."]),
        short("What is mass wasting?", ["Downslope movement of weathered material by gravity — landslides."]),
        long("How does weathering help humans?", ["Forms soil for agriculture.", "Concentrates minerals.", "Creates landforms useful for tourism."]),
      ]),
      ch("Exogenetic Processes Part 2", [
        tx(short("Name the agents of erosion.", ["Rivers, glaciers, wind, sea waves, groundwater."], "basic")),
        mcq("A delta is formed by …", ["Wind", "River deposition", "Glacier erosion", "Sea waves"], 1, ["Rivers deposit sediment at the mouth."]),
        short("Name two landforms of wind.", ["Sand dunes, mushroom rocks."]),
        long("Describe landforms made by a river in its three stages.", ["Youth: V-valleys, waterfalls, gorges.", "Mature: meanders, flood plains.", "Old: ox-bow lakes, deltas, levees."]),
      ]),
      ch("Precipitation", [
        tx(short("Name the forms of precipitation.", ["Rain, snow, sleet, hail."], "basic")),
        mcq("Rain on the windward side of mountains is …", ["Convectional", "Relief (orographic)", "Cyclonic", "Frontal"], 1, ["Moist air rises over mountains."]),
        short("What is acid rain?", ["Rain mixed with sulphuric and nitric acids from pollutants."]),
        long("Explain the three types of rainfall.", ["Convectional: hot air rises, cools — equatorial region.", "Relief: winds blocked by mountains — Western Ghats.", "Cyclonic: warm and cold air meet — temperate regions."]),
      ]),
      ch("Properties of Sea Water", [
        tx(short("What is salinity? Average salinity of oceans?", ["Amount of dissolved salts in sea water.", "About 35‰ (35 g per kg)."], "basic")),
        mcq("Which sea has very high salinity?", ["Baltic Sea", "Dead Sea", "Arctic Ocean", "Bay of Bengal"], 1, ["About 330‰."]),
        short("Why is salinity low near river mouths?", ["Fresh water from rivers dilutes sea water."]),
        long("How does temperature of sea water vary?", ["Decreases from equator to poles.", "Decreases with depth.", "Affected by currents and enclosed seas."]),
      ]),
      ch("International Date Line", [
        tx(short("What is the International Date Line?", ["An imaginary line roughly along 180° longitude where the date changes."], "basic")),
        mcq("Crossing the IDL from west to east, a traveller …", ["Gains a day", "Loses a day", "No change", "Loses 12 hours"], 0, ["He repeats the date (goes back one day)."]),
        short("Why is the IDL zig-zag?", ["To avoid dividing countries/islands into two dates."]),
        long("Explain why a date line is needed.", ["Travelling east gains time, west loses time.", "Around the world, 24 hours difference builds up.", "The IDL adjusts the date to avoid confusion."]),
      ]),
      ch("Introduction to Economics", [
        tx(short("What is economics?", ["Study of how people use limited resources to satisfy unlimited wants."], "basic")),
        mcq("Who is called the father of economics?", ["Karl Marx", "Adam Smith", "Keynes", "Amartya Sen"], 1, ["Author of 'The Wealth of Nations'."]),
        short("Name the types of economies.", ["Capitalist, socialist, mixed."]),
        long("Explain the basic economic problems.", ["What to produce.", "How to produce.", "For whom to produce.", "Arise because of scarcity."]),
      ]),
      ch("Trade", [
        tx(short("Differentiate between internal and international trade.", ["Internal: within a country.", "International: between countries."], "basic")),
        mcq("WTO stands for …", ["World Trade Organization", "World Tourism Office", "Western Trade Organisation", "None"], 0, ["Founded 1995, Geneva."]),
        short("What is balance of trade?", ["Difference between the value of exports and imports."]),
        long("Explain the importance of trade.", ["Gets goods not produced locally.", "Specialisation and efficiency.", "Employment and foreign exchange.", "Cultural exchange."]),
      ]),
      ch("Urbanisation", [
        tx(short("What is urbanisation?", ["Increase in the proportion of people living in towns and cities."], "basic")),
        mcq("Slums are a result of …", ["Planned growth", "Rapid unplanned urbanisation", "Agriculture", "Forests"], 1, ["Lack of affordable housing."]),
        short("Write two problems of urbanisation.", ["Traffic congestion, pollution, water shortage, slums."]),
        long("Suggest solutions to urban problems.", ["Planned cities and smart city mission.", "Affordable housing.", "Public transport like metro.", "Waste management and green spaces."]),
      ]),
      ch("Transport and Communication", [
        tx(short("Name the modes of transport.", ["Road, rail, water, air, pipelines."], "basic")),
        mcq("Konkan Railway connects …", ["Mumbai–Mangaluru", "Delhi–Kolkata", "Chennai–Bengaluru", "Pune–Nagpur"], 0, ["Roha to Thokur along the west coast."]),
        short("Why is air transport important for India?", ["Fastest; reaches remote areas; used in emergencies."]),
        long("Explain the role of communication in development.", ["Internet, phones, satellites connect people.", "Helps trade, education, banking (digital India).", "Quick disaster warnings."]),
      ]),
      ch("Tourism", [
        tx(short("Name types of tourism.", ["Historical, religious, eco, medical, adventure, agro-tourism."], "basic")),
        mcq("Ajanta and Ellora are in …", ["Aurangabad district (Chhatrapati Sambhajinagar)", "Pune", "Nashik", "Kolhapur"], 0, ["UNESCO World Heritage Sites."]),
        short("What is agro-tourism?", ["Tourists stay on farms and experience rural life."]),
        long("Write the importance of tourism for Maharashtra.", ["Employment for local people.", "Income and foreign exchange.", "Preservation of heritage.", "Development of infrastructure."]),
      ]),
    ]),
  ]),

  mh(10, "sst", "History and Political Science; Geography — Std 10 (Balbharati)", [
    ...part("History", [
      ch("Historiography: Development in the West", [
        tx(short("Who is called the father of history?", ["Herodotus (Greek historian)."], "basic")),
        mcq("Annales school was started in …", ["Germany", "France", "England", "Italy"], 1, ["By Lucien Febvre and Marc Bloch."]),
        short("What is historiography?", ["The study of how history is written — methods and approaches."]),
        long("Write the contributions of Hegel, Marx and Foucault to historiography.", ["Hegel: history as progress through dialectics.", "Karl Marx: history of class struggle; economic base.", "Michel Foucault: archaeology of knowledge; power and knowledge."]),
      ]),
      ch("Historiography: Indian Tradition", [
        tx(short("Name an ancient Indian historical text.", ["Kalhana's Rajatarangini (history of Kashmir)."], "basic")),
        mcq("Who wrote 'The Discovery of India'?", ["Gandhiji", "Jawaharlal Nehru", "V. K. Rajwade", "R. C. Majumdar"], 1, ["Written in Ahmednagar Fort prison."]),
        short("What is the Marxist approach in Indian history?", ["Explains history through economic conditions and class relations (D. D. Kosambi)."]),
        long("Explain the subaltern approach to history.", ["Studies history of common and marginalised people.", "Ranajit Guha started Subaltern Studies.", "Gives voice to farmers, workers, women, Dalits."]),
      ]),
      ch("Applied History", [
        tx(short("What is applied history?", ["Using knowledge of history for present needs — heritage, tourism, museums."], "basic")),
        mcq("UNESCO World Heritage Sites include …", ["Only natural sites", "Cultural and natural sites", "Only temples", "Only forts"], 1, ["Both cultural and natural heritage."]),
        short("Name two professions related to applied history.", ["Museum curator, archivist, archaeologist, tour guide."]),
        long("How does applied history help society?", ["Preserves heritage.", "Creates jobs in tourism.", "Helps understand present problems.", "Builds identity and pride."]),
      ]),
      ch("History of Indian Arts", [
        tx(short("Name types of art.", ["Visual arts (painting, sculpture, architecture) and performing arts (music, dance, drama)."], "basic")),
        mcq("Warli painting belongs to …", ["Rajasthan", "Maharashtra", "Kerala", "Bihar"], 1, ["Tribal art from Palghar/Thane."]),
        short("Write two styles of temple architecture.", ["Nagara (north), Dravida (south), Vesara (mixed)."]),
        long("Explain the importance of folk arts.", ["Express people's life and beliefs.", "Passed through generations.", "Examples: lavani, powada, tamasha, Warli art.", "Need protection and promotion."]),
      ]),
      ch("Mass Media and History", [
        tx(short("Name types of mass media.", ["Print (newspapers), electronic (radio, TV), new media (internet)."], "basic")),
        mcq("'Darpan' was the first Marathi newspaper started by …", ["Lokmanya Tilak", "Balshastri Jambhekar", "Agarkar", "Phule"], 1, ["In 1832."]),
        short("What role did newspapers play in the freedom struggle?", ["Spread nationalism — Kesari, Maratha, Young India."]),
        long("Why should mass media be responsible?", ["Shapes public opinion.", "Fake news can mislead and cause conflict.", "Must report facts fairly.", "Freedom with responsibility."]),
      ]),
      ch("Entertainment and History", [
        tx(short("Name traditional forms of entertainment in Maharashtra.", ["Tamasha, kirtan, bhajan, lavani, dashavatar."], "basic")),
        mcq("Dadasaheb Phalke made the first Indian feature film …", ["Alam Ara", "Raja Harishchandra", "Sairat", "Shyamchi Aai"], 1, ["Released in 1913."]),
        short("How has entertainment changed?", ["From live folk shows to cinema, TV and OTT."]),
        long("Explain the relation between entertainment and history.", ["Films and plays depict historical events.", "They reflect society of their time.", "Must be accurate to avoid distortion."]),
      ]),
      ch("Sports and History", [
        tx(short("Name traditional Indian games.", ["Kho-kho, kabaddi, mallakhamb, wrestling, chess (chaturanga)."], "basic")),
        mcq("Khashaba Jadhav won India's first individual Olympic medal in …", ["Hockey", "Wrestling", "Shooting", "Boxing"], 1, ["Bronze in 1952 Helsinki."]),
        short("Why are sports important?", ["Physical fitness, discipline, team spirit."]),
        long("How are sports linked with history?", ["Ancient games recorded in texts.", "Sports reflect culture.", "Achievements of athletes become part of national history.", "Sports goods industry and tourism grew."]),
      ]),
      ch("Tourism and History", [
        tx(short("Name types of tourism related to history.", ["Heritage tourism, pilgrimage tourism."], "basic")),
        mcq("Which is a hill fort tourist site in Maharashtra?", ["Raigad", "Taj Mahal", "Qutub Minar", "Hampi"], 0, ["Capital of Shivaji Maharaj."]),
        short("What is the role of tourism in the economy?", ["Employment, foreign exchange, local business."]),
        long("How can historical tourism be developed responsibly?", ["Protect monuments; avoid vandalism.", "Trained guides with accurate history.", "Facilities without harming heritage.", "Involve local communities."]),
      ]),
      ch("Heritage Management", [
        tx(short("Write the full form of ASI.", ["Archaeological Survey of India."], "basic")),
        mcq("Heritage includes …", ["Only buildings", "Natural and cultural heritage", "Only paintings", "Only forests"], 1, ["Monuments, traditions, landscapes."]),
        short("Name two museums in India.", ["National Museum Delhi; Chhatrapati Shivaji Maharaj Vastu Sangrahalaya Mumbai."]),
        long("Why is heritage management important?", ["Preserves identity and history.", "Educates future generations.", "Supports tourism.", "Requires conservation, documentation and public awareness."]),
      ]),
    ]),
    ...part("Political Science", [
      ch("Working of the Constitution", [
        tx(short("What is the basic aim of our Constitution?", ["Establish democracy and ensure justice, liberty, equality and fraternity."], "basic")),
        mcq("Reservation of 50% seats for women in local bodies exists in …", ["Maharashtra", "No state", "Only Delhi", "Only UTs"], 0, ["Maharashtra provides 50%."]),
        short("How has democracy deepened in India?", ["Local self-government (73rd and 74th amendments).", "Reservation for women and weaker sections."]),
        long("Explain the role of the judiciary in protecting rights.", ["Judicial review.", "Public interest litigation (PIL).", "Expanded right to life (Article 21).", "Activism for environment and human rights."]),
      ]),
      ch("The Electoral Process", [
        tx(short("Who conducts elections in India?", ["The Election Commission of India (independent body)."], "basic")),
        mcq("EVM stands for …", ["Electronic Voting Machine", "Election Verification Mode", "Electoral Vote Measure", "None"], 0, ["Used in Indian elections."]),
        short("What is the code of conduct?", ["Rules for parties and candidates during elections."]),
        long("Describe the functions of the Election Commission.", ["Prepares voter lists.", "Announces election schedule.", "Recognises parties and allots symbols.", "Ensures free and fair elections."]),
      ]),
      ch("Political Parties", [
        tx(short("What is a political party?", ["A group of people with common ideas who contest elections to form government."], "basic")),
        mcq("A party recognised in four or more states is a …", ["State party", "National party", "Regional party", "Unrecognised party"], 1, ["As per Election Commission norms."]),
        short("Name two national parties.", ["Bharatiya Janata Party, Indian National Congress."]),
        long("What are the functions of political parties?", ["Contest elections and form government.", "Opposition parties check the government.", "Frame policies.", "Educate public opinion."]),
      ]),
      ch("Social and Political Movements", [
        tx(short("Name two movements in India.", ["Farmers' movement, women's movement, environmental movement (Chipko)."], "basic")),
        mcq("Chipko movement was about …", ["Saving trees", "Voting rights", "Wages", "Education"], 0, ["People hugged trees to prevent felling."]),
        short("Why do movements arise?", ["To demand justice and rights not met by government."]),
        long("Explain the role of consumer movement in India.", ["Protects consumers from exploitation.", "Consumer Protection Act (1986, 2019).", "Consumer courts.", "Awareness about rights."]),
      ]),
      ch("Challenges faced by Indian Democracy", [
        tx(short("Name challenges to Indian democracy.", ["Corruption, criminalisation of politics, casteism, communalism, terrorism."], "basic")),
        mcq("RTI stands for …", ["Right to Information", "Rule of Trade India", "Right to Income", "None"], 0, ["RTI Act 2005."]),
        short("How does RTI strengthen democracy?", ["Makes government transparent and accountable."]),
        long("Suggest ways to strengthen democracy.", ["Electoral reforms.", "Active participation and voting.", "Free press and strong institutions.", "Education and awareness."]),
      ]),
    ]),
    ...part("Geography", [
      ch("Field Visit", [
        tx(short("Why are field visits important?", ["To understand geography through direct observation."], "basic")),
        mcq("A questionnaire is prepared …", ["After the visit", "Before the visit", "Never", "During lunch"], 1, ["To collect information systematically."]),
        short("Name three things to carry for a field visit.", ["Notebook, map, camera, compass."]),
        long("Write the steps of a field visit.", ["Fix place and objective.", "Prepare questionnaire.", "Observe and collect data.", "Analyse and write report."]),
      ]),
      ch("Location and Extent", [
        tx(short("Write the latitudinal and longitudinal extent of India.", ["8°4′N to 37°6′N; 68°7′E to 97°25′E."], "basic")),
        mcq("Brazil is located in the … hemisphere mainly.", ["Northern", "Southern", "Eastern", "None"], 1, ["Most of Brazil lies south of the equator."]),
        short("Compare India and Brazil by area.", ["Brazil is larger (~8.5 million km²) than India (~3.28 million km²)."]),
        long("Compare the location of India and Brazil.", ["India: northern and eastern hemispheres; Brazil: mostly southern and western.", "India has Himalayas north; Brazil has Amazon basin.", "Both have long coastlines."]),
      ]),
      ch("Physiography and Drainage", [
        tx(short("Name the physiographic divisions of Brazil.", ["Guiana Highlands, Brazilian Highlands, Great Escarpment, coastal plains, Amazon plains."], "basic")),
        mcq("The largest river in Brazil is …", ["Parana", "Amazon", "Sao Francisco", "Ganga"], 1, ["By volume, the largest in the world."]),
        short("Name the physiographic divisions of India.", ["Himalayas, northern plains, peninsular plateau, coastal plains, islands, Thar desert."]),
        long("Compare drainage of India and Brazil.", ["India: Himalayan (perennial) and peninsular rivers.", "Brazil: Amazon (east-flowing), Parana-Paraguay (south).", "Both use rivers for irrigation and hydro power."]),
      ]),
      ch("Climate", [
        tx(short("What type of climate does India have?", ["Tropical monsoon climate."], "basic")),
        mcq("Brazil's Amazon region has … climate.", ["Hot desert", "Equatorial hot and wet", "Tundra", "Mediterranean"], 1, ["High rainfall all year."]),
        short("Why does north-east Brazil receive less rain?", ["It lies in the rain-shadow of the highlands — 'drought quadrilateral'."]),
        long("Compare the climate of India and Brazil.", ["India: monsoon-dependent, seasonal rain.", "Brazil: equatorial in north, tropical, subtropical in south.", "Both face droughts and floods."]),
      ]),
      ch("Natural Vegetation and Wildlife", [
        tx(short("Name the types of forests in India.", ["Tropical evergreen, deciduous, thorny, mountain, mangrove."], "basic")),
        mcq("Amazon rainforest is called the …", ["Lungs of the world", "Heart of Asia", "Cold desert", "Grassland"], 0, ["It produces huge oxygen and stores carbon."]),
        short("Name two animals each of India and Brazil.", ["India: tiger, elephant.", "Brazil: jaguar, anaconda."]),
        long("Why is deforestation a problem in both countries?", ["Loss of biodiversity.", "Climate change.", "Soil erosion and floods.", "Affects tribal livelihoods."]),
      ]),
      ch("Population", [
        tx(short("Compare the population density of India and Brazil.", ["India: very high (~464 per km², 2021 est.).", "Brazil: low (~25 per km²)."], "basic")),
        mcq("Most of Brazil's population lives in …", ["Amazon basin", "Eastern coastal region", "Interior plateau", "North"], 1, ["Favourable climate and jobs."]),
        short("What is sex ratio of India (2011)?", ["940 females per 1000 males."]),
        long("Compare population characteristics of India and Brazil.", ["India: higher growth and density; younger population.", "Brazil: more urbanised; lower density.", "Literacy higher in Brazil."]),
      ]),
      ch("Human Settlements", [
        tx(short("What type of settlements are found in the Amazon basin?", ["Scattered settlements due to dense forests."], "basic")),
        mcq("Brazil's capital is …", ["Rio de Janeiro", "Sao Paulo", "Brasilia", "Manaus"], 2, ["Planned capital built in 1960."]),
        short("Why are settlements dense on the Ganga plains?", ["Fertile soil, water and flat land."]),
        long("Compare urbanisation in India and Brazil.", ["Brazil about 87% urban; India about 35%.", "Large cities: Sao Paulo, Rio; Mumbai, Delhi.", "Both have slums (favelas in Brazil)."]),
      ]),
      ch("Economy and Occupations", [
        tx(short("Name the main crops of Brazil.", ["Coffee, sugarcane, soybeans, cocoa."], "basic")),
        mcq("Brazil is the largest producer of …", ["Tea", "Coffee", "Jute", "Rice"], 1, ["Coffee."]),
        short("What type of economy do India and Brazil have?", ["Mixed and developing economies."]),
        long("Compare occupations in India and Brazil.", ["India: large share in agriculture.", "Brazil: more in services and industry.", "Both are major mining and tourism countries.", "Both BRICS members."]),
      ]),
      ch("Tourism, Transport and Communication", [
        tx(short("Name two tourist attractions of Brazil.", ["Rio Carnival, Amazon forests, Iguazu Falls."], "basic")),
        mcq("Main mode of transport in the Amazon is …", ["Roads", "Waterways", "Railways", "Air only"], 1, ["Rivers are the main routes."]),
        short("How has communication improved in India?", ["Mobile networks, internet, satellites."]),
        long("Compare transport in India and Brazil.", ["India: large rail network.", "Brazil: roads dominate; rail limited.", "Both developing airways and ports."]),
      ]),
    ]),
  ]),
];
