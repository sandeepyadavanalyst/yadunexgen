import { ch, long, mcq, part, short, syllabus } from "./build";

/** Mathematics, Std 9 (Ganita Manjari, 2026–27) and Std 10 (NCERT Mathematics, still prescribed for 2026–27). */
export const MATHS_SECONDARY = [
  syllabus(
    9,
    "maths",
    "Ganita Manjari Part I & Part II (NCERT, 2026)",
    [
      ...part("Part 1", [
        ch("Orienting Yourself: The Use of Coordinates", [
          mcq("In which quadrant does the point (−4, 3) lie?", ["I", "II", "III", "IV"], 1, ["x is negative, y is positive.", "∴ Quadrant II."]),
          short("Find the distance of the point (6, −8) from the origin.", [
            "Distance from origin = √(x² + y²).",
            "= √(6² + (−8)²) = √(36 + 64) = √100.",
            "= 10 units.",
          ]),
        ]),
        ch("Introduction to Linear Polynomials", [
          short("Find the zero of p(x) = 3x − 12 and check it.", [
            "Set p(x) = 0: 3x − 12 = 0.",
            "3x = 12 → x = 4.",
            "Check: p(4) = 3(4) − 12 = 0 ✓.",
            "∴ The zero is 4.",
          ]),
          mcq("A taxi charges ₹50 plus ₹12 per km. Which polynomial gives the fare for x km?", ["50x + 12", "12x + 50", "62x", "12x − 50"], 1, [
            "Fixed charge = 50; variable charge = 12 per km × x km = 12x.",
            "Fare = 12x + 50.",
          ]),
        ]),
        ch("The World of Numbers", [
          short("Show that 0.4̅7̅ (0.474747…) is rational by writing it as p/q.", [
            "Let x = 0.474747…",
            "Two digits repeat, so multiply by 100: 100x = 47.474747…",
            "Subtract: 100x − x = 47 → 99x = 47.",
            "∴ x = 47/99, which is rational.",
          ]),
          long("Prove that √2 is irrational.", [
            "Assume √2 is rational: √2 = a/b, where a, b are integers with no common factor and b ≠ 0.",
            "Squaring: 2 = a²/b² → a² = 2b², so a² is even and hence a is even.",
            "Let a = 2c. Then 4c² = 2b² → b² = 2c², so b is also even.",
            "Now a and b both have factor 2 — this contradicts 'no common factor'.",
            "∴ The assumption is false and √2 is irrational.",
          ]),
          mcq("Which of these is irrational?", ["√49", "3.75", "√5", "22/7"], 2, ["5 is not a perfect square, so √5 cannot be written as p/q."]),
        ]),
        ch("Exploring Algebraic Identities", [
          short("Find 105 × 95 using an identity.", [
            "Write as (100 + 5)(100 − 5).",
            "Use (a + b)(a − b) = a² − b².",
            "= 100² − 5² = 10000 − 25.",
            "= 9975.",
          ]),
          short("Factorise x³ + 27.", [
            "Use a³ + b³ = (a + b)(a² − ab + b²) with a = x, b = 3.",
            "x³ + 3³ = (x + 3)(x² − 3x + 9).",
          ], "moderate"),
        ]),
        ch("I'm Up and Down, and Round and Round", [
          mcq("The angle subtended by a diameter at any point on a circle is", ["45°", "60°", "90°", "180°"], 2, [
            "The angle at the centre on a diameter is 180°.",
            "The angle at the circumference is half of it: 90°.",
          ]),
          short("A chord of length 16 cm is drawn in a circle of radius 10 cm. Find its distance from the centre.", [
            "The perpendicular from the centre bisects the chord: half chord = 8 cm.",
            "By Pythagoras: d² + 8² = 10² → d² = 100 − 64 = 36.",
            "d = 6 cm.",
          ]),
        ]),
        ch("Measuring Space: Perimeter and Area", [
          short("Find the area of a triangle with sides 13 cm, 14 cm and 15 cm (Heron's formula).", [
            "s = (13 + 14 + 15)/2 = 21.",
            "Area = √[s(s − a)(s − b)(s − c)] = √[21 × 8 × 7 × 6].",
            "= √7056 = 84.",
            "∴ Area = 84 cm².",
          ]),
        ]),
        ch("The Mathematics of Maybe: Introduction to Probability", [
          short("A bag has 4 red, 5 blue and 1 green ball. One ball is drawn at random. Find P(blue) and P(not green).", [
            "Total balls = 4 + 5 + 1 = 10.",
            "P(blue) = 5/10 = 1/2.",
            "P(green) = 1/10, so P(not green) = 1 − 1/10 = 9/10.",
          ]),
          mcq("A coin is tossed. Probability of getting a head is", ["0", "1/4", "1/2", "1"], 2, ["Two equally likely outcomes, one is head: 1/2."]),
        ]),
        ch("Predicting What Comes Next: Exploring Sequences and Progressions", [
          short("Find the 20th term of the AP 3, 7, 11, 15, …", [
            "First term a = 3, common difference d = 7 − 3 = 4.",
            "aₙ = a + (n − 1)d.",
            "a₂₀ = 3 + 19 × 4 = 3 + 76 = 79.",
          ]),
        ]),
      ]),
      ...part("Part 2", [
        ch("Propositions and their Converses", [
          short("Write the converse of: 'If a quadrilateral is a square, then its diagonals are equal.' Is the converse true?", [
            "Converse: 'If the diagonals of a quadrilateral are equal, then it is a square.'",
            "Counter-example: a rectangle (not a square) also has equal diagonals.",
            "∴ The converse is false.",
          ]),
        ]),
        ch("How Quantities Combine: Understanding Data", [
          short("The marks of 6 students are 42, 56, 48, 60, 56, 38. Find the mean, median and mode.", [
            "Mean = (42 + 56 + 48 + 60 + 56 + 38)/6 = 300/6 = 50.",
            "Ordered: 38, 42, 48, 56, 56, 60 → median = (48 + 56)/2 = 52.",
            "56 occurs twice → mode = 56.",
          ]),
        ]),
        ch("The World of Algorithms", [
          short("Use Euclid's division algorithm to find HCF(420, 130).", [
            "420 = 130 × 3 + 30.",
            "130 = 30 × 4 + 10.",
            "30 = 10 × 3 + 0.",
            "The last non-zero remainder is 10, so HCF = 10.",
          ]),
        ]),
        ch("Quadrilaterals", [
          short("State the mid-point theorem and use it: D and E are mid-points of AB and AC, and BC = 12 cm. Find DE.", [
            "Mid-point theorem: the segment joining the mid-points of two sides is parallel to the third side and half of it.",
            "DE ∥ BC and DE = ½ × BC.",
            "DE = ½ × 12 = 6 cm.",
          ]),
        ]),
        ch("Two Variables, One Line", [
          short("Find two solutions of 2x + 3y = 12 and say where the line meets the axes.", [
            "x = 0 → 3y = 12 → y = 4: point (0, 4) on the y-axis.",
            "y = 0 → 2x = 12 → x = 6: point (6, 0) on the x-axis.",
            "∴ (0, 4) and (6, 0) are solutions; the line meets the axes at these points.",
          ]),
          mcq("How many solutions does a linear equation in two variables have?", ["One", "Two", "None", "Infinitely many"], 3, ["Every point on its line is a solution, and a line has infinitely many points."]),
        ]),
        ch("Math of Space: Surface Area and Volume", [
          short("Find the volume and curved surface area of a cylinder with radius 7 cm and height 10 cm (π = 22/7).", [
            "Volume = πr²h = 22/7 × 7 × 7 × 10 = 1540 cm³.",
            "CSA = 2πrh = 2 × 22/7 × 7 × 10 = 440 cm².",
          ]),
          mcq("The volume of a sphere of radius r is", ["4πr²", "(4/3)πr³", "πr²h", "(1/3)πr²h"], 1, ["Standard formula: V = (4/3)πr³."]),
        ]),
      ]),
    ],
    { continuous: true },
  ),

  syllabus(10, "maths", "Mathematics (NCERT) — prescribed for 2026–27", [
    ch("Real Numbers", [
      short("Find the HCF and LCM of 96 and 404 by prime factorisation.", [
        "96 = 2⁵ × 3 and 404 = 2² × 101.",
        "HCF = 2² = 4.",
        "LCM = 2⁵ × 3 × 101 = 9696.",
        "Check: 4 × 9696 = 38784 = 96 × 404 ✓.",
      ]),
      long("Prove that √3 is irrational.", [
        "Assume √3 = a/b with a, b co-prime integers, b ≠ 0.",
        "Then 3b² = a², so 3 divides a², hence 3 divides a. Write a = 3c.",
        "3b² = 9c² → b² = 3c², so 3 divides b as well.",
        "3 divides both a and b — contradiction with co-primality.",
        "∴ √3 is irrational.",
      ]),
    ]),
    ch("Polynomials", [
      short("Find the zeroes of x² − 2x − 8 and verify the relationship with the coefficients.", [
        "Split the middle term: x² − 4x + 2x − 8 = (x − 4)(x + 2).",
        "Zeroes: x = 4 and x = −2.",
        "Sum = 4 + (−2) = 2 = −(−2)/1 = −b/a ✓.",
        "Product = 4 × (−2) = −8 = −8/1 = c/a ✓.",
      ]),
      mcq("A quadratic polynomial whose zeroes have sum −3 and product 2 is", ["x² − 3x + 2", "x² + 3x + 2", "x² + 2x − 3", "x² − 2x + 3"], 1, ["x² − (sum)x + product = x² − (−3)x + 2 = x² + 3x + 2."]),
    ]),
    ch("Pair of Linear Equations in Two Variables", [
      long("Solve by elimination: 3x + 4y = 10 and 2x − 2y = 2.", [
        "Multiply the second equation by 2: 4x − 4y = 4.",
        "Add to the first: (3x + 4y) + (4x − 4y) = 10 + 4 → 7x = 14 → x = 2.",
        "Substitute in 2x − 2y = 2: 4 − 2y = 2 → y = 1.",
        "∴ x = 2, y = 1. Check: 3(2) + 4(1) = 10 ✓.",
      ], "moderate", 3),
      mcq("The pair x + 2y = 4 and 2x + 4y = 12 has", ["a unique solution", "no solution", "infinitely many solutions", "two solutions"], 1, [
        "a₁/a₂ = 1/2, b₁/b₂ = 2/4 = 1/2, c₁/c₂ = 4/12 = 1/3.",
        "a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → parallel lines.",
        "∴ No solution.",
      ], "moderate"),
    ]),
    ch("Quadratic Equations", [
      short("Find the nature of the roots of 2x² − 4x + 3 = 0.", [
        "a = 2, b = −4, c = 3.",
        "D = b² − 4ac = 16 − 24 = −8.",
        "D < 0, so the equation has no real roots.",
      ]),
      long("Solve 2x² + x − 6 = 0 using the quadratic formula.", [
        "a = 2, b = 1, c = −6; D = 1 + 48 = 49.",
        "x = (−b ± √D)/2a = (−1 ± 7)/4.",
        "x = 6/4 = 3/2 or x = −8/4 = −2.",
        "∴ Roots are 3/2 and −2.",
      ], "moderate", 3),
    ]),
    ch("Arithmetic Progressions", [
      short("Find the sum of the first 25 terms of the AP 7, 10, 13, …", [
        "a = 7, d = 3, n = 25.",
        "Sₙ = n/2 [2a + (n − 1)d] = 25/2 [14 + 72].",
        "= 25/2 × 86 = 25 × 43 = 1075.",
      ]),
      mcq("Which term of the AP 3, 8, 13, … is 78?", ["14th", "15th", "16th", "17th"], 2, ["78 = 3 + (n − 1)5 → 75 = 5(n − 1) → n − 1 = 15 → n = 16."], "moderate"),
    ]),
    ch("Triangles", [
      short("In △ABC, DE ∥ BC with AD = 2 cm, DB = 3 cm and AE = 4 cm. Find EC.", [
        "By the Basic Proportionality Theorem: AD/DB = AE/EC.",
        "2/3 = 4/EC.",
        "EC = (3 × 4)/2 = 6 cm.",
      ]),
      mcq("If △ABC ~ △DEF and AB/DE = 2/3, the ratio of their areas is", ["2 : 3", "4 : 9", "8 : 27", "3 : 2"], 1, ["Ratio of areas = (ratio of sides)² = (2/3)² = 4/9."]),
    ]),
    ch("Coordinate Geometry", [
      short("Find the point dividing the join of A(−1, 7) and B(4, −3) in the ratio 2 : 3.", [
        "Section formula: ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n)), with m : n = 2 : 3.",
        "x = (2 × 4 + 3 × (−1))/5 = (8 − 3)/5 = 1.",
        "y = (2 × (−3) + 3 × 7)/5 = (−6 + 21)/5 = 3.",
        "∴ The point is (1, 3).",
      ]),
      mcq("Distance between (0, 0) and (5, 12) is", ["13", "17", "7", "√17"], 0, ["√(5² + 12²) = √169 = 13."]),
    ]),
    ch("Introduction to Trigonometry", [
      short("If sin A = 3/5, find cos A and tan A (A acute).", [
        "sin A = opposite/hypotenuse = 3/5; take opposite = 3k, hypotenuse = 5k.",
        "Adjacent = √(25k² − 9k²) = 4k.",
        "cos A = 4/5 and tan A = 3/4.",
      ]),
      mcq("sin² θ + cos² θ =", ["0", "1", "2", "tan θ"], 1, ["Fundamental identity from Pythagoras: sin²θ + cos²θ = 1."]),
    ]),
    ch("Some Applications of Trigonometry", [
      short("From a point 30 m from the foot of a tower, the angle of elevation of its top is 60°. Find the height.", [
        "tan 60° = height / 30.",
        "√3 = h/30 → h = 30√3.",
        "h ≈ 30 × 1.732 = 51.96 m.",
      ], "moderate", 3),
    ]),
    ch("Circles", [
      short("A tangent PQ at P meets a line through the centre O at Q. If OP = 5 cm and OQ = 13 cm, find PQ.", [
        "The radius is perpendicular to the tangent: ∠OPQ = 90°.",
        "PQ² = OQ² − OP² = 169 − 25 = 144.",
        "PQ = 12 cm.",
      ]),
    ]),
    ch("Areas Related to Circles", [
      short("Find the area of a sector of angle 60° in a circle of radius 21 cm (π = 22/7).", [
        "Area of sector = (θ/360) × πr².",
        "= (60/360) × 22/7 × 21 × 21.",
        "= (1/6) × 1386 = 231 cm².",
      ]),
    ]),
    ch("Surface Areas and Volumes", [
      long("A solid is a hemisphere of radius 7 cm on a cylinder of the same radius and height 10 cm. Find its volume (π = 22/7).", [
        "Cylinder: πr²h = 22/7 × 49 × 10 = 1540 cm³.",
        "Hemisphere: (2/3)πr³ = (2/3) × 22/7 × 343 = 2156/3 ≈ 718.67 cm³.",
        "Total = 1540 + 718.67 ≈ 2258.67 cm³.",
      ], "hard", 3),
    ]),
    ch("Statistics", [
      short("For grouped data, the mean is 35 and the median is 36. Estimate the mode.", [
        "Empirical relation: Mode = 3 Median − 2 Mean.",
        "Mode = 3 × 36 − 2 × 35 = 108 − 70.",
        "= 38.",
      ]),
    ]),
    ch("Probability", [
      short("Two dice are thrown together. Find the probability that the sum is 8.", [
        "Total outcomes = 6 × 6 = 36.",
        "Sum 8: (2,6), (3,5), (4,4), (5,3), (6,2) → 5 outcomes.",
        "P(sum = 8) = 5/36.",
      ]),
      mcq("A card is drawn from a pack of 52. P(king) =", ["1/13", "1/4", "4/13", "1/52"], 0, ["There are 4 kings: 4/52 = 1/13."]),
    ]),
  ]),
];
