/* Stories for chapter 3: one tea shop, four customers, five orders. The dark strip at the top shows the SQL. */
(function () {
  var O = "#d9673a", G = "#2f7d5b", V = "#7a55a5", B = "#2b6ca3", R = "#b0413e", X = { o: 0 };
  var S = window.SCENES = {};
  function off(p) { return Object.assign({ o: 0 }, p); }
  function sql(t, on, y) { return ["say", 200, y || 18, { l: [t, t], sql: 1, fs: 13, o: on ? 1 : 0 }]; }
  function btn(x, y, en, bn, w, on) { return ["glow", x, y, { w: w || 48, h: 16, c: "#ffe9b0", l: [en, bn], ly: 5, o: on ? 1 : 0 }]; }
  function cell(x, y, l, p) { return ["glow", x, y, Object.assign({ w: 50, h: 12, c: "#eef3f8", l: l, ly: 5 }, p)]; }
  var KAR = ["Karim", "করিম"], RIN = ["Rina", "রিনা"], SAL = ["Salma", "সালমা"], JAM = ["Jamal", "জামাল"];
  var DHK = ["Dhaka", "ঢাকা"], SYL = ["Sylhet", "সিলেট"], KHU = ["Khulna", "খুলনা"];
  var names = [KAR, RIN, SAL, JAM], cities = [DHK, SYL, DHK, KHU], T10 = ["10 taka", "১০ টাকা"], T20 = ["20 taka", "২০ টাকা"], T150 = ["150 taka", "১৫০ টাকা"];
  function all(ids, v) { var f = {}; ids.split(" ").forEach(function (i) { f[i] = v; }); return f; }
  function mix() { return Object.assign.apply(null, [{}].concat([].slice.call(arguments))); }
  // four customers in a row, with their cities written under their names
  function crowd(a, city) {
    [["K", "man", B], ["R", "woman", R], ["S", "woman", V], ["J", "man", G]].forEach(function (p, i) {
      a[p[0]] = [p[1], 60 + i * 93, 172, { c: p[2], l: names[i], ly: 47 }];
      if (city) a["c" + p[0]] = ["text", 60 + i * 93, 245, { l: cities[i], ly: 0, fs: 14, tc: "#1f5f8b" }];
    });
    return a;
  }
  // the customer notebook: header line plus four rows, two columns
  function notebook(more) {
    var a = { pg: ["glow", 255, 141, { w: 132, h: 108, c: "#fffdf6" }] };   // the page comes first, so everything else is drawn on top of it
    a.h1 = cell(195, 54, ["name", "নাম"], { c: "#cfe0ee", w: 54 }); a.h2 = cell(315, 54, ["city", "শহর"], { c: "#cfe0ee", w: 54 });
    names.forEach(function (n, i) { a["n" + (i + 1)] = cell(195, 86 + i * 30, n); a["c" + (i + 1)] = cell(315, 86 + i * 30, cities[i]); });
    return Object.assign(a, more);
  }

  S[1] = {
    a: notebook({ boy: ["man", 60, 190, { s: .9, c: O }], ask: ["say", 68, 118, { l: ["Read what?", "কী পড়ব?"] }], q1: sql("SELECT name FROM customers;"), q2: sql("SELECT city FROM customers;"), q3: sql("SELECT * FROM customers;"),
      r1: ["say", 68, 118, off({ l: ["Karim, Rina...", "করিম, রিনা..."], good: 1 })], r2: ["say", 68, 118, off({ l: ["Dhaka, Sylhet...", "ঢাকা, সিলেট..."], good: 1 })], r3: ["say", 68, 118, off({ l: ["Everything!", "সব পড়ছি!"], good: 1 })] }),
    steps: [
      { en: "This is the shop's customer notebook. It has two columns: name and city.", bn: "এটা দোকানের ক্রেতার খাতা। দুটো ঘর: নাম আর শহর।", f: [{ h1: { s: 1.12 } }, { h1: { s: 1 }, h2: { s: 1.12 } }, { h2: { s: 1 } }] },
      { en: "You tell the boy: read me only the names. In SQL that is SELECT name.", bn: "ছেলেটাকে বললেন, \"শুধু নামগুলো পড়ো।\" এসকিউএলে সেটাই SELECT name।", f: [{ ask: 0, q1: 1 }, { h1: { s: 1.12 } }] },
      { en: "He reads the name column and leaves the cities alone.", bn: "সে নামের ঘর পড়ল, শহরের ঘর বাদ দিল।", f: [mix(all("h2 c1 c2 c3 c4", .2), { r1: 1 }), all("n1 n2 n3 n4", { s: 1.08 })] }
    ],
    tap: { en: "Your turn: tap the \"name\" or \"city\" heading, or tap the boy to read everything.", bn: "এবার আপনি: \"নাম\" বা \"শহর\" লেখায় চাপ দিন, বা ছেলেটাকে চাপ দিয়ে সব পড়তে বলুন।", on: {
      h1: { name: "Name column", en: "Only the names are read.", bn: "শুধু নামগুলো পড়া হলো।", f: [{ h1: { s: 1.2 } }, { h1: { s: 1.12 } }] },
      h2: { name: "City column", en: "Only the cities are read. The question changed, but the notebook did not.", bn: "শুধু শহরগুলো পড়া হলো। প্রশ্ন বদলেছে, খাতা বদলায়নি।", f: [mix(all("h2 c1 c2 c3 c4", 1), all("h1 n1 n2 n3 n4", { o: .2, s: 1 }), { q1: 0, q2: 1, r1: 0, r2: 1 }), all("h2 c1 c2 c3 c4", { s: 1.08 })] },
      boy: { name: "The boy", en: "A star (*) means every column.", bn: "তারা চিহ্ন (*) মানে সব ঘর।", f: [mix(all("h2 c1 c2 c3 c4", 1), all("h1 n1 n2 n3 n4", { s: 1 }), { q1: 0, q3: 1, r1: 0, r3: 1 })] }
    } }
  };

  S[2] = {
    a: crowd({ q0: sql("SELECT name FROM customers;", 1), q1: sql("SELECT name FROM customers WHERE city = 'Dhaka';"), q2: sql("SELECT name FROM customers WHERE city = 'Sylhet';"), q3: sql("SELECT name FROM customers WHERE city = 'Khulna';"),
      say: ["say", 200, 75, off({ l: ["Dhaka people, please stay!", "যাঁরা ঢাকার, শুধু তাঁরা থাকুন!"] })], kK: ["ok", 60, 110, X], kR: ["ok", 153, 110, X], kS: ["ok", 246, 110, X], kJ: ["ok", 339, 110, X] }, 1),
    steps: [
      { en: "Four customers, with their cities written below.", bn: "চারজন ক্রেতা, নিচে তাঁদের শহরের নাম।", f: [all("cK cR cS cJ", { s: 1.15 }), all("cK cR cS cJ", { s: 1 })] },
      { en: "You want only the ones from Dhaka. WHERE adds that condition.", bn: "আপনি চান শুধু ঢাকার মানুষ। WHERE দিয়ে সেই শর্ত দেওয়া হয়।", f: [{ q0: 0, q1: 1 }, { say: 1 }] },
      { en: "Karim and Salma match, so they stay. The others are left out of the answer, not out of the notebook.", bn: "করিম আর সালমা মিলে গেলেন, তাই থাকলেন। বাকিরা উত্তর থেকে বাদ, খাতা থেকে নয়।", f: [{ kK: 1, kS: 1 }, mix(all("R cR J cJ", .2), { say: 0 })] }
    ],
    tap: { en: "Your turn: tap a person to ask for everyone from that person's city.", bn: "এবার আপনি: একজনকে চাপ দিন, তাঁর শহরের সবাইকে খোঁজা হবে।", on: {
      K: { name: "Karim", en: "City is Dhaka: Karim and Salma.", bn: "শহর ঢাকা: করিম আর সালমা।", f: [{ K: { s: 1.1 }, S: { s: 1.1 } }, { K: { s: 1 }, S: { s: 1 } }] },
      R: { name: "Rina", en: "City is Sylhet: only Rina.", bn: "শহর সিলেট: শুধু রিনা।", f: [mix(all("K cK S cS", .2), { kK: 0, kS: 0, R: 1, cR: 1, q1: 0, q2: 1 }), { kR: 1 }] },
      S: { name: "Salma", en: "City is Dhaka: Karim and Salma.", bn: "শহর ঢাকা: করিম আর সালমা।", f: [{ K: { s: 1.1 }, S: { s: 1.1 } }, { K: { s: 1 }, S: { s: 1 } }] },
      J: { name: "Jamal", en: "City is Khulna: only Jamal.", bn: "শহর খুলনা: শুধু জামাল।", f: [mix(all("K cK S cS", .2), { kK: 0, kS: 0, J: 1, cJ: 1, q1: 0, q3: 1 }), { kJ: 1 }] }
    } }
  };

  S[3] = {
    a: { k1: ["man", 60, 185, { c: B, s: 1 }], k2: ["woman", 130, 200, { c: R, s: .62 }], k3: ["man", 200, 192, { c: G, s: .8 }], k4: ["woman", 270, 183, { c: V, s: 1.12 }], k5: ["man", 340, 203, { c: O, s: .5 }],
      tch: ["say", 200, 95, off({ l: ["Short ones in front!", "ছোটরা আগে!"] })],
      t: ["tea", 90, 160, off({ s: 1.3, l: T10, ly: 36 })], b: ["biryani", 200, 160, off({ s: 1.3, l: T150, ly: 36 })], s: ["samosa", 310, 160, off({ s: 1.3, l: T20, ly: 36 })],
      q1: sql("... ORDER BY price DESC;"), q2: sql("... ORDER BY price ASC;"), up: btn(110, 75, "ASC: small first", "ASC: ছোট আগে", 68), dn: btn(290, 75, "DESC: big first", "DESC: বড় আগে", 68) },
    steps: [
      { en: "School photo day. The children stand anywhere they like.", bn: "স্কুলে ছবি তোলার দিন। বাচ্চারা যে যার মতো দাঁড়িয়েছে।", f: [{ k4: { r: 4 } }, { k4: { r: 0 } }] },
      { en: "The teacher sorts them by height, small to big. That is ORDER BY.", bn: "আপা উচ্চতা অনুযায়ী ছোট থেকে বড় সাজালেন। এটাই ORDER BY।", f: [{ tch: 1 }, { k5: { x: 60 }, k2: { x: 130 }, k3: { x: 200 }, k1: { x: 270 }, k4: { x: 340 } }] },
      { en: "Now the shop's menu. The prices are in no order.", bn: "এবার দোকানের খাবার। দাম এলোমেলো।", f: [mix(all("k1 k2 k3 k4 k5 tch", 0)), { t: 1, b: 1, s: 1 }] },
      { en: "DESC puts the biggest price first: 150, then 20, then 10.", bn: "DESC দিলে সবচেয়ে বেশি দাম আগে: ১৫০, তারপর ২০, তারপর ১০।", f: [{ q1: 1 }, { b: [90, 160], s: [200, 160], t: [310, 160] }] }
    ],
    tap: { en: "Your turn: tap ASC or DESC and watch the food change places.", bn: "এবার আপনি: ASC বা DESC-এ চাপ দিন, দেখুন খাবার কীভাবে জায়গা বদলায়।", on: {
      up: { name: "ASC", en: "Small to big: 10, 20, 150.", bn: "ছোট থেকে বড়: ১০, ২০, ১৫০।", f: [{ q1: 0, q2: 1 }, { t: [90, 160], s: [200, 160], b: [310, 160] }] },
      dn: { name: "DESC", en: "Big to small: 150, 20, 10.", bn: "বড় থেকে ছোট: ১৫০, ২০, ১০।", f: [all("t s b", { y: 150 }), all("t s b", { y: 160 })] }
    } }
  };
  S[3].steps[3].f.push({ up: 1, dn: 1 });

  function sales(a) {
    a.o1 = ["tea", 55, 150]; a.o2 = ["samosa", 128, 150]; a.o3 = ["tea", 200, 150]; a.o4 = ["biryani", 272, 150]; a.o5 = ["tea", 345, 150];
    return a;
  }
  var PILE = { o1: [80, 195], o3: [80, 160], o5: [80, 125], o2: [200, 195], o4: [320, 195] };
  function piles(a) { sales(a); for (var k in PILE) { a[k][1] = PILE[k][0]; a[k][2] = PILE[k][1]; } return a; }
  var TEA3 = ["Tea: 3", "চা: ৩"], SAM1 = ["Samosa: 1", "সমুচা: ১"], BIR1 = ["Biryani: 1", "বিরিয়ানি: ১"];

  S[4] = {
    a: sales({ b1: ["glow", 80, 160, off({ w: 48, h: 62, c: "#fff8e6" })], b2: ["glow", 200, 160, off({ w: 48, h: 62, c: "#fff8e6" })], b3: ["glow", 320, 160, off({ w: 48, h: 62, c: "#fff8e6" })],
      q: sql("SELECT item, COUNT(*) FROM orders GROUP BY item;"), n1: ["text", 80, 246, off({ l: TEA3, ly: 0, fs: 16 })], n2: ["text", 200, 246, off({ l: SAM1, ly: 0, fs: 16 })], n3: ["text", 320, 246, off({ l: BIR1, ly: 0, fs: 16 })],
      s1: ["say", 95, 72, off({ l: ["10+10+10 = 30 taka", "১০+১০+১০ = ৩০ টাকা"], good: 1 })], s2: ["say", 200, 72, off({ l: ["20 taka", "২০ টাকা"], good: 1 })], s3: ["say", 320, 72, off({ l: ["150 taka", "১৫০ টাকা"], good: 1 })] }),
    steps: [
      { en: "Today's five sales, in the order they happened.", bn: "আজকের পাঁচটা বিক্রি, যেটা যখন হয়েছে সেভাবে।", f: [{ o1: { s: 1.2 } }, { o1: { s: 1 }, o5: { s: 1.2 } }, { o5: { s: 1 } }] },
      { en: "GROUP BY item puts the same things in one pile, like sorting coins.", bn: "GROUP BY item একই জিনিস এক জায়গায় জড়ো করে, পয়সা আলাদা করার মতো।", f: [{ q: 1, b1: 1, b2: 1, b3: 1 }, { o1: PILE.o1, o3: PILE.o3, o5: PILE.o5 }, { o2: PILE.o2, o4: PILE.o4 }] },
      { en: "Now each pile can be counted: tea 3, samosa 1, biryani 1.", bn: "এবার প্রতিটা ভাগ গোনা যায়: চা ৩, সমুচা ১, বিরিয়ানি ১।", f: [{ n1: 1 }, { n2: 1 }, { n3: 1 }] }
    ],
    tap: { en: "Your turn: tap a pile to add up its money.", bn: "এবার আপনি: একটা ভাগে চাপ দিয়ে মোট টাকা দেখুন।", on: {
      b1: { name: "Tea pile", en: "Tea was sold three times: 30 taka in all. That is SUM for one group.", bn: "চা তিনবার বিক্রি, মোট ৩০ টাকা। এটা এক ভাগের SUM।", f: [{ s1: 1 }] },
      b2: { name: "Samosa pile", en: "Samosa was sold once: 20 taka.", bn: "সমুচা একবার বিক্রি: ২০ টাকা।", f: [{ s2: 1 }] },
      b3: { name: "Biryani pile", en: "Only one sale, but it brought the most money: 150 taka.", bn: "মাত্র একবার বিক্রি, কিন্তু টাকা সবচেয়ে বেশি: ১৫০।", f: [{ s3: 1 }] }
    } }
  };
  // taps must reach the pile even when the finger lands on the food
  S[5] = {
    a: piles({ q0: sql("SELECT item, COUNT(*) FROM orders GROUP BY item;", 1), q1: sql("... GROUP BY item HAVING COUNT(*) > 1;"), q2: sql("... GROUP BY item HAVING COUNT(*) >= 1;"), q3: sql("... GROUP BY item HAVING COUNT(*) > 5;"),
      n1: ["text", 80, 246, { l: TEA3, ly: 0, fs: 16 }], n2: ["text", 200, 246, { l: SAM1, ly: 0, fs: 16 }], n3: ["text", 320, 246, { l: BIR1, ly: 0, fs: 16 }],
      B1: btn(80, 60, "more than 1", "১-এর বেশি", 54), B2: btn(200, 60, "1 or more", "১ বা বেশি", 54), B3: btn(320, 60, "more than 5", "৫-এর বেশি", 54),
      k: ["ok", 122, 160, X], none: ["say", 200, 120, off({ l: ["No pile is that big", "এত বড় ভাগ নেই"], bad: 1 })] }),
    steps: [
      { en: "The piles are ready: tea 3, samosa 1, biryani 1.", bn: "ভাগ তৈরি: চা ৩, সমুচা ১, বিরিয়ানি ১।", f: [all("n1 n2 n3", { s: 1.15 }), all("n1 n2 n3", { s: 1 })] },
      { en: "You say: show only piles with more than one. HAVING is a condition on the whole pile.", bn: "বললেন, \"যে ভাগে একটার বেশি, শুধু সেটা দেখাও।\" HAVING হলো পুরো ভাগের ওপর শর্ত।", f: [{ q0: 0, q1: 1 }, mix(all("o2 o4 n2 n3", .18), { k: 1 })] },
      { en: "Remember: WHERE picks single items before the piles are made. HAVING picks piles afterwards.", bn: "মনে রাখুন: WHERE বাছে ভাগ করার আগে, একটা একটা জিনিস। HAVING বাছে ভাগ করার পরে, পুরো ভাগ।", f: [{ k: { s: 1.3 } }, { k: { s: 1 } }] }
    ],
    tap: { en: "Your turn: tap a condition.", bn: "এবার আপনি: একটা শর্তে চাপ দিন।", on: {
      B1: { name: "more than 1", en: "Only tea passes, with 3 sales.", bn: "শুধু চা টিকল, ৩ বার বিক্রি।", f: [{ n1: { s: 1.2 } }, { n1: { s: 1 } }] },
      B2: { name: "1 or more", en: "Every pile has at least one, so all three pass.", bn: "সব ভাগেই অন্তত একটা আছে, তাই তিনটাই টিকল।", f: [mix(all("o2 o4 n2 n3", 1), { q1: 0, q2: 1, k: 0 })] },
      B3: { name: "more than 5", en: "No pile has more than 5, so the answer is empty. That is not an error.", bn: "কোনো ভাগেই ৫টার বেশি নেই, তাই উত্তর ফাঁকা। এটা ভুল নয়।", f: [mix(all("o1 o3 o5 n1", .18), { q1: 0, q3: 1, k: 0 }), { none: 1 }] }
    } }
  };
  S[5].steps[2].f.push({ B1: 1, B2: 1, B3: 1 });

  S[6] = {
    a: crowd({ q0: sql("SELECT city FROM customers;", 1), q1: sql("SELECT DISTINCT city FROM customers;"),
      d1: cell(60, 90, DHK, { w: 38, h: 14, c: "#ffe9b0" }), d2: cell(153, 90, SYL, { w: 38, h: 14, c: "#d6ecd9" }), d3: cell(246, 90, DHK, { w: 38, h: 14, c: "#ffe9b0" }), d4: cell(339, 90, KHU, { w: 38, h: 14, c: "#cfe0ee" }),
      dup: ["say", 230, 55, off({ l: ["Dhaka again!", "ঢাকা আবার!"], bad: 1 })], n4: ["say", 200, 242, off({ l: ["4 answers", "৪টা উত্তর"] })], n3: ["say", 200, 242, off({ l: ["3 answers", "৩টা উত্তর"], good: 1 })] }),
    steps: [
      { en: "\"Which cities do our customers come from?\" Each one holds up a card.", bn: "\"আমাদের ক্রেতারা কোন কোন শহরের?\" প্রত্যেকে একটা কার্ড তুললেন।", f: [all("d1 d2 d3 d4", { s: 1.12 }), mix(all("d1 d2 d3 d4", { s: 1 }), { n4: 1 })] },
      { en: "Dhaka was said twice. We need it only once.", bn: "ঢাকা দুবার বলা হলো। একবার বললেই তো চলে।", f: [{ dup: 1, d1: { s: 1.15 }, d3: { s: 1.15 } }] },
      { en: "DISTINCT merges repeats. Three cities remain.", bn: "DISTINCT একই উত্তর মিলিয়ে একটা করে দেয়। থাকল তিনটা শহর।", f: [{ q0: 0, q1: 1, dup: 0, n4: 0 }, { d3: { x: 60, s: 1 }, d1: { s: 1 } }, { d3: 0, n3: 1 }] }
    ],
    tap: { en: "Your turn: tap a person to see whose card is counted.", bn: "এবার আপনি: একজনকে চাপ দিয়ে দেখুন কার কার্ড ধরা হলো।", on: {
      K: { name: "Karim", en: "Dhaka is on the list, once.", bn: "ঢাকা তালিকায় আছে, একবার।", f: [{ d1: { s: 1.2 } }, { d1: { s: 1 } }] },
      R: { name: "Rina", en: "Sylhet is on the list, once.", bn: "সিলেট তালিকায় আছে, একবার।", f: [{ d2: { s: 1.2 } }, { d2: { s: 1 } }] },
      S: { name: "Salma", en: "Salma is from Dhaka too, so her card joins the Dhaka card that is already there.", bn: "সালমাও ঢাকার, তাই তাঁর কার্ড আগের ঢাকা কার্ডের সঙ্গেই মিশে গেল।", f: [{ d3: { x: 246, o: 1 }, n3: 0 }, { d3: { x: 60 } }, { d3: 0, n3: 1 }] },
      J: { name: "Jamal", en: "Khulna is on the list, once.", bn: "খুলনা তালিকায় আছে, একবার।", f: [{ d4: { s: 1.2 } }, { d4: { s: 1 } }] }
    } }
  };

  S[7] = {
    a: crowd({ q1: sql("... ORDER BY id LIMIT 2;"), q2: sql("... ORDER BY id LIMIT 2 OFFSET 2;"),
      w: ["glow", 107, 165, off({ w: 92, h: 66, c: "#ffe9b0" })], p1: btn(120, 62, "Page 1", "পাতা ১", 44), p2: btn(280, 62, "Page 2", "পাতা ২", 44),
      sk: ["say", 107, 95, off({ l: ["Skip these two", "এই দুজন বাদ"], bad: 1 })], ta: ["say", 293, 95, off({ l: ["Show these two", "এই দুজন দেখাও"], good: 1 })], tb: ["say", 107, 95, off({ l: ["Show these two", "এই দুজন দেখাও"], good: 1 })] }),
    steps: [
      { en: "Four customers, but the screen has room for only two at a time.", bn: "ক্রেতা চারজন, কিন্তু স্ক্রিনে একসঙ্গে জায়গা মাত্র দুজনের।", f: [{ w: .8 }] },
      { en: "LIMIT 2 means: show only two. This is page 1.", bn: "LIMIT 2 মানে শুধু দুজন দেখাও। এটা প্রথম পাতা।", f: [{ q1: 1, S: .25, J: .25 }, { tb: 1 }] },
      { en: "OFFSET 2 means: skip two first, and then show. This is page 2.", bn: "OFFSET 2 মানে আগে দুজন বাদ দাও, তারপর দেখাও। এটা দ্বিতীয় পাতা।", f: [{ q1: 0, q2: 1, tb: 0, sk: 1, K: .25, R: .25 }, { w: { x: 293 }, S: 1, J: 1 }, { ta: 1 }] }
    ],
    tap: { en: "Your turn: turn the pages.", bn: "এবার আপনি: পাতা উল্টান।", on: {
      p1: { name: "Page 1", en: "Page 1: skip nobody, show two. Karim and Rina.", bn: "পাতা ১: কেউ বাদ নয়, দুজন দেখাও। করিম আর রিনা।", f: [{ q2: 0, q1: 1, sk: 0, ta: 0, w: { x: 107 }, K: 1, R: 1, S: .25, J: .25 }, { tb: 1 }] },
      p2: { name: "Page 2", en: "Page 2: skip two, show two. Salma and Jamal.", bn: "পাতা ২: দুজন বাদ, দুজন দেখাও। সালমা আর জামাল।", f: [{ w: { s: 1.05 } }, { w: { s: 1 } }] }
    } }
  };
  S[7].steps[2].f.push({ p1: 1, p2: 1 });
  (function () { var a = S[7].a, o = { w: a.w }; for (var k in a) if (k !== "w") o[k] = a[k]; S[7].a = o; })();   // the window goes behind the people

  // two lists side by side, joined by threads
  function lists(a) {
    var py = [60, 110, 160, 210], fy = [58, 96, 134, 172, 210], own = [0, 0, 1, 2, 2], food = ["tea", "samosa", "tea", "biryani", "tea"];
    own.forEach(function (o, i) { a["w" + (i + 1)] = ["wire", 135, py[o], { dx: 145, dy: fy[i] - py[o], c: [B, R, V][o], w: 3, o: 0 }]; });
    [["K", "man", B], ["R", "woman", R], ["S", "woman", V], ["J", "man", G]].forEach(function (p, i) { a[p[0]] = [p[1], 45, py[i], { s: .58, c: p[2] }]; a["n" + p[0]] = ["text", 100, py[i] + 5, { l: names[i], ly: 0, fs: 15 }]; });
    food.forEach(function (f, i) { a["o" + (i + 1)] = [f, 310, fy[i], { s: .8 }]; });
    return a;
  }
  S[8] = {
    a: lists({ q: sql("customers INNER JOIN orders ON customer_id = customers.id"), t1: ["text", 75, 252, { l: ["Customers", "ক্রেতার খাতা"], ly: 0, fs: 14 }], t2: ["text", 310, 252, { l: ["Orders", "অর্ডারের খাতা"], ly: 0, fs: 14 }],
      no: ["say", 205, 222, off({ l: ["No match, left out", "মিল নেই, তাই বাদ"], bad: 1 })] }),
    steps: [
      { en: "Two notebooks: one has the customers, the other has what was ordered.", bn: "দুটো খাতা: একটায় ক্রেতা, আরেকটায় কী কেনা হয়েছে।", f: [{ t1: { s: 1.15 } }, { t1: { s: 1 }, t2: { s: 1.15 } }, { t2: { s: 1 } }] },
      { en: "JOIN ties each order to its customer, as if with thread.", bn: "JOIN প্রতিটা অর্ডারকে তার ক্রেতার সঙ্গে সুতা দিয়ে বেঁধে দেয়।", f: [{ q: 1, w1: 1, w2: 1 }, { w3: 1 }, { w4: 1, w5: 1 }] },
      { en: "Jamal has no thread. INNER JOIN keeps only those found in both notebooks, so he is left out.", bn: "জামালের কোনো সুতা নেই। INNER JOIN রাখে শুধু দুই খাতাতেই যাঁরা আছেন, তাই তিনি বাদ।", f: [{ J: { s: .7 } }, { J: { s: .58, o: .25 }, nJ: .25, no: 1 }] }
    ],
    tap: { en: "Your turn: tap a person to see what they bought.", bn: "এবার আপনি: একজনকে চাপ দিয়ে দেখুন তিনি কী কিনেছেন।", on: {
      K: { name: "Karim", en: "Karim bought tea and a samosa, so he appears on two lines.", bn: "করিম কিনেছেন চা আর সমুচা, তাই তাঁর নাম আসবে দুই লাইনে।", f: [mix(all("w3 w4 w5 o3 o4 o5", .12), { no: 0, o1: { s: 1 }, o2: { s: 1 } })] },
      R: { name: "Rina", en: "Rina bought one tea: one line.", bn: "রিনা কিনেছেন একটা চা: এক লাইন।", f: [mix(all("w1 w2 w4 w5 o1 o2 o4 o5", .12), { no: 0, o3: { s: 1 } })] },
      S: { name: "Salma", en: "Salma bought biryani and tea: two lines.", bn: "সালমা কিনেছেন বিরিয়ানি আর চা: দুই লাইন।", f: [mix(all("w1 w2 w3 o1 o2 o3", .12), { no: 0, o4: { s: 1 }, o5: { s: 1 } })] },
      J: { name: "Jamal", en: "Jamal bought nothing, so INNER JOIN does not show him.", bn: "জামাল কিছু কেনেননি, তাই INNER JOIN তাঁকে দেখায় না।", f: [mix(all("w1 w2 w3 w4 w5 o1 o2 o3 o4 o5", .12))] }
    } }
  };

  S[9] = {
    a: lists({ q1: sql("customers LEFT JOIN orders ON customer_id = customers.id"), q2: sql("LEFT JOIN orders ... WHERE orders.id IS NULL;"),
      wJ: ["wire", 135, 210, off({ dx: 80, dy: 22, c: G, d: 1 })], nul: ["glow", 252, 236, off({ w: 34, h: 13, c: "#fff", l: ["NULL", "NULL"], ly: 5 })],
      gift: ["gift", 180, 180, X], say: ["say", 190, 140, off({ l: ["10% off for you!", "আপনার জন্য ছাড়!"], good: 1 })] }),
    steps: [
      { en: "The same two notebooks, already tied with thread. Jamal still has none.", bn: "সেই দুটো খাতা, সুতা দিয়ে বাঁধা। জামালের এখনো কোনো সুতা নেই।", f: [all("w1 w2 w3 w4 w5", 1), { J: { s: .7 } }, { J: { s: .58 } }] },
      { en: "LEFT JOIN keeps everyone from the first notebook. Jamal stays, with an empty box called NULL.", bn: "LEFT JOIN প্রথম খাতার সবাইকে রাখে। জামালও থাকলেন, পাশে ফাঁকা ঘর, যার নাম NULL।", f: [{ q1: 1 }, { wJ: 1, nul: 1 }] },
      { en: "So it is easy to find who has never bought anything: look for NULL.", bn: "তাই কে এখনো কিছু কেনেননি তা বের করা সহজ: NULL খুঁজলেই হলো।", f: [{ q1: 0, q2: 1 }, all("K R S nK nR nS w1 w2 w3 w4 w5 o1 o2 o3 o4 o5", .15)] }
    ],
    tap: { en: "Your turn: tap Jamal to send him an offer, or tap Karim to see why he is not in this answer.", bn: "এবার আপনি: জামালকে চাপ দিয়ে ছাড়ের খবর পাঠান, বা করিমকে চাপ দিয়ে দেখুন তিনি কেন নেই।", on: {
      J: { name: "Jamal", en: "He has never ordered, so the shop sends him an offer. Real shops use LEFT JOIN this way.", bn: "তিনি কখনো কেনেননি, তাই দোকান ছাড় পাঠাল। আসল দোকানও LEFT JOIN এভাবে কাজে লাগায়।", f: [{ gift: 1 }, { gift: [150, 200] }, { say: 1 }] },
      K: { name: "Karim", en: "Karim has two orders, so his box is not empty and this search leaves him out.", bn: "করিমের দুটো অর্ডার আছে, ঘর ফাঁকা নয়। তাই এই খোঁজায় তিনি নেই।", f: [{ K: 1, nK: 1, w1: 1, w2: 1, o1: 1, o2: 1 }] }
    } }
  };

  S[10] = {
    a: sales({ q0: sql("SELECT * FROM orders;", 1), qc: sql("SELECT COUNT(*) FROM orders;"), qs: sql("SELECT SUM(price) FROM orders;"), qa: sql("SELECT AVG(price) FROM orders;"),
      Bc: btn(75, 245, "COUNT", "COUNT", 46), Bs: btn(200, 245, "SUM", "SUM", 46), Ba: btn(325, 245, "AVG", "AVG", 46),
      rc: ["say", 200, 80, off({ l: ["5 sales", "৫টা বিক্রি"], good: 1 })], rs: ["say", 200, 80, off({ l: ["10+20+10+150+10 = 200", "১০+২০+১০+১৫০+১০ = ২০০"], good: 1 })], ra: ["say", 200, 80, off({ l: ["200 ÷ 5 = 40 each", "২০০ ÷ ৫ = গড়ে ৪০"], good: 1 })] }),
    steps: [
      { en: "Closing time. Five sales are written in the notebook, with their prices.", bn: "দোকান বন্ধের সময়। খাতায় পাঁচটা বিক্রি আর তাদের দাম।", f: [all("o1 o2 o3 o4 o5", { s: 1.12 }), all("o1 o2 o3 o4 o5", { s: 1 })] },
      { en: "COUNT asks: how many sales? Five.", bn: "COUNT জিজ্ঞেস করে: কয়টা বিক্রি? পাঁচটা।", f: [{ q0: 0, qc: 1 }, { o1: { y: 140 }, _w: 350 }, { o2: { y: 140 }, _w: 350 }, { o3: { y: 140 }, _w: 350 }, { o4: { y: 140 }, _w: 350 }, { o5: { y: 140 }, _w: 500 }, { rc: 1 }] },
      { en: "SUM adds the prices: 200 taka in all.", bn: "SUM সব দাম যোগ করে: মোট ২০০ টাকা।", f: [mix(all("o1 o2 o3 o4 o5", { y: 150 }), { qc: 0, rc: 0, qs: 1 }), all("p1 p2 p3 p4 p5", { s: 1.15 }), mix(all("p1 p2 p3 p4 p5", { s: 1 }), { rs: 1 })] },
      { en: "AVG shares the total equally: 40 taka per sale. Biryani alone pulled it up, because most sales were 10 or 20.", bn: "AVG মোট টাকা সমান ভাগ করে: প্রতি বিক্রিতে গড়ে ৪০। একা বিরিয়ানিই গড় বাড়িয়েছে, বেশিরভাগ বিক্রি তো ১০ বা ২০ টাকার।", f: [{ qs: 0, rs: 0, qa: 1 }, { ra: 1 }, { Bc: 1, Bs: 1, Ba: 1 }] }
    ],
    tap: { en: "Your turn: tap COUNT, SUM or AVG. Or tap the biryani to see the average without it.", bn: "এবার আপনি: COUNT, SUM বা AVG-এ চাপ দিন। বা বিরিয়ানিতে চাপ দিয়ে দেখুন ওটা ছাড়া গড় কত।", on: {
      Bc: { name: "COUNT", en: "How many? 5.", bn: "কয়টা? ৫টা।", f: [{ qa: 0, ra: 0, qc: 1 }, { rc: 1 }] },
      Bs: { name: "SUM", en: "How much in total? 200 taka.", bn: "মোট কত? ২০০ টাকা।", f: [{ qa: 0, ra: 0, qs: 1 }, { rs: 1 }] },
      Ba: { name: "AVG", en: "How much per sale on average? 40 taka.", bn: "গড়ে কত? ৪০ টাকা।", f: [{ ra: { s: 1.1 } }, { ra: { s: 1 } }] },
      o4: { name: "Biryani", en: "Without the biryani: 50 ÷ 4 = 12.5 taka. One big number can change an average a lot.", bn: "বিরিয়ানি বাদ দিলে ৫০ ÷ ৪ = ১২.৫ টাকা। একটা বড় সংখ্যাই গড় অনেক বদলে দেয়।", f: [{ o4: .15, p4: .15, ra: 0 }, { rx: 1 }] }
    } }
  };
  [T10, T20, T10, T150, T10].forEach(function (l, i) { S[10].a["p" + (i + 1)] = ["text", 55 + i * 72.5, 195, { l: l, ly: 0, fs: 14 }]; });
  S[10].a.rx = ["say", 200, 80, off({ l: ["50 ÷ 4 = 12.5", "৫০ ÷ ৪ = ১২.৫"] })];

  S[11] = {
    a: { q: sql("CASE WHEN price >= 100 THEN 'costly' ELSE 'cheap' END", 1), g: ["guard", 200, 175, {}], rule: ["say", 200, 105, { l: ["100 or more?", "১০০ বা বেশি?"] }],
      b1: ["glow", 335, 95, { w: 58, h: 44, c: "#f7d3cb" }], b2: ["glow", 335, 200, { w: 58, h: 44, c: "#d6ecd9" }], t1: ["text", 335, 68, { l: ["costly", "দামি"], ly: 0, fs: 16 }], t2: ["text", 335, 173, { l: ["cheap", "সস্তা"], ly: 0, fs: 16 }],
      b: ["biryani", 50, 80, { l: T150, ly: 32 }], t: ["tea", 50, 145, { l: T10, ly: 32 }], s: ["samosa", 50, 210, { l: T20, ly: 32 }],
      yes: ["say", 200, 65, off({ l: ["Yes!", "হ্যাঁ!"], good: 1 })], no: ["say", 200, 65, off({ l: ["No", "না"], bad: 1 })] },
    steps: [
      { en: "A man checks each food at the gate. His one question: is the price 100 or more?", bn: "গেটে একজন প্রতিটা খাবার দেখেন। একটাই প্রশ্ন: দাম কি ১০০ বা বেশি?", f: [{ rule: { s: 1.12 } }, { rule: { s: 1 } }] },
      { en: "Biryani costs 150. Yes, so it goes to \"costly\".", bn: "বিরিয়ানি ১৫০ টাকা। হ্যাঁ, তাই গেল \"দামি\" ঘরে।", f: [{ b: [135, 165] }, { yes: 1 }, { b: [335, 95] }] },
      { en: "Tea costs 10. No, so it goes to \"cheap\". That is CASE WHEN: if this, then that, otherwise something else.", bn: "চা ১০ টাকা। না, তাই গেল \"সস্তা\" ঘরে। এটাই CASE WHEN: যদি এটা হয় তবে ওটা, নইলে অন্যটা।", f: [{ yes: 0, t: [135, 165] }, { no: 1 }, { t: [312, 200] }] }
    ],
    tap: { en: "Your turn: where will the samosa go? Tap the box you think is right.", bn: "এবার আপনি: সমুচা কোন ঘরে যাবে? যে ঘর ঠিক মনে হয়, তাতে চাপ দিন।", on: {
      b1: { name: "Costly box", en: "Not this one. 20 is less than 100, so the samosa is cheap.", bn: "এটা নয়। ২০ তো ১০০-র কম, তাই সমুচা সস্তা।", f: [{ no: 0, s: [135, 165] }, { no: 1 }, { s: [365, 200] }] },
      b2: { name: "Cheap box", en: "Right! 20 is less than 100, so it goes to \"cheap\".", bn: "ঠিক! ২০ তো ১০০-র কম, তাই \"সস্তা\" ঘরে।", f: [{ no: 0, s: [135, 165] }, { no: 1 }, { s: [365, 200] }] }
    } }
  };

  S[12] = {
    a: { cook: ["cook", 50, 185, {}], bw: ["bowl", 140, 195, X], pot: ["pot", 280, 198, { s: 1.3 }], lab: ["text", 140, 232, off({ l: ["Spice paste", "বাটা মসলা"], ly: 0, fs: 14 })], yum: ["say", 280, 115, off({ l: ["Ready!", "রান্না তৈরি!"], good: 1 })],
      q1: sql("WITH spending AS ( ... SUM(price) ... )"), q2: sql("SELECT ... FROM spending WHERE total > 50;"),
      box: ["glow", 200, 140, off({ w: 140, h: 78, c: "#fff8e6" })], bn: ["text", 200, 82, off({ l: ["Bowl named \"spending\"", "বাটির নাম \"spending\""], ly: 0, fs: 15 })],
      r1: cell(200, 115, ["Karim: 30", "করিম: ৩০"], { w: 80, h: 15, o: 0 }), r2: cell(200, 152, ["Rina: 10", "রিনা: ১০"], { w: 80, h: 15, o: 0 }), r3: cell(200, 189, ["Salma: 160", "সালমা: ১৬০"], { w: 80, h: 15, o: 0 }),
      k: ["ok", 310, 189, X], n1: ["no", 310, 115, X], n2: ["no", 310, 152, X] },
    steps: [
      { en: "Cooking curry. First the cook grinds the spices and puts the paste in a bowl.", bn: "তরকারি রান্না। আগে মসলা বেটে একটা বাটিতে রাখা হলো।", f: [{ bw: 1, lab: 1 }] },
      { en: "Then the bowl goes into the pot. A small step first, then the big step.", bn: "তারপর বাটির মসলা গেল হাঁড়িতে। আগে ছোট কাজ, পরে বড় কাজ।", f: [{ bw: [280, 150], lab: 0 }, { bw: 0, yum: 1 }] },
      { en: "WITH does the same. First we work out how much each person spent, and name that bowl \"spending\".", bn: "WITH-ও তাই করে। আগে বের করি কে মোট কত খরচ করেছেন, আর সেই বাটির নাম দিই \"spending\"।", f: [{ cook: 0, pot: 0, yum: 0 }, { q1: 1, box: 1, bn: 1 }, { r1: 1 }, { r2: 1 }, { r3: 1 }] },
      { en: "Then we ask the bowl: who spent more than 50? Only Salma.", bn: "তারপর সেই বাটিকে জিজ্ঞেস করি: কে ৫০ টাকার বেশি খরচ করেছেন? শুধু সালমা।", f: [{ q1: 0, q2: 1 }, { n1: 1, r1: .3 }, { n2: 1, r2: .3 }, { k: 1, r3: { s: 1.08 } }] }
    ],
    tap: { en: "Your turn: tap a person to see how their total was made.", bn: "এবার আপনি: একজনকে চাপ দিয়ে দেখুন মোটটা কীভাবে হলো।", on: {
      r1: { name: "Karim's total", en: "Karim: tea 10 + samosa 20 = 30. Not more than 50.", bn: "করিম: চা ১০ + সমুচা ২০ = ৩০। ৫০-এর বেশি নয়।", f: [{ r1: { o: 1, s: 1.08 } }] },
      r2: { name: "Rina's total", en: "Rina: only one tea = 10. Not more than 50.", bn: "রিনা: শুধু একটা চা = ১০। ৫০-এর বেশি নয়।", f: [{ r2: { o: 1, s: 1.08 } }] },
      r3: { name: "Salma's total", en: "Salma: biryani 150 + tea 10 = 160. More than 50!", bn: "সালমা: বিরিয়ানি ১৫০ + চা ১০ = ১৬০। ৫০-এর বেশি!", f: [{ k: { s: 1.3 } }, { k: { s: 1 } }] }
    } }
  };

  S[13] = {
    a: { q0: sql("ROW_NUMBER() OVER (ORDER BY price DESC)"), q1: sql("OVER (PARTITION BY customer_id ORDER BY price DESC)"),
      z1: ["glow", 75, 155, off({ w: 64, h: 78, c: "#dfeaf3" })], z2: ["glow", 200, 155, off({ w: 50, h: 78, c: "#f7dfdc" })], z3: ["glow", 325, 155, off({ w: 64, h: 78, c: "#e8def3" })],
      k: ["text", 75, 98, off({ l: KAR, ly: 0, fs: 16 })], r: ["text", 200, 98, off({ l: RIN, ly: 0, fs: 16 })], s: ["text", 325, 98, off({ l: SAL, ly: 0, fs: 16 })],
      o4: ["biryani", 50, 185, { l: ["150", "১৫০"], ly: 34 }], o2: ["samosa", 125, 185, { l: ["20", "২০"], ly: 34 }], o1: ["tea", 200, 185, { l: ["10", "১০"], ly: 34 }], o3: ["tea", 275, 185, { l: ["10", "১০"], ly: 34 }], o5: ["tea", 350, 185, { l: ["10", "১০"], ly: 34 }],
      B0: btn(105, 55, "One big race", "সবাই মিলে এক দৌড়", 76), B1: btn(295, 55, "One race each", "প্রত্যেকের আলাদা", 76) },
    steps: [
      { en: "Five orders. We want to give each one a place: 1st, 2nd, 3rd.", bn: "পাঁচটা অর্ডার। প্রতিটাকে স্থান দিতে চাই: প্রথম, দ্বিতীয়, তৃতীয়।", f: [all("o1 o2 o3 o4 o5", { s: 1.12 }), all("o1 o2 o3 o4 o5", { s: 1 })] },
      { en: "ROW_NUMBER with ORDER BY price DESC numbers them 1 to 5, the costliest first.", bn: "ROW_NUMBER আর ORDER BY price DESC দিলে ১ থেকে ৫ নম্বর পড়ে, সবচেয়ে দামি আগে।", f: [{ q0: 1 }, { m41: 1 }, { m22: 1 }, { m13: 1 }, { m34: 1 }, { m55: 1 }] },
      { en: "Now PARTITION BY customer. Each customer gets a separate race, and counting starts again from 1.", bn: "এবার PARTITION BY ক্রেতা। প্রত্যেক ক্রেতার আলাদা দৌড়, আর গোনা আবার ১ থেকে শুরু।", f: [{ q0: 0, q1: 1, m41: 0, m22: 0, m13: 0, m34: 0, m55: 0 }, { z1: 1, z2: 1, z3: 1, k: 1, r: 1, s: 1, o2: [47, 185], o1: [103, 185], o3: [200, 185], o4: [297, 185], o5: [353, 185] }, { x21: 1, x31: 1, x41: 1 }, { x12: 1, x52: 1 }, { B0: 1, B1: 1 }] }
    ],
    tap: { en: "Your turn: tap to switch between one big race and one race each.", bn: "এবার আপনি: চাপ দিয়ে দুই রকম দৌড় মিলিয়ে দেখুন।", on: {
      B0: { name: "One big race", en: "Without PARTITION BY there is only one first place: the biryani.", bn: "PARTITION BY না থাকলে প্রথম হয় একজনই: বিরিয়ানি।", f: [mix(all("z1 z2 z3 k r s x21 x31 x41 x12 x52", 0), { q1: 0, q0: 1, o4: [50, 185], o2: [125, 185], o1: [200, 185], o3: [275, 185], o5: [350, 185] }), all("m41 m22 m13 m34 m55", 1)] },
      B1: { name: "One race each", en: "With PARTITION BY every customer has a first place. Keep only number 1 and you get each person's costliest order.", bn: "PARTITION BY থাকলে প্রত্যেকের একটা করে প্রথম। শুধু ১ নম্বর রাখলেই পাবেন কার সবচেয়ে দামি কেনা কোনটা।", f: [all("o1 o5 x12 x52", .2), all("x21 x31 x41", { s: 1.15 })] }
    } }
  };
  [["m41", 50, 1], ["m22", 125, 2], ["m13", 200, 3], ["m34", 275, 4], ["m55", 350, 5], ["x21", 47, 1], ["x12", 103, 2], ["x31", 200, 1], ["x41", 297, 1], ["x52", 353, 2]].forEach(function (m) {
    S[13].a[m[0]] = ["medal", m[1], 138, off({ c: m[2] === 1 ? "#f0c14b" : "#cdd6df", l: ["" + m[2], "০১২৩৪৫"[m[2]]], ly: 8 })];
  });

  S[14] = {
    a: notebook({ m: ["woman", -40, 190, { c: O, s: .95, l: ["Mina", "মিনা"] }], f: ["man", -40, 190, { c: "#39485a", s: .95, l: ["Rafi", "রাফি"] }], hi: ["say", 75, 118, off({ l: ["I'm new here!", "আমি নতুন!"] })],
      q: sql("INSERT INTO customers VALUES (5, 'Mina', 'Bogura');"), q6: sql("INSERT INTO customers VALUES (6, 'Rafi', 'Bogura');"), n5: cell(195, 206, ["Mina", "মিনা"], { o: 0, c: "#d6ecd9" }), c5: cell(315, 206, ["Bogura", "বগুড়া"], { o: 0, c: "#d6ecd9" }),
      n6: cell(195, 232, ["Rafi", "রাফি"], { o: 0, c: "#d6ecd9" }), c6: cell(315, 232, ["Bogura", "বগুড়া"], { o: 0, c: "#d6ecd9" }), pen: ["pen", 120, 200, X], err: ["say", 255, 238, off({ l: ["Number 5 is already used!", "৫ নম্বর তো আগেই আছে!"], bad: 1 })] }),
    steps: [
      { en: "A new customer comes to the shop: Mina, from Bogura.", bn: "দোকানে নতুন ক্রেতা এলেন: মিনা, বাড়ি বগুড়া।", f: [{ m: [70, 190] }, { hi: 1 }] },
      { en: "INSERT writes her on the next empty line.", bn: "INSERT পরের ফাঁকা লাইনে তাঁর নাম লিখে দেয়।", f: [{ hi: 0, q: 1 }, { pen: { o: 1, x: 180, y: 195 } }, { n5: 1, pen: [300, 195] }, { c5: 1, pen: [365, 195] }, { pen: 0 }] },
      { en: "The four old lines did not change. When you press \"Sign up\" in an app, this is what happens.", bn: "আগের চারটা লাইন যেমন ছিল তেমনই আছে। অ্যাপে \"সাইন আপ\" চাপলে ঠিক এটাই হয়।", f: [{ n5: { s: 1.1 }, c5: { s: 1.1 } }, { n5: { s: 1 }, c5: { s: 1 }, f: [30, 190], m: [90, 190] }] }
    ],
    tap: { en: "Your turn: tap Rafi to add him, or tap Mina to add her a second time with the same number.", bn: "এবার আপনি: রাফিকে চাপ দিয়ে যোগ করুন, বা মিনাকে চাপ দিয়ে একই নম্বরে আবার যোগ করে দেখুন।", on: {
      f: { name: "Rafi", en: "Rafi gets the next line, number 6.", bn: "রাফি পেলেন পরের লাইন, ৬ নম্বর।", f: [{ q: 0, q6: 1 }, { n6: 1, c6: 1 }] },
      m: { name: "Mina again", en: "Refused. Each customer needs their own number, called a primary key, so number 5 can't be used twice.", bn: "নেওয়া হলো না। প্রত্যেক ক্রেতার আলাদা নম্বর লাগে, একে বলে প্রাইমারি কি। ৫ নম্বর দুবার চলবে না।", f: [{ err: 1 }, { n5: { s: 1.12 } }, { n5: { s: 1 } }] }
    } }
  };

  S[15] = {
    a: notebook({ r: ["woman", 60, 190, { c: R, l: RIN }], hi: ["say", 72, 118, off({ l: ["I moved to Dhaka", "আমি এখন ঢাকায়"] })], q1: sql("UPDATE customers SET city = 'Dhaka' WHERE name = 'Rina';"), q2: sql("UPDATE customers SET city = 'Dhaka';"),
      d1: cell(315, 86, DHK, { o: 0, c: "#d6ecd9" }), d2: cell(315, 116, DHK, { o: 0, c: "#d6ecd9" }), d3: cell(315, 146, DHK, { o: 0, c: "#d6ecd9" }), d4: cell(315, 176, DHK, { o: 0, c: "#f7d3cb" }),
      pen: ["pen", 375, 60, X], g: btn(190, 212, "With WHERE", "WHERE দিয়ে", 58), b: btn(320, 212, "Forget WHERE", "WHERE ভুলে", 60), oh: ["say", 200, 250, off({ l: ["Oh no! Jamal is not from Dhaka", "হায় হায়! জামাল তো ঢাকার না"], bad: 1 })] }),
    steps: [
      { en: "Rina moved from Sylhet to Dhaka. Her line in the notebook is now wrong.", bn: "রিনা সিলেট থেকে ঢাকায় এসেছেন। খাতায় তাঁর লাইনটা এখন ভুল।", f: [{ hi: 1 }, { c2: { s: 1.12 } }, { c2: { s: 1 } }] },
      { en: "UPDATE changes it. WHERE name = 'Rina' says: touch only her line.", bn: "UPDATE সেটা বদলায়। WHERE name = 'Rina' বলে দেয়: শুধু তাঁর লাইনে হাত দাও।", f: [{ q1: 1, hi: 0 }, { n2: { s: 1.12 }, pen: { o: 1, x: 340, y: 105 } }, { c2: 0, d2: 1 }, { pen: 0, n2: { s: 1 } }] },
      { en: "One line changed, and the others are as before.", bn: "একটা লাইন বদলাল, বাকিগুলো আগের মতোই।", f: [{ g: 1, b: 1 }] }
    ],
    tap: { en: "Your turn: what happens if you forget WHERE? Tap and see.", bn: "এবার আপনি: WHERE ভুলে গেলে কী হয়? চাপ দিয়ে দেখুন।", on: {
      g: { name: "With WHERE", en: "Safe: only Rina's line changes.", bn: "নিরাপদ: শুধু রিনার লাইন বদলায়।", f: [{ c2: 1, d2: 0 }, { c2: 0, d2: { o: 1, s: 1.12 } }, { d2: { s: 1 } }] },
      b: { name: "Forget WHERE", en: "Every line became Dhaka, even Jamal's! Always check for WHERE before you run an UPDATE.", bn: "সব লাইন ঢাকা হয়ে গেল, জামালেরটাও! UPDATE চালানোর আগে সবসময় দেখুন WHERE আছে কি না।", f: [{ q1: 0, q2: 1 }, all("c1 c3 c4", 0), all("d1 d3 d4", 1), { d4: { s: 1.15 }, oh: 1 }] }
    } }
  };

  S[16] = {
    a: notebook({ boy: ["man", 60, 190, { c: O, s: .9 }], q1: sql("DELETE FROM customers WHERE name = 'Jamal';"), q2: sql("DELETE FROM customers;"), x4: ["wire", 140, 176, off({ dx: 230, dy: 0, c: "#b0312a", w: 4 })],
      say: ["say", 72, 118, off({ l: ["Jamal can't come", "জামাল আসবেন না"] })], b: btn(255, 222, "Forget WHERE", "WHERE ভুলে গেলে", 70), em: ["say", 255, 140, off({ l: ["Empty, but the notebook stays", "ফাঁকা, কিন্তু খাতা আছে"], bad: 1 })] }),
    steps: [
      { en: "Jamal will not come any more. His line must go.", bn: "জামাল আর আসবেন না। তাঁর লাইনটা বাদ দিতে হবে।", f: [{ say: 1 }, { n4: { s: 1.12 } }, { n4: { s: 1 } }] },
      { en: "DELETE with WHERE crosses out only his line.", bn: "DELETE আর WHERE মিলে শুধু তাঁর লাইনটা কেটে দিল।", f: [{ say: 0, q1: 1 }, { x4: 1 }, { n4: 0, c4: 0, x4: 0 }] },
      { en: "Three customers are left, and the notebook with its columns is still there.", bn: "তিনজন ক্রেতা রইলেন, আর খাতাটা তার ঘরগুলোসহ আগের মতোই আছে।", f: [{ h1: { s: 1.1 }, h2: { s: 1.1 } }, { h1: { s: 1 }, h2: { s: 1 } }, { b: 1 }] }
    ],
    tap: { en: "Your turn: tap a name to delete that line, or tap the button to forget WHERE.", bn: "এবার আপনি: একটা নামে চাপ দিয়ে লাইনটা মুছুন, বা বোতামে চাপ দিয়ে WHERE ভুলে যান।", on: {
      b: { name: "Forget WHERE", en: "All the lines are gone! DELETE without WHERE empties the whole table.", bn: "সব লাইন শেষ! WHERE ছাড়া DELETE পুরো খাতা খালি করে দেয়।", f: [{ q1: 0, q2: 1 }, all("n1 n2 n3 c1 c2 c3", 0), { em: 1 }] }
    } }
  };
  [["n1", "c1", "Karim's", "করিমের"], ["n2", "c2", "Rina's", "রিনার"], ["n3", "c3", "Salma's", "সালমার"]].forEach(function (n) { var f = { q1: 0 }; f[n[0]] = 0; f[n[1]] = 0; S[16].tap.on[n[0]] = { name: n[2] + " line", en: "Only " + n[2] + " line is gone. The other lines are safe.", bn: "শুধু " + n[3] + " লাইনটা গেল। বাকি লাইন ঠিক আছে।", f: [f] }; });

  S[17] = {
    a: { q: sql("CREATE TABLE suppliers (id, name NOT NULL, phone);"), pg: ["glow", 250, 145, { w: 138, h: 88, c: "#fffdf6" }], me: ["woman", 60, 190, { c: G }], pen: ["pen", 150, 80, X],
      l0: ["wire", 116, 98, off({ dx: 268, dy: 0, c: B })], l1: ["wire", 180, 62, off({ dx: 0, dy: 165, c: B })], l2: ["wire", 285, 62, off({ dx: 0, dy: 165, c: B })],
      h1: ["text", 148, 86, off({ l: ["No.", "নম্বর"], ly: 0, fs: 15 })], h2: ["text", 232, 86, off({ l: ["Name", "নাম"], ly: 0, fs: 15 })], h3: ["text", 335, 86, off({ l: ["Phone", "ফোন"], ly: 0, fs: 15 })],
      a1: ["text", 148, 125, off({ l: ["1", "১"], ly: 0, fs: 15 })], a2: ["text", 232, 125, off({ l: ["Tea Garden", "চা বাগান"], ly: 0, fs: 14 })], a3: ["text", 335, 125, off({ l: ["01700", "০১৭০০"], ly: 0, fs: 15 })],
      b1: ["text", 148, 155, off({ l: ["2", "২"], ly: 0, fs: 15 })], b2: ["text", 232, 155, off({ l: ["Milk Uncle", "দুধওয়ালা"], ly: 0, fs: 14 })], b3: ["text", 335, 155, off({ l: ["empty", "ফাঁকা"], ly: 0, fs: 14 })],
      g: btn(120, 250, "Name, no phone", "নাম আছে, ফোন নেই", 78), n: btn(290, 250, "Phone, no name", "ফোন আছে, নাম নেই", 78), er: ["say", 250, 190, off({ l: ["Name can't be empty!", "নামের ঘর ফাঁকা চলবে না!"], bad: 1 })], ok: ["ok", 372, 150, X] },
    steps: [
      { en: "The shop buys tea leaves from several sellers. We need a new page for them.", bn: "দোকান কয়েকজনের কাছ থেকে চা-পাতা কেনে। তাঁদের জন্য একটা নতুন পাতা লাগবে।", f: [{ pg: { s: 1.04 } }, { pg: { s: 1 } }] },
      { en: "CREATE TABLE draws the lines and names each column.", bn: "CREATE TABLE দাগ টেনে ঘর বানায়, আর প্রতিটা ঘরের নাম দেয়।", f: [{ q: 1, pen: 1 }, { l0: 1, pen: [380, 95] }, { l1: 1, pen: [185, 215] }, { l2: 1, pen: [290, 215] }, { pen: 0, h1: 1, h2: 1, h3: 1 }] },
      { en: "The page starts empty. Now the first seller can be written in.", bn: "শুরুতে পাতাটা ফাঁকা। এবার প্রথম বিক্রেতার নাম লেখা যায়।", f: [{ a1: 1, a2: 1, a3: 1 }, { g: 1, n: 1 }] }
    ],
    tap: { en: "Your turn: NOT NULL means the name may not be left empty. Try both.", bn: "এবার আপনি: NOT NULL মানে নামের ঘর ফাঁকা রাখা যাবে না। দুটোই চেষ্টা করুন।", on: {
      g: { name: "Name, no phone", en: "Accepted. The phone may stay empty, because we made no rule about it.", bn: "নেওয়া হলো। ফোন ফাঁকা থাকতে পারে, ওটা নিয়ে কোনো নিয়ম দিইনি।", f: [{ b1: 1, b2: 1, b3: 1 }, { ok: 1 }] },
      n: { name: "Phone, no name", en: "Refused. The table itself guards the rule you gave it.", bn: "নেওয়া হলো না। আপনার দেওয়া নিয়মটা খাতা নিজেই পাহারা দেয়।", f: [{ b1: .4 }, { b1: 0, er: 1 }] }
    } }
  };

  S[18] = {
    a: { q: sql("ALTER TABLE customers ADD COLUMN phone TEXT;"), pg: ["glow", 160, 142, { w: 120, h: 96, c: "#fffdf6" }], ex: ["glow", 332, 142, off({ w: 52, h: 96, c: "#fffdf6" })], h3: cell(332, 66, ["phone", "ফোন"], { o: 0, c: "#ffe9b0", w: 44 }), pen: ["pen", 330, 50, X],
      say: ["say", 280, 252, off({ l: ["We need phone numbers too", "ফোন নম্বরও তো লাগবে"] })] },
    steps: [
      { en: "The notebook has two columns: name and city.", bn: "খাতায় দুটো ঘর: নাম আর শহর।", f: [{ h1: { s: 1.1 }, h2: { s: 1.1 } }, { h1: { s: 1 }, h2: { s: 1 }, say: 1 }] },
      { en: "ALTER TABLE adds one more column beside them. No need for a new notebook.", bn: "ALTER TABLE পাশে আরেকটা ঘর জুড়ে দেয়। নতুন খাতা কিনতে হয় না।", f: [{ say: 0, q: 1 }, { ex: 1, pen: 1 }, { h3: 1, pen: 0 }] },
      { en: "For old customers the new box is empty (NULL) until someone fills it.", bn: "পুরোনো ক্রেতাদের নতুন ঘরটা ফাঁকা (NULL), যতক্ষণ কেউ না লেখে।", f: [all("e1 e2 e3 e4", 1)] }
    ],
    tap: { en: "Your turn: tap an empty box to write a phone number.", bn: "এবার আপনি: একটা ফাঁকা ঘরে চাপ দিয়ে ফোন নম্বর লিখুন।", on: {} }
  };
  S[18].a.h1 = cell(105, 66, ["name", "নাম"], { c: "#cfe0ee" }); S[18].a.h2 = cell(215, 66, ["city", "শহর"], { c: "#cfe0ee" });
  names.forEach(function (n, i) {
    var k = i + 1, y = 102 + i * 34, a = S[18].a, f1 = {}, f2 = {};
    a["n" + k] = cell(105, y, n); a["c" + k] = cell(215, y, cities[i]);
    a["e" + k] = cell(332, y, ["NULL", "NULL"], { o: 0, w: 42, h: 13, c: "#f0f0f0" }); a["p" + k] = cell(332, y, ["0171" + k, "০১৭১" + "০১২৩৪"[k]], { o: 0, w: 42, h: 13, c: "#d6ecd9" });
    f1["e" + k] = 0; f2["p" + k] = 1;
    S[18].tap.on["e" + k] = { name: n[0] + "'s phone box", en: "Now " + n[0] + "'s phone number is saved. The others are still empty.", bn: n[1] + ["ের", "র", "র", "ের"][i] + " ফোন নম্বর লেখা হলো। বাকিগুলো এখনো ফাঁকা।", f: [f1, f2] };
  });

  S[19] = {
    a: { q0: sql("SELECT city FROM customers WHERE name = 'Salma';", 1), q1: sql("CREATE INDEX idx_customers_name ON customers (name);"), pg: ["glow", 215, 142, { w: 118, h: 90, c: "#fffdf6" }],
      me: ["woman", 45, 190, { c: G, s: .9 }], len: ["lens", 130, 70, X], c1: ["say", 200, 250, off({ l: ["Looked at 4 lines", "৪টা লাইন দেখলাম"], bad: 1 })], c2: ["say", 200, 250, off({ l: ["Went straight there", "সোজা পেয়ে গেলাম"], good: 1 })] },
    steps: [
      { en: "You need Salma's city. The names are in no order.", bn: "সালমার শহর জানতে হবে। নামগুলো এলোমেলো।", f: [{ me: { s: 1 } }, { me: { s: .9 } }] },
      { en: "Without an index, every line must be read, from first to last.", bn: "ইনডেক্স না থাকলে প্রথম থেকে শেষ পর্যন্ত প্রতিটা লাইন দেখতে হয়।", f: [{ len: { o: 1, x: 130, y: 78 } }, { len: [130, 118] }, { len: [130, 158] }, { len: [130, 198] }, { c1: 1 }] },
      { en: "CREATE INDEX sticks letter tabs on the side, like a phone book.", bn: "CREATE INDEX পাশে অক্ষরের ট্যাগ লাগিয়ে দেয়, ফোনবইয়ের মতো।", f: [{ q0: 0, q1: 1, c1: 0, len: 0 }, { t1: 1 }, { t2: 1 }, { t3: 1 }, { t4: 1 }] },
      { en: "Now Salma: look at the S tab and go straight to her line.", bn: "এবার সালমা: \"স\" ট্যাগ দেখে সোজা তাঁর লাইনে।", f: [{ q1: 0, q0: 1, t3: { s: 1.3 } }, { len: { o: 1, x: 130, y: 158 } }, { n3: { s: 1.1 }, c2: 1 }] }
    ],
    tap: { en: "Your turn: tap a letter to jump to that name.", bn: "এবার আপনি: একটা অক্ষরে চাপ দিয়ে সেই নামে যান।", on: {} }
  };
  names.forEach(function (n, i) {
    var k = i + 1, y = 80 + i * 40, a = S[19].a, f = { t3: { s: 1 }, n3: { s: 1 }, q0: 0 }, g = {};
    a["n" + k] = cell(160, y, n, { w: 46, h: 14 }); a["d" + k] = cell(268, y, cities[i], { w: 46, h: 14 });
    a["t" + k] = ["tab", 350, y, off({ c: [B, R, V, G][i], l: [n[0][0], ["ক", "র", "স", "জ"][i]], ly: 5 })];
    f["t" + k] = { s: 1.3 }; f.len = [125, y - 2]; g["n" + k] = { s: 1.1 };
    S[19].tap.on["t" + k] = { name: "Tab " + n[0][0], en: "The " + n[0][0] + " tab leads straight to " + n[0] + ". The other lines were never read.", bn: "\"" + ["ক", "র", "স", "জ"][i] + "\" ট্যাগ ধরে সোজা " + n[1] + "। বাকি লাইন পড়তেই হলো না।", f: [f, g] };
  });
  (function () { var a = S[19].a, l = a.len; delete a.len; a.len = l; })();

  S[20] = {
    a: { q1: sql("DELETE FROM orders;"), q2: sql("DROP TABLE orders;"), fire: ["fire", 340, 195, { s: 1.3 }], nb: ["open", 175, 120, { s: 1.6, l: ["Orders notebook", "অর্ডারের খাতা"], ly: 38, fs: 10 }], bl: ["glow", 175, 122, off({ w: 52, h: 24, c: "#fffdf6", l: ["(empty)", "(ফাঁকা)"], ly: 5 })],
      x1: ["wire", 125, 105, off({ dx: 100, dy: 0, c: "#b0312a", w: 4 })], x2: ["wire", 125, 125, off({ dx: 100, dy: 0, c: "#b0312a", w: 4 })], x3: ["wire", 125, 145, off({ dx: 100, dy: 0, c: "#b0312a", w: 4 })],
      b1: btn(65, 250, "DELETE", "DELETE", 46), b2: btn(175, 250, "DROP", "DROP", 46), cp: ["book", 50, 195, off({ c: G, l: ["Backup", "কপি"], ly: -30 })],
      gone: ["say", 175, 120, off({ l: ["The whole notebook is gone!", "পুরো খাতাটাই শেষ!"], bad: 1 })], st: ["say", 175, 65, off({ l: ["Notebook is still here", "খাতাটা কিন্তু আছে"], good: 1 })], sv: ["say", 175, 65, off({ l: ["Saved by the backup!", "কপি থাকায় বাঁচলাম!"], good: 1 })] },
    steps: [
      { en: "Here is the orders notebook, and a stove is burning nearby.", bn: "এটা অর্ডারের খাতা, আর পাশে চুলা জ্বলছে।", f: [{ nb: { s: 1.7 } }, { nb: { s: 1.6 } }] },
      { en: "DELETE crosses out the lines. The notebook is empty but still there.", bn: "DELETE লাইনগুলো কেটে দেয়। খাতা ফাঁকা, কিন্তু খাতাটা আছে।", f: [{ q1: 1 }, { x1: 1, x2: 1, x3: 1 }, { x1: 0, x2: 0, x3: 0, bl: 1 }, { st: 1 }] },
      { en: "DROP TABLE throws the notebook itself into the fire. Lines, columns, everything.", bn: "DROP TABLE খাতাটাই চুলায় ফেলে দেয়। লেখা, ঘর, সব শেষ।", f: [{ q1: 0, st: 0, bl: 0, q2: 1 }, { nb: { x: 335, y: 165, s: .7, r: 25 } }, { nb: 0, fire: { s: 1.7 } }, { fire: { s: 1.3 }, gone: 1 }] },
      { en: "So careful people keep a backup copy first.", bn: "তাই সাবধানি মানুষ আগে একটা কপি রেখে দেন।", f: [{ gone: 0, q2: 0, cp: 1 }, { nb: { x: 175, y: 120, s: 1.6, r: 0, o: 1 }, b1: { x: 160, o: 1 }, b2: { x: 270, o: 1 } }] }
    ],
    tap: { en: "Your turn: tap DELETE or DROP. Then tap the backup.", bn: "এবার আপনি: DELETE বা DROP-এ চাপ দিন। তারপর কপিতে চাপ দিন।", on: {
      b1: { name: "DELETE", en: "The lines are gone, but the notebook can be used again.", bn: "লেখা গেছে, তবে খাতাটা আবার ব্যবহার করা যাবে।", f: [{ q1: 1 }, { bl: 1 }, { st: 1 }] },
      b2: { name: "DROP", en: "The notebook is burnt. There is usually no undo.", bn: "খাতা পুড়ে গেল। সাধারণত আর ফেরত আসে না।", f: [{ q2: 1 }, { nb: { x: 335, y: 165, s: .7, r: 25 } }, { nb: 0, gone: 1 }] },
      cp: { name: "Backup", en: "Even after a DROP, the copy brings everything back.", bn: "DROP হয়ে গেলেও কপি থেকে সব ফিরে পাওয়া যায়।", f: [{ nb: { x: 50, y: 190, s: .5, o: 0 } }, { nb: 1 }, { nb: { x: 175, y: 120, s: 1.6 } }, { sv: 1 }] }
    } }
  };
})();
