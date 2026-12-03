import { type Bank, long, short, tx } from "../build";

/** NCERT Mathematics textbook exercise questions (Std 6–9: Ganita Prakash / Ganita Manjari; Std 10: rationalised edition). */
export const TB_CBSE_MATHS: Record<string, Bank> = {
  "cbse-6-maths": {
    "Patterns in Mathematics": [
      tx(short("Write the first 6 square numbers and the first 6 cube numbers. What pattern do you see in their differences?", ["Squares: 1, 4, 9, 16, 25, 36.", "Differences: 3, 5, 7, 9, 11 — consecutive odd numbers.", "Cubes: 1, 8, 27, 64, 125, 216."], "basic"), "Figure it Out"),
      tx(short("What happens when you add up the first 1, 2, 3, 4… odd numbers? Why?", ["1 = 1, 1 + 3 = 4, 1 + 3 + 5 = 9, 1 + 3 + 5 + 7 = 16.", "The sums are square numbers.", "Each new odd number adds an L-shaped border that turns an n × n square into (n+1) × (n+1)."]), "Figure it Out"),
    ],
    "Lines and Angles": [
      tx(short("Name the types of angles: 75°, 90°, 130°, 180°, 270°.", ["75° — acute.", "90° — right.", "130° — obtuse.", "180° — straight.", "270° — reflex."], "basic"), "Figure it Out"),
      tx(short("What is the angle turned by the minute hand from 3:00 to 3:20?", ["The minute hand turns 360° in 60 minutes → 6° per minute.", "In 20 minutes: 20 × 6° = 120°."]), "Figure it Out"),
    ],
    "Number Play": [
      tx(short("Use the Kaprekar routine on 6721 for one step.", ["Descending: 7621; ascending: 1267.", "7621 − 1267 = 6354."], "basic"), "Figure it Out"),
      tx(short("Find a 5-digit palindrome whose digit sum is 9.", ["Form abcba with 2a + 2b + c = 9.", "Take a = 1, b = 1 → c = 5.", "Example: 11511 (1 + 1 + 5 + 1 + 1 = 9)."]), "Figure it Out"),
    ],
    "Data Handling and Presentation": [
      tx(short("A pictograph shows 1 symbol = 10 students. How many symbols represent 45 students?", ["45 ÷ 10 = 4.5.", "Draw 4 full symbols and half a symbol."], "basic"), "Figure it Out"),
      tx(short("Why is a bar graph better than a pictograph for large numbers?", ["Drawing many symbols is tedious.", "Bars use a scale and are easy to compare.", "Exact values can be read from the axis."]), "Figure it Out"),
    ],
    "Prime Time": [
      tx(short("Find all prime numbers between 40 and 60.", ["Check each number for factors other than 1 and itself.", "Primes: 41, 43, 47, 53, 59."], "basic"), "Figure it Out"),
      tx(short("Find the prime factorisation of 168.", ["168 = 2 × 84 = 2 × 2 × 42 = 2 × 2 × 2 × 21.", "21 = 3 × 7.", "168 = 2³ × 3 × 7."]), "Figure it Out"),
    ],
    "Perimeter and Area": [
      tx(short("Find the perimeter of a rectangle 12 cm long and 8 cm wide.", ["P = 2 × (12 + 8) = 40 cm."], "basic"), "Figure it Out"),
      tx(short("A square and a rectangle have the same perimeter 24 cm. The rectangle is 8 cm long. Which has more area?", ["Square side = 24 ÷ 4 = 6 cm; area = 36 cm².", "Rectangle breadth = 12 − 8 = 4 cm; area = 32 cm².", "The square has more area."]), "Figure it Out"),
    ],
    "Fractions": [
      tx(short("Arrange in ascending order: 2/3, 3/4, 5/8.", ["LCM 24: 16/24, 18/24, 15/24.", "Order: 5/8 < 2/3 < 3/4."], "basic"), "Figure it Out"),
      tx(short("Find 3/4 + 5/6 − 1/2.", ["LCM 12: 9/12 + 10/12 − 6/12.", "= 13/12 = 1 1/12."]), "Figure it Out"),
    ],
    "Playing with Constructions": [
      tx(short("Construct a rectangle 6 cm × 4 cm and measure its diagonals. What do you notice?", ["Draw AB = 6 cm; draw right angles at A and B.", "Mark AD = BC = 4 cm and join DC.", "Both diagonals measure about 7.2 cm — they are equal."], "basic"), "Figure it Out"),
      tx(short("Construct a square of side 5 cm using a compass and ruler — write the steps.", ["Draw AB = 5 cm.", "At A and B construct 90° angles.", "Mark AD = BC = 5 cm with the compass.", "Join DC; check DC = 5 cm."]), "Figure it Out"),
    ],
    "Symmetry": [
      tx(short("How many lines of symmetry does a regular hexagon have?", ["3 lines through opposite vertices.", "3 lines through midpoints of opposite sides.", "Total 6."], "basic"), "Figure it Out"),
      tx(short("What is the angle of rotational symmetry of an equilateral triangle?", ["It looks the same after turns of 120°, 240°, 360°.", "Smallest angle = 120°; order 3."]), "Figure it Out"),
    ],
    "The Other Side of Zero": [
      tx(short("Evaluate: (−8) + 5, 7 − (−4), (−3) − (−9).", ["(−8) + 5 = −3.", "7 − (−4) = 7 + 4 = 11.", "(−3) − (−9) = −3 + 9 = 6."], "basic"), "Figure it Out"),
      tx(short("A lift is at floor −2 (basement). It goes up 7 floors and down 3. Where is it now?", ["−2 + 7 = 5.", "5 − 3 = 2.", "It is at floor 2."]), "Figure it Out"),
    ],
  },
  "cbse-7-maths": {
    "Large Numbers Around Us": [
      tx(short("Write 4,56,78,902 in words in the Indian system.", ["Four crore fifty-six lakh seventy-eight thousand nine hundred two."], "basic"), "Figure it Out"),
      tx(short("How many lakhs make one crore? How many thousands make one million?", ["100 lakh = 1 crore.", "1000 thousand = 1 million.", "So 10 lakh = 1 million."]), "Figure it Out"),
    ],
    "Arithmetic Expressions": [
      tx(short("Evaluate 18 − 6 × 2 + 4.", ["Multiplication first: 6 × 2 = 12.", "18 − 12 + 4 = 10."], "basic"), "Figure it Out"),
      tx(short("Insert brackets to make 4 + 6 × 5 = 50 true.", ["(4 + 6) × 5 = 10 × 5 = 50."]), "Figure it Out"),
    ],
    "A Peek Beyond the Point": [
      tx(short("Write 3.47 as a sum of place values.", ["3 + 4/10 + 7/100."], "basic"), "Figure it Out"),
      tx(short("Compare 0.5 and 0.45. Which is greater?", ["0.5 = 0.50.", "50 hundredths > 45 hundredths.", "0.5 > 0.45."]), "Figure it Out"),
    ],
    "Expressions using Letter-Numbers": [
      tx(short("A pen costs ₹ p and a notebook ₹ n. Write the cost of 3 pens and 2 notebooks.", ["3p + 2n rupees."], "basic"), "Figure it Out"),
      tx(short("Simplify 5a + 3b − 2a + b.", ["Like terms: 5a − 2a = 3a; 3b + b = 4b.", "= 3a + 4b."]), "Figure it Out"),
    ],
    "Parallel and Intersecting Lines": [
      tx(short("Two lines intersect and one angle is 40°. Find the other three.", ["Vertically opposite: 40°.", "Linear pair: 140°, 140°."], "basic"), "Figure it Out"),
      tx(short("A transversal cuts two parallel lines; an alternate interior angle is 65°. Find the co-interior angle.", ["Alternate interior angles are equal: 65°.", "Co-interior angles add to 180°: 115°."]), "Figure it Out"),
    ],
    "Number Play": [
      tx(short("Is 2,357 divisible by 3? Why?", ["Digit sum = 17, not a multiple of 3.", "So 2357 is not divisible by 3."], "basic"), "Figure it Out"),
      tx(short("Fill a 3 × 3 magic square with 1–9 so each row sums to 15 — give the centre number and why.", ["Total of 1 to 9 = 45; each row = 45 ÷ 3 = 15.", "The centre is in 4 lines; it must be 5.", "One magic square: 2 7 6 / 9 5 1 / 4 3 8."]), "Figure it Out"),
    ],
    "A Tale of Three Intersecting Lines": [
      tx(short("Can a triangle have angles 50°, 60°, 80°? Why?", ["Sum = 190°, but angle sum must be 180°.", "No such triangle."], "basic"), "Figure it Out"),
      tx(short("Can sides 4 cm, 5 cm, 10 cm form a triangle?", ["4 + 5 = 9 < 10.", "Triangle inequality fails — no."]), "Figure it Out"),
    ],
    "Working with Fractions": [
      tx(short("Find 2/3 × 9/10.", ["= 18/30 = 3/5."], "basic"), "Figure it Out"),
      tx(short("How many 3/4 m pieces can be cut from 6 m of ribbon?", ["6 ÷ 3/4 = 6 × 4/3 = 8 pieces."]), "Figure it Out"),
    ],
    "Geometric Twins": [
      tx(short("State the SSS congruence condition.", ["If three sides of one triangle equal three sides of another, the triangles are congruent."], "basic"), "Figure it Out"),
      tx(short("△ABC ≅ △PQR with AB = 5, BC = 7, ∠B = 60°. Write PQ, QR, ∠Q.", ["Corresponding parts are equal.", "PQ = 5, QR = 7, ∠Q = 60°."]), "Figure it Out"),
    ],
    "Operations with Integers": [
      tx(short("Find (−6) × (−7) and (−56) ÷ 8.", ["(−6) × (−7) = 42.", "(−56) ÷ 8 = −7."], "basic"), "Figure it Out"),
      tx(short("Evaluate (−3) × 4 + (−12) ÷ (−3).", ["(−3) × 4 = −12.", "(−12) ÷ (−3) = 4.", "−12 + 4 = −8."]), "Figure it Out"),
    ],
    "Finding Common Ground": [
      tx(short("Find the HCF of 36 and 48.", ["36 = 2² × 3², 48 = 2⁴ × 3.", "HCF = 2² × 3 = 12."], "basic"), "Figure it Out"),
      tx(short("Find the LCM of 8, 12 and 18.", ["8 = 2³, 12 = 2² × 3, 18 = 2 × 3².", "LCM = 2³ × 3² = 72."]), "Figure it Out"),
    ],
    "Another Peek Beyond the Point": [
      tx(short("Find 2.5 × 0.4.", ["25 × 4 = 100; two decimal places → 1.00 = 1."], "basic"), "Figure it Out"),
      tx(short("Divide 7.2 by 0.08.", ["Multiply both by 100: 720 ÷ 8.", "= 90."]), "Figure it Out"),
    ],
    "Connecting the Dots": [
      tx(short("Find the mean of 4, 7, 9, 10, 15.", ["Sum = 45; n = 5.", "Mean = 9."], "basic"), "Figure it Out"),
      tx(short("Find the median of 12, 5, 9, 20, 7, 15.", ["Order: 5, 7, 9, 12, 15, 20.", "Median = (9 + 12)/2 = 10.5."]), "Figure it Out"),
    ],
    "Constructions and Tilings": [
      tx(short("Which regular polygons can tile a floor by themselves?", ["Equilateral triangles (6 × 60° = 360°).", "Squares (4 × 90°).", "Regular hexagons (3 × 120°)."], "basic"), "Figure it Out"),
      tx(short("Why can't regular pentagons tile a plane?", ["Each angle is 108°.", "360° ÷ 108° = 3.33…, not a whole number.", "Gaps are left."]), "Figure it Out"),
    ],
    "Finding the Unknown": [
      tx(short("Solve 3x + 5 = 20.", ["3x = 15 → x = 5."], "basic"), "Figure it Out"),
      tx(short("Ravi's age is 4 more than twice Meena's. Ravi is 30. Find Meena's age.", ["2m + 4 = 30.", "2m = 26 → m = 13 years."]), "Figure it Out"),
    ],
  },
  "cbse-8-maths": {
    "A Square and A Cube": [
      tx(short("Find √1764 by prime factorisation.", ["1764 = 2² × 3² × 7².", "√1764 = 2 × 3 × 7 = 42."], "basic"), "Figure it Out"),
      tx(short("Find the smallest number by which 392 must be multiplied to get a perfect cube.", ["392 = 2³ × 7².", "Need one more 7.", "Multiply by 7 → 2744 = 14³."]), "Figure it Out"),
    ],
    "Power Play": [
      tx(short("Simplify (2³ × 2⁵) ÷ 2⁴.", ["2⁸ ÷ 2⁴ = 2⁴ = 16."], "basic"), "Figure it Out"),
      tx(short("Write 0.000056 in standard (scientific) form.", ["5.6 × 10⁻⁵."]), "Figure it Out"),
    ],
    "A Story of Numbers": [
      tx(short("Write 2025 in Roman numerals.", ["2000 = MM, 20 = XX, 5 = V.", "MMXXV."], "basic"), "Figure it Out"),
      tx(short("Why is a place value system with zero more efficient than Roman numerals?", ["Each digit's value depends on position.", "Zero marks empty places.", "Large numbers and calculations become easy."]), "Figure it Out"),
    ],
    "Quadrilaterals": [
      tx(short("In a parallelogram one angle is 70°. Find the others.", ["Opposite angle 70°; adjacent angles 110°, 110°."], "basic"), "Figure it Out"),
      tx(short("The diagonals of a rhombus are 10 cm and 24 cm. Find its side.", ["Diagonals bisect at right angles: halves 5 and 12.", "Side = √(25 + 144) = 13 cm."]), "Figure it Out"),
    ],
    "Number Play": [
      tx(short("Show that the sum of three consecutive numbers is divisible by 3.", ["n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)."], "basic"), "Figure it Out"),
      tx(short("Find the digits A and B if 3A × 4 = 1B2.", ["A × 4 ends in 2 → A = 3 or 8.", "33 × 4 = 132 → B = 3.", "38 × 4 = 152 → B = 5. Both work."]), "Figure it Out"),
    ],
    "We Distribute, Yet Things Multiply": [
      tx(short("Expand (x + 4)(x − 3).", ["x² − 3x + 4x − 12 = x² + x − 12."], "basic"), "Figure it Out"),
      tx(short("Find 98 × 102 using an identity.", ["(100 − 2)(100 + 2) = 100² − 2².", "= 10000 − 4 = 9996."]), "Figure it Out"),
    ],
    "Proportional Reasoning-1": [
      tx(short("Are 3 : 5 and 12 : 20 proportional?", ["12/20 = 3/5.", "Yes."], "basic"), "Figure it Out"),
      tx(short("A map uses 1 cm : 25 km. Two towns are 6.4 cm apart on the map. Find the real distance.", ["6.4 × 25 = 160 km."]), "Figure it Out"),
    ],
    "Fractions in Disguise": [
      tx(short("Convert 3/8 into a percentage.", ["3/8 × 100 = 37.5%."], "basic"), "Figure it Out"),
      tx(short("A price rises from ₹ 400 to ₹ 460. Find the percentage increase.", ["Increase = 60.", "60/400 × 100 = 15%."]), "Figure it Out"),
    ],
    "The Baudhayana-Pythagoras Theorem": [
      tx(short("Check if 8, 15, 17 form a right triangle.", ["8² + 15² = 64 + 225 = 289 = 17².", "Yes."], "basic"), "Figure it Out"),
      tx(short("Find the diagonal of a rectangle 9 m × 12 m.", ["d = √(81 + 144) = √225 = 15 m."]), "Figure it Out"),
    ],
    "Proportional Reasoning-2": [
      tx(short("Divide ₹ 900 in the ratio 2 : 3 : 4.", ["Total parts = 9; 1 part = 100.", "₹ 200, ₹ 300, ₹ 400."], "basic"), "Figure it Out"),
      tx(short("12 workers finish a job in 10 days. How many days for 15 workers?", ["Inverse proportion: 12 × 10 = 120 worker-days.", "120 ÷ 15 = 8 days."]), "Figure it Out"),
    ],
    "Exploring Some Geometric Themes": [
      tx(short("What is a fractal? Give an example.", ["A shape with self-similar patterns at smaller scales.", "Example: Sierpinski triangle."], "basic"), "Figure it Out"),
      tx(short("Count faces, edges, vertices of a square pyramid and verify Euler's formula.", ["F = 5, V = 5, E = 8.", "F + V − E = 5 + 5 − 8 = 2 ✓."]), "Figure it Out"),
    ],
    "Tales by Dots and Lines": [
      tx(short("Find the mean of 12, 15, 18, 21, 24.", ["Sum 90 ÷ 5 = 18."], "basic"), "Figure it Out"),
      tx(short("When is a line graph more suitable than a bar graph?", ["To show change over time (temperature through a day).", "Points are joined to show trends."]), "Figure it Out"),
    ],
    "Algebra Play": [
      tx(short("Think of a number, double it, add 6, halve it, subtract the number. Show the result is always 3.", ["x → 2x → 2x + 6 → x + 3 → 3."], "basic"), "Figure it Out"),
      tx(short("Explain why the trick 'add the digits of a 2-digit number and subtract from it' always gives a multiple of 9.", ["Number = 10a + b.", "Subtract (a + b): 9a.", "Always a multiple of 9."]), "Figure it Out"),
    ],
    "Area": [
      tx(short("Find the area of a trapezium with parallel sides 9 cm, 13 cm and height 6 cm.", ["½ × (9 + 13) × 6 = 66 cm²."], "basic"), "Figure it Out"),
      tx(short("Find the area of a rhombus whose diagonals are 14 cm and 18 cm.", ["½ × 14 × 18 = 126 cm²."]), "Figure it Out"),
    ],
  },
  "cbse-9-maths": {
    "Orienting Yourself: The Use of Coordinates": [
      tx(short("In which quadrant do (−2, 5), (3, −1) and (−4, −6) lie?", ["(−2, 5): II.", "(3, −1): IV.", "(−4, −6): III."], "basic"), "Exercise"),
      tx(short("Find the distance between (1, 2) and (4, 6).", ["√[(4 − 1)² + (6 − 2)²] = √25 = 5."]), "Exercise"),
    ],
    "Introduction to Linear Polynomials": [
      tx(short("Find the zero of p(x) = 3x − 6.", ["3x − 6 = 0 → x = 2."], "basic"), "Exercise"),
      tx(short("A taxi charges ₹ 50 plus ₹ 15 per km. Write the fare as a linear polynomial and find the fare for 12 km.", ["f(x) = 15x + 50.", "f(12) = 180 + 50 = ₹ 230."]), "Exercise"),
    ],
    "The World of Numbers": [
      tx(short("Express 0.‾36 as p/q.", ["x = 0.3636…, 100x = 36.36…", "99x = 36 → x = 36/99 = 4/11."], "basic"), "Exercise"),
      tx(short("Rationalise 1/(2 + √3).", ["Multiply by (2 − √3)/(2 − √3).", "= (2 − √3)/(4 − 3) = 2 − √3."]), "Exercise"),
    ],
    "Exploring Algebraic Identities": [
      tx(short("Evaluate 104 × 96 using an identity.", ["(100 + 4)(100 − 4) = 10000 − 16 = 9984."], "basic"), "Exercise"),
      tx(short("Factorise 8x³ + 27y³.", ["a³ + b³ = (a + b)(a² − ab + b²).", "= (2x + 3y)(4x² − 6xy + 9y²)."]), "Exercise"),
    ],
    "I'm Up and Down, and Round and Round": [
      tx(short("What is a periodic phenomenon? Give two examples.", ["Something that repeats at regular intervals.", "Day and night; phases of the moon."], "basic"), "Exercise"),
      tx(short("A Ferris wheel of radius 10 m turns once in 2 minutes. How far does a seat travel in 10 minutes? (π ≈ 3.14)", ["One turn = 2π × 10 = 62.8 m.", "Turns in 10 min = 5.", "Distance = 314 m."]), "Exercise"),
    ],
    "Measuring Space: Perimeter and Area": [
      tx(short("Find the area of a triangle with sides 5, 12, 13 cm using Heron's formula.", ["s = 15.", "√(15 × 10 × 3 × 2) = √900 = 30 cm²."], "basic"), "Exercise"),
      tx(short("Find the area of an equilateral triangle of side 6 cm.", ["(√3/4) × 36 = 9√3 ≈ 15.59 cm²."]), "Exercise"),
    ],
    "The Mathematics of Maybe: Introduction to Probability": [
      tx(short("A coin is tossed 50 times and gives 28 heads. Find the experimental probability of a head.", ["28/50 = 0.56."], "basic"), "Exercise"),
      tx(short("A die is thrown. Find P(number greater than 4).", ["Favourable: 5, 6 → 2.", "P = 2/6 = 1/3."]), "Exercise"),
    ],
    "Predicting What Comes Next: Exploring Sequences and Progressions": [
      tx(short("Find the next two terms: 5, 9, 13, 17, …", ["Common difference 4.", "21, 25."], "basic"), "Exercise"),
      tx(short("Find the 15th term of 2, 6, 18, 54, …", ["Ratio r = 3, a = 2.", "t₁₅ = 2 × 3¹⁴ = 2 × 4782969 = 9565938."]), "Exercise"),
    ],
    "Propositions and their Converses": [
      tx(short("Write the converse of: 'If a number is divisible by 4, it is even.' Is it true?", ["Converse: If a number is even, it is divisible by 4.", "False — 6 is even but not divisible by 4."], "basic"), "Exercise"),
      tx(short("Prove that the sum of two odd numbers is even.", ["Let them be 2m + 1 and 2n + 1.", "Sum = 2m + 2n + 2 = 2(m + n + 1).", "A multiple of 2, so even."]), "Exercise"),
    ],
    "How Quantities Combine: Understanding Data": [
      tx(short("Find the mean of 10, 20, 30, 40, 50.", ["Sum 150 ÷ 5 = 30."], "basic"), "Exercise"),
      tx(short("Find the mode of 3, 5, 5, 7, 8, 5, 9, 7.", ["5 occurs 3 times.", "Mode = 5."]), "Exercise"),
    ],
    "The World of Algorithms": [
      tx(short("Write an algorithm to find the larger of two numbers.", ["Step 1: Input a, b.", "Step 2: If a > b, output a.", "Step 3: Else output b.", "Step 4: Stop."], "basic"), "Exercise"),
      tx(short("Use Euclid's division algorithm to find the HCF of 84 and 36.", ["84 = 36 × 2 + 12.", "36 = 12 × 3 + 0.", "HCF = 12."]), "Exercise"),
    ],
    "Quadrilaterals": [
      tx(short("Show that the diagonals of a rectangle are equal.", ["In △ABC and △BAD: AB common, BC = AD, ∠B = ∠A = 90°.", "△ABC ≅ △BAD (SAS).", "AC = BD."], "basic"), "Exercise"),
      tx(short("State and use the midpoint theorem: in △ABC, D and E are midpoints of AB and AC, BC = 10 cm. Find DE.", ["DE ∥ BC and DE = ½BC.", "DE = 5 cm."]), "Exercise"),
    ],
    "Two Variables, One Line": [
      tx(short("Find two solutions of 2x + y = 7.", ["x = 0 → y = 7: (0, 7).", "x = 2 → y = 3: (2, 3)."], "basic"), "Exercise"),
      tx(short("Write the equation of the line through (0, 3) parallel to the x-axis, and of the line x + y = 5's intercepts.", ["Parallel to x-axis through (0, 3): y = 3.", "x + y = 5 cuts axes at (5, 0) and (0, 5)."]), "Exercise"),
    ],
    "Math of Space: Surface Area and Volume": [
      tx(short("Find the volume of a cylinder with r = 7 cm, h = 10 cm. (π = 22/7)", ["V = 22/7 × 49 × 10 = 1540 cm³."], "basic"), "Exercise"),
      tx(short("Find the surface area of a sphere of radius 3.5 cm.", ["4πr² = 4 × 22/7 × 12.25 = 154 cm²."]), "Exercise"),
    ],
  },
  "cbse-10-maths": {
    "Real Numbers": [
      tx(short("Express 140 and 3825 as products of prime factors.", ["140 = 2² × 5 × 7.", "3825 = 3² × 5² × 17."], "basic"), "Exercise 1.1"),
      tx(long("Prove that √5 is irrational.", ["Assume √5 = a/b with a, b co-prime integers, b ≠ 0.", "Then 5b² = a², so 5 divides a²; hence 5 divides a. Let a = 5c.", "5b² = 25c² → b² = 5c², so 5 divides b.", "Then 5 divides both a and b — contradiction to co-prime.", "∴ √5 is irrational."]), "Exercise 1.2"),
    ],
    "Polynomials": [
      tx(short("Find the zeroes of x² − 2x − 8 and verify the relation with coefficients.", ["(x − 4)(x + 2) = 0 → zeroes 4, −2.", "Sum = 2 = −b/a ✓; product = −8 = c/a ✓."], "basic"), "Exercise 2.2"),
      tx(short("Find a quadratic polynomial whose sum and product of zeroes are 1/4 and −1.", ["x² − (1/4)x − 1.", "Multiply by 4: 4x² − x − 4."]), "Exercise 2.2"),
    ],
    "Pair of Linear Equations in Two Variables": [
      tx(short("Solve by substitution: x + y = 14, x − y = 4.", ["x = 4 + y → 4 + 2y = 14 → y = 5.", "x = 9."], "basic"), "Exercise 3.2"),
      tx(long("Five years hence, Jacob's age will be three times his son's. Five years ago, Jacob was seven times as old as his son. Find their present ages.", ["Let Jacob = x, son = y.", "x + 5 = 3(y + 5) → x − 3y = 10.", "x − 5 = 7(y − 5) → x − 7y = −30.", "Subtract: 4y = 40 → y = 10; x = 40.", "Jacob 40 years, son 10 years."]), "Exercise 3.3"),
    ],
    "Quadratic Equations": [
      tx(short("Solve x² − 3x − 10 = 0 by factorisation.", ["(x − 5)(x + 2) = 0.", "x = 5 or −2."], "basic"), "Exercise 4.2"),
      tx(short("Find the nature of roots of 2x² − 6x + 3 = 0.", ["D = 36 − 24 = 12 > 0.", "Two distinct real roots."]), "Exercise 4.3"),
    ],
    "Arithmetic Progressions": [
      tx(short("Find the 10th term of 2, 7, 12, …", ["a = 2, d = 5.", "a₁₀ = 2 + 9 × 5 = 47."], "basic"), "Exercise 5.2"),
      tx(short("Find the sum of the first 22 terms of the AP 8, 3, −2, …", ["a = 8, d = −5.", "S₂₂ = 11[16 + 21(−5)] = 11 × (−89) = −979."]), "Exercise 5.3"),
    ],
    "Triangles": [
      tx(short("In △ABC, DE ∥ BC, AD = 1.5 cm, DB = 3 cm, AE = 1 cm. Find EC.", ["By BPT, AD/DB = AE/EC.", "1.5/3 = 1/EC → EC = 2 cm."], "basic"), "Exercise 6.2"),
      tx(short("A vertical pole 6 m long casts a 4 m shadow; a tower casts a 28 m shadow at the same time. Find the tower's height.", ["Triangles are similar (AA).", "6/4 = h/28 → h = 42 m."]), "Exercise 6.3"),
    ],
    "Coordinate Geometry": [
      tx(short("Find the distance between (2, 3) and (4, 1).", ["√(4 + 4) = 2√2."], "basic"), "Exercise 7.1"),
      tx(short("Find the coordinates of the point dividing (−1, 7) and (4, −3) in the ratio 2 : 3.", ["x = (2 × 4 + 3 × (−1))/5 = 1.", "y = (2 × (−3) + 3 × 7)/5 = 3.", "(1, 3)."]), "Exercise 7.2"),
    ],
    "Introduction to Trigonometry": [
      tx(short("Given 15 cot A = 8, find sin A and sec A.", ["cot A = 8/15 → adjacent 8, opposite 15, hypotenuse 17.", "sin A = 15/17, sec A = 17/8."], "basic"), "Exercise 8.1"),
      tx(short("Evaluate: 2 tan²45° + cos²30° − sin²60°.", ["2(1) + 3/4 − 3/4 = 2."]), "Exercise 8.2"),
    ],
    "Some Applications of Trigonometry": [
      tx(short("A tower stands vertically. From a point 15 m away, the angle of elevation of the top is 60°. Find the height.", ["tan 60° = h/15.", "h = 15√3 ≈ 25.98 m."], "basic"), "Exercise 9.1"),
      tx(short("A kite is flying at 60 m with string inclined at 60° to the ground. Find the length of the string.", ["sin 60° = 60/L.", "L = 60 × 2/√3 = 40√3 m."]), "Exercise 9.1"),
    ],
    "Circles": [
      tx(short("From a point Q, the tangent to a circle is 24 cm and Q is 25 cm from the centre. Find the radius.", ["Radius ⊥ tangent.", "r = √(625 − 576) = 7 cm."], "basic"), "Exercise 10.2"),
      tx(long("Prove that the lengths of tangents drawn from an external point to a circle are equal.", ["Let PA and PB be tangents from P; join OA, OB, OP.", "OA = OB (radii); ∠OAP = ∠OBP = 90°; OP common.", "△OAP ≅ △OBP (RHS).", "∴ PA = PB."]), "Exercise 10.2"),
    ],
    "Areas Related to Circles": [
      tx(short("Find the area of a sector of radius 6 cm with angle 60°. (π = 22/7)", ["(60/360) × 22/7 × 36 = 132/7 ≈ 18.86 cm²."], "basic"), "Exercise 11.1"),
      tx(short("Find the length of the arc of a circle of radius 21 cm subtending 60° at the centre.", ["(60/360) × 2 × 22/7 × 21 = 22 cm."]), "Exercise 11.1"),
    ],
    "Surface Areas and Volumes": [
      tx(short("Two cubes of volume 64 cm³ each are joined end to end. Find the surface area of the cuboid.", ["Side = 4 cm; cuboid 8 × 4 × 4.", "SA = 2(32 + 16 + 32) = 160 cm²."], "basic"), "Exercise 12.1"),
      tx(short("A solid is a cone of radius 1 cm and height 1 cm on a hemisphere of the same radius. Find its volume in terms of π.", ["Cone = ⅓π(1)²(1) = π/3.", "Hemisphere = ⅔π(1)³ = 2π/3.", "Total = π cm³."]), "Exercise 12.2"),
    ],
    "Statistics": [
      tx(short("Find the mean of classes 0–10, 10–20, 20–30, 30–40 with frequencies 3, 5, 7, 5.", ["Class marks 5, 15, 25, 35.", "Σfx = 15 + 75 + 175 + 175 = 440; Σf = 20.", "Mean = 22."], "basic"), "Exercise 13.1"),
      tx(short("Write the empirical relation between mean, median and mode.", ["3 Median = Mode + 2 Mean."]), "Exercise 13.3"),
    ],
    "Probability": [
      tx(short("A die is thrown once. Find P(an even prime number).", ["Only 2 is an even prime.", "P = 1/6."], "basic"), "Exercise 14.1"),
      tx(short("A box has 3 red, 5 white and 4 green marbles. Find P(not green).", ["Total = 12; not green = 8.", "P = 8/12 = 2/3."]), "Exercise 14.1"),
    ],
  },
};
