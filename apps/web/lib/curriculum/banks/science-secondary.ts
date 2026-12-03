import { type Bank, long, mcq, short } from "../build";

/** Science Std 9 (Exploration) and Std 10 — one Basic, one Moderate and one Hard question per chapter. */
export const SCIENCE_9: Bank = {
  "Exploration: Entering the World of Secondary Science": [
    mcq("The SI unit of mass is", ["gram", "kilogram", "newton", "litre"], 1, ["Kilogram (kg) is the SI unit of mass."], "basic"),
    short("Why are SI units used worldwide?", ["Everyone uses the same standards.", "Results can be compared and shared easily."], "moderate"),
    long("Explain observation, hypothesis, experiment and conclusion with one example.", ["Observation: bread grows mould in humid weather.", "Hypothesis: moisture helps mould grow.", "Experiment: keep moist and dry bread in the same room for 5 days.", "Result: only moist bread grows mould.", "Conclusion: moisture favours mould growth."]),
  ],
  "Cell: The Building Block of Life": [
    mcq("The powerhouse of the cell is the", ["nucleus", "mitochondrion", "ribosome", "vacuole"], 1, ["Mitochondria release energy (ATP)."], "basic"),
    short("List two differences between plant and animal cells.", ["Plant cells have a cell wall and chloroplasts; animal cells do not.", "Plant cells have a large central vacuole; animal cells have small vacuoles."], "moderate"),
    long("Explain osmosis with an experiment using raisins.", ["Osmosis: movement of water through a semi-permeable membrane from dilute to concentrated solution.", "Place raisins in plain water — they swell (water enters).", "Place swollen raisins in strong sugar solution — they shrink (water leaves).", "The raisin skin acts as the membrane.", "Plants absorb water from soil by osmosis."]),
  ],
  "Tissues in Action": [
    mcq("Xylem transports", ["food", "water and minerals", "hormones", "oxygen"], 1, ["Xylem carries water and minerals upwards from roots."], "basic"),
    short("Name the three types of muscle tissue and where they are found.", ["Striated — limbs (voluntary).", "Smooth — stomach, intestine (involuntary).", "Cardiac — heart."], "moderate"),
    long("Compare meristematic and permanent tissues in plants.", ["Meristematic cells divide actively; found at root and shoot tips (apical), stem sides (lateral).", "Cells are small, thin-walled, with dense cytoplasm and no vacuole.", "Permanent tissues are formed from meristems and stop dividing.", "Examples: parenchyma, collenchyma, sclerenchyma, xylem, phloem.", "They do specific jobs like support, storage and transport."]),
  ],
  "Describing Motion Around Us": [
    mcq("Rate of change of velocity is", ["speed", "acceleration", "displacement", "distance"], 1, ["Acceleration = change in velocity ÷ time."], "basic"),
    short("A car goes from 10 m/s to 30 m/s in 5 s. Find its acceleration.", ["a = (v − u)/t = (30 − 10)/5.", "= 4 m/s²."], "moderate"),
    long("A bus starts from rest with acceleration 2 m/s² for 10 s. Find final velocity and distance covered.", ["u = 0, a = 2 m/s², t = 10 s.", "v = u + at = 0 + 20 = 20 m/s.", "s = ut + ½at² = 0 + ½ × 2 × 100.", "= 100 m.", "∴ 20 m/s and 100 m."]),
  ],
  "Exploring Mixtures and their Separation": [
    mcq("Milk is an example of a", ["true solution", "colloid", "suspension", "compound"], 1, ["Milk is a colloid (fat droplets dispersed in water)."], "basic"),
    short("Which method separates dyes in black ink?", ["Chromatography.", "Different dyes travel at different speeds on paper."], "moderate"),
    long("Differentiate true solutions, colloids and suspensions with examples.", ["True solution: particles < 1 nm, transparent, do not settle — salt water.", "Colloid: 1–1000 nm, translucent, scatter light (Tyndall effect), do not settle — milk, fog.", "Suspension: > 1000 nm, opaque, settle on standing — muddy water.", "Only suspensions can be separated by filtration."]),
  ],
  "How Forces Affect Motion": [
    mcq("Newton's first law is also called the law of", ["acceleration", "inertia", "action–reaction", "gravitation"], 1, ["Objects resist change in their state of motion."], "basic"),
    short("Why do passengers lurch forward when a bus brakes suddenly?", ["Their bodies tend to keep moving (inertia of motion).", "The bus stops but the upper body continues forward."], "moderate"),
    long("A 1000 kg car moving at 20 m/s stops in 5 s. Find the deceleration and braking force.", ["a = (0 − 20)/5 = −4 m/s².", "F = ma = 1000 × (−4).", "= −4000 N (opposite to motion).", "∴ Deceleration 4 m/s², force 4000 N."]),
  ],
  "Work, Energy and Simple Machines": [
    mcq("The SI unit of work is", ["watt", "joule", "newton", "pascal"], 1, ["Work = force × displacement → joule."], "basic"),
    short("Find the kinetic energy of a 2 kg ball moving at 5 m/s.", ["KE = ½mv² = ½ × 2 × 25.", "= 25 J."], "moderate"),
    long("A lever lifts a 600 N load with a 150 N effort. Find the mechanical advantage. If the effort arm is 2 m, find the load arm.", ["MA = load ÷ effort = 600 ÷ 150 = 4.", "Lever principle: load × load arm = effort × effort arm.", "600 × L = 150 × 2.", "L = 0.5 m.", "∴ MA = 4, load arm 0.5 m."]),
  ],
  "Journey Inside the Atom": [
    mcq("The particle with no charge is the", ["proton", "electron", "neutron", "nucleus"], 2, ["Neutrons are neutral."], "basic"),
    short("What did Rutherford's gold-foil experiment show?", ["Most of the atom is empty space.", "A small, dense, positive nucleus is at the centre."], "moderate"),
    long("Write the electronic configuration of sodium (11) and chlorine (17) and explain how they form NaCl.", ["Na: 2, 8, 1 — loses 1 electron to become Na⁺.", "Cl: 2, 8, 7 — gains 1 electron to become Cl⁻.", "Both now have stable octets.", "Opposite ions attract: ionic bond forms NaCl."]),
  ],
  "Atomic Foundations of Matter": [
    mcq("The molecular formula of water is", ["HO", "H₂O", "H₂O₂", "OH₂"], 1, ["Two hydrogen atoms and one oxygen atom."], "basic"),
    short("Find the molecular mass of CO₂ (C = 12, O = 16).", ["12 + 2 × 16.", "= 44 u."], "moderate"),
    long("How many moles are in 36 g of water? How many molecules? (Nₐ = 6.022 × 10²³)", ["Molar mass of H₂O = 2 + 16 = 18 g/mol.", "Moles = 36 ÷ 18 = 2 mol.", "Molecules = 2 × 6.022 × 10²³.", "= 1.2044 × 10²⁴."]),
  ],
  "Sound Waves: Characteristics and Applications": [
    mcq("The unit of frequency is", ["metre", "hertz", "decibel", "second"], 1, ["Frequency is measured in hertz (Hz)."], "basic"),
    short("A sound has a time period of 0.002 s. Find its frequency. Is it audible?", ["f = 1/T = 1/0.002 = 500 Hz.", "Human hearing range is 20 Hz–20,000 Hz, so it is audible."], "moderate"),
    long("A person hears an echo 2 s after shouting near a cliff. Speed of sound = 340 m/s. Find the cliff distance and state uses of ultrasound.", ["Sound travels to the cliff and back: total distance = 340 × 2 = 680 m.", "Distance to cliff = 680 ÷ 2 = 340 m.", "Ultrasound uses: sonography of internal organs, SONAR to find sea depth.", "Also cleaning delicate parts and detecting cracks in metals."]),
  ],
  "Reproduction: How Life Continues": [
    mcq("Binary fission occurs in", ["Hydra", "Amoeba", "Yeast (budding)", "Rose"], 1, ["Amoeba splits into two."], "basic"),
    short("Give two advantages of vegetative propagation.", ["Plants grow faster and bear flowers/fruits earlier.", "Offspring are identical to the parent (desired traits preserved)."], "moderate"),
    long("Describe sexual reproduction in flowering plants from pollination to seed formation.", ["Pollen from anther reaches stigma (self- or cross-pollination).", "A pollen tube grows down the style to the ovule.", "Male gamete fuses with egg — fertilisation — forming a zygote.", "Zygote develops into embryo; ovule becomes seed; ovary becomes fruit.", "This variation helps species adapt."]),
  ],
  "Patterns in Life: Diversity and Classification": [
    mcq("Organisms with a backbone are", ["invertebrates", "vertebrates", "fungi", "algae"], 1, ["Vertebrates have a vertebral column."], "basic"),
    short("Why do we classify organisms?", ["Makes studying the huge variety easier.", "Shows relationships and evolution."], "moderate"),
    long("Name the five kingdoms with one feature and one example each.", ["Monera: prokaryotic, unicellular — bacteria.", "Protista: eukaryotic unicellular — Amoeba.", "Fungi: heterotrophic, cell wall of chitin — mushroom.", "Plantae: autotrophic, cell wall of cellulose — mango.", "Animalia: heterotrophic, no cell wall — human."]),
  ],
  "Earth as a System: Energy, Matter, and Life": [
    mcq("The process by which plants take in CO₂ is part of the", ["water cycle", "carbon cycle", "rock cycle", "nitrogen cycle only"], 1, ["Photosynthesis removes CO₂ — carbon cycle."], "basic"),
    short("Name the four spheres of the Earth system.", ["Lithosphere (land), hydrosphere (water), atmosphere (air), biosphere (life)."], "moderate"),
    long("Explain the nitrogen cycle.", ["Nitrogen-fixing bacteria (Rhizobium) and lightning convert N₂ to nitrates.", "Plants absorb nitrates to make proteins.", "Animals get nitrogen by eating plants.", "Decomposers turn dead matter into ammonia.", "Denitrifying bacteria return N₂ to the air."]),
  ],
};

