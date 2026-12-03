import { ch, long, mcq, short, tx } from "../build";
import { mh } from "./build";

/** Maharashtra State Board General Science, Std 8 (Balbharati). */
export const MH_SCIENCE_8 = mh(8, "science", "General Science — Std 8 (Balbharati)", [
  ch("Living World and Classification of Microbes", [
    tx(short("Who proposed the five kingdom classification? Name the kingdoms.", ["Robert Whittaker (1969).", "Monera, Protista, Fungi, Plantae, Animalia."], "basic")),
    mcq("Viruses are considered on the border of living and non-living because they …", ["Have cells", "Reproduce only inside a host cell", "Make food", "Respire in air"], 1, ["Outside a host they are inactive like non-living matter."]),
    short("Write two features of the kingdom Monera.", ["Unicellular prokaryotes — no well-defined nucleus.", "Examples: bacteria, cyanobacteria (blue-green algae)."]),
    long("Explain the useful roles of bacteria and fungi.", ["Bacteria: curd formation, nitrogen fixation, decomposing waste, making antibiotics and vinegar.", "Fungi: yeast in bread and alcohol, penicillin from Penicillium, mushrooms as food.", "Both act as decomposers and recycle nutrients."]),
  ]),
  ch("Health and Diseases", [
    tx(short("Define health according to WHO.", ["A state of complete physical, mental and social well-being, not merely the absence of disease."], "basic")),
    mcq("Which disease spreads through contaminated water?", ["Malaria", "Cholera", "Tuberculosis", "Diabetes"], 1, ["Cholera is caused by bacteria in contaminated water/food."]),
    short("Differentiate between communicable and non-communicable diseases.", ["Communicable: spread from person to person through microbes — TB, flu.", "Non-communicable: do not spread — diabetes, heart disease, cancer."]),
    long("What are lifestyle diseases? How can they be prevented?", ["Diseases caused by poor diet, lack of exercise, stress, tobacco and alcohol.", "Examples: diabetes, high blood pressure, heart disease, obesity.", "Prevention: balanced diet, regular exercise, yoga, enough sleep, avoid tobacco and alcohol, regular check-ups."]),
  ]),
  ch("Force and Pressure", [
    tx(short("Define pressure. Write its SI unit.", ["Force acting per unit area perpendicular to a surface.", "Unit: N/m² = pascal (Pa)."], "basic")),
    mcq("Pressure increases when area of contact …", ["Increases", "Decreases", "Stays same", "Becomes zero"], 1, ["P = F/A, so smaller area → greater pressure."]),
    short("Why are knives sharpened?", ["A sharp edge has very small area.", "So the same force produces large pressure and cuts easily."]),
    long("Explain why liquids exert pressure and why dams are thicker at the bottom.", ["Liquids exert pressure in all directions on the walls of the container.", "Pressure increases with depth.", "So the bottom of a dam must withstand greater pressure and is made thicker."]),
  ]),
  ch("Current Electricity and Magnetism", [
    tx(short("Write Ohm's law.", ["At constant temperature, the current through a conductor is directly proportional to the potential difference across it: V = IR."], "basic")),
    mcq("Unit of resistance is …", ["volt", "ampere", "ohm", "watt"], 2, ["Resistance is measured in ohm (Ω)."]),
    short("A bulb has resistance 10 Ω and a 2 A current. Find the voltage.", ["V = IR = 2 × 10 = 20 V."]),
    long("What is an electromagnet? Write its uses.", ["A soft iron core wound with insulated wire becomes a magnet when current flows.", "Magnetism stops when current is switched off.", "Uses: electric bells, cranes lifting scrap iron, motors, loudspeakers."]),
  ]),
  ch("Inside the Atom", [
    tx(short("Name the sub-atomic particles with their charges.", ["Proton — positive (+1), in nucleus.", "Neutron — no charge, in nucleus.", "Electron — negative (−1), revolves in shells."], "basic")),
    mcq("Atomic number is the number of …", ["Neutrons", "Protons", "Electrons + neutrons", "Shells"], 1, ["Atomic number (Z) = number of protons."]),
    short("Find the number of neutrons in sodium (Z = 11, A = 23).", ["Neutrons = A − Z = 23 − 11 = 12."]),
    long("Write the electronic configuration of carbon (6), sodium (11) and chlorine (17) and state their valency.", ["Carbon: 2, 4 → valency 4.", "Sodium: 2, 8, 1 → valency 1 (loses 1 e⁻).", "Chlorine: 2, 8, 7 → valency 1 (gains 1 e⁻)."]),
  ]),
  ch("Composition of Matter", [
    tx(short("What is a solution? Name its components.", ["A homogeneous mixture of two or more substances.", "Solute — the substance dissolved; solvent — the substance in which it dissolves."], "basic")),
    mcq("Brass is a mixture of …", ["Copper and tin", "Copper and zinc", "Iron and carbon", "Gold and silver"], 1, ["Brass is an alloy of copper and zinc."]),
    short("Differentiate between homogeneous and heterogeneous mixtures.", ["Homogeneous: same composition throughout — salt solution, air.", "Heterogeneous: components visible separately — sand in water."]),
    long("Describe the methods of separating mixtures with examples.", ["Filtration — sand from water.", "Evaporation — salt from salt water.", "Distillation — pure water from salt water.", "Magnetic separation — iron filings from sand.", "Chromatography — colours in ink."]),
  ]),
  ch("Metals and Nonmetals", [
    tx(short("Write two physical properties each of metals and non-metals.", ["Metals: lustrous; good conductors of heat and electricity.", "Non-metals: dull; poor conductors (except graphite)."], "basic")),
    mcq("Which metal is liquid at room temperature?", ["Iron", "Sodium", "Mercury", "Gold"], 2, ["Mercury is a liquid metal."]),
    short("Why is gold used for making ornaments?", ["It is lustrous and very malleable.", "It does not rust or corrode."]),
    long("What is corrosion? How can it be prevented?", ["Slow destruction of metals by air, moisture and chemicals.", "Rusting of iron (iron oxide) and green coating on copper are examples.", "Prevention: painting, oiling, galvanising, electroplating, alloying (stainless steel)."]),
  ]),
  ch("Pollution", [
    tx(short("What is pollution? Name the types.", ["Unwanted change in the environment that harms living things.", "Types: air, water, soil, noise pollution."], "basic")),
    mcq("Which gas causes acid rain?", ["Oxygen", "Sulphur dioxide", "Nitrogen", "Helium"], 1, ["SO₂ and NOₓ form acids with rain water."]),
    short("Write two causes and two effects of water pollution.", ["Causes: industrial waste, sewage.", "Effects: water-borne diseases, death of aquatic life."]),
    long("What is the greenhouse effect? How does it cause global warming?", ["Gases like CO₂ and methane trap heat in the atmosphere.", "This keeps the Earth warm; excess gases trap more heat.", "This raises average temperature — global warming.", "Effects: melting glaciers, rising sea levels, changed rainfall."]),
  ]),
  ch("Disaster Management", [
    tx(short("What is a tsunami?", ["Huge sea waves caused by earthquakes or volcanic eruptions under the sea."], "basic")),
    mcq("NDRF stands for …", ["National Disaster Response Force", "National Defence Reserve Force", "National Disaster Relief Fund", "None"], 0, ["NDRF — National Disaster Response Force."]),
    short("What should be done before a cyclone?", ["Listen to weather warnings.", "Store food, water, medicines.", "Move to cyclone shelters if told."]),
    long("Explain the three phases of disaster management.", ["Before (preparedness): plans, drills, warning systems.", "During (response): rescue, first aid, shelter.", "After (recovery): rebuilding, rehabilitation, counselling."]),
  ]),
  ch("Cell and Cell Organelles", [
    tx(short("Why are mitochondria called the powerhouse of the cell?", ["They release energy from food by cellular respiration (as ATP)."], "basic")),
    mcq("Which organelle is called the 'suicide bag'?", ["Ribosome", "Lysosome", "Golgi body", "Plastid"], 1, ["Lysosomes contain digestive enzymes that can destroy the cell."]),
    short("Write the function of ribosomes and chloroplasts.", ["Ribosomes make proteins.", "Chloroplasts carry out photosynthesis in plant cells."]),
    long("Differentiate between prokaryotic and eukaryotic cells.", ["Prokaryotic: no true nucleus or membrane-bound organelles — bacteria.", "Eukaryotic: true nucleus and organelles — plant and animal cells.", "Prokaryotes are smaller and simpler."]),
  ]),
  ch("Human Body and Organ System", [
    tx(short("Name the components of blood.", ["Plasma, red blood cells, white blood cells and platelets."], "basic")),
    mcq("The universal donor blood group is …", ["A", "B", "AB", "O"], 3, ["O negative can be given to all groups in emergencies."]),
    short("Write the functions of RBC and WBC.", ["RBC carry oxygen (haemoglobin).", "WBC fight infection."]),
    long("Describe the process of breathing.", ["Inhalation: diaphragm contracts and moves down, ribs move up and out, chest volume increases, air enters.", "Exhalation: diaphragm relaxes and moves up, chest volume decreases, air goes out.", "Gas exchange takes place in alveoli of the lungs."]),
  ]),
  ch("Introduction to Acid and Base", [
    tx(short("Name two natural indicators and give their colour in acid and base.", ["Litmus: red in acid, blue in base.", "Turmeric: yellow in acid, reddish-brown in base."], "basic")),
    mcq("pH of a neutral solution is …", ["0", "5", "7", "14"], 2, ["pH 7 is neutral; below 7 acidic; above 7 basic."]),
    short("What is neutralisation? Give an example.", ["Reaction of an acid with a base to form salt and water.", "HCl + NaOH → NaCl + H₂O."]),
    long("Give uses of neutralisation in daily life.", ["Antacids (bases) relieve acidity.", "Baking soda on ant/bee stings (acidic).", "Lime added to acidic soil.", "Factory wastes neutralised before release."]),
  ]),
  ch("Chemical Change and Chemical Bond", [
    tx(short("What is a chemical bond?", ["The force of attraction that holds atoms together in a molecule or compound."], "basic")),
    mcq("NaCl is formed by …", ["Covalent bond", "Ionic bond", "Metallic bond", "Hydrogen bond"], 1, ["Na gives an electron to Cl, forming Na⁺ and Cl⁻ ions."]),
    short("What is a covalent bond? Give an example.", ["A bond formed by sharing electron pairs.", "Example: H₂, H₂O, CH₄."]),
    long("Write the chemical changes in respiration and photosynthesis.", ["Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (sunlight, chlorophyll).", "Respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy.", "They are opposite processes."]),
  ]),
  ch("Measurement and Effects of Heat", [
    tx(short("Convert 37 °C to kelvin and to °F.", ["K = 37 + 273 = 310 K.", "°F = 37 × 9/5 + 32 = 98.6 °F."], "basic")),
    mcq("Specific heat capacity of water is …", ["Low", "High", "Zero", "Same as iron"], 1, ["Water has a high specific heat (4.18 J/g °C)."]),
    short("Why are gaps left between rails?", ["Rails expand in summer due to heat.", "Gaps prevent bending of rails."]),
    long("Calculate the heat needed to raise 2 kg of water from 20 °C to 70 °C. (c = 4200 J/kg °C)", ["Q = mcΔT.", "= 2 × 4200 × 50.", "= 4,20,000 J = 420 kJ."]),
  ]),
  ch("Sound", [
    tx(short("Define wavelength and amplitude.", ["Wavelength: distance between two successive compressions (or crests).", "Amplitude: maximum displacement from the mean position."], "basic")),
    mcq("Speed of sound is maximum in …", ["Air", "Water", "Steel", "Vacuum"], 2, ["Sound travels fastest in solids."]),
    short("A sound has frequency 500 Hz and wavelength 0.68 m. Find its speed.", ["v = f × λ = 500 × 0.68 = 340 m/s."]),
    long("What is an echo? Write the condition for hearing it and its uses.", ["Reflected sound heard after the original.", "Minimum distance to the reflector ≈ 17.2 m (sound persists 0.1 s in ear).", "Uses: SONAR, measuring sea depth; bats navigate by echoes."]),
  ]),
  ch("Reflection of Light", [
    tx(short("State the laws of reflection.", ["Angle of incidence = angle of reflection.", "Incident ray, reflected ray and normal lie in the same plane."], "basic")),
    mcq("Image in a plane mirror is …", ["Real and inverted", "Virtual, erect and same size", "Magnified", "Diminished"], 1, ["Plane mirrors form virtual, erect, laterally inverted images."]),
    short("How many images are formed when two mirrors are at 60°?", ["n = 360/θ − 1 = 360/60 − 1 = 5 images."]),
    long("Write the uses of concave and convex mirrors.", ["Concave: torches and headlights, shaving mirrors, doctors' head mirrors, solar cookers.", "Convex: rear-view mirrors in vehicles (wider view), street corner mirrors.", "Plane: dressing mirrors, periscopes."]),
  ]),
  ch("Man-made Materials", [
    tx(short("What are plastics? Name two types.", ["Polymers made from petrochemicals.", "Thermoplastics (can be remoulded) and thermosetting plastics (cannot)."], "basic")),
    mcq("Which is a thermosetting plastic?", ["PVC", "Polythene", "Bakelite", "Nylon"], 2, ["Bakelite hardens permanently on heating — used for switches."]),
    short("What is ceramic? Write two uses.", ["Hard materials made by baking clay at high temperature.", "Uses: tiles, crockery, insulators."]),
    long("What are the 4 R's to manage plastic waste?", ["Refuse — avoid single-use plastic.", "Reduce — use less plastic.", "Reuse — use containers again.", "Recycle — send for recycling (recycling codes 1–7)."]),
  ]),
  ch("Ecosystems", [
    tx(short("Name the components of an ecosystem.", ["Biotic: producers, consumers, decomposers.", "Abiotic: sunlight, air, water, soil, temperature."], "basic")),
    mcq("In a food chain, green plants are …", ["Consumers", "Producers", "Decomposers", "Carnivores"], 1, ["Plants produce food by photosynthesis."]),
    short("Write a food chain of four organisms.", ["Grass → grasshopper → frog → snake."]),
    long("What is a food web? Why is it more stable than a food chain?", ["Interconnected food chains in an ecosystem.", "An organism has many food sources.", "If one species declines, others can be eaten, so the ecosystem stays balanced."]),
  ]),
  ch("Life Cycle of Stars", [
    tx(short("What is a nebula?", ["A huge cloud of gas (mainly hydrogen) and dust in space where stars are born."], "basic")),
    mcq("A very massive star ends its life as a …", ["White dwarf", "Black hole or neutron star", "Planet", "Comet"], 1, ["After a supernova, the core may become a neutron star or black hole."]),
    short("What is a light year?", ["The distance travelled by light in one year.", "≈ 9.46 × 10¹² km — used for distances to stars."]),
    long("Describe the life cycle of a star like the Sun.", ["Nebula → protostar → main-sequence star (hydrogen fuses to helium).", "Hydrogen runs out → red giant.", "Outer layers blown off → planetary nebula; core becomes a white dwarf.", "Massive stars instead explode as supernovae."]),
  ]),
]);
