/* SSC Chapter 4: one short interactive video per topic, explained in everyday words. */
window.VIDEOS = {

  wp: function (h) {
    return { title: "Why use a word processor?", scenes: [
      { cap: "Writing a letter by hand, one mistake means rubbing out, or writing the whole page again.",
        els: [h.box("pg", 400, 190, "Dear Uncle, I am fien…", "n", 360, 140, 22), h.txt("x", 400, 310, "one mistake = rewrite", "r", 20)] },
      { cap: "In a <b>word processor</b> you just fix the one word. Move sentences, add a line in the middle, change the size: the rest of the page adjusts itself.",
        els: [h.box("pg", 400, 190, "Dear Uncle, I am fine…", "g", 360, 140, 22), h.txt("x", 400, 310, "fix just the word", "g", 20)] },
      { cap: "You can also add pictures and tables, find and replace a word everywhere, save it, print many copies, or send it by e-mail.",
        els: [h.box("a", 160, 190, "pictures", "b", 140, 60, 20), h.box("b", 320, 190, "tables", "b", 140, 60, 20), h.box("c", 480, 190, "save, print", "b", 140, 60, 20), h.box("d", 640, 190, "e-mail", "b", 140, 60, 20)] },
      { cap: "If you write the same kind of report every week, save one as a <b>template</b>: a ready-made model you fill in again and again.",
        els: [h.box("t", 400, 190, "template = reusable model", "o", 340, 80, 24)],
        ask: { q: "Why save a document as a template?", opts: ["To make it colourful", "To use it again and again", "To delete it"], a: 1, why: "A template is a model for repeated use." } }
    ] };
  },

  file: function (h) {
    var cmd = function (on) { return ["New", "Open", "Save", "Save As", "Close"].map(function (t, i) { return h.box("c" + i, 110 + i * 145, 120, t, i === on ? "o" : "b", 125, 56, 20); }); };
    return { title: "New, Open, Save and Save As", scenes: [
      { cap: "These five commands sit under the <b>Office button</b> in Word 2007, or the <b>File</b> tab in newer versions.",
        els: cmd(-1) },
      { cap: "<b>Save</b> is like putting homework in a labelled folder in the cupboard. The first time, you give it a name and choose where to keep it.",
        els: cmd(2).concat([h.box("f", 400, 270, "folder: Homework / essay", "y", 320, 70, 20)]) },
      { cap: "<b>Open</b> takes it out of the cupboard again tomorrow. <b>New</b> gives you a fresh blank page.",
        els: cmd(1).concat([h.box("f", 400, 270, "folder: Homework / essay", "y", 320, 70, 20)]) },
      { cap: "<b>Save As</b> keeps the original and makes a second copy with a different name, such as essay-final.",
        els: cmd(3).concat([h.box("f", 260, 270, "essay", "y", 180, 60, 20), h.box("g", 540, 270, "essay-final", "g", 200, 60, 20)]),
        ask: { q: "Which command saves a copy under a new name, keeping the original?", opts: ["Save", "Save As", "Open"], a: 1, why: "Save As makes a new copy." } }
    ] };
  },

  font: function (h) {
    return { title: "Formatting: dressing your words", scenes: [
      { cap: "Plain text is like everyone wearing the same grey clothes: nothing stands out.",
        els: [h.txt("t1", 400, 130, "Our School Picnic", "m", 22), h.txt("t2", 400, 190, "Date: 10 January", "m", 22), h.txt("t3", 400, 250, "Bring lunch and water", "m", 22)] },
      { cap: "First <b>select</b> the words. Then choose a <b>font</b>, a bigger <b>size</b> for the heading, and <b>bold</b>.",
        els: [h.txt("t1", 400, 120, "Our School Picnic", "n", 40, null, 800), h.txt("t2", 400, 190, "Date: 10 January", "m", 22), h.txt("t3", 400, 250, "Bring lunch and water", "m", 22)] },
      { cap: "A <b>colour</b> makes the important line stand out. Use formatting to help the reader, not to decorate every word.",
        els: [h.txt("t1", 400, 120, "Our School Picnic", "b", 40, null, 800), h.txt("t2", 400, 190, "Date: 10 January", "n", 22), h.txt("t3", 400, 250, "Bring lunch and water", "r", 24, null, 800)],
        ask: { q: "What must you do before changing the font of some words?", opts: ["Save the file", "Select the words", "Print the page"], a: 1, why: "Formatting applies to the selected text." } }
    ] };
  },

  list: function (h) {
    return { title: "Bullets, numbering and line spacing", scenes: [
      { cap: "A long line like 'mango, litchi, jackfruit, coconut' is hard to read. <b>Bullets</b> turn it into a neat list.",
        els: [h.txt("a0", 260, 120, "• Mango", "n", 24, "start"), h.txt("a1", 260, 170, "• Litchi", "n", 24, "start"), h.txt("a2", 260, 220, "• Jackfruit", "n", 24, "start"), h.txt("a3", 260, 270, "• Coconut", "n", 24, "start")] },
      { cap: "When order matters, like steps of an experiment, use <b>numbering</b>: 1, 2, 3.",
        els: [h.txt("a0", 260, 120, "1. Boil water", "b", 24, "start"), h.txt("a1", 260, 170, "2. Add tea leaves", "b", 24, "start"), h.txt("a2", 260, 220, "3. Add milk and sugar", "b", 24, "start"), h.txt("a3", 260, 270, "4. Serve", "b", 24, "start")] },
      { cap: "<b>Line spacing</b> is the gap between lines. 1.0 is tight; 2.0 leaves room, like a ruled exercise book with wide lines.",
        els: [h.txt("a0", 180, 120, "spacing 1.0", "o", 20, "start"), h.txt("a1", 180, 150, "line two", "n", 20, "start"), h.txt("a2", 520, 120, "spacing 2.0", "o", 20, "start"), h.txt("a3", 520, 200, "line two", "n", 20, "start")],
        ask: { q: "Which should you use for the steps of making tea?", opts: ["Bullets", "Numbering"], a: 1, why: "The order of the steps matters." } }
    ] };
  },

  insert: function (h) {
    return { title: "The Insert tab: a toolbox", scenes: [
      { cap: "The <b>Insert</b> tab is a toolbox. From it you can bring tables, pictures, shapes, charts and fancy letters into your writing.",
        els: [h.box("t", 400, 110, "Insert tab", "o", 200, 60, 24), h.box("a", 160, 250, "Table", "b", 130, 56, 20), h.box("b", 320, 250, "Picture", "b", 130, 56, 20), h.box("c", 480, 250, "Shapes", "b", 130, 56, 20), h.box("d", 640, 250, "WordArt", "b", 130, 56, 20)] },
      { cap: "<b>Table</b>: choose how many columns and rows. Perfect for a class list with name, father's name, age and roll.",
        els: h.row("h", 190, 140, ["Name", "Father", "Age", "Roll"], "b", 140, 0, 18, 56).concat(h.row("r", 190, 196, ["Rina", "Karim", "15", "7"], "n", 140, 0, 18, 56)).concat(h.row("s", 190, 252, ["Joy", "Sohel", "14", "12"], "n", 140, 0, 18, 56)) },
      { cap: "<b>Picture</b> adds a photo from your computer; <b>WordArt</b> gives decorated letters, great for a school name on a poster.",
        els: [h.box("p", 230, 190, "photo", "y", 180, 130, 24), h.txt("w", 540, 190, "ADARSHA SCHOOL", "o", 34, null, 800)],
        ask: { q: "Which tool gives decorated letters for a poster title?", opts: ["WordArt", "Table", "Margins"], a: 0, why: "Insert, then WordArt." } }
    ] };
  },

  page: function (h) {
    return { title: "Margins, page numbers and spell-check", scenes: [
      { cap: "<b>Margins</b> are the empty borders around the page, like a frame around a photo. Set them in Page Layout, Margins.",
        els: [h.box("pg", 400, 190, "", "n", 220, 290), { id: "in", k: "box", x: 400, y: 190, w: 150, h: 220, c: "b", t: "text area", s: 18, o: .9 }, h.txt("m", 600, 190, "← margin", "o", 18)] },
      { cap: "<b>Page numbers</b> help readers find their place. Insert, Page Number, then choose top or bottom.",
        els: [h.box("pg", 400, 190, "", "n", 220, 290), { id: "in", k: "box", x: 400, y: 180, w: 150, h: 200, c: "b", t: "text area", s: 18, o: .9 }, h.txt("pn", 400, 315, "– 3 –", "o", 20)] },
      { cap: "The <b>spell-checker</b> underlines mistakes in red and suggests the right word. But check names yourself, and choose the right language: American English marks <i>colour</i> as wrong.",
        els: [h.box("w", 400, 160, "I recieved your leter", "n", 360, 70, 24), h.line("u1", 300, 185, 385, 185, "r"), h.line("u2", 440, 185, 505, 185, "r"), h.box("s", 400, 270, "received · letter", "g", 260, 56, 20)],
        ask: { q: "With American English selected, which spelling is marked wrong?", opts: ["color", "colour"], a: 1, why: "Colour is British spelling." } }
    ] };
  },

  ss: function (h) {
    var grid = []; ["A", "B", "C", "D"].forEach(function (c, i) { grid.push(h.box("hc" + i, 260 + i * 110, 90, c, "m", 100, 40, 18)); });
    [1, 2, 3, 4].forEach(function (r, j) { grid.push(h.box("hr" + j, 180, 140 + j * 50, String(r), "m", 50, 44, 18)); });
    var cells = function (hl) { var e = []; for (var j = 0; j < 4; j++) for (var i = 0; i < 4; i++) e.push(h.box("c" + i + j, 260 + i * 110, 140 + j * 50, (hl && i === 1 && j === 2) ? "B3" : "", (hl && i === 1 && j === 2) ? "o" : "n", 104, 46, 18)); return e; };
    return { title: "Spreadsheets: a table that does sums", scenes: [
      { cap: "A <b>spreadsheet</b> is a giant table of boxes. Columns are named with letters, A, B, C, and rows with numbers, 1, 2, 3.",
        els: grid.concat(cells(false)) },
      { cap: "Each box is a <b>cell</b>, named by its column and row. The cell in column B, row 3 is called <b>B3</b>.",
        els: grid.concat(cells(true)) },
      { cap: "It is used for exam results, family budgets, salaries, tickets and votes: anywhere numbers must be added, multiplied or compared, and shown as charts.",
        els: [h.box("u1", 200, 150, "results", "b", 160, 56, 20), h.box("u2", 400, 150, "budget", "b", 160, 56, 20), h.box("u3", 600, 150, "salaries", "b", 160, 56, 20), h.box("u4", 300, 250, "votes", "b", 160, 56, 20), h.box("u5", 500, 250, "charts", "b", 160, 56, 20)],
        ask: { q: "The cell in column D, row 5 is called…", opts: ["5D", "D5", "DE"], a: 1, why: "Column letter first, then row number." } }
    ] };
  },

  formula: function (h) {
    var tbl = function (d2, c2v) {
      return h.row("h", 220, 110, ["Item", "Price", "Kg", "Cost"], "m", 120, 6, 18, 50).concat(h.row("r", 220, 170, ["Lentils", "120", c2v || "5", d2], ["n", "b", "b", d2 ? "g" : "n"], 120, 6, 20, 60));
    };
    return { title: "Formulas: multiply and divide", scenes: [
      { cap: "Lentils cost 120 taka a kilo and we buy 5 kilos. Instead of using a calculator, we write a <b>formula</b> in the Cost cell, D2.",
        els: tbl("").concat([h.txt("f", 400, 280, "D2 = ?", "n", 26)]) },
      { cap: "Every formula starts with <b>=</b>. Type <b>=B2*C2</b>: the star means multiply. Press Enter and 600 appears.",
        els: tbl("600").concat([h.txt("f", 400, 280, "=B2*C2", "o", 30, null, 800)]) },
      { cap: "Change the 5 to 8, and the cost changes to 960 by itself. That is the magic of using cell names instead of numbers.",
        els: tbl("960", "8").concat([h.txt("f", 400, 280, "=B2*C2 → 960", "o", 30, null, 800)]) },
      { cap: "<b>=PRODUCT(A2:C2)</b> multiplies every cell from A2 to C2. For dividing, use the slash: <b>=A2/B2</b> divides income by days.",
        els: [h.box("p", 260, 180, "=PRODUCT(A2:C2)", "b", 280, 70, 24), h.box("d", 560, 180, "=A2/B2", "g", 200, 70, 26), h.txt("t", 400, 280, "* multiply   / divide   + add   − subtract", "n", 20)],
        ask: { q: "Which formula multiplies B2 by C2?", opts: ["=B2+C2", "=B2*C2", "B2xC2"], a: 1, why: "Start with = and use * for multiply." } }
    ] };
  },

  percent: function (h) {
    return { title: "Percentages: out of a hundred", scenes: [
      { cap: "<b>Percent</b> means 'out of every hundred'. 15% of 400 means 15 from each hundred. 400 has four hundreds, so 15 × 4 = 60.",
        els: [0, 1, 2, 3].map(function (i) { return h.box("h" + i, 200 + i * 130, 170, "100", "b", 110, 70, 24); }).concat([0, 1, 2, 3].map(function (i) { return h.txt("f" + i, 200 + i * 130, 240, "15", "o", 24); })).concat([h.txt("s", 400, 310, "15 + 15 + 15 + 15 = 60", "o", 26, null, 800)]) },
      { cap: "In a spreadsheet, put 400 in A2 and 15 in B2. Type <b>=A2*B2%</b>. The % sign does the 'out of a hundred' part for you.",
        els: h.row("c", 250, 170, ["400", "15", "60"], ["b", "b", "g"], 140, 10, 24).concat([h.txt("l0", 250, 120, "A2", "m", 18), h.txt("l1", 400, 120, "B2", "m", 18), h.txt("l2", 550, 120, "C2", "m", 18), h.txt("f", 400, 270, "=A2*B2%", "o", 30, null, 800)]) },
      { cap: "Selling at a profit: cost 1200, profit 16%. <b>=A2*B2%+A2</b> adds the profit, 192, to the cost: 1392 taka.",
        els: h.row("c", 250, 170, ["1200", "16", "1392"], ["b", "b", "g"], 140, 10, 24).concat([h.txt("l0", 250, 120, "cost", "m", 18), h.txt("l1", 400, 120, "profit %", "m", 18), h.txt("l2", 550, 120, "price", "m", 18), h.txt("f", 400, 270, "=A2*B2%+A2", "o", 30, null, 800)]),
        ask: { q: "A2 = 400 and B2 = 15. What does =A2*B2% show?", opts: ["6000", "60", "415"], a: 1, why: "15% of 400 is 60." } }
    ] };
  }
};
