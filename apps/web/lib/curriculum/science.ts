import { ch, long, mcq, short, syllabus } from "./build";

/** Science: Curiosity (Std 6–8), Exploration (Std 9, 2026), NCERT Science (Std 10). Answers are key points. */
export const SCIENCE = [
  syllabus(6, "science", "Curiosity (NCERT)", [
    ch("The Wonderful World of Science", [
      short("What are the steps of the scientific method?", [
        "Observe something and ask a question.",
        "Make a guess (hypothesis) that can be tested.",
        "Test it with an experiment and record observations.",
        "Analyse the results and draw a conclusion; share it and repeat if needed.",
      ], "basic"),
    ]),
    ch("Diversity in the Living World", [
      mcq("Plants with parallel venation in leaves usually have", ["Tap roots", "Fibrous roots", "No roots", "Aerial roots only"], 1, [
        "Parallel venation is typical of monocots (e.g. grass, wheat).",
        "Monocots usually have fibrous roots.",
      ]),
      short("Why do we group plants and animals?", [
        "There is a huge variety of living things.",
        "Grouping by common features makes them easier to study and identify.",
        "It shows how different organisms are related.",
      ]),
    ]),
    ch("Mindful Eating: A Path to a Healthy Body", [
      mcq("Which nutrient mainly gives us energy?", ["Proteins", "Carbohydrates", "Vitamins", "Minerals"], 1, ["Carbohydrates (rice, wheat, potatoes) are the main energy-giving food."]),
      short("How do you test a food for starch?", [
        "Take a small amount of the food item.",
        "Add 2–3 drops of dilute iodine solution.",
        "A blue-black colour shows that starch is present.",
      ]),
      short("What is a balanced diet?", [
        "A diet with all nutrients — carbohydrates, proteins, fats, vitamins, minerals — in the right amounts.",
        "It also includes roughage and enough water.",
        "It keeps the body healthy and prevents deficiency diseases.",
      ]),
    ]),
    ch("Exploring Magnets", [
      mcq("Like poles of two magnets", ["attract", "repel", "do nothing", "lose magnetism"], 1, ["Like poles repel; unlike poles attract."]),
      short("How does a magnetic compass work?", [
        "It has a small magnetised needle that can rotate freely.",
        "A freely suspended magnet always comes to rest in the North–South direction.",
        "So the needle points North, helping us find directions.",
      ]),
    ]),
    ch("Measurement of Length and Motion", [
      mcq("The SI unit of length is", ["centimetre", "kilometre", "metre", "foot"], 2, ["The metre (m) is the SI unit of length."]),
      short("Give examples of linear, circular and periodic motion.", [
        "Linear motion: a car on a straight road.",
        "Circular motion: the tip of a ceiling fan's blade.",
        "Periodic motion: a swinging pendulum — it repeats after equal intervals.",
      ]),
    ]),
    ch("Materials Around Us", [
      short("List four properties used to group materials.", [
        "Appearance — shiny (lustrous) or dull.",
        "Hardness — hard or soft.",
        "Solubility — soluble or insoluble in water.",
        "Transparency — transparent, translucent or opaque; also floats or sinks.",
      ]),
    ]),
    ch("Temperature and its Measurement", [
      mcq("Normal human body temperature is about", ["37 °C", "98 °C", "32 °C", "100 °C"], 0, ["About 37 °C (98.6 °F)."]),
      short("Why should a clinical thermometer not be used to measure the temperature of boiling water?", [
        "A clinical thermometer reads only from about 35 °C to 42 °C.",
        "Boiling water is 100 °C — far above its range.",
        "The thermometer can break; use a laboratory thermometer instead.",
      ]),
    ]),
    ch("A Journey through States of Water", [
      short("Explain evaporation and condensation with examples.", [
        "Evaporation: liquid water changes to vapour at any temperature, e.g. wet clothes drying.",
        "Condensation: water vapour cools and turns into liquid, e.g. droplets on a cold glass.",
        "Both are part of the water cycle that brings rain.",
      ]),
    ]),
    ch("Methods of Separation in Everyday Life", [
      mcq("Which method separates husk from grain using wind?", ["Threshing", "Winnowing", "Sieving", "Handpicking"], 1, ["Wind blows away the lighter husk; heavier grain falls."]),
      short("How can salt be obtained from salt water?", [
        "Heat the salt solution (or leave it in sunlight).",
        "Water evaporates as vapour.",
        "Salt is left behind as crystals — this is evaporation.",
      ]),
    ]),
    ch("Living Creatures: Exploring their Characteristics", [
      short("List the characteristics of living things.", [
        "They need food and water and they grow.",
        "They breathe/respire and excrete wastes.",
        "They respond to stimuli and reproduce.",
        "They have a life cycle and eventually die.",
      ]),
    ]),
    ch("Nature's Treasures", [
      short("Why should we conserve natural resources? Give two ways.", [
        "Many resources (coal, petroleum) are limited and take millions of years to form.",
        "Overuse causes pollution and harms future generations.",
        "Ways: switch off unused lights/fans; reduce, reuse and recycle; save water.",
      ]),
    ]),
    ch("Beyond Earth", [
      mcq("Which planet is closest to the Sun?", ["Venus", "Mercury", "Earth", "Mars"], 1, ["Mercury is the innermost planet."]),
      short("What is a constellation? Name one.", [
        "A group of stars forming a recognisable pattern in the night sky.",
        "Example: Ursa Major (Saptarishi) or Orion.",
      ], "basic"),
    ]),
  ]),

  syllabus(7, "science", "Curiosity (NCERT)", [
    ch("The Ever-Evolving World of Science", [
      short("Why is science called 'ever-evolving'?", [
        "New observations and better instruments lead to new discoveries.",
        "Old ideas are tested again and corrected when evidence changes.",
        "Example: the model of the atom has changed many times.",
      ]),
    ]),
    ch("Exploring Substances: Acidic, Basic and Neutral", [
      mcq("Blue litmus turns red in", ["a base", "an acid", "a neutral solution", "salt water"], 1, ["Acids turn blue litmus red; bases turn red litmus blue."]),
      short("What is neutralisation? Give an everyday example.", [
        "Reaction of an acid with a base to form salt and water.",
        "Heat is released.",
        "Example: an antacid (base) relieves acidity in the stomach; baking soda on an ant bite.",
      ]),
    ]),
    ch("Electricity: Circuits and their Components", [
      short("Why does a bulb not glow when the switch is OFF?", [
        "An OFF switch breaks the path of the circuit (open circuit).",
        "Current cannot flow without a complete path.",
        "So the bulb does not glow.",
      ], "basic"),
      mcq("Which of these is a conductor?", ["Rubber", "Plastic", "Copper", "Wood"], 2, ["Metals like copper allow electric current to pass."]),
    ]),
    ch("The World of Metals and Non-metals", [
      short("Give three differences between metals and non-metals.", [
        "Metals are lustrous; most non-metals are dull.",
        "Metals are malleable and ductile; non-metals are brittle.",
        "Metals conduct heat and electricity; most non-metals do not (graphite is an exception).",
      ]),
    ]),
    ch("Changes Around Us: Physical and Chemical", [
      mcq("Which is a chemical change?", ["Melting ice", "Rusting of iron", "Tearing paper", "Dissolving sugar"], 1, ["Rusting forms a new substance (iron oxide)."]),
      short("Give two differences between physical and chemical changes.", [
        "Physical change: no new substance forms; chemical change: a new substance forms.",
        "Physical changes are usually reversible; chemical changes usually are not.",
      ]),
    ]),
    ch("Adolescence: A Stage of Growth and Change", [
      short("List three changes that occur during adolescence.", [
        "Sudden increase in height and weight (growth spurt).",
        "Changes in voice and body shape due to hormones.",
        "Emotional changes; need for good nutrition, hygiene and support.",
      ]),
    ]),
    ch("Heat Transfer in Nature", [
      short("Name and explain the three modes of heat transfer.", [
        "Conduction: through solids from hotter to colder parts (a spoon in hot tea).",
        "Convection: by movement of heated fluid (sea breeze, boiling water).",
        "Radiation: without a medium (heat from the Sun).",
      ]),
    ]),
    ch("Measurement of Time and Motion", [
      mcq("A car covers 150 km in 3 hours. Its speed is", ["50 km/h", "450 km/h", "30 km/h", "153 km/h"], 0, ["Speed = distance ÷ time = 150 ÷ 3 = 50 km/h."]),
      short("What is a simple pendulum's time period?", [
        "The time taken for one complete oscillation.",
        "It stays the same for a given length, so pendulums were used in clocks.",
      ]),
    ]),
    ch("Life Processes in Animals", [
      short("Describe the path of food through the human digestive system.", [
        "Mouth: chewing and saliva begin starch digestion.",
        "Food pipe → stomach: acid and enzymes digest proteins.",
        "Small intestine: digestion completes; villi absorb nutrients.",
        "Large intestine absorbs water; waste leaves through the anus.",
      ]),
    ]),
    ch("Life Processes in Plants", [
      short("Write the word equation for photosynthesis and its conditions.", [
        "Carbon dioxide + water → glucose + oxygen.",
        "Needs sunlight and chlorophyll.",
        "Takes place mainly in the leaves.",
      ]),
    ]),
    ch("Light: Shadows and Reflections", [
      mcq("The image in a plane mirror is", ["real and inverted", "virtual and erect", "real and erect", "smaller than the object"], 1, ["Virtual, erect, same size and laterally inverted."]),
    ]),
    ch("Earth, Moon, and the Sun", [
      short("Why do we see phases of the Moon?", [
        "The Moon does not make its own light; it reflects sunlight.",
        "As it revolves around the Earth, we see different amounts of its lit half.",
        "This gives phases from new moon to full moon in about 29.5 days.",
      ]),
    ]),
  ]),

  syllabus(8, "science", "Curiosity (NCERT)", [
    ch("Exploring the Investigative World of Science", [
      short("What is a fair test in an experiment?", [
        "Only one factor (variable) is changed at a time.",
        "All other conditions are kept the same.",
        "This shows clearly what causes the result.",
      ]),
    ]),
    ch("The Invisible Living World: Beyond Our Naked Eye", [
      mcq("Curd is formed from milk by", ["Yeast", "Lactobacillus", "Virus", "Algae"], 1, ["Lactobacillus bacteria convert milk into curd."]),
      short("Give two useful and two harmful roles of microorganisms.", [
        "Useful: making curd and bread; decomposing waste into manure.",
        "Harmful: causing diseases (cholera, malaria); spoiling food.",
      ]),
    ]),
    ch("Health: The Ultimate Treasure", [
      short("How can we prevent the spread of communicable diseases?", [
        "Wash hands and keep surroundings clean.",
        "Drink clean water and eat properly cooked food.",
        "Get vaccinated; prevent mosquito breeding.",
      ]),
    ]),
    ch("Electricity: Magnetic and Heating Effects", [
      short("What is an electromagnet? Give two uses.", [
        "A coil of wire around an iron core that becomes a magnet when current flows.",
        "It stops being a magnet when current stops.",
        "Uses: electric bells, cranes that lift scrap iron.",
      ]),
    ]),
    ch("Exploring Forces", [
      mcq("Which of these reduces friction?", ["Sand on a road", "Treads on tyres", "Ball bearings", "Rough surfaces"], 2, ["Ball bearings replace sliding with rolling friction."]),
      short("List the effects a force can have on an object.", [
        "Move a stationary object or stop a moving one.",
        "Change its speed or direction.",
        "Change its shape.",
      ]),
    ]),
    ch("Pressure, Winds, Storms and Cyclones", [
      short("Why are school bags given wide straps?", [
        "Pressure = force ÷ area.",
        "Wide straps spread the weight over a larger area.",
        "So the pressure on the shoulders is less.",
      ]),
    ]),
    ch("Particulate Nature of Matter", [
      short("Why does a drop of ink spread in water?", [
        "Matter is made of tiny particles with spaces between them.",
        "The particles are in constant motion.",
        "Ink particles move into the spaces between water particles (diffusion).",
      ]),
    ]),
    ch("Nature of Matter: Elements, Compounds and Mixtures", [
      mcq("Which of these is a compound?", ["Air", "Brass", "Water", "Sea water"], 2, ["Water (H₂O) has elements combined chemically in a fixed ratio."]),
    ]),
    ch("The Amazing World of Solutes, Solvents and Solutions", [
      short("What is a saturated solution?", [
        "A solution in which no more solute can dissolve at that temperature.",
        "Heating usually allows more solute to dissolve.",
      ]),
    ]),
    ch("Light: Mirrors and Lenses", [
      short("Give one use each of a concave mirror, convex mirror and convex lens.", [
        "Concave mirror: torch reflector, shaving mirror.",
        "Convex mirror: rear-view mirror in vehicles (wider view).",
        "Convex lens: magnifying glass, camera.",
      ]),
    ]),
    ch("Keeping Time with the Skies", [
      short("How did people use the sky to keep time?", [
        "Day and night come from Earth's rotation.",
        "Moon phases give a month; the Sun's yearly path gives seasons and a year.",
        "Indian calendars combine lunar months with solar years.",
      ]),
    ]),
    ch("How Nature Works in Harmony", [
      short("What is a food chain? Give an example.", [
        "A sequence showing who eats whom in an ecosystem.",
        "Energy passes from producers to consumers.",
        "Example: grass → grasshopper → frog → snake → eagle.",
      ]),
    ]),
    ch("Our Home: Earth, A Unique Life Sustaining Planet", [
      short("What makes Earth suitable for life?", [
        "Right distance from the Sun gives a suitable temperature.",
        "Presence of liquid water and an oxygen-rich atmosphere.",
        "The ozone layer blocks harmful UV rays.",
      ]),
    ]),
  ]),

  syllabus(9, "science", "Exploration (NCERT, 2026)", [
    ch("Exploration: Entering the World of Secondary Science", [
      short("Why are measurement and units important in science?", [
        "They make observations precise and comparable.",
        "SI units let scientists everywhere share results.",
        "Example: length in metre, mass in kilogram, time in second.",
      ]),
    ]),
    ch("Cell: The Building Block of Life", [
      mcq("Which organelle is the 'powerhouse of the cell'?", ["Ribosome", "Mitochondrion", "Golgi apparatus", "Lysosome"], 1, ["Mitochondria release energy (ATP) during respiration."]),
      short("Give three differences between plant and animal cells.", [
        "Plant cells have a cell wall; animal cells do not.",
        "Plant cells have chloroplasts; animal cells do not.",
        "Plant cells have one large vacuole; animal cells have small ones or none.",
      ]),
    ]),
    ch("Tissues in Action", [
      mcq("Which tissue carries water in plants?", ["Phloem", "Xylem", "Parenchyma", "Epidermis"], 1, ["Xylem conducts water and minerals upward from roots."]),
      short("Name the four types of animal tissues.", [
        "Epithelial tissue — covers and protects.",
        "Connective tissue — binds and supports (bone, blood).",
        "Muscular tissue — movement.",
        "Nervous tissue — carries messages.",
      ]),
    ]),
    ch("Describing Motion Around Us", [
      long("A bus starts from rest and reaches 20 m/s in 10 s with uniform acceleration. Find the acceleration and distance covered.", [
        "Given u = 0, v = 20 m/s, t = 10 s.",
        "a = (v − u)/t = 20/10 = 2 m/s².",
        "s = ut + ½at² = 0 + ½ × 2 × 100 = 100 m.",
      ], "moderate", 3),
      mcq("The slope of a distance–time graph gives", ["acceleration", "speed", "force", "displacement"], 1, ["Slope = distance ÷ time = speed."]),
    ]),
    ch("Exploring Mixtures and their Separation", [
      short("How is a solution different from a colloid and a suspension?", [
        "Solution: particles < 1 nm, transparent, no Tyndall effect, does not settle.",
        "Colloid: 1–100 nm, shows the Tyndall effect, does not settle (milk).",
        "Suspension: > 100 nm, particles settle on standing (muddy water).",
      ]),
    ]),
    ch("How Forces Affect Motion", [
      short("State Newton's three laws of motion.", [
        "First law: a body stays at rest or in uniform motion unless an unbalanced force acts (inertia).",
        "Second law: force = mass × acceleration (F = ma).",
        "Third law: every action has an equal and opposite reaction.",
      ]),
      mcq("The SI unit of force is", ["joule", "newton", "watt", "pascal"], 1, ["1 N = 1 kg·m/s²."]),
    ]),
    ch("Work, Energy and Simple Machines", [
      short("A 2 kg ball is lifted to a height of 5 m. Find its potential energy (g = 10 m/s²).", [
        "PE = mgh.",
        "= 2 × 10 × 5 = 100 J.",
      ]),
      short("How does a lever make work easier?", [
        "A lever is a rigid bar turning about a fulcrum.",
        "A small effort far from the fulcrum can lift a large load near it.",
        "Mechanical advantage = load ÷ effort.",
      ]),
    ]),
    ch("Journey Inside the Atom", [
      mcq("Who discovered the nucleus?", ["J.J. Thomson", "Rutherford", "Bohr", "Chadwick"], 1, ["Rutherford's alpha-scattering experiment revealed a small, dense nucleus."]),
      short("Write the electronic configuration and valency of sodium (Z = 11).", [
        "Electrons are filled as K, L, M shells: 2, 8, 1.",
        "One electron in the outermost shell, which it loses easily.",
        "∴ Valency = 1.",
      ]),
    ]),
    ch("Atomic Foundations of Matter", [
      short("How many moles are in 36 g of water?", [
        "Molar mass of H₂O = 2(1) + 16 = 18 g/mol.",
        "Moles = mass ÷ molar mass = 36 ÷ 18.",
        "= 2 mol.",
      ]),
    ]),
    ch("Sound Waves: Characteristics and Applications", [
      short("A sound wave has frequency 500 Hz and wavelength 0.68 m. Find its speed.", [
        "v = f × λ.",
        "= 500 × 0.68 = 340 m/s.",
      ]),
      mcq("Sound cannot travel through", ["water", "steel", "air", "vacuum"], 3, ["Sound needs a medium; a vacuum has no particles."]),
    ]),
    ch("Reproduction: How Life Continues", [
      mcq("Binary fission is seen in", ["Hydra", "Amoeba", "Yeast", "Planaria"], 1, ["Amoeba divides into two daughter cells."]),
      short("Name three methods of asexual reproduction with examples.", [
        "Binary fission — Amoeba.",
        "Budding — Hydra, yeast.",
        "Vegetative propagation — potato tubers, rose cuttings.",
      ]),
    ]),
    ch("Patterns in Life: Diversity and Classification", [
      short("What is binomial nomenclature? Give an example.", [
        "A two-part scientific name: genus + species.",
        "Genus starts with a capital letter; species is lower-case; both italicised.",
        "Example: Homo sapiens (humans), Panthera tigris (tiger).",
      ]),
    ]),
    ch("Earth as a System: Energy, Matter, and Life", [
      short("Name the spheres of the Earth system and how they interact.", [
        "Atmosphere (air), hydrosphere (water), geosphere/lithosphere (rock), biosphere (life).",
        "Energy from the Sun drives winds, ocean currents and the water cycle.",
        "Matter cycles between spheres, e.g. the carbon and water cycles; humans affect them.",
      ]),
    ]),
  ]),

  syllabus(10, "science", "Science (NCERT) — prescribed for 2026–27", [
    ch("Chemical Reactions and Equations", [
      mcq("2H₂ + O₂ → 2H₂O is a", ["decomposition reaction", "combination reaction", "displacement reaction", "double displacement reaction"], 1, ["Two reactants combine into one product."]),
      short("Why is a magnesium ribbon cleaned before burning?", [
        "Its surface has a layer of magnesium oxide.",
        "This layer slows the reaction with oxygen.",
        "Cleaning with sandpaper exposes fresh metal.",
      ]),
    ]),
    ch("Acids, Bases and Salts", [
      mcq("The pH of a neutral solution is", ["0", "7", "14", "1"], 1, ["pH 7 is neutral; below 7 acidic; above 7 basic."]),
      short("Give the formula and two uses of baking soda.", [
        "Sodium hydrogencarbonate, NaHCO₃.",
        "Used in baking (releases CO₂ to make cakes soft).",
        "Used as an antacid and in soda-acid fire extinguishers.",
      ]),
    ]),
    ch("Metals and Non-metals", [
      short("Why is sodium stored in kerosene?", [
        "Sodium reacts vigorously with oxygen and moisture.",
        "It can catch fire in open air.",
        "Kerosene keeps it away from air.",
      ]),
    ]),
    ch("Carbon and its Compounds", [
      mcq("The functional group in ethanol is", ["−COOH", "−OH", "−CHO", "−CO−"], 1, ["Ethanol (C₂H₅OH) contains the alcohol group −OH."]),
      short("Why does carbon form covalent bonds?", [
        "Carbon has 4 valence electrons.",
        "Gaining or losing 4 electrons needs too much energy.",
        "So it shares electrons, forming covalent bonds.",
      ]),
    ]),
    ch("Life Processes", [
      long("Describe double circulation in humans.", [
        "Blood passes through the heart twice in one complete cycle.",
        "Pulmonary circulation: right ventricle → lungs → left atrium (blood gets oxygen).",
        "Systemic circulation: left ventricle → body → right atrium (oxygen delivered).",
        "Oxygenated and deoxygenated blood stay separate, giving efficient oxygen supply.",
      ]),
    ]),
    ch("Control and Coordination", [
      short("What is a reflex action? Give an example.", [
        "A quick, automatic response to a stimulus.",
        "Controlled by the spinal cord (reflex arc), without thinking.",
        "Example: pulling the hand away from a hot object.",
      ]),
    ]),
    ch("How do Organisms Reproduce?", [
      short("Why is variation important for a species?", [
        "Sexual reproduction produces variations.",
        "Some variations help individuals survive changes in the environment.",
        "This helps the species survive over time.",
      ]),
    ]),
    ch("Heredity", [
      mcq("In Mendel's monohybrid cross, the F₂ phenotypic ratio is", ["1 : 1", "3 : 1", "9 : 3 : 3 : 1", "1 : 2 : 1"], 1, ["Tall : dwarf = 3 : 1 (genotypic 1 : 2 : 1)."]),
      short("How is the sex of a child determined in humans?", [
        "The mother always gives an X chromosome.",
        "If the father's sperm carries X, the child is a girl (XX).",
        "If it carries Y, the child is a boy (XY).",
      ]),
    ]),
    ch("Light – Reflection and Refraction", [
      long("An object is 30 cm in front of a convex lens of focal length 20 cm. Find the image position and magnification.", [
        "Lens formula: 1/v − 1/u = 1/f, with u = −30 cm, f = +20 cm.",
        "1/v = 1/20 − 1/30 = 1/60 → v = +60 cm.",
        "m = v/u = 60/(−30) = −2.",
        "Image: real, inverted, twice the size, 60 cm behind the lens.",
      ], "hard", 3),
    ]),
    ch("The Human Eye and the Colourful World", [
      short("Why does the sky appear blue?", [
        "Sunlight is scattered by air molecules.",
        "Shorter (blue) wavelengths scatter much more than red.",
        "This scattered blue light reaches our eyes from all directions.",
      ]),
    ]),
    ch("Electricity", [
      short("Three resistors of 2 Ω, 3 Ω and 6 Ω are in parallel. Find the equivalent resistance.", [
        "1/R = 1/2 + 1/3 + 1/6.",
        "= 3/6 + 2/6 + 1/6 = 1.",
        "R = 1 Ω.",
      ]),
      mcq("The SI unit of resistance is", ["volt", "ampere", "ohm", "watt"], 2, ["Resistance is measured in ohms (Ω)."]),
    ]),
    ch("Magnetic Effects of Electric Current", [
      short("State Fleming's left-hand rule.", [
        "Stretch the thumb, forefinger and middle finger of the left hand at right angles.",
        "Forefinger → magnetic field; middle finger → current.",
        "Thumb gives the direction of force (motion) on the conductor.",
      ]),
    ]),
    ch("Our Environment", [
      mcq("Energy passed to the next trophic level is about", ["90%", "50%", "10%", "1%"], 2, ["The 10% law."]),
      short("Why is the ozone layer important?", [
        "It absorbs most harmful UV radiation from the Sun.",
        "UV rays cause skin cancer and cataracts.",
        "CFCs damage the ozone layer, so their use is restricted.",
      ]),
    ]),
  ]),
];
