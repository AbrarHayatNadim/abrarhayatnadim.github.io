/* Stories for chapter 5. */
(function () {
  var O = "#d9673a", G = "#2f7d5b", V = "#7a55a5", B = "#2b6ca3", R = "#b0413e", Y = "#c78a12", X = { o: 0 };
  var S = window.SCENES = {};
  function off(p) { return Object.assign({ o: 0 }, p); }
  function net(t, on) { return ["say", 200, 18, { l: [t, t], sql: 1, fs: 13, o: on ? 1 : 0 }]; }
  function btn(x, y, en, bn, w, on) { return ["glow", x, y, { w: w || 48, h: 16, c: "#ffe9b0", l: [en, bn], ly: 5, o: on ? 1 : 0 }]; }
  function cell(x, y, en, bn, p) { return ["glow", x, y, Object.assign({ w: 50, h: 13, c: "#eef3f8", l: [en, bn], ly: 5 }, p)]; }
  function say(x, y, en, bn, kind) { var p = { l: [en, bn], o: 0 }; if (kind) p[kind] = 1; return ["say", x, y, p]; }
  function txt(x, y, en, bn, fs, on) { return ["text", x, y, { l: [en, bn], ly: 0, fs: fs || 15, o: on ? 1 : 0 }]; }
  function all(ids, v) { var f = {}; ids.split(" ").forEach(function (i) { f[i] = v; }); return f; }
  function mix() { return Object.assign.apply(null, [{}].concat([].slice.call(arguments))); }
  function lab(en, bn, p) { return Object.assign({ l: [en, bn] }, p); }

  S[1] = {
    a: { big: ["pot", 200, 175, { s: 2 }], p1: ["pot", 75, 202, X], p2: ["pot", 200, 202, X], p3: ["pot", 325, 202, X],
      f1: ["man", 40, 192, { c: B, s: .85 }], f2: ["woman", 95, 192, { c: R, s: .85 }], f3: ["man", 330, 192, { c: G, s: .85 }],
      d1: ["rice", 75, 120, off({ c: "#f0c765" })], d2: ["biryani", 200, 120, X], d3: ["rice", 325, 120, X], n1: ["fish", 75, 120, X], n2: ["rice", 200, 120, off({ c: "#6aa84f" })], n3: ["samosa", 325, 120, X],
      t1: txt(200, 40, "Monolith: one stove", "মনোলিথ: এক চুলা", 18, 1), t2: txt(200, 40, "Microservices: separate stoves", "মাইক্রোসার্ভিস: আলাদা চুলা", 18),
      w: say(330, 125, "I want biryani", "আমি বিরিয়ানি খাব"), no: say(318, 85, "Then change it all!", "তাহলে সবারটা বদলাও!", "bad"), k: ["ok", 118, 120, X], k2: ["ok", 243, 120, X], k3: ["ok", 368, 120, X] },
    steps: [
      { en: "A joint family with one stove and one big pot. It is cheap and simple.", bn: "যৌথ পরিবার, এক চুলা, এক বড় হাঁড়ি। খরচ কম, ঝামেলাও কম।", f: [{ big: { s: 2.1 } }, { big: { s: 2 } }] },
      { en: "One person wants something else. The whole pot must change for everyone.", bn: "একজন অন্য কিছু খেতে চান। তাহলে সবার হাঁড়িটাই বদলাতে হবে।", f: [{ w: 1 }, { no: 1 }] },
      { en: "So each family gets its own stove, and each cooks what it likes.", bn: "তাই প্রত্যেকের আলাদা চুলা হলো। যে যার মতো রাঁধে।", f: [{ w: 0, no: 0, big: 0, t1: 0, f1: 0, f2: 0, f3: 0 }, { t2: 1, p1: 1, p2: 1, p3: 1 }, { d1: 1, d2: 1, d3: 1 }] },
      { en: "But now you must buy three pots and watch three fires. Small teams often do better with one.", bn: "কিন্তু এখন হাঁড়ি কিনতে হয় তিনটা, নজরও রাখতে হয় তিন চুলায়। ছোট দলের জন্য একটাই অনেক সময় ভালো।", f: [{ p1: { s: 1.15 } }, { p1: { s: 1 }, p2: { s: 1.15 } }, { p2: { s: 1 }, p3: { s: 1.15 } }, { p3: { s: 1 } }] }
    ],
    tap: { en: "Your turn: tap a pot to change only that family's food.", bn: "এবার আপনি: একটা হাঁড়িতে চাপ দিয়ে শুধু ওই পরিবারের রান্না বদলান।", on: {} }
  };
  [1, 2, 3].forEach(function (n) { var a = {}, b = {}; a["d" + n] = 0; b["n" + n] = 1; b["k" + (n === 1 ? "" : n)] = 1; S[1].tap.on["p" + n] = { name: "Pot " + n, en: "Only this pot changed. The other two families noticed nothing.", bn: "শুধু এই হাঁড়িটাই বদলাল। বাকি দুই পরিবার টেরই পেল না।", f: [a, b] }; });

  S[2] = {
    a: { z1: ["glow", 70, 150, off({ w: 58, h: 88, c: "#fbe3d6" })], z2: ["glow", 200, 150, off({ w: 58, h: 88, c: "#d9e8f4" })], z3: ["glow", 330, 150, off({ w: 58, h: 88, c: "#dcefe2" })],
      u1: ["man", 150, 178, lab("Food uncle", "খাবারের মামা", { c: O, fs: 13 })], u2: ["man", 252, 178, lab("Guest uncle", "মেহমানের চাচা", { c: B, fs: 13 })], u3: ["man", 330, 178, off(lab("Money uncle", "টাকার খালু", { c: G, fs: 13 }))],
      pot: ["pot", 200, 110, {}], q1: say(130, 60, "More salt!", "আরও লবণ!", "bad"), q2: say(275, 60, "Less salt!", "লবণ কম!", "bad"),
      t1: txt(70, 84, "Food", "খাবার", 16), t2: txt(200, 84, "Guests", "মেহমান", 16), t3: txt(330, 84, "Money", "টাকা", 16),
      i1: ["fish", 90, 35, off({ s: 1.2 })], i2: ["woman", 200, 38, off({ c: V, s: .7 })], i3: ["note", 310, 35, X], m: say(200, 250, "My job!", "এটা আমার কাজ!", "good") },
    steps: [
      { en: "A wedding house. Two uncles both walk into the kitchen.", bn: "বিয়েবাড়ি। দুজনই ঢুকে পড়লেন রান্নাঘরে।", f: [{ u1: { s: 1.08 } }, { u1: { s: 1 }, u2: { s: 1.08 } }, { u2: { s: 1 } }] },
      { en: "One says more salt, the other says less. A quarrel starts.", bn: "একজন বলেন লবণ দাও, আরেকজন বলেন কমাও। ঝগড়া শুরু।", f: [{ q1: 1 }, { q2: 1 }, { pot: { r: 8 }, _w: 250 }, { pot: { r: -8 }, _w: 250 }, { pot: { r: 0 } }] },
      { en: "So draw borders. Each uncle owns one job, and nobody enters another's area.", bn: "তাই সীমানা ঠিক হলো। একেকজনের একেক কাজ, কেউ অন্যের জায়গায় ঢোকেন না।", f: [{ q1: 0, q2: 0, pot: 0 }, { z1: 1, z2: 1, z3: 1, t1: 1, t2: 1, t3: 1, u1: [70, 178], u2: [200, 178], u3: 1 }] },
      { en: "Services are split the same way: orders, payment, delivery. Follow the business.", bn: "সার্ভিসও এভাবেই ভাগ হয়: অর্ডার, টাকা, ডেলিভারি। ব্যবসার কাজ দেখে সীমানা টানুন।", f: [{ i1: 1, i2: 1, i3: 1 }] }
    ],
    tap: { en: "Your turn: tap the fish, the guest or the money. Who takes care of it?", bn: "এবার আপনি: মাছ, মেহমান বা টাকায় চাপ দিন। কে সামলাবেন?", on: {
      i1: { name: "Fish", en: "Fish is food, so it goes to the food uncle.", bn: "মাছ মানে খাবার, তাই গেল খাবারের মামার কাছে।", f: [{ i1: [70, 113] }, { m: { x: 70, o: 1 } }] },
      i2: { name: "Guest", en: "A guest goes to the guest uncle.", bn: "মেহমান গেলেন মেহমানের চাচার কাছে।", f: [{ i2: { x: 200, y: 118, s: .55 } }, { m: 1 }] },
      i3: { name: "Money", en: "Money goes to the money uncle, and only he keeps the accounts.", bn: "টাকা গেল টাকার খালুর কাছে, হিসাব শুধু তিনিই রাখেন।", f: [{ i3: [330, 113] }, { m: { x: 330, o: 1 } }] }
    } }
  };

  S[3] = {
    a: { me: ["woman", 40, 190, { c: V, l: ["You (app)", "আপনি (অ্যাপ)"], fs: 13 }], c: ["desk", 165, 190, off(lab("Cashier (gateway)", "ক্যাশিয়ার (গেটওয়ে)", { c: O, fs: 13 }))], s1: ["shop", 335, 65, { c: B, s: .85 }], s2: ["shop", 335, 137, { c: G, s: .85 }], s3: ["shop", 335, 209, { c: R, s: .85 }],
      f: ["fish", 335, 60, X], t: ["tea", 335, 132, X], r: ["rice", 335, 204, X], x1: ["no", 335, 65, X], x2: ["no", 335, 137, X], x3: ["no", 335, 209, X],
      tired: say(100, 110, "Three stalls, three queues!", "তিন দোকান, তিন লাইন!", "bad"), a1: say(120, 110, "Fish, tea and rice", "মাছ, চা আর ভাত"), tk: say(120, 70, "All on one tray!", "সব এক ট্রেতে!", "good"), sorry: say(120, 70, "One is missing today", "একটা আজ নেই") },
    steps: [
      { en: "You want fish, tea and rice. Each is at a different stall.", bn: "মাছ, চা আর ভাত চাই। তিনটা তিন দোকানে।", f: [{ me: [285, 80] }, { me: [285, 145] }, { me: [285, 215] }, { me: [40, 190] }, { tired: 1 }] },
      { en: "Now there is one cashier. You tell him everything once.", bn: "এবার একজন ক্যাশিয়ার আছেন। তাঁকে একবারেই সব বললেন।", f: [{ tired: 0, c: 1 }, { a1: 1 }] },
      { en: "He asks all three stalls and collects the food.", bn: "তিনি তিন দোকানেই জানালেন, আর খাবারগুলো জোগাড় করলেন।", f: [{ a1: 0, f: 1, t: 1, r: 1 }, { f: [125, 105], t: [170, 100], r: [215, 105] }] },
      { en: "You get one tray with everything. An API gateway joins several answers into one like this.", bn: "আপনি পেলেন এক ট্রেতে সব। এপিআই গেটওয়ে এভাবেই কয়েকটা উত্তর জুড়ে একটা করে দেয়।", f: [{ f: [40, 130], t: [80, 130], r: [120, 130] }, { tk: 1 }] }
    ],
    tap: { en: "Your turn: tap a stall to close it. What will the cashier do?", bn: "এবার আপনি: একটা দোকানে চাপ দিয়ে বন্ধ করুন। ক্যাশিয়ার কী করবেন?", on: {} }
  };
  [["s1", "x1", "f"], ["s2", "x2", "t"], ["s3", "x3", "r"]].forEach(function (q, i) { var f = { tk: 0 }; f[q[1]] = 1; f[q[2]] = 0; f[q[0]] = .5; S[3].tap.on[q[0]] = { name: "Stall " + (i + 1), en: "That stall is closed, but a good gateway still brings you the other two.", bn: "ওই দোকান বন্ধ, তবু ভালো গেটওয়ে বাকি দুটো এনে দেয়।", f: [f, { sorry: 1 }] }; });

  S[4] = {
    a: { me: ["man", 40, 190, { c: B }], au: ["woman", 125, 190, off(lab("Aunt (address book)", "খালা (ঠিকানার খাতা)", { c: G, fs: 12 }))],
      h1: ["house", 230, 190, lab("House 5", "৫ নম্বর", { s: .9 })], h2: ["house", 300, 190, lab("House 9", "৯ নম্বর", { s: .9, c: G })], h3: ["house", 370, 190, lab("House 12", "১২ নম্বর", { s: .9, c: V, fs: 13 })], c: ["man", 230, 130, { c: O, s: .7 }],
      bk: ["glow", 125, 75, off({ w: 70, h: 30, c: "#fffdf6" })], e5: txt(125, 80, "Cousin: house 5", "ভাই: ৫ নম্বর", 14), e9: txt(125, 80, "Cousin: house 9", "ভাই: ৯ নম্বর", 14), e12: txt(125, 80, "Cousin: house 12", "ভাই: ১২ নম্বর", 14),
      wh: say(225, 130, "He's not here!", "সে তো নেই!", "bad"), nw: say(285, 40, "New address!", "নতুন ঠিকানা!"), hi: say(290, 80, "Found you!", "পেয়ে গেছি!", "good"), hi12: say(345, 80, "Found you!", "পেয়ে গেছি!", "good") },
    steps: [
      { en: "Your cousin lived in house 5, and that is the address you remember.", bn: "খালাতো ভাই থাকত ৫ নম্বর বাড়িতে। আপনার ওটাই মনে আছে।", f: [{ c: { s: .8 } }, { c: { s: .7 } }] },
      { en: "He moved to house 9. You go to the old house and nobody is there.", bn: "সে চলে গেছে ৯ নম্বরে। আপনি গেলেন পুরোনো বাড়িতে, কেউ নেই।", f: [{ c: { x: 300 } }, { me: [185, 190] }, { wh: 1 }] },
      { en: "But he tells your aunt every time he moves. She has the newest address in her book.", bn: "কিন্তু বাসা বদলালেই সে খালাকে জানায়। খালার খাতায় সবসময় নতুন ঠিকানা।", f: [{ wh: 0, me: [40, 190] }, { au: 1, bk: 1 }, { nw: 1, e9: 1 }] },
      { en: "So ask your aunt first, and go straight there. Service discovery is this address book.", bn: "তাই আগে খালাকে জিজ্ঞেস করুন, তারপর সোজা যান। সার্ভিস ডিসকভারি হলো এই ঠিকানার খাতা।", f: [{ nw: 0, bk: { s: 1.1 } }, { bk: { s: 1 }, me: [262, 190] }, { hi: 1 }] }
    ],
    tap: { en: "Your turn: tap house 12 to make him move again, or house 5 to use your old memory.", bn: "এবার আপনি: ১২ নম্বরে চাপ দিয়ে তাকে আবার বাসা বদলান, বা ৫ নম্বরে চাপ দিয়ে পুরোনো ঠিকানায় যান।", on: {
      h3: { name: "House 12", en: "He moved again, the book changed, and you still found him.", bn: "আবার বাসা বদলাল, খাতাও বদলাল, আপনি তবু ঠিকই পেলেন।", f: [{ hi: 0, me: [40, 190], c: { x: 370 } }, { e9: 0, e12: 1 }, { me: [335, 190] }, { hi12: 1 }] },
      h1: { name: "House 5", en: "An old address leads to an empty house. Programs also shouldn't write fixed addresses in their code.", bn: "পুরোনো ঠিকানায় খালি বাড়ি। প্রোগ্রামেও তাই ঠিকানা স্থায়ীভাবে লিখে রাখা ভালো নয়।", f: [{ hi: 0, me: [185, 190] }, { wh: 1 }] }
    } }
  };

  S[5] = {
    a: { t1: txt(200, 40, "Sync: a phone call", "সিঙ্ক: ফোনে কথা", 18, 1), t2: txt(200, 40, "Async: a voice message", "অ্যাসিঙ্ক: ভয়েস মেসেজ", 18), ln: ["wire", 105, 160, { dx: 190, dy: 0, d: 1 }], me: ["woman", 60, 190, { c: R }], s: ["man", 340, 190, { c: B }],
      p1: ["phone", 95, 170, { s: .7 }], p2: ["phone", 305, 170, { s: .7 }], w: say(75, 118, "Waiting on the line...", "লাইন ধরে আছি..."), a: say(320, 118, "Yes, mother", "হ্যাঁ মা, বলো", "good"), m: ["env", 105, 160, off({ s: .8 })],
      pot: ["pot", 150, 202, X], ck: say(100, 118, "I can cook now", "আমি এখন রাঁধতে পারি", "good"), l: say(320, 118, "I'll hear it later", "পরে শুনব"), h: say(320, 118, "I've heard it", "শুনলাম", "good"),
      b1: btn(100, 248, "Phone call", "ফোনে কথা", 72), b2: btn(290, 248, "Voice message", "ভয়েস মেসেজ", 72) },
    steps: [
      { en: "A phone call: mother must wait on the line until her son answers. That is sync.", bn: "ফোনে কথা: ছেলে না ধরা পর্যন্ত মাকে লাইন ধরে থাকতে হয়। এটা সিঙ্ক।", f: [{ p1: { r: 10 }, _w: 250 }, { p1: { r: -10 }, _w: 250 }, { p1: { r: 0 }, w: 1 }, { _w: 900 }, { w: 0, a: 1 }] },
      { en: "A voice message: she sends it and goes back to cooking. That is async.", bn: "ভয়েস মেসেজ: পাঠিয়ে দিয়ে তিনি রান্নায় ফিরলেন। এটা অ্যাসিঙ্ক।", f: [{ a: 0, t1: 0, t2: 1 }, { m: 1 }, { m: [295, 160] }, { pot: 1, ck: 1 }, { l: 1 }] },
      { en: "He listens when he has time. Nobody was held up.", bn: "ছেলে সময় পেয়ে শুনল। কাউকে আটকে থাকতে হলো না।", f: [{ l: 0, h: 1, m: 0 }, { b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: the house is on fire! Which one would you use?", bn: "এবার আপনি: ঘরে আগুন লেগেছে! কোনটা ব্যবহার করবেন?", on: {
      b1: { name: "Phone call", en: "Right. When you need the answer now, use sync. Checking a card payment is like this.", bn: "ঠিক। উত্তর এখনই লাগলে সিঙ্ক। কার্ডের টাকা কাটল কি না দেখাও এমন।", f: [{ h: 0, ck: 0, pot: 0, t2: 0, t1: 1 }, { a: 1 }] },
      b2: { name: "Voice message", en: "Too slow here, because he may hear it tomorrow. Async suits things that can wait, like a receipt email.", bn: "এখানে চলবে না, সে হয়তো কাল শুনবে। যে কাজ পরে হলেও চলে, যেমন রসিদের ইমেইল, তাতে অ্যাসিঙ্ক।", f: [{ h: 0, m: { x: 105, y: 160, o: 1 } }, { m: [295, 160] }, { l: 1 }] }
    } }
  };

  S[6] = {
    a: { e: ["env", 95, 110, { s: 1.8, l: ["REST: a letter", "রেস্ট: চিঠি"], ly: 32, fs: 9 }], sl: ["glow", 295, 108, { w: 82, h: 46, c: "#fff" }], sl1: cell(295, 85, "Name: ______", "নাম: ______", { w: 70 }), sl2: cell(295, 122, "Amount: ______", "টাকা: ______", { w: 70 }), slt: txt(295, 172, "gRPC: a bank slip", "জিআরপিসি: ব্যাংকের স্লিপ", 16, 1),
      f1: cell(295, 85, "Name: Rina", "নাম: রিনা", { w: 70, o: 0, c: "#d6ecd9" }), f2: cell(295, 122, "Amount: 500", "টাকা: ৫০০", { w: 70, o: 0, c: "#d6ecd9" }),
      a: ["man", 28, 205, off({ c: Y, s: .8 })], b: ["woman", 165, 205, off({ c: R, s: .8 })], cl: ["man", 370, 205, off({ c: B, s: .8 })], y: say(95, 55, "Anyone can read it", "যে কেউ পড়তে পারে", "good"), q: say(295, 38, "Quick to process!", "ঝটপট কাজ!", "good"),
      bad: say(295, 38, "Which form is this?", "এটা কোন ফরম?", "bad"), b1: btn(100, 250, "For the public", "সবার জন্য", 70), b2: btn(290, 250, "Between our servers", "নিজেদের সার্ভারে", 78) },
    steps: [
      { en: "On the left a letter in plain words. On the right a bank slip with fixed boxes.", bn: "বাঁয়ে সাধারণ ভাষার চিঠি। ডানে বাঁধা ঘরের ব্যাংক স্লিপ।", f: [{ e: { s: 1.95 } }, { e: { s: 1.8 }, sl: { s: 1.05 } }, { sl: { s: 1 } }] },
      { en: "Anyone can read the letter. No special form is needed.", bn: "চিঠি যে কেউ পড়তে পারে। আলাদা ফরম লাগে না।", f: [{ a: 1, b: 1 }, { y: 1 }] },
      { en: "The slip is quicker to process, because everything has its fixed place.", bn: "স্লিপে কাজ তাড়াতাড়ি হয়, কারণ সবকিছুর জায়গা বাঁধা।", f: [{ y: 0, cl: 1 }, { sl1: 0, f1: 1 }, { sl2: 0, f2: 1 }, { q: 1 }] },
      { en: "But both sides must have the same form. In gRPC that shared form is a .proto file.", bn: "তবে দুই পক্ষের কাছেই একই ফরম থাকতে হয়। জিআরপিসিতে সেই ফরম হলো .proto ফাইল।", f: [{ q: 0, bad: 1 }, { bad: 0, b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: tap a situation to see which one suits it.", bn: "এবার আপনি: একটা পরিস্থিতিতে চাপ দিয়ে দেখুন কোনটা মানায়।", on: {
      b1: { name: "For the public", en: "REST. Strangers and browsers can use it without a special form.", bn: "রেস্ট। অচেনা মানুষ বা ব্রাউজার আলাদা ফরম ছাড়াই ব্যবহার করতে পারে।", f: [{ e: { s: 2.05 }, y: 1 }, all("sl f1 f2 slt cl", .25)] },
      b2: { name: "Between our servers", en: "gRPC. Both sides are yours, so sharing one form is easy, and it is fast.", bn: "জিআরপিসি। দুই পক্ষই নিজের, তাই এক ফরম রাখা সহজ, গতিও বেশি।", f: [{ sl: { s: 1.05 }, q: 1 }, all("e a b", .25)] }
    } }
  };

  S[7] = {
    a: { t1: txt(105, 35, "RabbitMQ: postman", "র‍্যাবিটএমকিউ: ডাকপিয়ন", 15, 1), t2: txt(300, 35, "Kafka: notice board", "কাফকা: নোটিশ বোর্ড", 15, 1), sep: ["wire", 200, 50, { dx: 0, dy: 165, d: 1 }],
      pm: ["man", 45, 190, { c: Y }], me: ["woman", 160, 190, { c: R }], e: ["env", 78, 165, { s: .7 }], gone: say(65, 118, "Bag is empty", "ব্যাগ খালি"),
      bd: ["board", 300, 95, { s: 1.6 }], n1: cell(262, 95, "1", "১", { w: 13, h: 16, c: "#ffe9b0", o: 0 }), n2: cell(300, 95, "2", "২", { w: 13, h: 16, c: "#cfe6f3", o: 0 }), n3: cell(338, 95, "3", "৩", { w: 13, h: 16, c: "#d6ecd9", o: 0 }),
      c1: ["man", 255, 190, lab("Class 5", "ক্লাস ফাইভ", { c: B, fs: 13 })], c2: ["woman", 345, 190, lab("Class 6", "ক্লাস সিক্স", { c: G, fs: 13 })], r1: say(262, 126, "Read 1, 2, 3", "পড়লাম ১, ২, ৩", "good"), r2: say(338, 126, "Read only 3", "শুধু ৩ পড়লাম", "good"), r3: say(262, 126, "Once more: 1, 2, 3", "আবার ১, ২, ৩", "good") },
    steps: [
      { en: "The postman hands you a letter. Now it is yours, and his bag is empty. RabbitMQ usually works like this.", bn: "ডাকপিয়ন চিঠিটা আপনার হাতে দিলেন। এখন তাঁর ব্যাগ খালি। র‍্যাবিটএমকিউ সাধারণত এভাবেই চলে।", f: [{ pm: [105, 190], e: [135, 165] }, { e: [130, 160], pm: [45, 190] }, { gone: 1 }] },
      { en: "On a notice board, notices go up one after another and stay there. Kafka is like this.", bn: "নোটিশ বোর্ডে একটার পর একটা নোটিশ লাগে, আর থেকে যায়। কাফকা এমন।", f: [{ gone: 0, n1: 1 }, { n2: 1 }, { n3: 1 }] },
      { en: "Each class reads at its own pace. Reading does not remove a notice.", bn: "প্রতিটা ক্লাস নিজের গতিতে পড়ে। পড়লে নোটিশ উঠে যায় না।", f: [{ r1: 1 }, { r1: 0, r2: 1 }, { r2: 0 }] }
    ],
    tap: { en: "Your turn: tap Class 5 to read again, or tap the postman to ask for the letter again.", bn: "এবার আপনি: ক্লাস ফাইভকে চাপ দিয়ে আবার পড়তে বলুন, বা ডাকপিয়নকে চাপ দিয়ে চিঠিটা আবার চান।", on: {
      c1: { name: "Class 5", en: "The notices are still there, so they can be read again from the beginning.", bn: "নোটিশ এখনো আছে, তাই শুরু থেকে আবার পড়া যায়।", f: [all("n1 n2 n3", { s: 1.2 }), mix(all("n1 n2 n3", { s: 1 }), { r3: 1 })] },
      pm: { name: "Postman", en: "He no longer has it. The letter was delivered once and is gone from his bag.", bn: "তাঁর কাছে আর নেই। চিঠি একবার দেওয়া হয়ে গেছে।", f: [{ pm: { s: 1.08 } }, { pm: { s: 1 }, gone: 1 }] }
    } }
  };

  S[8] = {
    a: { b: ["bell", 200, 75, { s: 1.4 }], d: ["door", 145, 185], g: ["guard", 95, 190, {}], s1: ["man", 230, 195, { c: B, s: .75 }], s2: ["woman", 262, 195, { c: R, s: .75 }], sh: ["shop", 345, 187, lab("Snack seller", "ঝালমুড়িওয়ালা", { c: Y, fs: 13 })], mo: ["woman", -40, 190, { c: V }],
      dg: say(200, 25, "Ding ding!", "ঢং ঢং!"), a1: say(75, 128, "Opening the gate", "গেট খুলছি", "good"), a2: say(235, 140, "Holiday!", "ছুটি!", "good"), a3: say(335, 128, "Ready to sell", "আমি তৈরি", "good"), a4: say(80, 85, "Coming for my child", "বাচ্চাকে নিতে এলাম", "good"), nb: btn(200, 250, "Mother listens too", "মা-ও শুনবেন", 74) },
    steps: [
      { en: "The school bell rings. It only announces that school is over.", bn: "স্কুলের ঘণ্টা বাজল। সে শুধু জানাল, ছুটি হয়েছে।", f: [{ b: { r: 14 }, dg: 1, _w: 300 }, { b: { r: -14 }, _w: 300 }, { b: { r: 14 }, _w: 300 }, { b: { r: 0 } }] },
      { en: "Everyone who cares does their own work. The bell gave no orders.", bn: "যার যা কাজ, সে নিজেই শুরু করল। ঘণ্টা কাউকে হুকুম দেয়নি।", f: [{ dg: 0, a1: 1 }, { a2: 1 }, { a3: 1 }] },
      { en: "In an app, \"order placed\" is the bell. Kitchen, email and points each react on their own.", bn: "অ্যাপে \"অর্ডার হয়েছে\" হলো সেই ঘণ্টা। রান্নাঘর, ইমেইল, পয়েন্ট, যে যার কাজ নিজেই করে।", f: [{ a1: 0, a2: 0, a3: 0 }, { nb: 1 }] }
    ],
    tap: { en: "Your turn: tap the bell to ring it, or add mother as a new listener.", bn: "এবার আপনি: ঘণ্টায় চাপ দিয়ে বাজান, বা মাকে নতুন শ্রোতা হিসেবে যোগ করুন।", on: {
      b: { name: "Bell", en: "One ring, and three people start working by themselves.", bn: "একবার ঘণ্টা, আর তিনজন নিজে থেকেই কাজে লেগে গেল।", f: [{ b: { r: 14 }, dg: 1, _w: 300 }, { b: { r: -14 }, _w: 300 }, { b: { r: 0 } }, { a1: 1, a2: 1, a3: 1 }] },
      nb: { name: "Add mother", en: "Mother now reacts to the bell too, and nobody had to change the bell. That is the big benefit.", bn: "এখন মা-ও ঘণ্টা শুনে আসেন, অথচ ঘণ্টায় কিছুই বদলাতে হয়নি। এটাই বড় সুবিধা।", f: [{ mo: [45, 190] }, { b: { r: 14 }, dg: 1, _w: 300 }, { b: { r: -14 }, _w: 300 }, { b: { r: 0 } }, { a4: 1, a2: 1, a3: 1 }] }
    } }
  };

  S[9] = {
    a: { z: ["glow", 305, 145, { w: 88, h: 88, c: "#f3e8d8", l: ["Neighbour's home", "পাশের বাসা"], ly: -70 }], cup: ["cupboard", 350, 183, lab("Cupboard (data)", "আলমারি (তথ্য)", { fs: 12 })], nb: ["woman", 285, 190, { c: G }], d: ["door", 220, 185, {}], me: ["man", 60, 190, { c: B }],
      s: ["salt", 350, 178, X], q: say(130, 115, "Some sugar, please", "একটু চিনি দেবেন?"), y: say(285, 125, "Of course", "নিন না", "good"), an: say(290, 125, "Hey! Don't touch!", "এই! হাত দেবেন না!", "bad"), mv: say(290, 125, "Now it is tidier", "এবার গোছানো হলো", "good"),
      b1: btn(65, 254, "Knock", "টোকা দিই", 50), b2: btn(195, 254, "Open it myself", "নিজেই খুলি", 66), b3: btn(330, 254, "She rearranges", "তিনি নতুন করে গোছান", 64) },
    steps: [
      { en: "You need sugar. Your neighbour has some in her cupboard.", bn: "চিনি লাগবে। পাশের বাসার আলমারিতে আছে।", f: [{ cup: { s: 1.08 } }, { cup: { s: 1 } }] },
      { en: "You don't open her cupboard. You knock, and you ask.", bn: "নিজে গিয়ে তাঁর আলমারি খোলেন না। দরজায় টোকা দিয়ে চান।", f: [{ me: [175, 190] }, { q: 1 }] },
      { en: "She takes it out and gives it to you. A service also gives out its data only when asked.", bn: "তিনি বের করে দিলেন। সার্ভিসও এভাবে, চাইলে তবেই তথ্য দেয়।", f: [{ q: 0, y: 1, s: 1 }, { s: [250, 180] }, { s: [205, 180] }, { y: 0, me: [60, 190], s: [95, 180] }, { b1: 1, b2: 1, b3: 1 }] }
    ],
    tap: { en: "Your turn: choose what happens.", bn: "এবার আপনি: কী হবে বেছে নিন।", on: {
      b1: { name: "Knock", en: "This always works, however her cupboard is arranged.", bn: "আলমারি যেভাবেই সাজানো থাক, এভাবে সবসময় কাজ হয়।", f: [{ s: { x: 350, y: 178, o: 0 }, me: [175, 190] }, { q: 1 }, { q: 0, y: 1, s: 1 }, { s: [205, 180] }] },
      b2: { name: "Open it myself", en: "Not allowed. If others reach into the data, one small change breaks everyone.", bn: "এটা চলবে না। অন্যরা সোজা তথ্যে হাত দিলে ছোট একটা বদলেই সবার কাজ ভাঙে।", f: [{ s: { x: 350, y: 178, o: 0 }, me: [320, 190] }, { an: 1 }, { me: [60, 190] }] },
      b3: { name: "She rearranges", en: "She rearranged her whole cupboard. You didn't have to change anything, because you only knock and ask.", bn: "তিনি পুরো আলমারি নতুন করে সাজালেন। আপনার কিছুই বদলাতে হলো না, আপনি তো শুধু চেয়ে নেন।", f: [{ cup: { r: 4 }, _w: 250 }, { cup: { r: -4 }, _w: 250 }, { cup: { r: 0 } }, { mv: 1 }] }
    } }
  };

  S[10] = {
    a: { l1: ["wire", 110, 130, { dx: 40, dy: 0, d: 1 }], l2: ["wire", 245, 130, { dx: 40, dy: 0, d: 1 }], bu: ["bus", 65, 130, lab("Bus ticket", "বাসের টিকিট", {})], h: ["house", 200, 128, lab("Hotel", "হোটেল", { s: 1.1 })], c: ["car", 335, 132, lab("Car", "গাড়ি", {})],
      k1: ["ok", 65, 75, X], k2: ["ok", 200, 75, X], k3: ["ok", 335, 75, X], n1: ["no", 65, 75, X], n2: ["no", 200, 75, X], n3: ["no", 335, 75, X], f: say(320, 35, "No car left!", "গাড়ি নেই!", "bad"), u2: say(200, 35, "Cancel", "বাতিল"), u1: say(65, 35, "Refund", "টাকা ফেরত"), fb: say(80, 35, "No ticket left!", "টিকিট নেই!", "bad"), fh: say(200, 35, "No room left!", "রুম নেই!", "bad"),
      e: txt(200, 245, "Everything is as before", "সব আবার আগের মতো", 17), g: txt(200, 245, "Nothing to undo", "ফেরানোর কিছু নেই", 17) },
    steps: [
      { en: "You plan a trip: bus, then hotel, then car. Each is booked at a different place.", bn: "বেড়াতে যাবেন: বাস, তারপর হোটেল, তারপর গাড়ি। তিনটা তিন জায়গায় বুকিং।", f: [{ bu: { s: 1.1 } }, { bu: { s: 1 }, h: { s: 1.2 } }, { h: { s: 1.1 }, c: { s: 1.1 } }, { c: { s: 1 } }] },
      { en: "The bus is booked. The hotel is booked. But there is no car.", bn: "বাস হলো। হোটেলও হলো। কিন্তু গাড়ি পাওয়া গেল না।", f: [{ k1: 1 }, { k2: 1 }, { n3: 1, f: 1 }] },
      { en: "So undo the steps in reverse: first cancel the hotel, then return the ticket. That is a saga.", bn: "তাই উল্টো দিক থেকে ফেরান: আগে হোটেল বাতিল, তারপর টিকিট ফেরত। এটাই সাগা।", f: [{ k2: 0, n2: 1, u2: 1 }, { k1: 0, n1: 1, u1: 1 }, { e: 1 }] }
    ],
    tap: { en: "Your turn: tap a step to make it fail. What must be undone?", bn: "এবার আপনি: একটা ধাপে চাপ দিয়ে সেটা আটকে দিন। কী কী ফেরাতে হবে?", on: {
      bu: { name: "Bus fails", en: "It failed at the very first step, so there is nothing to undo.", bn: "একদম প্রথম ধাপেই আটকাল, তাই ফেরানোর কিছু নেই।", f: [mix(all("n1 n2 n3 f u1 u2 e", 0)), { n1: 1, fb: 1 }, { g: 1 }] },
      h: { name: "Hotel fails", en: "The bus was already booked, so only the ticket goes back.", bn: "বাস আগেই হয়ে গিয়েছিল, তাই শুধু টিকিটটা ফেরত।", f: [all("n1 n2 n3 f u1 u2 e", 0), { k1: 1 }, { n2: 1, fh: 1 }, { k1: 0, n1: 1, u1: 1 }, { e: 1 }] },
      c: { name: "Car fails", en: "Two steps were done, so both are undone, the last one first.", bn: "দুটো ধাপ হয়ে গিয়েছিল, তাই দুটোই ফেরাতে হলো, শেষেরটা আগে।", f: [all("n1 n2 n3 f u1 u2 e", 0), { k1: 1 }, { k2: 1 }, { n3: 1, f: 1 }, { k2: 0, n2: 1, u2: 1 }, { k1: 0, n1: 1, u1: 1 }, { e: 1 }] }
    } }
  };

  S[11] = {
    a: { w: ["glow", 200, 135, { w: 95, h: 85, c: "#f3e8d8" }], d1: ["door", 105, 188, lab("Back door: write", "পেছনের দরজা: লেখা", { fs: 12 })], c: ["counter", 285, 188, lab("Counter: read", "কাউন্টার: পড়া", { c: G, fs: 12, ly: 52 })], pot: ["pot", 200, 200, {}], tr: ["man", 35, 190, { c: O }], cu: ["woman", 365, 190, { c: V }], v: ["parcel", 62, 190, X], di: ["rice", 285, 175, off({ c: "#f0c765" })],
      bd: ["glow", 200, 85, off({ w: 80, h: 24, c: "#fffdf6" })], n1: txt(200, 90, "Tea sold: 10", "চা বিক্রি: ১০", 16), n2: txt(200, 90, "Tea sold: 11", "চা বিক্রি: ১১", 16), bm: say(70, 125, "Out of my way!", "সরুন!", "bad"), bm2: say(330, 125, "You move!", "আপনি সরুন!", "bad"), rd: say(330, 125, "I see it at once", "এক নজরেই দেখলাম", "good"), nw: say(70, 125, "One more sold", "আরেক কাপ বিক্রি") },
    steps: [
      { en: "A busy hotel. If vegetables and guests use the same door, people bump into each other.", bn: "ব্যস্ত হোটেল। বাজার আর খদ্দের এক দরজা দিয়ে চললে ধাক্কা লাগে।", f: [{ v: 1 }, { bm: 1 }, { bm2: 1 }] },
      { en: "So goods come in by the back door, and food goes out at the counter.", bn: "তাই বাজার ঢোকে পেছনের দরজা দিয়ে, খাবার বের হয় কাউন্টারে।", f: [{ bm: 0, bm2: 0 }, { v: [105, 190] }, { v: 0, di: 1 }, { di: [330, 180] }] },
      { en: "In CQRS, writing uses one path. For reading, a ready-made board shows the answer.", bn: "সিকিউআরএসে লেখার পথ আলাদা। আর পড়ার জন্য থাকে তৈরি একটা বোর্ড, তাতেই উত্তর লেখা।", f: [{ di: 0, bd: 1, n1: 1 }, { bd: { s: 1.1 } }, { bd: { s: 1 } }] }
    ],
    tap: { en: "Your turn: tap the man to write a sale, or tap the woman to read the board.", bn: "এবার আপনি: লোকটাকে চাপ দিয়ে একটা বিক্রি লিখুন, বা মহিলাকে চাপ দিয়ে বোর্ড পড়ুন।", on: {
      tr: { name: "Write a sale", en: "The sale is written first, and a moment later the board changes. For that moment, readers see the old number.", bn: "আগে বিক্রিটা লেখা হয়, একটু পরে বোর্ড বদলায়। ওই একটু সময় পাঠক পুরোনো সংখ্যাই দেখেন।", f: [{ nw: 1, v: { x: 62, o: 1 } }, { v: [105, 190] }, { v: 0 }, { n1: 0, n2: 1 }] },
      cu: { name: "Read the board", en: "No adding up. The answer is already there, so reading is very quick.", bn: "যোগ করতে হলো না। উত্তর আগেই লেখা, তাই পড়া খুব দ্রুত।", f: [{ bd: { s: 1.1 } }, { bd: { s: 1 }, rd: 1 }] }
    } }
  };

  S[12] = {
    a: { pg: ["glow", 235, 135, { w: 120, h: 92, c: "#fffdf6", l: ["Bank passbook", "ব্যাংকের পাসবই"], ly: -72 }], me: ["man", 55, 190, { c: B }], r1: cell(235, 95, "Monday: put in 1000", "সোমবার: জমা ১০০০", { w: 100, h: 15, c: "#d6ecd9", o: 0 }), r2: cell(235, 132, "Tuesday: took out 200", "মঙ্গলবার: তোলা ২০০", { w: 100, h: 15, c: "#f7d3cb", o: 0 }), r3: cell(235, 169, "Wednesday: put in 50", "বুধবার: জমা ৫০", { w: 100, h: 15, c: "#d6ecd9", o: 0 }),
      q: say(75, 118, "Only \"850\"? Why?", "শুধু \"৮৫০\"? কেন?", "bad"), one: txt(235, 137, "850", "৮৫০", 34), t1: txt(235, 212, "Balance: 1000", "আছে: ১০০০", 18), t2: txt(235, 212, "Balance: 800", "আছে: ৮০০", 18), t3: txt(235, 212, "Balance: 850", "আছে: ৮৫০", 18) },
    steps: [
      { en: "Suppose the bank writes only the final number: 850. You can't tell what happened.", bn: "ধরুন ব্যাংক শুধু শেষ সংখ্যাটা লেখে: ৮৫০। কীভাবে হলো, বোঝার উপায় নেই।", f: [{ one: 1 }, { q: 1 }] },
      { en: "A passbook writes every event in order.", bn: "পাসবইয়ে প্রতিটা ঘটনা পরপর লেখা থাকে।", f: [{ one: 0, q: 0 }, { r1: 1, t1: 1 }, { r2: 1, t1: 0, t2: 1 }, { r3: 1, t2: 0, t3: 1 }] },
      { en: "Add them up and you get today's balance. Nothing is rubbed out, so any past day can be worked out too.", bn: "যোগ-বিয়োগ করলেই আজকের হিসাব। কিছুই মোছা হয় না, তাই আগের যেকোনো দিনেরটাও বের করা যায়।", f: [{ t3: { s: 1.2 } }, { t3: { s: 1 } }] }
    ],
    tap: { en: "Your turn: tap a day to see the balance at the end of it.", bn: "এবার আপনি: একটা দিনে চাপ দিয়ে দেখুন সেদিন শেষে কত ছিল।", on: {
      r1: { name: "Monday", en: "On Monday there was 1000.", bn: "সোমবার ছিল ১০০০।", f: [{ r2: .25, r3: .25, t3: 0, t1: 1 }] },
      r2: { name: "Tuesday", en: "On Tuesday: 1000 − 200 = 800.", bn: "মঙ্গলবার: ১০০০ − ২০০ = ৮০০।", f: [{ r3: .25, t3: 0, t2: 1 }] },
      r3: { name: "Wednesday", en: "On Wednesday: 1000 − 200 + 50 = 850.", bn: "বুধবার: ১০০০ − ২০০ + ৫০ = ৮৫০।", f: [{ t3: { s: 1.15 } }] }
    } }
  };

  S[13] = {
    a: { ln: ["wire", 75, 165, { dx: 90, dy: 0 }], ln2: ["wire", 230, 165, { dx: 75, dy: 0 }], me: ["man", 45, 190, lab("Order", "অর্ডার", { c: B })], on: ["brk", 198, 165, lab("Breaker", "ব্রেকার", { ly: 54 })], dn: ["brk", 198, 165, off({ down: 1 })], pay: ["shop", 340, 185, lab("Payment", "পেমেন্ট", { c: G })],
      c: ["env", 80, 145, off({ s: .6 })], n: ["no", 340, 130, X], f1: txt(198, 75, "Failed: 1", "ব্যর্থ: ১", 17), f2: txt(198, 75, "Failed: 2", "ব্যর্থ: ২", 17), f3: txt(198, 75, "Failed: 3", "ব্যর্থ: ৩", 17), op: say(110, 105, "Not now, try later", "এখন না, পরে", "bad"), k: ["ok", 340, 130, X], good: say(110, 105, "Working again!", "আবার চলছে!", "good"),
      b1: btn(110, 38, "Payment is repaired", "পেমেন্ট ঠিক হয়েছে", 82), b2: btn(295, 38, "Still broken", "এখনো নষ্ট", 62) },
    steps: [
      { en: "The order service asks the payment service. In between there is a breaker, like the one in your home.", bn: "অর্ডার সার্ভিস পেমেন্ট সার্ভিসকে ডাকে। মাঝে একটা ব্রেকার, বাসার বিদ্যুতের মতো।", f: [{ c: 1 }, { c: [300, 145] }, { c: { x: 80, y: 145, o: 0 } }] },
      { en: "Payment breaks down. One call fails, then a second, then a third.", bn: "পেমেন্ট নষ্ট হলো। একবার ডাকলে ব্যর্থ, দুবার, তিনবার।", f: [{ n: 1, pay: .5 }, { c: { o: 1, x: 280 } }, { c: { x: 80, o: 0 }, f1: 1 }, { c: { o: 1, x: 280 } }, { c: { x: 80, o: 0 }, f1: 0, f2: 1 }, { c: { o: 1, x: 280 } }, { c: { x: 80, o: 0 }, f2: 0, f3: 1 }] },
      { en: "The breaker drops. Now callers get a quick \"not now\" and don't stand waiting.", bn: "ব্রেকার নেমে গেল। এখন সঙ্গে সঙ্গে উত্তর আসে \"এখন না\", কাউকে দাঁড়িয়ে থাকতে হয় না।", f: [{ on: 0, dn: 1, ln2: .2 }, { c: { o: 1, x: 80 } }, { c: { x: 150 } }, { c: { x: 80, o: 0 }, op: 1 }] },
      { en: "After a while it lets one call through as a test.", bn: "কিছুক্ষণ পর পরীক্ষা করতে একটা ডাক যেতে দেয়।", f: [{ op: 0, f3: 0 }, { c: 1 }, { c: { x: 150 } }, { b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: what does the test call find?", bn: "এবার আপনি: পরীক্ষার ডাক গিয়ে কী দেখল?", on: {
      b1: { name: "Repaired", en: "It worked, so the breaker goes up again and everything flows.", bn: "কাজ হলো, তাই ব্রেকার আবার উঠল, সব আগের মতো চলল।", f: [{ pay: 1, n: 0, ln2: 1 }, { c: { x: 300 } }, { k: 1, dn: 0, on: 1, c: 0 }, { good: 1 }] },
      b2: { name: "Still broken", en: "It failed, so the breaker stays down and waits a little longer.", bn: "ব্যর্থ, তাই ব্রেকার নামানোই থাকল, আরেকটু অপেক্ষা।", f: [{ c: { x: 280 } }, { n: { s: 1.3 } }, { n: { s: 1 }, c: { x: 80, o: 0 } }, { op: 1 }] }
    } }
  };

  S[14] = {
    a: { ln: ["wire", 105, 165, { dx: 190, dy: 0, d: 1 }], m: ["woman", 55, 190, lab("Mother", "মা", { c: G })], p: ["phone", 92, 170, { s: .7 }], d: ["woman", 345, 190, lab("Daughter", "মেয়ে", { c: V })], q: ["phone", 308, 170, { s: .7 }], bz: say(320, 110, "Busy", "ব্যস্ত", "bad"), up: say(88, 110, "Enough, I'll hang up", "থাক, রেখে দিই"),
      w1: txt(200, 60, "Wait 1 minute", "১ মিনিট অপেক্ষা", 18), w2: txt(200, 60, "Wait 2 minutes", "২ মিনিট অপেক্ষা", 18), w4: txt(200, 60, "Wait 4 minutes", "৪ মিনিট অপেক্ষা", 18), hi: say(310, 110, "Hello, mother!", "হ্যালো মা!", "good"),
      st: say(300, 110, "My phone never stops!", "ফোন থামছেই না!", "bad"), h: txt(200, 70, "100 calls in a row!", "টানা ১০০ বার ফোন!", 18), b1: btn(105, 26, "Call 100 times", "টানা ১০০ বার", 72), b2: btn(290, 26, "Wait longer each time", "প্রতিবার বেশি বিরতি", 86) },
    steps: [
      { en: "Mother calls, but her daughter doesn't pick up. After some rings she hangs up. That is a timeout.", bn: "মা ফোন করলেন, মেয়ে ধরল না। কয়েকবার রিং হওয়ার পর রেখে দিলেন। এটা টাইমআউট।", f: [{ q: { r: 12 }, _w: 250 }, { q: { r: -12 }, _w: 250 }, { q: { r: 0 }, bz: 1 }, { up: 1 }] },
      { en: "She tries again after 1 minute. That is a retry. Still busy.", bn: "১ মিনিট পর আবার করলেন। এটা রিট্রাই। এখনো ব্যস্ত।", f: [{ up: 0, bz: 0, w1: 1 }, { q: { r: 12 }, _w: 250 }, { q: { r: -12 }, _w: 250 }, { q: { r: 0 }, bz: 1 }] },
      { en: "Next she waits 2 minutes, then 4. The gap doubles each time.", bn: "এরপর ২ মিনিট, তারপর ৪ মিনিট। প্রতিবার বিরতি দ্বিগুণ।", f: [{ w1: 0, bz: 0, w2: 1 }, { bz: 1 }, { w2: 0, bz: 0, w4: 1 }] },
      { en: "At last they talk. Patience worked, and nobody was troubled.", bn: "শেষে কথা হলো। ধৈর্যে কাজ হলো, কাউকে বিরক্তও করতে হলো না।", f: [{ w4: 0, hi: 1 }, { hi: 0, b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: how would you call?", bn: "এবার আপনি: কীভাবে ফোন করবেন?", on: {
      b1: { name: "Call 100 times", en: "Her phone is now busy because of you! A struggling server also falls over this way.", bn: "এখন আপনার জন্যই ফোন ব্যস্ত! কষ্টে থাকা সার্ভারও এভাবেই পুরোপুরি বসে পড়ে।", f: [{ h: 1 }, { q: { r: 15 }, _w: 180 }, { q: { r: -15 }, _w: 180 }, { q: { r: 15 }, _w: 180 }, { q: { r: -15 }, _w: 180 }, { q: { r: 15 }, _w: 180 }, { q: { r: 0 }, st: 1 }] },
      b2: { name: "Wait longer each time", en: "1, 2, 4... This is called exponential backoff. It gives the other side time to recover.", bn: "১, ২, ৪... একে বলে এক্সপোনেনশিয়াল ব্যাকঅফ। এতে অন্য পক্ষ সামলে ওঠার সময় পায়।", f: [{ w1: 1 }, { w1: 0, w2: 1 }, { w2: 0, w4: 1 }, { w4: 0, hi: 1 }] }
    } }
  };

  S[15] = {
    a: { c1: ["counter", 60, 70, { c: B }], c2: ["counter", 165, 70, { c: V }], c3: ["counter", 270, 70, { c: O }], c4: ["counter", 350, 70, off({ c: G })],
      a1: ["man", 75, 135, { s: .5, c: G }], a2: ["woman", 75, 168, { s: .5 }], a3: ["man", 75, 201, { s: .5, c: Y }], b1: ["woman", 180, 135, { s: .5, c: O }], d1: ["man", 285, 135, { s: .5, c: R }], d2: ["woman", 285, 168, { s: .5, c: B }],
      me: ["woman", 130, 215, off({ s: .8, c: "#39485a" })], me2: ["man", 235, 215, off({ s: .8, c: "#39485a" })], n1: txt(75, 245, "3 people", "৩ জন", 14), n2: txt(180, 245, "1 person", "১ জন", 14), n3: txt(285, 245, "2 people", "২ জন", 14), hr: say(200, 28, "The shortest line!", "সবচেয়ে ছোট লাইন!", "good"), nw: say(320, 28, "New counter open!", "নতুন কাউন্টার!", "good") },
    steps: [
      { en: "A supermarket with three counters. The lines have different lengths.", bn: "সুপারশপে তিনটা কাউন্টার। লাইনগুলো ছোট-বড়।", f: [{ n1: 1 }, { n2: 1 }, { n3: 1 }] },
      { en: "A new customer comes and joins the shortest line. That is one way to balance load.", bn: "নতুন ক্রেতা এসে সবচেয়ে ছোট লাইনে দাঁড়ালেন। কাজ ভাগ করার এটা একটা উপায়।", f: [{ me: 1 }, { hr: 1, n2: { s: 1.3 } }, { n2: { s: 1, o: 0 }, me: { x: 180, y: 170, s: .5 } }] },
      { en: "Each service has several copies too, and each request goes to a copy that is less busy.", bn: "প্রতিটা সার্ভিসেরও কয়েকটা কপি থাকে, আর অনুরোধ যায় যার হাতে কাজ কম তার কাছে।", f: [{ hr: 0, n1: 0, n3: 0 }, { me2: 1 }] }
    ],
    tap: { en: "Your turn: Eid is coming! Tap the waiting man to open a new counter, or tap counter 1 to join the longest line.", bn: "এবার আপনি: ঈদ আসছে! অপেক্ষায় থাকা লোকটিকে চাপ দিয়ে নতুন কাউন্টার খুলুন, বা প্রথম কাউন্টারে চাপ দিয়ে লম্বা লাইনে দাঁড়ান।", on: {
      me2: { name: "Waiting man", en: "When it gets crowded, add another copy. He is served at once.", bn: "ভিড় বাড়লে আরেকটা কপি চালু। তিনি সঙ্গে সঙ্গেই কাজ সারলেন।", f: [{ c4: 1, nw: 1 }, { me2: { x: 365, y: 135, s: .5 } }] },
      c1: { name: "Counter 1", en: "Four in one line while others move quickly. This is what a load balancer avoids.", bn: "এক লাইনে চারজন, অথচ অন্য লাইন ফাঁকা হয়ে যাচ্ছে। লোড ব্যালেন্সার এটাই হতে দেয় না।", f: [{ me2: { x: 40, y: 205, s: .5 } }] }
    } }
  };

  S[16] = {
    a: { tf: ["tiffin", 60, 185, { s: 1.2 }], r: ["rice", 60, 110, X], f: ["fish", 60, 75, X], sa: ["salt", 100, 105, off({ s: .9 })], g1: ["shop", 200, 183, off(lab("Office", "অফিস", { c: B }))], g2: ["bus", 330, 198, off(lab("Bus", "বাস", { ly: 40 }))], fg: say(200, 92, "I forgot the salt!", "লবণ আনতে ভুলেছি!", "bad"), pl: ["plate", 200, 140, off({ s: 1.6 })],
      full: say(200, 60, "Everything is here!", "সব আছে!", "good"), full2: say(320, 60, "Everything is here!", "সব আছে!", "good"), fr: ["rice", 200, 105, X], ff: ["fish", 200, 138, X], fs: ["salt", 238, 105, off({ s: .8 })] },
    steps: [
      { en: "You carry only the food to the office. There is no salt there! In software: \"it worked on my computer\".", bn: "শুধু খাবারটা অফিসে নিলেন। ওখানে লবণ নেই! সফটওয়্যারে একেই বলে, \"আমার কম্পিউটারে তো চলছিল\"।", f: [{ tf: .2, g1: 1, r: 1 }, { r: [200, 140] }, { fg: 1 }] },
      { en: "Now pack rice, fish and salt together in one lunch box.", bn: "এবার ভাত, মাছ, লবণ সব এক টিফিন বাক্সে ভরলেন।", f: [{ fg: 0, r: { x: 60, y: 110 }, tf: 1 }, { f: 1, sa: 1 }, { r: { y: 175, o: 0 } }, { f: { y: 175, o: 0 } }, { sa: { x: 60, y: 175, o: 0 } }] },
      { en: "Wherever you open it, the meal is complete. Docker packs a program with all it needs like this.", bn: "যেখানেই খুলুন, খাবার পুরোটাই আছে। ডকার প্রোগ্রামকে এভাবে সবকিছুসহ বাক্সে ভরে দেয়।", f: [{ g2: 1 }, { tf: [130, 185] }] }
    ],
    tap: { en: "Your turn: tap a place and open the lunch box there.", bn: "এবার আপনি: একটা জায়গায় চাপ দিয়ে সেখানে টিফিন বাক্স খুলুন।", on: {
      g1: { name: "Office", en: "Rice, fish, salt. All there in the office.", bn: "ভাত, মাছ, লবণ। অফিসেও সব আছে।", f: [{ tf: { x: 130 } }, { fr: 1, ff: 1, fs: 1 }, { full: 1 }] },
      g2: { name: "Bus", en: "On the bus, exactly the same. That is the whole idea.", bn: "বাসেও ঠিক একই। মূল কথা এটাই।", f: [{ tf: { x: 260 } }, { fr: { x: 320, y: 105, o: 1 }, ff: { x: 320, y: 138, o: 1 }, fs: { x: 358, y: 105, o: 1 } }, { full2: 1 }] }
    } }
  };

  S[17] = {
    a: { m: ["man", 50, 190, lab("Manager", "ম্যানেজার", { c: V })], q: net("replicas: 3", 1), od: say(90, 115, "Always 3 cooks", "সবসময় ৩ জন"), nn: say(95, 115, "One is missing!", "একজন কম!", "bad"), ok: say(95, 115, "3 again", "আবার ৩ জন", "good"),
      c1: ["cook", 165, 185, {}], c2: ["cook", 245, 185, {}], c3: ["cook", 325, 185, {}], r1: ["cook", 440, 185, X], x1: ["no", 165, 125, X], x2: ["no", 245, 125, X], x3: ["no", 325, 125, X], c4: ["cook", 375, 185, X], q4: net("replicas: 4"), ok4: say(95, 115, "Now always 4", "এখন সবসময় ৪ জন", "good") },
    steps: [
      { en: "You tell the hostel manager one thing: always keep three cooks.", bn: "হোস্টেলের ম্যানেজারকে একটাই কথা বললেন: সবসময় তিনজন বাবুর্চি থাকবে।", f: [{ od: 1 }, all("c1 c2 c3", { s: 1.1 }), all("c1 c2 c3", { s: 1 })] },
      { en: "One cook falls ill. The manager keeps counting, so he notices.", bn: "একজন অসুস্থ হলেন। ম্যানেজার সবসময় গোনেন, তাই বুঝে গেলেন।", f: [{ od: 0, x2: 1, c2: { r: 80, y: 205, o: .5 } }, { nn: 1 }] },
      { en: "He brings a new cook himself. You didn't have to call anyone. Kubernetes does this with containers.", bn: "তিনি নিজেই নতুন বাবুর্চি আনলেন। আপনাকে কিছু করতে হলো না। কুবারনেটিস কনটেইনার নিয়ে ঠিক এটাই করে।", f: [{ c2: { o: 0 }, x2: 0, r1: 1 }, { r1: [245, 185] }, { nn: 0, ok: 1 }, { ok: 0, r1: { x: 440, o: 0 }, c2: { r: 0, y: 185, o: 1 } }] }
    ],
    tap: { en: "Your turn: tap a cook to send him home, or tap the manager to ask for four.", bn: "এবার আপনি: একজন বাবুর্চিকে চাপ দিয়ে ছুটি দিন, বা ম্যানেজারকে চাপ দিয়ে চারজন চান।", on: {
      m: { name: "Manager", en: "You only change the number. He finds the extra cook.", bn: "আপনি শুধু সংখ্যাটা বদলালেন। বাড়তি বাবুর্চি তিনিই আনলেন।", f: [{ q: 0, q4: 1 }, { c4: 1 }, { ok4: 1 }] }
    } }
  };
  [165, 245, 325].forEach(function (x, i) { var a = {}, b = { nn: 0, ok: 1 }, k = i + 1; a["c" + k] = 0; a["x" + k] = 1; a.nn = 1; var c = { r1: { x: x, o: 1 } }; c["x" + k] = 0; S[17].tap.on["c" + k] = { name: "Cook " + k, en: "One left, a new one came, and there are three again.", bn: "একজন গেলেন, নতুন একজন এলেন, আবার তিনজন।", f: [a, c, b] }; });

  S[18] = {
    a: { ln: ["wire", 160, 165, { dx: 80, dy: 0, d: 1 }], o1: ["man", 50, 185, lab("Officer (order)", "অফিসার (অর্ডার)", { c: B, fs: 12 })], h1: ["woman", 130, 195, off(lab("Helper", "সহকারী", { c: Y, s: .75, fs: 17 }))], h2: ["woman", 270, 195, off(lab("Helper", "সহকারী", { c: Y, s: .75, fs: 17 }))], o2: ["man", 346, 185, lab("Officer (payment)", "অফিসার (পেমেন্ট)", { c: G, fs: 12 })],
      e: ["env", 85, 165, off({ s: .7 })], kd: ["paint", 200, 145, off({ c: "#c78a12", s: .9 })], tir: say(100, 110, "Seal, send, send again...", "খাম, সিল, আবার পাঠানো...", "bad"), jo: say(80, 110, "Please send this", "এটা পাঠান"), lk: say(200, 75, "Sealed on the way", "পথে সিল করা", "good"), ct: say(270, 75, "Counted: 1 letter", "গুনলাম: ১টা চিঠি"), lo: say(200, 110, "Lost! Send again", "হারাল! আবার পাঠাই", "bad"), ok: ["ok", 350, 125, X] },
    steps: [
      { en: "Officers waste time on letters: sealing, sending, sending again.", bn: "চিঠির ঝামেলায় অফিসারের সময় যায়: খাম, সিল, আবার পাঠানো।", f: [{ tir: 1 }] },
      { en: "So every officer gets a helper who handles only the letters.", bn: "তাই প্রত্যেক অফিসার একজন সহকারী পেলেন, যিনি শুধু চিঠি সামলান।", f: [{ tir: 0 }, { h1: 1, h2: 1 }] },
      { en: "The officer just says \"please send this\". The helpers seal, deliver and count. That is a service mesh.", bn: "অফিসার শুধু বলেন, \"এটা পাঠান।\" সহকারীরা সিল করেন, পৌঁছান, গোনেন। এটাই সার্ভিস মেশ।", f: [{ jo: 1, e: 1 }, { jo: 0, e: [130, 150] }, { lk: 1, e: [200, 165] }, { lk: 0, e: [270, 150] }, { ct: 1 }, { ct: 0, e: [325, 165] }, { ok: 1 }, { ok: 0, e: 0 }] }
    ],
    tap: { en: "Your turn: tap a helper. What if a letter gets lost?", bn: "এবার আপনি: একজন সহকারীকে চাপ দিন। চিঠি হারালে কী হবে?", on: {
      h1: { name: "Sending helper", en: "The letter got lost, and the helper sent it again. The officer never even knew.", bn: "চিঠি হারাল, সহকারী আবার পাঠালেন। অফিসার জানলেনই না।", f: [{ e: { x: 130, y: 150, o: 1 } }, { e: [200, 165] }, { e: 0, lo: 1 }, { e: { x: 130, y: 150 } }, { e: 1, lo: 0 }, { e: [270, 150] }, { e: [325, 165] }, { ok: 1 }] },
      h2: { name: "Receiving helper", en: "The helpers also count every letter, so you can see who talks to whom.", bn: "সহকারীরা প্রতিটা চিঠি গুনেও রাখেন, তাই কে কার সঙ্গে কথা বলে তা দেখা যায়।", f: [{ h2: { s: .85 } }, { h2: { s: .75 }, ct: 1 }] }
    } }
  };

  S[19] = {
    a: { rd: ["wire", 60, 165, { dx: 280, dy: 0, d: 1, c: "#a9744a" }], h1: ["shop", 60, 180, lab("Dhaka", "ঢাকা", { c: B })], h2: ["shop", 200, 180, lab("Cumilla", "কুমিল্লা", { c: Y })], h3: ["house", 340, 180, lab("Chattogram", "চট্টগ্রাম", { fs: 13 })], p: ["parcel", 60, 125, {}], id: say(200, 40, "Tracking number: 77", "পার্সেল নম্বর: ৭৭"),
      t1: cell(60, 85, "2 hours", "২ ঘণ্টা", { w: 42, o: 0, c: "#d6ecd9" }), t2: cell(200, 85, "2 days!", "২ দিন!", { w: 42, o: 0, c: "#f7d3cb" }), t3: cell(340, 85, "3 hours", "৩ ঘণ্টা", { w: 42, o: 0, c: "#d6ecd9" }), wh: say(265, 95, "Why so late?", "এত দেরি কেন?", "bad") },
    steps: [
      { en: "A parcel leaves Dhaka with one number: 77.", bn: "ঢাকা থেকে একটা পার্সেল রওনা দিল, নম্বর ৭৭।", f: [{ id: 1 }, { p: { s: 1.15 } }, { p: { s: 1 } }] },
      { en: "It arrives late. But where was it stuck?", bn: "পৌঁছাল দেরিতে। কিন্তু আটকে ছিল কোথায়?", f: [{ p: [200, 125] }, { p: [340, 125] }, { wh: 1 }] },
      { en: "Every stop wrote down the number and the time. Now it is clear: it sat in Cumilla for 2 days.", bn: "প্রতিটা জায়গায় নম্বর আর সময় লেখা ছিল। এবার পরিষ্কার: কুমিল্লায় ২ দিন পড়ে ছিল।", f: [{ wh: 0, t1: 1 }, { t2: 1 }, { t3: 1 }, { t2: { s: 1.25 } }, { t2: { s: 1 } }] }
    ],
    tap: { en: "Your turn: tap the stop you would fix first.", bn: "এবার আপনি: কোন জায়গাটা আগে ঠিক করবেন? চাপ দিন।", on: {
      h1: { name: "Dhaka", en: "Only 2 hours here. Fixing it would hardly help.", bn: "এখানে মাত্র ২ ঘণ্টা। ঠিক করলেও তেমন লাভ নেই।", f: [{ t1: { s: 1.25 } }, { t1: { s: 1 } }] },
      h2: { name: "Cumilla", en: "Right! The slowest stop is the one to fix. Tracing finds a slow service in the same way.", bn: "ঠিক! যেখানে সবচেয়ে দেরি, সেটাই আগে। ট্রেসিং ঠিক এভাবেই ধীর সার্ভিস খুঁজে দেয়।", f: [{ t2: { s: 1.35 } }, { t2: { s: 1.1 } }] },
      h3: { name: "Chattogram", en: "Only 3 hours here. The real delay is somewhere else.", bn: "এখানে মাত্র ৩ ঘণ্টা। আসল দেরি অন্য জায়গায়।", f: [{ t3: { s: 1.25 } }, { t3: { s: 1 } }] }
    } }
  };

  S[20] = {
    a: { bed: ["table", 188, 205, { s: 1.2 }], pt: ["woman", 180, 165, { c: V, s: .9 }], fl: ["glow", 75, 125, { w: 60, h: 72, c: "#fffdf6", l: ["File (logs)", "ফাইল (লগ)"], ly: -54 }], l1: cell(75, 98, "9:00 medicine", "৯টা: ওষুধ", { w: 52, o: 0 }), l2: cell(75, 130, "10:00 slept", "১০টা: ঘুম", { w: 52, o: 0 }), l3: cell(75, 162, "11:00 dizzy", "১১টা: মাথা ঘোরা", { w: 52, o: 0, c: "#f7d3cb" }),
      mc: ["glow", 325, 125, { w: 58, h: 60, c: "#16202e" }], mt: txt(325, 205, "Monitor", "মনিটর", 15, 1), h: ["heart", 325, 115, { s: 1.3 }], n1: ["say", 325, 158, { l: ["72: normal", "৭২: ঠিক আছে"], good: 1 }], n2: say(325, 158, "140: too high!", "১৪০: বেশি!", "bad"), be: say(325, 40, "Beep beep!", "বিপ বিপ!", "bad"), nu: ["man", 246, 192, off({ c: "#c5d0dc", s: .9 })], wy: say(120, 30, "It began at 11", "শুরু ১১টায়", "good") },
    steps: [
      { en: "In hospital, the nurse writes everything in a file. That is logging.", bn: "হাসপাতালে নার্স ফাইলে সব লিখে রাখেন। এটা লগিং।", f: [{ l1: 1 }, { l2: 1 }] },
      { en: "A machine watches the heart all the time. That is monitoring.", bn: "একটা যন্ত্র সারাক্ষণ হৃৎস্পন্দন দেখে। এটা মনিটরিং।", f: [{ mc: { s: 1.06 } }, { mc: { s: 1 } }] },
      { en: "Suddenly the number is too high. The machine beeps, and the doctor comes running.", bn: "হঠাৎ সংখ্যাটা বেড়ে গেল। যন্ত্র শব্দ করল, ডাক্তার ছুটে এলেন।", f: [{ n1: 0, n2: 1, be: 1, l3: 1 }, { nu: 1 }] },
      { en: "The machine says THAT something is wrong. The file helps find out WHY. You need both.", bn: "যন্ত্র বলে কিছু একটা গোলমাল। কেন হলো, তা বুঝতে লাগে ফাইল। দুটোই দরকার।", f: [{ be: 0 }] }
    ],
    tap: { en: "Your turn: tap the monitor or the file.", bn: "এবার আপনি: মনিটর বা ফাইলে চাপ দিন।", on: {
      mc: { name: "Monitor", en: "It tells you quickly that there is a problem, but not the reason.", bn: "সমস্যা হয়েছে, এটা তাড়াতাড়ি জানায়। কিন্তু কারণ বলে না।", f: [{ be: 1, n2: { s: 1.15 } }, { n2: { s: 1 } }] },
      fl: { name: "File", en: "The file shows what happened just before. Now you can look for the cause.", bn: "ফাইলে দেখা যায় ঠিক আগে কী কী হয়েছিল। এবার কারণ খোঁজা যাবে।", f: [{ l3: { s: 1.12 } }, { l3: { s: 1 }, wy: 1 }] }
    } }
  };
})();
