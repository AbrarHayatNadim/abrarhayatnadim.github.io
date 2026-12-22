/* Stories for chapter 8: the maths behind machine learning. The dark strip shows the sum being done. */
(function () {
  var O = "#d9673a", G = "#2f7d5b", V = "#7a55a5", B = "#2b6ca3", R = "#b0413e", Y = "#c78a12", X = { o: 0 };
  var S = window.SCENES = {};
  function off(p) { return Object.assign({ o: 0 }, p); }
  function sum(en, bn, on) { return ["say", 200, 18, { l: [en, bn || en], sql: 1, fs: 13.5, o: on ? 1 : 0 }]; }
  function btn(x, y, en, bn, w, on) { return ["glow", x, y, { w: w || 48, h: 16, c: "#ffe9b0", l: [en, bn], ly: 5, o: on ? 1 : 0 }]; }
  function cell(x, y, en, bn, p) { return ["glow", x, y, Object.assign({ w: 50, h: 13, c: "#eef3f8", l: [en, bn], ly: 5 }, p)]; }
  function say(x, y, en, bn, kind) { var p = { l: [en, bn], o: 0 }; if (kind) p[kind] = 1; return ["say", x, y, p]; }
  function txt(x, y, en, bn, fs, on) { return ["text", x, y, { l: [en, bn], ly: 0, fs: fs || 15, o: on ? 1 : 0 }]; }
  function all(ids, v) { var f = {}; ids.split(" ").forEach(function (i) { f[i] = v; }); return f; }
  function mix() { return Object.assign.apply(null, [{}].concat([].slice.call(arguments))); }
  function lab(en, bn, p) { return Object.assign({ l: [en, bn] }, p); }

  S[1] = {
    a: { g: ["grid", 80, 50, { nx: 7, ny: 4 }], a1: ["arrow", 120, 210, off({ dx: 120, dy: -80 })], a2: ["arrow", 120, 210, off({ dx: 40, dy: -120, c: B })], a3: ["arrow", 120, 210, off({ dx: 200, dy: -40, c: G })], h: ["house", 120, 205, { s: .6 }], s1: ["shop", 240, 118, { s: .6 }], s2: ["house", 160, 78, { s: .55, c: B }], s3: ["tea", 322, 160, { s: 1 }], me: ["man", 98, 195, { s: .55, c: V }],
      n1: sum("(3, 2)", "(৩, ২)"), n2: sum("(1, 3)", "(১, ৩)"), n3: sum("(5, 1)", "(৫, ১)"), t1: txt(200, 246, "3 steps east, 2 steps north", "পুবে ৩ পা, উত্তরে ২ পা", 16), t2: txt(200, 246, "1 step east, 3 steps north", "পুবে ১ পা, উত্তরে ৩ পা", 16), t3: txt(200, 246, "5 steps east, 1 step north", "পুবে ৫ পা, উত্তরে ১ পা", 16) },
    steps: [
      { en: "How do you tell a stranger the way from your house to the shop?", bn: "বাড়ি থেকে দোকানের পথ অচেনা কাউকে কীভাবে বলবেন?", f: [{ s1: { s: .75 } }, { s1: { s: .6 } }] },
      { en: "3 steps east, then 2 steps north.", bn: "পুবে ৩ পা, তারপর উত্তরে ২ পা।", f: [{ t1: 1, me: [138, 195] }, { me: [178, 195] }, { me: [214, 195] }, { me: [214, 155] }, { me: [214, 118] }] },
      { en: "Two numbers in order, (3, 2), are a vector. You can also draw them as one arrow.", bn: "পরপর দুটো সংখ্যা (৩, ২), এটাই ভেক্টর। একে একটা তীর দিয়েও আঁকা যায়।", f: [{ n1: 1 }, { a1: 1 }, { me: [98, 195] }] }
    ],
    tap: { en: "Your turn: tap a place to see its vector.", bn: "এবার আপনি: একটা জায়গায় চাপ দিয়ে তার ভেক্টর দেখুন।", on: {
      s1: { name: "Shop", en: "The shop is (3, 2). In a different order, (2, 3) would be another place!", bn: "দোকান (৩, ২)। উল্টে (২, ৩) বললে কিন্তু অন্য জায়গা!", f: [{ me: [214, 118] }] },
      s2: { name: "Friend's house", en: "Your friend's house is (1, 3): a short way east, a long way north.", bn: "বন্ধুর বাড়ি (১, ৩): পুবে অল্প, উত্তরে বেশি।", f: [{ a1: 0, n1: 0, t1: 0, a2: 1, n2: 1, t2: 1 }, { me: [138, 88] }] },
      s3: { name: "Tea stall", en: "The tea stall is (5, 1). Computers describe words and photos with long lists like this.", bn: "চায়ের দোকান (৫, ১)। কম্পিউটার শব্দ আর ছবিকেও এমন লম্বা তালিকা দিয়ে চেনে।", f: [{ a1: 0, n1: 0, t1: 0, a3: 1, n3: 1, t3: 1 }, { me: [292, 162] }] }
    } }
  };

  S[2] = {
    a: { i1: ["tea", 60, 90, {}], i2: ["samosa", 60, 155, {}], q1: cell(125, 90, "2 cups", "২ কাপ", { w: 34 }), q2: cell(125, 155, "3 pieces", "৩টা", { w: 34 }), m1: txt(175, 96, "×", "×", 20, 1), m2: txt(175, 161, "×", "×", 20, 1), p1: cell(225, 90, "10 taka", "১০ টাকা", { w: 34 }), p2: cell(225, 155, "20 taka", "২০ টাকা", { w: 34 }), r1: cell(325, 90, "= 20", "= ২০", { w: 34, o: 0, c: "#d6ecd9" }), r2: cell(325, 155, "= 60", "= ৬০", { w: 34, o: 0, c: "#d6ecd9" }), tt: txt(325, 205, "Total 80", "মোট ৮০", 19),
      n: sum("2 × 10 + 3 × 20 = 80", "২ × ১০ + ৩ × ২০ = ৮০"), y: ["arrow", 200, 190, off({ dx: 90, dy: -45, c: V })], a: ["arrow", 200, 190, off({ dx: 120, dy: -30, c: G })], b: ["arrow", 200, 190, off({ dx: -50, dy: -100, c: Y })], c: ["arrow", 200, 190, off({ dx: -90, dy: 45, c: R })], ly: txt(270, 130, "You", "আপনি", 15), la: txt(355, 165, "Mina", "মিনা", 15), lb: txt(150, 80, "Rafi", "রাফি", 15), lc: txt(80, 240, "Tota", "টোটা", 15),
      hit: ["glow", 355, 165, off({ w: 32, h: 20 })], ra: sum("You · Mina: big positive", "আপনি · মিনা: বড় ধনাত্মক"), rb: sum("You · Rafi = 0", "আপনি · রাফি = ০"), rc: sum("You · Tota: negative", "আপনি · টোটা: ঋণাত্মক") },
    steps: [
      { en: "A bill: 2 teas at 10 taka and 3 samosas at 20 taka.", bn: "বাজারের হিসাব: ১০ টাকার চা ২ কাপ, ২০ টাকার সমুচা ৩টা।", f: [{ q1: { s: 1.1 }, p1: { s: 1.1 } }, { q1: { s: 1 }, p1: { s: 1 }, q2: { s: 1.1 }, p2: { s: 1.1 } }, { q2: { s: 1 }, p2: { s: 1 } }] },
      { en: "Multiply each pair, then add: 20 + 60 = 80. That is a dot product.", bn: "জোড়ায় জোড়ায় গুণ, তারপর যোগ: ২০ + ৬০ = ৮০। এটাই ডট প্রোডাক্ট।", f: [{ r1: 1 }, { r2: 1 }, { tt: 1, n: 1 }] },
      { en: "It also compares arrows. Here each arrow shows someone's taste.", bn: "এটা দিয়ে তীরও মেলানো যায়। এখানে প্রতিটা তীর একজনের পছন্দ।", f: [all("i1 i2 q1 q2 m1 m2 p1 p2 r1 r2 tt n", 0), { y: 1, ly: 1 }, { a: 1, la: 1 }, { b: 1, lb: 1 }, { c: 1, lc: 1 }] }
    ],
    tap: { en: "Your turn: tap a name. Whose taste is like yours?", bn: "এবার আপনি: একটা নামে চাপ দিন। কার পছন্দ আপনার মতো?", on: {
      la: { name: "Mina", en: "Almost the same direction, so the answer is big. She will like what you like.", bn: "প্রায় একই দিক, তাই উত্তর বড়। আপনার যা ভালো লাগে, মিনারও লাগবে।", f: [{ ra: 1, b: .2, c: .2 }] },
      lb: { name: "Rafi", en: "At a right angle: zero. His taste tells you nothing about yours.", bn: "সমকোণে, তাই শূন্য। রাফির পছন্দ দেখে আপনারটা বোঝার উপায় নেই।", f: [{ rb: 1, a: .2, c: .2 }] },
      lc: { name: "Tota", en: "The opposite direction: negative. What he loves, you probably won't.", bn: "উল্টো দিক, তাই ঋণাত্মক। টোটার যা প্রিয়, আপনার হয়তো তা অপছন্দ।", f: [{ rc: 1, a: .2, b: .2 }] }
    } }
  };
  delete S[2].a.hit;

  S[3] = {
    a: { k: ["man", 45, 105, { s: .75, c: B }], r: ["woman", 45, 185, { s: .75, c: R }], t0: txt(110, 58, "Buys", "কেনেন", 14, 1), k1: cell(115, 95, "2 tea", "২ চা", { w: 34 }), k2: cell(115, 125, "1 samosa", "১ সমুচা", { w: 34 }), r1: cell(115, 175, "1 tea", "১ চা", { w: 34 }), r2: cell(115, 205, "3 samosas", "৩ সমুচা", { w: 34 }),
      sa: ["shop", 245, 75, lab("Shop A", "ক দোকান", { s: .7, ly: 48, fs: 18 })], sb: ["shop", 335, 75, lab("Shop B", "খ দোকান", { s: .7, c: G, ly: 48, fs: 18 })], pa: txt(245, 40, "10, 20", "১০, ২০", 14, 1), pb: txt(335, 40, "8, 25", "৮, ২৫", 14, 1),
      c1: cell(245, 145, "?", "?", { w: 32, h: 17, c: "#ffe9b0" }), c2: cell(335, 145, "?", "?", { w: 32, h: 17, c: "#ffe9b0" }), c3: cell(245, 195, "?", "?", { w: 32, h: 17, c: "#ffe9b0" }), c4: cell(335, 195, "?", "?", { w: 32, h: 17, c: "#ffe9b0" }),
      v1: cell(245, 145, "40", "৪০", { w: 32, h: 17, c: "#d6ecd9", o: 0 }), v2: cell(335, 145, "41", "৪১", { w: 32, h: 17, c: "#d6ecd9", o: 0 }), v3: cell(245, 195, "70", "৭০", { w: 32, h: 17, c: "#d6ecd9", o: 0 }), v4: cell(335, 195, "83", "৮৩", { w: 32, h: 17, c: "#d6ecd9", o: 0 }),
      n1: txt(200, 250, "2×10 + 1×20 = 40", "২×১০ + ১×২০ = ৪০", 18), n2: txt(200, 250, "2×8 + 1×25 = 41", "২×৮ + ১×২৫ = ৪১", 18), n3: txt(200, 250, "1×10 + 3×20 = 70", "১×১০ + ৩×২০ = ৭০", 18), n4: txt(200, 250, "1×8 + 3×25 = 83", "১×৮ + ৩×২৫ = ৮৩", 18) },
    steps: [
      { en: "Karim and Rina each have a list. Two shops have different prices for tea and samosa.", bn: "করিম আর রিনার আলাদা তালিকা। দুই দোকানে চা আর সমুচার দাম আলাদা।", f: [{ sa: { s: .8 } }, { sa: { s: .7 }, sb: { s: .8 } }, { sb: { s: .7 } }] },
      { en: "Karim in shop A: his row times that shop's prices. 40 taka.", bn: "করিম ক দোকানে: তাঁর সারি গুণ ওই দোকানের দাম। ৪০ টাকা।", f: [{ k1: { s: 1.1 }, k2: { s: 1.1 }, pa: { s: 1.2 } }, { n1: 1, c1: 0, v1: 1 }, { k1: { s: 1 }, k2: { s: 1 }, pa: { s: 1 } }] },
      { en: "Do the same for every person and every shop. Four bills at once: matrix multiplication.", bn: "প্রত্যেক মানুষ আর প্রতিটা দোকানের জন্য একই কাজ। একসঙ্গে চারটা হিসাব: ম্যাট্রিক্স গুণ।", f: [{ n1: 0, c2: 0, v2: 1 }, { c3: 0, v3: 1 }, { c4: 0, v4: 1 }] }
    ],
    tap: { en: "Your turn: tap an answer to see how it was made.", bn: "এবার আপনি: একটা উত্তরে চাপ দিয়ে দেখুন কীভাবে হলো।", on: {
      v1: { name: "Karim, shop A", en: "Karim's row with shop A's prices.", bn: "করিমের সারি আর ক দোকানের দাম।", f: [{ n1: 1, v1: { s: 1.15 }, k1: { s: 1.1 }, k2: { s: 1.1 }, pa: { s: 1.2 } }] },
      v2: { name: "Karim, shop B", en: "Karim's row with shop B's prices. Shop A is 1 taka cheaper for him.", bn: "করিমের সারি আর খ দোকানের দাম। তাঁর জন্য ক দোকান ১ টাকা সস্তা।", f: [{ n2: 1, v2: { s: 1.15 }, k1: { s: 1.1 }, k2: { s: 1.1 }, pb: { s: 1.2 } }] },
      v3: { name: "Rina, shop A", en: "Rina's row with shop A's prices.", bn: "রিনার সারি আর ক দোকানের দাম।", f: [{ n3: 1, v3: { s: 1.15 }, r1: { s: 1.1 }, r2: { s: 1.1 }, pa: { s: 1.2 } }] },
      v4: { name: "Rina, shop B", en: "Rina's row with shop B's prices. Shop A is much better for her.", bn: "রিনার সারি আর খ দোকানের দাম। তাঁর জন্য ক দোকানই অনেক ভালো।", f: [{ n4: 1, v4: { s: 1.15 }, r1: { s: 1.1 }, r2: { s: 1.1 }, pb: { s: 1.2 } }] }
    } }
  };

  S[4] = {
    a: { g: ["grid", 110, 45, { nx: 3, ny: 4 }], e: ["wire", 110, 205, off({ dx: 120, dy: 0, c: B, w: 6 })], n: ["wire", 230, 205, off({ dx: 0, dy: -160, c: B, w: 6 })], bd: ["wire", 110, 205, off({ dx: 120, dy: -160, c: O, w: 6 })], h: ["house", 85, 198, { s: .65 }], sh: ["shop", 258, 55, { s: .65, c: G }], me: ["man", 110, 190, { s: .5, c: V }], br: ["fish", 110, 200, X],
      t3: txt(170, 225, "3", "৩", 17), t4: txt(243, 130, "4", "৪", 17), r1: say(330, 130, "Road: 3 + 4 = 7", "রাস্তা: ৩ + ৪ = ৭"), r2: say(330, 95, "Bird: 5", "পাখি: ৫", "good"), b1: btn(110, 254, "Walk (L1)", "হেঁটে (L1)", 56), b2: btn(260, 254, "Fly (L2)", "উড়ে (L2)", 56) },
    steps: [
      { en: "How far is the shop? It is 3 roads east and 4 roads north.", bn: "দোকান কত দূর? পুবে ৩ গলি, উত্তরে ৪ গলি।", f: [{ t3: 1 }, { t4: 1 }] },
      { en: "On foot you follow the roads: 3 + 4 = 7. This way of measuring is called L1.", bn: "হেঁটে গেলে রাস্তা ধরে যেতে হয়: ৩ + ৪ = ৭। এই মাপের নাম L1।", f: [{ e: 1, me: { x: 230 } }, { n: 1, me: { y: 50 } }, { r1: 1 }] },
      { en: "A bird flies straight: only 5. This is L2, the usual length.", bn: "পাখি সোজা উড়ে যায়: মাত্র ৫। এটা L2, সাধারণ দৈর্ঘ্য।", f: [{ bd: 1 }, { r2: 1 }] },
      { en: "Both numbers say how big the arrow (3, 4) is. Such a size is a norm.", bn: "দুটো সংখ্যাই বলে (৩, ৪) তীরটা কত বড়। এই মাপটাই নর্ম।", f: [{ r1: { s: 1.1 }, r2: { s: 1.1 } }, { r1: { s: 1 }, r2: { s: 1 } }, { e: 0, n: 0, bd: 0, r1: 0, r2: 0, me: [110, 190] }, { b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: how will you measure the way?", bn: "এবার আপনি: পথটা কীভাবে মাপবেন?", on: {
      b1: { name: "Walk", en: "Add the steps: 3 + 4 = 7.", bn: "পা যোগ করুন: ৩ + ৪ = ৭।", f: [{ e: 1, me: { x: 230 } }, { n: 1, me: { y: 50 } }, { r1: 1 }] },
      b2: { name: "Fly", en: "Square, add, take the root: 9 + 16 = 25, and the root of 25 is 5.", bn: "বর্গ করে যোগ, তারপর বর্গমূল: ৯ + ১৬ = ২৫, আর ২৫-এর বর্গমূল ৫।", f: [{ bd: 1, me: [230, 50] }, { r2: 1 }] }
    } }
  };

  S[5] = {
    a: { d1: ["roti", 200, 135, { rx: 75, ry: 60 }], d2: ["roti", 200, 135, off({ rx: 150, ry: 60 })], h1: ["arrow", 200, 135, { dx: 60, dy: 0, c: O }], v1: ["arrow", 200, 135, { dx: 0, dy: -48, c: B }], s1: ["arrow", 200, 135, { dx: 42, dy: -36, c: V }], h2: ["arrow", 200, 135, off({ dx: 120, dy: 0, c: O })], s2: ["arrow", 200, 135, off({ dx: 84, dy: -36, c: V })], gh: ["wire", 200, 135, off({ dx: 42, dy: -36, d: 1, c: "#8492a2" })],
      pl: say(200, 45, "Roll: 2 times wider", "বেলা: ২ গুণ চওড়া"), rh: say(200, 45, "Same direction, 2 times longer", "একই দিক, ২ গুণ লম্বা", "good"), rv: say(200, 45, "Nothing changed: 1 time", "কিছুই বদলায়নি: ১ গুণ", "good"), rs: say(200, 45, "It leaned over!", "কাত হয়ে গেল!", "bad"), b: txt(200, 245, "Eigenvector or not?", "আইগেনভেক্টর, নাকি না?", 17) },
    steps: [
      { en: "A round piece of dough with three arrows drawn on it.", bn: "গোল একটা খামির, তার ওপর তিনটা তীর আঁকা।", f: [{ d1: { s: 1.05 } }, { d1: { s: 1 } }] },
      { en: "Roll it from left to right. It becomes 2 times wider. A matrix does this to arrows.", bn: "বাঁ থেকে ডানে বেললেন। হলো ২ গুণ চওড়া। ম্যাট্রিক্স তীরের সঙ্গে ঠিক এটাই করে।", f: [{ pl: 1 }, { d1: 0, d2: 1, h1: 0, h2: 1, s1: 0, s2: 1 }] },
      { en: "The slanted arrow leaned over. The flat one only got longer, and the upright one stayed the same.", bn: "কোনাকুনি তীরটা কাত হলো। শোয়ানো তীর শুধু লম্বা হলো, খাড়াটা একই রইল।", f: [{ pl: 0, gh: 1 }, { gh: 0, h2: { s: 1.08 } }, { h2: { s: 1 }, v1: { s: 1.08 } }, { v1: { s: 1 }, b: 1 }] }
    ],
    tap: { en: "Your turn: tap an arrow. Did it keep its direction?", bn: "এবার আপনি: একটা তীরে চাপ দিন। সেটা কি নিজের দিকে রইল?", on: {
      h2: { name: "Flat arrow", en: "Yes, an eigenvector. It grew 2 times, so its eigenvalue is 2.", bn: "হ্যাঁ, এটা আইগেনভেক্টর। ২ গুণ হয়েছে, তাই আইগেনভ্যালু ২।", f: [{ rh: 1, s2: .25, v1: .25 }] },
      v1: { name: "Upright arrow", en: "Yes, an eigenvector too. Its length didn't change, so its eigenvalue is 1.", bn: "হ্যাঁ, এটাও আইগেনভেক্টর। দৈর্ঘ্য বদলায়নি, তাই আইগেনভ্যালু ১।", f: [{ rv: 1, s2: .25, h2: .25 }] },
      s2: { name: "Slanted arrow", en: "No. Its direction changed: the dotted line shows where it was.", bn: "না। এর দিক বদলে গেছে: ফোঁটা ফোঁটা দাগটা আগের জায়গা।", f: [{ rs: 1, gh: 1, h2: .25, v1: .25 }] }
    } }
  };

  S[6] = {
    a: { a: ["pic", 100, 115, { k: 4, l: ["The real picture", "আসল ছবি"], ly: 74 }], p1: ["pic", 300, 115, off({ k: 1 })], p2: ["pic", 300, 115, off({ k: 2 })], p3: ["pic", 300, 115, off({ k: 3 })], p4: ["pic", 300, 115, off({ k: 4 })], l1: txt(300, 189, "1 layer", "১টা স্তর", 14), l2: txt(300, 189, "2 layers", "২টা স্তর", 14), l3: txt(300, 189, "3 layers", "৩টা স্তর", 14), l4: txt(300, 189, "All layers", "সব স্তর", 14),
      ps: sum("1,000,000 numbers  →  100,050", "১০,০০,০০০ সংখ্যা  →  ১,০০,০৫০"), b1: btn(75, 240, "1 layer", "১ স্তর", 38), b2: btn(160, 240, "2 layers", "২ স্তর", 38), b3: btn(245, 240, "3 layers", "৩ স্তর", 38), b4: btn(330, 240, "All", "সব", 38) },
    steps: [
      { en: "An artist looks at a village and paints it in layers.", bn: "শিল্পী গ্রাম দেখে স্তরে স্তরে ছবি আঁকছেন।", f: [{ a: { s: 1.05 } }, { a: { s: 1 } }] },
      { en: "First the biggest shapes: sky and field. Then the house.", bn: "আগে সবচেয়ে বড় অংশ: আকাশ আর মাঠ। তারপর ঘর।", f: [{ p1: 1, l1: 1 }, { _w: 700 }, { p1: 0, p2: 1, l1: 0, l2: 1 }] },
      { en: "Then windows and the sun. The last layer has only grass and birds: small details.", bn: "তারপর জানালা আর সূর্য। শেষ স্তরে শুধু ঘাস আর পাখি: ছোটখাটো জিনিস।", f: [{ p2: 0, p3: 1, l2: 0, l3: 1 }, { _w: 700 }, { p3: 0, p4: 1, l3: 0, l4: 1 }] },
      { en: "SVD splits a table of numbers in this spirit, most important first. Drop the last layers and you save a lot of space.", bn: "এসভিডি সংখ্যার ছককে এভাবেই ভাগ করে, জরুরিটা আগে। শেষের স্তর বাদ দিলে অনেক জায়গা বাঁচে।", f: [{ p4: 0, l4: 0, p3: 1, l3: 1, ps: 1 }, { _w: 900 }, { p3: 0, l3: 0, ps: 0, b1: 1, b2: 1, b3: 1, b4: 1 }] }
    ],
    tap: { en: "Your turn: how many layers do you need to see it is a village?", bn: "এবার আপনি: কয়টা স্তর হলে বোঝা যায় এটা একটা গ্রাম?", on: {
      b1: { name: "1 layer", en: "Only sky and field. Too little.", bn: "শুধু আকাশ আর মাঠ। খুব কম হয়ে গেল।", f: [{ p1: 1, l1: 1 }] },
      b2: { name: "2 layers", en: "A house! You can already tell what it is.", bn: "একটা ঘর! এখনই বোঝা যাচ্ছে।", f: [{ p2: 1, l2: 1 }] },
      b3: { name: "3 layers", en: "Nearly the real picture, with less to store.", bn: "প্রায় আসল ছবি, অথচ রাখার জিনিস কম।", f: [{ p3: 1, l3: 1 }] },
      b4: { name: "All layers", en: "Exactly the same, but nothing saved. The last layer added only grass.", bn: "হুবহু এক, কিন্তু জায়গা বাঁচল না। শেষ স্তরে এল শুধু ঘাস।", f: [{ p4: 1, l4: 1 }] }
    } }
  };

  S[7] = {
    a: { rd: ["wire", 20, 222, { dx: 360, dy: 0, w: 6, c: "#6b7682" }], bs: ["bus", 60, 200, { s: .8 }], ck: ["clock", 200, 105, { s: 1.5 }], hd: ["hand", 200, 105, { s: 1.5, r: -90 }], s0: txt(200, 172, "Now: 0", "এখন: ০", 18, 1), s5: txt(200, 172, "Now: 50", "এখন: ৫০", 18), s2: txt(200, 172, "Now: 20", "এখন: ২০", 18), av: say(200, 40, "Average: 60 km in 2 hours = 30", "গড়: ২ ঘণ্টায় ৬০ কিমি = ৩০"),
      cv: ["curve", 0, 20, off({ d: "M40 200C130 200 140 80 210 80S290 200 380 200" })], t1: ["wire", 107, 194, off({ dx: 51, dy: -68, c: O, w: 5 })], t2: ["wire", 165, 100, off({ dx: 90, dy: 0, c: O, w: 5 })], t3: ["wire", 262, 126, off({ dx: 51, dy: 68, c: O, w: 5 })], p1: ["paint", 132, 160, off({ c: "#f0c14b", s: 1.4 })], p2: ["paint", 210, 100, off({ c: "#f0c14b", s: 1.4 })], p3: ["paint", 288, 160, off({ c: "#f0c14b", s: 1.4 })],
      r1: say(75, 130, "Climbing: plus", "উঠছে: ধনাত্মক", "good"), r2: say(210, 60, "Flat: zero", "সমান: শূন্য"), r3: say(330, 120, "Falling: minus", "নামছে: ঋণাত্মক", "bad") },
    steps: [
      { en: "A bus covers 60 km in 2 hours. The average speed is 30.", bn: "বাস ২ ঘণ্টায় ৬০ কিমি গেল। গড় গতি ৩০।", f: [{ av: 1 }] },
      { en: "But on the way it sometimes runs at 50, sometimes at 20. The speedometer shows the speed right now.", bn: "কিন্তু পথে কখনো ৫০, কখনো ২০। স্পিডমিটার দেখায় ঠিক এখনকার গতি।", f: [{ av: 0, s0: 0, s5: 1, hd: { r: 60 }, bs: { x: 200 } }, { s5: 0, s2: 1, hd: { r: -30 }, bs: { x: 270 } }, { s2: 0, s5: 1, hd: { r: 60 }, bs: { x: 340 } }] },
      { en: "That \"right now\" is the derivative. On a graph it is how steep the line is at one point.", bn: "এই \"ঠিক এখন\"-টাই ডেরিভেটিভ। গ্রাফে এটা এক জায়গার ঢাল।", f: [all("rd bs ck hd s5", 0), { cv: 1 }, { p1: 1 }, { p2: 1 }, { p3: 1 }] }
    ],
    tap: { en: "Your turn: tap a yellow point to see the slope there.", bn: "এবার আপনি: হলুদ একটা বিন্দুতে চাপ দিয়ে সেখানকার ঢাল দেখুন।", on: {
      p1: { name: "Going up", en: "Steep and climbing, so the derivative is positive.", bn: "খাড়া আর উঠছে, তাই ডেরিভেটিভ ধনাত্মক।", f: [{ t1: 1 }, { r1: 1 }] },
      p2: { name: "The top", en: "At the very top it is flat for a moment: zero.", bn: "একদম চূড়ায় এক মুহূর্তের জন্য সমান: শূন্য।", f: [{ t2: 1 }, { r2: 1 }] },
      p3: { name: "Going down", en: "Now it is falling, so the derivative is negative.", bn: "এবার নামছে, তাই ডেরিভেটিভ ঋণাত্মক।", f: [{ t3: 1 }, { r3: 1 }] }
    } }
  };

  S[8] = {
    a: { hl: ["hills", 270, 85, { s: 1.75 }], e: ["arrow", 130, 190, off({ dx: 80, dy: 0, c: B })], n: ["arrow", 130, 190, off({ dx: 0, dy: -60, c: G })], g: ["arrow", 130, 190, off({ dx: 80, dy: -60, c: O })], dn: ["arrow", 130, 190, off({ dx: -80, dy: 60, c: V })], me: ["man", 130, 178, { s: .55, c: R }], te: txt(195, 215, "East 4", "পুবে ৪", 15), tn: txt(92, 135, "North 3", "উত্তরে ৩", 15), tg: txt(262, 160, "Steepest!", "সবচেয়ে খাড়া!", 15), top: txt(270, 90, "Hilltop", "চূড়া", 14, 1), q: say(130, 135, "Which way is steepest?", "কোন দিকটা খাড়া?"), nn: sum("gradient = (4, 3)", "গ্রেডিয়েন্ট = (৪, ৩)"), tr: say(85, 100, "The way down!", "নামার পথ!", "good") },
    steps: [
      { en: "You stand on a hillside, seen here from above. Darker green is higher.", bn: "আপনি পাহাড়ের গায়ে, ওপর থেকে দেখা ছবি। গাঢ় সবুজ মানে উঁচু।", f: [{ q: 1 }] },
      { en: "One step east climbs 4. One step north climbs 3.", bn: "পুবে এক পা গেলে ওঠা ৪। উত্তরে এক পা গেলে ওঠা ৩।", f: [{ q: 0, e: 1, te: 1 }, { n: 1, tn: 1 }] },
      { en: "Put the two together, (4, 3), and you get the steepest way up. That arrow is the gradient.", bn: "দুটো একসঙ্গে, (৪, ৩), দিলেই সবচেয়ে খাড়া পথ। এই তীরটাই গ্রেডিয়েন্ট।", f: [{ g: 1, nn: 1 }, { tg: 1 }, { nn: 0, dn: .9 }] }
    ],
    tap: { en: "Your turn: tap the orange arrow to climb, or the purple one to go down.", bn: "এবার আপনি: কমলা তীরে চাপ দিলে উঠবেন, বেগুনি তীরে চাপ দিলে নামবেন।", on: {
      g: { name: "Gradient", en: "Up the steepest way, straight towards the higher ground.", bn: "সবচেয়ে খাড়া পথে ওপরে, উঁচু জায়গার দিকে।", f: [{ me: [210, 118], nn: 1 }] },
      dn: { name: "Opposite of the gradient", en: "The exact opposite is the quickest way down. Models learn by going this way, to make fewer mistakes.", bn: "ঠিক উল্টো দিকটা নামার সবচেয়ে দ্রুত পথ। মডেল এদিকে গিয়েই ভুল কমায়।", f: [{ me: [62, 228] }, { tr: 1 }] }
    } }
  };

  S[9] = {
    a: { p: ["oil", 65, 130, { s: 1.4 }], b: ["bus", 200, 130, { s: .9 }], m: ["mango", 335, 130, { s: 1.6 }], lp: txt(65, 185, "Petrol", "তেল", 15, 1), lb: txt(200, 185, "Bus fare", "ভাড়া", 15, 1), lm: txt(335, 185, "Fruit", "ফল", 15, 1), a1: ["arrow", 95, 130, { dx: 58, dy: 0, c: "#8492a2" }], a2: ["arrow", 245, 130, { dx: 58, dy: 0, c: "#8492a2" }], x1: txt(122, 112, "×2", "×২", 18), x2: txt(272, 112, "×3", "×৩", 18),
      u1: say(65, 75, "+1", "+১"), u2: say(200, 75, "+2", "+২"), u6: say(335, 75, "+6", "+৬", "bad"), v2: say(65, 75, "+2", "+২"), v4: say(200, 75, "+4", "+৪"), v12: say(335, 75, "+12", "+১২", "bad"), z: say(335, 75, "+0", "+০", "good"), nx: ["no", 122, 130, X], n: sum("2 × 3 = 6", "২ × ৩ = ৬"), b1: btn(105, 245, "Petrol +2", "তেল +২", 56), b2: btn(280, 245, "Fixed bus fare", "ভাড়া বাঁধা", 64) },
    steps: [
      { en: "Petrol moves the bus, and the bus carries the fruit. The prices are linked like a chain.", bn: "তেলে বাস চলে, বাসে ফল আসে। দামগুলো শিকলের মতো জোড়া।", f: [{ a1: { s: 1.1 } }, { a1: { s: 1 }, a2: { s: 1.1 } }, { a2: { s: 1 } }] },
      { en: "Petrol up 1 makes the fare rise 2. Fare up 1 makes fruit rise 3.", bn: "তেল ১ বাড়লে ভাড়া বাড়ে ২। ভাড়া ১ বাড়লে ফল বাড়ে ৩।", f: [{ x1: 1 }, { x2: 1 }] },
      { en: "So petrol up 1 means fruit up 2 × 3 = 6. Multiply along the chain. That is the chain rule.", bn: "তাহলে তেল ১ বাড়লে ফল বাড়ে ২ × ৩ = ৬। শিকল ধরে গুণ করুন। এটাই চেইন রুল।", f: [{ u1: 1 }, { u2: 1 }, { u6: 1, n: 1 }, { _w: 700 }, { u1: 0, u2: 0, u6: 0, n: 0, b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: change something and see what happens to the fruit.", bn: "এবার আপনি: কিছু একটা বদলে দেখুন ফলের দামের কী হয়।", on: {
      b1: { name: "Petrol +2", en: "2 × 2 × 3 = 12. The whole chain passes it on.", bn: "২ × ২ × ৩ = ১২। পুরো শিকল ধরে পৌঁছে গেল।", f: [{ v2: 1 }, { v4: 1 }, { v12: 1 }] },
      b2: { name: "Fixed bus fare", en: "If the fare can't move, that link is ×0, and nothing gets through. 0 × 3 = 0.", bn: "ভাড়া না নড়লে ওই জোড়টা ×০, কিছুই পার হয় না। ০ × ৩ = ০।", f: [{ nx: 1, x1: .2 }, { u1: 1 }, { z: 1 }] }
    } }
  };

  // height of the bowl drawn as M40 70 Q200 330 360 70, a little above the line so the ball rests on it
  function bowl(x) { var t = (x - 40) / 320; return 70 + 520 * t * (1 - t) - 11; }
  function at(x) { return [x, Math.round(bowl(x))]; }
  var BOWL = "M40 70Q200 330 360 70";

  S[10] = {
    a: { cv: ["curve", 0, 0, { d: BOWL, c: "#6fb085", w: 7 }], fg: ["glow", 235, 150, off({ w: 120, h: 60, c: "#dfe6ec" })], bl: ["paint", 72, at(72)[1], { c: "#d9673a", s: 1.3 }], lo: txt(200, 235, "Lowest: fewest mistakes", "সবচেয়ে নিচু: ভুল সবচেয়ে কম", 14, 1), fs: say(120, 45, "Thick fog!", "ঘন কুয়াশা!"), ok: say(200, 130, "Reached!", "পৌঁছে গেছি!", "good"), sl: say(200, 130, "Still far away...", "এখনো অনেক দূর..."), bg: say(200, 130, "Jumping over it!", "লাফিয়ে পার হচ্ছি!", "bad"), n: sum("new place = old place − step × slope", "নতুন জায়গা = আগের জায়গা − পা × ঢাল"),
      b1: btn(75, 258, "Tiny steps", "খুব ছোট পা", 56), b2: btn(200, 258, "Good steps", "ঠিক মাপের পা", 58), b3: btn(325, 258, "Huge steps", "বিশাল পা", 56) },
    steps: [
      { en: "You are high up and want the lowest point. But the fog is thick and you can't see it.", bn: "আপনি ওপরে, যেতে চান সবচেয়ে নিচে। কিন্তু ঘন কুয়াশা, নিচটা দেখা যায় না।", f: [{ fg: .85, fs: 1 }] },
      { en: "Your feet can feel which way is down. Take a step that way, and feel again.", bn: "পায়ে টের পান কোন দিকটা নিচু। সেদিকে এক পা, তারপর আবার টের নিন।", f: [{ fs: 0, n: 1 }, { bl: at(136) }, { bl: at(168) }] },
      { en: "Near the bottom the slope is gentle, so the steps become small. You have arrived.", bn: "তলার কাছে ঢাল কম, তাই পা-ও ছোট হয়। পৌঁছে গেলেন।", f: [{ bl: at(184) }, { bl: at(192) }, { bl: at(200), fg: 0, ok: 1 }, { _w: 700 }, { ok: 0, n: 0, bl: at(72) }, { b1: 1, b2: 1, b3: 1 }] }
    ],
    tap: { en: "Your turn: how big should your steps be?", bn: "এবার আপনি: কত বড় পা ফেলবেন?", on: {
      b1: { name: "Tiny steps", en: "Safe but very slow. The model takes ages to learn.", bn: "নিরাপদ, কিন্তু খুব ধীর। মডেলের শিখতে অনেক সময় লাগে।", f: [{ bl: at(79) }, { bl: at(86) }, { bl: at(93) }, { bl: at(100), sl: 1 }] },
      b2: { name: "Good steps", en: "Just right. The step size is called the learning rate.", bn: "একদম ঠিক। পায়ের এই মাপের নাম লার্নিং রেট।", f: [{ bl: at(136) }, { bl: at(168) }, { bl: at(184) }, { bl: at(200), ok: 1 }] },
      b3: { name: "Huge steps", en: "Too big! You jump from side to side and never settle.", bn: "বেশি বড়! এপাশ-ওপাশ লাফাচ্ছেন, থামছেনই না।", f: [{ bl: at(325) }, { bl: at(68) }, { bl: at(335), bg: 1 }, { bl: at(55) }, { bl: at(345) }] }
    } }
  };

  S[11] = {
    a: { c1: ["curve", 0, 0, { d: BOWL, c: B, w: 7 }], c2: ["curve", 0, 0, off({ d: "M30 80C60 80 70 170 110 170S160 110 190 110S230 210 280 210S350 70 370 70", c: Y, w: 7 })], bl: ["paint", 80, at(80)[1], { c: "#d9673a", s: 1.3 }], t1: txt(200, 40, "Convex: a bowl", "কনভেক্স: বাটি", 17, 1), t2: txt(200, 40, "Not convex: a bumpy field", "কনভেক্স নয়: উঁচু-নিচু মাঠ", 17), ok: say(200, 135, "True bottom", "আসল তলা", "good"), st: say(110, 118, "Stuck here!", "এখানেই আটকে গেল!", "bad"), ok2: say(290, 155, "The deepest one", "সবচেয়ে গভীর", "good"),
      b1: btn(75, 254, "Bowl", "বাটি", 42), b2: btn(195, 254, "Field, from left", "মাঠ, বাঁ থেকে", 62), b3: btn(327, 254, "Field, from right", "মাঠ, ডান থেকে", 62) },
    steps: [
      { en: "Drop a marble in a bowl. Wherever you start, it ends at the same bottom.", bn: "বাটিতে মার্বেল ছাড়ুন। যেখান থেকেই ছাড়ুন, থামবে একই তলায়।", f: [{ bl: at(150), _w: 500 }, { bl: at(200), ok: 1 }, { ok: 0, bl: at(320) }, { bl: at(250), _w: 500 }, { bl: at(200), ok: 1 }] },
      { en: "A bumpy field has several holes. The marble may stop in a small one.", bn: "উঁচু-নিচু মাঠে অনেক গর্ত। মার্বেল ছোট একটা গর্তেই থেমে যেতে পারে।", f: [{ c1: 0, t1: 0, ok: 0, c2: 1, t2: 1, bl: [45, 72] }, { bl: [80, 140], _w: 500 }, { bl: [110, 159] }, { st: 1 }] },
      { en: "It can't see that a deeper hole is just over the hump.", bn: "সে জানে না যে ঢিবির ওপারেই আরও গভীর গর্ত আছে।", f: [{ st: 0, ok2: 1 }, { _w: 600 }, { ok2: 0, b1: 1, b2: 1, b3: 1 }] }
    ],
    tap: { en: "Your turn: choose where to drop the marble.", bn: "এবার আপনি: মার্বেল কোথায় ছাড়বেন বেছে নিন।", on: {
      b1: { name: "Bowl", en: "Always the true bottom. With a convex shape you need no luck.", bn: "সবসময় আসল তলা। কনভেক্স হলে কপালের ওপর ভরসা লাগে না।", f: [{ c2: 0, t2: 0, c1: 1, t1: 1, bl: at(60) }, { bl: at(140), _w: 500 }, { bl: at(200), ok: 1 }] },
      b2: { name: "Field, from the left", en: "It stopped in the small hole. Training a neural network can also settle in a place that isn't the best.", bn: "ছোট গর্তেই থামল। নিউরাল নেটওয়ার্কও এমন জায়গায় থামতে পারে যেটা সেরা নয়।", f: [{ bl: [45, 72] }, { bl: [80, 140], _w: 500 }, { bl: [110, 159] }, { st: 1 }] },
      b3: { name: "Field, from the right", en: "This time it found the deepest hole. The starting place mattered.", bn: "এবার সবচেয়ে গভীর গর্তটা পেল। কোথা থেকে শুরু, সেটাই তফাত গড়ে দিল।", f: [{ bl: [355, 68] }, { bl: [320, 160], _w: 500 }, { bl: [280, 199] }, { ok2: 1 }] }
    } }
  };

  // sums of dice: how many ways each total can be made
  function ways(n) { var w = { 0: 1 }; for (var i = 0; i < n; i++) { var x = {}; for (var k in w) for (var d = 1; d < 7; d++) x[+k + d] = (x[+k + d] || 0) + w[k]; w = x; } return w; }
  var BN = "০১২৩৪৫৬৭৮৯";
  function bn(n) { return String(n).replace(/\d/g, function (d) { return BN[d]; }); }

  S[12] = {
    a: { d1: ["dice", 55, 60, { n: 3 }], d2: ["dice", 95, 60, { n: 4 }], e1: ["dice", 55, 60, off({ n: 1 })], e2: ["dice", 95, 60, off({ n: 1 })], f1: ["dice", 55, 60, off({ n: 6 })], f2: ["dice", 95, 60, off({ n: 6 })], s7: txt(135, 66, "= 7", "= ৭", 18, 1), s2: txt(135, 66, "= 2", "= ২", 18), s12: txt(137, 66, "= 12", "= ১২", 18), r7: say(290, 50, "6 ways out of 36", "৩৬-এর মধ্যে ৬ ভাবে", "good"), r2: say(290, 50, "1 way out of 36", "৩৬-এর মধ্যে ১ ভাবে"), al: say(290, 50, "All together: 100%", "সব মিলে: ১০০%", "good") },
    steps: [
      { en: "Throw two dice and add them. The answer can be anything from 2 to 12.", bn: "দুটো ছক্কা ফেলে যোগ করুন। উত্তর ২ থেকে ১২-র মধ্যে যেকোনোটা।", f: [{ d1: { r: 90 }, d2: { r: -90 } }, { d1: { r: 0 }, d2: { r: 0 } }] },
      { en: "But not equally often. Count the ways: taller bar, more likely.", bn: "কিন্তু সবগুলো সমান আসে না। কতভাবে হয় গুনুন: দণ্ড যত উঁচু, সম্ভাবনা তত বেশি।", f: [] },
      { en: "This whole picture is a probability distribution. All the bars together make 100%.", bn: "এই পুরো ছবিটাই সম্ভাবনার বণ্টন। সব দণ্ড মিলে ১০০%।", f: [{ al: 1 }, { _w: 700 }, { al: 0 }] }
    ],
    tap: { en: "Your turn: tap the bar for 2, 7 or 12.", bn: "এবার আপনি: ২, ৭ বা ১২-র দণ্ডে চাপ দিন।", on: {
      b7: { name: "7", en: "7 is the most common: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1.", bn: "৭ সবচেয়ে বেশি আসে: ১+৬, ২+৫, ৩+৪, ৪+৩, ৫+২, ৬+১।", f: [{ r7: 1 }] },
      b2: { name: "2", en: "2 is rare. Only 1+1 makes it.", bn: "২ খুব কম আসে। শুধু ১+১ হলেই হয়।", f: [all("d1 d2 s7", 0), { e1: 1, e2: 1, s2: 1, r2: 1 }] },
      b12: { name: "12", en: "12 is just as rare. Only 6+6 makes it.", bn: "১২-ও তেমনি কম। শুধু ৬+৬ হলেই হয়।", f: [all("d1 d2 s7", 0), { f1: 1, f2: 1, s12: 1, r2: 1 }] }
    } }
  };
  (function () { var w = ways(2); for (var t = 2; t < 13; t++) { S[12].a["b" + t] = ["bar", 50 + (t - 2) * 30, 225, { h: w[t] * 22, c: [2, 7, 12].indexOf(t) < 0 ? B : O, o: 0 }]; S[12].a["n" + t] = txt(50 + (t - 2) * 30, 246, "" + t, bn(t), 14, 1); var f = { _w: 220 }; f["b" + t] = 1; S[12].steps[1].f.push(f); } })();

  S[13] = {
    a: { sl: ["man", 45, 185, lab("Seller", "বিক্রেতা", { c: Y })], q: say(75, 118, "Win 100 taka!", "জিতুন ১০০ টাকা!"), w: ["note", 175, 80, off({ s: .9 })], pd: txt(230, 195, "You paid 10 × 20 = 200", "দিলেন ১০ × ২০ = ২০০", 16), gt: txt(230, 219, "You got back 100", "ফেরত পেলেন ১০০", 16), n: sum("100 × 1/10 = 10", "১০০ × ১/১০ = ১০"), ls: say(255, 45, "10 lost per ticket", "প্রতি টিকিটে লস ১০", "bad"), lk: say(255, 45, "Lucky! +80", "কপাল ভালো! +৮০", "good"), no: say(255, 45, "Nothing. −20", "কিছুই না। −২০", "bad"),
      b1: btn(135, 254, "Buy 1 ticket", "১টা কিনুন", 60), b2: btn(270, 254, "Buy all 10", "১০টাই কিনুন", 62) },
    steps: [
      { en: "A ticket costs 20 taka. One ticket in ten wins 100 taka.", bn: "একটা টিকিট ২০ টাকা। দশটার মধ্যে একটায় পুরস্কার ১০০ টাকা।", f: [{ q: 1 }] },
      { en: "Imagine buying all ten: you pay 200 and get back 100.", bn: "ধরুন দশটাই কিনলেন: দিলেন ২০০, ফেরত পেলেন ১০০।", f: [{ q: 0, pd: 1 }, { w: 1 }, { gt: 1 }] },
      { en: "So on average a ticket brings back 10 but costs 20. That average is the expected value.", bn: "মানে গড়ে একটা টিকিট আনে ১০, কিন্তু খরচ ২০। এই গড়টাই প্রত্যাশিত মান।", f: [{ n: 1 }, { ls: 1 }, { _w: 800 }, { ls: 0, n: 0, w: 0, pd: 0, gt: 0 }, { b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: try your luck, or look at the average.", bn: "এবার আপনি: একটা কিনে দেখুন, বা গড়টা দেখুন।", on: {
      b1: { name: "Buy 1", en: "Nine times out of ten it goes like this. One try can surprise you, but the average doesn't change.", bn: "দশবারের নয়বার এমনই হয়। একবারে চমক হতে পারে, কিন্তু গড় বদলায় না।", f: [{ t6: { s: 1.3 } }, { t6: { s: 1, o: .25 }, no: 1 }] },
      b2: { name: "Buy all 10", en: "Paid 200, got 100. In the long run the seller always wins.", bn: "দিলেন ২০০, পেলেন ১০০। অনেকবার খেললে জেতেন বিক্রেতাই।", f: [{ pd: 1 }, { w: 1 }, { gt: 1, ls: 1 }] }
    } }
  };
  (function () { var a = S[13].a, o = {}; for (var i = 0; i < 10; i++) o["t" + i] = ["slip", 175 + (i % 5) * 42, 105 + Math.floor(i / 5) * 45, { s: 1.25, c: i ? "#ffe9a8" : "#9fd3ae" }]; S[13].a = Object.assign(o, a); })();

  S[14] = {
    a: { lA: ["wire", 60, 110, { dx: 320, dy: 0, c: "#c3ccd6" }], lB: ["wire", 60, 195, { dx: 320, dy: 0, c: "#c3ccd6" }], bA: ["car", 30, 75, { s: .6 }], bB: ["bus", 30, 160, { s: .55 }], md: ["wire", 220, 60, off({ dx: 0, dy: 155, c: "#2f7d5b", d: 1 })], av: txt(220, 50, "Average: 10 minutes", "গড়: ১০ মিনিট", 16), a1: ["paint", 204, 110, off({ c: "#2b6ca3" })], a2: ["paint", 220, 110, off({ c: "#2b6ca3" })], a3: ["paint", 236, 110, off({ c: "#2b6ca3" })], b1: ["paint", 76, 195, off({ c: "#b0413e" })], b2: ["paint", 220, 195, off({ c: "#b0413e" })], b3: ["paint", 364, 195, off({ c: "#b0413e" })],
      na: txt(300, 95, "9, 10, 11", "৯, ১০, ১১", 15), nb: txt(300, 180, "1, 10, 19", "১, ১০, ১৯", 15), va: say(310, 135, "Variance 0.67", "ভ্যারিয়েন্স ০.৬৭", "good"), vb: say(300, 235, "Variance 54", "ভ্যারিয়েন্স ৫৪", "bad"), wt: say(80, 235, "When will it come?", "কখন যে আসবে!") },
    steps: [
      { en: "The blue car comes after 9, 10 or 11 minutes. Always nearly the same.", bn: "নীল গাড়ি আসে ৯, ১০ বা ১১ মিনিটে। প্রায় একই সময়ে।", f: [{ a1: 1, na: 1, _w: 500 }, { a2: 1, _w: 500 }, { a3: 1 }] },
      { en: "The red bus comes after 1, 10 or 19 minutes.", bn: "লাল বাস আসে ১, ১০ বা ১৯ মিনিটে।", f: [{ b1: 1, nb: 1, _w: 500 }, { b2: 1, _w: 500 }, { b3: 1 }] },
      { en: "Both have the same average: 10. But would you trust them the same? The average hides the spread.", bn: "দুটোরই গড় ১০। কিন্তু দুটোকে কি সমান ভরসা করবেন? গড় দেখে ছড়ানোটা বোঝা যায় না।", f: [{ md: 1, av: 1 }] }
    ],
    tap: { en: "Your turn: you have an exam today. Tap the one you would wait for.", bn: "এবার আপনি: আজ আপনার পরীক্ষা। কোনটার জন্য দাঁড়াবেন? চাপ দিন।", on: {
      bA: { name: "Blue car", en: "Wise. Small variance: the numbers stay close to the average.", bn: "বুদ্ধিমানের কাজ। ভ্যারিয়েন্স কম: সংখ্যাগুলো গড়ের কাছেই থাকে।", f: [{ va: 1 }] },
      bB: { name: "Red bus", en: "Risky! Large variance: it could be 1 minute or 19.", bn: "ঝুঁকি আছে! ভ্যারিয়েন্স বেশি: ১ মিনিটও হতে পারে, ১৯-ও।", f: [{ wt: 1 }, { vb: 1 }] }
    } }
  };

  S[15] = {
    a: { t1: txt(200, 40, "1 die: flat", "১টা ছক্কা: সমতল", 17), t2: txt(200, 40, "2 dice: a roof", "২টা ছক্কা: ঘরের চালের মতো", 17), t3: txt(200, 40, "3 dice: a bell", "৩টা ছক্কা: ঘণ্টার মতো", 17), bl: ["curve", 0, 0, off({ d: "M65 214C135 214 150 82 200 82S265 214 335 214", c: O, w: 5 })],
      b1: btn(85, 250, "1 die", "১টা ছক্কা", 48), b2: btn(200, 250, "2 dice", "২টা ছক্কা", 48), b3: btn(315, 250, "3 dice", "৩টা ছক্কা", 48) },
    steps: [
      { en: "Throw one die many times. 1 to 6 all come about equally often. The picture is flat.", bn: "একটা ছক্কা অনেকবার ফেলুন। ১ থেকে ৬ মোটামুটি সমান আসে। ছবিটা সমতল।", f: [{ t1: 1, A: 1 }] },
      { en: "Throw two and add them. The middle comes more often.", bn: "দুটো ফেলে যোগ করুন। মাঝেরগুলো বেশি আসে।", f: [{ t1: 0, A: 0 }, { t2: 1, B: 1 }] },
      { en: "Add three, and a bell appears. The more you add, the more bell-shaped it becomes.", bn: "তিনটা যোগ করলে ঘণ্টার আকার ফুটে ওঠে। যত বেশি যোগ, তত বেশি ঘণ্টার মতো।", f: [{ t2: 0, B: 0 }, { t3: 1, C: 1 }, { bl: 1 }] },
      { en: "This is the central limit theorem. Many small independent things together give a bell.", bn: "এটাই সেন্ট্রাল লিমিট থিওরেম। ছোট ছোট অনেক আলাদা জিনিস মিলে ঘণ্টা বানায়।", f: [{ bl: 0, b1: 1, b2: 1, b3: 1 }] }
    ],
    tap: { en: "Your turn: choose how many dice to add.", bn: "এবার আপনি: কয়টা ছক্কা যোগ করবেন বেছে নিন।", on: {
      b1: { name: "1 die", en: "Flat. One die alone has no favourite.", bn: "সমতল। একটা ছক্কার কোনো প্রিয় সংখ্যা নেই।", f: [{ t3: 0, C: 0, t1: 1, A: 1 }] },
      b2: { name: "2 dice", en: "7 is the peak: it can be made in six ways.", bn: "৭ সবার ওপরে: ছয়ভাবে হয়।", f: [{ t3: 0, C: 0, t2: 1, B: 1 }] },
      b3: { name: "3 dice", en: "3 needs 1+1+1, which is rare. 10 and 11 can be made in 27 ways each.", bn: "৩ পেতে লাগে ১+১+১, খুব কম হয়। ১০ আর ১১ হয় ২৭ ভাবে করে।", f: [{ bl: 1 }] }
    } }
  };
  // three whole bar pictures, one per number of dice
  [["A", 1, 40, 60], ["B", 2, 27, 20], ["C", 3, 17, 4.6]].forEach(function (q) { var w = ways(q[1]), k = Object.keys(w), d = "", x0 = 200 - (k.length - 1) * q[2] / 2; k.forEach(function (t, i) { var x = x0 + i * q[2], h = w[t] * q[3], b = q[2] * .4; d += "M" + (x - b) + " 218h" + 2 * b + "v" + -h + "h" + -2 * b + "z"; }); var o = {}; o[q[0]] = ["curve", 0, 0, off({ d: d, f: [G, V, B][q[1] - 1], c: "none", w: 0 })]; S[15].a = Object.assign(o, S[15].a); });

  S[16] = {
    a: { sk: ["cloud", 60, 32, X], rn: ["rain", 60, 54, X], sn: ["sun", 60, 34, {}], h1: ["dots", 130, 75, { n: 8, cols: 4, c: B }], h2: ["dots", 130, 118, { n: 2, cols: 4, c: "#8fb7d8" }], h3: ["dots", 235, 75, { n: 18, cols: 9, c: Y }], h4: ["dots", 235, 118, { n: 72, cols: 9, c: "#efd9a0" }], k1: txt(150, 58, "Rain 10", "বৃষ্টি ১০", 14, 1), k2: txt(290, 58, "Dry 90", "শুকনো ৯০", 14, 1), kc: txt(60, 86, "With clouds", "মেঘ আছে", 13, 1), kn: txt(60, 123, "No clouds", "মেঘ নেই", 13, 1), q: say(170, 243, "Clouds! Will it rain?", "মেঘ! বৃষ্টি হবে?"), r: say(170, 243, "8 of 26: about 31%", "২৬-এর ৮: প্রায় ৩১%", "good"), r2: say(170, 243, "18 of 26 stay dry", "২৬-এর ১৮ দিন শুকনো"), 
      b: btn(100, 245, "Rainy season", "বর্ষাকাল", 54), m1: txt(200, 130, "Rain 50, dry 50", "বৃষ্টি ৫০, শুকনো ৫০", 17), m2: txt(200, 160, "Clouds: 40 rainy, 10 dry", "মেঘ: ৪০ বৃষ্টির, ১০ শুকনো", 17), m3: say(200, 200, "40 of 50: 80%", "৫০-এর ৪০: ৮০%", "good") },
    steps: [
      { en: "100 days, one dot each. It rained on 10 days (blue) and 90 days were dry (yellow).", bn: "১০০ দিন, একেকটা ফোঁটা একেক দিন। বৃষ্টি ১০ দিন (নীল), শুকনো ৯০ দিন (হলুদ)।", f: [{ h1: { s: 1.05 }, h2: { s: 1.05 } }, { h1: { s: 1 }, h2: { s: 1 } }] },
      { en: "This morning you see black clouds. So forget all days without clouds.", bn: "আজ সকালে কালো মেঘ দেখলেন। তাহলে মেঘ ছাড়া দিনগুলো বাদ দিন।", f: [{ sn: 0, sk: 1, q: 1 }, { h2: .12, h4: .12, kn: .2 }] },
      { en: "26 cloudy days are left: 8 with rain, 18 dry. So the chance is 8 of 26, about 31%.", bn: "থাকল মেঘের ২৬ দিন: ৮ দিন বৃষ্টি, ১৮ দিন শুকনো। তাই সম্ভাবনা ২৬-এর ৮, প্রায় ৩১%।", f: [{ q: 0, r: 1 }, { h1: { s: 1.1 } }, { h1: { s: 1 } }] },
      { en: "Before the clouds it was 10%, now 31%. New evidence changed your mind by the right amount.", bn: "মেঘের আগে ছিল ১০%, এখন ৩১%। নতুন প্রমাণ মত বদলাল, ঠিক যতটা দরকার।", f: [{ r: { s: 1.08 } }, { r: { s: 1 } }, { r: 0, b: 1 }] }
    ],
    tap: { en: "Your turn: tap the blue or yellow cloudy days, or change to the rainy season.", bn: "এবার আপনি: মেঘের নীল বা হলুদ দিনে চাপ দিন, বা বর্ষাকাল করে দেখুন।", on: {
      h1: { name: "Rainy days with clouds", en: "Clouds came on 8 of the 10 rainy days. But that is not the chance of rain!", bn: "বৃষ্টির ১০ দিনের ৮ দিনই মেঘ ছিল। কিন্তু সেটা বৃষ্টির সম্ভাবনা নয়!", f: [{ r: 1, b: 0, h1: { s: 1.1 } }] },
      h3: { name: "Dry days with clouds", en: "Many dry days have clouds too. People often forget these.", bn: "অনেক শুকনো দিনেও মেঘ থাকে। মানুষ এগুলোর কথাই ভুলে যায়।", f: [{ r2: 1, b: 0, h3: { s: 1.05 } }] },
      b: { name: "Rainy season", en: "In the rainy season the same clouds mean 80%. What you knew before matters.", bn: "বর্ষায় একই মেঘ মানে ৮০%। আগে থেকে যা জানেন, সেটাও জরুরি।", f: [all("h1 h2 h3 h4 k1 k2 kc kn", 0), { rn: 1, m1: 1 }, { m2: 1 }, { m3: 1 }] }
    } }
  };

  S[17] = {
    a: { q: ["bag", 200, 95, { s: 1.4, c: "#6b7682", l: ["?", "?"], ly: 14, fs: 26, tc: "#16202e" }], hd: txt(200, 165, "7 red, 3 blue", "৭টা লাল, ৩টা নীল", 17), b3: ["bag", 75, 130, off(lab("30% red", "লাল ৩০%", { s: 1.2, ly: 48 }))], b5: ["bag", 200, 130, off(lab("50% red", "লাল ৫০%", { s: 1.2, ly: 48 }))], b7: ["bag", 325, 130, off(lab("70% red", "লাল ৭০%", { s: 1.2, ly: 48 }))], r3: say(75, 80, "0.9%", "০.৯%", "bad"), r5: say(200, 80, "11.7%", "১১.৭%"), r7: say(325, 80, "26.7%", "২৬.৭%", "good"), w: txt(200, 243, "Chance of getting 7 red in 10", "১০ বারে ৭ লাল পাওয়ার সম্ভাবনা", 15) },
    steps: [
      { en: "You can't see inside the bag. You draw 10 times, putting the marble back each time.", bn: "থলের ভেতর দেখা যায় না। ১০ বার তুললেন, প্রতিবার মার্বেল ফেরত রেখে।", f: [{ q: { r: 8 }, _w: 300 }, { q: { r: -8 }, _w: 300 }, { q: { r: 0 } }] },
      { en: "7 times red, 3 times blue. How much red is in the bag?", bn: "৭ বার লাল, ৩ বার নীল। থলেতে লাল কতটা?", f: [{ hd: 1 }] },
      { en: "Try three guesses. For each one, ask: how likely would 7 red be?", bn: "তিনটা অনুমান করুন। প্রতিটার জন্য ভাবুন: ৭ বার লাল হওয়ার সম্ভাবনা কত?", f: [{ q: 0 }, all("d0 d1 d2 d3 d4 d5 d6 d7 d8 d9", { y: 212 }), { hd: 0, b3: 1, b5: 1, b7: 1, w: 1 }] }
    ],
    tap: { en: "Your turn: tap the bag you think it was.", bn: "এবার আপনি: কোন থলেটা ছিল বলে মনে হয়? চাপ দিন।", on: {
      b3: { name: "30% red", en: "With so little red, 7 out of 10 would almost never happen.", bn: "এত কম লাল থাকলে ১০ বারে ৭ লাল প্রায় হয়ই না।", f: [{ r3: 1 }] },
      b5: { name: "50% red", en: "Possible, but there is a better explanation.", bn: "হতে পারে, তবে এর চেয়ে ভালো ব্যাখ্যা আছে।", f: [{ r5: 1 }] },
      b7: { name: "70% red", en: "The best of the three! This bag makes what you saw most likely. That is maximum likelihood.", bn: "তিনটার মধ্যে সেরা! এই থলে ধরলেই যা দেখলেন তার সম্ভাবনা সবচেয়ে বেশি। এটাই ম্যাক্সিমাম লাইকলিহুড।", f: [{ r3: 1 }, { r5: 1 }, { r7: 1, b7: { s: 1.3 } }] }
    } }
  };
  (function () { var a = S[17].a; for (var i = 0; i < 10; i++) { a["d" + i] = ["paint", 110 + i * 20, 200, off({ c: i < 7 ? "#c0392b" : "#2b6ca3" })]; var f = { _w: 230 }; f["d" + i] = 1; S[17].steps[1].f.splice(i, 0, f); } })();

  S[18] = {
    a: { i1: ["tea", 85, 235, { s: .9 }], i2: ["samosa", 200, 236, {}], i3: ["mango", 315, 235, {}] , s1: txt(85, 190, "Score 2", "নম্বর ২", 17, 1), s2: txt(200, 190, "Score 1", "নম্বর ১", 17, 1), s3: txt(315, 190, "Score 0", "নম্বর ০", 17, 1) },
    steps: [
      { en: "You score three things: tea 2, samosa 1, mango 0. But scores are not percentages.", bn: "তিনটা জিনিসকে নম্বর দিলেন: চা ২, সমুচা ১, আম ০। কিন্তু নম্বর তো শতাংশ নয়।", f: [{ s1: { s: 1.15 } }, { s1: { s: 1 } }] },
      { en: "Softmax turns them into shares that add up to 100%.", bn: "সফটম্যাক্স এগুলোকে ভাগে বদলে দেয়, সব মিলে ১০০%।", f: [{ s1: 0, s2: 0, s3: 0 }, { A1: 1, a1: 1 }, { A2: 1, a2: 1 }, { A3: 1, a3: 1 }] },
      { en: "The winner gets far more, but even the one with 0 keeps a small share.", bn: "যে এগিয়ে সে পায় অনেক বেশি, তবে শূন্য পাওয়া জনও একটু ভাগ পায়।", f: [{ a1: { s: 1.15 } }, { a1: { s: 1 }, a3: { s: 1.15 } }, { a3: { s: 1 } }, { x1: 1, x2: 1 }] }
    ],
    tap: { en: "Your turn: change the scores.", bn: "এবার আপনি: নম্বর বদলে দেখুন।", on: {
      x1: { name: "Tea gets 3", en: "Only one point more, but its share jumps from 66.5% to 84.4%.", bn: "নম্বর বাড়ল মাত্র এক, কিন্তু ভাগ ৬৬.৫% থেকে লাফিয়ে ৮৪.৪%।", f: [all("A1 A2 A3 a1 a2 a3", 0), all("B1 B2 B3 b1 b2 b3", 1)] },
      x2: { name: "All scores equal", en: "Equal scores give equal shares: one third each.", bn: "সবার নম্বর সমান হলে ভাগও সমান: তিন ভাগের এক ভাগ করে।", f: [all("A1 A2 A3 a1 a2 a3", 0), all("C1 C2 C3 c1 c2 c3", 1)] }
    } }
  };
  (function () {
    [["A", "a", [66.5, 24.5, 9]], ["B", "b", [84.4, 11.4, 4.2]], ["C", "c", [33.3, 33.3, 33.3]]].forEach(function (q) { q[2].forEach(function (v, i) { var x = 85 + i * 115, h = v * 1.5; S[18].a[q[0] + (i + 1)] = ["bar", x, 212, off({ h: h, w: 26, c: [O, Y, G][i] })]; S[18].a[q[1] + (i + 1)] = txt(x, 205 - h, v + "%", bn(v) + "%", 17); }); });
    S[18].a.x1 = btn(120, 28, "Tea gets 3", "চায়ের নম্বর ৩", 62); S[18].a.x2 = btn(285, 28, "All equal", "সবার সমান", 56);
  })();

  S[19] = {
    a: { cl: ["cloud", 200, 48, X], rn: ["rain", 200, 70, X], sn: ["sun", 200, 55, {}], p1: ["man", 70, 185, lab("Karim", "করিম", { c: B })], p2: ["woman", 200, 185, lab("Rina", "রিনা", { c: G })], p3: ["man", 330, 185, lab("Tota", "টোটা", { c: O })], s1: say(70, 118, "Rain: 90%", "বৃষ্টি: ৯০%"), s2: say(200, 118, "Rain: 50%", "বৃষ্টি: ৫০%"), s3: say(330, 118, "Rain: 10%", "বৃষ্টি: ১০%"), q: ["say", 70, 255, X], f1: say(70, 118, "Penalty 0.11", "জরিমানা ০.১১", "good"), f2: say(200, 118, "Penalty 0.69", "জরিমানা ০.৬৯"), f3: say(330, 118, "Penalty 2.30", "জরিমানা ২.৩০", "bad"), n: txt(200, 256, "Penalty = −log(chance you gave)", "জরিমানা = −log(যে সম্ভাবনা দিয়েছিলেন)", 14) },
    steps: [
      { en: "Three people guess: will it rain today?", bn: "তিনজন অনুমান করছেন: আজ কি বৃষ্টি হবে?", f: [{ s1: 1 }, { s2: 1 }, { s3: 1 }] },
      { en: "It rains! Now each one pays for how wrong they were.", bn: "বৃষ্টি নামল! এবার যে যতটা ভুল, তার তত জরিমানা।", f: [{ sn: 0, cl: 1 }, { rn: 1 }] },
      { en: "A small penalty for a good guess, a big one for being sure and wrong. That is cross entropy.", bn: "ভালো অনুমানে জরিমানা কম, নিশ্চিত হয়ে ভুল বললে অনেক। এটাই ক্রস এনট্রপি।", f: [{ n: 1 }, { s1: { s: 1.12 } }, { s1: { s: 1 } }] }
    ],
    tap: { en: "Your turn: tap a person to see the penalty.", bn: "এবার আপনি: একজনকে চাপ দিয়ে জরিমানা দেখুন।", on: {
      p1: { name: "Karim", en: "He gave 90% to what really happened. Almost no penalty.", bn: "যা ঘটেছে, তাকে ৯০% দিয়েছিলেন। জরিমানা প্রায় নেই।", f: [{ s1: 0, f1: 1 }] },
      p2: { name: "Rina", en: "She sat on the fence: a medium penalty.", bn: "রিনা মাঝামাঝি ছিলেন: জরিমানাও মাঝারি।", f: [{ s2: 0, f2: 1 }] },
      p3: { name: "Tota", en: "He was sure of the opposite, so he pays about 20 times more than Karim. Models learn by lowering this number.", bn: "উল্টোটা নিয়ে নিশ্চিত ছিলেন, তাই করিমের প্রায় ২০ গুণ জরিমানা। মডেল এই সংখ্যাটা কমিয়েই শেখে।", f: [{ s3: 0, f3: 1 }] }
    } }
  };
  delete S[19].a.q;

  S[20] = {
    a: { g1: ["glow", 105, 135, { w: 88, h: 88, c: "#dcefe2" }], g2: ["glow", 295, 135, { w: 88, h: 88, c: "#e8def3" }], h1: txt(105, 66, "The truth", "আসল", 16, 1), h2: txt(295, 66, "Your belief", "আপনার ধারণা", 16, 1), P1: ["bar", 70, 190, { h: 96, w: 20, c: O }], P2: ["bar", 140, 190, { h: 24, w: 20, c: B }], p1: txt(70, 86, "80%", "৮০%", 14, 1), p2: txt(140, 158, "20%", "২০%", 14, 1), Q1: ["bar", 260, 190, off({ h: 60, w: 20, c: O })], Q2: ["bar", 330, 190, off({ h: 60, w: 20, c: B })], q1: txt(260, 122, "50%", "৫০%", 14), q2: txt(330, 122, "50%", "৫০%", 14),
      M1: ["bar", 260, 190, off({ h: 96, w: 20, c: O })], M2: ["bar", 330, 190, off({ h: 24, w: 20, c: B })], m1: txt(260, 86, "80%", "৮০%", 14), m2: txt(330, 158, "20%", "২০%", 14), W1: ["bar", 260, 190, off({ h: 24, w: 20, c: O })], W2: ["bar", 330, 190, off({ h: 96, w: 20, c: B })], w1: txt(260, 158, "20%", "২০%", 14), w2: txt(330, 86, "80%", "৮০%", 14),
      x1: txt(70, 210, "Tea", "চা", 14, 1), x2: txt(140, 210, "Coffee", "কফি", 14, 1), x3: txt(260, 210, "Tea", "চা", 14, 1), x4: txt(330, 210, "Coffee", "কফি", 14, 1), k1: sum("KL = 0.19", "KL = ০.১৯"), k0: sum("KL = 0", "KL = ০"), k8: sum("KL = 0.83", "KL = ০.৮৩"), b0: btn(75, 252, "80 / 20", "৮০ / ২০", 44), b1: btn(200, 252, "50 / 50", "৫০ / ৫০", 44), b2: btn(325, 252, "20 / 80", "২০ / ৮০", 44) },
    steps: [
      { en: "In your shop 80% of customers really want tea, and 20% want coffee.", bn: "আপনার দোকানে আসলে ৮০% ক্রেতা চান চা, ২০% কফি।", f: [{ p1: { s: 1.15 } }, { p1: { s: 1 }, p2: { s: 1.15 } }, { p2: { s: 1 } }] },
      { en: "But you believe it is half and half. Tea runs out, and coffee is wasted.", bn: "কিন্তু আপনি ভাবেন অর্ধেক-অর্ধেক। চা কম পড়ে, কফি নষ্ট হয়।", f: [{ Q1: 1, q1: 1 }, { Q2: 1, q2: 1 }] },
      { en: "KL divergence puts one number on how far your belief is from the truth: 0.19.", bn: "আপনার ধারণা আসল থেকে কতটা দূরে, কেএল ডাইভারজেন্স তা এক সংখ্যায় বলে: ০.১৯।", f: [{ k1: 1 }, { _w: 800 }, { b0: 1, b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: change your belief. When does KL become 0?", bn: "এবার আপনি: ধারণাটা বদলান। কখন KL শূন্য হয়?", on: {
      b0: { name: "80 / 20", en: "Exactly the truth, so KL is 0. Nothing is wasted.", bn: "হুবহু আসলের মতো, তাই KL শূন্য। কিছুই নষ্ট হয় না।", f: [all("Q1 Q2 q1 q2 k1", 0), all("M1 M2 m1 m2 k0", 1)] },
      b1: { name: "50 / 50", en: "A little off: 0.19. Swap truth and belief and you get 0.22, so it isn't an ordinary distance.", bn: "একটু ভুল: ০.১৯। আসল আর ধারণা উল্টে দিলে ০.২২, তাই এটা সাধারণ দূরত্ব নয়।", f: [{ Q1: { s: 1.05 }, Q2: { s: 1.05 } }, { Q1: { s: 1 }, Q2: { s: 1 } }] },
      b2: { name: "20 / 80", en: "The opposite of the truth: 0.83. The more wrong the belief, the bigger the number.", bn: "আসলের একদম উল্টো: ০.৮৩। ধারণা যত ভুল, সংখ্যা তত বড়।", f: [all("Q1 Q2 q1 q2 k1", 0), all("W1 W2 w1 w2 k8", 1)] }
    } }
  };
})();
