import { type Bank, long, mcq, short } from "../build";

/** Std 9 Ganita Manjari — extra practice, 2 Basic + 2 Moderate + 2 Hard per chapter. */
export const MATHS_9: Bank = {
  "Orienting Yourself: The Use of Coordinates": [
    mcq("The point (−3, 5) lies in quadrant", ["I", "II", "III", "IV"], 1, [
      "x is negative and y is positive.",
      "(−, +) is quadrant II.",
      "∴ II.",
    ], "basic"),
    short("Write the coordinates of a point on the y-axis 4 units below the origin.", [
      "On the y-axis, x = 0.",
      "Below the origin, y = −4.",
      "∴ (0, −4).",
    ], "basic"),
    short("Find the distance between (1, 2) and (4, 6).", [
      "d = √[(4 − 1)² + (6 − 2)²].",
      "= √(9 + 16) = √25.",
      "= 5.",
      "∴ 5 units.",
    ], "moderate"),
    short("Find the midpoint of (−2, 3) and (6, −5).", [
      "Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).",
      "= ((−2 + 6)/2, (3 − 5)/2).",
      "= (2, −1).",
      "∴ (2, −1).",
    ], "moderate"),
    long("Show that A(1, 1), B(4, 5) and C(8, 2) form an isosceles right triangle.", [
      "AB = √(3² + 4²) = 5.",
      "BC = √(4² + (−3)²) = 5.",
      "AC = √(7² + 1²) = √50.",
      "AB = BC (isosceles) and AB² + BC² = 25 + 25 = 50 = AC².",
      "∴ Isosceles right triangle, right-angled at B.",
    ]),
    long("Plot A(2, 0), B(6, 0), C(6, 3), D(2, 3). Name the figure and find its area and diagonal length.", [
      "AB = 4 (along x-axis), BC = 3 (vertical), all angles 90°.",
      "ABCD is a rectangle.",
      "Area = 4 × 3 = 12 square units.",
      "Diagonal AC = √(4² + 3²) = 5.",
      "∴ Rectangle, area 12, diagonal 5.",
    ]),
  ],
  "Introduction to Linear Polynomials": [
    mcq("Which is a linear polynomial?", ["x² + 1", "3x − 7", "x³", "1/x"], 1, [
      "Linear means the highest power of x is 1.",
      "∴ 3x − 7.",
    ], "basic"),
    short("Find p(2) for p(x) = 5x − 4.", [
      "Substitute x = 2: 5(2) − 4.",
      "= 10 − 4 = 6.",
      "∴ p(2) = 6.",
    ], "basic"),
    short("Find the zero of p(x) = 7 − 2x.", [
      "Set p(x) = 0: 7 − 2x = 0.",
      "2x = 7 ⇒ x = 7/2.",
      "∴ Zero = 3.5.",
    ], "moderate"),
    short("A taxi charges ₹50 plus ₹14 per km. Write the fare as a linear polynomial and find the fare for 12 km.", [
      "Fare f(d) = 14d + 50.",
      "f(12) = 14 × 12 + 50 = 168 + 50.",
      "= 218.",
      "∴ ₹218.",
    ], "moderate"),
    long("p(x) = ax + b with p(1) = 5 and p(3) = 11. Find a, b and the zero of p.", [
      "a + b = 5 and 3a + b = 11.",
      "Subtract: 2a = 6 ⇒ a = 3, b = 2.",
      "p(x) = 3x + 2.",
      "Zero: 3x + 2 = 0 ⇒ x = −2/3.",
      "∴ a = 3, b = 2, zero −2/3.",
    ]),
    long("Phone plan A: ₹200 + ₹1 per minute; plan B: ₹2 per minute. For how many minutes do they cost the same? Which is cheaper for 300 minutes?", [
      "A(m) = m + 200; B(m) = 2m.",
      "Equal when m + 200 = 2m ⇒ m = 200 minutes.",
      "At 300 min: A = 500, B = 600.",
      "∴ Same at 200 min; A is cheaper for 300 min.",
    ]),
  ],
  "The World of Numbers": [
    mcq("Which is irrational?", ["0.75", "√16", "√7", "22/7"], 2, [
      "√16 = 4, 0.75 = 3/4, 22/7 are rational.",
      "7 is not a perfect square, so √7 is irrational.",
      "∴ √7.",
    ], "basic"),
    short("Write 0.6̅ (0.666…) as a fraction.", [
      "Let x = 0.666…; 10x = 6.666….",
      "Subtract: 9x = 6 ⇒ x = 6/9 = 2/3.",
      "∴ 2/3.",
    ], "basic"),
    short("Rationalise 1/(√5 − 2).", [
      "Multiply top and bottom by (√5 + 2).",
      "= (√5 + 2)/(5 − 4).",
      "= √5 + 2.",
      "∴ √5 + 2.",
    ], "moderate"),
    short("Simplify (3 + √2)(3 − √2) and say whether it is rational.", [
      "(a + b)(a − b) = a² − b².",
      "= 9 − 2 = 7.",
      "∴ 7, which is rational.",
    ], "moderate"),
    long("Write 1.27̅ (1.2727…) as p/q in lowest terms.", [
      "Let x = 1.2727…; the block '27' repeats (2 digits).",
      "100x = 127.2727….",
      "100x − x = 127.27… − 1.27… ⇒ 99x = 126.",
      "x = 126/99 = 14/11.",
      "∴ 14/11.",
    ]),
    long("Simplify: 8^(2/3) × 16^(−1/4) × 32^(1/5).", [
      "8^(2/3) = (2³)^(2/3) = 2² = 4.",
      "16^(−1/4) = (2⁴)^(−1/4) = 2⁻¹ = 1/2.",
      "32^(1/5) = (2⁵)^(1/5) = 2.",
      "4 × 1/2 × 2 = 4.",
      "∴ 4.",
    ]),
  ],
  "Exploring Algebraic Identities": [
    mcq("(x − y)(x + y) equals", ["x² + y²", "x² − y²", "(x − y)²", "2xy"], 1, [
      "Identity: (a + b)(a − b) = a² − b².",
      "∴ x² − y².",
    ], "basic"),
    short("Expand (x + 4)(x + 6).", [
      "(x + a)(x + b) = x² + (a + b)x + ab.",
      "= x² + 10x + 24.",
      "∴ x² + 10x + 24.",
    ], "basic"),
    short("Factorise 9x² − 25y².", [
      "Write as (3x)² − (5y)².",
      "= (3x + 5y)(3x − 5y).",
      "∴ (3x + 5y)(3x − 5y).",
    ], "moderate"),
    short("If x + 1/x = 5, find x² + 1/x².", [
      "Square: (x + 1/x)² = x² + 2 + 1/x².",
      "25 = x² + 1/x² + 2.",
      "x² + 1/x² = 23.",
      "∴ 23.",
    ], "moderate"),
    long("Factorise x² − 7x + 12 by splitting the middle term and verify.", [
      "Find two numbers with product 12 and sum −7: −3 and −4.",
      "x² − 3x − 4x + 12 = x(x − 3) − 4(x − 3).",
      "= (x − 3)(x − 4).",
      "Verify: x² − 4x − 3x + 12 = x² − 7x + 12 ✓.",
      "∴ (x − 3)(x − 4).",
    ]),
    long("Using an identity, find 999² and 102³.", [
      "999² = (1000 − 1)² = 1000000 − 2000 + 1 = 998001.",
      "102³ = (100 + 2)³ = 100³ + 3·100²·2 + 3·100·2² + 2³.",
      "= 1000000 + 60000 + 1200 + 8.",
      "= 1061208.",
      "∴ 998001 and 1061208.",
    ]),
  ],
  "I'm Up and Down, and Round and Round": [
    mcq("A full rotation is", ["90°", "180°", "270°", "360°"], 3, [
      "One full turn = 360°.",
      "∴ 360°.",
    ], "basic"),
    short("A wheel turns 4 full times. Through what angle has it turned?", [
      "One turn = 360°.",
      "4 × 360° = 1440°.",
      "∴ 1440°.",
    ], "basic"),
    short("A wheel of radius 35 cm makes 100 revolutions. How far does it travel? (π = 22/7)", [
      "Circumference = 2πr = 2 × 22/7 × 35 = 220 cm.",
      "Distance = 100 × 220 = 22,000 cm.",
      "= 220 m.",
      "∴ 220 m.",
    ], "moderate"),
    short("A Ferris wheel seat is at the lowest point, 2 m above ground. The wheel's radius is 10 m. How high is the seat after a quarter turn and after a half turn?", [
      "Centre height = 2 + 10 = 12 m.",
      "After a quarter turn the seat is level with the centre: 12 m.",
      "After a half turn it is at the top: 12 + 10 = 22 m.",
      "∴ 12 m and 22 m.",
    ], "moderate"),
    long("The minute hand of a clock is 14 cm long. How far does its tip travel in 45 minutes? (π = 22/7)", [
      "In 60 min the tip travels one circumference = 2π × 14 = 88 cm.",
      "45 minutes = 3/4 of a turn.",
      "Distance = 3/4 × 88 = 66 cm.",
      "∴ 66 cm.",
    ]),
    long("A point on a rotating wheel's rim goes up and down. If the wheel (radius 1 m, centre 1.5 m high) completes a turn every 8 s, describe its height at t = 0, 2, 4, 6, 8 s starting at the bottom.", [
      "Bottom height = 1.5 − 1 = 0.5 m; top = 2.5 m.",
      "t = 0: bottom → 0.5 m.",
      "t = 2 (quarter turn): level with centre → 1.5 m; t = 4 (half): top → 2.5 m.",
      "t = 6 (¾ turn): 1.5 m; t = 8 (full): back to 0.5 m.",
      "∴ 0.5, 1.5, 2.5, 1.5, 0.5 m — a repeating (periodic) pattern.",
    ]),
  ],
  "Measuring Space: Perimeter and Area": [
    mcq("Semi-perimeter of a triangle with sides 5, 6, 7 is", ["18", "9", "12", "6"], 1, [
      "s = (5 + 6 + 7)/2.",
      "= 18/2 = 9.",
      "∴ 9.",
    ], "basic"),
    short("Find the area of an equilateral triangle of side 4 cm.", [
      "Area = (√3/4) × a².",
      "= (√3/4) × 16 = 4√3 cm².",
      "≈ 6.93 cm².",
      "∴ 4√3 cm².",
    ], "basic"),
    short("Find the area of a triangle with sides 5 cm, 12 cm and 13 cm using Heron's formula and check it another way.", [
      "s = (5 + 12 + 13)/2 = 15.",
      "Area = √(15 × 10 × 3 × 2) = √900 = 30 cm².",
      "Check: 5² + 12² = 13², so it is right-angled; ½ × 5 × 12 = 30 ✓.",
      "∴ 30 cm².",
    ], "moderate"),
    short("An isosceles triangle has equal sides 10 cm and base 12 cm. Find its area.", [
      "Height to base = √(10² − 6²) = √64 = 8 cm.",
      "Area = ½ × 12 × 8.",
      "= 48 cm².",
      "∴ 48 cm².",
    ], "moderate"),
    long("A triangular park has sides 120 m, 80 m and 50 m. Find its area and the cost of fencing at ₹20 per metre, leaving a 3 m gate.", [
      "s = (120 + 80 + 50)/2 = 125.",
      "Area = √(125 × 5 × 45 × 75) = √2109375 ≈ 1452.37 m² (= 375√15).",
      "Fencing length = 250 − 3 = 247 m.",
      "Cost = 247 × 20 = ₹4,940.",
      "∴ Area ≈ 1452.4 m²; cost ₹4,940.",
    ]),
    long("A quadrilateral ABCD has AB = 3, BC = 4, CD = 4, DA = 5 cm and diagonal AC = 5 cm. Find its area.", [
      "△ABC: 3, 4, 5 is right-angled at B ⇒ area = ½ × 3 × 4 = 6 cm².",
      "△ACD: sides 5, 4, 5; s = 7.",
      "Area = √(7 × 2 × 3 × 2) = √84 ≈ 9.17 cm².",
      "Total ≈ 6 + 9.17 = 15.17 cm².",
      "∴ ≈ 15.2 cm².",
    ]),
  ],
  "The Mathematics of Maybe: Introduction to Probability": [
    mcq("Probability of getting a head when tossing a fair coin is", ["0", "1/2", "1", "2"], 1, [
      "2 equally likely outcomes, 1 favourable.",
      "∴ 1/2.",
    ], "basic"),
    short("A die is thrown. Find P(number greater than 4).", [
      "Favourable: 5, 6 → 2 outcomes.",
      "Total = 6.",
      "P = 2/6 = 1/3.",
      "∴ 1/3.",
    ], "basic"),
    short("A coin is tossed 200 times; heads appear 112 times. Find the experimental probability of heads and tails.", [
      "P(H) = 112/200 = 0.56.",
      "Tails = 200 − 112 = 88 ⇒ P(T) = 88/200 = 0.44.",
      "Check: 0.56 + 0.44 = 1 ✓.",
      "∴ 0.56 and 0.44.",
    ], "moderate"),
    short("A bag has 4 red, 5 green and 6 blue balls. Find P(not green).", [
      "Total = 15; non-green = 4 + 6 = 10.",
      "P = 10/15 = 2/3.",
      "∴ 2/3.",
    ], "moderate"),
    long("Two coins are tossed together. List outcomes and find P(at least one head) and P(exactly one head).", [
      "Outcomes: HH, HT, TH, TT (4).",
      "At least one head: HH, HT, TH → 3/4.",
      "Exactly one head: HT, TH → 2/4 = 1/2.",
      "∴ 3/4 and 1/2.",
    ]),
    long("Two dice are thrown. Find the probability that the sum is 7, and that the sum is at least 10.", [
      "Total outcomes = 6 × 6 = 36.",
      "Sum 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6/36 = 1/6.",
      "Sum ≥ 10: (4,6),(5,5),(6,4),(5,6),(6,5),(6,6) → 6/36 = 1/6.",
      "∴ 1/6 and 1/6.",
    ]),
  ],
  "Predicting What Comes Next: Exploring Sequences and Progressions": [
    mcq("Common difference of 7, 11, 15, 19, … is", ["3", "4", "7", "11"], 1, [
      "11 − 7 = 4.",
      "∴ 4.",
    ], "basic"),
    short("Write the next two terms: 3, 6, 12, 24, …", [
      "Each term is doubled (ratio 2).",
      "24 × 2 = 48; 48 × 2 = 96.",
      "∴ 48, 96.",
    ], "basic"),
    short("Find the 20th term of 5, 8, 11, …", [
      "a = 5, d = 3.",
      "aₙ = a + (n − 1)d = 5 + 19 × 3.",
      "= 5 + 57 = 62.",
      "∴ 62.",
    ], "moderate"),
    short("Which term of 4, 9, 14, … is 109?", [
      "a = 4, d = 5: 4 + (n − 1)5 = 109.",
      "(n − 1)5 = 105 ⇒ n − 1 = 21.",
      "n = 22.",
      "∴ 22nd term.",
    ], "moderate"),
    long("Find the sum of the first 25 terms of 2, 6, 10, …", [
      "a = 2, d = 4, n = 25.",
      "Sₙ = n/2 [2a + (n − 1)d].",
      "= 25/2 [4 + 24 × 4] = 25/2 × 100.",
      "= 1250.",
      "∴ 1250.",
    ]),
    long("A person saves ₹500 in month 1 and increases savings by ₹100 every month. How much in month 12 and in total for the year?", [
      "AP with a = 500, d = 100.",
      "a₁₂ = 500 + 11 × 100 = ₹1,600.",
      "S₁₂ = 12/2 (500 + 1600) = 6 × 2100.",
      "= ₹12,600.",
      "∴ ₹1,600 in month 12; ₹12,600 in all.",
    ]),
  ],
  "Propositions and their Converses": [
    mcq("The converse of 'If it rains, the ground is wet' is", ["If it does not rain, the ground is not wet", "If the ground is wet, it rains", "It rains and the ground is wet", "The ground is never wet"], 1, [
      "Converse swaps hypothesis and conclusion.",
      "∴ If the ground is wet, it rains.",
    ], "basic"),
    short("Is 'All prime numbers are odd' true? Give a counterexample if not.", [
      "2 is prime and even.",
      "∴ False; counterexample: 2.",
    ], "basic"),
    short("Write the converse of 'If a triangle is equilateral, all its angles are 60°'. Is it true?", [
      "Converse: if all angles of a triangle are 60°, it is equilateral.",
      "Equal angles give equal opposite sides.",
      "∴ True.",
    ], "moderate"),
    short("Statement: 'If x² = 9 then x = 3.' Is it true? Explain.", [
      "x = −3 also gives x² = 9.",
      "So the conclusion does not always follow.",
      "∴ False (the converse 'if x = 3 then x² = 9' is true).",
    ], "moderate"),
    long("Prove: the sum of two odd numbers is even.", [
      "Let the odd numbers be 2m + 1 and 2n + 1 (m, n whole numbers).",
      "Sum = 2m + 2n + 2.",
      "= 2(m + n + 1).",
      "This is a multiple of 2.",
      "∴ The sum is even.",
    ]),
    long("Prove by contradiction that √2 is irrational (outline).", [
      "Assume √2 = p/q in lowest terms (no common factor).",
      "Then p² = 2q², so p² is even ⇒ p is even, say p = 2k.",
      "4k² = 2q² ⇒ q² = 2k² ⇒ q is even.",
      "Both p and q even contradicts 'lowest terms'.",
      "∴ √2 is irrational.",
    ]),
  ],
  "How Quantities Combine: Understanding Data": [
    mcq("Range of 12, 7, 19, 4, 15 is", ["15", "12", "19", "11"], 0, [
      "Range = max − min = 19 − 4.",
      "= 15.",
      "∴ 15.",
    ], "basic"),
    short("Find the mode of 3, 5, 5, 7, 8, 5, 3, 9.", [
      "5 appears 3 times — more than any other.",
      "∴ Mode = 5.",
    ], "basic"),
    short("Find the mean of: x = 10, 20, 30, 40 with frequencies 3, 5, 8, 4.", [
      "Σfx = 30 + 100 + 240 + 160 = 530.",
      "Σf = 20.",
      "Mean = 530 ÷ 20 = 26.5.",
      "∴ 26.5.",
    ], "moderate"),
    short("The mean of 10 observations is 25. One value 40 was wrongly read as 4. Find the correct mean.", [
      "Wrong total = 10 × 25 = 250.",
      "Correct total = 250 − 4 + 40 = 286.",
      "Correct mean = 286 ÷ 10 = 28.6.",
      "∴ 28.6.",
    ], "moderate"),
    long("Class A (30 students) has mean 62; class B (20 students) has mean 72. Find the combined mean and explain why it is not 67.", [
      "Total A = 30 × 62 = 1860; total B = 20 × 72 = 1440.",
      "Combined total = 3300; students = 50.",
      "Combined mean = 3300 ÷ 50 = 66.",
      "It is not the simple average 67 because class A has more students, so it pulls the mean towards 62.",
      "∴ 66 (a weighted mean).",
    ]),
    long("Draw a frequency table for marks 0–10, 10–20, 20–30, 30–40 with frequencies 4, 9, 12, 5 and find the class mark of each and the estimated mean.", [
      "Class marks: 5, 15, 25, 35.",
      "Σf × x = 4×5 + 9×15 + 12×25 + 5×35 = 20 + 135 + 300 + 175 = 630.",
      "Σf = 30.",
      "Mean ≈ 630 ÷ 30 = 21.",
      "∴ Estimated mean = 21.",
    ]),
  ],
  "The World of Algorithms": [
    mcq("An algorithm is", ["a random guess", "a finite list of clear steps to solve a problem", "a computer only", "a type of graph"], 1, [
      "An algorithm has precise, finite steps that always end.",
      "∴ Option B.",
    ], "basic"),
    short("Write an algorithm to find the larger of two numbers a and b.", [
      "Step 1: Read a and b.",
      "Step 2: If a > b, output a; otherwise output b.",
      "Step 3: Stop.",
    ], "basic"),
    short("Use Euclid's algorithm to find HCF(252, 105).", [
      "252 = 105 × 2 + 42.",
      "105 = 42 × 2 + 21.",
      "42 = 21 × 2 + 0.",
      "∴ HCF = 21.",
    ], "moderate"),
    short("Convert 45 to binary using repeated division by 2.", [
      "45 ÷ 2 = 22 r 1; 22 ÷ 2 = 11 r 0; 11 ÷ 2 = 5 r 1.",
      "5 ÷ 2 = 2 r 1; 2 ÷ 2 = 1 r 0; 1 ÷ 2 = 0 r 1.",
      "Read remainders bottom-up: 101101.",
      "∴ 45 = 101101₂.",
    ], "moderate"),
    long("Binary search: find 37 in the sorted list 3, 8, 15, 21, 29, 37, 44, 52, 60. Show each step.", [
      "Middle of 9 items = 5th: 29. 37 > 29 → search right half 37, 44, 52, 60.",
      "Middle of these (2nd): 44. 37 < 44 → search 37.",
      "Check 37 = 37 → found at position 6.",
      "Only 3 comparisons instead of 6 in a linear search.",
      "∴ Found at position 6.",
    ]),
    long("Write an algorithm to check whether a number n > 1 is prime and apply it to 91.", [
      "Step 1: For d = 2 up to √n, check if d divides n.",
      "Step 2: If any d divides n, n is composite; else prime.",
      "For 91: √91 ≈ 9.5, test d = 2, 3, 5, 7.",
      "91 ÷ 7 = 13 exactly.",
      "∴ 91 = 7 × 13 is composite.",
    ]),
  ],
  Quadrilaterals: [
    mcq("A parallelogram with all sides equal and all angles 90° is a", ["rhombus", "rectangle", "square", "kite"], 2, [
      "Equal sides + right angles → square.",
      "∴ Square.",
    ], "basic"),
    short("The diagonals of a parallelogram bisect each other. If one diagonal is split into parts (x + 3) and 9, find x.", [
      "Bisected ⇒ both parts equal: x + 3 = 9.",
      "x = 6.",
      "∴ x = 6.",
    ], "basic"),
    short("ABCD is a parallelogram with ∠A = (3x + 10)° and ∠C = (5x − 30)°. Find x and all angles.", [
      "Opposite angles are equal: 3x + 10 = 5x − 30 ⇒ x = 20.",
      "∠A = ∠C = 70°.",
      "∠B = ∠D = 180° − 70° = 110°.",
      "∴ x = 20; 70°, 110°, 70°, 110°.",
    ], "moderate"),
    short("State the mid-point theorem and use it: in △ABC, BC = 14 cm. Find the segment joining the mid-points of AB and AC.", [
      "The segment joining mid-points of two sides is parallel to the third side and half of it.",
      "Length = ½ × 14.",
      "= 7 cm.",
      "∴ 7 cm.",
    ], "moderate"),
    long("Prove that a diagonal of a parallelogram divides it into two congruent triangles.", [
      "Let ABCD be a parallelogram with diagonal AC.",
      "AB ∥ DC ⇒ ∠BAC = ∠DCA (alternate angles).",
      "BC ∥ AD ⇒ ∠BCA = ∠DAC (alternate angles).",
      "AC is common.",
      "∴ △ABC ≅ △CDA (ASA).",
    ]),
    long("Show that the quadrilateral formed by joining the mid-points of the sides of any quadrilateral is a parallelogram.", [
      "Let P, Q, R, S be mid-points of AB, BC, CD, DA; draw diagonal AC.",
      "In △ABC, PQ ∥ AC and PQ = ½AC (mid-point theorem).",
      "In △ADC, SR ∥ AC and SR = ½AC.",
      "So PQ ∥ SR and PQ = SR.",
      "∴ PQRS is a parallelogram (one pair of opposite sides equal and parallel).",
    ]),
  ],
  "Two Variables, One Line": [
    mcq("Which point lies on the line y = 2x + 1?", ["(1, 2)", "(2, 5)", "(3, 6)", "(0, 2)"], 1, [
      "Put x = 2: y = 2(2) + 1 = 5.",
      "∴ (2, 5).",
    ], "basic"),
    short("Write two solutions of x + y = 7.", [
      "x = 0 ⇒ y = 7: (0, 7).",
      "x = 3 ⇒ y = 4: (3, 4).",
      "∴ (0, 7) and (3, 4) (infinitely many exist).",
    ], "basic"),
    short("Find the x- and y-intercepts of 3x + 4y = 12.", [
      "x-intercept: y = 0 ⇒ 3x = 12 ⇒ x = 4 → (4, 0).",
      "y-intercept: x = 0 ⇒ 4y = 12 ⇒ y = 3 → (0, 3).",
      "∴ (4, 0) and (0, 3).",
    ], "moderate"),
    short("Find k if (2, 3) lies on 4x − ky = 5.", [
      "4(2) − k(3) = 5.",
      "8 − 3k = 5 ⇒ 3k = 3.",
      "k = 1.",
      "∴ k = 1.",
    ], "moderate"),
    long("Temperature: F = (9/5)C + 32. Find F when C = 30, find C when F = 98.6, and the temperature where both scales read the same.", [
      "C = 30: F = 54 + 32 = 86 °F.",
      "F = 98.6: (9/5)C = 66.6 ⇒ C = 37 °C.",
      "Same reading: x = (9/5)x + 32 ⇒ −(4/5)x = 32 ⇒ x = −40.",
      "∴ 86 °F, 37 °C, and −40°.",
    ]),
    long("Solve graphically or by substitution: x + y = 10 and x − y = 2. Interpret as two lines.", [
      "Add the equations: 2x = 12 ⇒ x = 6.",
      "Then y = 10 − 6 = 4.",
      "Check: 6 − 4 = 2 ✓.",
      "The two lines intersect at exactly one point.",
      "∴ (6, 4).",
    ]),
  ],
  "Math of Space: Surface Area and Volume": [
    mcq("Volume of a cube of edge 5 cm is", ["25 cm³", "125 cm³", "150 cm³", "75 cm³"], 1, [
      "V = a³ = 5³.",
      "= 125 cm³.",
      "∴ 125 cm³.",
    ], "basic"),
    short("Find the total surface area of a cuboid 8 cm × 5 cm × 3 cm.", [
      "TSA = 2(lb + bh + hl).",
      "= 2(40 + 15 + 24) = 2 × 79.",
      "= 158 cm².",
      "∴ 158 cm².",
    ], "basic"),
    short("Find the volume of a cone of radius 6 cm and height 7 cm. (π = 22/7)", [
      "V = ⅓πr²h.",
      "= ⅓ × 22/7 × 36 × 7.",
      "= 264 cm³.",
      "∴ 264 cm³.",
    ], "moderate"),
    short("Find the surface area of a sphere of radius 7 cm. (π = 22/7)", [
      "SA = 4πr².",
      "= 4 × 22/7 × 49.",
      "= 616 cm².",
      "∴ 616 cm².",
    ], "moderate"),
    long("A cone has radius 7 cm and slant height 25 cm. Find its height, curved surface area and volume. (π = 22/7)", [
      "h = √(25² − 7²) = √(625 − 49) = √576 = 24 cm.",
      "CSA = πrl = 22/7 × 7 × 25 = 550 cm².",
      "V = ⅓πr²h = ⅓ × 22/7 × 49 × 24.",
      "= 1232 cm³.",
      "∴ h = 24 cm, CSA 550 cm², V 1232 cm³.",
    ]),
    long("A metal sphere of radius 6 cm is melted and recast into a cylinder of radius 4 cm. Find the height of the cylinder.", [
      "Volume of sphere = 4/3 π × 6³ = 288π cm³.",
      "Volume of cylinder = π × 4² × h = 16πh.",
      "16πh = 288π.",
      "h = 18 cm.",
      "∴ 18 cm.",
    ]),
  ],
};
