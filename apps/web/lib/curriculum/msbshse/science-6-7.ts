import { ch, long, mcq, short, tx } from "../build";
import { mh } from "./build";

/** Maharashtra State Board General Science, Std 6–7 (Balbharati). Answers are key points. */
export const MH_SCIENCE_6_7 = [
  mh(6, "science", "General Science — Std 6 (Balbharati)", [
    ch("Natural Resources — Air, Water and Land", [
      tx(short("Why is the Earth called the 'blue planet'?", ["About 71% of the Earth's surface is covered with water.", "Seen from space, the oceans make the Earth look blue."], "basic")),
      mcq("Which gas forms the largest part of air?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"], 1, ["Air is about 78% nitrogen and 21% oxygen."]),
      short("Write three uses of air.", ["Oxygen for breathing and burning.", "Carbon dioxide for photosynthesis.", "Moving air turns windmills and helps birds and aeroplanes fly."]),
      long("How are air, water and land interconnected? Explain with the water cycle.", ["Water evaporates from land and oceans into the air.", "In the air it condenses into clouds and falls as rain.", "Rain flows over land into rivers and seeps into the soil, returning to the sea.", "So the three spheres — atmosphere, hydrosphere, lithosphere — are linked."]),
    ]),
    ch("Our Natural Resources", [
      tx(short("What are natural resources? Give examples.", ["Substances from nature that are useful to humans.", "Examples: air, water, soil, minerals, forests, sunlight."], "basic")),
      mcq("Which is a non-renewable resource?", ["Sunlight", "Wind", "Coal", "Water"], 2, ["Coal takes millions of years to form and cannot be replaced quickly."]),
      short("Differentiate between renewable and non-renewable resources.", ["Renewable: replenished naturally in a short time — sunlight, wind, water.", "Non-renewable: limited, take very long to form — coal, petroleum, minerals."]),
      long("Why should we conserve natural resources? Suggest four ways.", ["Many resources are limited and needed by future generations.", "Ways: use public transport, save electricity and water.", "Reduce, reuse and recycle materials.", "Plant trees and use renewable energy such as solar power."]),
    ]),
    ch("Diversity in Living Things and their Classification", [
      tx(short("Why is classification of living things necessary?", ["There are millions of organisms; grouping makes study easy.", "It shows similarities and differences and helps identify organisms."], "basic")),
      mcq("Plants that live for one season are called …", ["Perennials", "Annuals", "Biennials", "Trees"], 1, ["Annuals complete their life cycle in one season, e.g. wheat, marigold."]),
      short("Classify plants on the basis of their stem: herbs, shrubs, trees.", ["Herbs: soft, green, short stems — tulsi, coriander.", "Shrubs: woody, branching near the base — rose, hibiscus.", "Trees: tall with one thick woody trunk — mango, banyan."]),
      long("How are animals classified as vertebrates and invertebrates? Give two examples of each.", ["Vertebrates have a backbone (vertebral column): fish, frog, bird, human.", "Invertebrates have no backbone: earthworm, insects, snail, starfish.", "Vertebrates are further grouped as fish, amphibians, reptiles, birds, mammals."]),
    ]),
    ch("Disaster Management", [
      tx(short("What is a disaster? Name two natural and two man-made disasters.", ["A sudden event causing great loss of life and property.", "Natural: earthquake, flood.", "Man-made: fire, building collapse."], "basic")),
      mcq("During an earthquake you should …", ["Use the lift", "Take shelter under a strong table", "Stand near windows", "Run on the stairs"], 1, ["Drop, cover and hold under sturdy furniture; avoid lifts and glass."]),
      short("What should be in a first-aid kit?", ["Bandages, cotton, antiseptic liquid and cream.", "Scissors, adhesive tape, thermometer.", "Basic medicines as advised by a doctor."]),
      long("What precautions should be taken during floods?", ["Move to higher ground; follow official warnings.", "Switch off electricity and gas.", "Drink boiled or purified water to avoid disease.", "Do not walk or drive through flowing water.", "Keep an emergency kit with food, torch, documents."]),
    ]),
    ch("Substances in the Surroundings — Their States and Properties", [
      tx(short("Name the three states of matter and give one example of each.", ["Solid — ice, stone.", "Liquid — water, oil.", "Gas — air, steam."], "basic")),
      mcq("Which state has a definite volume but no definite shape?", ["Solid", "Liquid", "Gas", "None"], 1, ["Liquids take the shape of the container but keep their volume."]),
      short("What is meant by 'transparent', 'translucent' and 'opaque'?", ["Transparent: light passes completely — glass.", "Translucent: light passes partly — butter paper.", "Opaque: no light passes — wood."]),
      long("Explain the change of state of water with temperature.", ["Ice (solid) melts at 0 °C to form water.", "Water (liquid) boils at 100 °C and becomes steam.", "Steam condenses back to water on cooling.", "Water freezes to ice at 0 °C."]),
    ]),
    ch("Substances in Daily Use", [
      tx(short("Name two natural and two man-made substances used daily.", ["Natural: cotton, wood.", "Man-made: plastic, nylon."], "basic")),
      mcq("Which is a man-made fibre?", ["Cotton", "Wool", "Nylon", "Silk"], 2, ["Nylon is a synthetic fibre made from petrochemicals."]),
      short("Why are utensils made of metals?", ["Metals are good conductors of heat.", "They are strong and do not break easily.", "They can be shaped into sheets (malleable)."]),
      long("What are the harmful effects of plastic? How can we reduce its use?", ["Plastic is non-biodegradable and stays for hundreds of years.", "It chokes drains and harms animals that eat it.", "Burning it releases toxic gases.", "Use cloth bags, steel bottles; reuse and recycle plastics."]),
    ]),
    ch("Nutrition and Diet", [
      tx(short("What is a balanced diet?", ["A diet with all nutrients — carbohydrates, proteins, fats, vitamins, minerals — in proper amounts, plus water and fibre."], "basic")),
      mcq("Which nutrient gives the body energy quickly?", ["Proteins", "Carbohydrates", "Vitamins", "Minerals"], 1, ["Carbohydrates such as rice and wheat are the main energy source."]),
      short("Name the deficiency diseases caused by lack of vitamin C and iron.", ["Vitamin C → scurvy (bleeding gums).", "Iron → anaemia."]),
      long("Write the functions and sources of proteins and fats.", ["Proteins: body-building and repair of tissues; sources — pulses, milk, eggs, meat.", "Fats: give concentrated energy and store it; sources — oil, butter, ghee, nuts.", "Excess fat can cause obesity, so it should be eaten in moderation."]),
    ]),
    ch("Our Skeletal System and the Skin", [
      tx(short("Write three functions of the skeleton.", ["Gives shape and support to the body.", "Protects internal organs (skull protects brain).", "Helps movement along with muscles."], "basic")),
      mcq("How many bones are there in an adult human body?", ["106", "206", "306", "260"], 1, ["An adult skeleton has 206 bones."]),
      short("Name the types of joints with examples.", ["Hinge joint — elbow, knee.", "Ball-and-socket joint — shoulder, hip.", "Pivot joint — neck.", "Fixed joints — skull."]),
      long("Write the functions of the skin and how to take care of it.", ["Protects the body from germs and injury.", "Regulates body temperature through sweat.", "Senses touch, heat, cold and pain.", "Melanin protects from sun's UV rays.", "Care: daily bath, clean clothes, drink water, avoid harsh sun."]),
    ]),
    ch("Motion and Types of Motion", [
      tx(short("What is motion? Give an example of rest and motion.", ["An object is in motion if its position changes with time.", "A parked bus is at rest; a moving bus is in motion."], "basic")),
      mcq("The motion of a swing is …", ["Linear", "Circular", "Oscillatory", "Random"], 2, ["A swing moves to and fro about a fixed point — oscillatory motion."]),
      short("Classify: motion of a fan, a train on a straight track, a butterfly.", ["Fan blades — circular (rotational).", "Train on straight track — linear.", "Butterfly — random (irregular)."]),
      long("What is uniform and non-uniform motion? Give examples.", ["Uniform: equal distances in equal intervals of time — a train at constant speed.", "Non-uniform: unequal distances in equal intervals — a bus in city traffic.", "Most motions in daily life are non-uniform."]),
    ]),
    ch("Characteristics and Classification of Living Things", [
      tx(short("Write four characteristics of living things.", ["They grow.", "They need food and respire.", "They respond to stimuli.", "They reproduce."], "basic")),
      mcq("Which is a unicellular organism?", ["Amoeba", "Earthworm", "Frog", "Mango tree"], 0, ["Amoeba is made of a single cell."]),
      short("How are living things different from non-living things?", ["Living things grow, breathe, move, reproduce and respond.", "Non-living things do not show these life processes."]),
      long("Explain how plants show the characteristics of living things.", ["They grow from seeds into plants.", "They make food by photosynthesis.", "They respire through stomata.", "They respond — e.g. touch-me-not leaves close; stems bend towards light.", "They reproduce through seeds."]),
    ]),
    ch("Parts of Plants and their Structure", [
      tx(short("Write the functions of the root.", ["Holds the plant firmly in the soil.", "Absorbs water and minerals.", "Some roots store food (carrot, radish)."], "basic")),
      mcq("Leaves with parallel venation are found in …", ["Mango", "Grass", "Hibiscus", "Peepal"], 1, ["Monocots like grass have parallel venation."]),
      short("Differentiate between tap root and fibrous root.", ["Tap root: one main root with branches — mango, bean (dicots).", "Fibrous roots: a cluster of similar thin roots — grass, maize (monocots)."]),
      long("Describe the parts of a flower and their functions.", ["Sepals protect the bud.", "Petals are colourful and attract insects.", "Stamens (male part) produce pollen.", "Pistil (female part) has the ovary that becomes the fruit; ovules become seeds."]),
    ]),
    ch("Force and Types of Force", [
      tx(short("What is force? What can it do?", ["A push or a pull on an object.", "It can move an object, stop it, change its speed, direction or shape."], "basic")),
      mcq("The force that opposes motion between two surfaces is …", ["Gravity", "Friction", "Magnetic force", "Muscular force"], 1, ["Friction acts opposite to motion."]),
      short("Give examples of contact and non-contact forces.", ["Contact: muscular force, friction.", "Non-contact: gravitational, magnetic, electrostatic force."]),
      long("Is friction useful or harmful? Explain with examples.", ["Useful: helps us walk, write, brake vehicles.", "Harmful: wears out shoes and machine parts, wastes energy as heat.", "We reduce it with lubricants and ball bearings and increase it with treads on tyres."]),
    ]),
    ch("Work and Energy", [
      tx(short("When is work said to be done in science?", ["When a force acts on an object and it moves in the direction of the force."], "basic")),
      mcq("The energy possessed by a moving object is …", ["Potential energy", "Kinetic energy", "Chemical energy", "Sound energy"], 1, ["Energy due to motion is kinetic energy."]),
      short("Name the energy changes in an electric bulb and a torch cell.", ["Bulb: electrical → light + heat.", "Cell: chemical → electrical."]),
      long("Explain different forms of energy with examples.", ["Mechanical (kinetic and potential) — moving bus, stretched rubber band.", "Heat — from the sun, burning fuel.", "Light — sun, bulb.", "Sound — drum.", "Electrical — battery, power station.", "Chemical — food, fuel.", "Energy changes from one form to another but is not destroyed."]),
    ]),
    ch("Simple Machines", [
      tx(short("What is a simple machine? Name four.", ["A device that makes work easier.", "Examples: lever, pulley, inclined plane, wheel and axle."], "basic")),
      mcq("A see-saw is an example of a …", ["Pulley", "Lever", "Wedge", "Screw"], 1, ["It turns about a fulcrum — a lever."]),
      short("Name the fulcrum, load and effort in a pair of scissors.", ["Fulcrum: the screw at the centre.", "Load: the cloth/paper being cut.", "Effort: applied at the handles."]),
      long("Explain the three types of levers with examples.", ["First class: fulcrum between load and effort — see-saw, scissors.", "Second class: load between fulcrum and effort — nutcracker, wheelbarrow.", "Third class: effort between fulcrum and load — tongs, human forearm."]),
    ]),
    ch("Sound", [
      tx(short("How is sound produced?", ["By vibration of an object.", "Example: the vibrating membrane of a drum."], "basic")),
      mcq("Sound cannot travel through …", ["Air", "Water", "Steel", "Vacuum"], 3, ["Sound needs a medium; it cannot travel in vacuum."]),
      short("Which part vibrates to produce sound in: sitar, flute, human voice?", ["Sitar — strings.", "Flute — air column.", "Human voice — vocal cords."]),
      long("What is noise? What are its effects and how can noise pollution be controlled?", ["Unpleasant, loud sound is noise.", "Effects: headache, stress, sleeplessness, hearing loss.", "Control: limit loudspeakers and horns, plant trees, use silencers, keep TV low."]),
    ]),
    ch("Light and the Formation of Shadows", [
      tx(short("What are luminous and non-luminous objects?", ["Luminous objects give out their own light — sun, candle flame.", "Non-luminous objects do not — moon, table."], "basic")),
      mcq("A shadow is formed when light is blocked by …", ["A transparent object", "An opaque object", "A mirror", "Air"], 1, ["Opaque objects stop light and form shadows."]),
      short("Write the conditions needed to form a shadow.", ["A source of light.", "An opaque object.", "A screen/surface behind the object."]),
      long("Why is the shadow long in the morning and short at noon?", ["Light travels in straight lines.", "In the morning the sun is low, so light falls slanting and the shadow is long.", "At noon the sun is overhead, so the shadow is short and directly below."]),
    ]),
    ch("Fun with Magnets", [
      tx(short("What are magnetic and non-magnetic substances?", ["Magnetic: attracted by a magnet — iron, nickel, cobalt.", "Non-magnetic: not attracted — wood, plastic, copper."], "basic")),
      mcq("Like poles of two magnets …", ["Attract", "Repel", "Do nothing", "Stick together"], 1, ["Like poles repel; unlike poles attract."]),
      short("How does a compass work?", ["It has a freely rotating magnetic needle.", "The needle always points north–south.", "So it helps find directions."]),
      long("How can you make a magnet from an iron nail? How can a magnet lose its magnetism?", ["Stroke the nail with one pole of a magnet many times in the same direction.", "Or wind insulated wire around it and pass current (electromagnet).", "A magnet loses magnetism if heated, hammered or dropped repeatedly."]),
    ]),
    ch("Our Body — Organ Systems", [
      tx(short("Name five organ systems of the human body.", ["Digestive, respiratory, circulatory, excretory and nervous systems."], "basic")),
      mcq("Which organ pumps blood?", ["Lungs", "Heart", "Kidney", "Liver"], 1, ["The heart pumps blood through the body."]),
      short("Write the main organs of the respiratory system.", ["Nose, windpipe (trachea), bronchi and lungs.", "The diaphragm helps breathing."]),
      long("How do organ systems work together? Explain with an example.", ["Digestive system breaks food into nutrients.", "Circulatory system carries nutrients and oxygen to cells.", "Respiratory system takes in oxygen and gives out carbon dioxide.", "Excretory system removes wastes; the nervous system controls all."]),
    ]),
  ]),

  mh(7, "science", "General Science — Std 7 (Balbharati)", [
    ch("The Living World: Adaptations and Classification", [
      tx(short("What is adaptation? Give two examples.", ["Special features that help an organism survive in its habitat.", "Camel: long legs, humps storing fat, can go without water.", "Fish: streamlined body, gills, fins."], "basic")),
      mcq("Cactus leaves are modified into …", ["Tendrils", "Spines", "Roots", "Flowers"], 1, ["Spines reduce water loss in deserts."]),
      short("How are aquatic plants adapted?", ["Air spaces in stems and leaves keep them floating (lotus, water hyacinth).", "Waxy coating on leaves.", "Reduced roots."]),
      long("Explain the five kingdom classification.", ["Monera — unicellular, no nucleus (bacteria).", "Protista — unicellular with nucleus (Amoeba, Paramecium).", "Fungi — no chlorophyll, absorb food (mushroom, yeast).", "Plantae — make food by photosynthesis.", "Animalia — multicellular, eat other organisms."]),
    ]),
    ch("Plants: Structure and Function", [
      tx(short("What is photosynthesis? Write its word equation.", ["Green plants make food using sunlight.", "Carbon dioxide + water → (sunlight, chlorophyll) → glucose + oxygen."], "basic")),
      mcq("Pores on leaves through which gases are exchanged are …", ["Roots", "Stomata", "Veins", "Petioles"], 1, ["Stomata allow exchange of gases and transpiration."]),
      short("What is transpiration? Write one use.", ["Loss of water vapour through stomata.", "It pulls water up from roots and cools the plant."]),
      long("Describe the functions of xylem and phloem.", ["Xylem carries water and minerals from roots to leaves (upward).", "Phloem carries food from leaves to all parts (both directions).", "Together they form the vascular tissue."]),
    ]),
    ch("Properties of Natural Resources", [
      tx(short("Why is air called a mixture?", ["It contains nitrogen, oxygen, CO₂, water vapour, dust etc.", "Its components keep their own properties and can be separated."], "basic")),
      mcq("Water's density is highest at …", ["0 °C", "4 °C", "100 °C", "−4 °C"], 1, ["Water has maximum density at 4 °C, so lakes freeze only at the top."]),
      short("Why is water called a universal solvent?", ["Many substances dissolve in it.", "It carries nutrients in plants and animals."]),
      long("Describe the properties of soil and its importance.", ["Soil is made of rock particles, humus, water and air.", "Types: sandy, clayey, loamy — loamy is best for crops.", "It holds water, supports plants and provides minerals.", "Living organisms in soil decompose matter and enrich it."]),
    ]),
    ch("Nutrition in Living Organisms", [
      tx(short("Differentiate between autotrophs and heterotrophs.", ["Autotrophs make their own food — green plants.", "Heterotrophs depend on others — animals, fungi."], "basic")),
      mcq("Cuscuta (amarbel) is a …", ["Saprophyte", "Parasite", "Insectivorous plant", "Autotroph"], 1, ["It grows on a host plant and takes food from it."]),
      short("What are insectivorous plants? Give an example.", ["Plants that trap and digest insects to get nitrogen.", "Example: pitcher plant, Venus flytrap."]),
      long("Explain symbiosis with the example of lichens and root nodules.", ["Symbiosis: two organisms live together and both benefit.", "Lichen: alga makes food, fungus gives shelter and water.", "Root nodules of legumes: Rhizobium bacteria fix nitrogen; plant gives food and shelter."]),
    ]),
    ch("Food Safety", [
      tx(short("What is food spoilage? Name two causes.", ["Food becoming unfit to eat.", "Causes: microbes (bacteria, fungi), moisture, heat, insects."], "basic")),
      mcq("Pickles are preserved using …", ["Sugar", "Salt and oil", "Cold storage", "Radiation"], 1, ["Salt and oil prevent the growth of microbes."]),
      short("What is adulteration? Give two examples.", ["Mixing cheap or harmful substances in food.", "Water in milk; brick powder in chilli powder."]),
      long("Describe four methods of food preservation.", ["Drying — removes moisture (grains, fish).", "Refrigeration — slows microbes.", "Using salt, sugar, oil, vinegar — pickles, jams.", "Pasteurisation — heating milk then cooling quickly.", "Canning/packaging — airtight sealing."]),
    ]),
    ch("Measurement of Physical Quantities", [
      tx(short("Write the SI units of length, mass and time.", ["Length — metre (m).", "Mass — kilogram (kg).", "Time — second (s)."], "basic")),
      mcq("Weight is measured using a …", ["Beam balance", "Spring balance", "Measuring cylinder", "Thermometer"], 1, ["Weight is a force; a spring balance measures it."]),
      short("Differentiate between mass and weight.", ["Mass: quantity of matter; same everywhere; kg.", "Weight: gravitational pull on mass; changes with place; newton.", "Weight on the moon is about 1/6 of that on Earth."]),
      long("Why do we need standard units? What are scalar and vector quantities?", ["Standard units give the same measurement everywhere and avoid confusion.", "Scalars have only magnitude — mass, length, time.", "Vectors have magnitude and direction — displacement, velocity, force."]),
    ]),
    ch("Motion, Force and Work", [
      tx(short("Define speed and velocity.", ["Speed = distance ÷ time.", "Velocity = displacement ÷ time (speed in a given direction)."], "basic")),
      mcq("SI unit of force is …", ["joule", "newton", "watt", "pascal"], 1, ["Force is measured in newton (N)."]),
      short("A car covers 180 km in 3 hours. Find its average speed.", ["Speed = 180 ÷ 3 = 60 km/h."]),
      long("What is acceleration? A bike's velocity goes from 10 m/s to 20 m/s in 5 s. Find its acceleration.", ["Acceleration is the rate of change of velocity.", "a = (v − u)/t = (20 − 10)/5.", "= 2 m/s²."]),
    ]),
    ch("Static Electricity", [
      tx(short("What happens when a plastic comb rubbed in dry hair is brought near bits of paper?", ["The comb gets charged by friction.", "It attracts the bits of paper."], "basic")),
      mcq("Like charges …", ["Attract", "Repel", "Neutralise", "Have no effect"], 1, ["Like charges repel; unlike charges attract."]),
      short("What is an electroscope?", ["A device used to detect electric charge.", "Its metal leaves spread apart when a charged object touches it."]),
      long("How is lightning formed? Write safety measures.", ["Charges build up in clouds due to friction of air and water droplets.", "When charges are very large, a huge discharge occurs — lightning.", "Safety: stay indoors, avoid tall trees and open fields, do not use wired phones.", "Lightning conductors on buildings protect them."]),
    ]),
    ch("Heat", [
      tx(short("Name the three ways heat is transferred.", ["Conduction — through solids.", "Convection — through liquids and gases.", "Radiation — without a medium (from the sun)."], "basic")),
      mcq("Sea breeze blows during the …", ["Night", "Day", "Winter only", "Never"], 1, ["Land heats faster by day; cool air from sea flows to land."]),
      short("Why are cooking utensils made of metal with plastic handles?", ["Metal conducts heat to cook food.", "Plastic is a bad conductor and protects the hand."]),
      long("Why do we wear light-coloured clothes in summer and woollens in winter?", ["Light colours reflect most heat → keep us cool.", "Wool traps air, which is a bad conductor, so body heat is not lost.", "Dark colours absorb more heat."]),
    ]),
    ch("Disaster Management", [
      tx(short("What is a landslide? Name its causes.", ["Sudden falling of rocks and soil down a slope.", "Causes: heavy rain, deforestation, earthquakes, construction."], "basic")),
      mcq("Which is an emergency number in India?", ["108", "500", "900", "411"], 0, ["108 is the ambulance/emergency number (112 is the all-in-one number)."]),
      short("What precautions should be taken during a fire?", ["Raise the alarm, call 101.", "Crawl under smoke; cover nose with wet cloth.", "Do not use lifts.", "Stop-drop-roll if clothes catch fire."]),
      long("What is first aid? Explain first aid for a burn and a fracture.", ["First aid is immediate care before medical help.", "Burn: pour cool water for several minutes, cover loosely, do not burst blisters.", "Fracture: do not move the part, support with a splint, take to hospital."]),
    ]),
    ch("Cell Structure and Micro-organisms", [
      tx(short("Who discovered the cell and how?", ["Robert Hooke in 1665 observed cork slices under a microscope.", "He saw small box-like compartments and named them cells."], "basic")),
      mcq("Which is present in plant cells but not in animal cells?", ["Nucleus", "Cell wall", "Cell membrane", "Cytoplasm"], 1, ["Plant cells have a cell wall and chloroplasts."]),
      short("Write the functions of the nucleus and cell membrane.", ["Nucleus controls all cell activities and carries hereditary material.", "Cell membrane controls what enters and leaves the cell."]),
      long("Write the useful and harmful effects of micro-organisms.", ["Useful: curd (lactobacillus), bread (yeast), medicines (antibiotics), decomposition, nitrogen fixation.", "Harmful: diseases (cholera, typhoid, malaria), food spoilage.", "Hygiene and vaccines protect against harmful microbes."]),
    ]),
    ch("The Muscular System and Digestive System in Human Beings", [
      tx(short("Name the three types of muscles.", ["Skeletal (voluntary) muscles.", "Smooth (involuntary) muscles — stomach, intestine.", "Cardiac muscles — heart."], "basic")),
      mcq("Digestion of food is completed in the …", ["Stomach", "Small intestine", "Large intestine", "Mouth"], 1, ["Absorption and completion of digestion occur in the small intestine."]),
      short("Write the role of saliva in digestion.", ["Moistens food for swallowing.", "Contains an enzyme that begins digesting starch into sugar."]),
      long("Trace the path of food through the alimentary canal.", ["Mouth → oesophagus (food pipe) → stomach → small intestine → large intestine → anus.", "Liver (bile) and pancreas (juices) help digestion in the small intestine.", "Water is absorbed in the large intestine."]),
    ]),
    ch("Changes — Physical and Chemical", [
      tx(short("Classify: melting of ice, rusting of iron, burning of paper, dissolving sugar.", ["Physical: melting of ice, dissolving sugar.", "Chemical: rusting of iron, burning of paper."], "basic")),
      mcq("Which is a chemical change?", ["Tearing paper", "Cooking food", "Freezing water", "Breaking glass"], 1, ["Cooking forms new substances that cannot be reversed."]),
      short("How can rusting be prevented?", ["Painting or oiling.", "Galvanising (coating with zinc).", "Keeping iron dry."]),
      long("Differentiate between physical and chemical changes with four points.", ["Physical: no new substance; usually reversible; only form/state changes; e.g. melting.", "Chemical: new substance forms; usually irreversible; composition changes; e.g. burning.", "Chemical changes often involve heat, light, gas or colour change."]),
    ]),
    ch("Elements, Compounds and Mixtures", [
      tx(short("Define element, compound and mixture with one example each.", ["Element: one kind of atom — oxygen, iron.", "Compound: two or more elements chemically combined in fixed ratio — water.", "Mixture: substances mixed in any ratio — air, salt water."], "basic")),
      mcq("The symbol of sodium is …", ["S", "So", "Na", "Sd"], 2, ["Na comes from the Latin name Natrium."]),
      short("Write the chemical formulae of water, carbon dioxide and common salt.", ["Water — H₂O.", "Carbon dioxide — CO₂.", "Common salt — NaCl."]),
      long("Write four differences between a compound and a mixture.", ["Compound: fixed proportion; mixture: any proportion.", "Compound: new properties; mixture: components keep properties.", "Compound: separated only chemically; mixture: physically.", "Compound formation involves energy change; mixture usually not."]),
    ]),
    ch("Materials we Use", [
      tx(short("Name two natural and two man-made materials.", ["Natural: wood, cotton.", "Man-made: glass, plastic, cement."], "basic")),
      mcq("Glass is made mainly from …", ["Clay", "Sand", "Wood", "Iron"], 1, ["Sand (silica) is melted with soda and lime to make glass."]),
      short("Why are copper and aluminium used to make wires?", ["They are good conductors of electricity.", "They are ductile — can be drawn into wires."]),
      long("What are metals and non-metals? Compare four properties.", ["Metals: lustrous, hard, malleable and ductile, good conductors.", "Non-metals: dull, often brittle, poor conductors.", "Metals are sonorous; non-metals are not.", "Examples: iron, copper vs sulphur, carbon."]),
    ]),
    ch("Natural Resources", [
      tx(short("What are minerals and ores?", ["Minerals: naturally occurring inorganic substances in the earth.", "Ores: minerals from which a metal can be extracted profitably."], "basic")),
      mcq("Which is a fossil fuel?", ["Wood", "Petroleum", "Biogas", "Solar energy"], 1, ["Petroleum forms from buried remains of organisms over millions of years."]),
      short("Write two uses each of iron and aluminium.", ["Iron: construction, machines, utensils.", "Aluminium: aircraft bodies, cooking foil, wires."]),
      long("Why must fossil fuels be used carefully? Suggest alternatives.", ["They are limited and non-renewable.", "Burning them causes pollution and global warming.", "Alternatives: solar, wind, hydro, biogas energy.", "Save fuel by using public transport and efficient machines."]),
    ]),
    ch("Effects of Light", [
      tx(short("What is dispersion of light?", ["Splitting of white light into seven colours.", "Seen when light passes through a prism (VIBGYOR)."], "basic")),
      mcq("A rainbow is formed due to …", ["Reflection only", "Dispersion of sunlight by water drops", "Shadows", "Diffraction by clouds"], 1, ["Raindrops act like prisms."]),
      short("Write the colours of the spectrum in order.", ["Violet, Indigo, Blue, Green, Yellow, Orange, Red (VIBGYOR)."]),
      long("Explain solar and lunar eclipses.", ["Solar eclipse: the moon comes between the sun and the earth; the moon's shadow falls on the earth (new moon day).", "Lunar eclipse: the earth comes between the sun and the moon; the earth's shadow falls on the moon (full moon night).", "Never look at a solar eclipse with naked eyes."]),
    ]),
    ch("Sound: Production of Sound", [
      tx(short("What is the frequency of a sound? Write its unit.", ["Number of vibrations per second.", "Unit: hertz (Hz)."], "basic")),
      mcq("Humans can hear sounds in the range …", ["2–200 Hz", "20–20,000 Hz", "20,000–50,000 Hz", "Any frequency"], 1, ["The audible range is about 20 Hz to 20 kHz."]),
      short("What are ultrasonic and infrasonic sounds?", ["Ultrasonic: above 20,000 Hz — used by bats, in sonography.", "Infrasonic: below 20 Hz — produced by earthquakes, elephants."]),
      long("Explain pitch and loudness.", ["Pitch depends on frequency: higher frequency → shriller sound.", "Loudness depends on amplitude: larger amplitude → louder sound.", "Loudness is measured in decibels (dB)."]),
    ]),
    ch("Properties of a Magnetic Field", [
      tx(short("What is a magnetic field?", ["The space around a magnet in which its force can be felt."], "basic")),
      mcq("Magnetic lines of force go from …", ["South to north outside the magnet", "North to south outside the magnet", "Centre outwards", "Nowhere"], 1, ["Outside a magnet, field lines go from N to S."]),
      short("Write two properties of magnetic lines of force.", ["They never intersect each other.", "They are crowded where the field is strong (near poles)."]),
      long("How does the Earth behave like a magnet?", ["The Earth has a magnetic field like a giant bar magnet.", "Its magnetic south pole is near the geographic north.", "So a compass needle's north pole points north.", "The field protects us from charged particles from the sun."]),
    ]),
    ch("In the World of Stars", [
      tx(short("What is a constellation? Name two.", ["A group of stars forming an imaginary shape in the sky.", "Examples: Saptarshi (Great Bear), Orion (Mriga)."], "basic")),
      mcq("The pole star is seen in the direction of …", ["East", "West", "North", "South"], 2, ["Dhruva (pole star) is nearly above the North Pole."]),
      short("How can we find the pole star using Saptarshi?", ["Join the two front stars of Saptarshi.", "Extend the line about five times; it reaches the pole star."]),
      long("Why do stars appear to move from east to west at night?", ["The Earth rotates from west to east.", "So the sky and stars appear to move from east to west.", "The pole star lies on the Earth's axis, so it appears stationary."]),
    ]),
  ]),
];
