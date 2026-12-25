/* HSC Chapter 3: one short interactive video per topic. Captions are written so that anyone can follow them. */
window.VIDEOS = {

  systems: function (h) {
    var egg = function (i, c) { return h.dot("e" + i, 470 + (i % 5) * 46, 175 + Math.floor(i / 5) * 46, "", c || "y", 17); };
    var eggs = []; for (var i = 0; i < 5; i++) eggs.push(egg(i));
    return { title: "Number systems: counting in bundles", scenes: [
      { cap: "Imagine a grandmother selling eggs. She puts every <b>ten</b> eggs into one box, so she never has to count them one by one again.",
        els: [h.box("b1", 120, 190, "10", "b", 90, 90, 30), h.box("b2", 230, 190, "10", "b", 90, 90, 30), h.box("b3", 340, 190, "10", "b", 90, 90, 30)].concat(eggs)
          .concat([h.txt("t", 400, 330, "3 boxes and 5 loose eggs", "n", 22)]) },
      { cap: "Three boxes and five loose eggs is <b>35</b>. The 3 counts boxes, the 5 counts single eggs. Where a digit stands tells you what it counts.",
        els: [h.box("b1", 120, 190, "10", "b", 90, 90, 30), h.box("b2", 230, 190, "10", "b", 90, 90, 30), h.box("b3", 340, 190, "10", "b", 90, 90, 30)].concat(eggs)
          .concat([h.txt("t", 400, 330, "3 tens + 5 ones = 35", "o", 30, null, 800)]) },
      { cap: "That is a <b>positional</b> system. In 555 the same digit 5 means five hundred, fifty and five, only because of its place.",
        els: h.row("d", 290, 160, ["5", "5", "5"], ["o", "b", "g"], 90, 20, 44).concat([
          h.txt("p0", 290, 250, "500", "o", 26), h.txt("p1", 400, 250, "50", "b", 26), h.txt("p2", 510, 250, "5", "g", 26),
          h.txt("t", 400, 330, "hundreds · tens · ones", "n", 22)]) },
      { cap: "Roman numbers are <b>non-positional</b>: V is always five, wherever you put it. That makes big sums very hard, so computers do not use them.",
        els: [h.box("r1", 250, 180, "V", "m", 100, 80, 40), h.box("r2", 400, 180, "IV", "m", 100, 80, 40), h.box("r3", 550, 180, "XV", "m", 100, 80, 40),
          h.txt("t", 400, 300, "V = 5 in every one of them", "n", 24)] },
      { cap: "A computer is like a house full of light switches. A switch is only <b>off or on</b>, so the computer counts with just two digits, 0 and 1. That is <b>binary</b>, base 2.",
        els: [h.box("s0", 260, 170, "OFF", "m", 120, 90, 28), h.box("s1", 540, 170, "ON", "y", 120, 90, 28),
          h.txt("z0", 260, 270, "0", "n", 48, null, 800), h.txt("z1", 540, 270, "1", "o", 48, null, 800)] },
      { cap: "The <b>base</b> is how many digits a system has. Binary 2, octal 8, decimal 10, hexadecimal 16. Hexadecimal borrows the letters A to F for ten to fifteen.",
        els: [h.box("k0", 160, 130, "Binary · 2", "b", 220, 60, 22), h.box("k1", 160, 230, "Octal · 8", "b", 220, 60, 22),
          h.box("k2", 470, 130, "Decimal · 10", "g", 220, 60, 22), h.box("k3", 470, 230, "Hex · 16", "o", 220, 60, 22),
          h.txt("q0", 160, 300, "0 1", "n", 20), h.txt("q1", 470, 300, "0–9 and A–F", "n", 20)],
        ask: { q: "How many different digits does hexadecimal use?", opts: ["6", "10", "16"], a: 2, why: "0 to 9 is ten digits, and A to F adds six more." } }
    ] };
  },

  convert: function (h) {
    var rows = [[13, 6, 1], [6, 3, 0], [3, 1, 1], [1, 0, 1]];
    var div = function (n) {
      var e = [];
      rows.slice(0, n).forEach(function (r, i) {
        e.push(h.txt("q" + i, 210, 90 + i * 55, "2 ) " + r[0], "n", 26, "end"));
        e.push(h.txt("a" + i, 260, 90 + i * 55, "= " + r[1], "m", 22, "start"));
        e.push(h.box("r" + i, 380, 90 + i * 55, String(r[2]), "o", 46, 42, 24));
      });
      return e;
    };
    return { title: "Conversions: from decimal to binary and back", scenes: [
      { cap: "Let us write <b>13</b> in binary. Think of 13 sweets shared between two children. Each time, note what is <b>left over</b>.",
        els: div(1).concat([h.txt("n", 600, 200, "13 sweets", "n", 28)]) },
      { cap: "13 shared by 2 is 6 each, 1 left over. Then share 6: 3 each, 0 left. Keep going until nothing is left to share.",
        els: div(4).concat([h.txt("n", 600, 200, "keep dividing by 2", "n", 22)]) },
      { cap: "Now read the leftovers from the <b>bottom up</b>: 1, 1, 0, 1. So 13 in binary is <b>1101</b>.",
        els: div(4).concat([h.arrow("up", 440, 255, 440, 85, "o", ""), h.txt("n", 620, 170, "(13)₁₀ = (1101)₂", "o", 30, null, 800)]) },
      { cap: "To go back, give each place its value: 8, 4, 2, 1, doubling each time from the right. Add the values under every 1: 8 + 4 + 1 = 13.",
        els: h.row("d", 250, 170, ["1", "1", "0", "1"], ["o", "o", "m", "o"], 80, 20, 36).concat([
          h.txt("v0", 250, 240, "8", "n", 24), h.txt("v1", 350, 240, "4", "n", 24), h.txt("v2", 450, 240, "2", "m", 24), h.txt("v3", 550, 240, "1", "n", 24),
          h.txt("s", 400, 320, "8 + 4 + 1 = 13", "o", 30, null, 800)]) },
      { cap: "Octal and hex are shortcuts. Cut the bits into groups: <b>3 bits</b> make one octal digit, <b>4 bits</b> make one hex digit. 1101 is D in hex.",
        els: h.row("d", 250, 150, ["1", "1", "0", "1"], "b", 80, 20, 36).concat([
          { id: "grp", k: "box", x: 400, y: 150, w: 390, h: 100, c: "o", t: "", o: .35 },
          h.txt("v0", 400, 250, "8 + 4 + 0 + 1 = 13 = D", "o", 28, null, 800), h.txt("s", 400, 320, "(1101)₂ = (D)₁₆", "n", 26)]),
        ask: { q: "Groups of how many bits make one octal digit?", opts: ["2", "3", "4"], a: 1, why: "8 = 2 × 2 × 2, so three bits cover 000 to 111, that is 0 to 7." } }
    ] };
  },

  arith: function (h) {
    var col = function (top, bot, ans, car, cs) {
      return h.row("t", 330, 140, top, "n", 60, 10, 28).concat(h.row("u", 330, 210, bot, "n", 60, 10, 28))
        .concat(h.row("s", 330, 300, ans, cs || "g", 60, 10, 28)).concat(car.map(function (c, i) { return h.txt("c" + i, 330 + i * 70, 92, c, "o", 20); }))
        .concat([h.txt("plus", 270, 210, "+", "n", 34), h.line("ln", 290, 255, 590, 255, "d")]);
    };
    return { title: "Binary addition: carrying just like at school", scenes: [
      { cap: "At school you learnt that 9 + 1 is <b>10</b>: you write 0 and carry 1. Binary is the same, except it runs out of digits after 1.",
        els: [h.box("a", 260, 180, "9 + 1", "b", 160, 80, 34), h.arrow("ar", 350, 180, 450, 180, "n"), h.box("b", 540, 180, "10", "g", 140, 80, 34),
          h.txt("t", 400, 300, "write 0, carry 1", "o", 24)] },
      { cap: "So in binary, <b>1 + 1 = 10</b>. Write 0, carry 1. And if a carry also comes in, 1 + 1 + 1 = 11: write 1, carry 1.",
        els: [h.box("a", 260, 150, "1 + 1", "b", 160, 70, 32), h.box("b", 540, 150, "10", "g", 140, 70, 32),
          h.box("a2", 260, 260, "1 + 1 + 1", "b", 190, 70, 30), h.box("b2", 540, 260, "11", "g", 140, 70, 32), h.arrow("ar", 350, 150, 460, 150, "n"), h.arrow("ar2", 360, 260, 460, 260, "n")] },
      { cap: "Let us add 6 and 7: <b>0110 + 0111</b>. Start from the right. 0 + 1 = 1.",
        els: col(["0", "1", "1", "0"], ["0", "1", "1", "1"], ["", "", "", "1"], ["", "", "", ""], ["m", "m", "m", "g"]) },
      { cap: "Next column: 1 + 1 = 10, write 0 and carry 1 to the left. Next: 1 + 1 + the carried 1 = 11, write 1 and carry 1.",
        els: col(["0", "1", "1", "0"], ["0", "1", "1", "1"], ["", "1", "0", "1"], ["1", "1", "", ""], ["m", "g", "g", "g"]) },
      { cap: "Last column: 0 + 0 + carry 1 = 1. The answer is <b>1101</b>, which is 13. And 6 + 7 is 13, so it checks out.",
        els: col(["0", "1", "1", "0"], ["0", "1", "1", "1"], ["1", "1", "0", "1"], ["1", "1", "", ""], "g").concat([h.txt("chk", 690, 300, "= 13", "o", 28, null, 800)]),
        ask: { q: "What is 1 + 1 + 1 in binary?", opts: ["10", "11", "111"], a: 1, why: "Three is 2 + 1, so it is written 11: write 1, carry 1." } }
    ] };
  },

  signed: function (h) {
    var bits = function (pre, y, s, c) { return h.row(pre, 155, y, s.split(""), c, 58, 12, 26); };
    return { title: "Negative numbers and 2's complement", scenes: [
      { cap: "Think of the meter in a car or a rickshaw that counts kilometres. If it reads 000 and you roll it <b>back one step</b>, it shows 999.",
        els: h.row("m", 310, 170, ["0", "0", "0"], "d", 80, 10, 40).concat([h.arrow("ar", 400, 250, 400, 300, "o", ""), h.txt("t", 400, 330, "one step back → 999", "o", 26)]) },
      { cap: "So 999 can stand for <b>minus one</b>. A computer does the same with bits: 8 bits rolled back one step from zero show 11111111, and that means −1.",
        els: h.row("m", 310, 170, ["9", "9", "9"], "o", 80, 10, 40).concat([h.txt("t", 400, 290, "11111111 means −1 in 8 bits", "n", 26)]) },
      { cap: "To make −5, start with +5 in 8 bits: <b>00000101</b>.",
        els: bits("x", 140, "00000101", "b").concat([h.txt("l1", 90, 140, "+5", "b", 24)]) },
      { cap: "Step 1: <b>flip every bit</b>, 0 becomes 1 and 1 becomes 0. That is called the 1's complement.",
        els: bits("x", 140, "00000101", "m").concat(bits("y", 220, "11111010", "o")).concat([h.txt("l1", 90, 140, "+5", "m", 24), h.txt("l2", 90, 220, "flip", "o", 22)]) },
      { cap: "Step 2: <b>add 1</b>. 11111010 + 1 = <b>11111011</b>. This is −5 in 2's complement. The first bit is 1, which tells us the number is negative.",
        els: bits("x", 140, "00000101", "m").concat(bits("y", 220, "11111010", "m")).concat(bits("z", 300, "11111011", "g"))
          .concat([h.txt("l1", 90, 140, "+5", "m", 24), h.txt("l2", 90, 220, "flip", "m", 22), h.txt("l3", 90, 300, "+1", "g", 24), h.txt("ans", 720, 300, "= −5", "g", 26, null, 800)]) },
      { cap: "Why bother? Because now <b>subtracting is just adding</b>. 7 − 5 is 7 + (−5). Add them and throw away the extra carry on the far left: you get 00000010, which is 2.",
        els: bits("x", 120, "00000111", "b").concat(bits("y", 190, "11111011", "o")).concat(bits("z", 290, "00000010", "g"))
          .concat([h.txt("l1", 90, 120, "7", "b", 24), h.txt("l2", 90, 190, "−5", "o", 24), h.txt("l3", 90, 290, "2", "g", 24), h.line("ln", 125, 245, 700, 245, "d"), h.txt("ans", 660, 345, "(the extra carry 1 is dropped)", "m", 16)]),
        ask: { q: "In 8-bit 2's complement, a number whose first bit is 1 is…", opts: ["positive", "negative", "always zero"], a: 1, why: "The leftmost bit is the sign: 0 for positive, 1 for negative." } }
    ] };
  },

  codes: function (h) {
    return { title: "Codes: how letters become numbers", scenes: [
      { cap: "A computer only stores 0s and 1s. So, like a secret code book shared by friends, everyone agrees on a <b>number for every letter</b>.",
        els: [h.box("bk", 400, 180, "A = 65   B = 66   C = 67 …", "y", 460, 110, 26), h.txt("t", 400, 300, "the code book", "n", 22)] },
      { cap: "This book is called <b>ASCII</b>. Capital A is 65. In binary that is 1000001: seven bits, enough for 128 English characters.",
        els: [h.box("A", 160, 180, "A", "o", 100, 100, 50), h.arrow("ar", 230, 180, 300, 180, "n"), h.box("n", 370, 180, "65", "b", 110, 80, 34), h.arrow("ar2", 440, 180, 500, 180, "n"),
          h.box("bin", 630, 180, "1000001", "g", 220, 80, 30)] },
      { cap: "But 128 places are not enough for Bangla, Arabic, Chinese and emoji. <b>Unicode</b> is one huge book with a place for every letter of every language.",
        els: [h.box("A", 160, 180, "ক", "o", 100, 100, 50), h.arrow("ar", 230, 180, 300, 180, "n"), h.box("n", 380, 180, "U+0995", "b", 140, 80, 28), h.arrow("ar2", 455, 180, 510, 180, "n"),
          h.box("bin", 640, 180, "3 bytes", "g", 200, 80, 30), h.txt("t", 640, 260, "in UTF-8", "n", 20)] },
      { cap: "<b>BCD</b> is a simpler trick for digits only: write each decimal digit as its own 4 bits. 59 becomes 0101 and 1001.",
        els: [h.box("A", 250, 150, "5", "o", 90, 80, 40), h.box("B", 550, 150, "9", "o", 90, 80, 40), h.box("n", 250, 260, "0101", "b", 150, 70, 30), h.box("bin", 550, 260, "1001", "b", 150, 70, 30),
          h.arrow("a1", 250, 195, 250, 222, "n"), h.arrow("a2", 550, 195, 550, 222, "n")],
        ask: { q: "Which code has room for Bangla letters?", opts: ["ASCII", "BCD", "Unicode"], a: 2, why: "ASCII only has 128 places and BCD is for digits; Unicode covers every script." } }
    ] };
  },

  bool: function (h) {
    var tt = function (vals, hl) {
      var e = [h.txt("hx", 300, 110, "Tea", "b", 22), h.txt("hy", 400, 110, "Sugar", "b", 22), h.txt("hz", 520, 110, "Sweet tea?", "o", 22)];
      [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(function (r, i) {
        var y = 160 + i * 52, c = hl === i ? "g" : "n";
        e.push(h.box("x" + i, 300, y, r[0], c, 60, 42, 22), h.box("y" + i, 400, y, r[1], c, 60, 42, 22), h.box("z" + i, 520, y, vals[i], vals[i] === "1" ? "g" : (vals[i] ? "m" : "n"), 60, 42, 22));
      });
      return e;
    };
    return { title: "Boolean algebra: the maths of yes and no", scenes: [
      { cap: "Boolean algebra uses only two answers: <b>1 for yes</b> and <b>0 for no</b>. Every question has one of these answers.",
        els: [h.box("y", 280, 180, "YES = 1", "g", 200, 90, 30), h.box("n", 520, 180, "NO = 0", "m", 200, 90, 30)] },
      { cap: "<b>AND</b>: you get sweet tea only if you have tea <b>and</b> sugar. If either one is missing, the answer is no.",
        els: tt(["", "", "", ""]).concat([h.txt("t", 400, 380, "x · y", "n", 22)]) },
      { cap: "Fill in the table: only the last row, where both are 1, gives 1. A table of every possibility is called a <b>truth table</b>.",
        els: tt(["0", "0", "0", "1"], 3).concat([h.txt("t", 400, 380, "x · y = 1 only when both are 1", "n", 22)]) },
      { cap: "<b>OR</b> is easier to please: a door with two locks that opens with <b>either</b> key. Only when you have no key at all does it stay shut.",
        els: [h.box("k1", 250, 160, "key 1", "b", 140, 70, 24), h.box("k2", 250, 260, "key 2", "b", 140, 70, 24), h.arrow("a1", 320, 160, 470, 210, "n"), h.arrow("a2", 320, 260, 470, 210, "n"),
          h.box("door", 560, 210, "door opens", "g", 170, 90, 24), h.txt("t", 400, 350, "x + y", "n", 22)] },
      { cap: "<b>NOT</b> simply turns the answer round: yes becomes no, no becomes yes. With these three, you can describe any switch circuit.",
        els: [h.box("y", 280, 180, "1", "g", 120, 90, 40), h.arrow("ar", 350, 180, 450, 180, "o", "NOT"), h.box("n", 520, 180, "0", "m", 120, 90, 40)],
        ask: { q: "Tea = 1 and Sugar = 0. What is Tea AND Sugar?", opts: ["0", "1"], a: 0, why: "AND needs both to be 1. Sugar is missing, so there is no sweet tea." } }
    ] };
  },

  gates: function (h) {
    var bulb = function (id, x, y, on) { return h.dot(id, x, y, on ? "ON" : "off", on ? "y" : "m", 34, 16); };
    return { title: "Logic gates: switches and a bulb", scenes: [
      { cap: "A logic gate is a tiny circuit that does one yes/no job. Picture a battery, two switches and a bulb.",
        els: [h.box("bat", 110, 200, "battery", "m", 120, 60, 18), h.box("s1", 330, 200, "A off", "m", 110, 60, 20), h.box("s2", 500, 200, "B off", "m", 110, 60, 20),
          h.line("w1", 170, 200, 275, 200, "n"), h.line("w2", 385, 200, 445, 200, "n"), h.line("w3", 555, 200, 640, 200, "n"), bulb("b", 680, 200, false)] },
      { cap: "<b>AND gate</b>: switches one after the other. The bulb lights only when A <b>and</b> B are both on.",
        els: [h.box("bat", 110, 200, "battery", "m", 120, 60, 18), h.box("s1", 330, 200, "A on", "g", 110, 60, 20), h.box("s2", 500, 200, "B on", "g", 110, 60, 20),
          h.line("w1", 170, 200, 275, 200, "o"), h.line("w2", 385, 200, 445, 200, "o"), h.line("w3", 555, 200, 640, 200, "o"), bulb("b", 680, 200, true), h.txt("t", 400, 320, "AND: both on", "n", 22)] },
      { cap: "<b>OR gate</b>: switches side by side. Either one is enough to light the bulb.",
        els: [h.box("bat", 110, 200, "battery", "m", 120, 60, 18), h.box("s1", 400, 140, "A on", "g", 110, 60, 20), h.box("s2", 400, 260, "B off", "m", 110, 60, 20),
          h.line("w1", 170, 200, 345, 140, "o"), h.line("w2", 170, 200, 345, 260, "n"), h.line("w3", 455, 140, 640, 200, "o"), h.line("w4", 455, 260, 640, 200, "n"), bulb("b", 680, 200, true), h.txt("t", 400, 340, "OR: at least one on", "n", 22)] },
      { cap: "<b>XOR</b> is your staircase light: a switch downstairs and one upstairs. The light is on when the two switches are in <b>different</b> positions.",
        els: [h.box("s1", 220, 150, "switch 1: up", "b", 160, 60, 20), h.box("s2", 220, 260, "switch 2: down", "o", 190, 60, 20), h.arrow("a1", 320, 160, 520, 200, "n"), h.arrow("a2", 320, 250, 520, 200, "n"),
          h.box("g", 580, 200, "XOR", "b", 100, 70, 24), bulb("b", 710, 200, true), h.txt("t", 400, 340, "different → 1, same → 0", "n", 22)] },
      { cap: "<b>NAND</b> and <b>NOR</b> are AND and OR with a NOT stuck on the end. They are called <b>universal</b>: with only NAND gates you can build every other gate.",
        els: [h.box("g1", 250, 180, "NAND", "o", 160, 80, 30), h.box("g2", 550, 180, "NOR", "o", 160, 80, 30), h.txt("t", 400, 300, "one type of gate builds them all", "n", 22)],
        ask: { q: "The staircase light (on when the switches differ) behaves like which gate?", opts: ["AND", "OR", "XOR"], a: 2, why: "XOR gives 1 exactly when its inputs are different." } }
    ] };
  },

  adder: function (h) {
    var fa = function (i, c, t) { return h.box("f" + i, 160 + i * 160, 200, t || "FA", c || "b", 110, 80, 22); };
    return { title: "Adders: a chain that passes the carry", scenes: [
      { cap: "A <b>half adder</b> adds two bits. Its XOR gate gives the sum digit, and its AND gate gives the carry. 1 + 1 gives sum 0, carry 1.",
        els: [h.box("x", 140, 150, "1", "o", 60, 60, 28), h.box("y", 140, 260, "1", "o", 60, 60, 28), h.box("xor", 400, 150, "XOR", "b", 120, 70, 24), h.box("and", 400, 260, "AND", "b", 120, 70, 24),
          h.arrow("a1", 175, 150, 335, 150, "n"), h.arrow("a2", 175, 260, 335, 260, "n"), h.arrow("a3", 465, 150, 580, 150, "g", ""), h.arrow("a4", 465, 260, 580, 260, "o"),
          h.txt("s", 640, 150, "sum 0", "g", 24), h.txt("c", 650, 260, "carry 1", "o", 24)] },
      { cap: "A <b>full adder</b> can also accept a carry coming in from the right. It adds three bits. That is what every column of a sum needs.",
        els: [h.box("f1", 400, 200, "full adder", "b", 190, 80, 24), h.txt("i1", 400, 100, "x, y", "n", 20), h.arrow("ai", 400, 115, 400, 155, "n"), h.arrow("ci", 640, 200, 500, 200, "o", "carry in"), h.arrow("co", 300, 200, 160, 200, "o", "carry out"),
          h.arrow("so", 400, 242, 400, 290, "g"), h.txt("so2", 400, 312, "sum", "g", 20)] },
      { cap: "Line up four full adders like people passing buckets of water. Each passes its carry to the left. Let us add 11 + 7, that is <b>1011 + 0111</b>.",
        els: [fa(0), fa(1), fa(2), fa(3)].concat([h.txt("in", 400, 110, "1011 + 0111", "n", 26)]) },
      { cap: "Right-hand column: 1 + 1 = 10. Sum 0, carry 1 moves left. Then 1 + 1 + 1 = 11, sum 1, carry 1. Watch the carry ripple along.",
        els: [fa(0), fa(1), fa(2, "o", "sum 1"), fa(3, "o", "sum 0")].concat([h.txt("in", 400, 110, "1011 + 0111", "n", 26), h.arrow("c1", 583, 200, 537, 200, "o"), h.arrow("c2", 423, 200, 377, 200, "o")]) },
      { cap: "All four columns done, and the last carry becomes a fifth digit: <b>10010</b>, which is 18. 11 + 7 = 18.",
        els: [fa(0, "g", "sum 0"), fa(1, "g", "sum 0"), fa(2, "g", "sum 1"), fa(3, "g", "sum 0")].concat([h.txt("in", 400, 110, "1011 + 0111", "n", 26), h.box("c5", 50, 200, "1", "o", 50, 50, 24), h.txt("ans", 400, 310, "= 10010 = 18", "o", 30, null, 800)]),
        ask: { q: "Which gate gives the carry in a half adder?", opts: ["AND", "XOR", "NOT"], a: 0, why: "A carry appears only when both bits are 1, which is the AND rule." } }
    ] };
  },

  seq: function (h) {
    var reg = function (s, c) { return h.row("r", 280, 200, s.split(""), c || "b", 70, 14, 32); };
    return { title: "Flip-flops, registers and counters: circuits that remember", scenes: [
      { cap: "A gate forgets its answer as soon as its inputs change. A <b>flip-flop</b> is different: like a light switch on the wall, it <b>stays</b> where you leave it. It remembers one bit.",
        els: [h.box("ff", 400, 190, "flip-flop", "b", 200, 90, 26), h.txt("q", 400, 290, "stores 0 or 1 until told to change", "n", 22)] },
      { cap: "Put several flip-flops in a row and you get a <b>register</b>: a small shelf that holds one whole binary number while the CPU works on it.",
        els: reg("000").concat([h.txt("q", 400, 300, "a 3-bit register", "n", 22)]) },
      { cap: "A <b>counter</b> is a register that adds one each time the clock ticks. Tick: 001.",
        els: reg("001", ["b", "b", "o"]).concat([h.dot("clk", 120, 200, "tick", "o", 34, 16), h.txt("q", 400, 300, "1", "o", 30, null, 800)]) },
      { cap: "Tick: 010. Tick: 011. It counts in binary, just like the numbers on a digital clock going up.",
        els: reg("011", ["b", "o", "o"]).concat([h.dot("clk", 120, 200, "tick", "o", 34, 16), h.txt("q", 400, 300, "3", "o", 30, null, 800)]) },
      { cap: "At 111, which is 7, the next tick rolls it back to 000, like a clock going from 12 back to 1. A 3-bit counter has 8 states, so its <b>modulus</b> is 8.",
        els: reg("000", "g").concat([h.dot("clk", 120, 200, "tick", "o", 34, 16), h.txt("q", 400, 300, "111 → 000", "g", 30, null, 800)]),
        ask: { q: "How many different numbers can a 3-bit counter show?", opts: ["3", "7", "8"], a: 2, why: "000 to 111 is 0 to 7, which is 8 states (2 × 2 × 2)." } }
    ] };
  },

  devices: function (h) {
    var ramp = []; for (var i = 0; i < 12; i++) ramp.push(h.line("a" + i, 120 + i * 25, 260 - i * 12, 145 + i * 25, 248 - i * 12, "b"));
    var step = []; var lv = [0, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0];
    for (var j = 0; j < 12; j++) step.push(h.line("a" + j, 120 + j * 25, lv[j] ? 140 : 260, 145 + j * 25, lv[j] ? 140 : 260, "o"));
    return { title: "Digital devices: everything is built from gates", scenes: [
      { cap: "An old radio's volume knob turns smoothly: every level in between is possible. That kind of signal is called <b>analog</b>.",
        els: ramp.concat([h.txt("t", 400, 320, "analog: smooth", "b", 24)]) },
      { cap: "A <b>digital</b> signal has only two levels, low and high, like a switch. Small noise cannot turn a clear 0 into a 1, so digital copies stay perfect.",
        els: step.concat([h.txt("t", 400, 320, "digital: only 0 and 1", "o", 24)]) },
      { cap: "Inside a phone, a calculator or a camera, millions of gates sit together on a small chip called an <b>IC</b>, an integrated circuit.",
        els: [h.box("g1", 140, 190, "gates", "b", 140, 70, 24), h.arrow("ar", 215, 190, 280, 190, "n"), h.box("g2", 400, 190, "adders, flip-flops", "b", 230, 70, 20), h.arrow("ar2", 520, 190, 585, 190, "n"), h.box("g3", 670, 190, "IC chip", "d", 150, 70, 24)] },
      { cap: "So the gates, adders and counters you learnt in this chapter are the real building blocks of every computer and phone you use.",
        els: [h.box("d1", 160, 190, "phone", "g", 130, 70, 22), h.box("d2", 320, 190, "calculator", "g", 130, 70, 20), h.box("d3", 480, 190, "camera", "g", 130, 70, 22), h.box("d4", 640, 190, "computer", "g", 130, 70, 22)],
        ask: { q: "Why do digital signals resist noise better than analog ones?", opts: ["They are louder", "They only need to tell two levels apart", "They use more wires"], a: 1, why: "A little noise does not change a clear high into a low, so the 0s and 1s survive." } }
    ] };
  }
};
