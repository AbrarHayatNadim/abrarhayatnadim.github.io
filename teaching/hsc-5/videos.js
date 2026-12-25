/* HSC Chapter 5: one short interactive video per topic, explained in everyday words. */
window.VIDEOS = {
  levels: function (h) {
    var lv = [["machine: 0101", "d"], ["assembly: MOV", "m"], ["mid: C", "b"], ["high: Python", "o"], ["4GL: SQL", "g"]];
    var st = function (n) { return lv.map(function (x, i) { return h.box("l" + i, 400, 320 - i * 58, x[0], i < n ? x[1] : "m", 260 + i * 30, 48, 18); }); };
    return { title: "Language levels: from 0s and 1s to English", scenes: [
      { cap: "At the bottom is <b>machine language</b>: only 0s and 1s. The processor understands it directly, but people find it almost unreadable.",
        els: st(1) },
      { cap: "<b>Assembly</b> replaced numbers with short words like MOV and ADD. <b>C</b>, a mid-level language, is readable yet close to the hardware.",
        els: st(3) },
      { cap: "<b>High-level</b> languages like Python and Java read almost like English. At the top, <b>4GL</b> such as SQL: you say what you want, not how.",
        els: st(5),
        ask: { q: "Which language does the processor understand directly?", opts: ["Python", "Machine language", "SQL"], a: 1, why: "Everything else must be translated into it." } }
    ] };
  },
  trans: function (h) {
    return { title: "Translators: compiler and interpreter", scenes: [
      { cap: "A <b>translator</b> turns our code into 0s and 1s. An <b>assembler</b> does it for assembly language.",
        els: [h.box("c", 200, 190, "your code", "b", 170, 70, 20), h.arrow("a", 290, 190, 380, 190, "n"), h.box("t", 460, 190, "translator", "o", 150, 70, 20), h.arrow("b", 540, 190, 600, 190, "n"), h.box("m", 680, 190, "0101", "d", 120, 70, 22)] },
      { cap: "A <b>compiler</b> is like translating a whole book before printing: it checks everything, and only if there are no errors does it make the program (.exe). Fast to run. C uses one.",
        els: [h.box("bk", 260, 190, "whole program", "b", 220, 120, 20), h.arrow("a", 375, 190, 455, 190, "o", "all at once"), h.box("ex", 560, 190, ".exe", "g", 160, 90, 24)] },
      { cap: "An <b>interpreter</b> is a live translator at a speech: one sentence at a time. It stops at the first wrong line, which makes mistakes easy to find. Python uses one.",
        els: [0, 1, 2, 3].map(function (i) { return h.box("ln" + i, 260, 110 + i * 56, "line " + (i + 1), i < 2 ? "g" : i === 2 ? "r" : "m", 160, 44, 18); }).concat([h.txt("st", 520, 222, "← error: stop here", "r", 20)]),
        ask: { q: "Which translator checks the whole program before running it?", opts: ["Compiler", "Interpreter"], a: 0, why: "It translates all at once." } }
    ] };
  },
  steps: function (h) {
    var s = ["understand", "algorithm & flowchart", "code", "test & debug", "release"];
    var row = function (n) { return s.map(function (t, i) { return h.box("s" + i, 90 + i * 155, 190, t, i < n ? "o" : "m", 140, 70, i === 1 ? 14 : 18); }); };
    return { title: "Five steps to a program", scenes: [
      { cap: "Before cooking a new dish you understand what is wanted and write the recipe. Programmers first <b>understand</b> the problem, then write an <b>algorithm</b> and draw a <b>flowchart</b>.",
        els: row(2) },
      { cap: "Then they <b>code</b>, <b>test</b> with many cases and <b>debug</b> (fix mistakes), and finally <b>release</b> it with a user manual.",
        els: row(5) },
      { cap: "Big projects follow a model. In the <b>waterfall model</b> work flows down one step at a time, like water over steps: analysis, design, coding, testing, deployment, maintenance.",
        els: ["analysis", "design", "coding", "testing", "deploy"].map(function (t, i) { return h.box("w" + i, 120 + i * 140, 90 + i * 55, t, "b", 130, 44, 16); }),
        ask: { q: "Finding and fixing mistakes in a program is called…", opts: ["debugging", "deploying", "designing"], a: 0, why: "A bug is a mistake; debugging removes it." } }
    ] };
  },
  algo: function (h) {
    return { title: "Algorithms and flowcharts", scenes: [
      { cap: "An <b>algorithm</b> is a recipe in numbered steps. Going to college: is the bicycle OK? If yes, ride; if no, take a rickshaw. Then you reach college.",
        els: [h.txt("a1", 220, 110, "1. Is the bicycle OK?", "n", 20, "start"), h.txt("a2", 220, 155, "2. If no, get rickshaw fare", "n", 20, "start"), h.txt("a3", 220, 200, "3. Go by rickshaw", "n", 20, "start"), h.txt("a4", 220, 245, "4. If yes, ride the bicycle", "n", 20, "start"), h.txt("a5", 220, 290, "5. Reach college", "n", 20, "start")] },
      { cap: "A <b>flowchart</b> draws the same steps. Oval: start and end. Rectangle: an action. Diamond: a yes/no question. Parallelogram: input or output.",
        els: [h.box("s", 400, 50, "Start", "g", 120, 40, 16), h.box("d", 400, 130, "bicycle OK?", "y", 170, 56, 16), h.box("y", 220, 230, "ride bicycle", "b", 160, 46, 16), h.box("n", 580, 230, "take rickshaw", "b", 160, 46, 16), h.box("e", 400, 330, "End: college", "g", 170, 40, 16),
          h.arrow("a1", 400, 72, 400, 100, "n"), h.arrow("a2", 330, 150, 240, 205, "g", "yes"), h.arrow("a3", 470, 150, 560, 205, "r", "no"), h.arrow("a4", 230, 255, 360, 312, "n"), h.arrow("a5", 570, 255, 440, 312, "n")],
        ask: { q: "Which flowchart symbol asks a yes/no question?", opts: ["Oval", "Rectangle", "Diamond"], a: 2, why: "Two arrows leave it: yes and no." } }
    ] };
  },
  cbasic: function (h) {
    var L = ["#include <stdio.h>", "", "int main()", "{", "    printf(\"Hello World!\\n\");", "    return 0;", "}"];
    var code = function (hl) { return L.map(function (t, i) { return h.txt("c" + i, 150, 80 + i * 34, t.replace(/^ +/, function (m) { return m.replace(/ /g, "\u00a0"); }), i === hl ? "o" : "n", 20, "start", i === hl ? 800 : 500); }); };
    return { title: "Your first C program", scenes: [
      { cap: "<b>#include &lt;stdio.h&gt;</b> brings in a toolbox, a header file, that contains printf and scanf.",
        els: code(0) },
      { cap: "Every C program has one front door, <b>main()</b>. The computer always enters there and follows the steps inside the curly brackets.",
        els: code(2) },
      { cap: "<b>printf</b> prints the text; <b>\\n</b> moves to a new line. Every instruction ends with a <b>semicolon</b>.",
        els: code(4).concat([h.box("o", 620, 160, "Hello World!", "d", 220, 56, 18)]) },
      { cap: "<b>return 0;</b> closes the door and tells the computer everything went well.",
        els: code(5).concat([h.box("o", 620, 160, "Hello World!", "d", 220, 56, 18)]),
        ask: { q: "Where does every C program start running?", opts: ["at #include", "at main()", "at return 0"], a: 1, why: "main is the entry point." } }
    ] };
  },
  ctypes: function (h) {
    return { title: "Data types: the right jar for each thing", scenes: [
      { cap: "A <b>char</b> jar holds one character, like 'A'. An <b>int</b> jar holds a whole number. <b>float</b> and <b>double</b> hold numbers with a point; double is bigger and more precise.",
        els: [h.box("c", 160, 190, "char 'A'", "y", 140, 80, 20), h.box("i", 320, 190, "int 25", "b", 140, 100, 20), h.box("f", 480, 190, "float 3.14", "o", 140, 110, 20), h.box("d", 650, 190, "double 3.14159", "g", 170, 130, 18)] },
      { cap: "To print them, printf needs a <b>format specifier</b>: %c for char, %d for int, %f for float, %lf for double.",
        els: [h.box("c", 160, 190, "%c", "y", 120, 70, 26), h.box("i", 320, 190, "%d", "b", 120, 70, 26), h.box("f", 480, 190, "%f", "o", 120, 70, 26), h.box("d", 640, 190, "%lf", "g", 120, 70, 26)] },
      { cap: "Name rules: letters, digits and _; never start with a digit; no spaces; and not a <b>keyword</b> such as int or for. C is case-sensitive: sum and Sum are different.",
        els: [h.box("ok", 260, 190, "final_result ✓", "g", 240, 64, 20), h.box("no", 560, 190, "0student ✗", "r", 220, 64, 20)],
        ask: { q: "Which format specifier prints an int?", opts: ["%c", "%d", "%lf"], a: 1, why: "d for decimal integer." } }
    ] };
  },
  io: function (h) {
    return { title: "Input, output and operators", scenes: [
      { cap: "<b>printf</b> is the program's mouth: it speaks. <b>scanf</b> is its ears: it listens to what you type.",
        els: [h.box("p", 260, 190, "printf: speaks", "b", 220, 70, 20), h.box("s", 560, 190, "scanf: listens", "o", 220, 70, 20)] },
      { cap: "In <b>scanf(\"%d\", &amp;n);</b> the &amp; gives the address of the jar n, so scanf knows where to put the number.",
        els: [h.box("c", 400, 120, "scanf(\"%d\", &n);", "n", 320, 56, 22), h.box("jar", 400, 250, "n = 25", "y", 160, 90, 22), h.arrow("a", 400, 150, 400, 202, "o", "&n = address")] },
      { cap: "Arithmetic: + − * / and % for remainder. Careful: two ints divide without the fraction. 12 / 5 is 2, but 12.0 / 5 is 2.4.",
        els: [h.box("a", 260, 190, "12 / 5 = 2", "r", 220, 70, 24), h.box("b", 560, 190, "12.0 / 5 = 2.4", "g", 240, 70, 24)],
        ask: { q: "What does 12 / 5 give when both are int?", opts: ["2.4", "2", "3"], a: 1, why: "Integer division drops the fraction." } }
    ] };
  },
  cif: function (h) {
    return { title: "if, else and logical operators", scenes: [
      { cap: "<b>if</b> is a guard at a gate: if marks &gt;= 33, print 'pass'; <b>else</b>, print 'fail'.",
        els: [h.box("q", 400, 100, "marks >= 33 ?", "y", 220, 60, 22), h.arrow("y", 340, 130, 230, 220, "g", "true"), h.arrow("n", 460, 130, 570, 220, "r", "false"), h.box("p", 210, 260, "pass", "g", 140, 56, 22), h.box("f", 590, 260, "fail", "r", 140, 56, 22)] },
      { cap: "An <b>else-if chain</b> asks in order: 80 or more? 70 or more? … The first true one runs, and the rest are skipped.",
        els: [h.box("g1", 160, 190, "≥80 A+", "g", 130, 60, 20), h.box("g2", 310, 190, "≥70 A", "b", 130, 60, 20), h.box("g3", 460, 190, "≥60 A−", "b", 130, 60, 20), h.box("g4", 620, 190, "… F", "m", 130, 60, 20)] },
      { cap: "<b>&amp;&amp;</b> means both must be true: age &gt;= 18 &amp;&amp; age &lt;= 35. <b>||</b> means at least one. <b>!</b> turns true into false.",
        els: [h.box("a", 160, 190, "&& both", "b", 160, 70, 22), h.box("o", 400, 190, "|| either", "o", 160, 70, 22), h.box("n", 640, 190, "! not", "g", 160, 70, 22)],
        ask: { q: "age is 40. Is (age >= 18 && age <= 35) true?", opts: ["true", "false"], a: 1, why: "40 is not ≤ 35, and && needs both." } }
    ] };
  },
  cloop: function (h) {
    return { title: "Loops: while, do-while and for", scenes: [
      { cap: "<b>while</b> checks first, then jumps: 'while i &lt; 5, print and add 1'. If the condition is false at the start, it never runs.",
        els: [h.box("q", 400, 100, "i < 5 ?", "y", 160, 60, 22), h.box("b", 400, 210, "print; i = i + 1", "b", 240, 60, 20), h.arrow("d", 400, 130, 400, 180, "g", "yes"), h.arrow("back", 530, 210, 490, 100, "o", "repeat")] },
      { cap: "<b>do-while</b> jumps first and checks after, so the body always runs at least once.",
        els: [h.box("b", 400, 110, "body", "b", 200, 60, 22), h.box("q", 400, 230, "condition ?", "y", 200, 60, 22), h.arrow("d", 400, 140, 400, 200, "n"), h.arrow("back", 510, 230, 510, 110, "o", "repeat")] },
      { cap: "<b>for</b> puts everything in one line: start, condition, step. for (n = 1; n &lt;= 100; n++) adds 1 to 100 and gets 5050.",
        els: [h.box("f", 400, 160, "for (n = 1; n <= 100; n++)", "o", 420, 64, 20), h.box("r", 400, 270, "sum = 5050", "g", 200, 60, 24)],
        ask: { q: "Which loop always runs at least once?", opts: ["while", "for", "do-while"], a: 2, why: "It checks after the body." } }
    ] };
  },
  carray: function (h) {
    var lock = function (vals, hl, c) { return vals.map(function (v, i) { return h.box("k" + i, 180 + i * 110, 180, String(v), i === hl ? "o" : (c || "b"), 96, 80, 24); }).concat(vals.map(function (v, i) { return h.txt("x" + i, 180 + i * 110, 240, "[" + i + "]", "m", 18); })); };
    return { title: "Arrays: a row of numbered lockers", scenes: [
      { cap: "<b>int marks[5];</b> is a row of 5 lockers under one name. The first locker is number <b>0</b>, so the last is number 4.",
        els: lock([87, 82, 76, 85, 88]) },
      { cap: "marks[2] means 'the locker numbered 2', which holds 76. A for loop from 0 to 4 visits every locker.",
        els: lock([87, 82, 76, 85, 88], 2) },
      { cap: "To reverse, swap the first and last, then the second and second-last, using a spare bowl, <b>temp</b>, like pouring ice-cream through a third bowl.",
        els: lock([88, 85, 76, 82, 87], -1, "g").concat([h.txt("t", 400, 310, "10 20 30 40 50 → 50 40 30 20 10", "n", 18)]),
        ask: { q: "In int a[5], which is the last element?", opts: ["a[5]", "a[4]", "a[1]"], a: 1, why: "Indexes go from 0 to n−1." } }
    ] };
  },
  cstring: function (h) {
    var w = ["B", "a", "n", "g", "l", "a", "\\0"];
    return { title: "Strings: letters in a row", scenes: [
      { cap: "C has no special string type. A word is stored as a row of characters, a <b>char array</b>.",
        els: w.slice(0, 6).map(function (c, i) { return h.box("c" + i, 160 + i * 80, 180, c, "b", 70, 70, 26); }) },
      { cap: "At the end sits an invisible marker, <b>'\\0'</b>, the null character, which says 'the word ends here'. So char name[80] holds at most 79 letters.",
        els: w.map(function (c, i) { return h.box("c" + i, 160 + i * 80, 180, c, i === 6 ? "o" : "b", 70, 70, i === 6 ? 20 : 26); }).concat(w.map(function (c, i) { return h.txt("x" + i, 160 + i * 80, 240, String(i), "m", 16); })) },
      { cap: "To find the length, count until you meet '\\0': Bangla has 6. Or use the ready-made functions <b>strlen</b> and <b>strcmp</b> from string.h.",
        els: [h.box("a", 260, 190, "strlen(\"Bangla\") = 6", "g", 280, 70, 22), h.box("b", 560, 190, "strcmp(a, b)", "b", 220, 70, 22)],
        ask: { q: "What marks the end of every C string?", opts: ["a space", "'\\0'", "a full stop"], a: 1, why: "The null character." } }
    ] };
  },
  cfunc: function (h) {
    return { title: "Functions: machines you build once", scenes: [
      { cap: "A function is a machine: put something in, get something out. <b>sqrt</b> takes 16 and gives back 4.",
        els: [h.box("in", 180, 190, "16", "b", 100, 64, 26), h.arrow("a", 235, 190, 315, 190, "n"), h.box("m", 400, 190, "sqrt()", "o", 160, 90, 24), h.arrow("b", 485, 190, 565, 190, "n"), h.box("out", 620, 190, "4", "g", 100, 64, 26)] },
      { cap: "Many machines come ready-made in <b>header files</b>: printf in stdio.h, sqrt and pow in math.h, strlen in string.h.",
        els: [h.box("s", 200, 190, "stdio.h", "b", 170, 64, 20), h.box("m", 400, 190, "math.h", "o", 170, 64, 20), h.box("t", 600, 190, "string.h", "g", 170, 64, 20)] },
      { cap: "You can build your own: write a <b>prototype</b> before main, call it inside main, and write its body after main. celsius_to_fahrenheit(37) returns 98.6.",
        els: [h.box("in", 180, 190, "37", "b", 100, 64, 26), h.arrow("a", 235, 190, 285, 190, "n"), h.box("m", 400, 190, "celsius_to_fahrenheit()", "o", 220, 90, 15), h.arrow("b", 515, 190, 565, 190, "n"), h.box("out", 620, 190, "98.6", "g", 100, 64, 24)],
        ask: { q: "Which header file has sqrt() and pow()?", opts: ["stdio.h", "math.h", "string.h"], a: 1, why: "Mathematical functions live in math.h." } }
    ] };
  }
};
