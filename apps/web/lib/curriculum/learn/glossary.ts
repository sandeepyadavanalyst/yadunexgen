/**
 * Full forms and short definitions worth memorising. A chapter's Learn notes list every entry whose
 * key appears (as a whole word) in the chapter's title, questions or answers.
 */
export const GLOSSARY: [string, string, string[]?][] = [
  // Maths
  ["HCF", "Highest Common Factor"], ["LCM", "Least (Lowest) Common Multiple"], ["GCD", "Greatest Common Divisor (same as HCF)"],
  ["AP", "Arithmetic Progression — each term differs from the previous by a constant d"], ["GP", "Geometric Progression"],
  ["BPT", "Basic Proportionality Theorem (Thales): a line parallel to one side divides the other two in the same ratio"],
  ["SSS", "Side-Side-Side congruence / similarity"], ["SAS", "Side-Angle-Side congruence / similarity"], ["ASA", "Angle-Side-Angle congruence"],
  ["AAS", "Angle-Angle-Side congruence"], ["RHS", "Right angle-Hypotenuse-Side congruence (also Right-Hand Side)"], ["AA", "Angle-Angle similarity"],
  ["CPCT", "Corresponding Parts of Congruent Triangles"], ["BODMAS", "Brackets, Orders, Division, Multiplication, Addition, Subtraction"],
  ["GST", "Goods and Services Tax"], ["SIP", "Systematic Investment Plan"], ["NAV", "Net Asset Value (of a mutual fund unit)"],
  ["SI", "Simple Interest = PNR/100 (also International System of Units)"], ["CI", "Compound Interest = P(1 + R/100)ⁿ − P"],
  ["LHS", "Left-Hand Side"], ["CSA", "Curved Surface Area"], ["TSA", "Total Surface Area"],
  ["Heron's formula", "Area = √[s(s−a)(s−b)(s−c)], s = (a+b+c)/2"],
  ["Discriminant", "D = b² − 4ac: D > 0 two real roots, D = 0 equal roots, D < 0 no real roots"],
  ["Pythagoras", "In a right triangle, hypotenuse² = sum of squares of the other two sides"],
  // Science
  ["DNA", "Deoxyribonucleic Acid — carries hereditary information"], ["RNA", "Ribonucleic Acid"], ["ATP", "Adenosine Triphosphate — energy currency of the cell"],
  ["ADP", "Adenosine Diphosphate"], ["NADPH", "Nicotinamide Adenine Dinucleotide Phosphate (reduced)"], ["CNS", "Central Nervous System (brain + spinal cord)"],
  ["PNS", "Peripheral Nervous System"], ["AIDS", "Acquired Immuno-Deficiency Syndrome"], ["HIV", "Human Immunodeficiency Virus"],
  ["BCG", "Bacillus Calmette–Guérin (TB vaccine)"], ["WHO", "World Health Organization"], ["ORS", "Oral Rehydration Solution"],
  ["LPG", "Liquefied Petroleum Gas"], ["CNG", "Compressed Natural Gas"], ["PVC", "Polyvinyl Chloride"], ["CFC", "Chlorofluorocarbon — damages the ozone layer"],
  ["CFCs", "Chlorofluorocarbons — damage the ozone layer"], ["pH", "Potential of Hydrogen: below 7 acidic, 7 neutral, above 7 basic"],
  ["LED", "Light Emitting Diode"], ["MCB", "Miniature Circuit Breaker"], ["AC", "Alternating Current"], ["DC", "Direct Current"],
  ["emf", "Electromotive force"], ["EMF", "Electromotive force"], ["ISRO", "Indian Space Research Organisation"], ["NASA", "National Aeronautics and Space Administration"],
  ["GSLV", "Geosynchronous Satellite Launch Vehicle"], ["PSLV", "Polar Satellite Launch Vehicle"], ["GPS", "Global Positioning System"],
  ["SONAR", "Sound Navigation And Ranging"], ["RADAR", "Radio Detection And Ranging"], ["IUPAC", "International Union of Pure and Applied Chemistry"],
  ["STP", "Standard Temperature and Pressure (0 °C, 1 atm)"], ["GM", "Genetically Modified"], ["BOD", "Biochemical Oxygen Demand"],
  ["Ohm's law", "V = IR at constant temperature"], ["Newton", "SI unit of force: 1 N = 1 kg·m/s²"], ["Joule", "SI unit of work/energy: 1 J = 1 N·m"],
  ["Dioptre", "Unit of lens power: P = 1/f (f in metres)"], ["Photosynthesis", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (sunlight, chlorophyll)"],
  ["Chlorophyll", "Green pigment that traps light energy"], ["Mitochondria", "Powerhouse of the cell — site of aerobic respiration"],
  ["Osmosis", "Movement of water across a semi-permeable membrane from dilute to concentrated solution"],
  ["Rhizobium", "Nitrogen-fixing bacterium in root nodules of legumes"], ["Ozone", "O₃ — layer in the stratosphere absorbing UV rays"],
  ["UV", "Ultraviolet"], ["IR", "Infrared"], ["MRI", "Magnetic Resonance Imaging"], ["ECG", "Electrocardiogram"], ["PET", "Polyethylene Terephthalate"],
  // Social science
  ["UN", "United Nations"], ["UNO", "United Nations Organisation"], ["UNESCO", "United Nations Educational, Scientific and Cultural Organization"],
  ["UNICEF", "United Nations Children's Fund"], ["WTO", "World Trade Organization"], ["IMF", "International Monetary Fund"],
  ["MNC", "Multinational Corporation"], ["MNCs", "Multinational Corporations"], ["SEZ", "Special Economic Zone"], ["GDP", "Gross Domestic Product"],
  ["GNP", "Gross National Product"], ["HDI", "Human Development Index (health, education, income)"], ["PCI", "Per Capita Income"],
  ["IMR", "Infant Mortality Rate"], ["MGNREGA", "Mahatma Gandhi National Rural Employment Guarantee Act, 2005 (100 days of work)"],
  ["NREGA", "National Rural Employment Guarantee Act"], ["RBI", "Reserve Bank of India"], ["SHG", "Self-Help Group"], ["SHGs", "Self-Help Groups"],
  ["PDS", "Public Distribution System"], ["MSP", "Minimum Support Price"], ["FCI", "Food Corporation of India"], ["NGO", "Non-Governmental Organisation"],
  ["RTI", "Right to Information (Act, 2005)"], ["COPRA", "Consumer Protection Act (1986; new Act 2019)"], ["ISI", "Indian Standards Institution mark (BIS)"],
  ["BIS", "Bureau of Indian Standards"], ["FSSAI", "Food Safety and Standards Authority of India"], ["MRP", "Maximum Retail Price"],
  ["EVM", "Electronic Voting Machine"], ["VVPAT", "Voter Verifiable Paper Audit Trail"], ["NOTA", "None Of The Above"], ["EC", "Election Commission"],
  ["ECI", "Election Commission of India"], ["MP", "Member of Parliament"], ["MLA", "Member of Legislative Assembly"], ["PIL", "Public Interest Litigation"],
  ["BCE", "Before Common Era"], ["CE", "Common Era"], ["INC", "Indian National Congress (founded 1885)"], ["BJP", "Bharatiya Janata Party"],
  ["IST", "Indian Standard Time (82°30′ E, GMT + 5:30)"], ["GMT", "Greenwich Mean Time"], ["NH", "National Highway", ["sst"]], ["NHAI", "National Highways Authority of India"],
  ["IT", "Information Technology"], ["SAARC", "South Asian Association for Regional Cooperation"], ["ASEAN", "Association of Southeast Asian Nations"],
  ["UPSC", "Union Public Service Commission"], ["ASI", "Archaeological Survey of India"], ["CSR", "Corporate Social Responsibility"],
  ["MIDC", "Maharashtra Industrial Development Corporation"], ["NDRF", "National Disaster Response Force"], ["NDMA", "National Disaster Management Authority"],
  ["EEZ", "Exclusive Economic Zone"], ["IPC", "Indian Penal Code (now Bharatiya Nyaya Sanhita)"],
  ["Federalism", "Power divided between a central authority and its constituent units"], ["Satyagraha", "Gandhiji's method of truth and non-violent resistance"],
  // Computer
  ["CPU", "Central Processing Unit"], ["ALU", "Arithmetic Logic Unit"], ["RAM", "Random Access Memory"], ["ROM", "Read Only Memory"],
  ["HTML", "HyperText Markup Language"], ["URL", "Uniform Resource Locator"], ["WWW", "World Wide Web"], ["HTTP", "HyperText Transfer Protocol"],
  ["HTTPS", "HyperText Transfer Protocol Secure"], ["AI", "Artificial Intelligence"], ["OS", "Operating System"], ["LAN", "Local Area Network"],
  ["WAN", "Wide Area Network"], ["ISP", "Internet Service Provider"], ["OTP", "One-Time Password"], ["USB", "Universal Serial Bus"],
  ["GUI", "Graphical User Interface"], ["CSS", "Cascading Style Sheets"], ["IP", "Internet Protocol (also Intellectual Property)"], ["PDF", "Portable Document Format"],
  ["IoT", "Internet of Things"], ["DBMS", "Database Management System"], ["SQL", "Structured Query Language"],
  // Health / PE
  ["BMI", "Body Mass Index = weight (kg) ÷ height² (m²)"], ["RICE", "Rest, Ice, Compression, Elevation (first aid for sprains)"], ["CPR", "Cardio-Pulmonary Resuscitation"],
  ["NCC", "National Cadet Corps"], ["NSS", "National Service Scheme"], ["SAI", "Sports Authority of India"],
];

const esc = (s: string) => s.trim().replace(/[.*+?^${}()|[\]\\']/g, "\\$&");
const MATCHERS = GLOSSARY.map(([k, v, only]) => {
  const key = k.trim();
  // Abbreviations match case-sensitively; words match whatever their case.
  const caseSensitive = key === key.toUpperCase() || /[A-Z].*[A-Z]/.test(key) || key === "pH" || key === "emf" || key === "IoT";
  return { key, v, only, re: new RegExp(`(^|[^A-Za-z])${esc(key)}(?![A-Za-z])`, caseSensitive ? "" : "i") };
});

/** Glossary entries mentioned in `text`, in glossary order, without duplicates. */
export function termsIn(text: string, subject: string, max = 10): [string, string][] {
  const out: [string, string][] = [];
  const seen = new Set<string>();
  for (const { key, v, only, re } of MATCHERS) {
    if (only && !only.includes(subject)) continue;
    if (out.length >= max) break;
    // Two-letter keys clash with point names in geometry (AC, DE, AP…), so maths uses only longer ones.
    if (subject === "maths" && key.length <= 2) continue;
    if (seen.has(v) || !re.test(text)) continue;
    seen.add(v);
    out.push([key, v]);
  }
  return out;
}
