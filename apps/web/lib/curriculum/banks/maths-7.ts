import { type Bank, long, mcq, short } from "../build";

/** Std 7 Ganita Prakash Part 1 & 2 — extra practice, 2 Basic + 2 Moderate + 2 Hard per chapter. */
export const MATHS_7: Bank = {
  "Large Numbers Around Us": [
    mcq("1 crore equals", ["10 lakh", "100 lakh", "1000 lakh", "1 lakh"], 1, [
      "1 lakh = 1,00,000; 1 crore = 1,00,00,000.",
      "1,00,00,000 ÷ 1,00,000 = 100.",
      "∴ 1 crore = 100 lakh.",
    ], "basic"),
    short("Write 4,50,72,009 in words (Indian system).", [
      "Group: 4 crore | 50 lakh | 72 thousand | 009.",
      "∴ Four crore fifty lakh seventy-two thousand nine.",
    ], "basic"),
    short("Round 47,86,512 to the nearest lakh.", [
      "Lakh digit: 47 lakh; look at the next digit (ten-thousands) = 8.",
      "8 ≥ 5, so round up: 47 → 48 lakh.",
      "∴ 48,00,000.",
    ], "moderate"),
    short("Convert 25 million into lakh and crore.", [
      "1 million = 10 lakh.",
      "25 million = 25 × 10 = 250 lakh.",
      "250 lakh = 2.5 crore (100 lakh = 1 crore).",
      "∴ 250 lakh = 2.5 crore.",
    ], "moderate"),
    long("A city has 1,25,40,000 people. If each person uses 135 litres of water a day, estimate the daily water use in crore litres (round the population to the nearest crore first).", [
      "Population ≈ 1 crore (1,25,40,000 rounds to 1 crore).",
      "Daily use ≈ 1 crore × 135 L = 135 crore litres.",
      "Exact: 1,25,40,000 × 135 = 1,69,29,00,000 L ≈ 169 crore litres.",
      "The estimate is low because 1.254 crore was rounded down.",
      "∴ Estimate ≈ 135 crore L; exact ≈ 169.29 crore L.",
    ]),
    long("How many days is 1 crore seconds, roughly? (1 day = 86,400 s)", [
      "1 crore = 1,00,00,000 seconds.",
      "Days = 1,00,00,000 ÷ 86,400.",
      "≈ 115.7.",
      "∴ About 116 days (nearly 4 months).",
    ]),
  ],
  "Arithmetic Expressions": [
    mcq("Value of 18 − 3 × 4 is", ["60", "6", "12", "−6"], 1, [
      "Multiplication comes before subtraction: 3 × 4 = 12.",
      "18 − 12 = 6.",
      "∴ 6.",
    ], "basic"),
    short("Evaluate 40 ÷ (5 + 3) × 2.", [
      "Brackets first: 5 + 3 = 8.",
      "Left to right: 40 ÷ 8 = 5, then 5 × 2 = 10.",
      "∴ 10.",
    ], "basic"),
    short("Write an expression and find the cost: 4 pens at ₹15 and 3 notebooks at ₹40.", [
      "Expression: 4 × 15 + 3 × 40.",
      "= 60 + 120.",
      "= 180.",
      "∴ ₹180.",
    ], "moderate"),
    short("Use the distributive property to find 98 × 25 mentally.", [
      "98 × 25 = (100 − 2) × 25.",
      "= 100 × 25 − 2 × 25 = 2500 − 50.",
      "= 2450.",
      "∴ 2450.",
    ], "moderate"),
    long("Insert brackets to make each true: (a) 8 + 4 × 3 = 36 (b) 20 − 8 − 2 = 14.", [
      "(a) Without brackets 8 + 12 = 20; we need 36.",
      "(8 + 4) × 3 = 12 × 3 = 36 ✓.",
      "(b) Without brackets 20 − 8 − 2 = 10; we need 14.",
      "20 − (8 − 2) = 20 − 6 = 14 ✓.",
      "∴ (8 + 4) × 3 and 20 − (8 − 2).",
    ]),
    long("Raju had ₹500. He bought 3 kg rice at ₹48 per kg and 2 litres oil at ₹135 per litre. Write one expression for the money left and evaluate.", [
      "Expression: 500 − (3 × 48 + 2 × 135).",
      "3 × 48 = 144; 2 × 135 = 270.",
      "144 + 270 = 414.",
      "500 − 414 = 86.",
      "∴ ₹86 left.",
    ]),
  ],
  "A Peek Beyond the Point": [
    mcq("0.5 is equal to", ["1/5", "5/100", "1/2", "5/1"], 2, [
      "0.5 = 5/10.",
      "5/10 = 1/2.",
      "∴ 1/2.",
    ], "basic"),
    short("Write 3 cm 7 mm in cm as a decimal.", [
      "1 mm = 1/10 cm = 0.1 cm.",
      "7 mm = 0.7 cm.",
      "∴ 3.7 cm.",
    ], "basic"),
    short("Arrange in descending order: 2.08, 2.8, 2.008, 2.18.", [
      "Write with 3 decimal places: 2.080, 2.800, 2.008, 2.180.",
      "Compare: 2.800 > 2.180 > 2.080 > 2.008.",
      "∴ 2.8, 2.18, 2.08, 2.008.",
    ], "moderate"),
    short("Find 12.5 + 3.75 − 6.08.", [
      "12.50 + 3.75 = 16.25.",
      "16.25 − 6.08 = 10.17.",
      "∴ 10.17.",
    ], "moderate"),
    long("A ribbon 5 m long is cut into pieces of 0.35 m, 1.2 m and 2.08 m. How much is left?", [
      "Total cut = 0.35 + 1.20 + 2.08.",
      "0.35 + 1.20 = 1.55; 1.55 + 2.08 = 3.63 m.",
      "Left = 5.00 − 3.63 = 1.37 m.",
      "∴ 1.37 m left.",
    ]),
    long("Locate 2.35 on a number line and state which two tenths it lies between and which one it is closer to.", [
      "2.35 lies between 2.3 and 2.4.",
      "Divide the gap 2.3 to 2.4 into 10 parts of 0.01 each.",
      "2.35 is the 5th mark — exactly in the middle.",
      "It is 0.05 from both 2.3 and 2.4.",
      "∴ Between 2.3 and 2.4, equally close to both (rounds to 2.4 by convention).",
    ]),
  ],
  "Expressions using Letter-Numbers": [
    mcq("If a pen costs ₹p, the cost of 6 pens is", ["p + 6", "6p", "p/6", "6 − p"], 1, [
      "Cost = number × price = 6 × p.",
      "∴ 6p.",
    ], "basic"),
    short("Find the value of 3x + 5 when x = 4.", [
      "Substitute x = 4: 3 × 4 + 5.",
      "= 12 + 5 = 17.",
      "∴ 17.",
    ], "basic"),
    short("Simplify: 5a + 3b − 2a + 7b.", [
      "Group like terms: (5a − 2a) + (3b + 7b).",
      "= 3a + 10b.",
      "∴ 3a + 10b.",
    ], "moderate"),
    short("Write an expression for the perimeter of a rectangle of length l and breadth b, and find it when l = 9, b = 4.", [
      "Perimeter = l + b + l + b = 2l + 2b = 2(l + b).",
      "Put l = 9, b = 4: 2(9 + 4) = 2 × 13.",
      "= 26.",
      "∴ 2(l + b) = 26 units.",
    ], "moderate"),
    long("Matchstick pattern: 1 square uses 4 sticks, 2 squares in a row use 7, 3 use 10. Find a rule for n squares and the sticks for 25 squares.", [
      "Each new square adds 3 sticks (sharing one side).",
      "Sticks = 4 + 3(n − 1) = 3n + 1.",
      "Check: n = 3 → 3 × 3 + 1 = 10 ✓.",
      "For n = 25: 3 × 25 + 1 = 76.",
      "∴ Rule 3n + 1; 76 sticks.",
    ]),
    long("Simplify 4(2x − 3) − 3(x − 5) and find its value when x = 2.", [
      "Expand: 8x − 12 − 3x + 15.",
      "Combine: (8x − 3x) + (−12 + 15) = 5x + 3.",
      "Put x = 2: 5 × 2 + 3 = 13.",
      "∴ 5x + 3; value 13.",
    ]),
  ],
  "Parallel and Intersecting Lines": [
    mcq("If two lines intersect, vertically opposite angles are", ["supplementary", "equal", "complementary", "always 90°"], 1, [
      "Vertically opposite angles are always equal.",
      "∴ Equal.",
    ], "basic"),
    short("Two angles form a linear pair. One is 65°. Find the other.", [
      "A linear pair adds to 180°.",
      "Other = 180° − 65° = 115°.",
      "∴ 115°.",
    ], "basic"),
    short("Parallel lines are cut by a transversal. One corresponding angle is 72°. Find the alternate interior angle and the co-interior angle on the same side.", [
      "Corresponding angles are equal → 72°.",
      "Alternate interior angle = corresponding angle = 72°.",
      "Co-interior (same side interior) angles add to 180°: 180° − 72° = 108°.",
      "∴ 72° and 108°.",
    ], "moderate"),
    short("Two lines intersect and one angle is 3 times its adjacent angle. Find all four angles.", [
      "Adjacent angles form a linear pair: x + 3x = 180°.",
      "4x = 180° ⇒ x = 45°.",
      "Angles: 45°, 135°, and vertically opposite 45°, 135°.",
      "∴ 45°, 135°, 45°, 135°.",
    ], "moderate"),
    long("Co-interior angles between parallel lines are (2x + 10)° and (3x − 5)°. Find x and both angles.", [
      "Co-interior angles add to 180°.",
      "(2x + 10) + (3x − 5) = 180 ⇒ 5x + 5 = 180.",
      "5x = 175 ⇒ x = 35.",
      "Angles: 2(35) + 10 = 80°, 3(35) − 5 = 100°.",
      "∴ x = 35; angles 80° and 100°.",
    ]),
    long("How can you check whether two lines are parallel using a transversal? Give an example.", [
      "Draw any transversal cutting both lines.",
      "Measure a pair of corresponding (or alternate) angles.",
      "If they are equal, the lines are parallel; if co-interior angles add to 180°, also parallel.",
      "Example: corresponding angles 58° and 58° → parallel; 58° and 62° → not parallel.",
      "∴ Equal corresponding angles show the lines are parallel.",
    ]),
  ],
  "Number Play": [
    mcq("A number is divisible by 6 if it is divisible by", ["2 and 4", "2 and 3", "3 and 9", "6 and 12"], 1, [
      "6 = 2 × 3 and 2, 3 are co-prime.",
      "∴ Divisible by both 2 and 3.",
    ], "basic"),
    short("Is 7,326 divisible by 3? By 9?", [
      "Digit sum = 7 + 3 + 2 + 6 = 18.",
      "18 is divisible by 3 and by 9.",
      "∴ Yes to both.",
    ], "basic"),
    short("Find the digit sum pattern: what is the remainder when 2,47,135 is divided by 9?", [
      "Remainder by 9 = remainder of digit sum by 9.",
      "Digit sum = 2+4+7+1+3+5 = 22.",
      "22 ÷ 9 = 2 remainder 4.",
      "∴ Remainder 4.",
    ], "moderate"),
    short("Find the missing digit: 5_8 is divisible by 9.", [
      "Digit sum 5 + d + 8 = 13 + d must be a multiple of 9.",
      "13 + d = 18 ⇒ d = 5.",
      "∴ 558.",
    ], "moderate"),
    long("Show that the sum of any three consecutive numbers is divisible by 3. Check with 14, 15, 16.", [
      "Let the numbers be n, n + 1, n + 2.",
      "Sum = 3n + 3 = 3(n + 1).",
      "This is 3 times a whole number, so divisible by 3.",
      "Check: 14 + 15 + 16 = 45 = 3 × 15 ✓.",
      "∴ Always divisible by 3 (the quotient is the middle number).",
    ]),
    long("Find the smallest number that leaves remainder 1 when divided by 2, 3, 4, 5 and 6.", [
      "Such a number is 1 more than a common multiple of 2, 3, 4, 5, 6.",
      "LCM(2, 3, 4, 5, 6) = 60.",
      "Number = 60 + 1 = 61.",
      "Check: 61 ÷ 4 = 15 r 1, 61 ÷ 6 = 10 r 1 ✓.",
      "∴ 61.",
    ]),
  ],
  "A Tale of Three Intersecting Lines": [
    mcq("The sum of the angles of a triangle is", ["90°", "180°", "270°", "360°"], 1, [
      "Angle sum property of a triangle: 180°.",
      "∴ 180°.",
    ], "basic"),
    short("Can a triangle have sides 3 cm, 4 cm and 8 cm?", [
      "Triangle inequality: sum of any two sides > third side.",
      "3 + 4 = 7, which is not greater than 8.",
      "∴ No, such a triangle cannot be formed.",
    ], "basic"),
    short("In a right triangle one acute angle is 35°. Find the other acute angle.", [
      "Angle sum = 180°; the right angle is 90°.",
      "Other acute angle = 180° − 90° − 35°.",
      "= 55°.",
      "∴ 55°.",
    ], "moderate"),
    short("The angles of a triangle are in the ratio 2 : 3 : 4. Find them.", [
      "Let angles be 2x, 3x, 4x; 9x = 180° ⇒ x = 20°.",
      "Angles: 40°, 60°, 80°.",
      "∴ 40°, 60°, 80°.",
    ], "moderate"),
    long("An exterior angle of a triangle is 110° and one interior opposite angle is 45°. Find the other two angles.", [
      "Exterior angle = sum of two interior opposite angles.",
      "110° = 45° + x ⇒ x = 65°.",
      "Third angle = 180° − 110° = 70° (linear pair with the exterior angle).",
      "Check: 45 + 65 + 70 = 180 ✓.",
      "∴ 65° and 70°.",
    ]),
    long("Two sides of a triangle are 6 cm and 10 cm. Find the range of possible lengths for the third side.", [
      "Third side < 6 + 10 = 16 cm.",
      "Third side > 10 − 6 = 4 cm.",
      "So 4 cm < third side < 16 cm.",
      "∴ Any length strictly between 4 cm and 16 cm.",
    ]),
  ],
  "Working with Fractions": [
    mcq("2/3 × 9 =", ["18", "6", "3", "27/2"], 1, [
      "2/3 × 9 = (2 × 9)/3 = 18/3.",
      "= 6.",
      "∴ 6.",
    ], "basic"),
    short("Find the reciprocal of 7/12 and of 5.", [
      "Reciprocal: swap numerator and denominator.",
      "7/12 → 12/7; 5 = 5/1 → 1/5.",
      "∴ 12/7 and 1/5.",
    ], "basic"),
    short("Find 3/4 ÷ 5/8.", [
      "Dividing = multiplying by the reciprocal: 3/4 × 8/5.",
      "= 24/20 = 6/5.",
      "∴ 6/5 = 1 1/5.",
    ], "moderate"),
    short("A car uses 1/12 litre petrol per km. How much for 3 3/4 km?", [
      "3 3/4 = 15/4.",
      "Petrol = 15/4 × 1/12 = 15/48.",
      "= 5/16 litre.",
      "∴ 5/16 litre.",
    ], "moderate"),
    long("A tank is 2/5 full. After adding 36 litres it becomes 7/10 full. Find the capacity of the tank.", [
      "Increase in fraction = 7/10 − 2/5 = 7/10 − 4/10 = 3/10.",
      "3/10 of capacity = 36 litres.",
      "Capacity = 36 ÷ 3/10 = 36 × 10/3.",
      "= 120 litres.",
      "∴ 120 litres.",
    ]),
    long("Simplify: (2 1/2 × 4/5) ÷ (1 1/3 − 1/2).", [
      "2 1/2 × 4/5 = 5/2 × 4/5 = 20/10 = 2.",
      "1 1/3 − 1/2 = 4/3 − 1/2 = 8/6 − 3/6 = 5/6.",
      "2 ÷ 5/6 = 2 × 6/5 = 12/5.",
      "∴ 12/5 = 2 2/5.",
    ]),
  ],
  "Geometric Twins": [
    mcq("Two figures with the same shape and size are", ["similar", "congruent", "parallel", "symmetric"], 1, [
      "Same shape and same size → congruent.",
      "∴ Congruent.",
    ], "basic"),
    short("Name the congruence condition when three sides of one triangle equal three sides of another.", [
      "All three pairs of sides equal → SSS.",
      "∴ SSS congruence.",
    ], "basic"),
    short("In △ABC and △PQR, AB = PQ, ∠B = ∠Q and BC = QR. Are they congruent? Which rule?", [
      "Two sides and the angle between them are equal.",
      "This is the SAS condition.",
      "∴ Yes, △ABC ≅ △PQR (SAS).",
    ], "moderate"),
    short("Why is AAA not a congruence rule?", [
      "Triangles with equal angles can have different sizes.",
      "e.g. equilateral triangles of side 2 cm and 5 cm both have 60°, 60°, 60°.",
      "∴ AAA gives the same shape, not the same size.",
    ], "moderate"),
    long("In △ABC, AB = AC and AD is the bisector of ∠A meeting BC at D. Show that △ABD ≅ △ACD and BD = DC.", [
      "AB = AC (given).",
      "∠BAD = ∠CAD (AD bisects ∠A).",
      "AD = AD (common side).",
      "So △ABD ≅ △ACD by SAS.",
      "Corresponding parts are equal ⇒ BD = DC. ∴ Proved.",
    ]),
    long("Two right triangles have hypotenuse 13 cm and one side 5 cm each. Are they congruent? Name the rule.", [
      "Both are right-angled.",
      "Hypotenuses are equal (13 cm).",
      "One pair of other sides is equal (5 cm).",
      "This is the RHS condition.",
      "∴ Yes, congruent by RHS.",
    ]),
  ],
  "Operations with Integers": [
    mcq("(−6) × (−7) =", ["−42", "42", "−13", "13"], 1, [
      "Negative × negative = positive.",
      "6 × 7 = 42.",
      "∴ 42.",
    ], "basic"),
    short("Find (−48) ÷ 6.", [
      "Negative ÷ positive = negative.",
      "48 ÷ 6 = 8.",
      "∴ −8.",
    ], "basic"),
    short("Evaluate (−3) × 4 × (−5) × (−2).", [
      "Count negatives: 3 (odd) → result is negative.",
      "3 × 4 × 5 × 2 = 120.",
      "∴ −120.",
    ], "moderate"),
    short("In a quiz, +5 for a right answer and −2 for a wrong one. Riya got 12 right and 7 wrong. Find her score.", [
      "Right: 12 × 5 = 60.",
      "Wrong: 7 × (−2) = −14.",
      "Score = 60 + (−14) = 46.",
      "∴ 46.",
    ], "moderate"),
    long("The temperature falls by 3 °C every hour from 15 °C at noon. When will it reach −9 °C? What is the temperature at 10 pm?", [
      "Fall needed = 15 − (−9) = 24 °C.",
      "Time = 24 ÷ 3 = 8 hours → 8 pm.",
      "From noon to 10 pm = 10 hours; fall = 10 × 3 = 30 °C.",
      "Temperature = 15 − 30 = −15 °C.",
      "∴ 8 pm; −15 °C at 10 pm.",
    ]),
    long("Verify that a × (b + c) = a × b + a × c for a = −4, b = 7, c = −10.", [
      "LHS: b + c = 7 + (−10) = −3; a × (−3) = (−4)(−3) = 12.",
      "RHS: a × b = (−4)(7) = −28.",
      "a × c = (−4)(−10) = 40.",
      "−28 + 40 = 12.",
      "∴ LHS = RHS = 12. Verified.",
    ]),
  ],
  "Finding Common Ground": [
    mcq("HCF of 12 and 18 is", ["2", "3", "6", "36"], 2, [
      "Factors of 12: 1, 2, 3, 4, 6, 12; of 18: 1, 2, 3, 6, 9, 18.",
      "Largest common factor = 6.",
      "∴ 6.",
    ], "basic"),
    short("Find the LCM of 8 and 12.", [
      "8 = 2³; 12 = 2² × 3.",
      "LCM = 2³ × 3 = 24.",
      "∴ 24.",
    ], "basic"),
    short("Find the HCF of 84 and 120 by prime factorisation.", [
      "84 = 2² × 3 × 7.",
      "120 = 2³ × 3 × 5.",
      "Common primes with lowest powers: 2² × 3 = 12.",
      "∴ HCF = 12.",
    ], "moderate"),
    short("The HCF of two numbers is 6 and their LCM is 180. One number is 36. Find the other.", [
      "Product of numbers = HCF × LCM = 6 × 180 = 1080.",
      "Other = 1080 ÷ 36 = 30.",
      "∴ 30.",
    ], "moderate"),
    long("A hall is 15 m 75 cm long and 6 m 30 cm wide. Find the largest square tile that fits exactly and the number of tiles.", [
      "Convert: 1575 cm and 630 cm.",
      "HCF(1575, 630): 1575 = 3² × 5² × 7; 630 = 2 × 3² × 5 × 7.",
      "HCF = 3² × 5 × 7 = 315 cm.",
      "Tiles = (1575 ÷ 315) × (630 ÷ 315) = 5 × 2 = 10.",
      "∴ Tile side 315 cm; 10 tiles.",
    ]),
    long("Three runners take 6, 8 and 12 minutes to complete a round. If they start together, after how long will they meet at the start again and how many rounds will each have run?", [
      "Time = LCM(6, 8, 12).",
      "6 = 2 × 3, 8 = 2³, 12 = 2² × 3 ⇒ LCM = 2³ × 3 = 24 minutes.",
      "Rounds: 24 ÷ 6 = 4, 24 ÷ 8 = 3, 24 ÷ 12 = 2.",
      "∴ After 24 minutes; 4, 3 and 2 rounds.",
    ]),
  ],
  "Another Peek Beyond the Point": [
    mcq("2.5 × 0.4 =", ["10", "1", "0.1", "1.0 × 10"], 1, [
      "25 × 4 = 100; total decimal places = 2.",
      "100 → 1.00 = 1.",
      "∴ 1.",
    ], "basic"),
    short("Find 3.6 ÷ 0.9.", [
      "Multiply both by 10: 36 ÷ 9.",
      "= 4.",
      "∴ 4.",
    ], "basic"),
    short("1 kg of apples costs ₹148.50. Find the cost of 2.4 kg.", [
      "148.50 × 2.4.",
      "148.5 × 2 = 297; 148.5 × 0.4 = 59.4.",
      "297 + 59.4 = 356.4.",
      "∴ ₹356.40.",
    ], "moderate"),
    short("Convert 3/8 and 7/20 to decimals.", [
      "3/8 = 375/1000 = 0.375.",
      "7/20 = 35/100 = 0.35.",
      "∴ 0.375 and 0.35.",
    ], "moderate"),
    long("A car travels 54.6 km on 3.5 L of petrol. How far will it go on 12 L?", [
      "Distance per litre = 54.6 ÷ 3.5.",
      "= 546 ÷ 35 = 15.6 km/L.",
      "For 12 L: 15.6 × 12 = 187.2 km.",
      "∴ 187.2 km.",
    ]),
    long("Simplify: (0.6 × 0.05 + 1.2) ÷ 0.3.", [
      "0.6 × 0.05 = 0.03.",
      "0.03 + 1.2 = 1.23.",
      "1.23 ÷ 0.3 = 12.3 ÷ 3 = 4.1.",
      "∴ 4.1.",
    ]),
  ],
  "Connecting the Dots": [
    mcq("Mean of 4, 6, 8, 10, 12 is", ["6", "8", "10", "40"], 1, [
      "Sum = 40; count = 5.",
      "Mean = 40 ÷ 5 = 8.",
      "∴ 8.",
    ], "basic"),
    short("Find the median of 7, 3, 9, 5, 11.", [
      "Arrange: 3, 5, 7, 9, 11.",
      "Middle (3rd) value = 7.",
      "∴ Median = 7.",
    ], "basic"),
    short("Find the median of 12, 4, 9, 15, 7, 10.", [
      "Arrange: 4, 7, 9, 10, 12, 15 (6 values).",
      "Median = average of 3rd and 4th = (9 + 10)/2.",
      "= 9.5.",
      "∴ 9.5.",
    ], "moderate"),
    short("The mean of 5 numbers is 18. If one number is removed the mean becomes 16. Find the removed number.", [
      "Total of 5 numbers = 5 × 18 = 90.",
      "Total of 4 numbers = 4 × 16 = 64.",
      "Removed = 90 − 64 = 26.",
      "∴ 26.",
    ], "moderate"),
    long("Runs in 6 matches: 45, 0, 72, 38, 45, 60. Find mean, median, mode and range. Which best represents the batter?", [
      "Mean = (45+0+72+38+45+60)/6 = 260/6 ≈ 43.3.",
      "Arranged: 0, 38, 45, 45, 60, 72 → median = (45 + 45)/2 = 45.",
      "Mode = 45 (twice); range = 72 − 0 = 72.",
      "The 0 pulls the mean down, so the median (45) better represents typical scores.",
      "∴ Mean ≈ 43.3, median 45, mode 45, range 72.",
    ]),
    long("A student's average in 4 tests is 72. What must she score in the 5th test to raise the average to 75?", [
      "Total in 4 tests = 4 × 72 = 288.",
      "Needed total for 5 tests = 5 × 75 = 375.",
      "Fifth score = 375 − 288 = 87.",
      "∴ 87 marks.",
    ]),
  ],
  "Constructions and Tilings": [
    mcq("Which regular polygon can NOT tile a floor by itself?", ["Square", "Equilateral triangle", "Regular pentagon", "Regular hexagon"], 2, [
      "For tiling, the angle must divide 360°.",
      "Pentagon angle = 108°; 360 ÷ 108 is not a whole number.",
      "∴ Regular pentagon.",
    ], "basic"),
    short("How many equilateral triangles meet at a point when tiling?", [
      "Each angle = 60°.",
      "360° ÷ 60° = 6.",
      "∴ 6 triangles.",
    ], "basic"),
    short("Write steps to construct an angle of 60° with ruler and compass.", [
      "Draw ray OA.",
      "With centre O and any radius draw an arc cutting OA at P.",
      "With centre P, same radius, cut the arc at Q.",
      "Draw ray OQ; ∠AOQ = 60°.",
    ], "moderate"),
    short("How do you construct a 30° angle?", [
      "Construct a 60° angle ∠AOQ.",
      "Bisect it: arcs of equal radius from P and Q meet at R.",
      "Ray OR gives ∠AOR = 30°.",
    ], "moderate"),
    long("Construct a triangle with sides 5 cm, 6 cm and 7 cm. Write the steps.", [
      "Draw BC = 7 cm.",
      "With centre B and radius 5 cm draw an arc.",
      "With centre C and radius 6 cm draw an arc cutting the first at A.",
      "Join AB and AC.",
      "△ABC is the required triangle (check: 5 + 6 > 7).",
    ]),
    long("Can squares and regular octagons tile a floor together? Check at one vertex.", [
      "Interior angle of regular octagon = 135°; square = 90°.",
      "Try 2 octagons + 1 square at a point: 135 + 135 + 90.",
      "= 360°.",
      "So they fit with no gap.",
      "∴ Yes — two octagons and one square meet at each vertex.",
    ]),
  ],
  "Finding the Unknown": [
    mcq("Solution of x + 9 = 15 is", ["24", "6", "−6", "9"], 1, [
      "Subtract 9 from both sides: x = 15 − 9.",
      "∴ x = 6.",
    ], "basic"),
    short("Solve: 4y = 52.", [
      "Divide both sides by 4.",
      "y = 52 ÷ 4 = 13.",
      "∴ y = 13.",
    ], "basic"),
    short("Solve: 3x − 7 = 20.", [
      "Add 7: 3x = 27.",
      "Divide by 3: x = 9.",
      "Check: 3 × 9 − 7 = 20 ✓.",
      "∴ x = 9.",
    ], "moderate"),
    short("I think of a number, multiply it by 5 and subtract 8 to get 37. Find the number.", [
      "Equation: 5n − 8 = 37.",
      "5n = 45 ⇒ n = 9.",
      "∴ The number is 9.",
    ], "moderate"),
    long("Solve: 2(x + 5) = 3x − 4.", [
      "Expand: 2x + 10 = 3x − 4.",
      "Bring x terms together: 10 + 4 = 3x − 2x.",
      "x = 14.",
      "Check: 2(19) = 38 and 3(14) − 4 = 38 ✓.",
      "∴ x = 14.",
    ]),
    long("Father is 4 times as old as his son. In 20 years he will be twice as old. Find their present ages.", [
      "Let son = x, father = 4x.",
      "After 20 years: 4x + 20 = 2(x + 20).",
      "4x + 20 = 2x + 40 ⇒ 2x = 20 ⇒ x = 10.",
      "Son = 10 years, father = 40 years.",
      "Check: 60 = 2 × 30 ✓. ∴ 10 and 40 years.",
    ]),
  ],
};
