/* Stories for chapter 2. Stage is 400 x 270, the floor starts at y = 222, people stand at y = 190. */
(function () {
  var O = "#d9673a", G = "#2f7d5b", V = "#7a55a5", Y = "#c78a12", B = "#2b6ca3", R = "#b0413e", X = { o: 0 };
  function off(p) { return Object.assign({ o: 0 }, p); }
  var S = window.SCENES = {};

  S[1] = {
    a: {
      cook: ["cook", 40, 190], pot: ["pot", 165, 205], p1: ["pot", 105, 205, X], p2: ["pot", 165, 205, X], p3: ["pot", 225, 205, X],
      k: ["crack", 165, 190, off({ s: 1.8 })], k1: ["crack", 105, 206, X], k2: ["crack", 165, 206, X], k3: ["crack", 225, 206, X],
      g1: ["man", 285, 200, { s: .6, c: B }], g2: ["woman", 308, 200, { s: .6 }], g3: ["man", 430, 200, { s: .6, c: G }], g4: ["woman", 450, 200, { s: .6, c: V }], g5: ["man", 470, 200, { s: .6, c: O }],
      s1: ["say", 325, 140, off({ l: ["Hungry!", "খিদে পেয়েছে!"] })], s2: ["say", 325, 140, off({ l: ["No food!", "খাবার নেই!"], bad: 1 })], s3: ["say", 325, 140, off({ l: ["Yum!", "দারুণ!"], good: 1 })],
      t1: ["text", 165, 60, off({ l: ["Vertical: one BIG pot", "ভার্টিক্যাল: একটা বড় হাঁড়ি"], ly: 0, fs: 17 })], t2: ["text", 165, 60, off({ l: ["Horizontal: many pots", "হরাইজন্টাল: অনেক হাঁড়ি"], ly: 0, fs: 17 })]
    },
    steps: [
      { en: "Two guests, one cook, one small pot. All is well.", bn: "দুজন মেহমান, একজন বাবুর্চি, একটা ছোট হাঁড়ি। সব ঠিক আছে।", f: [{ s3: 1 }] },
      { en: "More guests arrive. One small pot is not enough now.", bn: "আরও মেহমান এলেন। এখন আর এক হাঁড়িতে কুলায় না।", f: [{ s3: 0, g3: [331, 200], g4: [354, 200], g5: [377, 200] }, { s1: 1 }] },
      { en: "Way 1, vertical: buy one giant pot. One computer, made stronger.", bn: "প্রথম উপায়, ভার্টিক্যাল: একটা বিশাল হাঁড়ি কিনুন। মানে একটাই কম্পিউটার, আরও শক্তিশালী।", f: [{ s1: 0, t1: 1, pot: { s: 2, y: 178 } }, { s3: 1 }] },
      { en: "But if the giant pot cracks, nobody eats.", bn: "কিন্তু বিশাল হাঁড়িটা ফাটলে কেউই খেতে পায় না।", f: [{ s3: 0, k: 1 }, { s2: 1 }] },
      { en: "Way 2, horizontal: use three ordinary pots. That means more computers, not bigger ones.", bn: "দ্বিতীয় উপায়, হরাইজন্টাল: তিনটা সাধারণ হাঁড়ি। মানে বড় কম্পিউটার নয়, বেশি কম্পিউটার।", f: [{ s2: 0, k: 0, pot: 0, t1: 0 }, { t2: 1, p1: 1, p2: 1, p3: 1 }, { s3: 1 }] }
    ],
    tap: { en: "Your turn: tap a pot to break it.", bn: "এবার আপনি: একটা হাঁড়িতে চাপ দিয়ে ভেঙে দেখুন।", on: {} }
  };
  [1, 2, 3].forEach(function (n) { var f = { s3: 0 }; f["k" + n] = 1; f["p" + n] = .45; S[1].tap.on["p" + n] = { name: "Pot " + n, en: "One pot broke, but the other two are still cooking. Everyone eats.", bn: "একটা হাঁড়ি ভাঙল, কিন্তু বাকি দুটোয় রান্না চলছে। সবাই খেতে পাবে।", f: [f, { s3: 1 }] }; });

  S[2] = {
    a: {
      c1: ["counter", 330, 55, { s: .85, c: B }], c2: ["counter", 330, 130, { s: .85, c: V }], c3: ["counter", 330, 205, { s: .85, c: O }],
      x1: ["no", 385, 45, X], x2: ["no", 385, 120, X], x3: ["no", 385, 195, X],
      guard: ["guard", 180, 190, off({ l: ["Load balancer", "লোড ব্যালেন্সার"] })],
      v1: ["man", 100, 190, { s: .8, c: G }], v2: ["woman", 65, 190, { s: .8 }], v3: ["man", 30, 190, { s: .8, c: Y }], v4: ["man", -30, 190, { s: .8, c: O }],
      hot: ["say", 290, 20, off({ l: ["Too many!", "এত ভিড়!"], bad: 1 })], go: ["say", 180, 130, off({ l: ["That one is free", "ওই কাউন্টার খালি"] })]
    },
    steps: [
      { en: "A bank with three counters. Think of each counter as a server.", bn: "একটা ব্যাংক, তিনটা কাউন্টার। প্রতিটা কাউন্টারকে একটা সার্ভার ভাবুন।", f: [{ c1: { s: .95 } }, { c1: { s: .85 }, c2: { s: .95 } }, { c2: { s: .85 }, c3: { s: .95 } }, { c3: { s: .85 } }] },
      { en: "With nobody to guide them, all run to counter 1. The others sit idle.", bn: "কেউ বলে দেওয়ার না থাকলে সবাই ছোটে এক নম্বরে। বাকিরা বসে থাকে।", f: [{ v1: [290, 65], v2: [260, 68], v3: [230, 72] }, { hot: 1 }] },
      { en: "Now a guard stands at the door. He is the load balancer.", bn: "এবার দরজায় একজন দারোয়ান দাঁড়ালেন। তিনিই লোড ব্যালেন্সার।", f: [{ hot: 0, v1: [100, 190], v2: [65, 190], v3: [30, 190] }, { guard: 1 }] },
      { en: "He sends each person to a different counter. The work is shared.", bn: "তিনি একেকজনকে একেক কাউন্টারে পাঠান। কাজ ভাগ হয়ে যায়।", f: [{ go: 1, v1: [285, 62] }, { v2: [285, 137] }, { v3: [285, 208] }, { go: 0, v4: [100, 190] }] }
    ],
    tap: { en: "Your turn: tap a counter to close it. Where will the next person go?", bn: "এবার আপনি: একটা কাউন্টারে চাপ দিয়ে বন্ধ করুন। পরের জন কোথায় যাবেন?", on: {
      c1: { name: "Counter 1", en: "Counter 1 is closed, so the guard sends the next person to counter 2.", bn: "এক নম্বর বন্ধ, তাই দারোয়ান পরের জনকে দুই নম্বরে পাঠালেন।", f: [{ x1: 1, c1: .45, v1: 0 }, { v4: [255, 140] }] },
      c2: { name: "Counter 2", en: "Counter 2 is closed, so the guard sends the next person to counter 3.", bn: "দুই নম্বর বন্ধ, তাই দারোয়ান পরের জনকে তিন নম্বরে পাঠালেন।", f: [{ x2: 1, c2: .45, v2: 0 }, { v4: [255, 208] }] },
      c3: { name: "Counter 3", en: "Counter 3 is closed, so the guard sends the next person to counter 1.", bn: "তিন নম্বর বন্ধ, তাই দারোয়ান পরের জনকে এক নম্বরে পাঠালেন।", f: [{ x3: 1, c3: .45, v3: 0 }, { v4: [255, 65] }] }
    } }
  };

  S[3] = {
    a: {
      road: ["wire", 110, 226, { dx: 215, dy: 0, d: 1, c: "#a9744a" }], shop: ["shop", 346, 190, { l: ["Shop (database)", "দোকান (ডেটাবেস)"], ly: 52, fs: 12.5 }],
      table: ["table", 60, 200, { l: ["Table (cache)", "টেবিল (ক্যাশ)"], ly: 52, fs: 13 }], woman: ["woman", 135, 190, { c: V }], salt: ["salt", 350, 200, X],
      slow: ["say", 240, 110, off({ l: ["Slow: 20 minutes", "দেরি: ২০ মিনিট"], bad: 1 })], fast: ["say", 110, 110, off({ l: ["Fast: 2 seconds", "ঝটপট: ২ সেকেন্ড"], good: 1 })],
      old: ["say", 90, 110, off({ l: ["Empty! Go once", "শেষ! একবার যাই"] })]
    },
    steps: [
      { en: "The curry needs salt, but there is none on the table.", bn: "তরকারিতে লবণ লাগবে, কিন্তু টেবিলে নেই।", f: [{ woman: { s: 1.08 } }, { woman: { s: 1 } }] },
      { en: "She walks all the way to the shop. The shop is like the main database: it has everything, but it is far.", bn: "তাঁকে অনেকটা হেঁটে দোকানে যেতে হলো। দোকান হলো আসল ডেটাবেস: সব আছে, কিন্তু দূরে।", f: [{ woman: [300, 190], slow: 1 }, { salt: 1 }, { woman: [135, 190], salt: [160, 185] }] },
      { en: "This time she leaves the salt on the table. That is caching: keep a copy close by.", bn: "এবার লবণটা টেবিলেই রেখে দিলেন। এটাই ক্যাশিং: কপি হাতের কাছে রাখা।", f: [{ slow: 0, salt: [60, 180] }] },
      { en: "Next time, the salt is right there. No walking.", bn: "পরের বার লবণ হাতের কাছেই। হাঁটতে হলো না।", f: [{ woman: [105, 190] }, { salt: [90, 165], fast: 1 }, { salt: [60, 180] }] }
    ],
    tap: { en: "Your turn: tap the salt to use it, or tap the shop to buy a new one.", bn: "এবার আপনি: লবণে চাপ দিয়ে ব্যবহার করুন, বা দোকানে চাপ দিয়ে নতুন আনুন।", on: {
      salt: { name: "Salt", en: "Found on the table. This is a cache hit.", bn: "টেবিলেই পেলেন। একে বলে ক্যাশ হিট।", f: [{ fast: 0 }, { salt: [90, 165], fast: 1 }, { salt: [60, 180] }] },
      shop: { name: "Shop", en: "The table copy was old, so she fetched a fresh one. A cache must be refreshed sometimes.", bn: "টেবিলেরটা পুরোনো, তাই নতুন আনলেন। ক্যাশও মাঝে মাঝে বদলাতে হয়।", f: [{ fast: 0, salt: 0, old: 1 }, { old: 0, woman: [300, 190] }, { salt: { x: 325, y: 185, o: 1 } }, { woman: [105, 190], salt: [130, 185] }, { salt: [60, 180] }] }
    } }
  };

  S[4] = {
    a: {
      far: ["wire", 80, 200, { dx: 270, dy: 0, d: 1, c: "#b0312a" }], near: ["wire", 300, 200, off({ dx: 50, dy: 0, c: G, w: 5 })],
      fac: ["factory", 50, 190, { l: ["Main server", "মূল সার্ভার"] }], sA: ["shop", 160, 75, off({ s: .8, c: V, l: ["Sylhet copy", "সিলেটের কপি"], ly: 48 })], sB: ["shop", 270, 190, off({ s: .8, c: O, l: ["Dhaka copy", "ঢাকার কপি"], ly: 58 })],
      me: ["woman", 365, 190, { c: B, l: ["You, Dhaka", "আপনি, ঢাকা"], fs: 13 }], u2: ["man", 235, 75, off({ s: .8, c: G })],
      p: ["soap", 50, 180, X], q: ["soap", 50, 180, off({ c: "#8fc4e5" })], p2: ["soap", 270, 185, X], p3: ["soap", 160, 75, X],
      slow: ["say", 200, 135, off({ l: ["A long way...", "অনেক দূর..."], bad: 1 })], fast: ["say", 320, 125, off({ l: ["Quick!", "ঝটপট!"], good: 1 })]
    },
    steps: [
      { en: "The soap factory is in a faraway city. A website's main server is like that.", bn: "সাবানের কারখানা দূরের শহরে। ওয়েবসাইটের মূল সার্ভারও এমন দূরে থাকে।", f: [{ fac: { s: 1.1 } }, { fac: { s: 1 } }] },
      { en: "If every soap comes straight from the factory, you wait a long time.", bn: "প্রতিটা সাবান সোজা কারখানা থেকে এলে অনেকক্ষণ অপেক্ষা করতে হয়।", f: [{ p: 1, slow: 1 }, { p: [150, 190] }, { p: [240, 190] }, { p: [335, 190] }] },
      { en: "So copies are kept in corner shops in many cities. That is a CDN.", bn: "তাই নানা শহরের পাড়ার দোকানে কপি রাখা হয়। এটাই সিডিএন।", f: [{ p: 0, slow: 0, far: .25 }, { sA: 1, sB: 1, p: { x: 50, y: 180 } }, { p: { o: 1, x: 160, y: 75 }, q: { o: 1, x: 270, y: 185 } }, { p: 0, q: 0 }] },
      { en: "Now you buy from the nearest shop. It arrives at once.", bn: "এখন আপনি সবচেয়ে কাছের দোকান থেকে নেন। সঙ্গে সঙ্গে হাতে।", f: [{ near: 1, p2: 1 }, { p2: [335, 190], fast: 1 }] }
    ],
    tap: { en: "Your turn: tap a shop to see who it serves.", bn: "এবার আপনি: একটা দোকানে চাপ দিয়ে দেখুন সে কাকে দেয়।", on: {
      sA: { name: "Sylhet shop", en: "Someone in Sylhet gets the Sylhet copy. Nobody bothers the factory.", bn: "সিলেটের মানুষ পান সিলেটের কপি। কারখানাকে কেউ বিরক্ত করে না।", f: [{ fast: 0, u2: 1, p2: 0 }, { p3: 1 }, { p3: [215, 78] }] },
      sB: { name: "Dhaka shop", en: "You are in Dhaka, so you get the Dhaka copy.", bn: "আপনি ঢাকায়, তাই পেলেন ঢাকার কপি।", f: [{ fast: 0, p2: { x: 270, y: 185 } }, { p2: [335, 190], fast: 1 }] },
      fac: { name: "Factory", en: "When the factory makes something new, it sends fresh copies to the shops.", bn: "কারখানা নতুন কিছু বানালে দোকানগুলোয় নতুন কপি পাঠায়।", f: [{ fast: 0, p2: 0, p: { x: 50, y: 180 }, q: { x: 50, y: 180 } }, { p: 1, q: 1 }, { p: [160, 75], q: [270, 185] }] }
    } }
  };

  S[5] = {
    a: {
      t: ["woman", 60, 190, { c: G }], big: ["book", 200, 175, { s: 1.7, c: R, l: ["2,000 names", "২০০০ নাম"], ly: 38, fs: 11 }],
      b1: ["book", 180, 190, off({ c: O, l: ["Class 3", "ক্লাস থ্রি"] })], b2: ["book", 260, 190, off({ c: G, l: ["Class 4", "ক্লাস ফোর"] })], b3: ["book", 340, 190, off({ c: B, l: ["Class 5", "ক্লাস ফাইভ"] })],
      lens: ["lens", 130, 160, X], ask: ["say", 95, 115, off({ l: ["Where is Rina?", "রিনা কোথায়?"] })], slow: ["say", 260, 85, off({ l: ["Page 1... 2... 3...", "পাতা ১... ২... ৩..."], bad: 1 })],
      rule: ["say", 190, 80, off({ l: ["Rule: look at the class", "নিয়ম: ক্লাস দেখো"] })], ok: ["ok", 340, 150, X], ok1: ["ok", 180, 150, X], ok2: ["ok", 260, 150, X]
    },
    steps: [
      { en: "A school keeps 2,000 names in one giant register.", bn: "স্কুলের দুই হাজার নাম একটাই বিশাল খাতায়।", f: [{ big: { s: 1.85 } }, { big: { s: 1.7 } }] },
      { en: "To find Rina, the teacher turns page after page. It is slow.", bn: "রিনাকে খুঁজতে আপাকে পাতার পর পাতা উল্টাতে হয়। অনেক দেরি।", f: [{ ask: 1, lens: { o: 1, x: 170, y: 150 } }, { lens: [220, 170], slow: 1 }, { lens: [180, 200] }, { lens: [225, 150] }] },
      { en: "So the register is split: one book for each class. Each part is a shard, kept on its own computer.", bn: "তাই খাতাটা ভাগ হলো: প্রতি ক্লাসের আলাদা খাতা। প্রতিটা ভাগ একটা শার্ড, থাকে আলাদা কম্পিউটারে।", f: [{ ask: 0, slow: 0, lens: 0, big: { s: .5, o: 0 } }, { b1: 1 }, { b2: 1 }, { b3: 1 }] },
      { en: "Rina is in class 5. The teacher opens only the class 5 book.", bn: "রিনা ক্লাস ফাইভে। আপা শুধু ক্লাস ফাইভের খাতাটাই খোলেন।", f: [{ rule: 1 }, { lens: { o: 1, x: 340, y: 185 }, b3: { s: 1.15 } }, { ok: 1 }] }
    ],
    tap: { en: "Your turn: Karim is in class 3. Which book should you open? Tap it.", bn: "এবার আপনি: করিম ক্লাস থ্রিতে। কোন খাতা খুলবেন? চাপ দিন।", on: {
      b1: { name: "Class 3 book", en: "Right! Class 3's book has Karim, and the other books stay closed.", bn: "ঠিক! ক্লাস থ্রির খাতাতেই করিম, বাকি খাতা খুলতেই হলো না।", f: [{ ok: 0, b3: { s: 1 }, lens: [180, 185] }, { ok1: 1, b1: { s: 1.15 } }] },
      b2: { name: "Class 4 book", en: "Not here. The rule says class 3, so try the first book.", bn: "এখানে নেই। নিয়ম বলছে ক্লাস থ্রি, প্রথম খাতাটা দেখুন।", f: [{ ok: 0, b3: { s: 1 }, lens: [260, 185] }, { b2: { r: 6 }, _w: 200 }, { b2: { r: -6 }, _w: 200 }, { b2: { r: 0 } }] },
      b3: { name: "Class 5 book", en: "Not here. That is Rina's class. Karim is in class 3.", bn: "এখানে নেই। এটা রিনার ক্লাস, করিম ক্লাস থ্রিতে।", f: [{ ok: 0, b3: { s: 1 } }, { b3: { r: 6 }, _w: 200 }, { b3: { r: -6 }, _w: 200 }, { b3: { r: 0 } }] }
    } }
  };

  S[6] = {
    a: {
      cup: ["cupboard", 80, 188, { l: ["Your cupboard", "আপনার আলমারি"] }], h1: ["house", 215, 190, off({ l: ["Brother's house", "ভাইয়ের বাড়ি"], fs: 13 })], h2: ["house", 330, 190, off({ c: G, l: ["Sister's house", "বোনের বাড়ি"], fs: 13 })],
      d: ["paper", 80, 185, {}], c1: ["paper", 80, 185, X], c2: ["paper", 80, 185, X], w: ["water", 80, 200, off({ y: 260 })], w1: ["water", 215, 260, X], w2: ["water", 330, 260, X],
      n: ["no", 80, 120, X], n1: ["no", 215, 120, X], n2: ["no", 330, 120, X], k: ["ok", 80, 120, X], k1: ["ok", 215, 120, X], k2: ["ok", 330, 120, X],
      say: ["say", 200, 60, off({ l: ["Still safe!", "দলিল নিরাপদ!"], good: 1 })]
    },
    steps: [
      { en: "Your land papers are in one cupboard only. That is risky.", bn: "জমির দলিল শুধু একটা আলমারিতে। এতে ভয় আছে।", f: [{ d: { s: 1.2 } }, { d: { s: 1 } }] },
      { en: "Make copies, and keep them at your brother's and sister's houses. Each copy is a replica.", bn: "কপি বানিয়ে ভাই আর বোনের বাড়িতেও রাখুন। প্রতিটা কপি একটা রেপ্লিকা।", f: [{ h1: 1, h2: 1 }, { c1: 1, c2: 1 }, { c1: [215, 185], c2: [330, 185] }] },
      { en: "One day water gets into your cupboard, and the paper is ruined.", bn: "একদিন আলমারিতে পানি ঢুকল, দলিলটা নষ্ট।", f: [{ w: { o: 1, y: 200 } }, { d: .15, n: 1 }] },
      { en: "But the copies are safe. Nothing is lost.", bn: "কিন্তু কপিগুলো ঠিক আছে। কিছুই হারায়নি।", f: [{ k1: 1, k2: 1, say: 1 }] },
      { en: "Dry the cupboard and make a new copy from your brother's. All three are ready again.", bn: "আলমারি শুকিয়ে ভাইয়েরটা থেকে আবার কপি নিন। তিনটাই আবার তৈরি।", f: [{ say: 0, w: 0, n: 0 }, { d: { x: 215, y: 185, o: 0 } }, { d: 1 }, { d: [80, 185] }, { k: 1 }] }
    ],
    tap: { en: "Your turn: tap a place to flood it. Is the paper lost?", bn: "এবার আপনি: একটা জায়গায় চাপ দিয়ে পানি ঢুকিয়ে দিন। দলিল কি হারাবে?", on: {
      cup: { name: "Cupboard", en: "Two copies are still left.", bn: "এখনো দুটো কপি রয়ে গেছে।", f: [{ k: 0, w: { x: 80, y: 200, o: 1 } }, { d: .15, n: 1 }, { say: 1 }] },
      h1: { name: "Brother's house", en: "You and your sister still have copies.", bn: "আপনার আর বোনের কাছে কপি আছে।", f: [{ k1: 0, w1: { y: 200, o: 1 } }, { c1: .15, n1: 1 }, { say: 1 }] },
      h2: { name: "Sister's house", en: "You and your brother still have copies.", bn: "আপনার আর ভাইয়ের কাছে কপি আছে।", f: [{ k2: 0, w2: { y: 200, o: 1 } }, { c2: .15, n2: 1 }, { say: 1 }] }
    } }
  };

  S[7] = {
    a: {
      w1: ["wire", 95, 160, { dx: 105, dy: 0, c: "#39485a" }], w2: ["wire", 200, 160, { dx: 105, dy: 0, c: "#39485a" }], cut: ["no", 200, 160, X],
      A: ["shop", 60, 190, { c: B, l: ["Brother 1", "বড় ভাই"] }], Bb: ["shop", 340, 190, { c: G, l: ["Brother 2", "ছোট ভাই"] }],
      fan: ["fan", 200, 85, { l: ["The last fan", "শেষ ফ্যান"], ly: 46 }], c1: ["man", 125, 195, off({ s: .85, c: O })], c2: ["woman", 275, 195, off({ s: .85, c: V })],
      q: ["say", 100, 130, off({ l: ["I want the fan", "ফ্যানটা চাই"] })], q2: ["say", 300, 130, off({ l: ["Me too", "আমিও চাই"] })],
      wait: ["say", 70, 28, off({ l: ["Please wait", "একটু দাঁড়ান"] })], sold: ["say", 70, 28, off({ l: ["Sold!", "বেচে দিলাম!"], good: 1 })], sold2: ["say", 330, 28, off({ l: ["Sold!", "বেচে দিলাম!"], good: 1 })], oops: ["say", 200, 240, off({ l: ["One fan, sold twice!", "এক ফ্যান, বিক্রি দুবার!"], bad: 1 })],
      C: ["glow", 105, 78, off({ w: 64, h: 24, c: "#cfe3f1", l: ["C: be correct", "C: ভুল বলব না"], ly: 5 })], AA: ["glow", 295, 78, off({ w: 64, h: 24, c: "#cdeadb", l: ["A: answer now", "A: এখনই উত্তর"], ly: 5 })]
    },
    steps: [
      { en: "Two brothers run two shops with one shared stock. They check with each other by phone.", bn: "দুই ভাইয়ের দুই দোকান, মাল একটাই। ফোনে একে অন্যকে জিজ্ঞেস করে নেন।", f: [{ w1: { s: 1.02 } }, { w1: { s: 1 } }] },
      { en: "The phone line is cut. This is the P in CAP: a partition.", bn: "ফোনের লাইন কেটে গেল। এটাই CAP-এর P, মানে পার্টিশন।", f: [{ cut: 1, w1: .25, w2: .25 }] },
      { en: "One fan is left, and both shops have a customer for it.", bn: "ফ্যান আছে একটাই, আর দুই দোকানেই একজন করে ক্রেতা।", f: [{ c1: 1, q: 1 }, { c2: 1, q2: 1 }] },
      { en: "Now you must choose: be correct (C), or answer right away (A). You can't have both.", bn: "এখন একটা বাছতে হবে: ভুল না বলা (C), নাকি এখনই উত্তর দেওয়া (A)। দুটো একসঙ্গে হয় না।", f: [{ q: 0, q2: 0, fan: { y: 145, s: .8 }, cut: 0 }, { C: 1, AA: 1 }] }
    ],
    tap: { en: "Your turn: tap C or A.", bn: "এবার আপনি: C অথবা A-তে চাপ দিন।", on: {
      C: { name: "Choose correctness", en: "You said \"please wait\". The customer is unhappy, but no mistake was made. Banks usually choose this.", bn: "বললেন, \"একটু দাঁড়ান।\" ক্রেতা বিরক্ত, কিন্তু ভুল হয়নি। ব্যাংক সাধারণত এটাই বাছে।", f: [{ AA: .3, wait: 1 }] },
      AA: { name: "Choose availability", en: "Both customers were happy at once, but one fan was sold twice and must be sorted out later. For a \"likes\" count, that kind of error is fine.", bn: "দুই ক্রেতাই খুশি, কিন্তু এক ফ্যান দুবার বিক্রি, পরে সামলাতে হবে। লাইকের সংখ্যায় এমন ভুল হলে ক্ষতি নেই।", f: [{ C: .3, sold: 1 }, { sold2: 1 }, { oops: 1 }] }
    } }
  };

  S[8] = {
    a: { L: ["mic", 200, 70, off({ s: 1.2 })], w: ["woman", 40, 105, off({ s: .85, c: V })], nws: ["say", 200, 25, off({ l: ["Eid is tomorrow!", "কাল ঈদ!"] })],
      t1: ["text", 200, 128, off({ l: ["Strong: all at once", "স্ট্রং: সবাই একসঙ্গে"], ly: 0, fs: 17 })], t2: ["text", 230, 100, off({ l: ["Eventual: a little later", "ইভেনচুয়াল: একটু পরে"], ly: 0, fs: 17 })] },
    steps: [
      { en: "Four houses are waiting for the Eid news. Each house is a computer holding a copy.", bn: "চারটা বাড়ি ঈদের খবরের অপেক্ষায়। প্রতিটা বাড়ি একটা কম্পিউটার, যার কাছে তথ্যের কপি।", f: [{ h1: { s: 1.06 }, h2: { s: 1.06 }, h3: { s: 1.06 }, h4: { s: 1.06 } }, { h1: { s: 1 }, h2: { s: 1 }, h3: { s: 1 }, h4: { s: 1 } }] },
      { en: "Strong consistency: the loudspeaker announces it, and every house knows at the same moment.", bn: "স্ট্রং কনসিস্টেন্সি: মাইকে ঘোষণা হলো, সব বাড়ি একসঙ্গে জানল।", f: [{ L: 1, nws: 1 }, { t1: 1, k1: 1, k2: 1, k3: 1, k4: 1 }] },
      { en: "Now without a loudspeaker. A neighbour carries the news from house to house.", bn: "এবার মাইক নেই। একজন প্রতিবেশী বাড়ি বাড়ি খবর দিচ্ছেন।", f: [{ L: 0, nws: 0, t1: 0, k1: 0, k2: 0, k3: 0, k4: 0 }, { w: 1 }, { k1: 1 }] },
      { en: "For a while some houses know and some don't. That is normal here.", bn: "কিছুক্ষণ কেউ জানে, কেউ জানে না। এখানে এটাই স্বাভাবিক।", f: [{ w: [150, 105] }, { k2: 1, t2: [250, 40] }] },
      { en: "In the end everyone knows. That is eventual consistency.", bn: "শেষে সবাই জেনে গেল। এটাই ইভেনচুয়াল কনসিস্টেন্সি।", f: [{ t2: 1, w: [250, 105] }, { k3: 1 }, { w: [350, 105] }, { k4: 1 }] }
    ],
    tap: { en: "Your turn: tap a house to start new gossip there and watch it spread.", bn: "এবার আপনি: একটা বাড়িতে চাপ দিন, দেখুন খবর কীভাবে ছড়ায়।", on: {} }
  };
  [50, 150, 250, 350].forEach(function (x, i) { S[8].a["h" + (i + 1)] = ["house", x, 190, { c: [R, B, G, V][i] }]; S[8].a["k" + (i + 1)] = ["ok", x + 22, 162, X]; });
  [1, 2, 3, 4].forEach(function (n) {
    var f = [{ k1: 0, k2: 0, k3: 0, k4: 0, w: 0 }], o = {}; o["k" + n] = 1; f.push(o);
    for (var d = 1; d < 4; d++) { var g = {}, any = 0; [n - d, n + d].forEach(function (m) { if (m > 0 && m < 5) { g["k" + m] = 1; any = 1; } }); if (any) f.push(g); }
    S[8].tap.on["h" + n] = { name: "House " + n, en: "The news starts here, then reaches the neighbours, then everyone.", bn: "খবর শুরু হলো এখানে, তারপর পাশের বাড়ি, শেষে সবাই।", f: f };
  });

  S[9] = {
    a: { tb: ["round", 200, 135, { s: 1.15 }],
      A: ["man", 200, 28, { s: .75, c: O }], B: ["man", 330, 190, { s: .75, c: B }], C: ["man", 70, 190, { s: .75, c: G }],
      go: ["say", 335, 235, off({ l: ["I must go home", "আমি বাড়ি যাই"] })] },
    steps: [
      { en: "Guests' plates stand around a round table. Three helpers stand around it too.", bn: "গোল টেবিলে মেহমানদের প্লেট সাজানো। চারপাশে তিনজন পরিবেশনকারী।", f: [{ A: { s: .85 }, B: { s: .85 }, C: { s: .85 } }, { A: { s: .75 }, B: { s: .75 }, C: { s: .75 } }] },
      { en: "Rule: each plate belongs to the next helper going clockwise. The dots show who serves whom.", bn: "নিয়ম: ঘড়ির কাঁটার দিকে গেলে সামনে যাঁকে পাবেন, প্লেট তাঁর। রঙিন ফোঁটা দেখাচ্ছে কে কার।", f: [] },
      { en: "The blue helper goes home. A server has left.", bn: "নীল জামার জন বাড়ি গেলেন। মানে একটা সার্ভার চলে গেল।", f: [{ go: 1 }, { go: 0, B: { x: 440, o: 0 } }] },
      { en: "Only his plates pass to the next helper, the green one. All other plates stay as they were.", bn: "শুধু তাঁর প্লেটগুলোই পেলেন পরের জন, সবুজ জামা। বাকি সব প্লেট আগের মতোই।", f: [] },
      { en: "He comes back, and takes back only his own plates.", bn: "তিনি ফিরে এলেন, আর শুধু নিজের প্লেটগুলোই ফেরত নিলেন।", f: [{ B: { x: 330, o: 1 } }] }
    ],
    tap: { en: "Your turn: tap a helper to send him home. Watch which dots change.", bn: "এবার আপনি: একজনকে চাপ দিয়ে বাড়ি পাঠান। দেখুন কোন ফোঁটার রং বদলায়।", on: {} }
  };
  (function () {
    // helpers stand at 0, 120 and 240 degrees clockwise from the top; a plate belongs to the next helper clockwise
    var at = { A: 360, B: 120, C: 240 }, col = { A: O, B: B, C: G }, deg = [30, 70, 100, 150, 190, 220, 270, 300, 335], s = S[9];
    function owner(d, gone) { return ["B", "C", "A", "B"].filter(function (h, i) { return h !== gone && (at[h] + (i === 3 ? 360 : 0)) >= d; })[0]; }
    function paint(gone) { var f = {}; deg.forEach(function (d, i) { "ABC".split("").forEach(function (h) { f["d" + i + h] = owner(d, gone) === h ? 1 : 0; }); }); return f; }
    deg.forEach(function (d, i) {
      var a = d * Math.PI / 180, x = 200 + 50 * Math.sin(a), y = 135 - 50 * Math.cos(a);
      s.a["p" + i] = ["plate", x, y];
      "ABC".split("").forEach(function (h) { s.a["d" + i + h] = ["paint", x, y, off({ c: col[h], s: .85 })]; });
    });
    s.steps[1].f = [paint()]; s.steps[3].f = [paint("B")]; s.steps[4].f.push(paint());
    [["A", "orange", "কমলা", "blue", "নীল"], ["B", "blue", "নীল", "green", "সবুজ"], ["C", "green", "সবুজ", "orange", "কমলা"]].forEach(function (h) {
      var f = {}; f[h[0]] = { o: .1 };
      s.tap.on[h[0]] = { name: h[1] + " helper", en: "Only the " + h[1] + " plates changed hands. They went to the " + h[3] + " helper.", bn: "শুধু " + h[2] + " প্লেটগুলোর হাত বদলাল, গেল " + h[4] + " জামার জনের কাছে।", f: [f, paint(h[0])] };
    });
  })();

  S[10] = {
    a: {
      board: ["board", 215, 80, { l: ["Order board (queue)", "অর্ডারের বোর্ড (কিউ)"], ly: 46 }], w: ["waiter", 60, 190, { l: ["Waiter", "ওয়েটার"] }], cook: ["cook", 300, 190, { l: ["Cook", "বাবুর্চি"] }], pot: ["pot", 355, 205],
      s1: ["slip", 60, 190, X], s2: ["slip", 60, 190, off({ c: "#cfe6f3" })], s3: ["slip", 60, 190, off({ c: "#d6ecd9" })], s4: ["slip", 60, 190, off({ c: "#f6cfc4" })],
      b1: ["say", 75, 130, off({ l: ["Next table!", "পরের টেবিল!"] })], ok: ["ok", 355, 150, X]
    },
    steps: [
      { en: "The waiter writes an order and pins it on the board.", bn: "ওয়েটার অর্ডার লিখে বোর্ডে গেঁথে দিলেন।", f: [{ s1: 1 }, { w: [120, 190], s1: [120, 160] }, { s1: [245, 80] }] },
      { en: "He doesn't wait for the cooking. He goes straight to the next table.", bn: "রান্না শেষ হওয়ার জন্য দাঁড়ালেন না। সোজা পরের টেবিলে গেলেন।", f: [{ w: [60, 190], b1: 1 }, { s2: 1, b1: 0 }, { s2: [215, 80] }, { s3: 1 }, { s3: [185, 80] }] },
      { en: "The cook takes the oldest order first and works at his own speed.", bn: "বাবুর্চি আগে সবচেয়ে পুরোনো অর্ডারটা নেন, নিজের গতিতে রাঁধেন।", f: [{ s1: [300, 185] }, { s1: { x: 355, y: 190, o: 0 }, s2: [245, 80], s3: [215, 80] }, { ok: 1 }] }
    ],
    tap: { en: "Your turn: tap the waiter to add an order, or the cook to finish one.", bn: "এবার আপনি: ওয়েটারকে চাপলে নতুন অর্ডার, বাবুর্চিকে চাপলে একটা রান্না শেষ।", on: {
      w: { name: "Waiter", en: "A new order joins the end of the line. The waiter is free again at once.", bn: "নতুন অর্ডার লাইনের শেষে বসল। ওয়েটার সঙ্গে সঙ্গে আবার খালি।", f: [{ ok: 0, s4: 1 }, { s4: [185, 80] }, { b1: 1 }] },
      cook: { name: "Cook", en: "The oldest order is cooked, and the others move up.", bn: "সবচেয়ে পুরোনো অর্ডারটা রান্না হলো, বাকিরা এক ঘর এগোল।", f: [{ ok: 0, s2: [300, 185] }, { s2: { x: 355, y: 190, o: 0 }, s3: [245, 80] }, { ok: 1 }] }
    } }
  };

  S[11] = {
    a: {
      truck: ["truck", 320, 192, { s: 1.15 }], rule: ["say", 310, 110, { l: ["Only 2 per person", "একজনে ২টার বেশি না"] }],
      g: ["man", 130, 190, { c: R }], q1: ["woman", 85, 190, { c: V, s: .9 }], q2: ["man", 45, 190, { c: G, s: .9 }],
      o1: ["oil", 300, 180, X], o2: ["oil", 300, 180, X], o3: ["oil", 300, 180, X], o4: ["oil", 300, 180, X], o5: ["oil", 300, 180, X],
      more: ["say", 175, 130, off({ l: ["One more!", "আরেকটা দিন!"] })], no: ["say", 215, 62, off({ l: ["Limit reached, wait", "সীমা শেষ, পরে আসুন"], bad: 1 })], mine: ["say", 110, 70, off({ l: ["Everyone gets some!", "সবাই পাচ্ছে!"], good: 1 })]
    },
    steps: [
      { en: "A truck sells oil at a fair price. The rule: only 2 bottles per person.", bn: "ট্রাকে ন্যায্য দামে তেল বিক্রি হচ্ছে। নিয়ম: একজন ২ বোতলের বেশি পাবেন না।", f: [{ rule: { s: 1.12 } }, { rule: { s: 1 } }] },
      { en: "The first man takes one bottle, then a second. Both are fine.", bn: "প্রথমজন এক বোতল নিলেন, তারপর আরেকটা। দুটোই ঠিক আছে।", f: [{ g: [210, 190] }, { o1: 1 }, { o1: [185, 200] }, { o2: 1 }, { o2: [235, 200] }] },
      { en: "He asks for a third. \"No, please wait.\" That is rate limiting.", bn: "তৃতীয়টা চাইলেন। \"না, একটু অপেক্ষা করুন।\" এটাই রেট লিমিটিং।", f: [{ more: 1 }, { more: 0, no: 1 }, { g: { r: 4 }, _w: 200 }, { g: { r: -4 }, _w: 200 }, { g: { r: 0 } }] },
      { en: "So there is oil left for the people behind him.", bn: "তাই পেছনের মানুষদের জন্যও তেল থাকল।", f: [{ no: 0, o1: 0, o2: 0, g: { o: 0 } }, { q1: [210, 190], q2: [130, 190] }, { o3: 1 }, { o3: [185, 200], mine: 1 }] }
    ],
    tap: { en: "Your turn: tap the woman to ask for more, or the truck to remove the rule.", bn: "এবার আপনি: মহিলাকে চাপলে তিনি আরও চাইবেন, ট্রাকে চাপলে নিয়মটা উঠে যাবে।", on: {
      q1: { name: "Woman in line", en: "Her second bottle is allowed. A third one would be refused.", bn: "দ্বিতীয় বোতল পেলেন। তৃতীয়টা চাইলে আর পেতেন না।", f: [{ mine: 0, o4: 1 }, { o4: [235, 200] }, { more: 1 }, { more: 0, no: 1 }] },
      truck: { name: "Truck", en: "Without the rule she takes everything, and the man behind gets nothing. A server can be emptied like this too.", bn: "নিয়ম না থাকলে তিনিই সব নিলেন, পেছনের জন খালি হাতে। সার্ভারও এভাবেই কাবু হয়।", f: [{ mine: 0, rule: 0, o4: 1, o5: 1, o1: { x: 300, y: 180, o: 1 } }, { o4: [235, 200], o5: [165, 200], o1: [255, 200] }, { q2: { r: 8 } }] }
    } }
  };

  S[12] = {
    a: {
      d1: ["door", 330, 55, { s: .8, c: R, l: ["Heart", "হৃদ্‌রোগ"], ly: 50 }], d2: ["door", 250, 55, { s: .8, c: G, l: ["Eyes", "চোখ"], ly: 50 }], d3: ["door", 170, 55, { s: .8, c: B, l: ["Teeth", "দাঁত"], ly: 50 }],
      desk: ["desk", 250, 190, off({ l: ["Reception (gateway)", "রিসেপশন (গেটওয়ে)"] })], p: ["man", 60, 190, { c: Y }], card: ["slip", 85, 185, X],
      lost: ["say", 100, 125, off({ l: ["Which room?", "কোন ঘরে যাব?"], bad: 1 })], chk: ["say", 250, 124, off({ l: ["Card is fine", "কার্ড ঠিক আছে"], good: 1 })],
      thief: ["man", 60, 190, off({ c: "#39485a" })], stop: ["say", 250, 124, off({ l: ["No card, no entry", "কার্ড ছাড়া ঢোকা মানা"], bad: 1 })]
    },
    steps: [
      { en: "A big hospital with many rooms. The patient doesn't know where to go.", bn: "বড় হাসপাতাল, অনেক ঘর। রোগী জানেন না কোথায় যাবেন।", f: [{ p: [120, 190], lost: 1 }, { p: [60, 190] }] },
      { en: "Now there is a reception at the front. That is the API gateway: one front door.", bn: "এবার সামনে একটা রিসেপশন। এটাই এপিআই গেটওয়ে: একটাই সদর দরজা।", f: [{ lost: 0, desk: 1 }] },
      { en: "Reception first checks his card: who are you?", bn: "রিসেপশন আগে কার্ড দেখে: আপনি কে?", f: [{ p: [165, 190], card: { x: 190, y: 185, o: 1 } }, { card: [225, 180] }, { chk: 1 }] },
      { en: "Then it sends him to the right room. He never had to search.", bn: "তারপর ঠিক ঘরে পাঠিয়ে দেয়। তাঁকে খুঁজতে হলো না।", f: [{ chk: 0, card: 0 }, { d1: { s: .92 }, p: { x: 330, y: 65, s: .6 } }, { p: 0 }, { d1: { s: .8 }, p: { x: 165, y: 190, s: 1 } }, { p: 1 }] }
    ],
    tap: { en: "Your turn: tap a room to send the patient there, or tap reception to see a stranger stopped.", bn: "এবার আপনি: একটা ঘরে চাপ দিয়ে রোগী পাঠান, বা রিসেপশনে চাপ দিয়ে দেখুন অচেনা লোক এলে কী হয়।", on: {
      desk: { name: "Reception", en: "A stranger with no card is stopped right at the front. The rooms inside stay safe.", bn: "কার্ড ছাড়া অচেনা লোক সামনেই আটকে গেল। ভেতরের ঘরগুলো নিরাপদ।", f: [{ p: 0, thief: 1 }, { thief: [165, 190] }, { stop: 1 }, { thief: [40, 190] }] }
    } }
  };
  [["d1", 330, "heart", "হৃদ্‌রোগের"], ["d2", 250, "eye", "চোখের"], ["d3", 170, "tooth", "দাঁতের"]].forEach(function (d) { S[12].tap.on[d[0]] = { name: d[2] + " room", en: "Reception checks the card, then sends him to the " + d[2] + " doctor.", bn: "রিসেপশন কার্ড দেখে তাঁকে " + d[3] + " ডাক্তারের কাছে পাঠাল।", f: [{ chk: 1 }, { chk: 0, p: { x: d[1], y: 65, s: .6 } }] }; });

  S[13] = {
    a: {
      big: ["shop", 200, 165, { s: 1.75, l: ["Everything shop", "সব এক দোকানে"], ly: 46, fs: 9 }],
      s1: ["shop", 75, 190, off({ c: B, l: ["Fish", "মাছ"] })], s2: ["shop", 200, 190, off({ c: V, l: ["Cloth", "কাপড়"] })], s3: ["shop", 325, 190, off({ c: G, l: ["Medicine", "ওষুধ"] })],
      f: ["fish", 75, 120, X], c: ["cloth", 200, 120, X], m: ["med", 325, 120, X],
      n: ["no", 200, 85, X], n1: ["no", 75, 160, X], n2: ["no", 200, 160, X], n3: ["no", 325, 160, X], k1: ["ok", 110, 155, X], k2: ["ok", 235, 155, X], k3: ["ok", 360, 155, X],
      t1: ["text", 200, 40, { l: ["Monolith: one big program", "মনোলিথ: একটা বড় প্রোগ্রাম"], ly: 0, fs: 17 }], t2: ["text", 200, 40, off({ l: ["Microservices: many small ones", "মাইক্রোসার্ভিস: অনেক ছোট প্রোগ্রাম"], ly: 0, fs: 17 })],
      b: ["say", 330, 95, off({ l: ["Nothing today!", "আজ কিছুই নেই!"], bad: 1 })]
    },
    steps: [
      { en: "One shop sells fish, cloth and medicine together. That is a monolith. It is easy to start.", bn: "এক দোকানেই মাছ, কাপড়, ওষুধ। এটাই মনোলিথ। শুরু করা সহজ।", f: [{ big: { s: 1.85 } }, { big: { s: 1.75 } }] },
      { en: "But if the fish corner floods, the whole shop closes.", bn: "কিন্তু মাছের কোণায় পানি উঠলে পুরো দোকানই বন্ধ।", f: [{ big: .5, n: 1 }, { b: 1 }] },
      { en: "Now three separate shops, each doing one job. These are microservices.", bn: "এবার তিনটা আলাদা দোকান, একেকটার একেক কাজ। এগুলোই মাইক্রোসার্ভিস।", f: [{ big: { s: .6, o: 0 }, n: 0, b: 0, t1: 0 }, { t2: 1, s1: 1, s2: 1, s3: 1 }, { f: 1, c: 1, m: 1 }] },
      { en: "They need more care: three rents, three locks, three keys.", bn: "তবে ঝামেলাও বেশি: তিনটা ভাড়া, তিনটা তালা, তিনটা চাবি।", f: [{ s1: { s: 1.1 } }, { s1: { s: 1 }, s2: { s: 1.1 } }, { s2: { s: 1 }, s3: { s: 1.1 } }, { s3: { s: 1 } }] }
    ],
    tap: { en: "Your turn: tap a shop to close it.", bn: "এবার আপনি: একটা দোকানে চাপ দিয়ে বন্ধ করুন।", on: {} }
  };
  [1, 2, 3].forEach(function (n) { var f = {}, g = {}; f["s" + n] = .45; f["n" + n] = 1; [1, 2, 3].forEach(function (m) { if (m !== n) g["k" + m] = 1; }); S[13].tap.on["s" + n] = { name: ["Fish", "Cloth", "Medicine"][n - 1] + " shop", en: "This shop is closed, but the other two are still selling.", bn: "এই দোকান বন্ধ, কিন্তু বাকি দুটোয় বেচাকেনা চলছে।", f: [f, g] }; });

  S[14] = {
    a: {
      form: ["form", 100, 125, { s: 1.35, l: ["SQL: a printed form", "SQL: ছাপানো ফরম"], ly: 58, fs: 11.5 }], diary: ["diary", 300, 125, { s: 1.35, l: ["NoSQL: a diary", "NoSQL: ডায়েরি"], ly: 58, fs: 11.5 }],
      c: ["man", 200, 190, { c: O }], a1: ["slip", 200, 185, X], a2: ["slip", 200, 185, off({ c: "#d6ecd9" })], a3: ["mango", 200, 185, X], n: ["no", 100, 60, X], k1: ["ok", 100, 60, X], k2: ["ok", 300, 60, X],
      s: ["say", 110, 22, off({ l: ["No box for this", "এর কোনো ঘর নেই"], bad: 1 })], s2: ["say", 300, 22, off({ l: ["Write anything", "যা খুশি লিখুন"], good: 1 })]
    },
    steps: [
      { en: "On the left, a form with fixed boxes. On the right, a diary with free pages.", bn: "বাঁয়ে বাঁধা ঘরের ফরম। ডানে খোলা পাতার ডায়েরি।", f: [{ form: { s: 1.45 } }, { form: { s: 1.35 }, diary: { s: 1.45 } }, { diary: { s: 1.35 } }] },
      { en: "Name and phone go neatly into the form. Everyone fills in the same boxes, so counting is easy.", bn: "নাম আর ফোন ফরমের ঘরে সুন্দর বসে গেল। সবার একই ঘর, তাই হিসাব করা সহজ।", f: [{ a1: 1 }, { a1: [115, 95] }, { k1: 1 }] },
      { en: "A drawing of a mango? The form has no box for it.", bn: "একটা আমের ছবি? ফরমে তার কোনো ঘর নেই।", f: [{ k1: 0, a3: 1 }, { a3: [140, 170] }, { n: 1, s: 1 }, { a3: [200, 185] }] },
      { en: "The diary takes it happily. Each page can be different.", bn: "ডায়েরি খুশি হয়ে নিল। প্রতিটা পাতা আলাদা হতে পারে।", f: [{ n: 0, s: 0, a3: [322, 90] }, { k2: 1, s2: 1 }] }
    ],
    tap: { en: "Your turn: you must store bank accounts. Tap the one you would choose.", bn: "এবার আপনি: ব্যাংকের হিসাব রাখতে হবে। কোনটা নেবেন? চাপ দিন।", on: {
      form: { name: "SQL form", en: "Good choice. Money needs strict boxes and the same rules for everyone.", bn: "ভালো পছন্দ। টাকার হিসাবে দরকার বাঁধা ঘর আর সবার জন্য এক নিয়ম।", f: [{ k2: 0, s2: 0 }, { k1: 1, form: { s: 1.45 } }] },
      diary: { name: "NoSQL diary", en: "It can work, but for money most people pick SQL, because its rules are strict. A diary suits things that differ a lot.", bn: "চলতে পারে, তবে টাকার জন্য বেশিরভাগ মানুষ নেন SQL, কারণ নিয়ম কড়া। যেসব জিনিস একেকটা একেক রকম, তার জন্য ডায়েরি ভালো।", f: [{ k2: 0, s2: 0, diary: { s: 1.45 } }] }
    } }
  };

  S[15] = {
    a: {
      w: ["woman", 45, 190, { c: G }], ask: ["say", 80, 125, { l: ["Where is \"mango\"?", "\"আম\" কোথায়?"] }],
      bk: ["open", 240, 130, { s: 2.1 }], lens: ["lens", 180, 120, X], mg: ["mango", 280, 130, X],
      p1: ["text", 240, 45, off({ l: ["page 1", "পৃষ্ঠা ১"], ly: 0, fs: 17 })], p2: ["text", 240, 45, off({ l: ["page 2", "পৃষ্ঠা ২"], ly: 0, fs: 17 })], p3: ["text", 240, 45, off({ l: ["page 3 ... so slow", "পৃষ্ঠা ৩ ... কী দেরি"], ly: 0, fs: 17 })], p84: ["text", 240, 45, off({ l: ["page 84", "পৃষ্ঠা ৮৪"], ly: 0, fs: 17 })],
      idx: ["glow", 240, 130, off({ w: 78, h: 54, c: "#fff8e6" })],
      i1: ["text", 240, 105, off({ l: ["Banana  →  12", "কলা  →  ১২"], ly: 0, fs: 15 })], i2: ["text", 240, 135, off({ l: ["Mango  →  84", "আম  →  ৮৪"], ly: 0, fs: 15 })], i3: ["text", 240, 165, off({ l: ["Rice  →  40", "চাল  →  ৪০"], ly: 0, fs: 15 })],
      rc: ["pot", 240, 130, X], bn: ["glow", 240, 130, off({ w: 26, h: 7, c: "#f0c14b", r: -20 })],
      ok: ["ok", 345, 75, X]
    },
    steps: [
      { en: "She wants to read about mangoes in a thick book.", bn: "মোটা একটা বইয়ে তিনি আমের কথা খুঁজছেন।", f: [{ ask: { s: 1.1 } }, { ask: { s: 1 } }] },
      { en: "Without an index she must turn every page: 1, 2, 3...", bn: "সূচিপত্র না থাকলে একটার পর একটা পাতা: ১, ২, ৩...", f: [{ lens: { o: 1, x: 190, y: 110 }, p1: 1 }, { lens: [290, 110], p1: 0, p2: 1 }, { lens: [190, 150], p2: 0, p3: 1 }] },
      { en: "With an index: a short sorted list that says where each thing is.", bn: "সূচিপত্র থাকলে: ছোট সাজানো তালিকা, বলে দেয় কোনটা কোথায়।", f: [{ p3: 0, lens: 0 }, { idx: 1, i1: 1, i2: 1, i3: 1 }, { i2: { s: 1.25 } }] },
      { en: "Mango is on page 84. She goes straight there.", bn: "আম আছে ৮৪ পৃষ্ঠায়। সোজা সেখানে গেলেন।", f: [{ idx: 0, i1: 0, i2: { o: 0, s: 1 }, i3: 0 }, { p84: 1, mg: { o: 1, s: 1.8 } }, { ok: 1 }] },
      { en: "Databases do the same. The cost: when you add a new page, you must update the index too.", bn: "ডেটাবেসও তাই করে। খরচ একটাই: নতুন পাতা যোগ করলে সূচিও ঠিক করতে হয়।", f: [{ mg: 0, ok: 0, p84: 0, ask: 0 }, { idx: 1, i1: 1, i2: 1, i3: 1 }] }
    ],
    tap: { en: "Your turn: tap a word in the index.", bn: "এবার আপনি: সূচিপত্রের একটা শব্দে চাপ দিন।", on: {
      i1: { name: "Banana", en: "Banana: straight to page 12.", bn: "কলা: সোজা ১২ পৃষ্ঠায়।", f: [{ i1: { s: 1.25 } }, { idx: 0, i1: 0, i2: 0, i3: 0 }, { bn: { o: 1, s: 1.5 }, ok: 1 }] },
      i2: { name: "Mango", en: "Mango: straight to page 84.", bn: "আম: সোজা ৮৪ পৃষ্ঠায়।", f: [{ i2: { s: 1.25 } }, { idx: 0, i1: 0, i2: 0, i3: 0 }, { mg: 1, ok: 1 }] },
      i3: { name: "Rice", en: "Rice: straight to page 40.", bn: "চাল: সোজা ৪০ পৃষ্ঠায়।", f: [{ i3: { s: 1.25 } }, { idx: 0, i1: 0, i2: 0, i3: 0 }, { rc: { o: 1, s: 1.3 }, ok: 1 }] }
    } }
  };

  S[16] = {
    a: {
      wall: ["glow", 85, 150, off({ w: 52, h: 90, c: "#cbd8e3" })], wall2: ["glow", 335, 150, off({ w: 58, h: 90, c: "#cbd8e3" })],
      you: ["woman", 60, 190, { c: V, l: ["You", "আপনি"] }], neph: ["man", 190, 190, { s: .8, c: Y, l: ["Nephew (proxy)", "ভাগ্নে (প্রক্সি)"], ly: 60, fs: 15 }], sell: ["shop", 335, 190, { c: B, l: ["Fish seller", "মাছওয়ালা"] }],
      f: ["fish", 335, 180, X], q: ["say", 320, 115, off({ l: ["Who is it for?", "কার জন্য?"] })],
      op: ["desk", 200, 190, off({ c: O, l: ["Operator (proxy)", "অপারেটর (প্রক্সি)"] })], o1: ["man", 310, 115, off({ s: .75, c: G })], o2: ["man", 360, 115, off({ s: .75, c: R })], o3: ["man", 335, 195, off({ s: .75, c: B, l: ["Staff (servers)", "কর্মী (সার্ভার)"], fs: 16, ly: 48 })],
      call: ["phone", 60, 180, off({ s: .7 })], t1: ["text", 200, 30, { l: ["Forward proxy", "ফরোয়ার্ড প্রক্সি"], ly: 0, fs: 18 }], t2: ["text", 200, 30, off({ l: ["Reverse proxy", "রিভার্স প্রক্সি"], ly: 0, fs: 18 })]
    },
    steps: [
      { en: "You want fish but stay at home. You send your nephew.", bn: "মাছ লাগবে, কিন্তু আপনি বাসায়। ভাগ্নেকে পাঠালেন।", f: [{ neph: [110, 190] }, { neph: [190, 190] }, { neph: [262, 190] }] },
      { en: "He buys it and brings it back. The seller never saw you. That is a forward proxy: it hides the user.", bn: "সে কিনে এনে দিল। মাছওয়ালা আপনাকে দেখলই না। এটা ফরোয়ার্ড প্রক্সি: ব্যবহারকারী আড়ালে।", f: [{ f: 1, q: 1 }, { q: 0, neph: [120, 190], f: [140, 185], wall: .6 }, { f: [85, 185] }] },
      { en: "Now the other way. You phone a company, and one operator answers.", bn: "এবার উল্টো। একটা অফিসে ফোন করলেন, ধরলেন একজন অপারেটর।", f: [{ wall: 0, neph: 0, sell: 0, f: 0, t1: 0 }, { t2: 1, op: 1, o1: 1, o2: 1, o3: 1 }, { call: { o: 1, x: 95, y: 175 } }, { call: [155, 170] }] },
      { en: "The operator passes you to someone inside. You never see who. That is a reverse proxy: it hides the servers.", bn: "অপারেটর ভেতরের কাউকে লাইন দিলেন। কে, আপনি জানেন না। এটা রিভার্স প্রক্সি: সার্ভার আড়ালে।", f: [{ wall2: .6, call: [310, 115], o1: { s: .9 } }, { o1: { s: .75 }, call: [155, 170] }] }
    ],
    tap: { en: "Your turn: tap yourself to call again. Who will answer this time?", bn: "এবার আপনি: নিজের ছবিতে চাপ দিয়ে আবার ফোন করুন। এবার কে ধরবেন?", on: {
      you: { name: "You", en: "Another worker answered this time, and you noticed no difference.", bn: "এবার আরেকজন উত্তর দিলেন, আপনি টেরই পেলেন না।", f: [{ call: [90, 175] }, { call: [155, 170] }, { call: [360, 115], o2: { s: .9 } }, { call: [90, 175], o2: { s: .75 } }] }
    } }
  };

  S[17] = {
    a: {
      line: ["wire", 110, 150, { dx: 180, dy: 0, d: 1 }], m: ["woman", 70, 190, { c: G, l: ["Mother (checker)", "মা (খোঁজ রাখেন)"], fs: 13 }], s: ["man", 330, 190, { c: B, l: ["Son (server)", "ছেলে (সার্ভার)"], fs: 13 }],
      h: ["heart", 330, 150, X], ph: ["phone", 105, 185, { s: .6 }], fine: ["say", 330, 110, off({ l: ["I am fine!", "আমি ভালো আছি!"], good: 1 })], q: ["say", 85, 110, off({ l: ["No call for 2 nights...", "দুদিন ফোন নেই..."], bad: 1 })],
      sick: ["say", 320, 110, off({ l: ["I had fever", "জ্বর ছিল"] })], n: ["no", 355, 150, X], b: ["man", 440, 190, off({ c: O, l: ["Brother helps", "ভাই এলেন"], fs: 13 })], k: ["ok", 200, 150, X]
    },
    steps: [
      { en: "A son works far away. Every night at 9 he calls: \"I am fine.\"", bn: "ছেলে দূরে চাকরি করে। রোজ রাত ৯টায় ফোন করে, \"আমি ভালো আছি।\"", f: [{ fine: 1, h: 1 }, { h: [105, 150] }, { h: { x: 330, o: 0 } }, { h: 1 }, { h: [105, 150] }] },
      { en: "That call is a heartbeat. Servers send one every few seconds.", bn: "এই ফোনটাই হার্টবিট। সার্ভার কয়েক সেকেন্ড পরপর এমন খবর পাঠায়।", f: [{ h: { x: 330, o: 0 } }, { h: 1 }, { h: [105, 150] }, { k: 1 }] },
      { en: "Two nights pass with no call. Mother starts to worry.", bn: "দুদিন কোনো ফোন এল না। মা চিন্তায় পড়লেন।", f: [{ fine: 0, h: 0, k: 0, s: .5, n: 1 }, { q: 1 }] },
      { en: "So she sends someone else to do his work until he is well. A load balancer does this with a sick server.", bn: "তাই সে সুস্থ না হওয়া পর্যন্ত অন্য একজনকে কাজে পাঠালেন। অসুস্থ সার্ভার হলে লোড ব্যালেন্সারও তাই করে।", f: [{ q: 0, b: { o: 1, x: 235 } }, { h: { x: 235, y: 150, o: 1 } }, { h: [105, 150] }, { k: { o: 1, x: 170 } }] }
    ],
    tap: { en: "Your turn: tap mother to ask \"are you alright?\" That is a health check. Or tap the son to make him well.", bn: "এবার আপনি: মাকে চাপলে তিনি জিজ্ঞেস করবেন, \"ঠিক আছ?\" এটা হেলথ চেক। ছেলেকে চাপলে সে সুস্থ হবে।", on: {
      m: { name: "Mother", en: "She asked, but no good answer came. So the son stays out of work for now.", bn: "জিজ্ঞেস করলেন, ভালো উত্তর এল না। তাই ছেলে আপাতত কাজের বাইরে।", f: [{ k: 0, h: 0, ph: { x: 105, y: 150 } }, { ph: [300, 150] }, { sick: 1 }, { ph: [105, 185] }] },
      s: { name: "Son", en: "He is well and calling again, so he goes back to work.", bn: "সে সুস্থ, আবার ফোন করছে। তাই কাজে ফিরল।", f: [{ k: 0, h: { x: 330, y: 150, o: 0 }, n: 0, s: 1 }, { h: 1, fine: 1 }, { h: [105, 150] }, { k: 1, b: { x: 440, o: 0 } }] }
    } }
  };

  S[18] = {
    a: {
      lift: ["lift", 120, 172, { l: ["Lift", "লিফট"], ly: 68 }], cab: ["cabin", 120, 178, off({ y: 110 })], btn: ["btn", 185, 170], w: ["woman", 230, 190],
      n1: ["say", 200, 105, off({ l: ["Press 1", "১ বার চাপ"] })], n5: ["say", 200, 105, off({ l: ["Press 5 times!", "৫ বার চাপ!"] })], one: ["say", 120, 80, off({ l: ["Came once", "একবারই এল"], good: 1 })],
      ph: ["phone", 80, 130, off({ s: 1.8, l: ["Pay 200", "দিন ২০০"], ly: 0, fs: 7 })], bank: ["bank", 320, 175, off({ s: 1.2, l: ["Bank", "ব্যাংক"], ly: 48 })], tag: ["slip", 80, 130, X], tag2: ["slip", 80, 130, X], tk: ["note", 320, 100, X],
      net: ["say", 190, 55, off({ l: ["No reply...", "উত্তর নেই..."], bad: 1 })], same: ["say", 290, 55, off({ l: ["Same number! Done already", "একই নম্বর! আগেই হয়েছে"], good: 1 })],
      b1: ["text", 320, 257, off({ l: ["Balance 1000", "আছে ১০০০"], ly: 0, fs: 16 })], b2: ["text", 320, 257, off({ l: ["Balance 800", "আছে ৮০০"], ly: 0, fs: 16 })], b3: ["text", 320, 257, off({ l: ["Balance 600!", "আছে ৬০০!"], ly: 0, fs: 16, tc: "#b0312a" })]
    },
    steps: [
      { en: "She presses the lift button once. The lift comes.", bn: "লিফটের বোতাম একবার চাপলেন। লিফট এল।", f: [{ btn: { s: .8 }, n1: 1, _w: 400 }, { btn: { s: 1 } }, { cab: { y: 178, o: 1 } }, { n1: 0, one: 1 }] },
      { en: "If she presses five times, it still comes only once. That is idempotency.", bn: "পাঁচবার চাপলেও লিফট একবারই আসে। এটাই আইডেমপোটেন্সি।", f: [{ one: 0, cab: { y: 110, o: 0 }, n5: 1 }, { btn: { s: .8 }, _w: 250 }, { btn: { s: 1 }, _w: 250 }, { btn: { s: .8 }, _w: 250 }, { btn: { s: 1 }, _w: 250 }, { btn: { s: .8 }, _w: 250 }, { btn: { s: 1 } }, { cab: { y: 178, o: 1 } }, { n5: 0, one: 1 }] },
      { en: "Now money. You press Pay, and the bank takes 200. But the internet drops, and no reply comes.", bn: "এবার টাকা। আপনি পে চাপলেন, ব্যাংক ২০০ কাটল। কিন্তু নেট চলে গেল, উত্তর এল না।", f: [{ lift: 0, cab: 0, btn: 0, w: 0, one: 0 }, { ph: 1, bank: 1, b1: 1 }, { tag: 1 }, { tag: [320, 175] }, { b1: 0, b2: 1, tag: 0 }, { net: 1 }] },
      { en: "You press Pay again. The bank sees the same payment number and does not take money twice.", bn: "আবার পে চাপলেন। ব্যাংক দেখল একই লেনদেনের নম্বর, তাই দুবার টাকা কাটল না।", f: [{ net: 0, tag2: 1 }, { tag2: [320, 175] }, { tag2: 0, same: 1 }] }
    ],
    tap: { en: "Your turn: tap the phone to pay again, or tap the bank to see a careless bank.", bn: "এবার আপনি: ফোনে চাপ দিয়ে আবার পে করুন, বা ব্যাংকে চাপ দিয়ে অসাবধান ব্যাংক দেখুন।", on: {
      ph: { name: "Phone, pay again", en: "Press as often as you like. The balance stays 800.", bn: "যতবার খুশি চাপুন। টাকা ৮০০-ই থাকবে।", f: [{ same: 0, tag2: { x: 80, y: 130, o: 0 } }, { tag2: 1 }, { tag2: [320, 175] }, { tag2: 0, same: 1 }] },
      bank: { name: "Bank without the check", en: "This bank doesn't check the number, so it took the money twice. That is why the number matters.", bn: "এই ব্যাংক নম্বর মেলায় না, তাই দুবার টাকা কাটল। এ জন্যই নম্বরটা জরুরি।", f: [{ same: 0, tag2: { x: 80, y: 130, o: 0 } }, { tag2: 1 }, { tag2: [320, 175] }, { tag2: 0, b2: 0, b3: 1 }] }
    } }
  };

  S[19] = {
    a: {
      g: ["guard", 200, 190, { l: ["Guard (filter)", "দারোয়ান (ফিল্টার)"] }], nb: ["glow", 290, 75, { w: 78, h: 34, c: "#fff8e6", l: ["Colours seen today", "আজ দেখা রং"], ly: -14 }],
      c1: ["paint", 255, 88, off({ c: R, s: 1.2 })], c2: ["paint", 290, 88, off({ c: B, s: 1.2 })],
      a: ["man", 40, 190, { c: R }], b: ["man", -40, 190, { c: B }],
      q1: ["man", 60, 190, off({ c: G, l: ["Green", "সবুজ"] })], q2: ["man", 60, 190, off({ c: R, l: ["Red", "লাল"] })], q3: ["man", 60, 190, off({ c: B, l: ["Blue", "নীল"] })],
      ask: ["say", 75, 130, off({ l: ["Did he come?", "উনি কি এসেছেন?"] })], no: ["say", 215, 132, off({ l: ["Definitely not", "একদম না"], good: 1 })], may: ["say", 215, 132, off({ l: ["Probably yes", "সম্ভবত হ্যাঁ"] })]
    },
    steps: [
      { en: "This guard can't remember faces. He only writes down shirt colours.", bn: "এই দারোয়ান চেহারা মনে রাখতে পারেন না। শুধু জামার রং লিখে রাখেন।", f: [{ a: [140, 190] }, { c1: 1 }, { a: { x: 430, o: 0 }, b: [140, 190] }, { c2: 1 }, { b: { x: 430, o: 0 } }] },
      { en: "You ask: did my friend in green come? Green is not on the list, so: definitely not.", bn: "জিজ্ঞেস করলেন, সবুজ জামার বন্ধু এসেছেন? তালিকায় সবুজ নেই, তাই: একদম না।", f: [{ q1: 1, ask: 1 }, { nb: { s: 1.08 } }, { nb: { s: 1 }, no: 1 }] },
      { en: "And my friend in red? Red is there. But it could be another person in red, so: probably yes.", bn: "আর লাল জামার বন্ধু? লাল আছে। তবে সেটা অন্য কেউও হতে পারেন, তাই: সম্ভবত হ্যাঁ।", f: [{ q1: 0, no: 0 }, { q2: 1 }, { c1: { s: 1.7 } }, { c1: { s: 1.2 }, may: 1 }] },
      { en: "The notebook is tiny, but it saves many useless searches. \"No\" is always right.", bn: "খাতাটা খুব ছোট, কিন্তু অনেক অকারণ খোঁজা বাঁচায়। \"না\" বললে সেটা সবসময় ঠিক।", f: [{ q2: 0, ask: 0, may: 0 }, { q1: { x: 30, o: 1 }, q2: { x: 75, o: 1 }, q3: { x: 120, o: 1 } }] }
    ],
    tap: { en: "Your turn: tap a person and ask the guard about them.", bn: "এবার আপনি: একজনকে চাপ দিয়ে দারোয়ানকে জিজ্ঞেস করুন।", on: {
      q1: { name: "Friend in green", en: "Green is not in the notebook: definitely not.", bn: "খাতায় সবুজ নেই: একদম না।", f: [{ q1: { s: 1.1 } }, { no: 1 }] },
      q2: { name: "Friend in red", en: "Red is in the notebook: probably yes. Now it is worth searching inside.", bn: "খাতায় লাল আছে: সম্ভবত হ্যাঁ। এবার ভেতরে খোঁজা যায়।", f: [{ q2: { s: 1.1 }, c1: { s: 1.7 } }, { may: 1, c1: { s: 1.2 } }] },
      q3: { name: "Friend in blue", en: "Blue is in the notebook: probably yes. Now it is worth searching inside.", bn: "খাতায় নীল আছে: সম্ভবত হ্যাঁ। এবার ভেতরে খোঁজা যায়।", f: [{ q3: { s: 1.1 }, c2: { s: 1.7 } }, { may: 1, c2: { s: 1.2 } }] }
    } }
  };

  S[20] = {
    a: {
      A: ["bank", 70, 185, { c: B, l: ["Your bank", "আপনার ব্যাংক"] }], Z: ["bank", 330, 185, { c: G, l: ["Daughter's bank", "মেয়ের ব্যাংক"] }], m: ["man", 200, 190, off({ c: O, l: ["Manager", "ম্যানেজার"] })],
      tk: ["note", 70, 125, {}], lost: ["say", 200, 80, off({ l: ["Where is the money?", "টাকা গেল কোথায়?"], bad: 1 })],
      q: ["say", 200, 60, off({ l: ["Are both ready?", "দুজন তৈরি?"] })], y1: ["say", 75, 85, off({ l: ["Yes", "হ্যাঁ"], good: 1 })], y2: ["say", 325, 85, off({ l: ["Yes", "হ্যাঁ"], good: 1 })], n1: ["say", 75, 85, off({ l: ["No", "না"], bad: 1 })], n2: ["say", 325, 85, off({ l: ["No", "না"], bad: 1 })],
      go: ["say", 200, 60, off({ l: ["Do it now!", "এবার করুন!"] })], stop: ["say", 200, 60, off({ l: ["Cancel, keep it", "বাতিল, টাকা থাক"], bad: 1 })], k1: ["ok", 105, 150, X], k2: ["ok", 365, 150, X]
    },
    steps: [
      { en: "You send 500 to your daughter. Two banks must both do their part.", bn: "মেয়েকে ৫০০ টাকা পাঠাবেন। দুই ব্যাংককেই নিজের কাজটা করতে হবে।", f: [{ tk: { s: 1.2 } }, { tk: { s: 1 } }] },
      { en: "Suppose the money leaves your bank but never arrives. Half-done is the worst result.", bn: "ধরুন আপনার ব্যাংক থেকে টাকা গেল, কিন্তু পৌঁছাল না। আধাআধি কাজই সবচেয়ে খারাপ।", f: [{ tk: [200, 130] }, { tk: 0, lost: 1 }] },
      { en: "So a manager first asks both: are you ready? Nobody moves money yet.", bn: "তাই একজন ম্যানেজার আগে দুজনকেই জিজ্ঞেস করেন, \"তৈরি?\" এখনো টাকা নড়েনি।", f: [{ lost: 0, tk: { x: 70, y: 125 } }, { tk: 1, m: 1 }, { q: 1 }, { y1: 1 }, { y2: 1 }] },
      { en: "Both said yes, so he says: do it now. The money moves safely.", bn: "দুজনই হ্যাঁ বললেন, তাই তিনি বললেন, \"এবার করুন।\" টাকা নিরাপদে পৌঁছাল।", f: [{ q: 0, y1: 0, y2: 0, go: 1 }, { tk: [330, 125] }, { k1: 1, k2: 1 }] }
    ],
    tap: { en: "Your turn: tap a bank to make it say \"no\".", bn: "এবার আপনি: একটা ব্যাংকে চাপ দিন, সে \"না\" বলবে।", on: {
      A: { name: "Your bank says no", en: "One \"no\" is enough. Everything is cancelled, and the money stays with you.", bn: "একটা \"না\"-ই যথেষ্ট। সব বাতিল, টাকা আপনার কাছেই রইল।", f: [{ go: 0, k1: 0, k2: 0, tk: { x: 70, y: 125 } }, { q: 1 }, { y2: 1 }, { n1: 1 }, { q: 0, stop: 1 }] },
      Z: { name: "Daughter's bank says no", en: "One \"no\" is enough. Everything is cancelled, and the money stays with you.", bn: "একটা \"না\"-ই যথেষ্ট। সব বাতিল, টাকা আপনার কাছেই রইল।", f: [{ go: 0, k1: 0, k2: 0, tk: { x: 70, y: 125 } }, { q: 1 }, { y1: 1 }, { n2: 1 }, { q: 0, stop: 1 }] }
    } }
  };
})();
