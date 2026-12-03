import { type Bank, long, mcq, short } from "../build";

/** Science Std 6–8 (Curiosity) — one Basic, one Moderate and one Hard question per chapter. */
export const SCIENCE_6: Bank = {
  "The Wonderful World of Science": [
    mcq("The first step of the scientific method is to", ["draw a conclusion", "ask a question / observe", "publish results", "guess the answer"], 1, ["Science begins with observing and asking a question."], "basic"),
    short("Why should an experiment be repeated several times?", ["To check that the result is reliable.", "To reduce errors from chance or mistakes.", "Others should be able to get the same result."], "moderate"),
    long("Plan a simple experiment to find out whether plants need sunlight to stay green.", ["Take two similar potted plants; keep one in sunlight and one in a dark cupboard.", "Water both equally (only light is changed — fair test).", "Observe leaves daily for a week and record colour.", "The plant in the dark turns yellowish; the one in light stays green.", "Conclusion: sunlight is needed for plants to stay green (make food)."]),
  ],
  "Diversity in the Living World": [
    mcq("Which of these is a herb?", ["Mango", "Tomato", "Neem", "Rose bush"], 1, ["Herbs have soft, green, weak stems — tomato."], "basic"),
    short("How are camels adapted to desert life?", ["Long legs keep the body away from hot sand.", "Store fat in the hump; can go without water for days.", "Pass little urine and dry dung to save water.", "Thick eyelashes protect eyes from sand."], "moderate"),
    long("Why is biodiversity important and how can students help conserve it?", ["Biodiversity keeps food chains and ecosystems balanced.", "It provides food, medicine, wood and clean air.", "Loss of one species can affect many others.", "Students can plant native trees, avoid plastic, save water and not disturb wildlife.", "Spread awareness about protecting local plants and animals."]),
  ],
  "Mindful Eating: A Path to a Healthy Body": [
    mcq("Which food is a good source of vitamin C?", ["Rice", "Amla / lemon", "Butter", "Sugar"], 1, ["Citrus fruits and amla are rich in vitamin C."], "basic"),
    short("Describe the iodine test for starch.", ["Take a small amount of food; add 2–3 drops of dilute iodine solution.", "A blue-black colour shows starch is present."], "moderate"),
    long("What is a deficiency disease? Name four with the missing nutrient and one symptom each.", ["A disease caused by lack of a nutrient for a long time.", "Scurvy — vitamin C — bleeding gums.", "Rickets — vitamin D — soft, bent bones.", "Night blindness — vitamin A — poor vision in dim light.", "Anaemia — iron — tiredness and pale skin."]),
  ],
  "Exploring Magnets": [
    mcq("A freely suspended bar magnet always comes to rest in the", ["east–west direction", "north–south direction", "up–down direction", "any direction"], 1, ["It aligns along north–south."], "basic"),
    short("How can you make a temporary magnet from an iron nail?", ["Place the nail on a table and stroke it with one pole of a bar magnet.", "Stroke in one direction only, lifting the magnet each time, 30–40 times.", "The nail now attracts pins."], "moderate"),
    long("How does a compass help in finding directions, and why must magnets be stored in pairs with keepers?", ["A freely suspended magnet rests in the north–south direction.", "The compass needle's north pole points north, so other directions can be found.", "Magnets lose magnetism if heated, dropped or hammered.", "Storing pairs with unlike poles together and soft-iron keepers across the ends keeps them strong."]),
  ],
  "Measurement of Length and Motion": [
    mcq("1 km equals", ["100 m", "1000 m", "10,000 m", "10 m"], 1, ["1 kilometre = 1000 metres."], "basic"),
    short("Why is a handspan not a standard unit of length?", ["Handspans differ from person to person.", "Measurements would not agree.", "Standard units (metre) give the same value everywhere."], "moderate"),
    long("Name the types of motion with examples, and explain how to measure a curved line.", ["Linear (straight-line) motion: a car on a straight road.", "Circular motion: tip of a fan blade.", "Periodic motion: a swinging pendulum.", "For a curved line, place a thread along it, mark the ends, then straighten and measure the thread with a scale."]),
  ],
  "Materials Around Us": [
    mcq("Which material is transparent?", ["Wood", "Clear glass", "Cardboard", "Iron sheet"], 1, ["Light passes fully through clear glass."], "basic"),
    short("Classify into soluble and insoluble in water: salt, sand, sugar, chalk powder.", ["Soluble: salt, sugar.", "Insoluble: sand, chalk powder."], "moderate"),
    long("Why are different materials chosen for different objects? Give four examples.", ["Objects are made from materials whose properties suit their use.", "Cooking pans — metal, because it conducts heat.", "Pan handles — plastic or wood, because they are poor conductors.", "Windows — glass, because it is transparent.", "Raincoats — plastic/rubber, because they are waterproof."]),
  ],
  "Temperature and its Measurement": [
    mcq("A clinical thermometer usually reads from", ["0 °C to 100 °C", "35 °C to 42 °C", "−10 °C to 110 °C", "50 °C to 150 °C"], 1, ["It measures only body temperatures."], "basic"),
    short("Why is a kink provided in a clinical thermometer?", ["It stops the mercury from falling back on its own.", "So the reading can be noted after removing it from the mouth."], "moderate"),
    long("List precautions while using a laboratory thermometer.", ["Hold it upright, not by the bulb.", "Keep the bulb fully surrounded by the substance and not touching the container.", "Read when the level becomes steady, with eye level at the liquid level.", "Handle carefully and do not use it for body temperature."]),
  ],
  "A Journey through States of Water": [
    mcq("The change of water vapour into liquid water is", ["evaporation", "condensation", "melting", "freezing"], 1, ["Cooling vapour forms droplets → condensation."], "basic"),
    short("Why do wet clothes dry faster on a sunny, windy day?", ["Heat from the sun increases evaporation.", "Wind removes the water vapour around the clothes.", "Low humidity also helps faster drying."], "moderate"),
    long("Explain the water cycle with the processes involved.", ["Evaporation: sun heats oceans, lakes; water becomes vapour.", "Transpiration: plants release vapour from leaves.", "Condensation: vapour cools high up to form clouds.", "Precipitation: water falls as rain, snow or hail.", "Collection: water flows into rivers, seas and groundwater; the cycle repeats."]),
  ],
  "Methods of Separation in Everyday Life": [
    mcq("Husk is separated from grain by", ["filtration", "winnowing", "magnetic separation", "evaporation"], 1, ["Wind blows the light husk away; heavier grain falls close."], "basic"),
    short("How can you get salt from salty water?", ["Heat the salt water in a dish (or keep it in sunlight).", "Water evaporates and salt is left behind (evaporation)."], "moderate"),
    long("Describe how to separate a mixture of sand, salt and iron filings.", ["Use a magnet to pull out the iron filings.", "Add water to the sand–salt mixture and stir; salt dissolves.", "Filter: sand stays on the filter paper.", "Evaporate the filtrate to get salt back.", "Each step uses a different property — magnetism, solubility, particle size."]),
  ],
  "Living Creatures: Exploring their Characteristics": [
    mcq("Which is a characteristic of living things?", ["They do not grow", "They respond to stimuli", "They never need food", "They cannot reproduce"], 1, ["Living things respond to changes around them."], "basic"),
    short("Is a seed living? Give a reason.", ["Yes — it is alive but dormant.", "Given water, air and warmth it germinates and grows.", "It respires slowly while dormant."], "moderate"),
    long("Compare a living plant and a non-living car on growth, respiration, response, reproduction and need for food/energy.", ["Growth: plant grows; car does not.", "Respiration: plant respires; a car burns fuel but does not respire.", "Response: plant bends towards light; car only reacts when operated.", "Reproduction: plant makes seeds; car cannot reproduce.", "Both need energy, but only the plant shows all life processes."]),
  ],
  "Nature's Treasures": [
    mcq("Which is a renewable resource?", ["Coal", "Wind", "Petroleum", "Natural gas"], 1, ["Wind is replenished naturally."], "basic"),
    short("Why should we conserve water? Give two ways.", ["Fresh water is limited and needed for life.", "Close taps while brushing; reuse water for plants.", "Harvest rainwater."], "moderate"),
    long("Explain how air, water, soil and forests are 'treasures' and how human actions harm them.", ["Air gives oxygen; water is needed by all life; soil grows food; forests give wood, medicine and homes for animals.", "Pollution from vehicles and factories spoils air and water.", "Over-use of fertilisers degrades soil.", "Cutting forests causes soil erosion and loss of wildlife.", "Using resources wisely keeps them for future generations."]),
  ],
  "Beyond Earth": [
    mcq("The star closest to Earth is", ["Sirius", "The Sun", "Polaris", "Proxima Centauri"], 1, ["The Sun is our nearest star."], "basic"),
    short("Why does the Moon appear to change shape?", ["The Moon reflects sunlight.", "As it revolves around the Earth we see different amounts of its lit half.", "These are called phases of the Moon."], "moderate"),
    long("Name the planets in order and explain why Earth supports life.", ["Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.", "Earth is at a suitable distance from the Sun — not too hot or cold.", "It has liquid water and an oxygen-rich atmosphere.", "Its ozone layer blocks harmful UV rays."]),
  ],
};