export const SCIENCE_10: Bank = {
  "Chemical Reactions and Equations": [
    mcq("CaCO₃ → CaO + CO₂ on heating is a", ["combination reaction", "decomposition reaction", "displacement reaction", "redox only"], 1, ["One reactant breaks into two products — thermal decomposition."], "basic"),
    short("Why do we apply paint on iron articles?", ["Paint keeps air and moisture away.", "This prevents rusting (corrosion)."], "moderate"),
    long("What is a redox reaction? Identify the oxidised and reduced substances in CuO + H₂ → Cu + H₂O.", ["Redox: oxidation and reduction happen together.", "CuO loses oxygen → reduced to Cu.", "H₂ gains oxygen → oxidised to H₂O.", "CuO is the oxidising agent; H₂ is the reducing agent."]),
  ],
  "Acids, Bases and Salts": [
    mcq("pH of a neutral solution is", ["0", "7", "14", "1"], 1, ["Neutral: pH = 7."], "basic"),
    short("Why does tooth decay start when mouth pH is below 5.5?", ["Bacteria produce acids from sugar.", "Acid dissolves tooth enamel (calcium phosphate)."], "moderate"),
    long("How is baking soda made and what are its uses? Write the equation for its action on heating.", ["NaCl + H₂O + CO₂ + NH₃ → NH₄Cl + NaHCO₃.", "On heating: 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂.", "CO₂ makes cakes rise (baking powder).", "Used as antacid and in soda-acid fire extinguishers."]),
  ],
  "Metals and Non-metals": [
    mcq("Which metal is liquid at room temperature?", ["Sodium", "Mercury", "Iron", "Gallium"], 1, ["Mercury is liquid at room temperature."], "basic"),
    short("Why do ionic compounds have high melting points?", ["Strong electrostatic forces between oppositely charged ions.", "Much energy is needed to break them."], "moderate"),
    long("Explain how corrosion of iron can be prevented and why aluminium does not corrode easily.", ["Painting, oiling, greasing keep air and moisture away.", "Galvanising (zinc coating) and alloying (stainless steel).", "Aluminium forms a thin protective oxide layer.", "This layer stops further reaction (anodising thickens it)."]),
  ],
  "Carbon and its Compounds": [
    mcq("The general formula of alkanes is", ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₋₂", "CₙHₙ"], 1, ["Saturated hydrocarbons — CₙH₂ₙ₊₂."], "basic"),
    short("Why is carbon able to form a very large number of compounds?", ["Catenation — forms long chains and rings with itself.", "Tetravalency — bonds with four other atoms."], "moderate"),
    long("What is esterification? Write the reaction and give a use of esters.", ["Acid + alcohol → ester + water (with conc. H₂SO₄).", "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O.", "Esters have sweet smells.", "Used in perfumes and flavourings.", "Saponification reverses it to make soap."]),
  ],
  "Life Processes": [
    mcq("The site of photosynthesis is the", ["mitochondria", "chloroplast", "nucleus", "ribosome"], 1, ["Chloroplasts contain chlorophyll."], "basic"),
    short("Why is the right side of the human heart separated from the left?", ["Prevents mixing of oxygenated and deoxygenated blood.", "Ensures efficient oxygen supply to the body."], "moderate"),
    long("Describe how a nephron filters blood and forms urine.", ["Blood enters the glomerulus; small molecules filter into Bowman's capsule.", "Filtrate passes through the tubule.", "Useful substances (glucose, amino acids, water) are reabsorbed.", "Remaining waste (urea, extra salts, water) forms urine.", "Urine goes via the ureter to the bladder."]),
  ],
  "Control and Coordination": [
    mcq("The gap between two neurons is a", ["dendrite", "synapse", "axon", "nerve"], 1, ["Signals cross the synapse chemically."], "basic"),
    short("Name the parts of the brain and one function of each.", ["Forebrain (cerebrum) — thinking, memory, voluntary actions.", "Midbrain — reflex movements of head and eyes; hindbrain (cerebellum) — balance and posture."], "moderate"),
    long("Name four plant hormones and their functions.", ["Auxin — cell elongation; bending towards light.", "Gibberellin — stem growth.", "Cytokinin — cell division; delays ageing.", "Abscisic acid — inhibits growth; causes wilting of leaves.", "Plants respond to stimuli without nerves using hormones."]),
  ],
  "How do Organisms Reproduce?": [
    mcq("Planaria reproduces by", ["budding", "regeneration", "spore formation", "binary fission"], 1, ["Planaria can regenerate a whole body from pieces."], "basic"),
    short("Why is variation useful for a species?", ["Some variants survive changes in the environment.", "Helps the species survive over time."], "moderate"),
    long("What are the methods of contraception and why are they important?", ["Barrier methods — condoms (also prevent STDs).", "Hormonal — oral pills.", "Copper-T (IUD) and surgical methods.", "They prevent unwanted pregnancies and help maintain population and women's health."]),
  ],
  Heredity: [
    mcq("A cross between tall (TT) and short (tt) pea plants gives F1 plants that are", ["all short", "all tall", "half tall", "medium"], 1, ["Tt — tall is dominant."], "basic"),
    short("What are dominant and recessive traits?", ["Dominant trait shows up even when only one copy of the gene is present (T in Tt).", "Recessive trait shows only when both copies are recessive (tt)."], "moderate"),
    long("Explain Mendel's monohybrid cross up to F2 with ratios.", ["Parents: TT (tall) × tt (short).", "F1: all Tt — tall.", "Self F1: Tt × Tt → TT, Tt, Tt, tt.", "Phenotype ratio 3 tall : 1 short.", "Genotype ratio 1 TT : 2 Tt : 1 tt."]),
  ],
  "Light – Reflection and Refraction": [
    mcq("The focal length of a plane mirror is", ["zero", "infinite", "1 m", "negative"], 1, ["Plane mirror: infinite focal length."], "basic"),
    short("Find the power of a lens of focal length −50 cm.", ["P = 1/f (in m) = 1/(−0.5).", "= −2 D (concave lens)."], "moderate"),
    long("An object 4 cm tall is placed 15 cm from a convex lens of focal length 10 cm. Find image position, nature and size.", ["1/v − 1/u = 1/f with u = −15, f = 10.", "1/v = 1/10 − 1/15 = 1/30 ⇒ v = 30 cm.", "m = v/u = 30/−15 = −2.", "Image height = −8 cm.", "Real, inverted, magnified, 30 cm on the other side."]),
  ],
  "The Human Eye and the Colourful World": [
    mcq("Myopia is corrected by a", ["convex lens", "concave lens", "bifocal lens", "plane glass"], 1, ["Concave lens diverges rays for a near-sighted eye."], "basic"),
    short("Why is the sky blue?", ["Air molecules scatter shorter (blue) wavelengths more.", "Scattered blue light reaches our eyes from all directions."], "moderate"),
    long("Explain dispersion of white light by a prism and how a rainbow forms.", ["Different colours bend by different amounts in glass.", "Violet bends most, red least, giving VIBGYOR.", "Raindrops act as tiny prisms.", "Light refracts, disperses, reflects inside the drop and refracts out.", "Rainbow is seen opposite the Sun after rain."]),
  ],
  Electricity: [
    mcq("Resistors in series have the same", ["voltage", "current", "resistance", "power"], 1, ["Only one path — the same current flows through each."], "basic"),
    short("Find the current when 12 V is applied across a 4 Ω resistor.", ["I = V/R = 12/4.", "= 3 A."], "moderate"),
    long("Three resistors 2 Ω, 3 Ω and 6 Ω are connected in parallel to a 6 V battery. Find the total resistance and total current.", ["1/R = 1/2 + 1/3 + 1/6 = 3/6 + 2/6 + 1/6 = 1.", "R = 1 Ω.", "I = V/R = 6/1 = 6 A.", "Currents: 3 A, 2 A and 1 A in the branches (sum 6 A)."]),
  ],
  "Magnetic Effects of Electric Current": [
    mcq("The direction of the magnetic field around a straight wire is given by the", ["left-hand rule", "right-hand thumb rule", "Ohm's law", "Snell's law"], 1, ["Thumb = current; curled fingers = field."], "basic"),
    short("What is electromagnetic induction? Give one application.", ["A changing magnetic field near a coil induces current in it.", "Used in electric generators."], "moderate"),
    long("Why is an earth wire needed in domestic circuits and how do short-circuits and overloading occur?", ["Earth wire gives a low-resistance path for leaking current to the ground.", "It protects users from electric shock in metal-bodied appliances.", "Short-circuit: live and neutral wires touch; current becomes very large.", "Overloading: too many appliances on one socket.", "Fuses/MCBs cut the supply in both cases."]),
  ],
  "Our Environment": [
    mcq("Which is biodegradable?", ["Plastic bag", "Vegetable peel", "Glass bottle", "Aluminium can"], 1, ["Microbes break down vegetable waste."], "basic"),
    short("Why is ozone depletion a concern?", ["Ozone absorbs harmful UV radiation.", "Depletion (by CFCs) increases skin cancer and harms crops."], "moderate"),
    long("Explain the 10% law with a food chain and why food chains rarely have more than 4–5 levels.", ["Only about 10% of energy passes to the next trophic level.", "Example: grass 10,000 J → deer 1,000 J → lion 100 J.", "The rest is lost as heat and used in life processes.", "After 4–5 levels too little energy remains to support more organisms."]),
  ],
};
