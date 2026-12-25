window.C_EXAMPLES = [
 {
  "file": "01_hello.c",
  "title": "The first C program: print a message",
  "code": "/* The first C program: print a message */\n#include <stdio.h>\n\nint main()\n{\n    printf(\"Hello World!\\n\");\n    printf(\"I love Bangladesh\\n\");\n    return 0;\n}\n",
  "inputs": [],
  "output": "Hello World!\nI love Bangladesh\n"
 },
 {
  "file": "02_char_newline.c",
  "title": "A char variable holds one character; \\n starts a new line",
  "code": "/* A char variable holds one character; \\n starts a new line */\n#include <stdio.h>\n\nint main()\n{\n    char ch;\n    ch = 'x';\n    printf(\"Value stored in ch is %c\\n\", ch);\n    ch = 'y';\n    printf(\"Value stored in ch is %c\\n\", ch);\n    return 0;\n}\n",
  "inputs": [],
  "output": "Value stored in ch is x\nValue stored in ch is y\n"
 },
 {
  "file": "03_arithmetic.c",
  "title": "Arithmetic with int variables (note: int / int drops the fraction)",
  "code": "/* Arithmetic with int variables (note: int / int drops the fraction) */\n#include <stdio.h>\n\nint main()\n{\n    int number1 = 12, number2 = 5;\n    printf(\"number1 + number2 = %d\\n\", number1 + number2);\n    printf(\"number1 - number2 = %d\\n\", number1 - number2);\n    printf(\"number1 * number2 = %d\\n\", number1 * number2);\n    printf(\"number1 / number2 = %d\\n\", number1 / number2);\n    printf(\"number1 %% number2 = %d\\n\", number1 % number2);\n    printf(\"12.0 / 5 = %f\\n\", 12.0 / 5);\n    return 0;\n}\n",
  "inputs": [],
  "output": "number1 + number2 = 17\nnumber1 - number2 = 7\nnumber1 * number2 = 60\nnumber1 / number2 = 2\nnumber1 % number2 = 2\n12.0 / 5 = 2.400000\n"
 },
 {
  "file": "04_sum_input.c",
  "title": "Read two integers with scanf and print their sum",
  "code": "/* Read two integers with scanf and print their sum */\n#include <stdio.h>\n\nint main()\n{\n    int n1, n2;\n    printf(\"Enter two numbers: \");\n    scanf(\"%d %d\", &n1, &n2);\n    printf(\"Sum = %d\\n\", n1 + n2);\n    return 0;\n}\n",
  "inputs": [
   "12 18"
  ],
  "output": "Enter two numbers: 12 18\nSum = 30\n"
 },
 {
  "file": "05_celsius_to_fahrenheit.c",
  "title": "Celsius to Fahrenheit: F = 1.8 * C + 32",
  "code": "/* Celsius to Fahrenheit: F = 1.8 * C + 32 */\n#include <stdio.h>\n\nint main()\n{\n    double C, F;\n    printf(\"Temperature in Celsius: \");\n    scanf(\"%lf\", &C);\n    F = 1.8 * C + 32;\n    printf(\"Fahrenheit = %.1lf\\n\", F);\n    return 0;\n}\n",
  "inputs": [
   "37"
  ],
  "output": "Temperature in Celsius: 37\nFahrenheit = 98.6\n"
 },
 {
  "file": "06_compare.c",
  "title": "Compare two numbers with if ... else if ... else",
  "code": "/* Compare two numbers with if ... else if ... else */\n#include <stdio.h>\n\nint main()\n{\n    int n1 = 5, n2 = 7;\n    if (n1 == n2)\n        printf(\"Numbers are equal.\\n\");\n    else if (n1 > n2)\n        printf(\"n1 is greater than n2.\\n\");\n    else\n        printf(\"n1 is smaller than n2.\\n\");\n    return 0;\n}\n",
  "inputs": [],
  "output": "n1 is smaller than n2.\n"
 },
 {
  "file": "07_grade.c",
  "title": "Letter grade from marks using an else-if chain",
  "code": "/* Letter grade from marks using an else-if chain */\n#include <stdio.h>\n\nint main()\n{\n    int marks;\n    printf(\"Enter marks: \");\n    scanf(\"%d\", &marks);\n    if (marks >= 80)      printf(\"Your grade is A+\\n\");\n    else if (marks >= 70) printf(\"Your grade is A\\n\");\n    else if (marks >= 60) printf(\"Your grade is A-\\n\");\n    else if (marks >= 50) printf(\"Your grade is B\\n\");\n    else if (marks >= 40) printf(\"Your grade is C\\n\");\n    else if (marks >= 33) printf(\"Your grade is D\\n\");\n    else                  printf(\"Your grade is F\\n\");\n    return 0;\n}\n",
  "inputs": [
   "75"
  ],
  "output": "Enter marks: 75\nYour grade is A\n"
 },
 {
  "file": "08_eligible.c",
  "title": "A job needs age between 18 and 35: logical AND (&&)",
  "code": "/* A job needs age between 18 and 35: logical AND (&&) */\n#include <stdio.h>\n\nint main()\n{\n    int age;\n    printf(\"Enter your age: \");\n    scanf(\"%d\", &age);\n    if (age >= 18 && age <= 35)\n        printf(\"Yes, you are eligible.\\n\");\n    else\n        printf(\"Sorry, you are not eligible.\\n\");\n    return 0;\n}\n",
  "inputs": [
   "20"
  ],
  "output": "Enter your age: 20\nYes, you are eligible.\n"
 },
 {
  "file": "09_fizzbuzz.c",
  "title": "Divisible by 3: Fizz, by 5: Buzz, by both: FizzBuzz",
  "code": "/* Divisible by 3: Fizz, by 5: Buzz, by both: FizzBuzz */\n#include <stdio.h>\n\nint main()\n{\n    int num;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &num);\n    if (num % 3 == 0 && num % 5 == 0)\n        printf(\"FizzBuzz\\n\");\n    else if (num % 3 == 0)\n        printf(\"Fizz\\n\");\n    else if (num % 5 == 0)\n        printf(\"Buzz\\n\");\n    else\n        printf(\"%d\\n\", num);\n    return 0;\n}\n",
  "inputs": [
   "15"
  ],
  "output": "Enter a number: 15\nFizzBuzz\n"
 },
 {
  "file": "10_while_repeat.c",
  "title": "while loop: print a line 5 times",
  "code": "/* while loop: print a line 5 times */\n#include <stdio.h>\n\nint main()\n{\n    int i = 0;\n    while (i < 5) {\n        printf(\"I Love Bangladesh.\\n\");\n        i = i + 1;\n    }\n    return 0;\n}\n",
  "inputs": [],
  "output": "I Love Bangladesh.\nI Love Bangladesh.\nI Love Bangladesh.\nI Love Bangladesh.\nI Love Bangladesh.\n"
 },
 {
  "file": "11_even_numbers.c",
  "title": "Even numbers from 2 to 20 with a while loop",
  "code": "/* Even numbers from 2 to 20 with a while loop */\n#include <stdio.h>\n\nint main()\n{\n    int n = 2;\n    while (n <= 20) {\n        printf(\"%d \", n);\n        n = n + 2;\n    }\n    printf(\"\\n\");\n    return 0;\n}\n",
  "inputs": [],
  "output": "2 4 6 8 10 12 14 16 18 20 \n"
 },
 {
  "file": "12_for_sum.c",
  "title": "Sum of 1 to 100 with a for loop",
  "code": "/* Sum of 1 to 100 with a for loop */\n#include <stdio.h>\n\nint main()\n{\n    int n, sum = 0;\n    for (n = 1; n <= 100; n = n + 1) {\n        sum = sum + n;\n    }\n    printf(\"Result: %d\\n\", sum);\n    return 0;\n}\n",
  "inputs": [],
  "output": "Result: 5050\n"
 },
 {
  "file": "13_do_while.c",
  "title": "do-while runs the body at least once, then checks the condition",
  "code": "/* do-while runs the body at least once, then checks the condition */\n#include <stdio.h>\n\nint main()\n{\n    int n = 1;\n    do {\n        printf(\"%d \", n);\n        n++;\n    } while (n <= 10);\n    printf(\"\\n\");\n    return 0;\n}\n",
  "inputs": [],
  "output": "1 2 3 4 5 6 7 8 9 10 \n"
 },
 {
  "file": "14_times_table.c",
  "title": "Multiplication table of n",
  "code": "/* Multiplication table of n */\n#include <stdio.h>\n\nint main()\n{\n    int i, n;\n    printf(\"Enter a number: \");\n    scanf(\"%d\", &n);\n    for (i = 1; i <= 10; i++)\n        printf(\"%d x %d = %d\\n\", n, i, n * i);\n    return 0;\n}\n",
  "inputs": [
   "7"
  ],
  "output": "Enter a number: 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70\n"
 },
 {
  "file": "15_continue_break.c",
  "title": "continue skips one turn; break leaves the loop",
  "code": "/* continue skips one turn; break leaves the loop */\n#include <stdio.h>\n\nint main()\n{\n    int i;\n    for (i = 1; i <= 5; i++) {\n        if (i == 1) continue;   /* 1 is skipped */\n        printf(\"%d\", i);\n    }\n    printf(\"\\n\");\n    for (i = 0; i < 10; i++) {\n        if (i == 5) break;      /* stop at 5 */\n        printf(\"%d \", i);\n    }\n    printf(\"\\n\");\n    return 0;\n}\n",
  "inputs": [],
  "output": "2345\n0 1 2 3 4 \n"
 },
 {
  "file": "16_array_sum.c",
  "title": "Store 10 numbers in an array and add them",
  "code": "/* Store 10 numbers in an array and add them */\n#include <stdio.h>\n\nint main()\n{\n    int numbers[10] = {9, 76, 2, 45, 3, 81, 25, 33, 71, 10};\n    int i, sum = 0;\n    for (i = 0; i < 10; i++)\n        sum += numbers[i];\n    printf(\"Sum: %d\\n\", sum);\n    return 0;\n}\n",
  "inputs": [],
  "output": "Sum: 355\n"
 },
 {
  "file": "17_reverse_array.c",
  "title": "Reverse an array by swapping the first and last, second and second-last, ...",
  "code": "/* Reverse an array by swapping the first and last, second and second-last, ... */\n#include <stdio.h>\n\nint main()\n{\n    int ara[] = {10, 20, 30, 40, 50};\n    int n = 5, i, temp;\n    for (i = 0; i < n / 2; i++) {\n        temp = ara[i];\n        ara[i] = ara[n - 1 - i];\n        ara[n - 1 - i] = temp;\n    }\n    for (i = 0; i < n; i++)\n        printf(\"%d \", ara[i]);\n    printf(\"\\n\");\n    return 0;\n}\n",
  "inputs": [],
  "output": "50 40 30 20 10 \n"
 },
 {
  "file": "18_linear_search.c",
  "title": "Linear search: look at each element until the key is found",
  "code": "/* Linear search: look at each element until the key is found */\n#include <stdio.h>\n\nint main()\n{\n    int ara[] = {1, 2, 3, 5, 8, 13, 21, 34, 55};\n    int key, i, n = 9;\n    printf(\"Number to find: \");\n    scanf(\"%d\", &key);\n    for (i = 0; i < n; i++) {\n        if (ara[i] == key) {\n            printf(\"%d is found at index %d.\\n\", key, i);\n            break;\n        }\n    }\n    if (i == n)\n        printf(\"%d is not in the array.\\n\", key);\n    return 0;\n}\n",
  "inputs": [
   "21"
  ],
  "output": "Number to find: 21\n21 is found at index 6.\n"
 },
 {
  "file": "19_string_length.c",
  "title": "Count the characters of a string: stop at the null character '\\0'",
  "code": "/* Count the characters of a string: stop at the null character '\\0' */\n#include <stdio.h>\n#include <string.h>\n\nint main()\n{\n    char name[80];\n    int i = 0;\n    printf(\"Enter a word: \");\n    scanf(\"%79s\", name);\n    while (name[i] != '\\0')\n        i = i + 1;\n    printf(\"%s has %d characters (loop).\\n\", name, i);\n    printf(\"strlen says %d.\\n\", (int) strlen(name));\n    return 0;\n}\n",
  "inputs": [
   "Bangla"
  ],
  "output": "Enter a word: Bangla\nBangla has 6 characters (loop).\nstrlen says 6.\n"
 },
 {
  "file": "20_strcmp.c",
  "title": "Compare two words with strcmp",
  "code": "/* Compare two words with strcmp */\n#include <stdio.h>\n#include <string.h>\n\nint main()\n{\n    char s1[80], s2[80];\n    int value;\n    printf(\"Enter two words: \");\n    scanf(\"%79s %79s\", s1, s2);\n    value = strcmp(s1, s2);\n    if (value == 0)\n        printf(\"%s and %s are equal.\\n\", s1, s2);\n    else if (value > 0)\n        printf(\"%s comes after %s.\\n\", s1, s2);\n    else\n        printf(\"%s comes before %s.\\n\", s1, s2);\n    return 0;\n}\n",
  "inputs": [
   "apple mango"
  ],
  "output": "Enter two words: apple mango\napple comes before mango.\n"
 },
 {
  "file": "21_math_functions.c",
  "title": "Library functions from math.h: sqrt and pow (compile with -lm)",
  "code": "/* Library functions from math.h: sqrt and pow (compile with -lm) */\n#include <stdio.h>\n#include <math.h>\n\nint main()\n{\n    double num, x, y;\n    printf(\"Number for square root: \");\n    scanf(\"%lf\", &num);\n    printf(\"Square root of %.2lf is %.2lf\\n\", num, sqrt(num));\n    printf(\"x and y for x to the power y: \");\n    scanf(\"%lf %lf\", &x, &y);\n    printf(\"%.0lf to the power %.0lf is %.0lf\\n\", x, y, pow(x, y));\n    return 0;\n}\n",
  "inputs": [
   "16",
   "2 10"
  ],
  "output": "Number for square root: 16\nSquare root of 16.00 is 4.00\nx and y for x to the power y: 2 10\n2 to the power 10 is 1024\n"
 },
 {
  "file": "22_user_function.c",
  "title": "A user-defined function: prototype, call and definition",
  "code": "/* A user-defined function: prototype, call and definition */\n#include <stdio.h>\n\nfloat celsius_to_fahrenheit(float celsius);   /* prototype */\n\nint main()\n{\n    float celsius, fahrenheit;\n    printf(\"Celsius: \");\n    scanf(\"%f\", &celsius);\n    fahrenheit = celsius_to_fahrenheit(celsius);\n    printf(\"Fahrenheit = %.1f\\n\", fahrenheit);\n    return 0;\n}\n\nfloat celsius_to_fahrenheit(float celsius)\n{\n    return (celsius * 9 / 5) + 32;\n}\n",
  "inputs": [
   "37"
  ],
  "output": "Celsius: 37\nFahrenheit = 98.6\n"
 },
 {
  "file": "23_gcd.c",
  "title": "GCD of two numbers by Euclid's method: replace (a, b) with (b, a % b) until b is 0",
  "code": "/* GCD of two numbers by Euclid's method: replace (a, b) with (b, a % b) until b is 0 */\n#include <stdio.h>\n\nint main()\n{\n    int a, b, r;\n    printf(\"Enter two numbers: \");\n    scanf(\"%d %d\", &a, &b);\n    printf(\"GCD of %d and %d is \", a, b);\n    while (b != 0) {\n        r = a % b;\n        a = b;\n        b = r;\n    }\n    printf(\"%d\\n\", a);\n    return 0;\n}\n",
  "inputs": [
   "12 18"
  ],
  "output": "Enter two numbers: 12 18\nGCD of 12 and 18 is 6\n"
 },
 {
  "file": "24_patterns.c",
  "title": "Nested loops: a star triangle and a number triangle",
  "code": "/* Nested loops: a star triangle and a number triangle */\n#include <stdio.h>\n\nint main()\n{\n    int i, j;\n    for (i = 1; i <= 4; i++) {\n        for (j = 1; j <= i; j++)\n            printf(\"* \");\n        printf(\"\\n\");\n    }\n    for (i = 1; i <= 4; i++) {\n        for (j = 1; j <= i; j++)\n            printf(\"%d \", j);\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
  "inputs": [],
  "output": "* \n* * \n* * * \n* * * * \n1 \n1 2 \n1 2 3 \n1 2 3 4 \n"
 }
];
