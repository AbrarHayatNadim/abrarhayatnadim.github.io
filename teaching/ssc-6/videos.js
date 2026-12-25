/* SSC Chapter 6: one short interactive video per topic, explained in everyday words. */
window.VIDEOS = {

  lang: function (h) {
    return { title: "Programming languages and translators", scenes: [
      { cap: "A computer understands only 0 and 1, like a guest who speaks only one language. Writing everything in 0s and 1s would be very hard for us.",
        els: [h.box("p", 200, 190, "us: words", "b", 180, 80, 22), h.box("c", 600, 190, "computer: 0101", "d", 200, 80, 22), h.txt("q", 400, 190, "?", "r", 44, null, 800)] },
      { cap: "So we write in a <b>programming language</b> like Python, and a <b>translator</b> turns it into <b>machine code</b>, the 0s and 1s.",
        els: [h.box("p", 150, 190, "print('Hi')", "b", 200, 70, 20), h.arrow("a1", 255, 190, 315, 190, "n"), h.box("t", 400, 190, "translator", "o", 160, 70, 22), h.arrow("a2", 485, 190, 545, 190, "n"), h.box("c", 650, 190, "010110", "d", 180, 70, 22)] },
      { cap: "A <b>compiler</b> is like translating a whole book before anyone reads it. An <b>interpreter</b> translates one sentence at a time, as the speaker talks. Python uses an interpreter.",
        els: [h.box("c1", 260, 170, "compiler: all at once", "b", 280, 70, 20), h.box("i1", 560, 170, "interpreter: line by line", "g", 300, 70, 20), h.txt("t", 560, 250, "Python", "g", 22, null, 800)],
        ask: { q: "Which translator works one line at a time?", opts: ["Compiler", "Interpreter"], a: 1, why: "It stops at the first line with an error." } }
    ] };
  },

  start: function (h) {
    return { title: "Your first Python program", scenes: [
      { cap: "Install Python and an easy editor called <b>Thonny</b>. You write code at the top and see the result in the <b>Shell</b> below.",
        els: [h.box("ed", 400, 140, "code goes here", "n", 460, 110, 20), h.box("sh", 400, 290, "Shell: output appears here", "d", 460, 80, 18)] },
      { cap: "Type <b>print(\"Hello, World!\")</b> and press Run. print() is how the program <b>speaks</b>.",
        els: [h.box("ed", 400, 140, "print(\"Hello, World!\")", "n", 460, 110, 22), h.box("sh", 400, 290, "Hello, World!", "d", 460, 80, 22)] },
      { cap: "Text inside quotes is called a <b>string</b>. Bangla works too: print(\"আমি বাংলাদেশকে ভালোবাসি\").",
        els: [h.box("ed", 400, 140, "print(\"আমি বাংলাদেশকে ভালোবাসি\")", "n", 460, 110, 20), h.box("sh", 400, 290, "আমি বাংলাদেশকে ভালোবাসি", "d", 460, 80, 20)],
        ask: { q: "Which function shows text on the screen?", opts: ["print()", "show()", "printf()"], a: 0, why: "print() with the text inside the brackets." } }
    ] };
  },

  var: function (h) {
    return { title: "Variables: labelled jars", scenes: [
      { cap: "A <b>variable</b> is a labelled jar. <b>age = 15</b> puts 15 into the jar labelled age. Here = means 'store', not 'equals'.",
        els: [h.box("jar", 400, 200, "15", "y", 140, 150, 40), h.txt("lb", 400, 100, "age", "b", 28, null, 800), h.txt("c", 400, 330, "age = 15", "o", 26, null, 800)] },
      { cap: "Store something new and the old value is thrown out: after <b>age = 16</b>, the jar holds 16.",
        els: [h.box("jar", 400, 200, "16", "g", 140, 150, 40), h.txt("lb", 400, 100, "age", "b", 28, null, 800), h.txt("c", 400, 330, "age = 16", "o", 26, null, 800), h.txt("old", 600, 200, "15 ✗", "m", 24)] },
      { cap: "Name rules: one word (use _ for spaces), start with a letter or _, no symbols like $ or @, not a keyword like <b>for</b>, and never a built-in name like <b>print</b>. And Mark and mark are different jars!",
        els: [h.box("ok1", 220, 150, "my_name ✓", "g", 200, 56, 20), h.box("ok2", 220, 230, "_total ✓", "g", 200, 56, 20), h.box("no1", 580, 130, "my name ✗", "r", 200, 50, 20), h.box("no2", 580, 190, "9abc ✗", "r", 200, 50, 20), h.box("no3", 580, 250, "$price ✗", "r", 200, 50, 20)],
        ask: { q: "Which is a valid variable name?", opts: ["9abc", "National_ID", "$variable"], a: 1, why: "It starts with a letter and has no symbols except _." } }
    ] };
  },

  types: function (h) {
    return { title: "Data types: different jars for different things", scenes: [
      { cap: "Python keeps different kinds of data: <b>int</b> for whole numbers, <b>float</b> for numbers with a point, <b>str</b> for text, and <b>bool</b> for True or False.",
        els: [h.box("i", 160, 180, "int: 5", "b", 160, 80, 22), h.box("f", 320, 180, "float: 1.52", "o", 160, 80, 22), h.box("s", 480, 180, "str: 'Rina'", "g", 160, 80, 22), h.box("b", 640, 180, "bool: True", "y", 160, 80, 22)] },
      { cap: "<b>type()</b> tells you which kind it is: type(73.07) says float.",
        els: [h.box("q", 400, 160, "type(73.07)", "n", 260, 70, 26), h.arrow("a", 400, 200, 400, 250, "n"), h.box("r", 400, 290, "<class 'float'>", "o", 260, 60, 22)] },
      { cap: "<b>Type casting</b> pours data into a different jar. int(2.8) gives 2: it cuts off the decimal, it does not round. int(\"12\") turns text into the number 12.",
        els: [h.box("a", 260, 160, "int(2.8) → 2", "b", 260, 64, 24), h.box("b", 540, 160, "float(3) → 3.0", "o", 260, 64, 24), h.box("c", 400, 260, "int(\"12\") + 3 → 15", "g", 320, 64, 24)],
        ask: { q: "What is int(2.8)?", opts: ["3", "2", "2.8"], a: 1, why: "int() cuts off the part after the point." } }
    ] };
  },

  input: function (h) {
    return { title: "input(): the program listens", scenes: [
      { cap: "print() makes the program speak; <b>input()</b> makes it listen. It shows a question, waits for you to type, and keeps your answer.",
        els: [h.box("c", 400, 140, "name = input(\"Your name: \")", "n", 460, 70, 22), h.box("s", 400, 260, "Your name: Rina", "d", 460, 70, 22)] },
      { cap: "But input() always gives <b>text</b>. Typing 5 and 3 and adding them gives '53', two pieces of text stuck together!",
        els: [h.box("c", 400, 140, "'5' + '3'", "r", 260, 70, 26), h.box("s", 400, 260, "'53'  ✗", "r", 200, 70, 26)] },
      { cap: "So for numbers, convert first: <b>int(input(...))</b>. Now 5 + 3 really is 8.",
        els: [h.box("c", 400, 140, "int(input(...)) ", "g", 300, 70, 24), h.box("s", 400, 260, "5 + 3 = 8  ✓", "g", 220, 70, 26)],
        ask: { q: "What type does input() always give?", opts: ["int", "str (text)", "float"], a: 1, why: "Use int() or float() to turn it into a number." } }
    ] };
  },

  arith: function (h) {
    var eggs = []; for (var i = 0; i < 17; i++) eggs.push(h.dot("e" + i, i < 15 ? 150 + (i % 5) * 34 + Math.floor(i / 5) * 200 : 650 + (i - 15) * 40, 190, "", i < 15 ? "y" : "o", 14));
    return { title: "Arithmetic: Python as a calculator", scenes: [
      { cap: "Python can calculate: <b>+</b> add, <b>−</b> subtract, <b>*</b> multiply, <b>/</b> divide. With a = 17 and b = 5: 22, 12, 85 and 3.4.",
        els: [h.box("p", 160, 190, "+ → 22", "b", 140, 70, 24), h.box("m", 320, 190, "− → 12", "b", 140, 70, 24), h.box("t", 480, 190, "* → 85", "b", 140, 70, 24), h.box("d", 640, 190, "/ → 3.4", "b", 140, 70, 24)] },
      { cap: "<b>%</b> gives the remainder. Put 17 eggs in boxes of 5: three full boxes, and <b>2 left over</b>. So 17 % 5 = 2.",
        els: eggs.concat([h.txt("t", 400, 290, "17 % 5 = 2", "o", 30, null, 800), h.txt("u", 400, 330, "17 // 5 = 3 full boxes", "n", 20)]) },
      { cap: "% is handy: a number is <b>even</b> when num % 2 == 0. And <b>**</b> means power: 5 ** 2 = 25.",
        els: [h.box("e", 260, 190, "num % 2 == 0 → even", "g", 300, 70, 22), h.box("p", 570, 190, "5 ** 2 = 25", "b", 200, 70, 24)],
        ask: { q: "What is 17 % 5?", opts: ["3", "2", "3.4"], a: 1, why: "17 = 5 × 3 + 2; the remainder is 2." } }
    ] };
  },

  compare: function (h) {
    return { title: "Comparisons: yes-or-no questions", scenes: [
      { cap: "A comparison asks a question whose answer is <b>True</b> or <b>False</b>. Is 72 greater than or equal to 33? <b>72 >= 33</b> is True.",
        els: [h.box("q", 400, 150, "72 >= 33", "n", 240, 70, 28), h.box("a", 400, 260, "True", "g", 160, 64, 28)] },
      { cap: "The six questions: <b>==</b> equal, <b>!=</b> not equal, <b>&lt;</b> less, <b>&lt;=</b> less or equal, <b>&gt;</b> greater, <b>&gt;=</b> greater or equal.",
        els: ["==", "!=", "<", "<=", ">", ">="].map(function (t, i) { return h.box("o" + i, 150 + i * 100, 190, t, "b", 86, 70, 28); }) },
      { cap: "Careful: a single <b>=</b> stores a value; a double <b>==</b> asks a question. Join questions with <b>and</b>, <b>or</b> and <b>not</b>.",
        els: [h.box("s", 260, 190, "age = 15  (store)", "o", 260, 70, 22), h.box("q", 560, 190, "age == 15  (ask)", "g", 260, 70, 22)],
        ask: { q: "Which operator asks whether two values are equal?", opts: ["=", "=="], a: 1, why: "= stores, == compares." } }
    ] };
  },

  ifelse: function (h) {
    return { title: "Decisions: if, elif and else", scenes: [
      { cap: "An <b>if</b> is a fork in the road. If the mark is 33 or more, go one way; <b>else</b>, go the other.",
        els: [h.box("q", 400, 100, "mark >= 33 ?", "y", 220, 64, 24), h.arrow("y", 340, 135, 230, 230, "g", "True"), h.arrow("n", 460, 135, 570, 230, "r", "False"), h.box("p", 210, 270, "\"You passed\"", "g", 210, 64, 20), h.box("f", 590, 270, "\"You failed\"", "r", 210, 64, 20)] },
      { cap: "The question line ends with a <b>colon</b>, and the lines that belong to it are pushed in with 4 spaces. That indentation is how Python knows what is inside.",
        els: [h.txt("l1", 200, 140, "if mark >= 33:", "b", 26, "start", 700), h.txt("l2", 260, 190, "print(\"You passed\")", "g", 24, "start"), h.txt("l3", 200, 240, "else:", "b", 26, "start", 700), h.txt("l4", 260, 290, "print(\"You failed\")", "r", 24, "start"), h.line("ind", 225, 175, 225, 305, "o")] },
      { cap: "<b>elif</b> adds more roads, checked in order: 80+ is A+, else 70+ is A, and so on. The first true one wins; the rest are skipped. <b>match</b> picks a road by an exact value.",
        els: [h.box("g1", 160, 190, "≥80: A+", "g", 130, 60, 20), h.box("g2", 310, 190, "≥70: A", "b", 130, 60, 20), h.box("g3", 460, 190, "≥60: A−", "b", 130, 60, 20), h.box("g4", 610, 190, "… else F", "m", 130, 60, 20)],
        ask: { q: "What must end the line 'if mark >= 33'?", opts: ["a colon :", "a semicolon ;", "nothing"], a: 0, why: "Then the next lines are indented." } }
    ] };
  },

  forloop: function (h) {
    var roll = function (n) { var e = []; for (var i = 1; i <= 5; i++) e.push(h.box("r" + i, 120 + i * 100, 190, String(i), i <= n ? (i === n ? "o" : "g") : "m", 80, 80, 30)); return e; };
    return { title: "for loops: calling the roll", scenes: [
      { cap: "A teacher calls the roll: 'one, two, three…' doing the same thing for each number. A <b>for</b> loop does the same.",
        els: roll(0).concat([h.txt("c", 400, 320, "for i in range(1, 6):", "b", 26, null, 700)]) },
      { cap: "First turn: i is 1. The loop body runs: print(i, \"ICT\").",
        els: roll(1).concat([h.txt("c", 400, 320, "i = 1 → 1 ICT", "o", 26, null, 700)]) },
      { cap: "Then 2, 3, 4, 5… <b>range(1, 6)</b> stops <b>before</b> 6, so there are exactly 5 turns.",
        els: roll(5).concat([h.txt("c", 400, 320, "6 is never reached", "r", 24)]) },
      { cap: "range can jump: <b>range(1, 21, 2)</b> gives 1, 3, 5 … 19, the odd numbers. A loop inside a loop, a <b>nested loop</b>, can print patterns and tables.",
        els: [h.box("a", 400, 150, "range(1, 21, 2)", "b", 280, 64, 24), h.box("b", 400, 250, "1 3 5 7 9 11 13 15 17 19", "g", 480, 64, 22)],
        ask: { q: "How many times does 'for i in range(1, 6)' run?", opts: ["5", "6", "1"], a: 0, why: "1, 2, 3, 4, 5: six is not included." } }
    ] };
  },

  whileloop: function (h) {
    return { title: "while loops: keep going while it is true", scenes: [
      { cap: "'Keep stirring <b>while</b> the milk is not boiling.' A while loop repeats as long as its condition is True, and stops the moment it turns False.",
        els: [h.box("q", 400, 110, "count <= 100 ?", "y", 240, 64, 24), h.box("b", 400, 230, "total = total + count", "b", 300, 56, 20), h.box("c", 400, 300, "count = count + 1", "b", 300, 56, 20), h.arrow("back", 560, 300, 560, 110, "o", "repeat")] },
      { cap: "Here we add 1 + 2 + 3 + … The counter grows by 1 each turn. When it reaches 101, the question is False and the loop stops: the sum is <b>5050</b>.",
        els: [h.box("t", 260, 190, "count: 101", "m", 200, 70, 24), h.box("s", 540, 190, "total: 5050", "g", 220, 70, 26)] },
      { cap: "Warning: if nothing inside the loop changes the condition, it never becomes False. That is an <b>infinite loop</b>: press Stop.",
        els: [h.box("w", 400, 190, "forgot count = count + 1 → never ends", "r", 460, 80, 20)],
        ask: { q: "When does a while loop stop?", opts: ["After 10 turns", "When its condition becomes False", "Never"], a: 1, why: "It checks the condition before every turn." } }
    ] };
  },

  breakcont: function (h) {
    var row = function (skip, stop) { var e = []; for (var i = 1; i <= 8; i++) { var c = i === skip ? "m" : (stop && i >= stop) ? "m" : "g"; e.push(h.box("n" + i, 90 + i * 78, 190, (i === skip ? "skip" : (stop && i === stop) ? "STOP" : String(i)), (stop && i === stop) ? "r" : c, 66, 66, i === skip || (stop && i === stop) ? 16 : 26)); } return e; };
    return { title: "continue and break", scenes: [
      { cap: "Think of a playlist. <b>continue</b> skips one song and goes on to the next. Here, when num is 4, the rest of that turn is skipped.",
        els: row(4, 0).concat([h.txt("o", 400, 300, "output: 1 2 3 5 6 7 8", "n", 24)]) },
      { cap: "<b>break</b> switches the music off altogether. When i reaches 5, the loop ends at once and the program moves on after the loop.",
        els: row(0, 5).concat([h.txt("o", 400, 300, "output: 1 2 3 4", "n", 24)]),
        ask: { q: "Which statement leaves the loop completely?", opts: ["continue", "break"], a: 1, why: "continue only skips the current turn." } }
    ] };
  }
};