export const SCIENCE_7: Bank = {
  "The Ever-Evolving World of Science": [
    mcq("A fair test changes", ["all variables", "only one variable", "no variable", "two variables"], 1, ["Only one variable is changed; others are kept the same."], "basic"),
    short("What is a hypothesis?", ["A testable prediction or possible explanation.", "It is checked by an experiment."], "moderate"),
    long("How has science changed our understanding over time? Give two examples.", ["Scientific ideas improve as new evidence appears.", "Earlier people thought the Earth was the centre; observations showed planets go around the Sun.", "Microscopes revealed germs cause disease, leading to vaccines.", "Science is open to change when evidence demands it."]),
  ],
  "Exploring Substances: Acidic, Basic and Neutral": [
    mcq("Turmeric turns red with", ["an acid", "a base", "water", "salt solution"], 1, ["Turmeric indicator turns red in basic solutions (e.g. soap)."], "basic"),
    short("What is neutralisation? Give a daily-life example.", ["Reaction of an acid with a base to form salt and water.", "Antacid (base) relieves acidity in the stomach.", "Baking soda on an ant bite (formic acid)."], "moderate"),
    long("How will you identify acid, base and neutral solutions using litmus and china rose?", ["Blue litmus → red: acid.", "Red litmus → blue: base.", "No change in either litmus: neutral.", "China rose turns acids dark pink/magenta and bases green.", "Test each solution separately using clean droppers."]),
  ],
  "Electricity: Circuits and their Components": [
    mcq("A switch in the ON position makes the circuit", ["open", "closed", "broken", "short"], 1, ["ON = closed circuit; current flows."], "basic"),
    short("Why does a bulb not glow if its filament is broken?", ["The circuit becomes incomplete (open).", "Current cannot flow through the bulb."], "moderate"),
    long("Draw (describe) a circuit with a cell, switch and bulb and explain the role of each; how do conductors and insulators differ?", ["Cell — provides electrical energy; switch — opens/closes circuit; bulb — glows when current flows.", "Connect them in a loop with wires (symbols: long/short lines for cell, circle with cross for bulb).", "Conductors (copper, iron) let current flow.", "Insulators (rubber, plastic) do not.", "Wires are copper inside, plastic outside for safety."]),
  ],
  "The World of Metals and Non-metals": [
    mcq("Which is a non-metal?", ["Copper", "Sulphur", "Iron", "Aluminium"], 1, ["Sulphur is a non-metal."], "basic"),
    short("Why are metals used to make bells?", ["Metals are sonorous — they ring when struck."], "moderate"),
    long("Compare metals and non-metals on lustre, malleability, conductivity, sonority and oxides.", ["Lustre: metals shiny; non-metals dull (except iodine).", "Malleable/ductile: metals yes; non-metals brittle.", "Conductivity: metals good conductors; non-metals poor (except graphite).", "Sonorous: metals yes; non-metals no.", "Oxides: metal oxides basic; non-metal oxides acidic."]),
  ],
  "Changes Around Us: Physical and Chemical": [
    mcq("Which is a physical change?", ["Burning paper", "Cooking an egg", "Melting of wax", "Rusting"], 2, ["Melting wax forms no new substance."], "basic"),
    short("Why is burning a candle both a physical and chemical change?", ["Melting wax is physical (no new substance).", "Burning wax forms CO₂ and water — chemical."], "moderate"),
    long("How can rusting be prevented? Explain why it happens.", ["Iron reacts with oxygen and moisture to form rust (iron oxide).", "Prevent by painting or oiling to block air and water.", "Galvanisation — coating with zinc.", "Making stainless steel (alloy).", "Keeping iron objects dry."]),
  ],
  "Adolescence: A Stage of Growth and Change": [
    mcq("Adolescence is roughly the age range", ["1–5 years", "11–19 years", "25–35 years", "40–50 years"], 1, ["Adolescence spans the teenage years."], "basic"),
    short("List two physical changes during adolescence.", ["Sudden increase in height.", "Voice change and growth of body hair."], "moderate"),
    long("Why are nutrition, hygiene and mental health important during adolescence?", ["Rapid growth needs protein, iron and calcium.", "Sweat glands become active — daily bathing prevents infection and odour.", "Emotional changes are normal; talking to parents/teachers helps.", "Avoid drugs and junk food; exercise and sleep well."]),
  ],
  "Heat Transfer in Nature": [
    mcq("Heat from the Sun reaches the Earth by", ["conduction", "convection", "radiation", "insulation"], 2, ["Radiation needs no medium — it travels through space."], "basic"),
    short("Why do we wear light-coloured clothes in summer?", ["Light colours reflect most heat.", "Dark colours absorb more heat."], "moderate"),
    long("Explain sea breeze and land breeze using convection.", ["By day, land heats faster than sea; warm air over land rises.", "Cooler air from the sea moves in — sea breeze.", "At night land cools faster; air over the sea is warmer and rises.", "Air from land moves to the sea — land breeze.", "Both are convection currents."]),
  ],
  "Measurement of Time and Motion": [
    mcq("The SI unit of speed is", ["km/h", "m/s", "cm/min", "m/h"], 1, ["Speed = distance/time → m/s."], "basic"),
    short("A car travels 150 km in 3 hours. Find its average speed.", ["Speed = distance ÷ time = 150 ÷ 3.", "= 50 km/h."], "moderate"),
    long("What is the time period of a pendulum? How would you measure it accurately?", ["Time for one complete oscillation.", "Set the pendulum swinging with a small amplitude.", "Time 20 oscillations with a stopwatch.", "Divide total time by 20.", "Repeat and take the average for accuracy."]),
  ],
  "Life Processes in Animals": [
    mcq("Digestion of food begins in the", ["stomach", "mouth", "small intestine", "large intestine"], 1, ["Saliva starts digesting starch in the mouth."], "basic"),
    short("What is the role of the small intestine?", ["Completes digestion with bile and pancreatic juice.", "Villi absorb digested food into blood."], "moderate"),
    long("Describe how air travels through the human respiratory system and how oxygen reaches cells.", ["Air enters the nostrils → windpipe (trachea) → bronchi → lungs.", "In the alveoli, oxygen passes into the blood.", "Blood carries oxygen to all cells.", "Cells use oxygen to release energy from food; CO₂ is carried back and breathed out."]),
  ],
  "Life Processes in Plants": [
    mcq("Plants make food by", ["respiration", "photosynthesis", "transpiration", "digestion"], 1, ["Photosynthesis uses sunlight, CO₂ and water."], "basic"),
    short("What is transpiration and why is it useful?", ["Loss of water as vapour from leaves through stomata.", "Pulls water up from roots and cools the plant."], "moderate"),
    long("Describe an experiment to show that sunlight is needed for photosynthesis.", ["Keep a potted plant in the dark for 2 days to remove starch.", "Cover part of a leaf with black paper and keep the plant in sunlight.", "Boil the leaf in alcohol to remove chlorophyll.", "Add iodine: uncovered part turns blue-black; covered part does not.", "Starch formed only where light reached the leaf."]),
  ],
  "Light: Shadows and Reflections": [
    mcq("A shadow is formed when light is", ["reflected", "blocked by an opaque object", "refracted", "absorbed by air"], 1, ["Opaque objects block light, forming a shadow."], "basic"),
    short("List two features of an image in a plane mirror.", ["Same size as the object, upright.", "Laterally inverted; as far behind the mirror as the object is in front."], "moderate"),
    long("How does a pinhole camera work? What kind of image does it form?", ["Light from an object travels in straight lines through a tiny hole.", "Rays from the top go to the bottom of the screen and vice versa.", "The image is real and inverted.", "A smaller hole gives a sharper but dimmer image."]),
  ],
  "Earth, Moon, and the Sun": [
    mcq("A solar eclipse occurs when", ["Earth is between Sun and Moon", "Moon is between Sun and Earth", "Sun is between Earth and Moon", "the Moon is full"], 1, ["The Moon blocks the Sun's light from reaching Earth."], "basic"),
    short("Why do we have day and night?", ["The Earth rotates on its axis once in 24 hours.", "The side facing the Sun has day; the other side has night."], "moderate"),
    long("Explain why we have seasons.", ["The Earth's axis is tilted (about 23.5°).", "As it revolves around the Sun, each hemisphere tilts towards the Sun for part of the year.", "Tilted towards the Sun: direct rays, longer days → summer.", "Tilted away: slanting rays, shorter days → winter."]),
  ],
};

