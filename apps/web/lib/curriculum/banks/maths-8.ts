import { type Bank, long, mcq, short } from "../build";

/** Std 8 Ganita Prakash Part 1 & 2 — extra practice, 2 Basic + 2 Moderate + 2 Hard per chapter. */
export const MATHS_8: Bank = {
  "A Square and A Cube": [
    mcq("Which of these is a perfect square?", ["48", "64", "72", "90"], 1, [
      "64 = 8 × 8.",
      "∴ 64 is a perfect square.",
    ], "basic"),
    short("Find the cube of 7 and the square root of 169.", [
      "7³ = 7 × 7 × 7 = 343.",
      "√169 = 13 because 13 × 13 = 169.",
      "∴ 343 and 13.",
    ], "basic"),
    short("Find √5184 by prime factorisation.", [
      "5184 = 2 × 2 × 2 × 2 × 2 × 2 × 3 × 3 × 3 × 3 = 2⁶ × 3⁴.",
      "Pair the factors: (2²)³ × (3²)², i.e. take half of each power.",
      "√5184 = 2³ × 3² = 8 × 9 = 72.",
      "∴ √5184 = 72.",
    ], "moderate"),
    short("Find the cube root of 2744.", [
      "2744 = 2 × 2 × 2 × 7 × 7 × 7.",
      "Group in threes: (2³)(7³).",
      "Cube root = 2 × 7 = 14.",
      "∴ ∛2744 = 14.",
    ], "moderate"),
    long("Find the smallest number by which 1350 must be multiplied to make it a perfect cube. Find the cube root of the product.", [
      "1350 = 2 × 3 × 3 × 3 × 5 × 5 = 2 × 3³ × 5².",
      "For a cube, every prime's power must be a multiple of 3.",
      "Need 2² (two more 2s) and one more 5: multiply by 2 × 2 × 5 = 20.",
      "Product = 27,000 = 2³ × 3³ × 5³.",
      "Cube root = 2 × 3 × 5 = 30. ∴ Multiply by 20; cube root 30.",
    ]),
    long("A square garden has an area of 2025 m². Find the length of fencing needed around it.", [
      "Side = √2025.",
      "2025 = 3⁴ × 5² ⇒ √2025 = 3² × 5 = 45 m.",
      "Perimeter = 4 × 45 = 180 m.",
      "∴ 180 m of fencing.",
    ]),
  ],
  "Power Play": [
    mcq("Value of 2⁵ is", ["10", "25", "32", "64"], 2, [
      "2⁵ = 2 × 2 × 2 × 2 × 2.",
      "= 32.",
      "∴ 32.",
    ], "basic"),
    short("Write 81 as a power of 3.", [
      "81 = 3 × 3 × 3 × 3.",
      "∴ 81 = 3⁴.",
    ], "basic"),
    short("Simplify (2³ × 2⁴) ÷ 2⁵.", [
      "Multiply: add powers → 2³⁺⁴ = 2⁷.",
      "Divide: subtract powers → 2⁷⁻⁵ = 2².",
      "= 4.",
      "∴ 4.",
    ], "moderate"),
    short("Write 0.000 045 in standard form.", [
      "Move the decimal point 5 places right to get 4.5.",
      "So the number = 4.5 × 10⁻⁵.",
      "∴ 4.5 × 10⁻⁵.",
    ], "moderate"),
    long("Simplify: (3⁻² × 3⁵) ÷ (3⁰ × 3²).", [
      "3⁻² × 3⁵ = 3³.",
      "3⁰ × 3² = 1 × 3² = 3².",
      "3³ ÷ 3² = 3¹.",
      "∴ 3.",
    ]),
    long("A sheet of paper is folded in half 10 times. How many layers are there? If each sheet is 0.1 mm thick, how thick is the stack?", [
      "Each fold doubles the layers: after n folds, 2ⁿ layers.",
      "2¹⁰ = 1024 layers.",
      "Thickness = 1024 × 0.1 mm = 102.4 mm.",
      "= 10.24 cm.",
      "∴ 1024 layers, about 10.2 cm thick.",
    ]),
  ],
  "A Story of Numbers": [
    mcq("In the Hindu-Arabic system, the value of 7 in 4,72,315 is", ["7", "70,000", "7,000", "7,00,000"], 1, [
      "Places: 4 lakh, 7 ten-thousand, 2 thousand…",
      "7 × 10,000 = 70,000.",
      "∴ 70,000.",
    ], "basic"),
    short("Write 2024 in Roman numerals.", [
      "2000 = MM, 20 = XX, 4 = IV.",
      "∴ MMXXIV.",
    ], "basic"),
    short("Convert the binary number 11010₂ to decimal.", [
      "Place values (right to left): 1, 2, 4, 8, 16.",
      "1×16 + 1×8 + 0×4 + 1×2 + 0×1.",
      "= 16 + 8 + 2 = 26.",
      "∴ 26.",
    ], "moderate"),
    short("Convert 25 to binary.", [
      "25 = 16 + 8 + 1.",
      "Place values 16, 8, 4, 2, 1 → 1, 1, 0, 0, 1.",
      "∴ 25 = 11001₂.",
    ], "moderate"),
    long("Why is a place-value system with zero better than the Roman system? Use 3,708 as an example.", [
      "In place value, each digit's value depends on its position, so 10 symbols write any number.",
      "Zero holds an empty place: 3,708 = 3 thousands, 7 hundreds, 0 tens, 8 ones.",
      "In Roman numerals 3708 = MMMDCCVIII — long, with no zero.",
      "Adding/multiplying in columns is easy with place value, hard in Roman numerals.",
      "∴ Place value with zero is compact and makes calculation easy.",
    ]),
    long("Add the binary numbers 1101₂ and 111₂ and check in decimal.", [
      "1101₂ = 13, 111₂ = 7.",
      "Binary addition: 1101 + 0111 → 1+1 = 10 (write 0 carry 1), 0+1+1 = 10, 1+1+1 = 11, 1+0+1 = 10.",
      "Result = 10100₂.",
      "10100₂ = 16 + 4 = 20 = 13 + 7 ✓.",
      "∴ 10100₂ (20).",
    ]),
  ],
  Quadrilaterals: [
    mcq("The sum of the interior angles of a quadrilateral is", ["180°", "270°", "360°", "540°"], 2, [
      "A diagonal divides it into 2 triangles.",
      "2 × 180° = 360°.",
      "∴ 360°.",
    ], "basic"),
    short("Three angles of a quadrilateral are 80°, 95° and 110°. Find the fourth.", [
      "Fourth = 360° − (80 + 95 + 110)°.",
      "= 360° − 285° = 75°.",
      "∴ 75°.",
    ], "basic"),
    short("In a parallelogram one angle is 70°. Find the other three.", [
      "Opposite angles are equal: 70°.",
      "Adjacent angles add to 180°: 180° − 70° = 110°.",
      "∴ 70°, 110°, 70°, 110°.",
    ], "moderate"),
    short("The diagonals of a rhombus are 16 cm and 12 cm. Find its side.", [
      "Diagonals of a rhombus bisect each other at right angles.",
      "Half-diagonals: 8 cm and 6 cm.",
      "Side² = 8² + 6² = 64 + 36 = 100 ⇒ side = 10 cm.",
      "∴ 10 cm.",
    ], "moderate"),
    long("The angles of a quadrilateral are in the ratio 3 : 4 : 5 : 6. Find them and name the type if any two adjacent angles add to 180°.", [
      "3x + 4x + 5x + 6x = 360 ⇒ 18x = 360 ⇒ x = 20.",
      "Angles: 60°, 80°, 100°, 120°.",
      "60 + 120 = 180 and 80 + 100 = 180.",
      "If these are on the same side of a pair of sides, those sides are parallel.",
      "∴ 60°, 80°, 100°, 120° — it can be a trapezium.",
    ]),
    long("Prove that the diagonals of a rectangle are equal.", [
      "Let ABCD be a rectangle; compare △ABC and △BAD.",
      "AB = BA (common).",
      "BC = AD (opposite sides of a rectangle).",
      "∠ABC = ∠BAD = 90°.",
      "So △ABC ≅ △BAD (SAS), hence AC = BD. ∴ Diagonals are equal.",
    ]),
  ],
  "Number Play": [
    mcq("Which number is divisible by 11?", ["3,257", "4,708", "5,623", "1,234"], 1, [
      "Rule: (sum of alternate digits) difference must be 0 or a multiple of 11.",
      "4,708: (4 + 0) − (7 + 8) = 4 − 15 = −11 ✓.",
      "∴ 4,708.",
    ], "basic"),
    short("If a number is divisible by 10, by which other numbers must it be divisible?", [
      "10 = 2 × 5.",
      "∴ It must be divisible by 1, 2 and 5.",
    ], "basic"),
    short("Find the digit A: 3A4 is divisible by 9.", [
      "Digit sum 3 + A + 4 = 7 + A.",
      "7 + A must be 9 (A is a digit) ⇒ A = 2.",
      "∴ A = 2 (324).",
    ], "moderate"),
    short("Show that a 2-digit number plus its reversal is divisible by 11. Try 47.", [
      "Number = 10a + b, reversal = 10b + a.",
      "Sum = 11a + 11b = 11(a + b).",
      "47 + 74 = 121 = 11 × 11 ✓.",
      "∴ Always a multiple of 11.",
    ], "moderate"),
    long("Show that the difference between a 3-digit number and its reversal is divisible by 99. Try 752.", [
      "Number = 100a + 10b + c; reversal = 100c + 10b + a.",
      "Difference = 99a − 99c = 99(a − c).",
      "So it is always a multiple of 99.",
      "752 − 257 = 495 = 99 × 5 ✓ (a − c = 7 − 2 = 5).",
      "∴ Proved.",
    ]),
    long("Solve the cryptarithm AB + BA = 99 where A > B and A, B are different non-zero digits. How many solutions?", [
      "AB + BA = 11(A + B) = 99 ⇒ A + B = 9.",
      "Pairs with A > B ≥ 1: (8,1), (7,2), (6,3), (5,4).",
      "Example: 81 + 18 = 99 ✓.",
      "∴ 4 solutions: 81, 72, 63, 54.",
    ]),
  ],
  "We Distribute, Yet Things Multiply": [
    mcq("(a + b)² =", ["a² + b²", "a² + 2ab + b²", "a² − 2ab + b²", "2a + 2b"], 1, [
      "(a + b)(a + b) = a² + ab + ab + b².",
      "= a² + 2ab + b².",
      "∴ a² + 2ab + b².",
    ], "basic"),
    short("Expand 3(x + 4).", [
      "Multiply each term by 3: 3x + 12.",
      "∴ 3x + 12.",
    ], "basic"),
    short("Find 103² using an identity.", [
      "103² = (100 + 3)².",
      "= 100² + 2 × 100 × 3 + 3².",
      "= 10000 + 600 + 9 = 10609.",
      "∴ 10609.",
    ], "moderate"),
    short("Find 47 × 53 using (a + b)(a − b).", [
      "47 × 53 = (50 − 3)(50 + 3).",
      "= 50² − 3² = 2500 − 9.",
      "= 2491.",
      "∴ 2491.",
    ], "moderate"),
    long("Expand (2x − 3y)² and find its value when x = 2, y = 1.", [
      "(a − b)² = a² − 2ab + b² with a = 2x, b = 3y.",
      "= 4x² − 12xy + 9y².",
      "Put x = 2, y = 1: 4(4) − 12(2)(1) + 9(1).",
      "= 16 − 24 + 9 = 1.",
      "Check: (4 − 3)² = 1 ✓. ∴ 4x² − 12xy + 9y²; value 1.",
    ]),
    long("Multiply (x + 5)(x − 2) and verify for x = 3.", [
      "x(x − 2) + 5(x − 2) = x² − 2x + 5x − 10.",
      "= x² + 3x − 10.",
      "Put x = 3: 9 + 9 − 10 = 8.",
      "Direct: (8)(1) = 8 ✓.",
      "∴ x² + 3x − 10.",
    ]),
  ],
  "Proportional Reasoning-1": [
    mcq("If 4 pens cost ₹60, 7 pens cost", ["₹90", "₹105", "₹100", "₹120"], 1, [
      "1 pen = 60 ÷ 4 = ₹15.",
      "7 pens = 7 × 15 = ₹105.",
      "∴ ₹105.",
    ], "basic"),
    short("Are 3 : 5 and 12 : 20 in proportion?", [
      "3/5 = 0.6 and 12/20 = 0.6.",
      "Or cross-multiply: 3 × 20 = 60 = 5 × 12.",
      "∴ Yes, they are in proportion.",
    ], "basic"),
    short("Divide ₹1,800 between A and B in the ratio 4 : 5.", [
      "Total parts = 4 + 5 = 9.",
      "One part = 1800 ÷ 9 = 200.",
      "A = 4 × 200 = ₹800; B = 5 × 200 = ₹1,000.",
      "∴ ₹800 and ₹1,000.",
    ], "moderate"),
    short("A map scale is 1 : 50,000. Two towns are 6 cm apart on the map. Find the real distance in km.", [
      "Real distance = 6 × 50,000 cm = 3,00,000 cm.",
      "= 3,000 m = 3 km.",
      "∴ 3 km.",
    ], "moderate"),
    long("The ratio of boys to girls in a class is 5 : 4. There are 45 students. How many girls must join to make the ratio 1 : 1?", [
      "Boys = 5/9 × 45 = 25; girls = 4/9 × 45 = 20.",
      "For 1 : 1, girls must equal boys = 25.",
      "Girls to join = 25 − 20 = 5.",
      "∴ 5 girls.",
    ]),
    long("Mix 3 parts of juice with 5 parts water. How much juice and water for 2 litres of drink?", [
      "Total parts = 8.",
      "One part = 2000 mL ÷ 8 = 250 mL.",
      "Juice = 3 × 250 = 750 mL; water = 5 × 250 = 1250 mL.",
      "∴ 750 mL juice and 1.25 L water.",
    ]),
  ],
  "Fractions in Disguise": [
    mcq("25% as a fraction is", ["1/2", "1/4", "2/5", "1/25"], 1, [
      "25% = 25/100.",
      "= 1/4.",
      "∴ 1/4.",
    ], "basic"),
    short("Find 15% of 640.", [
      "15/100 × 640.",
      "= 0.15 × 640 = 96.",
      "∴ 96.",
    ], "basic"),
    short("A shirt marked ₹1,200 is sold at 15% discount. Find the selling price.", [
      "Discount = 15% of 1200 = ₹180.",
      "Selling price = 1200 − 180 = ₹1,020.",
      "∴ ₹1,020.",
    ], "moderate"),
    short("A price rises from ₹250 to ₹300. Find the percentage increase.", [
      "Increase = 300 − 250 = ₹50.",
      "% increase = 50/250 × 100.",
      "= 20%.",
      "∴ 20%.",
    ], "moderate"),
    long("A shopkeeper buys an article for ₹800 and sells it at a profit of 12.5%. Then GST of 5% is added on the selling price. What does the customer pay?", [
      "Profit = 12.5% of 800 = ₹100.",
      "Selling price = 800 + 100 = ₹900.",
      "GST = 5% of 900 = ₹45.",
      "Customer pays = 900 + 45 = ₹945.",
      "∴ ₹945.",
    ]),
    long("Find the compound interest on ₹10,000 for 2 years at 10% per annum, compounded yearly.", [
      "Year 1 interest = 10% of 10,000 = ₹1,000 → amount ₹11,000.",
      "Year 2 interest = 10% of 11,000 = ₹1,100 → amount ₹12,100.",
      "Or A = P(1 + R/100)ⁿ = 10000 × 1.1² = 12,100.",
      "CI = 12,100 − 10,000 = ₹2,100.",
      "∴ ₹2,100.",
    ]),
  ],
  "The Baudhayana-Pythagoras Theorem": [
    mcq("The hypotenuse of a right triangle is always", ["the shortest side", "the side opposite the right angle", "equal to the sum of other sides", "half the perimeter"], 1, [
      "The hypotenuse lies opposite the 90° angle.",
      "It is the longest side.",
      "∴ The side opposite the right angle.",
    ], "basic"),
    short("The legs of a right triangle are 6 cm and 8 cm. Find the hypotenuse.", [
      "h² = 6² + 8² = 36 + 64 = 100.",
      "h = 10 cm.",
      "∴ 10 cm.",
    ], "basic"),
    short("A rectangular gate is 1.5 m wide and 2 m high. Find the length of the diagonal brace.", [
      "The brace is the hypotenuse of a right triangle with legs 1.5 m and 2 m.",
      "d² = 1.5² + 2² = 2.25 + 4 = 6.25.",
      "d = √6.25 = 2.5 m.",
      "∴ 2.5 m.",
    ], "moderate"),
    short("Is a triangle with sides 7, 24, 25 right-angled?", [
      "Longest side 25: 25² = 625.",
      "7² + 24² = 49 + 576 = 625.",
      "Equal, so by the converse it is right-angled.",
      "∴ Yes, right angle opposite 25.",
    ], "moderate"),
    long("Find the diagonal of a rectangle 15 cm × 8 cm and the length of its perimeter.", [
      "Diagonal² = 15² + 8² = 225 + 64 = 289.",
      "Diagonal = 17 cm.",
      "Perimeter = 2(15 + 8) = 46 cm.",
      "∴ Diagonal 17 cm, perimeter 46 cm.",
    ]),
    long("Two poles 6 m and 11 m high stand 12 m apart. Find the distance between their tops.", [
      "Height difference = 11 − 6 = 5 m.",
      "Horizontal distance = 12 m.",
      "Distance² = 12² + 5² = 144 + 25 = 169.",
      "Distance = 13 m.",
      "∴ 13 m.",
    ]),
  ],
  "Proportional Reasoning-2": [
    mcq("If 6 workers finish a job in 10 days, 12 workers finish it in", ["20 days", "5 days", "10 days", "15 days"], 1, [
      "More workers → fewer days (inverse proportion).",
      "6 × 10 = 60 worker-days; 60 ÷ 12 = 5.",
      "∴ 5 days.",
    ], "basic"),
    short("A car covers 180 km in 3 hours. At the same speed, how far in 5 hours?", [
      "Speed = 180 ÷ 3 = 60 km/h (direct proportion).",
      "Distance = 60 × 5 = 300 km.",
      "∴ 300 km.",
    ], "basic"),
    short("Food lasts 40 days for 150 students. How long for 200 students?", [
      "Inverse proportion: 150 × 40 = 200 × d.",
      "d = 6000 ÷ 200 = 30.",
      "∴ 30 days.",
    ], "moderate"),
    short("x and y vary inversely; x = 8 when y = 15. Find y when x = 12.", [
      "xy = constant = 8 × 15 = 120.",
      "y = 120 ÷ 12 = 10.",
      "∴ y = 10.",
    ], "moderate"),
    long("A tap fills a tank in 6 hours and another in 9 hours. How long do both take together?", [
      "Tap 1 fills 1/6 per hour; tap 2 fills 1/9 per hour.",
      "Together = 1/6 + 1/9 = 3/18 + 2/18 = 5/18 per hour.",
      "Time = 18/5 hours = 3.6 h.",
      "= 3 h 36 min.",
      "∴ 3 hours 36 minutes.",
    ]),
    long("12 men can build a wall in 15 days working 8 hours a day. How many days will 10 men take working 9 hours a day?", [
      "Total work = 12 × 15 × 8 = 1440 man-hours.",
      "Per day 10 men × 9 h = 90 man-hours.",
      "Days = 1440 ÷ 90 = 16.",
      "∴ 16 days.",
    ]),
  ],
  "Exploring Some Geometric Themes": [
    mcq("How many faces does a cube have?", ["4", "6", "8", "12"], 1, [
      "A cube has 6 square faces.",
      "∴ 6.",
    ], "basic"),
    short("Count the faces, vertices and edges of a triangular prism.", [
      "Faces: 2 triangles + 3 rectangles = 5.",
      "Vertices: 6; edges: 9.",
      "∴ F = 5, V = 6, E = 9.",
    ], "basic"),
    short("Verify Euler's formula for a square pyramid.", [
      "F = 5 (1 square + 4 triangles), V = 5, E = 8.",
      "F + V − E = 5 + 5 − 8.",
      "= 2.",
      "∴ Euler's formula F + V − E = 2 holds.",
    ], "moderate"),
    short("A polyhedron has 12 faces and 30 edges. How many vertices?", [
      "F + V − E = 2 ⇒ 12 + V − 30 = 2.",
      "V = 20.",
      "∴ 20 vertices (a dodecahedron).",
    ], "moderate"),
    long("The Sierpinski triangle: at each stage every shaded triangle is split into 4 and the middle one removed. How many shaded triangles at stage 4? What fraction of area remains?", [
      "Each stage multiplies shaded triangles by 3.",
      "Stage 0: 1, stage 1: 3, stage 2: 9, stage 3: 27, stage 4: 81.",
      "Each stage keeps 3/4 of the area.",
      "After 4 stages: (3/4)⁴ = 81/256.",
      "∴ 81 triangles; 81/256 of the area.",
    ]),
    long("Can a polyhedron have 10 faces, 15 vertices and 20 edges? Explain.", [
      "Check Euler's formula: F + V − E = 10 + 15 − 20.",
      "= 5, not 2.",
      "Every (simple) polyhedron must give 2.",
      "∴ No, such a polyhedron is not possible.",
    ]),
  ],
  "Tales by Dots and Lines": [
    mcq("The mean of 2, 4, 6, 8 and 10 is", ["5", "6", "7", "30"], 1, [
      "Sum = 30, count = 5.",
      "30 ÷ 5 = 6.",
      "∴ 6.",
    ], "basic"),
    short("What does a dot plot show? Give one advantage.", [
      "Each data value is shown as a dot above a number line.",
      "Repeated values stack up, so clusters, gaps and the mode are easy to see.",
    ], "basic"),
    short("A pie chart shows 90° for Sports out of 360 students. How many chose Sports?", [
      "Fraction = 90/360 = 1/4.",
      "Students = 1/4 × 360 = 90.",
      "∴ 90 students.",
    ], "moderate"),
    short("In a pie chart of monthly expenses of ₹24,000, food is ₹6,000. Find its central angle.", [
      "Angle = (6000 / 24000) × 360°.",
      "= 1/4 × 360° = 90°.",
      "∴ 90°.",
    ], "moderate"),
    long("Heights (cm): 142, 150, 138, 145, 150, 160, 147. Find mean, median, mode and say whether 160 is an outlier.", [
      "Sum = 1032; mean = 1032 ÷ 7 ≈ 147.4 cm.",
      "Ordered: 138, 142, 145, 147, 150, 150, 160 → median 147.",
      "Mode = 150.",
      "160 is 10 cm above the next value and far from the median, so it is a possible outlier.",
      "∴ Mean ≈ 147.4, median 147, mode 150.",
    ]),
    long("A line graph shows a plant's height: day 0 – 2 cm, day 5 – 6 cm, day 10 – 11 cm, day 15 – 14 cm. In which interval did it grow fastest and what is the average rate?", [
      "Day 0–5: 4 cm; day 5–10: 5 cm; day 10–15: 3 cm.",
      "Fastest growth: day 5 to 10 (5 cm in 5 days = 1 cm/day).",
      "Overall: (14 − 2) ÷ 15 = 0.8 cm/day.",
      "∴ Fastest in days 5–10; average 0.8 cm per day.",
    ]),
  ],
  "Algebra Play": [
    mcq("If 2x + 3 = 11, then x =", ["3", "4", "7", "5"], 1, [
      "2x = 8.",
      "x = 4.",
      "∴ 4.",
    ], "basic"),
    short("Think of a number, double it, add 10, halve it, subtract the original. Show the answer is always 5.", [
      "Let the number be n.",
      "2n → 2n + 10 → (2n + 10)/2 = n + 5.",
      "n + 5 − n = 5.",
      "∴ Always 5.",
    ], "basic"),
    short("Solve: (x − 3)/4 = 5.", [
      "Multiply both sides by 4: x − 3 = 20.",
      "x = 23.",
      "∴ x = 23.",
    ], "moderate"),
    short("The sum of three consecutive even numbers is 78. Find them.", [
      "Let them be x, x + 2, x + 4.",
      "3x + 6 = 78 ⇒ 3x = 72 ⇒ x = 24.",
      "∴ 24, 26, 28.",
    ], "moderate"),
    long("Solve: (2x + 1)/3 − (x − 2)/2 = 2.", [
      "Multiply by 6 (LCM): 2(2x + 1) − 3(x − 2) = 12.",
      "4x + 2 − 3x + 6 = 12.",
      "x + 8 = 12 ⇒ x = 4.",
      "Check: 9/3 − 2/2 = 3 − 1 = 2 ✓.",
      "∴ x = 4.",
    ]),
    long("A two-digit number's digits add to 9. Reversing the digits increases the number by 27. Find the number.", [
      "Let tens digit = a, units = b; a + b = 9.",
      "(10b + a) − (10a + b) = 27 ⇒ 9(b − a) = 27 ⇒ b − a = 3.",
      "Add: 2b = 12 ⇒ b = 6, a = 3.",
      "Number = 36 (reversed 63; 63 − 36 = 27 ✓).",
      "∴ 36.",
    ]),
  ],
  Area: [
    mcq("Area of a triangle with base 10 cm and height 6 cm is", ["60 cm²", "30 cm²", "16 cm²", "36 cm²"], 1, [
      "Area = ½ × base × height.",
      "= ½ × 10 × 6 = 30 cm².",
      "∴ 30 cm².",
    ], "basic"),
    short("Find the area of a parallelogram with base 12 cm and height 7 cm.", [
      "Area = base × height.",
      "= 12 × 7 = 84 cm².",
      "∴ 84 cm².",
    ], "basic"),
    short("Find the area of a trapezium with parallel sides 10 cm and 16 cm and height 6 cm.", [
      "Area = ½ × (a + b) × h.",
      "= ½ × 26 × 6.",
      "= 78 cm².",
      "∴ 78 cm².",
    ], "moderate"),
    short("The diagonals of a rhombus are 14 cm and 10 cm. Find its area.", [
      "Area = ½ × d₁ × d₂.",
      "= ½ × 14 × 10 = 70 cm².",
      "∴ 70 cm².",
    ], "moderate"),
    long("A trapezium-shaped field has area 1,440 m², height 24 m and one parallel side 50 m. Find the other parallel side.", [
      "Area = ½ × (a + b) × h ⇒ 1440 = ½ × (50 + b) × 24.",
      "1440 = 12(50 + b).",
      "50 + b = 120 ⇒ b = 70 m.",
      "∴ 70 m.",
    ]),
    long("Find the area of a circle of radius 7 cm and of a ring between radii 7 cm and 3.5 cm. (π = 22/7)", [
      "Area = πr² = 22/7 × 7 × 7 = 154 cm².",
      "Inner circle = 22/7 × 3.5 × 3.5 = 38.5 cm².",
      "Ring = 154 − 38.5 = 115.5 cm².",
      "∴ 154 cm² and 115.5 cm².",
    ]),
  ],
};
