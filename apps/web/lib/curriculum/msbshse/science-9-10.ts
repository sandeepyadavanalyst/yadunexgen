import { ch, long, mcq, part, short, tx } from "../build";
import { mh } from "./build";

/** Maharashtra State Board Science & Technology, Std 9 (one book) and Std 10 (Part 1 and Part 2). */
export const MH_SCIENCE_9_10 = [
  mh(9, "science", "Science and Technology — Std 9 (Balbharati)", [
    ch("Laws of Motion", [
      tx(short("State Newton's three laws of motion.", ["First: a body stays at rest or in uniform motion unless an external force acts (inertia).", "Second: force = rate of change of momentum, F = ma.", "Third: every action has an equal and opposite reaction."], "basic")),
      mcq("Momentum = …", ["m/v", "m × v", "m + v", "½mv²"], 1, ["p = mv; unit kg m/s."]),
      short("A 5 kg body accelerates at 2 m/s². Find the force.", ["F = ma = 5 × 2 = 10 N."]),
      long("A car moving at 72 km/h stops in 10 s after brakes are applied. Find the retardation and distance covered.", ["u = 72 km/h = 20 m/s, v = 0, t = 10 s.", "a = (v − u)/t = −2 m/s² → retardation 2 m/s².", "s = ut + ½at² = 200 − 100 = 100 m."]),
    ]),
    ch("Work and Energy", [
      tx(short("Define work and write its SI unit.", ["W = F × s (force × displacement in its direction).", "Unit: joule (J)."], "basic")),
      mcq("Kinetic energy = …", ["mgh", "½mv²", "mv", "Fs"], 1, ["KE = ½mv²."]),
      short("Find the potential energy of a 2 kg ball at 10 m height. (g = 9.8 m/s²)", ["PE = mgh = 2 × 9.8 × 10 = 196 J."]),
      long("State the law of conservation of energy and verify for a freely falling body.", ["Energy can neither be created nor destroyed; it changes form; total remains constant.", "At the top: all PE = mgh, KE = 0.", "Halfway: PE = mgh/2, KE = mgh/2.", "Just before the ground: PE = 0, KE = mgh.", "Total energy = mgh at every point."]),
    ]),
    ch("Current Electricity", [
      tx(short("Write the formula for resistors in series and parallel.", ["Series: R = R₁ + R₂ + R₃.", "Parallel: 1/R = 1/R₁ + 1/R₂ + 1/R₃."], "basic")),
      mcq("Household appliances are connected in …", ["Series", "Parallel", "Either", "None"], 1, ["Parallel gives each the same voltage and independent switching."]),
      short("Find the equivalent resistance of 6 Ω and 3 Ω in parallel.", ["1/R = 1/6 + 1/3 = 1/2.", "R = 2 Ω."]),
      long("Three resistors 2 Ω, 3 Ω, 5 Ω are in series across 10 V. Find the current and voltage across each.", ["R = 10 Ω.", "I = V/R = 1 A.", "V₁ = 2 V, V₂ = 3 V, V₃ = 5 V (sum 10 V)."]),
    ]),
    ch("Measurement of Matter", [
      tx(short("State the law of conservation of mass.", ["In a chemical reaction, total mass of reactants = total mass of products (Lavoisier)."], "basic")),
      mcq("One mole contains … particles.", ["6.022 × 10²³", "6.022 × 10²²", "3.01 × 10²³", "1 × 10²³"], 0, ["Avogadro number = 6.022 × 10²³."]),
      short("Find the molecular mass of H₂SO₄. (H = 1, S = 32, O = 16)", ["2 + 32 + 64 = 98 u."]),
      long("How many moles and molecules are in 36 g of water?", ["Molar mass of H₂O = 18 g/mol.", "Moles = 36 ÷ 18 = 2 mol.", "Molecules = 2 × 6.022 × 10²³ = 1.2044 × 10²⁴."]),
    ]),
    ch("Acids, Bases and Salts", [
      tx(short("Write Arrhenius definitions of acid and base.", ["Acid gives H⁺ ions in water.", "Base gives OH⁻ ions in water."], "basic")),
      mcq("The pH of lemon juice is about …", ["2", "7", "10", "13"], 0, ["Lemon juice is acidic."]),
      short("What happens when zinc reacts with dilute HCl?", ["Zn + 2HCl → ZnCl₂ + H₂↑.", "Hydrogen gas is evolved (burns with a pop)."]),
      long("What is electrolysis of water? Write observations.", ["Passing current through acidulated water decomposes it.", "2H₂O → 2H₂ + O₂.", "Hydrogen collects at the cathode, oxygen at the anode.", "Volume of H₂ is twice that of O₂."]),
    ]),
    ch("Classification of Plants", [
      tx(short("Name the main groups of the plant kingdom.", ["Thallophyta, Bryophyta, Pteridophyta (cryptogams).", "Gymnosperms and Angiosperms (phanerogams)."], "basic")),
      mcq("Mosses belong to …", ["Thallophyta", "Bryophyta", "Pteridophyta", "Gymnosperms"], 1, ["Bryophytes are the 'amphibians of the plant kingdom'."]),
      short("Differentiate between monocots and dicots.", ["Monocot: one cotyledon, parallel venation, fibrous roots — maize.", "Dicot: two cotyledons, reticulate venation, tap root — bean."]),
      long("Why are gymnosperms called naked-seeded plants?", ["Their seeds are not enclosed in a fruit.", "Seeds lie exposed on cone scales.", "Examples: pine, cycas.", "Angiosperms have seeds inside fruits."]),
    ]),
    ch("Energy Flow in an Ecosystem", [
      tx(short("What are trophic levels?", ["Steps in a food chain — producers (1st), herbivores (2nd), carnivores (3rd), top carnivores."], "basic")),
      mcq("According to the 10% law, energy passed to the next level is …", ["1%", "10%", "50%", "90%"], 1, ["Only about 10% of energy is transferred; the rest is lost as heat."]),
      short("Why is the flow of energy unidirectional?", ["Energy from the sun goes from producers to consumers.", "It is lost as heat and does not return to the sun or plants."]),
      long("Explain the carbon cycle.", ["Plants take CO₂ for photosynthesis.", "Animals eat plants; carbon passes along food chains.", "Respiration, decay and burning of fuels return CO₂ to air.", "Some carbon is stored in fossil fuels and oceans."]),
    ]),
    ch("Useful and Harmful Microbes", [
      tx(short("Name two useful microbes and their uses.", ["Lactobacillus — curd.", "Yeast — bread, alcohol (fermentation)."], "basic")),
      mcq("Penicillin is obtained from a …", ["Bacterium", "Fungus", "Virus", "Alga"], 1, ["Alexander Fleming found it in the fungus Penicillium."]),
      short("What is fermentation?", ["Breakdown of organic substances by microbes without oxygen.", "Produces alcohol, acids and gases — e.g. idli, dosa batter."]),
      long("Name diseases caused by microbes and ways of prevention.", ["Bacteria: TB, typhoid, cholera.", "Viruses: COVID-19, polio, measles.", "Protozoa: malaria (spread by Anopheles mosquito).", "Prevention: vaccination, clean water, hygiene, mosquito control."]),
    ]),
    ch("Environmental Management", [
      tx(short("What is waste management? Write the 3 R's.", ["Proper collection, segregation, treatment and disposal of waste.", "Reduce, Reuse, Recycle."], "basic")),
      mcq("Wet waste should be put in the … dustbin.", ["Blue", "Green", "Red", "Black"], 1, ["Green for wet/biodegradable, blue for dry."]),
      short("What is vermicomposting?", ["Converting organic waste into compost using earthworms."]),
      long("What is e-waste? How should it be managed?", ["Discarded electronic items — phones, computers, batteries.", "Contains toxic lead, mercury, cadmium.", "Give to authorised recyclers; do not burn or dump.", "Repair and reuse devices longer."]),
    ]),
    ch("Information Communication Technology (ICT)", [
      tx(short("Write full forms: ICT, CPU, RAM, ROM.", ["ICT — Information and Communication Technology.", "CPU — Central Processing Unit.", "RAM — Random Access Memory.", "ROM — Read Only Memory."], "basic")),
      mcq("Which is an input device?", ["Monitor", "Printer", "Keyboard", "Speaker"], 2, ["Keyboard sends data into the computer."]),
      short("Differentiate between hardware and software.", ["Hardware: physical parts — keyboard, CPU.", "Software: programs — operating system, apps."]),
      long("How is ICT used in science and daily life? Write precautions.", ["Simulations, data analysis, weather forecasting, online learning.", "Banking, communication, e-governance.", "Precautions: strong passwords, avoid sharing personal data, limit screen time, verify information."]),
    ]),
    ch("Reflection of Light", [
      tx(short("For a spherical mirror write the mirror formula and magnification.", ["1/v + 1/u = 1/f.", "m = −v/u = h₂/h₁."], "basic")),
      mcq("Focal length of a spherical mirror is … its radius of curvature.", ["Double", "Half", "Equal to", "Four times"], 1, ["f = R/2."]),
      short("An object is placed at 30 cm from a concave mirror of focal length 15 cm. Where is the image?", ["Using sign convention u = −30, f = −15.", "1/v = 1/f − 1/u = −1/15 + 1/30 = −1/30.", "v = −30 cm — real, inverted, same size at C."]),
      long("Write the image positions for a concave mirror as the object moves from infinity to F.", ["At infinity → image at F, highly diminished.", "Beyond C → between F and C, diminished.", "At C → at C, same size.", "Between C and F → beyond C, enlarged.", "At F → at infinity.", "Between F and P → behind the mirror, virtual, erect, enlarged."]),
    ]),
    ch("Study of Sound", [
      tx(short("Sound travels 1700 m in 5 s. Find its speed.", ["v = d/t = 1700/5 = 340 m/s."], "basic")),
      mcq("SONAR uses …", ["Infrasound", "Ultrasound", "Visible light", "X-rays"], 1, ["SONAR — Sound Navigation And Ranging — uses ultrasonic waves."]),
      short("A ship sends ultrasound and receives the echo after 2 s. Speed in water is 1500 m/s. Find the depth.", ["Distance travelled = 1500 × 2 = 3000 m (down and up).", "Depth = 1500 m."]),
      long("Write the structure of the human ear and how we hear.", ["Outer ear collects sound into the ear canal.", "Eardrum vibrates; three ossicles (hammer, anvil, stirrup) amplify.", "Cochlea converts vibrations to nerve signals.", "Auditory nerve carries them to the brain."]),
    ]),
    ch("Carbon: An Important Element", [
      tx(short("Name the allotropes of carbon.", ["Crystalline: diamond, graphite, fullerene.", "Amorphous: coal, charcoal, coke."], "basic")),
      mcq("Which allotrope of carbon conducts electricity?", ["Diamond", "Graphite", "Fullerene", "None"], 1, ["Graphite has free electrons between layers."]),
      short("Write two uses each of diamond and graphite.", ["Diamond: jewellery, glass cutting, drilling.", "Graphite: pencil leads, electrodes, lubricant."]),
      long("Why does carbon form a very large number of compounds?", ["Catenation: carbon atoms link with each other into chains and rings.", "Tetravalency: forms four covalent bonds.", "Forms single, double and triple bonds.", "Bonds with H, O, N, S, halogens."]),
    ]),
    ch("Substances in Common Use", [
      tx(short("Write the chemical names and formulae of baking soda and washing soda.", ["Baking soda — sodium bicarbonate, NaHCO₃.", "Washing soda — sodium carbonate decahydrate, Na₂CO₃·10H₂O."], "basic")),
      mcq("Plaster of Paris is …", ["CaSO₄·2H₂O", "CaSO₄·½H₂O", "CaCO₃", "CaO"], 1, ["Calcium sulphate hemihydrate."]),
      short("Why is bleaching powder used in water treatment?", ["It releases chlorine, which kills germs."]),
      long("What are radioactive substances? Write their uses and dangers.", ["Elements that emit radiation from unstable nuclei — uranium, radium.", "Uses: cancer treatment (cobalt-60), power generation, dating fossils (carbon-14).", "Dangers: radiation damages cells and causes cancer; careful handling needed."]),
    ]),
    ch("Life Processes in Living Organisms", [
      tx(short("Name the life processes.", ["Nutrition, respiration, transportation, excretion, control and coordination, reproduction."], "basic")),
      mcq("Glycolysis takes place in the …", ["Mitochondria", "Cytoplasm", "Nucleus", "Chloroplast"], 1, ["Glucose breaks into pyruvate in the cytoplasm."]),
      short("Differentiate between aerobic and anaerobic respiration.", ["Aerobic: uses oxygen, releases more energy, products CO₂ and water.", "Anaerobic: without oxygen, less energy, products alcohol/lactic acid."]),
      long("Explain the role of the nervous system in coordination.", ["Receptors detect stimuli.", "Sensory nerves carry messages to brain/spinal cord.", "Brain processes and decides.", "Motor nerves carry instructions to muscles/glands.", "Reflex actions are quick responses through the spinal cord."]),
    ]),
    ch("Heredity and Variation", [
      tx(short("Define heredity and variation.", ["Heredity: transmission of characters from parents to offspring.", "Variation: differences among individuals of the same species."], "basic")),
      mcq("Who is called the father of genetics?", ["Darwin", "Mendel", "Lamarck", "Watson"], 1, ["Gregor Mendel studied inheritance in pea plants."]),
      short("What is DNA? Where is it found?", ["Deoxyribonucleic acid — hereditary material.", "Found in chromosomes in the nucleus."]),
      long("Explain Mendel's monohybrid cross with tall and dwarf pea plants.", ["Parents: TT (tall) × tt (dwarf).", "F1: all Tt — tall (tall is dominant).", "F1 selfed: TT, Tt, Tt, tt.", "F2 ratio — phenotype 3 tall : 1 dwarf; genotype 1 : 2 : 1."]),
    ]),
    ch("Introduction to Biotechnology", [
      tx(short("What is biotechnology?", ["Use of living organisms and biological processes to make useful products."], "basic")),
      mcq("Bt cotton is resistant to …", ["Drought", "Insect pests", "Floods", "Frost"], 1, ["It has a gene from Bacillus thuringiensis toxic to bollworms."]),
      short("What is tissue culture? Write one use.", ["Growing cells/tissues in a nutrient medium in a lab.", "Used to produce many disease-free plants quickly."]),
      long("Write applications of biotechnology in agriculture and medicine.", ["Agriculture: GM crops (Bt cotton), biofertilisers, biopesticides.", "Medicine: insulin from bacteria, vaccines, gene therapy, diagnosis.", "Concerns: biosafety and ethical issues."]),
    ]),
    ch("Observing Space: Telescopes", [
      tx(short("Name two types of optical telescopes.", ["Refracting telescope (lenses).", "Reflecting telescope (mirrors)."], "basic")),
      mcq("Which is India's space telescope launched in 2015?", ["Hubble", "AstroSat", "Chandra", "Kepler"], 1, ["AstroSat is India's first multi-wavelength space observatory."]),
      short("Why are telescopes sent into space?", ["The atmosphere absorbs many wavelengths and blurs images.", "Space telescopes get clearer images and observe X-ray/UV."]),
      long("Write about GMRT and its importance.", ["Giant Metrewave Radio Telescope near Narayangaon, Pune.", "Array of 30 radio dishes, each 45 m wide.", "Studies pulsars, galaxies and the early universe using radio waves."]),
    ]),
  ]),

  mh(10, "science", "Science and Technology Part 1 and Part 2 — Std 10 (Balbharati)", [
    ...part("Part 1", [
      ch("Gravitation", [
        tx(short("State Newton's universal law of gravitation.", ["Every object attracts every other with a force proportional to the product of their masses and inversely proportional to the square of the distance.", "F = Gm₁m₂/r²."], "basic")),
        mcq("The value of G is …", ["9.8 m/s²", "6.67 × 10⁻¹¹ N m²/kg²", "3 × 10⁸ m/s", "1.6 × 10⁻¹⁹ C"], 1, ["G is the universal gravitational constant."]),
        short("State Kepler's three laws.", ["Planets move in elliptical orbits with the sun at one focus.", "The line joining planet and sun sweeps equal areas in equal times.", "T² ∝ r³."]),
        long("A ball is dropped from 20 m. Find its velocity on reaching the ground and the time taken. (g = 10 m/s²)", ["v² = u² + 2gs = 0 + 2 × 10 × 20 = 400 → v = 20 m/s.", "v = u + gt → 20 = 10t → t = 2 s."]),
      ]),
      ch("Periodic Classification of Elements", [
        tx(short("State Mendeleev's periodic law and the modern periodic law.", ["Mendeleev: properties are a periodic function of atomic masses.", "Modern (Moseley): properties are a periodic function of atomic numbers."], "basic")),
        mcq("The modern periodic table has …", ["7 groups, 18 periods", "18 groups, 7 periods", "8 groups, 7 periods", "18 groups, 9 periods"], 1, ["18 vertical groups and 7 horizontal periods."]),
        short("How does atomic radius change across a period and down a group?", ["Across a period it decreases (nuclear charge increases).", "Down a group it increases (new shells added)."]),
        long("Write the merits and demerits of Mendeleev's periodic table.", ["Merits: left gaps and predicted eka-aluminium (gallium), eka-silicon (germanium); corrected some atomic masses.", "Demerits: position of hydrogen unclear; isotopes had no place; some elements in wrong order of mass (Co–Ni)."]),
      ]),
      ch("Chemical Reactions and Equations", [
        tx(short("Balance: Fe + H₂O → Fe₃O₄ + H₂.", ["3Fe + 4H₂O → Fe₃O₄ + 4H₂."], "basic")),
        mcq("CaO + H₂O → Ca(OH)₂ is a … reaction.", ["Decomposition", "Combination", "Displacement", "Double displacement"], 1, ["Two reactants combine to form one product (exothermic)."]),
        short("What is oxidation and reduction? Identify in CuO + H₂ → Cu + H₂O.", ["Oxidation: gain of oxygen/loss of hydrogen; reduction: the reverse.", "H₂ is oxidised to H₂O; CuO is reduced to Cu.", "It is a redox reaction."]),
        long("Explain the types of chemical reactions with one example each.", ["Combination: C + O₂ → CO₂.", "Decomposition: CaCO₃ → CaO + CO₂ (heat).", "Displacement: Fe + CuSO₄ → FeSO₄ + Cu.", "Double displacement: Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl."]),
      ]),
      ch("Effects of Electric Current", [
        tx(short("State Joule's law of heating.", ["H = I²Rt — heat produced is proportional to square of current, resistance and time."], "basic")),
        mcq("Fleming's left-hand rule gives the direction of …", ["Induced current", "Force on a current-carrying conductor", "Magnetic field", "Voltage"], 1, ["Used for electric motors."]),
        short("Why is tungsten used for bulb filaments?", ["Very high melting point (~3422 °C).", "Glows white-hot without melting."]),
        long("What is electromagnetic induction? Explain the working of an AC generator briefly.", ["A changing magnetic field in a coil induces current (Faraday).", "In a generator a coil rotates between magnet poles.", "The flux changes and induces current; slip rings give AC.", "Mechanical energy → electrical energy."]),
      ]),
      ch("Heat", [
        tx(short("Define latent heat of fusion and of vaporisation.", ["Fusion: heat absorbed by unit mass of solid to become liquid at its melting point.", "Vaporisation: heat absorbed by unit mass of liquid to become gas at its boiling point."], "basic")),
        mcq("Anomalous expansion of water occurs between …", ["0–4 °C", "4–10 °C", "50–100 °C", "−10–0 °C"], 0, ["Water contracts when heated from 0 °C to 4 °C."]),
        short("What is dew point and humidity?", ["Dew point: temperature at which air becomes saturated and vapour condenses.", "Humidity: amount of water vapour in air."]),
        long("How much heat is needed to convert 1 kg of ice at 0 °C into water at 0 °C? (L = 336 kJ/kg) Why don't fish die in frozen lakes?", ["Q = mL = 1 × 336 = 336 kJ.", "Water is densest at 4 °C and sinks; ice floats on top.", "Ice insulates the water below, which stays at about 4 °C, so fish survive."]),
      ]),
      ch("Refraction of Light", [
        tx(short("State Snell's law.", ["sin i / sin r = constant = refractive index (n₂₁)."], "basic")),
        mcq("A pencil in water appears bent due to …", ["Reflection", "Refraction", "Dispersion", "Scattering"], 1, ["Light bends when it passes from water to air."]),
        short("Speed of light in glass is 2 × 10⁸ m/s. Find its refractive index.", ["n = c/v = 3 × 10⁸ / 2 × 10⁸ = 1.5."]),
        long("What is total internal reflection? Write conditions and examples.", ["Light from denser to rarer medium is fully reflected when angle of incidence exceeds the critical angle.", "Conditions: denser → rarer, i > critical angle.", "Examples: sparkling diamond, optical fibres, mirage."]),
      ]),
      ch("Lenses", [
        tx(short("Write the lens formula and power of a lens.", ["1/v − 1/u = 1/f.", "Power P = 1/f (f in metres); unit dioptre (D)."], "basic")),
        mcq("A lens of power −2 D is …", ["Convex, f = 50 cm", "Concave, f = 50 cm", "Convex, f = 2 m", "Concave, f = 2 m"], 1, ["Negative power → concave; f = 1/2 m = 50 cm."]),
        short("Name two defects of vision and their correction.", ["Myopia (near-sightedness) → concave lens.", "Hypermetropia (far-sightedness) → convex lens."]),
        long("An object is 30 cm from a convex lens of focal length 20 cm. Find the image position and magnification.", ["1/v = 1/f + 1/u = 1/20 − 1/30 = 1/60.", "v = 60 cm (real, on the other side).", "m = v/u = 60/(−30) = −2 → inverted, twice the size."]),
      ]),
      ch("Metallurgy", [
        tx(short("Define minerals, ores and gangue.", ["Minerals: natural compounds of metals in the earth.", "Ores: minerals from which metals are profitably extracted.", "Gangue: impurities in ores."], "basic")),
        mcq("Bauxite is the ore of …", ["Iron", "Aluminium", "Copper", "Zinc"], 1, ["Al₂O₃·2H₂O."]),
        short("What is the reactivity series? Why is gold found free in nature?", ["Metals arranged in decreasing order of reactivity.", "Gold is very unreactive, so it does not combine with other elements."]),
        long("Describe the extraction of aluminium from bauxite.", ["Concentration by Bayer's process gives pure alumina (Al₂O₃).", "Hall–Héroult process: electrolysis of alumina dissolved in molten cryolite.", "Aluminium collects at the cathode; oxygen at the carbon anode.", "Carbon anodes burn and need replacing."]),
      ]),
      ch("Carbon Compounds", [
        tx(short("Write the general formulae of alkanes, alkenes and alkynes.", ["Alkanes CₙH₂ₙ₊₂, alkenes CₙH₂ₙ, alkynes CₙH₂ₙ₋₂."], "basic")),
        mcq("The functional group of alcohols is …", ["−COOH", "−OH", "−CHO", "−CO−"], 1, ["Alcohols have −OH, e.g. ethanol C₂H₅OH."]),
        short("What is a homologous series? Write two features.", ["A series of compounds with the same functional group differing by −CH₂−.", "Similar chemical properties; gradual change in physical properties."]),
        long("Write the reactions: combustion of methane, esterification and saponification.", ["CH₄ + 2O₂ → CO₂ + 2H₂O + heat.", "Esterification: CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O (acid catalyst).", "Saponification: ester + NaOH → sodium salt of acid (soap) + alcohol."]),
      ]),
      ch("Space Missions", [
        tx(short("Write full forms: ISRO, PSLV, GSLV.", ["ISRO — Indian Space Research Organisation.", "PSLV — Polar Satellite Launch Vehicle.", "GSLV — Geosynchronous Satellite Launch Vehicle."], "basic")),
        mcq("India's first Mars mission is …", ["Chandrayaan-1", "Mangalyaan (MOM)", "Aryabhata", "Gaganyaan"], 1, ["Mars Orbiter Mission, launched 2013."]),
        short("What is escape velocity? Give its value for Earth.", ["Minimum velocity to escape Earth's gravity.", "About 11.2 km/s."]),
        long("Explain types of satellites based on orbit and their uses.", ["Geostationary (~35,780 km): communication, TV, weather.", "Low Earth orbit (~200–2000 km): remote sensing, space stations.", "Polar sun-synchronous: mapping, resource monitoring.", "Navigation satellites: NavIC/GPS."]),
      ]),
    ]),
    ...part("Part 2", [
      ch("Heredity and Evolution", [
        tx(short("Write the full form of DNA and RNA.", ["DNA — Deoxyribonucleic acid.", "RNA — Ribonucleic acid."], "basic")),
        mcq("Transcription means …", ["DNA → RNA", "RNA → protein", "DNA → DNA", "Protein → DNA"], 0, ["mRNA is made on a DNA template."]),
        short("What are homologous and analogous organs?", ["Homologous: same structure, different function — human arm, bat wing.", "Analogous: different structure, same function — bird wing, insect wing."]),
        long("Explain Darwin's theory of natural selection.", ["Organisms produce more offspring than can survive.", "Struggle for existence occurs.", "Variations exist; favourable ones help survival.", "Survival of the fittest; favourable traits pass on.", "Over long periods new species arise."]),
      ]),
      ch("Life Processes in Living Organisms Part 1", [
        tx(short("What is cell division? Name its types.", ["Formation of new cells from existing cells.", "Mitosis (growth, repair) and meiosis (gamete formation)."], "basic")),
        mcq("Krebs cycle occurs in the …", ["Cytoplasm", "Mitochondria", "Nucleus", "Ribosome"], 1, ["It takes place in the mitochondrial matrix."]),
        short("How much energy (ATP) is obtained from one glucose molecule in aerobic respiration?", ["About 38 ATP molecules (textbook value)."]),
        long("Differentiate between mitosis and meiosis.", ["Mitosis: one division, 2 daughter cells, same chromosome number, in body cells.", "Meiosis: two divisions, 4 daughter cells, half chromosome number, in reproductive cells.", "Meiosis creates variation by crossing over."]),
      ]),
      ch("Life Processes in Living Organisms Part 2", [
        tx(short("Name the male and female reproductive organs in humans.", ["Male: testes.", "Female: ovaries."], "basic")),
        mcq("Fertilisation in humans occurs in the …", ["Uterus", "Fallopian tube (oviduct)", "Ovary", "Vagina"], 1, ["Sperm and ovum fuse in the oviduct."]),
        short("What is asexual reproduction? Give two methods.", ["Reproduction by one parent without gametes.", "Fission (Amoeba), budding (Hydra, yeast)."]),
        long("Explain sexual reproduction in flowering plants.", ["Pollination: pollen from anther to stigma.", "Pollen tube grows to ovule.", "Double fertilisation: one sperm + egg → zygote; another + polar nuclei → endosperm.", "Ovule → seed; ovary → fruit."]),
      ]),
      ch("Environmental Management", [
        tx(short("What is biodiversity? Name its levels.", ["Variety of life on earth.", "Genetic, species and ecosystem diversity."], "basic")),
        mcq("Western Ghats are a …", ["Desert", "Biodiversity hotspot", "Polar region", "Plateau without life"], 1, ["They are one of the world's biodiversity hotspots."]),
        short("Write two ways of conserving biodiversity.", ["In-situ: national parks, sanctuaries (Tadoba).", "Ex-situ: zoos, botanical gardens, seed banks."]),
        long("Explain the relation between environment and ecosystem, and the role of citizens.", ["Ecosystems are interacting biotic and abiotic components.", "Human activities like pollution and deforestation upset them.", "Citizens: plant trees, save water and energy, avoid plastic, follow environment laws."]),
      ]),
      ch("Towards Green Energy", [
        tx(short("What is green energy? Give examples.", ["Energy that causes little or no pollution.", "Solar, wind, hydro, biogas, geothermal."], "basic")),
        mcq("In a thermal power station energy conversion is …", ["Solar → electrical", "Chemical → heat → kinetic → electrical", "Nuclear → light", "Wind → electrical"], 1, ["Coal burns → steam turns turbine → generator."]),
        short("Write two advantages of solar energy.", ["Renewable and abundant.", "No pollution; useful in remote areas."]),
        long("Explain how electricity is generated in a hydroelectric power plant.", ["Water stored behind a dam has potential energy.", "It flows down through pipes and gains kinetic energy.", "It turns the turbine.", "The turbine drives a generator producing electricity."]),
      ]),
      ch("Animal Classification", [
        tx(short("What are the bases of animal classification in the new system?", ["Body organisation, symmetry, germ layers, body cavity (coelom), segmentation, notochord."], "basic")),
        mcq("Animals with jointed legs belong to phylum …", ["Annelida", "Arthropoda", "Mollusca", "Porifera"], 1, ["Arthropoda — insects, spiders, crabs."]),
        short("Write two features of mammals.", ["Mammary glands for feeding young.", "Hair on the body; external ears."]),
        long("Describe classification of vertebrates with examples.", ["Pisces (fish) — gills, fins: rohu.", "Amphibia — live on land and in water: frog.", "Reptilia — scales, cold-blooded: lizard.", "Aves — feathers, beak: sparrow.", "Mammalia — hair, mammary glands: human."]),
      ]),
      ch("Introduction to Microbiology", [
        tx(short("What is industrial microbiology?", ["Use of microbes to make products on a large scale — enzymes, antibiotics, alcohol, vinegar."], "basic")),
        mcq("Probiotics contain …", ["Harmful bacteria", "Beneficial live bacteria", "Viruses", "Antibiotics only"], 1, ["Lactobacillus and Bifidobacterium improve gut health."]),
        short("What are biofertilisers? Give an example.", ["Microbes that enrich soil nutrients.", "Rhizobium, Azotobacter, blue-green algae."]),
        long("Write applications of microbes in cleaning the environment.", ["Decompose organic waste.", "Sewage treatment uses aerobic and anaerobic bacteria.", "Bioremediation: microbes clean oil spills.", "Biogas from waste by methanogens."]),
      ]),
      ch("Cell Biology and Biotechnology", [
        tx(short("What are stem cells?", ["Unspecialised cells that can form different types of cells.", "Used to repair damaged tissues."], "basic")),
        mcq("Organ donation is possible …", ["Only after death", "Some organs even while alive (kidney)", "Never", "Only for blood"], 1, ["A living person can donate a kidney or part of the liver."]),
        short("What is a vaccine?", ["A preparation of weakened/killed microbes or their parts.", "It trains the immune system to fight the disease."]),
        long("Explain applications of biotechnology in medicine and agriculture.", ["Medicine: recombinant insulin, vaccines, gene therapy, stem cell therapy.", "Agriculture: GM crops, tissue culture, biofertilisers, biopesticides.", "Benefits include higher yield and better health."]),
      ]),
      ch("Social Health", [
        tx(short("What is social health?", ["The ability to get along with others and adjust to society."], "basic")),
        mcq("Cyber-crime includes …", ["Hacking and online fraud", "Cooking", "Gardening", "Reading books"], 0, ["Crimes using computers and the internet."]),
        short("Write two harmful effects of addiction.", ["Damage to health — liver, lungs, brain.", "Family and social problems; loss of money."]),
        long("What are factors that affect social health? How can stress be managed?", ["Factors: family problems, peer pressure, addiction, internet misuse.", "Stress management: talking to family/friends, yoga, exercise, hobbies, enough sleep, counselling."]),
      ]),
      ch("Disaster Management", [
        tx(short("Write the full form of NDMA.", ["National Disaster Management Authority."], "basic")),
        mcq("A mock drill is done to …", ["Spread panic", "Practise safe response", "Waste time", "Test buildings"], 1, ["It prepares people to act calmly in a real disaster."]),
        short("What is first aid for a snake bite?", ["Keep the person calm and still.", "Keep the bitten part below heart level; remove rings.", "Rush to hospital for anti-venom; do not cut or suck the wound."]),
        long("Explain the disaster management cycle.", ["Mitigation — reduce risk (strong buildings).", "Preparedness — plans, warnings, drills.", "Response — rescue, relief.", "Recovery — rehabilitation and rebuilding.", "Lessons feed back into mitigation."]),
      ]),
    ]),
  ]),
];
