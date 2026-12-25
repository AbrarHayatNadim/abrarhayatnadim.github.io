window.PY_EXAMPLES = [
 {
  "file": "01_hello.py",
  "title": "Print text on the screen",
  "code": "# Print text on the screen\nprint(\"Hello, World!\")\nprint(\"আমি বাংলাদেশকে ভালোবাসি\")\n",
  "inputs": [],
  "output": "Hello, World!\nআমি বাংলাদেশকে ভালোবাসি\n"
 },
 {
  "file": "02_variables.py",
  "title": "A variable is a labelled box that holds a value",
  "code": "# A variable is a labelled box that holds a value\nname = \"Rina\"\nage = 15\nprint(name, \"is\", age, \"years old\")\nage = 16          # the old value is replaced\nprint(\"Next year\", name, \"will be\", age)\n",
  "inputs": [],
  "output": "Rina is 15 years old\nNext year Rina will be 16\n"
 },
 {
  "file": "03_types_casting.py",
  "title": "Data types and changing them (type casting)",
  "code": "# Data types and changing them (type casting)\nmarks = 78          # int\nheight = 1.52       # float\nschool = \"Adarsha\"  # str\npassed = True       # bool\nprint(type(marks), type(height), type(school), type(passed))\nprint(int(2.8), float(3), str(45) + \"5\", int(\"12\") + 3)\n",
  "inputs": [],
  "output": "<class 'int'> <class 'float'> <class 'str'> <class 'bool'>\n2 3.0 455 15\n"
 },
 {
  "file": "04_sum_two.py",
  "title": "Take two numbers and show the sum, difference and product",
  "code": "# Take two numbers and show the sum, difference and product\nnum1 = int(input(\"Enter the first number: \"))\nnum2 = int(input(\"Enter the second number: \"))\nprint(\"Sum:\", num1 + num2)\nprint(\"Difference:\", num1 - num2)\nprint(\"Product:\", num1 * num2)\n",
  "inputs": [
   "50",
   "100"
  ],
  "output": "Enter the first number: 50\nEnter the second number: 100\nSum: 150\nDifference: -50\nProduct: 5000\n"
 },
 {
  "file": "05_pass_fail.py",
  "title": "The pass mark in SSC is 33",
  "code": "# The pass mark in SSC is 33\nmark = int(input(\"Enter your mark: \"))\nif mark >= 33:\n    print(\"You have passed\")\nelse:\n    print(\"You have failed\")\n",
  "inputs": [
   "72"
  ],
  "output": "Enter your mark: 72\nYou have passed\n"
 },
 {
  "file": "06_vote.py",
  "title": "A citizen of Bangladesh can vote at 18 or older",
  "code": "# A citizen of Bangladesh can vote at 18 or older\nage = int(input(\"Enter your age: \"))\nif age >= 18:\n    print(\"You are eligible to vote\")\nelse:\n    print(\"You are not eligible yet; wait\", 18 - age, \"more year(s)\")\n",
  "inputs": [
   "16"
  ],
  "output": "Enter your age: 16\nYou are not eligible yet; wait 2 more year(s)\n"
 },
 {
  "file": "07_even_odd.py",
  "title": "% gives the remainder: even numbers leave 0 when divided by 2",
  "code": "# % gives the remainder: even numbers leave 0 when divided by 2\nnum = int(input(\"Enter a number: \"))\nif num % 2 == 0:\n    print(num, \"is even\")\nelse:\n    print(num, \"is odd\")\n",
  "inputs": [
   "67"
  ],
  "output": "Enter a number: 67\n67 is odd\n"
 },
 {
  "file": "08_leap_year.py",
  "title": "Leap year: divisible by 400, or divisible by 4 but not by 100",
  "code": "# Leap year: divisible by 400, or divisible by 4 but not by 100\nyear = int(input(\"Enter a year: \"))\nif year % 400 == 0 or (year % 4 == 0 and year % 100 != 0):\n    print(year, \"is a leap year\")\nelse:\n    print(year, \"is not a leap year\")\n",
  "inputs": [
   "2024"
  ],
  "output": "Enter a year: 2024\n2024 is a leap year\n"
 },
 {
  "file": "09_grade.py",
  "title": "Letter grade from marks, using if ... elif ... else",
  "code": "# Letter grade from marks, using if ... elif ... else\nmark = int(input(\"Enter marks (0-100): \"))\nif mark >= 80:\n    grade = \"A+\"\nelif mark >= 70:\n    grade = \"A\"\nelif mark >= 60:\n    grade = \"A-\"\nelif mark >= 50:\n    grade = \"B\"\nelif mark >= 40:\n    grade = \"C\"\nelif mark >= 33:\n    grade = \"D\"\nelse:\n    grade = \"F\"\nprint(\"Grade:\", grade)\n",
  "inputs": [
   "76"
  ],
  "output": "Enter marks (0-100): 76\nGrade: A\n"
 },
 {
  "file": "10_vowel_match.py",
  "title": "match ... case chooses one block by value (Python 3.10 or newer)",
  "code": "# match ... case chooses one block by value (Python 3.10 or newer)\nletter = input(\"Enter a small letter: \")\nmatch letter:\n    case \"a\" | \"e\" | \"i\" | \"o\" | \"u\":\n        print(letter, \"is a vowel\")\n    case _:\n        print(letter, \"is a consonant\")\n",
  "inputs": [
   "e"
  ],
  "output": "Enter a small letter: e\ne is a vowel\n"
 },
 {
  "file": "11_largest.py",
  "title": "The largest of three numbers",
  "code": "# The largest of three numbers\na = int(input(\"First number: \"))\nb = int(input(\"Second number: \"))\nc = int(input(\"Third number: \"))\nif a >= b and a >= c:\n    print(a, \"is the largest\")\nelif b >= a and b >= c:\n    print(b, \"is the largest\")\nelse:\n    print(c, \"is the largest\")\n",
  "inputs": [
   "10",
   "30",
   "20"
  ],
  "output": "First number: 10\nSecond number: 30\nThird number: 20\n30 is the largest\n"
 },
 {
  "file": "12_for_repeat.py",
  "title": "range(1, 6) gives 1, 2, 3, 4, 5, so the loop runs 5 times",
  "code": "# range(1, 6) gives 1, 2, 3, 4, 5, so the loop runs 5 times\nfor i in range(1, 6):\n    print(i, \"ICT\")\n",
  "inputs": [],
  "output": "1 ICT\n2 ICT\n3 ICT\n4 ICT\n5 ICT\n"
 },
 {
  "file": "13_odd_numbers.py",
  "title": "Odd numbers from 1 to 20, two ways",
  "code": "# Odd numbers from 1 to 20, two ways\nfor i in range(1, 21):\n    if i % 2 != 0:\n        print(i, end=\" \")\nprint()\nfor i in range(1, 21, 2):   # start at 1, jump by 2\n    print(i, end=\" \")\nprint()\n",
  "inputs": [],
  "output": "1 3 5 7 9 11 13 15 17 19 \n1 3 5 7 9 11 13 15 17 19 \n"
 },
 {
  "file": "14_times_table.py",
  "title": "Multiplication table of any number",
  "code": "# Multiplication table of any number\nnum = int(input(\"Enter a number: \"))\nfor i in range(1, 11):\n    print(num, \"x\", i, \"=\", num * i)\n",
  "inputs": [
   "7"
  ],
  "output": "Enter a number: 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70\n"
 },
 {
  "file": "15_pattern.py",
  "title": "Nested loop: the inner loop runs completely for each turn of the outer loop",
  "code": "# Nested loop: the inner loop runs completely for each turn of the outer loop\nfor i in range(1, 6):\n    for j in range(1, i + 1):\n        print(j, end=\"\")\n    print()\n",
  "inputs": [],
  "output": "1\n12\n123\n1234\n12345\n"
 },
 {
  "file": "16_while_sum.py",
  "title": "Sum of 1 + 2 + ... + 100 with a while loop",
  "code": "# Sum of 1 + 2 + ... + 100 with a while loop\ntotal = 0\ncount = 1\nwhile count <= 100:\n    total = total + count\n    count = count + 1\nprint(\"The sum is\", total)\n",
  "inputs": [],
  "output": "The sum is 5050\n"
 },
 {
  "file": "17_continue.py",
  "title": "continue skips the rest of this turn and goes to the next one",
  "code": "# continue skips the rest of this turn and goes to the next one\nfor num in range(1, 11):\n    if num == 4:\n        continue\n    print(num, end=\" \")\nprint()\nprint(\"4 was skipped\")\n",
  "inputs": [],
  "output": "1 2 3 5 6 7 8 9 10 \n4 was skipped\n"
 },
 {
  "file": "18_break.py",
  "title": "break leaves the loop at once",
  "code": "# break leaves the loop at once\nfor i in range(0, 10):\n    if i == 5:\n        break\n    print(i, end=\" \")\nprint()\nprint(\"The loop stopped at 5\")\n",
  "inputs": [],
  "output": "0 1 2 3 4 \nThe loop stopped at 5\n"
 },
 {
  "file": "19_metre_feet.py",
  "title": "Convert feet to metres or metres to feet (1 metre = 3.28 feet)",
  "code": "# Convert feet to metres or metres to feet (1 metre = 3.28 feet)\nprint(\"1: feet to metres   2: metres to feet\")\nchoice = int(input(\"Enter your choice: \"))\nif choice == 1:\n    feet = float(input(\"Enter feet: \"))\n    print(\"Metres:\", round(feet / 3.28, 3))\nelse:\n    metres = float(input(\"Enter metres: \"))\n    print(\"Feet:\", round(metres * 3.28, 3))\n",
  "inputs": [
   "1",
   "25"
  ],
  "output": "1: feet to metres   2: metres to feet\nEnter your choice: 1\nEnter feet: 25\nMetres: 7.622\n"
 }
];
