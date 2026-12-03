import { type Bank, long, mcq, short } from "../build";

/** Std 6 Ganita Prakash — extra practice, 2 Basic + 2 Moderate + 2 Hard per chapter. */
export const MATHS_6: Bank = {
  "Patterns in Mathematics": [
    mcq("What is the next number in 1, 4, 9, 16, …?", ["20", "25", "24", "36"], 1, [
      "These are square numbers: 1², 2², 3², 4².",
      "The next term is 5² = 5 × 5 = 25.",
      "∴ Next number = 25.",
    ], "basic"),
    short("Write the first five odd numbers and find their sum.", [
      "First five odd numbers: 1, 3, 5, 7, 9.",
      "Add: 1 + 3 = 4, 4 + 5 = 9, 9 + 7 = 16, 16 + 9 = 25.",
      "∴ Sum = 25 (= 5², the sum of the first n odd numbers is n²).",
    ], "basic"),
    short("Find the next two numbers: 2, 6, 12, 20, 30, …", [
      "Differences: 6−2 = 4, 12−6 = 6, 20−12 = 8, 30−20 = 10.",
      "The difference grows by 2 each time, so the next differences are 12 and 14.",
      "30 + 12 = 42 and 42 + 14 = 56.",
      "∴ Next two numbers are 42 and 56.",
    ], "moderate"),
    short("Find the 10th triangular number (1, 3, 6, 10, …).", [
      "The nth triangular number = 1 + 2 + … + n = n(n + 1) ÷ 2.",
      "For n = 10: 10 × 11 ÷ 2.",
      "= 110 ÷ 2 = 55.",
      "∴ 10th triangular number = 55.",
    ], "moderate"),
    long("Without adding one by one, find 1 + 3 + 5 + … + 99.", [
      "These are consecutive odd numbers starting from 1.",
      "Number of terms: the nth odd number is 2n − 1, so 2n − 1 = 99 ⇒ n = 50.",
      "Sum of the first n odd numbers = n².",
      "Sum = 50² = 2500.",
      "∴ 1 + 3 + 5 + … + 99 = 2500.",
    ]),
    long("Add pairs of consecutive triangular numbers (1, 3, 6, 10, 15, 21). What pattern do you see?", [
      "1 + 3 = 4 = 2².",
      "3 + 6 = 9 = 3²; 6 + 10 = 16 = 4².",
      "10 + 15 = 25 = 5²; 15 + 21 = 36 = 6².",
      "Every sum is a square number.",
      "∴ Two consecutive triangular numbers always add up to a square number (arrange their dots into a square to see why).",
    ]),
  ],
  "Lines and Angles": [
    mcq("An angle of 90° is called", ["acute", "right", "obtuse", "straight"], 1, [
      "An angle of exactly 90° is a right angle.",
      "∴ Answer: right angle.",
    ], "basic"),
    short("How many line segments can be named using three points A, B, C that are not on one line?", [
      "Each pair of points gives one segment.",
      "Pairs: AB, BC, CA.",
      "∴ 3 line segments.",
    ], "basic"),
    short("Find the angle between the hands of a clock at 3 o'clock and at 4 o'clock.", [
      "The clock face (360°) is divided into 12 equal parts.",
      "Each part = 360° ÷ 12 = 30°.",
      "At 3 o'clock the hands are 3 parts apart: 3 × 30° = 90°.",
      "At 4 o'clock: 4 × 30° = 120°.",
      "∴ 90° and 120°.",
    ], "moderate"),
    short("Through how many degrees does the minute hand turn in 20 minutes?", [
      "In 60 minutes the minute hand turns 360°.",
      "In 1 minute it turns 360° ÷ 60 = 6°.",
      "In 20 minutes: 20 × 6° = 120°.",
      "∴ 120°.",
    ], "moderate"),
    long("Classify these angles and draw a rough sketch of each: 35°, 90°, 145°, 180°, 210°.", [
      "35°: between 0° and 90° → acute angle.",
      "90°: exactly a quarter turn → right angle.",
      "145°: between 90° and 180° → obtuse angle.",
      "180°: arms form a straight line → straight angle.",
      "210°: between 180° and 360° → reflex angle.",
      "∴ Acute, right, obtuse, straight, reflex.",
    ]),
    long("How many angles are formed when 4 rays start from the same point (taking each pair of rays once)?", [
      "Each pair of rays forms one angle.",
      "Number of pairs from 4 rays = 4 × 3 ÷ 2.",
      "= 12 ÷ 2 = 6.",
      "∴ 6 angles.",
    ]),
  ],
  "Number Play": [
    mcq("Which is the largest 4-digit number using the digits 3, 0, 7, 5 once each?", ["7530", "7503", "5730", "7350"], 0, [
      "Place the biggest digit at the highest place value.",
      "Order the digits in decreasing order: 7, 5, 3, 0.",
      "∴ 7530.",
    ], "basic"),
    short("Is 5 + 4 + 3 + 2 + 1 = 15 odd or even? Without adding, how can you tell?", [
      "Count the odd numbers: 5, 3, 1 → three odd numbers.",
      "An odd count of odd numbers gives an odd sum.",
      "∴ The sum (15) is odd.",
    ], "basic"),
    short("Find the Kaprekar result after one step for 6174 and for 3524.", [
      "Kaprekar step: (digits in descending order) − (digits in ascending order).",
      "6174: 7641 − 1467 = 6174 (it repeats itself).",
      "3524: 5432 − 2345 = 3087.",
      "∴ 6174 and 3087.",
    ], "moderate"),
    short("Find a 5-digit palindrome whose digits add up to 10.", [
      "A 5-digit palindrome looks like abcba; digit sum = 2a + 2b + c.",
      "Try a = 1, b = 2: 2 + 4 + c = 10 ⇒ c = 4.",
      "Number: 12421 (check 1+2+4+2+1 = 10).",
      "∴ 12421 (other answers are possible).",
    ], "moderate"),
    long("Collatz: start at 6. If even, halve; if odd, multiply by 3 and add 1. Write the sequence until you reach 1.", [
      "6 is even → 3.",
      "3 is odd → 3 × 3 + 1 = 10.",
      "10 → 5; 5 → 16.",
      "16 → 8 → 4 → 2 → 1.",
      "∴ 6, 3, 10, 5, 16, 8, 4, 2, 1 (8 steps).",
    ]),
    long("Using each digit 1–9 once, fill a 3 × 3 magic square so that every row, column and diagonal adds to 15. What must the centre be?", [
      "Total of 1 to 9 = 45; three rows each add to 15 (45 ÷ 3).",
      "The centre is on 4 lines (row, column, two diagonals); the middle number 5 balances pairs (1,9), (2,8), (3,7), (4,6).",
      "So the centre must be 5.",
      "One square: 2 7 6 / 9 5 1 / 4 3 8.",
      "Check: 2+7+6 = 15, 2+5+8 = 15, 6+5+4 = 15. ∴ Centre = 5.",
    ]),
  ],
  "Data Handling and Presentation": [
    mcq("A graph that uses pictures/symbols to show data is a", ["bar graph", "pictograph", "line graph", "table"], 1, [
      "A pictograph shows data using pictures, each standing for a fixed number.",
      "∴ Pictograph.",
    ], "basic"),
    short("In a pictograph, 1 symbol = 5 books. How many symbols show 35 books?", [
      "Symbols = total ÷ value of one symbol.",
      "35 ÷ 5 = 7.",
      "∴ 7 symbols.",
    ], "basic"),
    short("Marks of 10 students: 4, 7, 7, 8, 5, 7, 9, 4, 6, 7. Make a tally/frequency table and find the most common mark.", [
      "4 → 2, 5 → 1, 6 → 1, 7 → 4, 8 → 1, 9 → 1.",
      "Check total frequency: 2+1+1+4+1+1 = 10. ✓",
      "The highest frequency is 4, for mark 7.",
      "∴ Most common mark = 7.",
    ], "moderate"),
    short("On a bar graph scale 1 unit = 50 students. How tall is the bar for 325 students?", [
      "Bar length = number ÷ scale.",
      "325 ÷ 50 = 6.5.",
      "∴ 6.5 units (6½ units).",
    ], "moderate"),
    long("Sales of a shop: Mon 120, Tue 90, Wed 150, Thu 60, Fri 180. Choose a scale and describe the bar graph; which day had the highest and lowest sales and what was the total?", [
      "Choose scale 1 unit = 30 items (all values divide by 30).",
      "Bar lengths: Mon 4, Tue 3, Wed 5, Thu 2, Fri 6 units.",
      "Highest: Friday (180); lowest: Thursday (60).",
      "Total = 120 + 90 + 150 + 60 + 180 = 600.",
      "∴ Friday highest, Thursday lowest, total 600 items.",
    ]),
    long("In a pictograph 1 ☺ = 8 children. A row shows 4 full ☺ and a half ☺. How many children? How would you show 30 children?", [
      "4 full symbols = 4 × 8 = 32.",
      "Half symbol = 8 ÷ 2 = 4.",
      "Total = 32 + 4 = 36 children.",
      "For 30: 30 ÷ 8 = 3 remainder 6, i.e. 3 full symbols and ¾ of a symbol (6 out of 8).",
      "∴ 36 children; 30 is shown by 3¾ symbols.",
    ]),
  ],
  "Prime Time": [
    mcq("Which of these is a prime number?", ["21", "27", "29", "33"], 2, [
      "21 = 3 × 7, 27 = 3 × 9, 33 = 3 × 11 are composite.",
      "29 has only the factors 1 and 29.",
      "∴ 29 is prime.",
    ], "basic"),
    short("List all the factors of 36.", [
      "Find factor pairs: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6.",
      "∴ Factors: 1, 2, 3, 4, 6, 9, 12, 18, 36.",
    ], "basic"),
    short("Write the prime factorisation of 180.", [
      "180 ÷ 2 = 90.",
      "90 ÷ 2 = 45.",
      "45 ÷ 3 = 15; 15 ÷ 3 = 5; 5 ÷ 5 = 1.",
      "∴ 180 = 2 × 2 × 3 × 3 × 5.",
    ], "moderate"),
    short("Check if 2,34,576 is divisible by 4, 8 and 9.", [
      "By 4: last two digits 76; 76 ÷ 4 = 19 ✓.",
      "By 8: last three digits 576; 576 ÷ 8 = 72 ✓.",
      "By 9: digit sum 2+3+4+5+7+6 = 27, divisible by 9 ✓.",
      "∴ Divisible by 4, 8 and 9.",
    ], "moderate"),
    long("Two bells ring every 12 minutes and 18 minutes. If they ring together at 9:00 am, when will they next ring together?", [
      "We need the smallest common multiple of 12 and 18.",
      "12 = 2 × 2 × 3; 18 = 2 × 3 × 3.",
      "Common multiple using highest powers: 2 × 2 × 3 × 3 = 36.",
      "They ring together every 36 minutes.",
      "∴ Next at 9:36 am.",
    ]),
    long("Are 45 and 56 co-prime? Explain using prime factors.", [
      "45 = 3 × 3 × 5.",
      "56 = 2 × 2 × 2 × 7.",
      "They share no common prime factor.",
      "So their only common factor is 1.",
      "∴ 45 and 56 are co-prime.",
    ]),
  ],
  "Perimeter and Area": [
    mcq("Perimeter of a square of side 9 cm is", ["18 cm", "36 cm", "81 cm", "27 cm"], 1, [
      "Perimeter of square = 4 × side.",
      "= 4 × 9 = 36 cm.",
      "∴ 36 cm.",
    ], "basic"),
    short("Find the area of a rectangle 14 m long and 6 m wide.", [
      "Area = length × breadth.",
      "= 14 × 6 = 84.",
      "∴ Area = 84 m².",
    ], "basic"),
    short("A rectangular park is 80 m by 50 m. How much fencing is needed for 3 rounds?", [
      "Perimeter = 2 × (l + b) = 2 × (80 + 50).",
      "= 2 × 130 = 260 m.",
      "3 rounds = 3 × 260 = 780 m.",
      "∴ 780 m of fencing.",
    ], "moderate"),
    short("A square and a rectangle have equal perimeters. The rectangle is 12 cm × 8 cm. Which has the larger area?", [
      "Perimeter of rectangle = 2 × (12 + 8) = 40 cm.",
      "Side of square = 40 ÷ 4 = 10 cm.",
      "Area of square = 10 × 10 = 100 cm²; area of rectangle = 12 × 8 = 96 cm².",
      "∴ The square has the larger area (by 4 cm²).",
    ], "moderate"),
    long("A floor 6 m × 4 m is covered with square tiles of side 20 cm. How many tiles are needed? At ₹15 per tile, find the cost.", [
      "Convert to cm: 6 m = 600 cm, 4 m = 400 cm.",
      "Floor area = 600 × 400 = 2,40,000 cm².",
      "One tile = 20 × 20 = 400 cm².",
      "Tiles = 2,40,000 ÷ 400 = 600.",
      "Cost = 600 × ₹15 = ₹9,000.",
      "∴ 600 tiles costing ₹9,000.",
    ]),
    long("A rectangular garden 30 m × 20 m has a 2 m wide path all around inside it. Find the area of the path.", [
      "Area of the whole garden = 30 × 20 = 600 m².",
      "The inner part (without the path) is (30 − 2 × 2) by (20 − 2 × 2) = 26 m × 16 m.",
      "Inner area = 26 × 16 = 416 m².",
      "Path area = 600 − 416 = 184 m².",
      "∴ Area of the path = 184 m².",
    ]),
  ],
  Fractions: [
    mcq("Which fraction is equivalent to 3/4?", ["6/9", "9/12", "12/15", "4/3"], 1, [
      "Multiply numerator and denominator of 3/4 by 3: 9/12.",
      "∴ 9/12.",
    ], "basic"),
    short("Add: 2/7 + 3/7.", [
      "Same denominator, so add numerators: 2 + 3 = 5.",
      "∴ 2/7 + 3/7 = 5/7.",
    ], "basic"),
    short("Arrange in ascending order: 2/3, 3/5, 7/10.", [
      "LCM of 3, 5, 10 = 30.",
      "2/3 = 20/30, 3/5 = 18/30, 7/10 = 21/30.",
      "Order numerators: 18 < 20 < 21.",
      "∴ 3/5 < 2/3 < 7/10.",
    ], "moderate"),
    short("Find 5/6 − 1/4.", [
      "LCM of 6 and 4 = 12.",
      "5/6 = 10/12; 1/4 = 3/12.",
      "10/12 − 3/12 = 7/12.",
      "∴ 7/12.",
    ], "moderate"),
    long("Rani ate 1/4 of a pizza and Ravi ate 2/5 of it. What fraction is left? Who ate more and by how much?", [
      "Eaten together = 1/4 + 2/5 = 5/20 + 8/20 = 13/20.",
      "Left = 1 − 13/20 = 7/20.",
      "Compare: 2/5 = 8/20 > 1/4 = 5/20, so Ravi ate more.",
      "Difference = 8/20 − 5/20 = 3/20.",
      "∴ 7/20 left; Ravi ate 3/20 more.",
    ]),
    long("Write 2 3/4 + 1 5/6 as a mixed fraction.", [
      "Convert to improper fractions: 2 3/4 = 11/4, 1 5/6 = 11/6.",
      "LCM of 4 and 6 = 12: 11/4 = 33/12, 11/6 = 22/12.",
      "Sum = 55/12.",
      "55 ÷ 12 = 4 remainder 7.",
      "∴ 4 7/12.",
    ]),
  ],
  "Playing with Constructions": [
    mcq("To draw a circle we use a", ["protractor", "compass", "set square", "divider only"], 1, [
      "A compass keeps a fixed distance (radius) from the centre.",
      "∴ Compass.",
    ], "basic"),
    short("The diameter of a circle is 9 cm. What compass opening (radius) will you use?", [
      "Radius = diameter ÷ 2.",
      "= 9 ÷ 2 = 4.5 cm.",
      "∴ Open the compass to 4.5 cm.",
    ], "basic"),
    short("Write the steps to construct a rectangle of sides 6 cm and 4 cm.", [
      "Draw AB = 6 cm.",
      "At A and B draw perpendiculars (90°) using a set square or compass.",
      "Mark AD = BC = 4 cm on the perpendiculars.",
      "Join D and C. ABCD is the required rectangle.",
    ], "moderate"),
    short("Draw a circle of radius 3.5 cm and a diameter in it. How long is the diameter? How many diameters can a circle have?", [
      "Diameter = 2 × radius = 2 × 3.5 = 7 cm.",
      "A diameter is any chord through the centre, and lines through the centre can be drawn in every direction.",
      "∴ Diameter = 7 cm; a circle has infinitely many diameters.",
    ], "moderate"),
    long("Describe how to construct a square of side 5 cm using only ruler and compass, and how to check it.", [
      "Draw PQ = 5 cm.",
      "At P construct a 90° angle with the compass (arc, then bisect a straight angle).",
      "Mark PS = 5 cm on this perpendicular.",
      "With S and Q as centres and radius 5 cm, draw arcs meeting at R.",
      "Join SR and QR. Check: both diagonals PR and QS should be equal (about 7.1 cm).",
    ]),
    long("A point P is 3 cm from A and 4 cm from B, where AB = 5 cm. How do you locate P? Measure angle APB.", [
      "Draw AB = 5 cm.",
      "With centre A and radius 3 cm draw an arc.",
      "With centre B and radius 4 cm draw an arc cutting the first arc at P.",
      "Join PA and PB to get triangle APB.",
      "Measuring with a protractor, angle APB = 90°. ∴ P is found by intersecting arcs, and APB is a right angle.",
    ]),
  ],
  Symmetry: [
    mcq("How many lines of symmetry does a square have?", ["2", "4", "1", "0"], 1, [
      "2 lines through midpoints of opposite sides.",
      "2 lines along the diagonals.",
      "∴ 4 lines of symmetry.",
    ], "basic"),
    short("Which capital letters among A, B, H, N, S have a vertical line of symmetry?", [
      "A — yes (vertical).",
      "H — yes (vertical and horizontal).",
      "B has a horizontal line only; N and S have none (only rotational).",
      "∴ A and H.",
    ], "basic"),
    short("What is the angle of rotational symmetry of an equilateral triangle?", [
      "It looks the same 3 times in a full turn.",
      "Angle = 360° ÷ 3 = 120°.",
      "∴ 120° (order 3).",
    ], "moderate"),
    short("How many lines of symmetry does a regular hexagon have, and what is its order of rotational symmetry?", [
      "Lines through opposite vertices: 3.",
      "Lines through midpoints of opposite sides: 3.",
      "Total lines = 6; it matches itself at every 60° turn, so order = 6.",
      "∴ 6 lines and rotational order 6.",
    ], "moderate"),
    long("A rectangle has 2 lines of symmetry but a square has 4. Explain why the diagonals of a rectangle are not lines of symmetry.", [
      "Fold a rectangle along its diagonal.",
      "The longer side falls on the shorter side, so the halves do not match.",
      "In a square, all sides are equal, so the diagonal fold matches exactly.",
      "∴ A rectangle (not a square) has only the 2 lines joining midpoints of opposite sides.",
    ]),
    long("Find the smallest angle of rotational symmetry of a regular octagon and list all angles less than 360° at which it looks the same.", [
      "A regular octagon has 8 equal sides, so order = 8.",
      "Smallest angle = 360° ÷ 8 = 45°.",
      "Other angles are multiples of 45°.",
      "∴ 45°, 90°, 135°, 180°, 225°, 270°, 315°.",
    ]),
  ],
  "The Other Side of Zero": [
    mcq("Which is the greatest?", ["−8", "−3", "−12", "−5"], 1, [
      "On the number line, the integer further right is greater.",
      "−3 is to the right of −5, −8 and −12.",
      "∴ −3.",
    ], "basic"),
    short("Find (−7) + 12.", [
      "Signs differ: subtract smaller value from larger, 12 − 7 = 5.",
      "Take the sign of the larger value (+12).",
      "∴ (−7) + 12 = 5.",
    ], "basic"),
    short("The temperature was −4 °C at night and 9 °C at noon. By how much did it rise?", [
      "Rise = final − initial = 9 − (−4).",
      "Subtracting a negative means adding: 9 + 4.",
      "= 13.",
      "∴ The temperature rose by 13 °C.",
    ], "moderate"),
    short("A lift is at floor −2 (basement 2). It goes up 7 floors then down 3. Where is it?", [
      "Start: −2.",
      "Up 7: −2 + 7 = 5.",
      "Down 3: 5 − 3 = 2.",
      "∴ The lift is at floor 2.",
    ], "moderate"),
    long("Evaluate (−15) − (−8) + (−6) − 4.", [
      "(−15) − (−8) = −15 + 8 = −7.",
      "−7 + (−6) = −13.",
      "−13 − 4 = −17.",
      "∴ The value is −17.",
    ]),
    long("A shopkeeper's profits (+) and losses (−) for 5 days: +350, −120, −80, +200, −410. Find the net result.", [
      "Add the profits: 350 + 200 = 550.",
      "Add the losses: 120 + 80 + 410 = 610, i.e. −610.",
      "Net = 550 + (−610) = −60.",
      "∴ Net loss of ₹60.",
    ]),
  ],
};
