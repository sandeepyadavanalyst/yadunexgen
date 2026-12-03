import { ch, long, mcq, short, tx } from "../build";
import { mh } from "./build";

/** Maharashtra State Board Mathematics, Std 8 (Balbharati). */
export const MH_MATHS_8 = mh(8, "maths", "Mathematics — Std 8 (Balbharati)", [
  ch("Rational and Irrational Numbers", [
    tx(short("Write the decimal form of 13/5 and 2/11. State whether each is terminating or recurring.", [
      "13/5 = 2.6 → terminating.",
      "2/11 = 0.181818… = 0.‾18 → non-terminating recurring.",
    ], "basic")),
    mcq("Which of these is irrational?", ["√16", "0.75", "√2", "22/7"], 2, [
      "√16 = 4, 0.75 = 3/4 and 22/7 are rational.",
      "√2 = 1.41421… is non-terminating and non-recurring → irrational.",
    ]),
    short("Write 0.‾7 (0.777…) in p/q form.", [
      "Let x = 0.777…",
      "10x = 7.777…",
      "10x − x = 7 → 9x = 7.",
      "x = 7/9.",
    ]),
    long("Write 2.‾45 (2.4545…) in p/q form.", [
      "Let x = 2.4545…",
      "100x = 245.4545…",
      "100x − x = 245.45… − 2.45… = 243.",
      "99x = 243 → x = 243/99 = 27/11.",
    ]),
  ]),
  ch("Parallel Lines and Transversal", [
    tx(short("Line l ∥ line m and transversal n makes an angle of 70°. Find the corresponding angle and the interior angle on the same side.", [
      "Corresponding angles are equal → 70°.",
      "Interior angles on the same side are supplementary → 180° − 70° = 110°.",
    ], "basic")),
    mcq("If two parallel lines are cut by a transversal, alternate angles are …", ["Supplementary", "Equal", "Complementary", "Unequal"], 1, [
      "Property: alternate angles formed by parallel lines are equal.",
    ]),
    short("A transversal makes interior angles (3x + 10)° and (2x + 20)° on the same side of two parallel lines. Find x.", [
      "Interior angles on the same side add up to 180°.",
      "3x + 10 + 2x + 20 = 180.",
      "5x = 150 → x = 30.",
    ]),
    long("How can you test whether two lines are parallel using a transversal? Give all three tests.", [
      "Draw a transversal and measure the angles formed.",
      "If a pair of corresponding angles is equal, the lines are parallel.",
      "If a pair of alternate angles is equal, the lines are parallel.",
      "If interior angles on the same side are supplementary, the lines are parallel.",
    ]),
  ]),
  ch("Indices and Cube Root", [
    tx(short("Find the value: 16^(1/2), 125^(1/3), 81^(3/4).", [
      "16^(1/2) = √16 = 4.",
      "125^(1/3) = ∛125 = 5.",
      "81^(3/4) = (⁴√81)³ = 3³ = 27.",
    ], "basic")),
    mcq("∛216 = ?", ["4", "6", "8", "36"], 1, [
      "6 × 6 × 6 = 216.",
      "∴ ∛216 = 6.",
    ]),
    short("Find the cube root of 3375 by prime factorisation.", [
      "3375 = 3 × 3 × 3 × 5 × 5 × 5 = 3³ × 5³.",
      "∛3375 = 3 × 5 = 15.",
    ]),
    long("Simplify: (27)^(2/3) × (8)^(−1/3).", [
      "27^(2/3) = (∛27)² = 3² = 9.",
      "8^(−1/3) = 1 ÷ ∛8 = 1/2.",
      "Product = 9 × 1/2 = 9/2 = 4.5.",
    ]),
  ]),
  ch("Altitudes and Medians of a Triangle", [
    tx(short("Define altitude and median of a triangle.", [
      "Altitude: the perpendicular segment from a vertex to the opposite side (or its extension).",
      "Median: the segment joining a vertex to the midpoint of the opposite side.",
      "Every triangle has 3 altitudes and 3 medians.",
    ], "basic")),
    mcq("The point of concurrence of the medians is the …", ["Orthocentre", "Centroid", "Incentre", "Circumcentre"], 1, [
      "Medians meet at the centroid (G).",
    ]),
    short("The centroid divides each median in what ratio? If a median AD = 9 cm, find AG.", [
      "The centroid divides each median in the ratio 2 : 1 from the vertex.",
      "AG = 2/3 × 9 = 6 cm; GD = 3 cm.",
    ]),
    long("Where does the orthocentre lie in an acute, a right-angled and an obtuse-angled triangle?", [
      "Orthocentre = point where the altitudes meet.",
      "Acute triangle: inside the triangle.",
      "Right triangle: at the vertex of the right angle.",
      "Obtuse triangle: outside the triangle.",
    ]),
  ]),
  ch("Expansion Formulae", [
    tx(short("Expand: (x + 3)(x + 7).", [
      "(x + a)(x + b) = x² + (a + b)x + ab.",
      "= x² + 10x + 21.",
    ], "basic")),
    mcq("(a + b)³ = …", ["a³ + b³", "a³ + 3a²b + 3ab² + b³", "a³ + 3ab + b³", "a³ − 3a²b + 3ab² − b³"], 1, [
      "Standard identity: (a + b)³ = a³ + 3a²b + 3ab² + b³.",
    ]),
    short("Expand: (2x − 1)³.", [
      "(a − b)³ = a³ − 3a²b + 3ab² − b³ with a = 2x, b = 1.",
      "= 8x³ − 3(4x²)(1) + 3(2x)(1) − 1.",
      "= 8x³ − 12x² + 6x − 1.",
    ]),
    long("Find 101³ using the expansion formula.", [
      "101 = 100 + 1.",
      "(100 + 1)³ = 100³ + 3 × 100² × 1 + 3 × 100 × 1² + 1³.",
      "= 1000000 + 30000 + 300 + 1.",
      "= 1030301.",
    ]),
  ]),
  ch("Factorisation of Algebraic Expressions", [
    tx(short("Factorise: x² + 9x + 14.", [
      "Find two numbers with product 14 and sum 9: 7 and 2.",
      "x² + 7x + 2x + 14 = x(x + 7) + 2(x + 7).",
      "= (x + 7)(x + 2).",
    ], "basic")),
    mcq("Factors of a² − 25 are …", ["(a − 5)²", "(a + 5)(a − 5)", "(a + 25)(a − 1)", "(a − 5)(a − 5)"], 1, [
      "a² − 5² = (a + 5)(a − 5).",
    ]),
    short("Factorise: 2y² − 5y − 3.", [
      "Product a × c = 2 × (−3) = −6, sum = −5 → numbers −6 and 1.",
      "2y² − 6y + y − 3 = 2y(y − 3) + 1(y − 3).",
      "= (y − 3)(2y + 1).",
    ]),
    long("Factorise: 27x³ − 8.", [
      "a³ − b³ = (a − b)(a² + ab + b²).",
      "27x³ − 8 = (3x)³ − 2³.",
      "= (3x − 2)(9x² + 6x + 4).",
    ]),
  ]),
  ch("Variation", [
    tx(short("If x ∝ y and x = 15 when y = 5, find x when y = 12.", [
      "x = ky → 15 = 5k → k = 3.",
      "x = 3 × 12 = 36.",
    ], "basic")),
    mcq("If a ∝ 1/b, then …", ["a + b = k", "a × b = k", "a ÷ b = k", "a − b = k"], 1, [
      "Inverse variation: product is constant.",
    ]),
    short("x varies inversely as y. x = 40 when y = 16. Find x when y = 10.", [
      "xy = k → 40 × 16 = 640.",
      "x = 640 ÷ 10 = 64.",
    ]),
    long("15 workers build a wall in 48 hours. How many workers will build it in 30 hours?", [
      "Workers ∝ 1/time → workers × hours = k.",
      "k = 15 × 48 = 720.",
      "Workers = 720 ÷ 30 = 24.",
    ]),
  ]),
  ch("Quadrilateral: Constructions and Types", [
    tx(short("State any three properties of a parallelogram.", [
      "Opposite sides are equal and parallel.",
      "Opposite angles are equal.",
      "Diagonals bisect each other.",
    ], "basic")),
    mcq("Diagonals of a rhombus …", ["Are equal", "Bisect each other at right angles", "Are parallel", "Do not bisect each other"], 1, [
      "In a rhombus the diagonals are perpendicular bisectors of each other.",
    ]),
    short("In parallelogram ABCD, ∠A = 70°. Find ∠B, ∠C and ∠D.", [
      "Adjacent angles are supplementary: ∠B = 110°.",
      "Opposite angles are equal: ∠C = 70°, ∠D = 110°.",
    ]),
    long("Write the steps to construct a rectangle PQRS with PQ = 5 cm and diagonal PR = 7 cm.", [
      "Draw PQ = 5 cm.",
      "At Q draw a perpendicular ray (∠Q = 90°).",
      "With P as centre and radius 7 cm, cut the ray at R.",
      "With R as centre, radius 5 cm, and with P as centre, radius QR, draw arcs meeting at S.",
      "Join RS and PS. PQRS is the required rectangle.",
    ]),
  ]),
  ch("Discount and Commission", [
    tx(short("Marked price ₹ 800, discount 15%. Find the selling price.", [
      "Discount = 15% of 800 = ₹ 120.",
      "SP = 800 − 120 = ₹ 680.",
    ], "basic")),
    mcq("Discount is always calculated on the …", ["Cost price", "Selling price", "Marked price", "Profit"], 2, [
      "Discount is a reduction in the marked (printed) price.",
    ]),
    short("An agent gets 2% commission on selling a plot for ₹ 7,50,000. Find his commission.", [
      "Commission = 2/100 × 750000.",
      "= ₹ 15,000.",
    ]),
    long("A shopkeeper gives 10% discount and still gains 8%. If the cost price is ₹ 500, find the marked price.", [
      "SP = CP + 8% = 500 × 1.08 = ₹ 540.",
      "SP = 90% of marked price.",
      "Marked price = 540 ÷ 0.9 = ₹ 600.",
    ]),
  ]),
  ch("Division of Polynomials", [
    tx(short("Divide: (12x³ − 8x²) ÷ 4x.", [
      "12x³ ÷ 4x = 3x².",
      "−8x² ÷ 4x = −2x.",
      "Quotient = 3x² − 2x.",
    ], "basic")),
    mcq("Degree of the polynomial 5x⁴ − 3x² + 7 is …", ["2", "4", "5", "7"], 1, [
      "The highest power of x is 4.",
    ]),
    short("Divide x² + 7x + 12 by x + 3.", [
      "x² + 7x + 12 = (x + 3)(x + 4).",
      "Quotient = x + 4, remainder = 0.",
    ]),
    long("Divide 2x³ + 3x² − x + 5 by x + 2 and write the result as Dividend = Divisor × Quotient + Remainder.", [
      "2x³ ÷ x = 2x² → subtract 2x²(x + 2) = 2x³ + 4x² → left −x² − x + 5.",
      "−x² ÷ x = −x → subtract −x(x + 2) = −x² − 2x → left x + 5.",
      "x ÷ x = 1 → subtract (x + 2) → left 3.",
      "Quotient = 2x² − x + 1, remainder = 3.",
      "2x³ + 3x² − x + 5 = (x + 2)(2x² − x + 1) + 3.",
    ]),
  ]),
  ch("Statistics", [
    tx(short("Find the mean of 12, 15, 18, 20, 25.", [
      "Sum = 90, n = 5.",
      "Mean = 90 ÷ 5 = 18.",
    ], "basic")),
    mcq("In a subdivided bar diagram, each bar is divided into …", ["Equal parts always", "Parts showing components", "Two parts only", "Circles"], 1, [
      "Each bar shows a total, divided into its components.",
    ]),
    short("Explain a percentage bar diagram.", [
      "Each bar represents 100%.",
      "Each component is shown as its percentage of the total.",
      "It is used to compare proportions across groups.",
    ]),
    long("Expenditure of a family: food ₹ 6,000, rent ₹ 4,000, education ₹ 2,000, others ₹ 3,000. Find the percentage of each to draw a percentage bar.", [
      "Total = ₹ 15,000.",
      "Food = 6000/15000 × 100 = 40%.",
      "Rent = 26.67% (≈ 26.7%). Education = 13.33%. Others = 20%.",
      "Divide a 10 cm bar as 4 cm, 2.67 cm, 1.33 cm, 2 cm.",
    ]),
  ]),
  ch("Equations in One Variable", [
    tx(short("Solve: 3x − 7 = 2x + 5.", [
      "3x − 2x = 5 + 7.",
      "x = 12.",
    ], "basic")),
    mcq("Solution of x/3 + 2 = 6 is …", ["4", "8", "12", "24"], 2, [
      "x/3 = 4 → x = 12.",
    ]),
    short("Solve: 2(x − 3) = 3(x − 5).", [
      "2x − 6 = 3x − 15.",
      "−6 + 15 = 3x − 2x.",
      "x = 9.",
    ]),
    long("The sum of three consecutive even numbers is 66. Find them.", [
      "Let them be x, x + 2, x + 4.",
      "3x + 6 = 66 → 3x = 60 → x = 20.",
      "Numbers: 20, 22, 24.",
    ]),
  ]),
  ch("Congruence of Triangles", [
    tx(short("List the tests of congruence of triangles.", [
      "SAS, ASA, AAS (SAA), SSS and hypotenuse-side (for right triangles).",
    ], "basic")),
    mcq("If AB = PQ, BC = QR and AC = PR, then △ABC ≅ △PQR by …", ["SAS", "ASA", "SSS", "RHS"], 2, [
      "All three pairs of sides are equal → SSS.",
    ]),
    short("In △ABC and △DEF, AB = DE, ∠A = ∠D, AC = DF. Which test applies and what follows?", [
      "Two sides and the included angle are equal → SAS.",
      "∴ △ABC ≅ △DEF, so BC = EF, ∠B = ∠E, ∠C = ∠F.",
    ]),
    long("In isosceles △ABC, AB = AC and AD is the bisector of ∠A meeting BC at D. Show that BD = DC.", [
      "In △ABD and △ACD: AB = AC (given).",
      "∠BAD = ∠CAD (AD bisects ∠A).",
      "AD = AD (common).",
      "△ABD ≅ △ACD by SAS.",
      "∴ BD = DC (corresponding parts of congruent triangles).",
    ]),
  ]),
  ch("Compound Interest", [
    tx(short("Find the amount on ₹ 10,000 at 10 p.c.p.a. compound interest for 2 years.", [
      "A = P(1 + R/100)ᴺ.",
      "= 10000 × (1.1)² = 10000 × 1.21 = ₹ 12,100.",
    ], "basic")),
    mcq("For the first year, compound interest and simple interest are …", ["Different", "Equal", "CI double", "SI double"], 1, [
      "In the first year interest is on the same principal in both cases.",
    ]),
    short("Find the compound interest on ₹ 8,000 at 5 p.c.p.a. for 2 years.", [
      "A = 8000 × (1.05)² = 8000 × 1.1025 = ₹ 8,820.",
      "CI = 8820 − 8000 = ₹ 820.",
    ]),
    long("The population of a town is 50,000 and grows at 4% per year. Find the population after 2 years.", [
      "Use A = P(1 + R/100)ᴺ.",
      "= 50000 × (1.04)².",
      "= 50000 × 1.0816 = 54,080.",
    ]),
  ]),
  ch("Area", [
    tx(short("Find the area of a trapezium with parallel sides 10 cm and 6 cm and height 5 cm.", [
      "Area = ½ × (sum of parallel sides) × height.",
      "= ½ × 16 × 5 = 40 cm².",
    ], "basic")),
    mcq("Heron's formula gives the area of a triangle using …", ["Two sides and angle", "Three sides", "Base and height", "Perimeter only"], 1, [
      "Area = √(s(s − a)(s − b)(s − c)), s = semi-perimeter.",
    ]),
    short("Find the area of a triangle with sides 13, 14, 15 cm.", [
      "s = (13 + 14 + 15)/2 = 21.",
      "Area = √(21 × 8 × 7 × 6) = √7056.",
      "= 84 cm².",
    ]),
    long("Find the area of a circular ring between circles of radii 14 cm and 7 cm. (π = 22/7)", [
      "Area = π(R² − r²).",
      "= 22/7 × (196 − 49) = 22/7 × 147.",
      "= 22 × 21 = 462 cm².",
    ]),
  ]),
  ch("Surface Area and Volume", [
    tx(short("Find the volume of a cuboid 10 cm × 6 cm × 4 cm.", [
      "V = l × b × h = 10 × 6 × 4 = 240 cm³.",
    ], "basic")),
    mcq("Volume of a cylinder is …", ["2πrh", "πr²h", "πr² + h", "4πr²"], 1, [
      "Area of base (πr²) × height (h).",
    ]),
    short("Find the total surface area of a cube of side 5 cm.", [
      "TSA = 6a² = 6 × 25 = 150 cm².",
    ]),
    long("A cylindrical tank has radius 1.4 m and height 2 m. How many litres of water can it hold? (1 m³ = 1000 L)", [
      "V = πr²h = 22/7 × 1.4 × 1.4 × 2.",
      "= 22 × 0.2 × 1.4 × 2 = 12.32 m³.",
      "= 12320 litres.",
    ]),
  ]),
  ch("Circle: Chord and Arc", [
    tx(short("A chord of length 16 cm is drawn in a circle of radius 10 cm. Find its distance from the centre.", [
      "The perpendicular from the centre bisects the chord: half chord = 8 cm.",
      "Distance² = 10² − 8² = 36.",
      "Distance = 6 cm.",
    ], "basic")),
    mcq("The perpendicular from the centre to a chord …", ["Doubles the chord", "Bisects the chord", "Is parallel to it", "Is a tangent"], 1, [
      "Property: it bisects the chord.",
    ]),
    short("Two chords of a circle are equal. What can you say about their distance from the centre?", [
      "Equal chords are equidistant from the centre.",
      "Conversely, chords equidistant from the centre are equal.",
    ]),
    long("Explain the terms minor arc, major arc and semicircle with measures.", [
      "Minor arc: the smaller arc cut off by a chord; its measure equals the central angle (< 180°).",
      "Major arc: the larger arc; its measure = 360° − measure of minor arc.",
      "Semicircle: arc cut off by a diameter; measure = 180°.",
    ]),
  ]),
]);