export const SCIENCE_8: Bank = {
  "Exploring the Investigative World of Science": [
    mcq("A variable kept the same in an experiment is a", ["dependent variable", "controlled variable", "hypothesis", "result"], 1, ["Controlled variables are kept constant for a fair test."], "basic"),
    short("Why do scientists record observations in tables?", ["Data stays organised.", "Patterns and comparisons are easy to see."], "moderate"),
    long("Design an investigation: does the amount of water affect seed germination?", ["Question and hypothesis: more water up to a limit helps germination.", "Set up 3 trays with equal seeds, soil, light; give 0, 10 and 50 mL water daily.", "Independent variable: water amount; dependent: number of seeds germinated.", "Record for 7 days in a table.", "Conclude from the data and repeat to confirm."]),
  ],
  "The Invisible Living World: Beyond Our Naked Eye": [
    mcq("Curd is formed by the bacterium", ["Rhizobium", "Lactobacillus", "Yeast", "Plasmodium"], 1, ["Lactobacillus converts milk to curd."], "basic"),
    short("Give two uses of microorganisms.", ["Yeast in making bread and idli (fermentation).", "Rhizobium fixes nitrogen in soil; also antibiotics and vaccines."], "moderate"),
    long("How do harmful microbes spread disease and how can we prevent it?", ["Through air (cold, TB), water (cholera), food, insects (malaria by mosquitoes) and contact.", "Wash hands, drink clean water.", "Cover food; keep surroundings clean to stop mosquito breeding.", "Vaccination builds immunity.", "Use antibiotics only when prescribed."]),
  ],
  "Health: The Ultimate Treasure": [
    mcq("Which disease is spread by mosquitoes?", ["Typhoid", "Malaria", "Tuberculosis", "Cholera"], 1, ["Female Anopheles mosquito spreads malaria."], "basic"),
    short("Differentiate communicable and non-communicable diseases with examples.", ["Communicable spread from person to person — flu, TB.", "Non-communicable do not spread — diabetes, heart disease."], "moderate"),
    long("How does a vaccine protect us? Why is vaccinating many people important?", ["A vaccine contains weakened/killed germs or their parts.", "The body makes antibodies and remembers the germ.", "On real infection, the body fights quickly.", "When most people are vaccinated, the disease cannot spread easily (herd immunity), protecting the weak."]),
  ],
  "Electricity: Magnetic and Heating Effects": [
    mcq("An electric heater works on the", ["magnetic effect", "heating effect", "chemical effect", "lighting effect"], 1, ["Current through a high-resistance coil produces heat."], "basic"),
    short("What is an electromagnet? Give one use.", ["A coil of wire around iron that becomes a magnet when current flows.", "Used in cranes, electric bells, motors."], "moderate"),
    long("Why is a fuse used in household wiring and how does it work?", ["A fuse is a thin wire of low melting point.", "If too much current flows (short circuit or overload), it heats and melts.", "This breaks the circuit and stops current.", "It protects appliances and prevents fires.", "MCBs are modern switches that do the same job."]),
  ],
  "Exploring Forces": [
    mcq("Friction always acts", ["in the direction of motion", "opposite to motion", "upwards", "towards the centre"], 1, ["Friction opposes relative motion."], "basic"),
    short("Give two ways to reduce friction.", ["Lubricants like oil or grease.", "Ball bearings and wheels; smooth surfaces."], "moderate"),
    long("Explain contact and non-contact forces with examples, and how force can change motion and shape.", ["Contact: muscular force (pushing a cart), friction.", "Non-contact: gravity (falling apple), magnetic, electrostatic.", "Force can start or stop motion, change speed or direction.", "It can change shape — squeezing a ball, stretching a rubber band."]),
  ],
  "Pressure, Winds, Storms and Cyclones": [
    mcq("Pressure = ", ["force × area", "force ÷ area", "area ÷ force", "mass × speed"], 1, ["Pressure is force per unit area."], "basic"),
    short("Why are knives sharpened?", ["A sharp edge has a small area.", "The same force produces greater pressure, so it cuts easily."], "moderate"),
    long("How does a cyclone form and what safety measures should be taken?", ["Warm ocean water heats air, which rises, creating low pressure.", "Surrounding air rushes in and starts spinning; clouds and heavy rain form.", "Strong winds and storm surges hit coasts.", "Follow IMD warnings, move to shelters, store water and food.", "Stay away from the sea and secure loose objects."]),
  ],
  "Particulate Nature of Matter": [
    mcq("Particles are closest in", ["gases", "liquids", "solids", "all equally"], 2, ["Solid particles are tightly packed."], "basic"),
    short("Why does the smell of perfume spread in a room?", ["Perfume particles mix with air particles (diffusion).", "Gas particles move fast and spread out."], "moderate"),
    long("Compare solids, liquids and gases on shape, volume, compressibility and particle movement.", ["Solids: fixed shape and volume; not compressible; particles vibrate in place.", "Liquids: fixed volume, no fixed shape; slightly compressible; particles slide.", "Gases: no fixed shape or volume; highly compressible; particles move freely and fast.", "Interparticle force: strongest in solids, weakest in gases."]),
  ],
  "Nature of Matter: Elements, Compounds and Mixtures": [
    mcq("Water is a", ["element", "compound", "mixture", "metal"], 1, ["Water (H₂O) is hydrogen and oxygen chemically combined."], "basic"),
    short("Why is air a mixture, not a compound?", ["Its components are not chemically combined.", "The proportion varies and gases can be separated physically."], "moderate"),
    long("Differentiate elements, compounds and mixtures with two examples each.", ["Element: made of one kind of atom — iron, oxygen.", "Compound: two or more elements combined in a fixed ratio — water, salt.", "Mixture: substances physically mixed in any ratio — air, salt water.", "Compounds have new properties; mixtures keep properties of components."]),
  ],
  "The Amazing World of Solutes, Solvents and Solutions": [
    mcq("In salt solution, salt is the", ["solvent", "solute", "solution", "suspension"], 1, ["The substance dissolved is the solute."], "basic"),
    short("What happens when a hot saturated solution is cooled?", ["Solubility decreases as temperature falls.", "Extra solute separates out as crystals (crystallisation)."], "moderate"),
    long("How do temperature and stirring affect solubility and rate of dissolving? Describe a test.", ["Take equal water in two beakers, one hot and one cold.", "Add sugar a spoon at a time and stir; count spoons until no more dissolves.", "Hot water dissolves more sugar — solubility increases with temperature.", "Stirring and powdering make it dissolve faster but do not change how much can dissolve."]),
  ],
  "Light: Mirrors and Lenses": [
    mcq("A concave mirror is used as a", ["rear-view mirror", "shaving mirror", "plane mirror", "kaleidoscope"], 1, ["It gives an enlarged upright image when the face is close."], "basic"),
    short("Why are convex mirrors used as rear-view mirrors?", ["Always form erect, smaller images.", "Give a wider field of view."], "moderate"),
    long("Compare convex and concave lenses with uses.", ["Convex lens: thicker in middle, converges light; used in magnifying glasses, cameras, correcting long-sightedness.", "Concave lens: thinner in middle, diverges light; used to correct short-sightedness.", "Convex can form real or virtual images; concave forms only virtual, smaller images."]),
  ],
  "Keeping Time with the Skies": [
    mcq("A lunar month is about", ["7 days", "29.5 days", "365 days", "15 days"], 1, ["Time from one new moon to the next ≈ 29.5 days."], "basic"),
    short("What is the difference between a solar year and a lunar year?", ["Solar year ≈ 365¼ days — Earth goes once around the Sun.", "Lunar year = 12 lunar months ≈ 354 days."], "moderate"),
    long("Why does the Indian calendar add an extra month (adhik maas) sometimes?", ["12 lunar months ≈ 354 days, about 11 days shorter than a solar year.", "Festivals would drift away from seasons.", "Adding an extra month about every 2.5–3 years realigns lunar and solar years.", "This is a lunisolar calendar."]),
  ],
  "How Nature Works in Harmony": [
    mcq("Organisms that make their own food are", ["consumers", "producers", "decomposers", "parasites"], 1, ["Green plants are producers."], "basic"),
    short("What is the role of decomposers?", ["Break down dead plants and animals.", "Return nutrients to the soil for plants."], "moderate"),
    long("Explain a food chain and what happens if one link is removed. Give an example.", ["Grass → grasshopper → frog → snake → eagle.", "Energy passes from producers to consumers.", "If frogs are removed, grasshoppers increase and eat more grass.", "Snakes may starve, affecting eagles.", "Every link keeps the ecosystem in balance."]),
  ],
  "Our Home: Earth, A Unique Life Sustaining Planet": [
    mcq("The gas that protects us from UV rays is", ["oxygen", "ozone", "nitrogen", "carbon dioxide"], 1, ["Ozone in the stratosphere absorbs UV rays."], "basic"),
    short("What is the greenhouse effect?", ["Gases like CO₂ trap heat in the atmosphere.", "It keeps Earth warm, but excess causes global warming."], "moderate"),
    long("What makes Earth unique for life and how are humans threatening it?", ["Right distance from the Sun; liquid water; oxygen; protective atmosphere and magnetic field.", "Burning fossil fuels raises CO₂ and global temperature.", "Deforestation, plastic and pollution harm ecosystems.", "We can save energy, plant trees, reduce waste and conserve water."]),
  ],
};
