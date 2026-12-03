import { ch, long, mcq, part, short, syllabus } from "./build";

/** Mathematics, Std 6–8: NCERT Ganita Prakash (NCF-SE 2023 editions). Answers are worked steps. */
export const MATHS_MIDDLE = [
  syllabus(6, "maths", "Ganita Prakash (NCERT)", [
    ch("Patterns in Mathematics", [
      mcq("What is the next triangular number in 1, 3, 6, 10, 15, …?", ["18", "20", "21", "25"], 2, [
        "Differences between terms: 2, 3, 4, 5 — each time we add one more.",
        "Next difference = 6.",
        "∴ Next triangular number = 15 + 6 = 21.",
      ]),
      short("Find the sum 1 + 3 + 5 + … + 19 using a pattern.", [
        "The sum of the first n odd numbers is n² (they form an n × n square).",
        "Odd numbers from 1 to 19: the k-th odd number is 2k − 1, so 2k − 1 = 19 gives k = 10.",
        "Sum = 10² = 100.",
        "∴ 1 + 3 + 5 + … + 19 = 100.",
      ]),
    ]),
    ch("Lines and Angles", [
      mcq("What is the angle between the hands of a clock at 3 o'clock?", ["30°", "60°", "90°", "180°"], 2, [
        "A full turn of 360° is divided into 12 hours, so each hour mark is 360° ÷ 12 = 30° apart.",
        "At 3:00 the hands are 3 hour marks apart: 3 × 30° = 90°.",
        "∴ The angle is 90° (a right angle).",
      ]),
      short("Classify the angles 35°, 90°, 145° and 180°.", [
        "An angle less than 90° is acute → 35° is acute.",
        "An angle equal to 90° is a right angle → 90° is a right angle.",
        "An angle between 90° and 180° is obtuse → 145° is obtuse.",
        "An angle equal to 180° is a straight angle → 180° is straight.",
      ], "basic"),
    ]),
    ch("Number Play", [
      short("Apply one step of the Kaprekar routine to 3524.", [
        "Arrange the digits in descending order: 5432.",
        "Arrange the digits in ascending order: 2345.",
        "Subtract: 5432 − 2345 = 3087.",
        "∴ After one step we get 3087 (repeating the routine eventually reaches 6174).",
      ]),
      mcq("Which of these numbers is a palindrome?", ["12321", "12312", "12231", "21321"], 0, [
        "A palindrome reads the same forwards and backwards.",
        "12321 reversed is 12321 ✓; the others change when reversed.",
        "∴ 12321 is a palindrome.",
      ]),
    ]),
    ch("Data Handling and Presentation", [
      short("In a pictograph one 📘 stands for 5 books. A class has 7 📘 symbols. How many books is that?", [
        "Each symbol represents 5 books.",
        "Number of symbols = 7.",
        "Books = 7 × 5 = 35.",
        "∴ The class has 35 books.",
      ], "basic"),
      mcq("Which graph is best for comparing the number of students in five clubs?", ["Bar graph", "Line graph", "Pie chart only", "Tally marks only"], 0, [
        "The data is a count for separate categories (clubs).",
        "Bars of equal width make comparison of such counts easy.",
        "∴ A bar graph is most suitable.",
      ]),
    ]),
    ch("Prime Time", [
      short("Write the prime factorisation of 360.", [
        "360 ÷ 2 = 180, 180 ÷ 2 = 90, 90 ÷ 2 = 45.",
        "45 ÷ 3 = 15, 15 ÷ 3 = 5, 5 ÷ 5 = 1.",
        "Factors used: 2, 2, 2, 3, 3, 5.",
        "∴ 360 = 2³ × 3² × 5.",
      ]),
      mcq("Which pair of numbers is co-prime?", ["12 and 18", "15 and 28", "21 and 35", "14 and 49"], 1, [
        "Co-prime numbers have no common factor other than 1.",
        "15 = 3 × 5 and 28 = 2 × 2 × 7 share no prime factor.",
        "∴ 15 and 28 are co-prime.",
      ], "moderate"),
    ]),
    ch("Perimeter and Area", [
      short("A rectangular park is 45 m long and 30 m wide. Find its perimeter and area.", [
        "Perimeter of a rectangle = 2 × (length + breadth).",
        "Perimeter = 2 × (45 + 30) = 2 × 75 = 150 m.",
        "Area of a rectangle = length × breadth = 45 × 30 = 1350 m².",
        "∴ Perimeter = 150 m, Area = 1350 m².",
      ]),
      mcq("A square has perimeter 36 cm. What is its area?", ["36 cm²", "81 cm²", "9 cm²", "144 cm²"], 1, [
        "Side = perimeter ÷ 4 = 36 ÷ 4 = 9 cm.",
        "Area = side × side = 9 × 9 = 81 cm².",
      ], "moderate"),
    ]),
    ch("Fractions", [
      short("Add 2/3 and 3/4.", [
        "LCM of the denominators 3 and 4 is 12.",
        "2/3 = 8/12 and 3/4 = 9/12.",
        "8/12 + 9/12 = 17/12.",
        "∴ 2/3 + 3/4 = 17/12 = 1 5/12.",
      ]),
      mcq("Which is greater: 5/8 or 3/5?", ["5/8", "3/5", "They are equal", "Cannot be compared"], 0, [
        "Cross-multiply: 5 × 5 = 25 and 3 × 8 = 24.",
        "25 > 24, so 5/8 > 3/5.",
      ], "moderate"),
    ]),
    ch("Playing with Constructions", [
      short("List the steps to construct a rectangle of length 6 cm and breadth 4 cm using ruler and compass.", [
        "Draw AB = 6 cm with a ruler.",
        "At A and at B, construct perpendiculars (90°) using the compass.",
        "On each perpendicular mark AD = 4 cm and BC = 4 cm with the compass.",
        "Join D and C. ABCD is the required rectangle; check that DC measures 6 cm.",
      ]),
    ]),
    ch("Symmetry", [
      mcq("How many lines of symmetry does an equilateral triangle have?", ["1", "2", "3", "0"], 2, [
        "Each line from a vertex to the midpoint of the opposite side folds the triangle onto itself.",
        "There are 3 vertices, so there are 3 such lines.",
      ]),
      short("What is the order of rotational symmetry of a square?", [
        "A square looks the same after turning through 90°, 180°, 270° and 360°.",
        "That is 4 positions in one full turn.",
        "∴ Order of rotational symmetry = 4.",
      ]),
    ]),
    ch("The Other Side of Zero", [
      short("The temperature was −5 °C at night and rose by 8 °C by noon. What was the noon temperature?", [
        "Start at −5 on the number line.",
        "Rising by 8 means moving 8 steps to the right: −5 + 8.",
        "−5 + 8 = 3.",
        "∴ Noon temperature = 3 °C.",
      ]),
      mcq("What is (−7) − (−3)?", ["−10", "−4", "4", "10"], 1, [
        "Subtracting a negative is the same as adding its positive: (−7) − (−3) = −7 + 3.",
        "−7 + 3 = −4.",
      ], "moderate"),
    ]),
  ]),

  syllabus(7, "maths", "Ganita Prakash Part 1 & Part 2 (NCERT)", [
    ...part("Part 1", [
      ch("Large Numbers Around Us", [
        short("Write 3,45,60,200 in words (Indian system) and with international commas.", [
          "Indian grouping: 3,45,60,200 → 3 crore 45 lakh 60 thousand 200.",
          "In words: three crore forty-five lakh sixty thousand two hundred.",
          "International grouping (threes from the right): 34,560,200.",
          "∴ 34,560,200 = thirty-four million five hundred sixty thousand two hundred.",
        ]),
        mcq("How many lakhs make one crore?", ["10", "100", "1000", "10,000"], 1, [
          "1 crore = 1,00,00,000 and 1 lakh = 1,00,000.",
          "1,00,00,000 ÷ 1,00,000 = 100.",
        ]),
      ]),
      ch("Arithmetic Expressions", [
        short("Evaluate 48 − 6 × (5 + 3) ÷ 4.", [
          "Brackets first: 5 + 3 = 8.",
          "Then × and ÷ from left to right: 6 × 8 = 48, then 48 ÷ 4 = 12.",
          "Finally subtract: 48 − 12 = 36.",
          "∴ Value = 36.",
        ]),
        mcq("Which expression equals 30?", ["5 + 5 × 3", "(5 + 5) × 3", "5 × 5 + 3", "5 + 5 + 3"], 1, [
          "(5 + 5) × 3 = 10 × 3 = 30.",
          "5 + 5 × 3 = 5 + 15 = 20, so brackets change the value.",
        ]),
      ]),
      ch("A Peek Beyond the Point", [
        short("Arrange 0.5, 0.45, 0.405 and 0.54 in ascending order.", [
          "Write all with three decimal places: 0.500, 0.450, 0.405, 0.540.",
          "Compare as thousandths: 405 < 450 < 500 < 540.",
          "∴ 0.405 < 0.45 < 0.5 < 0.54.",
        ]),
        mcq("2.35 + 1.7 = ?", ["3.42", "4.05", "4.5", "3.105"], 1, [
          "Line up the decimal points: 2.35 + 1.70.",
          "2.35 + 1.70 = 4.05.",
        ]),
      ]),
      ch("Expressions using Letter-Numbers", [
        short("A pen costs ₹p and a notebook costs ₹(p + 15). Write the cost of 3 pens and 2 notebooks, and find it when p = 10.", [
          "Cost of 3 pens = 3p.",
          "Cost of 2 notebooks = 2(p + 15) = 2p + 30.",
          "Total = 3p + 2p + 30 = 5p + 30.",
          "When p = 10: 5 × 10 + 30 = 80.",
          "∴ Total cost = ₹(5p + 30) = ₹80.",
        ]),
        mcq("Simplify 4x + 7 − x + 2.", ["3x + 9", "5x + 9", "3x + 5", "4x + 9"], 0, [
          "Group like terms: (4x − x) + (7 + 2).",
          "= 3x + 9.",
        ]),
      ]),
      ch("Parallel and Intersecting Lines", [
        short("Two lines intersect and one angle is 65°. Find the other three angles.", [
          "Vertically opposite angles are equal, so the opposite angle = 65°.",
          "Angles on a straight line add to 180°, so each adjacent angle = 180° − 65° = 115°.",
          "∴ The four angles are 65°, 115°, 65°, 115°.",
        ]),
        mcq("When a transversal cuts two parallel lines, corresponding angles are", ["supplementary", "equal", "complementary", "always 90°"], 1, [
          "Corresponding angles are in matching positions at each intersection.",
          "With parallel lines they are equal.",
        ]),
      ]),
      ch("Number Play", [
        short("Without adding, decide whether 37 + 52 + 19 is odd or even.", [
          "Odd + even = odd, so 37 + 52 is odd.",
          "Odd + odd = even, so (odd) + 19 is even.",
          "∴ The sum is even (it is 108).",
        ]),
        mcq("In a 3 × 3 magic square using 1 to 9, the magic sum is", ["12", "15", "18", "45"], 1, [
          "Sum of 1 to 9 = 45.",
          "The 3 rows share this total equally: 45 ÷ 3 = 15.",
        ], "moderate"),
      ]),
      ch("A Tale of Three Intersecting Lines", [
        short("Two angles of a triangle are 48° and 67°. Find the third angle.", [
          "Angle sum of a triangle = 180°.",
          "Sum of the given angles = 48° + 67° = 115°.",
          "Third angle = 180° − 115° = 65°.",
        ]),
        mcq("Can 4 cm, 5 cm and 10 cm form a triangle?", ["Yes", "No"], 1, [
          "Triangle inequality: the sum of any two sides must be greater than the third side.",
          "4 + 5 = 9, which is less than 10.",
          "∴ No triangle is possible.",
        ], "moderate"),
      ]),
      ch("Working with Fractions", [
        short("Find 3/4 × 2/9 and 3/4 ÷ 2/9.", [
          "Product: (3 × 2)/(4 × 9) = 6/36 = 1/6.",
          "Division: multiply by the reciprocal → 3/4 × 9/2.",
          "= 27/8 = 3 3/8.",
          "∴ 3/4 × 2/9 = 1/6 and 3/4 ÷ 2/9 = 27/8.",
        ]),
        mcq("What is 2/5 of 45?", ["9", "18", "20", "22.5"], 1, ["45 ÷ 5 = 9.", "9 × 2 = 18."]),
      ]),
    ]),
    ...part("Part 2", [
      ch("Geometric Twins", [
        mcq("Which condition is NOT enough to prove two triangles congruent?", ["SSS", "SAS", "ASA", "AAA"], 3, [
          "Equal angles (AAA) only fix the shape, not the size.",
          "SSS, SAS and ASA fix both shape and size.",
          "∴ AAA is not a congruence condition.",
        ]),
        short("In △ABC and △PQR, AB = PQ = 5 cm, ∠B = ∠Q = 60°, BC = QR = 7 cm. Are they congruent? State the rule.", [
          "Two sides are equal: AB = PQ and BC = QR.",
          "The included angle is equal: ∠B = ∠Q.",
          "∴ △ABC ≅ △PQR by the SAS rule.",
        ]),
      ]),
      ch("Operations with Integers", [
        short("Evaluate (−8) × 5 + (−24) ÷ (−6).", [
          "(−8) × 5 = −40 (negative × positive is negative).",
          "(−24) ÷ (−6) = 4 (negative ÷ negative is positive).",
          "−40 + 4 = −36.",
        ]),
        mcq("(−3) × (−4) × (−2) = ?", ["24", "−24", "−9", "9"], 1, [
          "(−3) × (−4) = 12.",
          "12 × (−2) = −24.",
        ]),
      ]),
      ch("Finding Common Ground", [
        short("Find the HCF and LCM of 24 and 36.", [
          "24 = 2³ × 3 and 36 = 2² × 3².",
          "HCF = lowest powers of common primes = 2² × 3 = 12.",
          "LCM = highest powers of all primes = 2³ × 3² = 72.",
          "Check: HCF × LCM = 12 × 72 = 864 = 24 × 36 ✓.",
        ]),
        mcq("Bells ring every 6 and 8 minutes. If they ring together now, when do they next ring together?", ["After 14 min", "After 24 min", "After 48 min", "After 2 min"], 1, [
          "We need the LCM of 6 and 8.",
          "LCM(6, 8) = 24.",
          "∴ After 24 minutes.",
        ], "moderate"),
      ]),
      ch("Another Peek Beyond the Point", [
        short("Find 4.6 × 0.25 and 7.2 ÷ 0.3.", [
          "46 × 25 = 1150; total decimal places = 1 + 2 = 3 → 4.6 × 0.25 = 1.150 = 1.15.",
          "7.2 ÷ 0.3: multiply both by 10 → 72 ÷ 3 = 24.",
          "∴ 1.15 and 24.",
        ]),
      ]),
      ch("Connecting the Dots", [
        short("Find the mean and median of 12, 15, 9, 18, 21.", [
          "Sum = 12 + 15 + 9 + 18 + 21 = 75; number of values = 5.",
          "Mean = 75 ÷ 5 = 15.",
          "Arrange in order: 9, 12, 15, 18, 21. The middle (3rd) value is 15.",
          "∴ Mean = 15, Median = 15.",
        ]),
        mcq("The mode of 3, 5, 5, 7, 8, 5, 3 is", ["3", "5", "7", "8"], 1, ["5 occurs three times, more than any other value."]),
      ]),
      ch("Constructions and Tilings", [
        mcq("Which regular polygon can NOT tile a flat surface by itself?", ["Equilateral triangle", "Square", "Regular hexagon", "Regular pentagon"], 3, [
          "Tiles meeting at a point must make 360°.",
          "Interior angles: triangle 60° (6 fit), square 90° (4 fit), hexagon 120° (3 fit).",
          "Pentagon 108°: 360 ÷ 108 is not a whole number, so gaps remain.",
        ], "moderate"),
      ]),
      ch("Finding the Unknown", [
        short("Solve: 3x − 7 = 2x + 5.", [
          "Subtract 2x from both sides: x − 7 = 5.",
          "Add 7 to both sides: x = 12.",
          "Check: 3(12) − 7 = 29 and 2(12) + 5 = 29 ✓.",
        ]),
        long("The sum of three consecutive even numbers is 78. Find them.", [
          "Let the numbers be x, x + 2 and x + 4.",
          "x + (x + 2) + (x + 4) = 78 → 3x + 6 = 78.",
          "3x = 72 → x = 24.",
          "∴ The numbers are 24, 26 and 28 (check: 24 + 26 + 28 = 78 ✓).",
        ], "moderate", 3),
      ]),
    ]),
  ]),

  syllabus(8, "maths", "Ganita Prakash Part 1 & Part 2 (NCERT)", [
    ...part("Part 1", [
      ch("A Square and A Cube", [
        short("Find √1764 by prime factorisation.", [
          "1764 = 2 × 2 × 3 × 3 × 7 × 7.",
          "Pair equal factors: (2 × 2)(3 × 3)(7 × 7).",
          "Take one from each pair: 2 × 3 × 7 = 42.",
          "∴ √1764 = 42.",
        ]),
        mcq("What is the cube root of 2744?", ["12", "14", "16", "18"], 1, ["2744 = 2³ × 7³.", "∛2744 = 2 × 7 = 14."], "moderate"),
      ]),
      ch("Power Play", [
        short("Simplify (2⁵ × 2³) ÷ 2⁴.", [
          "aᵐ × aⁿ = aᵐ⁺ⁿ: 2⁵ × 2³ = 2⁸.",
          "aᵐ ÷ aⁿ = aᵐ⁻ⁿ: 2⁸ ÷ 2⁴ = 2⁴.",
          "2⁴ = 16.",
        ]),
        mcq("Write 0.00052 in standard form.", ["5.2 × 10⁻⁴", "52 × 10⁻⁵", "5.2 × 10⁴", "0.52 × 10⁻³"], 0, [
          "Move the decimal 4 places right to get 5.2.",
          "Moving right means a negative power: 5.2 × 10⁻⁴.",
        ], "moderate"),
      ]),
      ch("A Story of Numbers", [
        short("Convert the binary number 1011₂ to a decimal number.", [
          "Place values from the right: 1, 2, 4, 8.",
          "1011₂ = 1×8 + 0×4 + 1×2 + 1×1.",
          "= 8 + 0 + 2 + 1 = 11.",
        ]),
        mcq("Which civilisation gave the place-value system with zero that we use today?", ["Roman", "Indian", "Greek", "Egyptian"], 1, [
          "Indian mathematicians developed the decimal place-value system with zero.",
          "It reached Europe through Arab scholars ('Hindu–Arabic numerals').",
        ]),
      ]),
      ch("Quadrilaterals", [
        short("Three angles of a quadrilateral are 75°, 90° and 105°. Find the fourth.", [
          "Angle sum of a quadrilateral = 360°.",
          "75° + 90° + 105° = 270°.",
          "Fourth angle = 360° − 270° = 90°.",
        ]),
        mcq("The diagonals of a rhombus", ["are equal", "bisect each other at right angles", "never meet", "are parallel"], 1, [
          "A rhombus is a parallelogram, so its diagonals bisect each other.",
          "All sides are equal, which makes the diagonals perpendicular.",
        ]),
      ]),
      ch("Number Play", [
        short("Is 7,425 divisible by 9 and by 5?", [
          "Divisibility by 9: digit sum 7 + 4 + 2 + 5 = 18, which is divisible by 9 ✓.",
          "Divisibility by 5: last digit is 5 ✓.",
          "∴ 7,425 is divisible by both 9 and 5 (7425 = 45 × 165).",
        ]),
      ]),
      ch("We Distribute, Yet Things Multiply", [
        short("Expand (x + 4)(x − 3).", [
          "Distribute: x(x − 3) + 4(x − 3).",
          "= x² − 3x + 4x − 12.",
          "= x² + x − 12.",
        ]),
        mcq("Using (a − b)² = a² − 2ab + b², find 98².", ["9604", "9804", "9600", "9404"], 0, [
          "98 = 100 − 2.",
          "(100 − 2)² = 10000 − 400 + 4.",
          "= 9604.",
        ], "moderate"),
      ]),
      ch("Proportional Reasoning-1", [
        short("A recipe uses flour and sugar in the ratio 5 : 2. How much sugar goes with 750 g of flour?", [
          "Flour : sugar = 5 : 2, so sugar = flour × 2/5.",
          "Sugar = 750 × 2/5.",
          "= 300 g.",
        ]),
      ]),
    ]),
    ...part("Part 2", [
      ch("Fractions in Disguise", [
        short("A school bag marked ₹1,200 is sold at a 15% discount. Find the selling price.", [
          "Discount = 15% of 1200 = 15/100 × 1200 = ₹180.",
          "Selling price = 1200 − 180 = ₹1,020.",
        ]),
        mcq("Express 3/8 as a percentage.", ["37.5%", "38%", "30%", "62.5%"], 0, ["3/8 × 100 = 300/8.", "= 37.5%."]),
      ]),
      ch("The Baudhayana-Pythagoras Theorem", [
        short("A ladder 13 m long reaches a window 12 m high. How far is its foot from the wall?", [
          "The wall, ground and ladder form a right triangle with the ladder as hypotenuse.",
          "(base)² + 12² = 13² → (base)² = 169 − 144 = 25.",
          "base = √25 = 5.",
          "∴ The foot of the ladder is 5 m from the wall.",
        ]),
        mcq("Which is a Pythagorean triplet?", ["(5, 12, 13)", "(4, 6, 8)", "(2, 3, 4)", "(6, 7, 9)"], 0, ["5² + 12² = 25 + 144 = 169 = 13² ✓."]),
      ]),
      ch("Proportional Reasoning-2", [
        short("12 workers build a wall in 10 days. How many days will 15 workers take?", [
          "More workers → fewer days: inverse proportion, so workers × days is constant.",
          "12 × 10 = 15 × d.",
          "d = 120 ÷ 15 = 8.",
          "∴ 8 days.",
        ]),
      ]),
      ch("Exploring Some Geometric Themes", [
        mcq("For any polyhedron, Euler's formula is", ["F + V − E = 2", "F + E − V = 2", "V + E − F = 2", "F + V + E = 2"], 0, [
          "Euler's formula: faces + vertices − edges = 2.",
          "Cube check: 6 + 8 − 12 = 2 ✓.",
        ], "moderate"),
      ]),
      ch("Tales by Dots and Lines", [
        short("A line graph shows a plant's height: 2 cm (week 1), 5 cm (week 2), 9 cm (week 3). In which week did it grow most?", [
          "Growth in week 2 = 5 − 2 = 3 cm.",
          "Growth in week 3 = 9 − 5 = 4 cm.",
          "∴ It grew most in week 3 (steepest part of the graph).",
        ]),
      ]),
      ch("Algebra Play", [
        short("Think of a number, double it, add 6, halve the result and subtract the number. Show the answer is always 3.", [
          "Let the number be n.",
          "Double and add 6: 2n + 6.",
          "Halve: (2n + 6) ÷ 2 = n + 3.",
          "Subtract the number: n + 3 − n = 3.",
          "∴ The answer is always 3, whatever n is.",
        ]),
      ]),
      ch("Area", [
        short("Find the area of a trapezium with parallel sides 10 cm and 6 cm and height 5 cm.", [
          "Area of a trapezium = ½ × (sum of parallel sides) × height.",
          "= ½ × (10 + 6) × 5.",
          "= ½ × 16 × 5 = 40 cm².",
        ]),
        mcq("The area of a circle of radius 7 cm is (π = 22/7)", ["44 cm²", "154 cm²", "49 cm²", "308 cm²"], 1, ["Area = πr² = 22/7 × 7 × 7.", "= 22 × 7 = 154 cm²."]),
      ]),
    ]),
  ]),
];
