import { ch, long, mcq, part, short, tx } from "../build";
import { mh } from "./build";

/** Maharashtra State Board Mathematics, Std 9–10: Part 1 (Algebra) and Part 2 (Geometry). */
export const MH_MATHS_9_10 = [
  mh(9, "maths", "Mathematics Part 1 (Algebra) and Part 2 (Geometry) — Std 9 (Balbharati)", [
    ...part("Part 1 — Algebra", [
      ch("Sets", [
        tx(short("Write the set A = {x | x is a prime number less than 15} in roster form and find n(A).", [
          "Primes less than 15: 2, 3, 5, 7, 11, 13.",
          "A = {2, 3, 5, 7, 11, 13}.",
          "n(A) = 6.",
        ], "basic")),
        mcq("If A = {1, 2, 3} and B = {2, 3, 4}, then A ∩ B = ?", ["{1, 4}", "{2, 3}", "{1, 2, 3, 4}", "∅"], 1, [
          "Intersection = elements common to both: 2 and 3.",
        ]),
        short("If n(A) = 15, n(B) = 12, n(A ∩ B) = 5, find n(A ∪ B).", [
          "n(A ∪ B) = n(A) + n(B) − n(A ∩ B).",
          "= 15 + 12 − 5 = 22.",
        ]),
        long("In a class of 50, 30 like cricket, 25 like football and 10 like both. How many like neither?", [
          "n(C ∪ F) = 30 + 25 − 10 = 45.",
          "Neither = 50 − 45 = 5.",
          "A Venn diagram shows 20 only cricket, 15 only football, 10 both, 5 outside.",
        ]),
      ]),
      ch("Real Numbers", [
        tx(short("Rationalise the denominator: 1/(√5 − √3).", [
          "Multiply by the conjugate (√5 + √3)/(√5 + √3).",
          "= (√5 + √3)/(5 − 3).",
          "= (√5 + √3)/2.",
        ], "basic")),
        mcq("|−7| = ?", ["−7", "7", "0", "49"], 1, [
          "Absolute value is the distance from 0, always non-negative.",
        ]),
        short("Simplify: 5√3 + 2√27 − √12.", [
          "√27 = 3√3, √12 = 2√3.",
          "5√3 + 6√3 − 2√3 = 9√3.",
        ]),
        long("Find two irrational numbers between 2 and 3 and explain why √(2) × √(8) is rational.", [
          "√5 and √7 lie between 2 (=√4) and 3 (=√9) and are irrational.",
          "√2 × √8 = √16 = 4, which is rational.",
          "So the product of two irrationals can be rational.",
        ]),
      ]),
      ch("Polynomials", [
        tx(short("Use the remainder theorem to find the remainder when x³ − 2x + 5 is divided by x − 2.", [
          "Remainder = p(2).",
          "= 8 − 4 + 5 = 9.",
        ], "basic")),
        mcq("Degree of 7 (a constant polynomial) is …", ["1", "0", "7", "Not defined"], 1, [
          "7 = 7x⁰ → degree 0.",
        ]),
        short("Is (x + 1) a factor of x³ + 3x² + 3x + 1?", [
          "p(−1) = −1 + 3 − 3 + 1 = 0.",
          "By the factor theorem, (x + 1) is a factor.",
        ]),
        long("If (x − 2) is a factor of x³ − kx + 6, find k.", [
          "p(2) = 0.",
          "8 − 2k + 6 = 0.",
          "2k = 14 → k = 7.",
        ]),
      ]),
      ch("Ratio and Proportion", [
        tx(short("If a : b = 3 : 4, find (5a − b) : (a + 2b).", [
          "Let a = 3k, b = 4k.",
          "5a − b = 15k − 4k = 11k; a + 2b = 3k + 8k = 11k.",
          "Ratio = 11k : 11k = 1 : 1.",
        ], "basic")),
        mcq("The fourth proportional to 2, 5, 6 is …", ["10", "12", "15", "18"], 2, [
          "2 : 5 = 6 : x → 2x = 30 → x = 15.",
        ]),
        short("Find the mean proportional of 4 and 25.", [
          "Mean proportional = √(4 × 25) = √100 = 10.",
        ]),
        long("If a/b = c/d, prove that (a + b)/b = (c + d)/d (componendo).", [
          "Let a/b = c/d = k, so a = bk, c = dk.",
          "(a + b)/b = (bk + b)/b = k + 1.",
          "(c + d)/d = (dk + d)/d = k + 1.",
          "∴ (a + b)/b = (c + d)/d.",
        ]),
      ]),
      ch("Linear Equations in Two Variables", [
        tx(short("Solve by elimination: x + y = 10, x − y = 2.", [
          "Add: 2x = 12 → x = 6.",
          "y = 10 − 6 = 4.",
          "(x, y) = (6, 4).",
        ], "basic")),
        mcq("Which pair satisfies 2x + y = 7?", ["(1, 4)", "(2, 3)", "(3, 2)", "(0, 6)"], 1, [
          "2(2) + 3 = 7 ✓.",
        ]),
        short("Solve by substitution: y = 2x − 1, 3x + y = 9.", [
          "3x + 2x − 1 = 9 → 5x = 10 → x = 2.",
          "y = 3.",
        ]),
        long("The sum of a two-digit number and the number formed by reversing its digits is 99. The difference of the digits is 3. Find the number (tens digit larger).", [
          "Let tens digit x, units y: (10x + y) + (10y + x) = 99 → x + y = 9.",
          "x − y = 3.",
          "Adding: 2x = 12 → x = 6, y = 3.",
          "Number = 63.",
        ]),
      ]),
      ch("Financial Planning", [
        tx(short("Mr Patil's annual income is ₹ 6,00,000. He saves 20%. How much does he save per year and per month?", [
          "Savings = 20% of 600000 = ₹ 1,20,000 per year.",
          "Per month = 120000 ÷ 12 = ₹ 10,000.",
        ], "basic")),
        mcq("PAN stands for …", ["Personal Account Number", "Permanent Account Number", "Public Account Number", "Primary Account Number"], 1, [
          "PAN = Permanent Account Number, issued by the Income Tax Department.",
        ]),
        short("Why is a budget important for a family?", [
          "It compares expected income with planned expenditure.",
          "It avoids overspending and debt.",
          "It plans savings and investment for future needs.",
        ]),
        long("Explain three ways of investing savings and one advantage of each.", [
          "Bank fixed deposit: safe, fixed interest.",
          "Post-office schemes (PPF, NSC): government-backed and tax benefits.",
          "Mutual funds/shares: possibility of higher returns over long periods (with risk).",
        ]),
      ]),
      ch("Statistics", [
        tx(short("Classify the data into primary and secondary: (i) data collected by you from classmates, (ii) census figures from a website.", [
          "(i) Collected first-hand → primary data.",
          "(ii) Collected by someone else and used by you → secondary data.",
        ], "basic")),
        mcq("Class 10–20: its class mark is …", ["10", "15", "20", "30"], 1, [
          "Class mark = (10 + 20)/2 = 15.",
        ]),
        short("Find the mean of: x = 2, 4, 6, 8 with f = 3, 5, 4, 3.", [
          "Σf = 15; Σfx = 6 + 20 + 24 + 24 = 74.",
          "Mean = 74 ÷ 15 ≈ 4.93.",
        ]),
        long("Find the median of 21, 25, 18, 30, 27, 23.", [
          "Arrange: 18, 21, 23, 25, 27, 30.",
          "n = 6 (even): median = average of 3rd and 4th values.",
          "= (23 + 25)/2 = 24.",
        ]),
      ]),
    ]),
    ...part("Part 2 — Geometry", [
      ch("Basic Concepts in Geometry", [
        tx(short("On a number line, points A and B have co-ordinates −3 and 5. Find d(A, B).", [
          "d(A, B) = |5 − (−3)| = 8.",
        ], "basic")),
        mcq("The converse of 'If a triangle is equilateral, its angles are equal' is …", [
          "If angles are equal, the triangle is equilateral",
          "If a triangle is not equilateral, angles are unequal",
          "Equilateral triangles have 60° angles",
          "None",
        ], 0, ["Swap the antecedent and consequent."]),
        short("Points P, Q, R have co-ordinates −2, 1, 4. Which point is between the other two?", [
          "d(P, Q) = 3, d(Q, R) = 3, d(P, R) = 6.",
          "d(P, Q) + d(Q, R) = d(P, R).",
          "∴ Q is between P and R (Q is the midpoint).",
        ]),
        long("Write the steps of a proof: theorem, given, to prove, proof. Illustrate with 'vertically opposite angles are equal'.", [
          "Given: lines AB and CD intersect at O.",
          "To prove: ∠AOC = ∠BOD.",
          "Proof: ∠AOC + ∠AOD = 180° (linear pair), ∠AOD + ∠BOD = 180° (linear pair).",
          "∴ ∠AOC = ∠BOD.",
        ]),
      ]),
      ch("Parallel Lines", [
        tx(short("Two parallel lines are cut by a transversal; one interior angle is 75°. Find the other interior angle on the same side.", [
          "Interior angles on the same side are supplementary.",
          "180° − 75° = 105°.",
        ], "basic")),
        mcq("If two lines are each parallel to a third line, they are …", ["Perpendicular", "Parallel to each other", "Intersecting", "Skew"], 1, [
          "Lines parallel to the same line are parallel to each other.",
        ]),
        short("Find the angle between the bisectors of interior angles on the same side of a transversal cutting two parallel lines.", [
          "The interior angles add to 180°.",
          "Halves add to 90°.",
          "In the triangle formed, third angle = 180° − 90° = 90°.",
        ]),
        long("Prove that the sum of the angles of a triangle is 180° using a parallel line.", [
          "Through A draw line l ∥ BC.",
          "Alternate angles: ∠1 = ∠B and ∠2 = ∠C.",
          "∠1 + ∠BAC + ∠2 = 180° (angles on line l).",
          "∴ ∠B + ∠A + ∠C = 180°.",
        ]),
      ]),
      ch("Triangles", [
        tx(short("In △ABC, ∠A = 50°, ∠B = 60°. Find the exterior angle at C.", [
          "Exterior angle = sum of remote interior angles.",
          "= 50° + 60° = 110°.",
        ], "basic")),
        mcq("In a right triangle the median on the hypotenuse is …", ["Equal to hypotenuse", "Half the hypotenuse", "Twice the hypotenuse", "Unrelated"], 1, [
          "It joins the right angle to the midpoint of the hypotenuse, which is the circumcentre.",
        ]),
        short("In a 30°–60°–90° triangle, the hypotenuse is 12 cm. Find the other sides.", [
          "Side opposite 30° = ½ × 12 = 6 cm.",
          "Side opposite 60° = (√3/2) × 12 = 6√3 cm.",
        ]),
        long("State and use the angle bisector theorem: in △PQR, PS bisects ∠P, PQ = 6, PR = 8, QR = 7. Find QS.", [
          "QS/SR = PQ/PR = 6/8 = 3/4.",
          "QS = 3/7 × 7 = 3.",
          "SR = 4.",
        ]),
      ]),
      ch("Constructions of Triangles", [
        tx(short("Write the steps to construct △ABC with BC = 7 cm, ∠B = 75° and AB + AC = 13 cm.", [
          "Draw BC = 7 cm; at B draw ray BX with ∠XBC = 75°.",
          "On BX mark D with BD = 13 cm.",
          "Join DC; draw the perpendicular bisector of DC meeting BD at A.",
          "Join AC. △ABC is required (AD = AC).",
        ], "basic")),
        mcq("A triangle cannot be constructed if …", ["Sum of two sides > third", "Sum of two sides < third", "Angles sum 180°", "One angle is 90°"], 1, [
          "The triangle inequality must hold.",
        ]),
        short("Why do we draw the perpendicular bisector of DC in the 'sum of two sides' construction?", [
          "Any point on it is equidistant from D and C.",
          "So the point A on BD satisfies AD = AC.",
          "Then AB + AC = AB + AD = BD = given sum.",
        ]),
        long("Construct △PQR with QR = 6 cm, ∠Q = 60° and PQ − PR = 2 cm — write the steps.", [
          "Draw QR = 6 cm; at Q draw ray QX with ∠XQR = 60°.",
          "On QX mark S with QS = 2 cm.",
          "Join SR; draw its perpendicular bisector meeting QX at P.",
          "Join PR. Then PS = PR, so PQ − PR = QS = 2 cm.",
        ]),
      ]),
      ch("Quadrilaterals", [
        tx(short("In parallelogram PQRS, ∠P = 2∠Q. Find all angles.", [
          "∠P + ∠Q = 180° → 3∠Q = 180° → ∠Q = 60°.",
          "∠P = 120°, ∠R = 120°, ∠S = 60°.",
        ], "basic")),
        mcq("A quadrilateral whose diagonals bisect each other is a …", ["Trapezium", "Kite", "Parallelogram", "Any quadrilateral"], 2, [
          "Test for a parallelogram: diagonals bisect each other.",
        ]),
        short("State the midpoint theorem.", [
          "The segment joining the midpoints of two sides of a triangle is parallel to the third side.",
          "Its length is half the third side.",
        ]),
        long("In △ABC, D and E are midpoints of AB and AC; BC = 14 cm. Find DE and give the reason.", [
          "By the midpoint theorem DE ∥ BC.",
          "DE = ½ × BC = 7 cm.",
        ]),
      ]),
      ch("Circle", [
        tx(short("Radius 5 cm, chord 8 cm. Find the distance of the chord from the centre.", [
          "Half chord = 4 cm.",
          "Distance = √(25 − 16) = 3 cm.",
        ], "basic")),
        mcq("The circumcentre of a triangle is the point of concurrence of the …", ["Medians", "Angle bisectors", "Perpendicular bisectors of sides", "Altitudes"], 2, [
          "It is equidistant from all three vertices.",
        ]),
        short("Two chords AB and CD are equidistant from the centre and AB = 10 cm. Find CD.", [
          "Chords equidistant from the centre are equal.",
          "CD = 10 cm.",
        ]),
        long("Prove: the perpendicular from the centre of a circle to a chord bisects the chord.", [
          "Let OM ⊥ AB at M. Join OA and OB.",
          "In △OMA and △OMB: OA = OB (radii), OM common, ∠OMA = ∠OMB = 90°.",
          "△OMA ≅ △OMB (hypotenuse–side).",
          "∴ AM = BM.",
        ]),
      ]),
      ch("Co-ordinate Geometry", [
        tx(short("In which quadrant or on which axis do (−3, 4), (5, −2), (0, 7) lie?", [
          "(−3, 4): x < 0, y > 0 → Quadrant II.",
          "(5, −2): Quadrant IV.",
          "(0, 7): on the Y-axis.",
        ], "basic")),
        mcq("The equation of the X-axis is …", ["x = 0", "y = 0", "x = y", "y = 1"], 1, [
          "Every point on the X-axis has y-co-ordinate 0.",
        ]),
        short("Write the equation of the line parallel to the Y-axis through (−4, 3).", [
          "Lines parallel to the Y-axis are x = constant.",
          "x = −4.",
        ]),
        long("Plot A(2, 3), B(−2, 3), C(−2, −1), D(2, −1). What figure is ABCD? Find its area.", [
          "AB = 4 (horizontal), BC = 4 (vertical), all angles right.",
          "ABCD is a square of side 4.",
          "Area = 16 sq. units.",
        ]),
      ]),
      ch("Trigonometry", [
        tx(short("In right △ABC, ∠B = 90°, AB = 3, BC = 4, AC = 5. Find sin C, cos C, tan C.", [
          "sin C = opposite/hypotenuse = AB/AC = 3/5.",
          "cos C = BC/AC = 4/5.",
          "tan C = AB/BC = 3/4.",
        ], "basic")),
        mcq("sin 30° = ?", ["1/2", "√3/2", "1", "1/√2"], 0, ["Standard value: sin 30° = 1/2."]),
        short("Find the value: 2 sin 30° + 3 tan 45°.", [
          "sin 30° = 1/2, tan 45° = 1.",
          "2 × 1/2 + 3 × 1 = 1 + 3 = 4.",
        ]),
        long("If sin θ = 7/25, find cos θ and tan θ (θ acute).", [
          "sin²θ + cos²θ = 1 → cos²θ = 1 − 49/625 = 576/625.",
          "cos θ = 24/25.",
          "tan θ = sin θ/cos θ = 7/24.",
        ]),
      ]),
      ch("Surface Area and Volume", [
        tx(short("Find the volume of a cone of radius 3 cm and height 7 cm. (π = 22/7)", [
          "V = ⅓πr²h = ⅓ × 22/7 × 9 × 7.",
          "= 66 cm³.",
        ], "basic")),
        mcq("Surface area of a sphere = …", ["2πr²", "3πr²", "4πr²", "πr²"], 2, ["Standard formula 4πr²."]),
        short("Find the slant height of a cone with radius 6 cm and height 8 cm.", [
          "l = √(r² + h²) = √(36 + 64) = 10 cm.",
        ]),
        long("A hemispherical bowl has inner radius 10.5 cm. How much water (in litres) can it hold? (π = 22/7)", [
          "V = ⅔πr³ = ⅔ × 22/7 × 10.5³.",
          "10.5³ = 1157.625.",
          "V = ⅔ × 22/7 × 1157.625 = 2425.5 cm³.",
          "≈ 2.43 litres.",
        ]),
      ]),
    ]),
  ]),

  mh(10, "maths", "Mathematics Part 1 (Algebra) and Part 2 (Geometry) — Std 10 (Balbharati)", [
    ...part("Part 1 — Algebra", [
      ch("Linear Equations in Two Variables", [
        tx(short("Solve by Cramer's rule: 3x − 4y = 10, 4x + 3y = 5.", [
          "D = |3 −4; 4 3| = 9 + 16 = 25.",
          "Dx = |10 −4; 5 3| = 30 + 20 = 50.",
          "Dy = |3 10; 4 5| = 15 − 40 = −25.",
          "x = 50/25 = 2, y = −25/25 = −1.",
        ], "basic")),
        mcq("The value of the determinant |5 3; −7 −4| is …", ["−1", "1", "41", "−41"], 1, [
          "5 × (−4) − 3 × (−7) = −20 + 21 = 1.",
        ]),
        short("Solve graphically or algebraically: x + y = 6, x − y = 4.", [
          "Adding: 2x = 10 → x = 5.",
          "y = 1.",
          "The lines meet at (5, 1).",
        ]),
        long("A two-digit number is 3 more than 4 times the sum of its digits. If 18 is added, the digits are reversed. Find the number.", [
          "Let tens x, units y: 10x + y = 4(x + y) + 3 → 6x − 3y = 3 → 2x − y = 1.",
          "10x + y + 18 = 10y + x → 9x − 9y = −18 → x − y = −2.",
          "Subtracting: x = 3, y = 5.",
          "Number = 35.",
        ]),
      ]),
      ch("Quadratic Equations", [
        tx(short("Solve by factorisation: x² − 15x + 54 = 0.", [
          "Numbers with product 54 and sum −15: −6 and −9.",
          "(x − 6)(x − 9) = 0.",
          "x = 6 or x = 9.",
        ], "basic")),
        mcq("The discriminant of x² + 4x + 4 = 0 is …", ["0", "4", "8", "16"], 0, [
          "b² − 4ac = 16 − 16 = 0 → equal real roots.",
        ]),
        short("Solve using the formula: x² + 10x + 2 = 0.", [
          "x = [−10 ± √(100 − 8)]/2 = [−10 ± √92]/2.",
          "√92 = 2√23.",
          "x = −5 ± √23.",
        ]),
        long("Form the quadratic equation whose roots are 2 and −5, and check the relation between roots and coefficients.", [
          "x² − (α + β)x + αβ = 0.",
          "α + β = −3, αβ = −10.",
          "x² + 3x − 10 = 0.",
          "Check: sum = −b/a = −3 ✓, product = c/a = −10 ✓.",
        ]),
      ]),
      ch("Arithmetic Progression", [
        tx(short("Find the 20th term of the A.P. 3, 7, 11, …", [
          "a = 3, d = 4.",
          "t₂₀ = a + 19d = 3 + 76 = 79.",
        ], "basic")),
        mcq("Which is an A.P.?", ["1, 4, 9, 16", "2, 5, 8, 11", "1, 2, 4, 8", "1, 3, 6, 10"], 1, [
          "Common difference 3 throughout.",
        ]),
        short("Find the sum of the first 25 natural numbers.", [
          "Sₙ = n(n + 1)/2 = 25 × 26/2 = 325.",
        ]),
        long("How many terms of the A.P. 24, 21, 18, … give a sum of 78?", [
          "a = 24, d = −3. Sₙ = n/2[48 + (n − 1)(−3)] = 78.",
          "n(51 − 3n) = 156 → 3n² − 51n + 156 = 0 → n² − 17n + 52 = 0.",
          "(n − 4)(n − 13) = 0 → n = 4 or 13.",
          "Both work: the terms after the 4th include negatives that cancel.",
        ]),
      ]),
      ch("Financial Planning", [
        tx(short("Write the full forms: GST, CGST, SGST, IGST.", [
          "GST — Goods and Services Tax.",
          "CGST — Central Goods and Services Tax.",
          "SGST — State Goods and Services Tax.",
          "IGST — Integrated Goods and Services Tax (inter-state supply).",
        ], "basic")),
        mcq("Within a state, GST of 18% is split as …", ["18% CGST", "9% CGST + 9% SGST", "18% IGST", "6% + 12%"], 1, [
          "Intra-state supply: GST is shared equally between Centre and State.",
        ]),
        short("Taxable value ₹ 1,200, GST 12%. Find CGST, SGST and the total bill.", [
          "GST = 12% of 1200 = ₹ 144.",
          "CGST = SGST = ₹ 72.",
          "Total = 1200 + 144 = ₹ 1,344.",
        ]),
        long("Market value of a share is ₹ 250, brokerage 0.2%, GST 18% on brokerage. Find the cost of 100 shares.", [
          "Value = 100 × 250 = ₹ 25,000.",
          "Brokerage = 0.2% of 25000 = ₹ 50.",
          "GST on brokerage = 18% of 50 = ₹ 9.",
          "Total cost = 25000 + 50 + 9 = ₹ 25,059.",
        ]),
      ]),
      ch("Probability", [
        tx(short("Two coins are tossed. Write the sample space and P(at least one head).", [
          "S = {HH, HT, TH, TT}, n(S) = 4.",
          "At least one head: {HH, HT, TH} → 3.",
          "P = 3/4.",
        ], "basic")),
        mcq("Probability of an impossible event is …", ["0", "1", "1/2", "−1"], 0, ["An event that cannot occur has probability 0."]),
        short("A die is thrown. Find P(prime number).", [
          "Primes on a die: 2, 3, 5 → 3 outcomes.",
          "P = 3/6 = 1/2.",
        ]),
        long("A bag has 5 red, 4 blue and 3 green balls. One is drawn at random. Find P(not blue) and P(red or green).", [
          "n(S) = 12.",
          "P(blue) = 4/12 → P(not blue) = 8/12 = 2/3.",
          "Red or green = 5 + 3 = 8 → 8/12 = 2/3.",
        ]),
      ]),
      ch("Statistics", [
        tx(short("Find the mean by direct method: classes 0–10, 10–20, 20–30 with f = 4, 6, 10.", [
          "Class marks: 5, 15, 25.",
          "Σfx = 20 + 90 + 250 = 360; Σf = 20.",
          "Mean = 360 ÷ 20 = 18.",
        ], "basic")),
        mcq("Formula for median of grouped data uses …", ["L + [(n/2 − cf)/f] × h", "L + [(f1 − f0)/(2f1 − f0 − f2)] × h", "Σfx/Σf", "n/2"], 0, [
          "Median = L + [(n/2 − cf)/f] × h.",
        ]),
        short("In a pie diagram, total = 360°. If food is 25% of expenses, what is its central angle?", [
          "Angle = 25/100 × 360° = 90°.",
        ]),
        long("Find the mode: classes 0–10, 10–20, 20–30, 30–40 with f = 5, 8, 12, 7.", [
          "Modal class 20–30: L = 20, f1 = 12, f0 = 8, f2 = 7, h = 10.",
          "Mode = L + [(f1 − f0)/(2f1 − f0 − f2)] × h.",
          "= 20 + [4/(24 − 15)] × 10 = 20 + 40/9.",
          "≈ 24.44.",
        ]),
      ]),
    ]),
    ...part("Part 2 — Geometry", [
      ch("Similarity", [
        tx(short("Base of two triangles are 9 and 10 with equal heights. Find the ratio of their areas.", [
          "Triangles with equal heights: area ratio = base ratio.",
          "= 9 : 10.",
        ], "basic")),
        mcq("Ratio of areas of two similar triangles equals the ratio of …", ["Their sides", "Squares of corresponding sides", "Their perimeters", "Cubes of sides"], 1, [
          "Theorem of areas of similar triangles.",
        ]),
        short("State the basic proportionality theorem (BPT).", [
          "If a line parallel to a side of a triangle cuts the other two sides, it divides them in the same ratio.",
          "In △ABC, if DE ∥ BC, then AD/DB = AE/EC.",
        ]),
        long("△ABC ~ △PQR, A(△ABC) = 81, A(△PQR) = 121, BC = 6.3. Find QR.", [
          "A(ABC)/A(PQR) = BC²/QR².",
          "81/121 = 6.3²/QR² → 9/11 = 6.3/QR.",
          "QR = 6.3 × 11 ÷ 9 = 7.7.",
        ]),
      ]),
      ch("Pythagoras Theorem", [
        tx(short("Find the diagonal of a square of side 10 cm.", [
          "d = √(10² + 10²) = 10√2 cm.",
        ], "basic")),
        mcq("In a 45°–45°–90° triangle with hypotenuse 6√2, each side is …", ["3", "6", "6√2", "12"], 1, [
          "Sides = hypotenuse/√2 = 6.",
        ]),
        short("State Apollonius' theorem.", [
          "In △ABC, if M is the midpoint of BC,",
          "AB² + AC² = 2AM² + 2BM².",
        ]),
        long("In △PQR, seg PM is a median, PM = 9, PQ² + PR² = 290. Find QR.", [
          "By Apollonius: PQ² + PR² = 2PM² + 2QM².",
          "290 = 2 × 81 + 2QM² → 2QM² = 128 → QM = 8.",
          "QR = 2 × 8 = 16.",
        ]),
      ]),
      ch("Circle", [
        tx(short("A tangent from a point 13 cm from the centre touches a circle of radius 5 cm. Find the tangent length.", [
          "Radius ⊥ tangent at the point of contact.",
          "Length = √(13² − 5²) = 12 cm.",
        ], "basic")),
        mcq("The angle inscribed in a semicircle is …", ["Acute", "Right", "Obtuse", "Straight"], 1, [
          "Inscribed angle = ½ × 180° = 90°.",
        ]),
        short("An inscribed angle intercepts an arc of 140°. Find the angle.", [
          "Inscribed angle = ½ × measure of intercepted arc.",
          "= 70°.",
        ]),
        long("ABCD is a cyclic quadrilateral with ∠A = 2x + 10 and ∠C = 3x − 5 (degrees). Find x and the angles.", [
          "Opposite angles of a cyclic quadrilateral are supplementary.",
          "2x + 10 + 3x − 5 = 180 → 5x = 175 → x = 35.",
          "∠A = 80°, ∠C = 100°.",
        ]),
      ]),
      ch("Geometric Constructions", [
        tx(short("Write the steps to draw a tangent to a circle at a point P on it (using the centre).", [
          "Draw a circle with centre O and take P on it.",
          "Draw ray OP.",
          "At P draw line l ⊥ OP.",
          "l is the tangent at P.",
        ], "basic")),
        mcq("How many tangents can be drawn to a circle from an external point?", ["1", "2", "3", "Infinite"], 1, [
          "Exactly two, and they are equal in length.",
        ]),
        short("To construct a triangle similar to a given one with ratio 3 : 5, what does '3 : 5' mean?", [
          "Each side of the new triangle is 3/5 of the corresponding side of the given triangle.",
          "Since 3 < 5, the new triangle is smaller.",
        ]),
        long("Write the steps to draw tangents to a circle of radius 3 cm from a point 7 cm from the centre.", [
          "Draw the circle (centre O, r = 3 cm) and point P with OP = 7 cm.",
          "Draw the perpendicular bisector of OP to find its midpoint M.",
          "With M as centre and radius MO, draw a circle cutting the given circle at A and B.",
          "Join PA and PB — these are the tangents (∠OAP = ∠OBP = 90°).",
        ]),
      ]),
      ch("Co-ordinate Geometry", [
        tx(short("Find the distance between A(2, 3) and B(5, 7).", [
          "d = √[(5 − 2)² + (7 − 3)²] = √(9 + 16) = 5.",
        ], "basic")),
        mcq("Slope of a line through (1, 2) and (3, 6) is …", ["1", "2", "3", "4"], 1, [
          "m = (6 − 2)/(3 − 1) = 2.",
        ]),
        short("Find the midpoint of P(−4, 6) and Q(8, −2).", [
          "Midpoint = ((−4 + 8)/2, (6 − 2)/2) = (2, 2).",
        ]),
        long("Find the point dividing A(2, −5) and B(8, 1) internally in the ratio 2 : 1.", [
          "Section formula: x = (mx₂ + nx₁)/(m + n), y = (my₂ + ny₁)/(m + n).",
          "x = (2 × 8 + 1 × 2)/3 = 18/3 = 6.",
          "y = (2 × 1 + 1 × (−5))/3 = −3/3 = −1.",
          "Point = (6, −1).",
        ]),
      ]),
      ch("Trigonometry", [
        tx(short("Simplify: (1 − sin²θ) sec²θ.", [
          "1 − sin²θ = cos²θ.",
          "cos²θ × sec²θ = 1.",
        ], "basic")),
        mcq("tan 45° + cot 45° = ?", ["0", "1", "2", "√2"], 2, ["tan 45° = cot 45° = 1 → sum 2."]),
        short("From a point 30 m from the foot of a tower, the angle of elevation of the top is 60°. Find the height.", [
          "tan 60° = h/30.",
          "h = 30√3 ≈ 51.96 m.",
        ]),
        long("A ladder makes an angle of 60° with the ground and reaches 9√3 m up a wall. Find the length of the ladder.", [
          "sin 60° = height/length.",
          "√3/2 = 9√3/L.",
          "L = 18 m.",
        ]),
      ]),
      ch("Mensuration", [
        tx(short("Find the volume of a frustum with radii 14 cm and 7 cm and height 12 cm. (π = 22/7)", [
          "V = ⅓πh(r₁² + r₂² + r₁r₂).",
          "= ⅓ × 22/7 × 12 × (196 + 49 + 98).",
          "= ⅓ × 22/7 × 12 × 343 = 4312 cm³.",
        ], "basic")),
        mcq("Area of a sector with central angle θ is …", ["θ/360 × 2πr", "θ/360 × πr²", "πr²", "θ × r"], 1, ["Sector area = (θ/360) × πr²."]),
        short("Find the length of an arc with radius 21 cm and central angle 60°.", [
          "l = θ/360 × 2πr = 60/360 × 2 × 22/7 × 21.",
          "= 22 cm.",
        ]),
        long("A cylinder of radius 6 cm and height 15 cm is full of ice-cream, which is filled into cones of radius 3 cm and height 12 cm with hemispherical tops. How many cones can be filled?", [
          "Cylinder volume = π × 36 × 15 = 540π.",
          "Each cone + hemisphere = ⅓π × 9 × 12 + ⅔π × 27 = 36π + 18π = 54π.",
          "Number = 540π ÷ 54π = 10.",
        ]),
      ]),
    ]),
  ]),
];
