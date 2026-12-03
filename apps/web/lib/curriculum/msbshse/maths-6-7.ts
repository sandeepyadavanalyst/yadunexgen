import { ch, long, mcq, short, tx } from "../build";
import { mh } from "./build";

/** Maharashtra State Board Mathematics, Std 6–7 (Balbharati). Answers are worked steps. */
export const MH_MATHS_6_7 = [
  mh(6, "maths", "Mathematics — Std 6 (Balbharati)", [
    ch("Basic Concepts in Geometry", [
      tx(short("Look at the figure of a line l with points P, Q, R on it. Name the line in three different ways and write two rays starting at Q.", [
        "A line can be named by any two points on it or by a small letter.",
        "Names of the line: line PQ, line QR, line l (also line PR).",
        "A ray starts at a point and goes on in one direction.",
        "Rays from Q: ray QP and ray QR.",
      ], "basic")),
      mcq("How many lines can pass through two distinct points?", ["None", "Exactly one", "Two", "Infinitely many"], 1, [
        "Through one point, infinitely many lines can be drawn.",
        "But two distinct points fix exactly one line.",
        "∴ Exactly one line passes through two distinct points.",
      ]),
      short("What are collinear and non-collinear points? Give an example of each.", [
        "Collinear points lie on the same line — e.g. A, B, C marked on one straight line.",
        "Non-collinear points do not all lie on one line — e.g. the three vertices of a triangle.",
        "Three non-collinear points always form a triangle.",
      ]),
      long("Points A, B, C, D are given such that no three are collinear. How many lines can be drawn through pairs of them? Name them.", [
        "Each line is fixed by a pair of points.",
        "Pairs from A, B, C, D: AB, AC, AD, BC, BD, CD.",
        "Number of pairs = 4 × 3 ÷ 2 = 6.",
        "∴ 6 lines: AB, AC, AD, BC, BD, CD.",
      ]),
    ]),
    ch("Angles", [
      tx(short("Classify the angles: 35°, 90°, 120°, 180°, 0°.", [
        "Less than 90° → acute: 35°.",
        "Exactly 90° → right angle: 90°.",
        "Between 90° and 180° → obtuse: 120°.",
        "Exactly 180° → straight angle: 180°.",
        "0° → zero angle.",
      ], "basic")),
      mcq("An angle of 135° is a/an …", ["Acute angle", "Right angle", "Obtuse angle", "Straight angle"], 2, [
        "Obtuse angles are greater than 90° and less than 180°.",
        "90° < 135° < 180°.",
        "∴ 135° is obtuse.",
      ]),
      short("Draw an angle of 70° using a protractor — write the steps.", [
        "Draw ray AB.",
        "Place the protractor's centre on A and its base line along AB.",
        "Starting from 0° on AB's side, mark a point C at 70°.",
        "Join AC. ∠CAB = 70°.",
      ]),
      long("Find the angle between the hands of a clock at 4 o'clock and at 9 o'clock. Classify each angle.", [
        "The 12 hour marks divide 360°, so each mark is 360° ÷ 12 = 30°.",
        "At 4 o'clock the hands are 4 marks apart: 4 × 30° = 120° → obtuse.",
        "At 9 o'clock, measured the short way, the hands are 3 marks apart: 3 × 30° = 90° → right angle.",
        "∴ 120° (obtuse) and 90° (right).",
      ]),
    ]),
    ch("Integers", [
      tx(short("Add: (−9) + 5, (−7) + (−3), 12 + (−12).", [
        "(−9) + 5: signs differ, subtract 9 − 5 = 4, take sign of larger → −4.",
        "(−7) + (−3): same signs, add 7 + 3 = 10, keep the sign → −10.",
        "12 + (−12) = 0 (a number and its opposite add to zero).",
      ], "basic")),
      mcq("Which is the greatest: −5, −1, −10, −3?", ["−5", "−1", "−10", "−3"], 1, [
        "On a number line, numbers increase to the right.",
        "Among negative numbers, the one closest to 0 is greatest.",
        "∴ −1 is the greatest.",
      ]),
      short("Subtract: 8 − (−3) and (−6) − 4.", [
        "Subtracting a number = adding its opposite.",
        "8 − (−3) = 8 + 3 = 11.",
        "(−6) − 4 = (−6) + (−4) = −10.",
      ]),
      long("The temperature in Shimla at 6 a.m. was −4 °C. By noon it rose by 11 °C and by midnight it fell by 9 °C. Find the temperature at noon and at midnight.", [
        "Noon temperature = −4 + 11 = 7 °C.",
        "Midnight temperature = 7 − 9 = −2 °C.",
        "∴ 7 °C at noon and −2 °C at midnight.",
      ]),
    ]),
    ch("Operations on Fractions", [
      tx(short("Add: 2/7 + 3/7 and 1/4 + 2/3.", [
        "Same denominators: 2/7 + 3/7 = 5/7.",
        "Different denominators: LCM of 4 and 3 is 12.",
        "1/4 = 3/12 and 2/3 = 8/12.",
        "3/12 + 8/12 = 11/12.",
      ], "basic")),
      mcq("What is 3/5 of 40?", ["8", "15", "24", "30"], 2, [
        "'Of' means multiply.",
        "3/5 × 40 = 3 × 8 = 24.",
        "∴ 24.",
      ]),
      short("Convert 23/4 into a mixed number and 3 2/5 into an improper fraction.", [
        "23 ÷ 4 = 5 remainder 3 → 23/4 = 5 3/4.",
        "3 2/5 = (3 × 5 + 2)/5 = 17/5.",
      ]),
      long("Rohit read 2/5 of a book on Monday and 1/3 of it on Tuesday. What fraction of the book is still left?", [
        "Fraction read = 2/5 + 1/3.",
        "LCM of 5 and 3 = 15: 2/5 = 6/15, 1/3 = 5/15.",
        "Read = 6/15 + 5/15 = 11/15.",
        "Left = 1 − 11/15 = 4/15.",
        "∴ 4/15 of the book is left.",
      ]),
    ]),
    ch("Decimal Fractions", [
      tx(short("Write in decimal form: 7/10, 43/100, 5 3/1000.", [
        "7/10 = 0.7.",
        "43/100 = 0.43.",
        "5 3/1000 = 5.003.",
      ], "basic")),
      mcq("0.5 + 0.25 = ?", ["0.30", "0.75", "0.525", "7.5"], 1, [
        "Line up the decimal points: 0.50 + 0.25.",
        "= 0.75.",
      ]),
      short("Multiply 2.4 × 1.5.", [
        "Ignore decimals: 24 × 15 = 360.",
        "Total decimal places = 1 + 1 = 2.",
        "∴ 2.4 × 1.5 = 3.60 = 3.6.",
      ]),
      long("A cloth costs ₹ 72.50 per metre. Find the cost of 3.4 m of cloth.", [
        "Cost = 72.50 × 3.4.",
        "7250 × 34 = 246500.",
        "Decimal places = 2 + 1 = 3 → 246.500.",
        "∴ Cost = ₹ 246.50.",
      ]),
    ]),
    ch("Bar Graphs", [
      tx(short("In a bar graph the scale is 1 cm = 10 students. How long should the bar be for 45 students?", [
        "1 cm represents 10 students.",
        "45 students → 45 ÷ 10 = 4.5 cm.",
        "∴ The bar should be 4.5 cm tall.",
      ], "basic")),
      mcq("In a bar graph, the bars should have …", ["Different widths", "Equal widths and equal gaps", "No gaps", "Different gaps"], 1, [
        "Only the height (length) of a bar shows the value.",
        "So all bars must have equal width and equal spacing.",
      ]),
      short("Why do we choose a scale before drawing a bar graph?", [
        "Data values may be too big to draw at actual size.",
        "A scale such as 1 cm = 100 units lets all bars fit on the page.",
        "It keeps the bars proportional so they can be compared.",
      ]),
      long("Rainfall (mm) in 5 months: June 150, July 300, Aug 250, Sept 100, Oct 50. Choose a scale and give the bar heights.", [
        "Largest value is 300 mm; choose 1 cm = 50 mm.",
        "June: 150 ÷ 50 = 3 cm. July: 300 ÷ 50 = 6 cm.",
        "August: 250 ÷ 50 = 5 cm. September: 100 ÷ 50 = 2 cm.",
        "October: 50 ÷ 50 = 1 cm.",
        "Draw bars of equal width with these heights; July has the most rain.",
      ]),
    ]),
    ch("Symmetry", [
      tx(short("Which of the letters A, B, H, N, X have a line of symmetry? Which have more than one?", [
        "A: one vertical line of symmetry.",
        "B: one horizontal line of symmetry.",
        "H: two lines (vertical and horizontal).",
        "N: no line of symmetry.",
        "X: two lines (vertical and horizontal).",
      ], "basic")),
      mcq("How many lines of symmetry does a square have?", ["1", "2", "4", "Infinite"], 2, [
        "Two lines join midpoints of opposite sides.",
        "Two lines are the diagonals.",
        "∴ 4 lines of symmetry.",
      ]),
      short("How many lines of symmetry does an equilateral triangle and a circle have?", [
        "Equilateral triangle: 3 lines, each from a vertex to the midpoint of the opposite side.",
        "Circle: infinitely many — every diameter is a line of symmetry.",
      ]),
      long("Explain how to complete a symmetric figure when half of it and the line of symmetry are given.", [
        "Pick a corner point of the given half.",
        "Measure its perpendicular distance from the line of symmetry.",
        "Mark a point at the same distance on the other side, along the same perpendicular.",
        "Repeat for every corner and join the points in order.",
        "The figure formed is the mirror image, so the full figure is symmetric.",
      ]),
    ]),
    ch("Divisibility", [
      tx(short("Which of 120, 235, 402, 999 are divisible by 3? Use the test.", [
        "Test: a number is divisible by 3 if its digit sum is divisible by 3.",
        "120 → 3 ✓. 235 → 10 ✗. 402 → 6 ✓. 999 → 27 ✓.",
        "∴ 120, 402 and 999 are divisible by 3.",
      ], "basic")),
      mcq("Which number is divisible by 9?", ["3,457", "5,122", "7,209", "8,104"], 2, [
        "A number is divisible by 9 if its digit sum is divisible by 9.",
        "3457 → 19 ✗. 5122 → 10 ✗. 8104 → 13 ✗.",
        "7209 → 7 + 2 + 0 + 9 = 18 ✓.",
        "∴ 7,209 is divisible by 9.",
      ]),
      short("Write the tests of divisibility by 2, 5 and 10.", [
        "By 2: the units digit is 0, 2, 4, 6 or 8.",
        "By 5: the units digit is 0 or 5.",
        "By 10: the units digit is 0.",
      ]),
      long("Find the smallest digit to put in the blank so that 5_31 is divisible by 9.", [
        "Digit sum = 5 + x + 3 + 1 = 9 + x.",
        "For divisibility by 9, 9 + x must be a multiple of 9.",
        "x = 0 gives 9 ✓ (x = 9 gives 18, also valid but larger).",
        "∴ The smallest digit is 0 → 5031.",
      ]),
    ]),
    ch("HCF-LCM", [
      tx(short("Find the HCF of 24 and 36 by listing factors.", [
        "Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24.",
        "Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36.",
        "Common factors: 1, 2, 3, 4, 6, 12.",
        "∴ HCF = 12.",
      ], "basic")),
      mcq("The LCM of 4 and 6 is …", ["2", "10", "12", "24"], 2, [
        "Multiples of 4: 4, 8, 12, 16 …",
        "Multiples of 6: 6, 12, 18 …",
        "Smallest common multiple = 12.",
      ]),
      short("Find the LCM of 12 and 18 by prime factorisation.", [
        "12 = 2 × 2 × 3 = 2² × 3.",
        "18 = 2 × 3 × 3 = 2 × 3².",
        "LCM = highest powers: 2² × 3² = 36.",
      ]),
      long("Two bells ring every 15 minutes and 20 minutes. If they ring together at 8:00 a.m., when will they next ring together?", [
        "We need the LCM of 15 and 20.",
        "15 = 3 × 5, 20 = 2² × 5.",
        "LCM = 2² × 3 × 5 = 60 minutes.",
        "8:00 a.m. + 60 min = 9:00 a.m.",
        "∴ They ring together again at 9:00 a.m.",
      ]),
    ]),
    ch("Equations", [
      tx(short("Solve: x + 7 = 15 and y − 4 = 9.", [
        "x + 7 = 15 → x = 15 − 7 = 8.",
        "y − 4 = 9 → y = 9 + 4 = 13.",
      ], "basic")),
      mcq("If 5m = 35, then m = ?", ["5", "7", "30", "40"], 1, [
        "Divide both sides by 5.",
        "m = 35 ÷ 5 = 7.",
      ]),
      short("Solve: p/4 = 6 and check your answer.", [
        "Multiply both sides by 4: p = 24.",
        "Check: 24/4 = 6 ✓.",
      ]),
      long("Meera's age is 3 times her son's age. If Meera is 36, form an equation and find the son's age.", [
        "Let the son's age be x years.",
        "Meera's age = 3x.",
        "Equation: 3x = 36.",
        "x = 36 ÷ 3 = 12.",
        "∴ The son is 12 years old.",
      ]),
    ]),
    ch("Ratio-Proportion", [
      tx(short("Write the ratio 24 : 36 in its simplest form.", [
        "HCF of 24 and 36 = 12.",
        "24 ÷ 12 = 2, 36 ÷ 12 = 3.",
        "∴ 24 : 36 = 2 : 3.",
      ], "basic")),
      mcq("Are 3, 4, 9, 12 in proportion?", ["Yes", "No", "Only if reversed", "Cannot say"], 0, [
        "Check 3/4 and 9/12.",
        "9/12 = 3/4.",
        "Ratios are equal → yes, they are in proportion.",
      ]),
      short("If 5 pens cost ₹ 60, what do 8 pens cost? (Unitary method)", [
        "Cost of 1 pen = 60 ÷ 5 = ₹ 12.",
        "Cost of 8 pens = 8 × 12 = ₹ 96.",
      ]),
      long("Divide ₹ 1,200 between Asha and Usha in the ratio 3 : 5.", [
        "Total parts = 3 + 5 = 8.",
        "One part = 1200 ÷ 8 = ₹ 150.",
        "Asha = 3 × 150 = ₹ 450.",
        "Usha = 5 × 150 = ₹ 750.",
        "Check: 450 + 750 = 1200 ✓.",
      ]),
    ]),
    ch("Percentage", [
      tx(short("Write as percentages: 3/4, 0.35, 7/20.", [
        "3/4 × 100 = 75%.",
        "0.35 × 100 = 35%.",
        "7/20 × 100 = 35%.",
      ], "basic")),
      mcq("20% of 250 is …", ["25", "50", "75", "125"], 1, [
        "20% = 20/100.",
        "20/100 × 250 = 50.",
      ]),
      short("Ravi scored 45 marks out of 60. What percentage did he score?", [
        "Percentage = 45/60 × 100.",
        "= 0.75 × 100 = 75%.",
      ]),
      long("In a school of 800 students, 55% are girls. How many boys are there?", [
        "Girls = 55% of 800 = 55/100 × 800 = 440.",
        "Boys = 800 − 440 = 360.",
        "(Or boys = 45% of 800 = 360.)",
        "∴ 360 boys.",
      ]),
    ]),
    ch("Profit-Loss", [
      tx(short("A pen bought for ₹ 45 is sold for ₹ 52. Find the profit.", [
        "Selling price (SP) > cost price (CP), so there is a profit.",
        "Profit = SP − CP = 52 − 45 = ₹ 7.",
      ], "basic")),
      mcq("If CP = ₹ 500 and SP = ₹ 450, then …", ["Profit ₹ 50", "Loss ₹ 50", "Profit ₹ 950", "No profit no loss"], 1, [
        "SP < CP means loss.",
        "Loss = 500 − 450 = ₹ 50.",
      ]),
      short("A shopkeeper bought 10 kg of rice for ₹ 400 and sold it at ₹ 46 per kg. Find his total profit.", [
        "Total SP = 10 × 46 = ₹ 460.",
        "Profit = 460 − 400 = ₹ 60.",
      ]),
      long("A trader buys 20 dozen bananas at ₹ 30 per dozen. 2 dozen get spoilt. He sells the rest at ₹ 36 per dozen. Find his profit or loss.", [
        "CP = 20 × 30 = ₹ 600.",
        "Dozens sold = 20 − 2 = 18.",
        "SP = 18 × 36 = ₹ 648.",
        "SP > CP, profit = 648 − 600 = ₹ 48.",
      ]),
    ]),
    ch("Banks and Simple Interest", [
      tx(short("Find the simple interest on ₹ 5,000 at 8 p.c.p.a. for 3 years.", [
        "I = P × R × N ÷ 100.",
        "I = 5000 × 8 × 3 ÷ 100.",
        "I = ₹ 1,200.",
      ], "basic")),
      mcq("The money deposited in a bank is called the …", ["Interest", "Principal", "Rate", "Amount"], 1, [
        "The amount we deposit or borrow is the principal (P).",
        "Interest is the extra money paid on it.",
      ]),
      short("Find the amount if ₹ 2,000 is deposited for 2 years at 6 p.c.p.a. simple interest.", [
        "I = 2000 × 6 × 2 ÷ 100 = ₹ 240.",
        "Amount = P + I = 2000 + 240 = ₹ 2,240.",
      ]),
      long("At what rate will ₹ 4,000 give ₹ 960 as simple interest in 3 years?", [
        "I = PRN/100 → 960 = 4000 × R × 3 ÷ 100.",
        "960 = 120R.",
        "R = 960 ÷ 120 = 8.",
        "∴ Rate = 8 p.c.p.a.",
      ]),
    ]),
    ch("Triangles and their Properties", [
      tx(short("Classify triangles by sides: sides 5, 5, 5 cm; 6, 6, 4 cm; 3, 4, 5 cm.", [
        "All sides equal → equilateral: 5, 5, 5.",
        "Two sides equal → isosceles: 6, 6, 4.",
        "No sides equal → scalene: 3, 4, 5.",
      ], "basic")),
      mcq("Two angles of a triangle are 50° and 60°. The third angle is …", ["60°", "70°", "80°", "90°"], 1, [
        "Sum of the angles of a triangle = 180°.",
        "Third angle = 180° − (50° + 60°) = 70°.",
      ]),
      short("Can 3 cm, 4 cm and 8 cm be the sides of a triangle? Why?", [
        "The sum of any two sides must be greater than the third side.",
        "3 + 4 = 7, which is less than 8.",
        "∴ No, such a triangle cannot be drawn.",
      ]),
      long("In a right-angled triangle one acute angle is 35°. Find the other angles and classify the triangle by angles and sides.", [
        "One angle is 90° (right angle).",
        "Other acute angle = 180° − 90° − 35° = 55°.",
        "Angles: 90°, 35°, 55° → right-angled triangle.",
        "All angles differ, so all sides differ → scalene.",
      ]),
    ]),
    ch("Quadrilaterals", [
      tx(short("Name the sides, angles, diagonals and pairs of opposite sides of quadrilateral ABCD.", [
        "Sides: AB, BC, CD, DA.",
        "Angles: ∠A, ∠B, ∠C, ∠D.",
        "Diagonals: AC and BD.",
        "Opposite sides: AB and CD; BC and AD.",
      ], "basic")),
      mcq("The sum of the angles of a quadrilateral is …", ["180°", "270°", "360°", "540°"], 2, [
        "A diagonal divides a quadrilateral into two triangles.",
        "2 × 180° = 360°.",
      ]),
      short("Three angles of a quadrilateral are 80°, 95° and 105°. Find the fourth.", [
        "Sum of angles = 360°.",
        "Fourth angle = 360° − (80° + 95° + 105°) = 360° − 280° = 80°.",
      ]),
      long("The angles of a quadrilateral are x, 2x, 3x and 4x. Find each angle.", [
        "x + 2x + 3x + 4x = 360°.",
        "10x = 360° → x = 36°.",
        "Angles: 36°, 72°, 108°, 144°.",
        "Check: 36 + 72 + 108 + 144 = 360 ✓.",
      ]),
    ]),
    ch("Geometrical Constructions", [
      tx(short("Write the steps to draw the perpendicular bisector of a segment AB of length 6 cm.", [
        "Draw AB = 6 cm.",
        "With A as centre and radius more than half of AB, draw arcs above and below AB.",
        "With B as centre and the same radius, draw arcs cutting the earlier arcs at P and Q.",
        "Join PQ. PQ is the perpendicular bisector of AB.",
      ], "basic")),
      mcq("The perpendicular bisector of a segment makes an angle of … with it.", ["45°", "60°", "90°", "180°"], 2, [
        "'Perpendicular' means at 90°.",
        "It also passes through the midpoint.",
      ]),
      short("Any point on the perpendicular bisector of AB is equidistant from … ? Explain.", [
        "From A and B.",
        "Each such point P makes triangles PMA and PMB congruent (M midpoint, PM common, right angles).",
        "So PA = PB.",
      ]),
      long("Write the steps to draw a perpendicular to line l from a point P not on it.", [
        "With P as centre, draw an arc cutting l at A and B.",
        "With A and B as centres and the same radius (more than half of AB), draw arcs on the other side of l meeting at Q.",
        "Join PQ, cutting l at M.",
        "PM is perpendicular to l.",
      ]),
    ]),
    ch("Three Dimensional Shapes", [
      tx(short("Write the number of faces, edges and vertices of a cube.", [
        "Faces = 6, edges = 12, vertices = 8.",
        "Check Euler: F + V − E = 6 + 8 − 12 = 2 ✓.",
      ], "basic")),
      mcq("Which solid has one curved surface and no vertex?", ["Cone", "Cylinder", "Sphere", "Cube"], 2, [
        "A sphere has a single curved surface.",
        "It has no edges and no vertices.",
      ]),
      short("Write the number of faces, edges and vertices of a triangular prism.", [
        "Faces: 2 triangles + 3 rectangles = 5.",
        "Edges: 3 + 3 + 3 = 9.",
        "Vertices: 6.",
      ]),
      long("Compare a cone and a cylinder: surfaces, edges and vertices.", [
        "Cylinder: 2 flat circular faces + 1 curved surface; 2 circular edges; 0 vertices.",
        "Cone: 1 flat circular face + 1 curved surface; 1 circular edge; 1 vertex (apex).",
        "Both have a circular base; the cylinder has two equal bases.",
      ]),
    ]),
  ]),

  mh(7, "maths", "Mathematics — Std 7 (Balbharati)", [
    ch("Geometrical Constructions", [
      tx(short("Write the steps to draw the angle bisector of ∠ABC = 80°.", [
        "Draw ∠ABC = 80° using a protractor.",
        "With B as centre, draw an arc cutting BA at P and BC at Q.",
        "With P and Q as centres and equal radius, draw arcs meeting at R.",
        "Draw ray BR. It bisects ∠ABC, so each part is 40°.",
      ], "basic")),
      mcq("The point where the angle bisectors of a triangle meet is called the …", ["Centroid", "Incentre", "Circumcentre", "Orthocentre"], 1, [
        "Angle bisectors are concurrent at the incentre.",
        "It is the centre of the circle touching all three sides.",
      ]),
      short("Write the steps to construct △PQR with PQ = 5 cm, QR = 6 cm, PR = 4 cm.", [
        "Draw QR = 6 cm.",
        "With Q as centre, radius 5 cm, draw an arc.",
        "With R as centre, radius 4 cm, draw an arc meeting the first at P.",
        "Join PQ and PR.",
      ]),
      long("Construct △ABC with BC = 6 cm, ∠B = 60°, ∠C = 50°. Find ∠A before you draw and explain the condition used.", [
        "∠A = 180° − 60° − 50° = 70°.",
        "Draw BC = 6 cm.",
        "At B draw a 60° ray; at C draw a 50° ray on the same side.",
        "The rays meet at A. This uses the angle–side–angle (ASA) condition.",
      ]),
    ]),
    ch("Multiplication and Division of Integers", [
      tx(short("Find: (−7) × 8, (−6) × (−9), (−48) ÷ 6, (−56) ÷ (−7).", [
        "Unlike signs give a negative result; like signs give a positive result.",
        "(−7) × 8 = −56.",
        "(−6) × (−9) = 54.",
        "(−48) ÷ 6 = −8.",
        "(−56) ÷ (−7) = 8.",
      ], "basic")),
      mcq("(−1) × (−1) × (−1) = ?", ["1", "−1", "3", "−3"], 1, [
        "(−1) × (−1) = 1.",
        "1 × (−1) = −1.",
        "An odd number of negative factors gives a negative product.",
      ]),
      short("Find the multiplicative inverse of −5 and of 2/3.", [
        "The multiplicative inverse of a is 1/a, because a × 1/a = 1.",
        "Inverse of −5 = −1/5.",
        "Inverse of 2/3 = 3/2.",
      ]),
      long("In a quiz, +5 is given for a correct answer and −2 for a wrong one. Sana answers 12 correctly and 7 wrongly. Find her score.", [
        "Marks for correct answers = 12 × 5 = 60.",
        "Marks for wrong answers = 7 × (−2) = −14.",
        "Total = 60 + (−14) = 46.",
      ]),
    ]),
    ch("HCF and LCM", [
      tx(short("Find the HCF of 18 and 42 by division method.", [
        "42 ÷ 18 = 2 remainder 6.",
        "18 ÷ 6 = 3 remainder 0.",
        "The last divisor is 6 → HCF = 6.",
      ], "basic")),
      mcq("The HCF of two co-prime numbers is …", ["0", "1", "Their product", "Their sum"], 1, [
        "Co-prime numbers have no common factor other than 1.",
        "∴ HCF = 1.",
      ]),
      short("For two numbers, HCF × LCM = product of the numbers. If HCF = 6 and the numbers are 18 and 24, find the LCM.", [
        "Product = 18 × 24 = 432.",
        "LCM = 432 ÷ 6 = 72.",
      ]),
      long("Find the greatest length of a measuring rod that can measure 120 cm, 180 cm and 240 cm exactly.", [
        "We need the HCF of 120, 180 and 240.",
        "120 = 2³ × 3 × 5; 180 = 2² × 3² × 5; 240 = 2⁴ × 3 × 5.",
        "HCF = 2² × 3 × 5 = 60.",
        "∴ The rod is 60 cm long.",
      ]),
    ]),
    ch("Angles and Pairs of Angles", [
      tx(short("Find the complement of 35° and the supplement of 110°.", [
        "Complementary angles add up to 90°: 90° − 35° = 55°.",
        "Supplementary angles add up to 180°: 180° − 110° = 70°.",
      ], "basic")),
      mcq("Vertically opposite angles are always …", ["Complementary", "Supplementary", "Equal", "Adjacent"], 2, [
        "When two lines intersect, opposite angles are equal.",
      ]),
      short("Two angles form a linear pair. One is 4 times the other. Find them.", [
        "Linear pair angles add up to 180°.",
        "x + 4x = 180° → 5x = 180° → x = 36°.",
        "Angles: 36° and 144°.",
      ]),
      long("Two lines intersect and one angle formed is 65°. Find the other three angles.", [
        "Adjacent angle (linear pair) = 180° − 65° = 115°.",
        "The angle opposite 65° is also 65° (vertically opposite).",
        "The angle opposite 115° is also 115°.",
        "∴ Angles: 65°, 115°, 65°, 115°.",
      ]),
    ]),
    ch("Operations on Rational Numbers", [
      tx(short("Add: 2/5 + (−3/4).", [
        "LCM of 5 and 4 = 20.",
        "2/5 = 8/20; −3/4 = −15/20.",
        "Sum = (8 − 15)/20 = −7/20.",
      ], "basic")),
      mcq("Which is a rational number between 1/2 and 3/4?", ["1/4", "5/8", "7/8", "1"], 1, [
        "1/2 = 4/8 and 3/4 = 6/8.",
        "5/8 lies between 4/8 and 6/8.",
      ]),
      short("Simplify: (−7/12) × (8/21).", [
        "Multiply numerators and denominators: (−7 × 8)/(12 × 21).",
        "Cancel 7 with 21 (→ 3) and 8 with 12 (2/3).",
        "= −2/9.",
      ]),
      long("Simplify: (3/4 − 1/6) ÷ 7/12.", [
        "3/4 − 1/6: LCM 12 → 9/12 − 2/12 = 7/12.",
        "7/12 ÷ 7/12 = 7/12 × 12/7 = 1.",
        "∴ Answer = 1.",
      ]),
    ]),
    ch("Indices", [
      tx(short("Find the value: 2⁵, (−3)³, (2/3)².", [
        "2⁵ = 2 × 2 × 2 × 2 × 2 = 32.",
        "(−3)³ = −27.",
        "(2/3)² = 4/9.",
      ], "basic")),
      mcq("aᵐ × aⁿ = ?", ["aᵐⁿ", "aᵐ⁺ⁿ", "aᵐ⁻ⁿ", "2a"], 1, [
        "Multiplying powers of the same base: add indices.",
      ]),
      short("Simplify: 7⁵ ÷ 7³ and (5²)³.", [
        "7⁵ ÷ 7³ = 7⁵⁻³ = 7² = 49.",
        "(5²)³ = 5⁶ = 15625.",
      ]),
      long("Simplify: (2³ × 2⁴) ÷ (2²)³ and write the answer in index form and as a number.", [
        "2³ × 2⁴ = 2⁷.",
        "(2²)³ = 2⁶.",
        "2⁷ ÷ 2⁶ = 2¹ = 2.",
      ]),
    ]),
    ch("Joint Bar Graph", [
      tx(short("What is a joint bar graph? When do we use it?", [
        "It shows two (or more) related sets of data side by side.",
        "Each category has a group of bars, one for each set, in different colours.",
        "We use it to compare, e.g. boys and girls in each class.",
      ], "basic")),
      mcq("In a joint bar graph, the bars in a group are …", ["Placed far apart", "Placed side by side", "Stacked one above other always", "Drawn horizontally only"], 1, [
        "Bars for the same category are drawn touching or side by side.",
        "A key/legend shows which colour stands for which set.",
      ]),
      short("Boys and girls in Std 5–7 are (20, 25), (30, 22), (18, 28). In which class are girls more than boys by the largest number?", [
        "Std 5: 25 − 20 = 5 more girls.",
        "Std 6: girls are fewer.",
        "Std 7: 28 − 18 = 10 more girls.",
        "∴ Std 7.",
      ]),
      long("Explain the steps to draw a joint bar graph for exports and imports of 4 years.", [
        "Draw axes; mark years on the X-axis and value on the Y-axis.",
        "Choose a suitable scale from the largest value.",
        "For each year draw two adjacent bars of equal width — one for exports, one for imports.",
        "Use two colours and add a key; give the graph a title.",
      ]),
    ]),
    ch("Algebraic Expressions and Operations on them", [
      tx(short("Add: (3x + 5y) + (2x − 3y).", [
        "Group like terms: (3x + 2x) + (5y − 3y).",
        "= 5x + 2y.",
      ], "basic")),
      mcq("The coefficient of x in −7xy is …", ["−7", "−7y", "7", "y"], 1, [
        "The coefficient of x is everything else multiplied with x.",
        "−7xy = (−7y) × x → coefficient −7y.",
      ]),
      short("Subtract 4a − 3b from 7a + 2b.", [
        "(7a + 2b) − (4a − 3b) = 7a + 2b − 4a + 3b.",
        "= 3a + 5b.",
      ]),
      long("Multiply: (2x + 3)(x − 4).", [
        "2x × x = 2x².",
        "2x × (−4) = −8x.",
        "3 × x = 3x.",
        "3 × (−4) = −12.",
        "Sum: 2x² − 8x + 3x − 12 = 2x² − 5x − 12.",
      ]),
    ]),
    ch("Direct Proportion and Inverse Proportion", [
      tx(short("If 12 notebooks cost ₹ 180, find the cost of 20 notebooks.", [
        "Cost varies directly with the number of notebooks.",
        "1 notebook = 180 ÷ 12 = ₹ 15.",
        "20 notebooks = 20 × 15 = ₹ 300.",
      ], "basic")),
      mcq("Speed and time taken to cover a fixed distance are in …", ["Direct proportion", "Inverse proportion", "No relation", "Equal ratio"], 1, [
        "Higher speed means less time for the same distance.",
        "Speed × time = distance (constant) → inverse proportion.",
      ]),
      short("8 workers finish a job in 15 days. How many days will 12 workers take?", [
        "Workers × days = constant (inverse).",
        "8 × 15 = 120 worker-days.",
        "12 workers: 120 ÷ 12 = 10 days.",
      ]),
      long("A hostel has food for 60 students for 30 days. If 15 more students join, how long will the food last?", [
        "Students × days = constant.",
        "Total = 60 × 30 = 1800 student-days.",
        "New number = 75 students.",
        "Days = 1800 ÷ 75 = 24 days.",
      ]),
    ]),
    ch("Banks and Simple Interest", [
      tx(short("Find the simple interest on ₹ 12,000 at 9 p.c.p.a. for 2 years.", [
        "I = PNR ÷ 100.",
        "= 12000 × 2 × 9 ÷ 100 = ₹ 2,160.",
      ], "basic")),
      mcq("Simple interest formula is …", ["I = P + N + R", "I = PNR/100", "I = 100/PNR", "I = PN/R"], 1, [
        "I = (P × N × R) ÷ 100, where P principal, N years, R rate.",
      ]),
      short("In how many years will ₹ 6,000 earn ₹ 1,800 at 10 p.c.p.a.?", [
        "1800 = 6000 × N × 10 ÷ 100.",
        "1800 = 600N → N = 3 years.",
      ]),
      long("What principal will amount to ₹ 7,800 in 4 years at 7.5 p.c.p.a. simple interest?", [
        "Amount A = P + PNR/100 = P(1 + NR/100).",
        "NR/100 = 4 × 7.5 ÷ 100 = 0.3.",
        "7800 = P × 1.3.",
        "P = 7800 ÷ 1.3 = ₹ 6,000.",
      ]),
    ]),
    ch("Circle", [
      tx(short("The radius of a circle is 4.5 cm. Find its diameter.", [
        "Diameter = 2 × radius.",
        "= 2 × 4.5 = 9 cm.",
      ], "basic")),
      mcq("The longest chord of a circle is the …", ["Radius", "Diameter", "Arc", "Tangent"], 1, [
        "A diameter passes through the centre, so it is the longest chord.",
      ]),
      short("Find the circumference of a circle of radius 7 cm. (π = 22/7)", [
        "C = 2πr.",
        "= 2 × 22/7 × 7 = 44 cm.",
      ]),
      long("A wheel of diameter 70 cm makes 500 revolutions. How far does it travel (in metres)?", [
        "Circumference = πd = 22/7 × 70 = 220 cm.",
        "Distance = 500 × 220 = 1,10,000 cm.",
        "= 1100 m.",
      ]),
    ]),
    ch("Perimeter and Area", [
      tx(short("Find the area of a parallelogram with base 12 cm and height 7 cm.", [
        "Area = base × height.",
        "= 12 × 7 = 84 cm².",
      ], "basic")),
      mcq("Area of a triangle = …", ["base × height", "½ × base × height", "2 × base × height", "base + height"], 1, [
        "A triangle is half of a parallelogram on the same base and height.",
      ]),
      short("The diagonals of a rhombus are 16 cm and 12 cm. Find its area.", [
        "Area of rhombus = ½ × d₁ × d₂.",
        "= ½ × 16 × 12 = 96 cm².",
      ]),
      long("Find the area of a circular garden of radius 21 m and the cost of grassing it at ₹ 5 per m².", [
        "Area = πr² = 22/7 × 21 × 21.",
        "= 22 × 3 × 21 = 1386 m².",
        "Cost = 1386 × 5 = ₹ 6,930.",
      ]),
    ]),
    ch("Pythagoras' Theorem", [
      tx(short("In right △ABC, ∠B = 90°, AB = 6 cm, BC = 8 cm. Find AC.", [
        "By Pythagoras' theorem: AC² = AB² + BC².",
        "= 36 + 64 = 100.",
        "AC = 10 cm.",
      ], "basic")),
      mcq("Which of these is a Pythagorean triplet?", ["(2, 3, 4)", "(5, 12, 13)", "(6, 7, 8)", "(4, 5, 6)"], 1, [
        "5² + 12² = 25 + 144 = 169 = 13².",
      ]),
      short("Are 9, 40, 41 the sides of a right triangle?", [
        "9² + 40² = 81 + 1600 = 1681.",
        "41² = 1681.",
        "Equal → yes, it is a right triangle.",
      ]),
      long("A 13 m ladder leans against a wall with its foot 5 m from the wall. How high up the wall does it reach?", [
        "Ladder = hypotenuse = 13 m; base = 5 m.",
        "Height² = 13² − 5² = 169 − 25 = 144.",
        "Height = 12 m.",
      ]),
    ]),
    ch("Algebraic Formulae - Expansion of Squares", [
      tx(short("Expand: (x + 5)².", [
        "(a + b)² = a² + 2ab + b².",
        "(x + 5)² = x² + 10x + 25.",
      ], "basic")),
      mcq("(a − b)² = …", ["a² − b²", "a² − 2ab + b²", "a² + 2ab + b²", "a² + b²"], 1, [
        "(a − b)(a − b) = a² − ab − ab + b² = a² − 2ab + b².",
      ]),
      short("Find 102² using an identity.", [
        "102 = 100 + 2.",
        "(100 + 2)² = 10000 + 400 + 4 = 10404.",
      ]),
      long("Factorise: x² − 49 and evaluate 53 × 47 using (a + b)(a − b) = a² − b².", [
        "x² − 49 = x² − 7² = (x + 7)(x − 7).",
        "53 × 47 = (50 + 3)(50 − 3) = 50² − 3².",
        "= 2500 − 9 = 2491.",
      ]),
    ]),
    ch("Statistics", [
      tx(short("Find the average of 25, 30, 35, 40, 45.", [
        "Sum = 25 + 30 + 35 + 40 + 45 = 175.",
        "Number of values = 5.",
        "Average = 175 ÷ 5 = 35.",
      ], "basic")),
      mcq("The average of the first five natural numbers is …", ["2", "3", "5", "15"], 1, [
        "(1 + 2 + 3 + 4 + 5) ÷ 5 = 15 ÷ 5 = 3.",
      ]),
      short("The average of 5 numbers is 18. If one number, 22, is removed, what is the new average?", [
        "Total = 5 × 18 = 90.",
        "New total = 90 − 22 = 68.",
        "New average = 68 ÷ 4 = 17.",
      ]),
      long("Marks of 10 students: 6, 8, 5, 9, 8, 7, 8, 4, 6, 9. Make a frequency table and find the mode and average.", [
        "Frequencies: 4→1, 5→1, 6→2, 7→1, 8→3, 9→2.",
        "Mode = 8 (highest frequency 3).",
        "Sum = 70, average = 70 ÷ 10 = 7.",
      ]),
    ]),
  ]),
];
