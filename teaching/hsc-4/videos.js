/* HSC Chapter 4: one short interactive video per topic, explained in everyday words. */
window.VIDEOS = {
  web: function (h) {
    return { title: "How the web works", scenes: [
      { cap: "In 1989 Tim Berners-Lee imagined documents that link to each other with a click: <b>hypertext</b>. In 1990 he built the first browser. The World Wide Web was born.",
        els: [h.box("a", 200, 190, "page", "b", 140, 100, 22), h.box("b", 400, 120, "page", "b", 140, 100, 22), h.box("c", 600, 230, "page", "b", 140, 100, 22), h.arrow("l1", 270, 180, 330, 140, "o", "link"), h.arrow("l2", 470, 140, 530, 210, "o", "link")] },
      { cap: "Your browser is the <b>client</b>: it sends a request. The <b>server</b> sends back the page. Server programs are written in languages like PHP, Python or Java.",
        els: [h.box("c", 200, 190, "browser (client)", "b", 200, 80, 20), h.box("s", 600, 190, "server", "o", 160, 100, 22), h.arrow("rq", 300, 170, 520, 170, "b", "request"), h.arrow("rs", 520, 215, 300, 215, "g", "response")] },
      { cap: "A page is like a person: <b>HTML</b> is the skeleton, <b>CSS</b> the clothes, and <b>JavaScript</b> the movement. A website is like a shop: the front end is the shop window, the back end the storeroom.",
        els: [h.box("h", 180, 190, "HTML: skeleton", "b", 200, 70, 20), h.box("c", 400, 190, "CSS: clothes", "o", 190, 70, 20), h.box("j", 620, 190, "JS: movement", "g", 190, 70, 20)],
        ask: { q: "Which language gives a page its structure?", opts: ["HTML", "CSS", "PHP"], a: 0, why: "CSS styles it; PHP runs on the server." } }
    ] };
  },
  struct: function (h) {
    return { title: "The shape of an HTML page", scenes: [
      { cap: "An HTML page is like a letter in an envelope. <b>&lt;html&gt;</b> is the envelope that holds everything.",
        els: [h.box("html", 400, 190, "", "b", 520, 280), h.txt("t1", 400, 70, "<html>", "b", 20, null, 800)] },
      { cap: "On the outside, a small label: <b>&lt;head&gt;</b>, with the <b>&lt;title&gt;</b> that appears on the browser tab. Inside, the letter itself: <b>&lt;body&gt;</b>, everything you see.",
        els: [h.box("html", 400, 190, "", "b", 520, 280), h.txt("t1", 400, 70, "<html>", "b", 20, null, 800), h.box("head", 400, 120, "<head> <title>My page</title>", "y", 460, 50, 18), h.box("body", 400, 240, "<body>  Hello World!", "g", 460, 130, 20)] },
      { cap: "Most elements have an opening tag and a closing tag with a slash: &lt;p&gt; … &lt;/p&gt;. A few are <b>empty</b> and stand alone: &lt;br&gt;, &lt;hr&gt;, &lt;img&gt;.",
        els: [h.box("p", 260, 190, "<p> text </p>", "b", 240, 70, 22), h.box("e", 580, 190, "<br>  <hr>  <img>", "o", 260, 70, 22)] },
      { cap: "Boxes can go inside boxes, but they must not overlap. Close the inner one first.",
        els: [h.box("ok", 260, 190, "<p><em>Hi</em></p> ✓", "g", 280, 70, 20), h.box("no", 580, 190, "<p><em>Hi</p></em> ✗", "r", 280, 70, 20)],
        ask: { q: "Where is the title shown on the browser tab written?", opts: ["Inside <body>", "Inside <head>"], a: 1, why: "<title> goes in the head." } }
    ] };
  },
  text: function (h) {
    return { title: "Headings, paragraphs and formatting", scenes: [
      { cap: "Headings are like newspaper headlines in six sizes: <b>&lt;h1&gt;</b> is the biggest, <b>&lt;h6&gt;</b> the smallest.",
        els: [1, 2, 3, 4, 5, 6].map(function (n) { return h.txt("h" + n, 400, 50 + n * 46, "Heading " + n, "n", 40 - n * 5, null, 800); }) },
      { cap: "<b>&lt;p&gt;</b> makes a paragraph with space around it. <b>&lt;br&gt;</b> just starts a new line. Pressing Enter in your code does nothing on the page!",
        els: [h.box("p1", 400, 130, "<p> paragraph one </p>", "b", 380, 56, 20), h.box("p2", 400, 230, "<p> paragraph two <br> next line </p>", "b", 460, 56, 18)] },
      { cap: "Formatting: <b>&lt;b&gt; bold</b>, <i>&lt;i&gt; italic</i>, &lt;u&gt; underline, &lt;sup&gt; for a² and &lt;sub&gt; for H₂O.",
        els: [h.box("a", 230, 130, "<b> bold", "b", 170, 60, 20), h.box("b", 410, 130, "<i> italic", "b", 170, 60, 20), h.box("u", 590, 130, "<u> underline", "b", 180, 60, 18), h.box("c", 270, 250, "a<sup>2</sup> → a²", "o", 260, 60, 20), h.box("d", 550, 250, "H<sub>2</sub>O → H₂O", "g", 280, 60, 20)],
        ask: { q: "Which tag writes the 2 in H₂O?", opts: ["<sup>", "<sub>", "<b>"], a: 1, why: "sub lowers the text; sup raises it." } }
    ] };
  },
  list: function (h) {
    return { title: "Lists: dots, numbers and lists inside lists", scenes: [
      { cap: "<b>&lt;ul&gt;</b> makes a dotted (unordered) list; each item is <b>&lt;li&gt;</b>. Add type=\"square\" or \"circle\" to change the dot.",
        els: [h.txt("a0", 280, 120, "• Dhaka", "n", 26, "start"), h.txt("a1", 280, 175, "• Chattogram", "n", 26, "start"), h.txt("a2", 280, 230, "• Sylhet", "n", 26, "start")] },
      { cap: "<b>&lt;ol&gt;</b> numbers them. type=\"I\" gives Roman numerals, type=\"a\" small letters, and start=\"21\" begins counting at 21.",
        els: [h.txt("a0", 280, 120, "21. Nayeem", "b", 26, "start"), h.txt("a1", 280, 175, "22. Rohini", "b", 26, "start"), h.txt("a2", 280, 230, "23. Tanvir", "b", 26, "start"), h.txt("t", 400, 310, "<ol start=\"21\">", "o", 20)] },
      { cap: "Put a list inside an &lt;li&gt; and you get a <b>nested list</b>, like districts under a division.",
        els: [h.txt("a0", 240, 110, "• Sylhet", "n", 26, "start"), h.txt("a1", 300, 160, "◦ Sunamganj", "b", 22, "start"), h.txt("a2", 300, 205, "◦ Habiganj", "b", 22, "start"), h.txt("a3", 240, 255, "• Dhaka", "n", 26, "start")],
        ask: { q: "Which attribute makes a numbered list begin at 21?", opts: ["type=\"21\"", "start=\"21\"", "begin=\"21\""], a: 1, why: "start sets the first number." } }
    ] };
  },
  link: function (h) {
    return { title: "Links and images", scenes: [
      { cap: "A link is a doorway. <b>&lt;a href=\"…\"&gt;</b> holds the address; the words between the tags are what you click.",
        els: [h.box("c", 400, 140, "<a href=\"http://www.dhakadiv.gov.bd/\">Dhaka</a>", "n", 560, 60, 18), h.txt("r", 400, 230, "Dhaka", "b", 30, null, 800), h.line("u", 345, 250, 455, 250, "b")] },
      { cap: "Add <b>target=\"_blank\"</b> and the page opens in a new tab.",
        els: [h.box("c", 400, 190, "<a href=\"…\" target=\"_blank\">", "o", 440, 60, 20)] },
      { cap: "<b>&lt;img src=\"photo.jpg\" width=\"300\" height=\"200\"&gt;</b> shows a picture. src says where the picture is kept; it has no closing tag. Put it inside &lt;a&gt; to make a clickable picture.",
        els: [h.box("c", 400, 100, "<img src=\"photo.jpg\" width=\"300\" height=\"200\">", "n", 560, 56, 17), h.box("p", 400, 240, "photo 300 × 200", "y", 260, 150, 20)],
        ask: { q: "Which attribute of <img> says where the picture is?", opts: ["href", "src", "alt"], a: 1, why: "src = source." } }
    ] };
  },
  table: function (h) {
    var row = function (y, cells, c, id) { return cells.map(function (t, i) { return h.box(id + i, 220 + i * 120, y, t, c, 116, 44, 18); }); };
    return { title: "Tables: row by row", scenes: [
      { cap: "A table is built row by row. <b>&lt;tr&gt;</b> is a row. Inside it, <b>&lt;th&gt;</b> is a heading box and <b>&lt;td&gt;</b> a data box.",
        els: row(120, ["Serial", "Subject", "GPA"], "b", "h").concat(row(166, ["01", "Bangla", "5.00"], "n", "r")).concat(row(212, ["02", "English", "5.00"], "n", "s")) },
      { cap: "<b>border=\"1\"</b> draws lines, <b>cellpadding</b> adds space inside each box, <b>cellspacing</b> sets the gap between boxes.",
        els: row(120, ["Serial", "Subject", "GPA"], "b", "h").concat(row(166, ["01", "Bangla", "5.00"], "n", "r")).concat(row(212, ["02", "English", "5.00"], "n", "s")).concat([h.txt("t", 400, 290, "<table border=\"1\" cellpadding=\"5\">", "o", 20)]) },
      { cap: "<b>colspan=\"3\"</b> stretches a box across three columns. <b>rowspan=\"2\"</b> makes it two rows tall.",
        els: [h.box("m", 220, 143, "Month", "b", 116, 90, 18), h.box("b", 460, 120, "Bills (colspan 3)", "b", 356, 44, 18), h.box("e", 340, 166, "Electricity", "b", 116, 44, 16), h.box("w", 460, 166, "Water", "b", 116, 44, 16), h.box("g", 580, 166, "Gas", "b", 116, 44, 16),
          h.box("j", 220, 212, "January", "n", 116, 44, 16), h.box("j1", 340, 212, "809", "n", 116, 44, 16), h.box("j2", 460, 212, "600", "n", 116, 44, 16), h.box("j3", 580, 212, "850", "n", 116, 44, 16), h.txt("t", 220, 290, "rowspan 2", "o", 18)],
        ask: { q: "Which attribute makes a cell cover three columns?", opts: ["rowspan=\"3\"", "colspan=\"3\""], a: 1, why: "col = column." } }
    ] };
  },
  bangla: function (h) {
    return { title: "Bangla on a web page", scenes: [
      { cap: "Without the right setting, Bangla can appear as strange symbols, because the browser is reading it with the wrong alphabet book.",
        els: [h.box("bad", 400, 190, "à¦†à¦®à¦¿ à¦¬à¦¾à¦‚", "r", 360, 80, 22)] },
      { cap: "Add <b>&lt;meta charset=\"utf-8\"&gt;</b> in the head. UTF-8 is the alphabet book with every Bangla letter. Add lang=\"bn\" to say the page is in Bangla.",
        els: [h.box("c", 400, 120, "<meta charset=\"utf-8\">", "o", 360, 56, 20), h.box("ok", 400, 240, "আমার কলেজ", "g", 300, 80, 28)],
        ask: { q: "Which line makes Bangla show correctly?", opts: ["<meta charset=\"utf-8\">", "<br>", "<b>"], a: 0, why: "UTF-8 contains Bangla characters." } }
    ] };
  },
  css: function (h) {
    return { title: "div, span and CSS", scenes: [
      { cap: "<b>&lt;div&gt;</b> is a box for a whole section. <b>&lt;span&gt;</b> is a highlighter for a few words inside a line.",
        els: [h.box("d", 260, 190, "<div> a section </div>", "b", 260, 120, 18), h.box("s", 580, 190, "one <span>word</span>", "y", 240, 60, 20)] },
      { cap: "CSS is the clothing. The <b>style</b> attribute dresses one element: style=\"background-color: pink; color: darkred;\"",
        els: [h.box("p", 200, 190, "Hello there!", "r", 150, 110, 18), h.box("g", 400, 190, "How are you?", "g", 150, 110, 18), h.box("b", 600, 190, "Nice to meet you!", "b", 150, 110, 15)] },
      { cap: "<b>padding</b> is space inside the border; <b>margin</b> is space outside it. To style many boxes at once, write the CSS once inside a &lt;style&gt; tag in the head.",
        els: [{ id: "mg", k: "box", x: 400, y: 190, w: 320, h: 200, c: "y", t: "", o: .5 }, h.box("bd", 400, 190, "", "o", 240, 130), h.box("ct", 400, 190, "content", "b", 150, 60, 20), h.txt("l1", 400, 300, "margin", "y", 16), h.txt("l2", 400, 140, "padding", "o", 16)],
        ask: { q: "Which CSS property sets the space inside the border?", opts: ["margin", "padding", "width"], a: 1, why: "Margin is outside the border." } }
    ] };
  },
  publish: function (h) {
    var st = ["plan", "wireframe", "build", "host", "domain"];
    return { title: "Designing and publishing a website", scenes: [
      { cap: "Building a website is like building a house. First the plan: what can users do? Then draw every page roughly: a <b>wireframe</b>.",
        els: st.map(function (t, i) { return h.box("s" + i, 100 + i * 150, 190, t, i < 2 ? "o" : "m", 130, 64, 18); }) },
      { cap: "Then build: the <b>front end</b> people see (HTML, CSS, JavaScript) and the <b>back end</b> on the server (code and database). Someone who does both is a full-stack developer.",
        els: st.map(function (t, i) { return h.box("s" + i, 100 + i * 150, 190, t, i < 3 ? "o" : "m", 130, 64, 18); }) },
      { cap: "To open the doors, the site must sit on a computer that is always on, with a public <b>IP address</b>. We rent one: <b>web hosting</b>. Then we buy an easy name, the <b>domain name</b>, like bangladesh.gov.bd.",
        els: st.map(function (t, i) { return h.box("s" + i, 100 + i * 150, 190, t, "g", 130, 64, 18); }).concat([h.txt("ip", 400, 290, "bangladesh.gov.bd → 103.xx.xx.xx", "n", 18)]),
        ask: { q: "Why do websites use domain names?", opts: ["IP numbers are hard to remember", "Domains are faster than light"], a: 0, why: "A name is easier than a number." } }
    ] };
  }
};
