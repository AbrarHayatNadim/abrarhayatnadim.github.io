/* Stories for chapter 6: networks told through the post office. */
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
    a: { w: ["wire", 130, 226, { dx: 140, dy: 0, w: 5, c: "#39485a" }], me: ["woman", 200, 75, { c: R, s: .8 }], t1: txt(75, 32, "You send", "আপনি পাঠান", 14, 1), t2: txt(325, 32, "Son receives", "ছেলে পায়", 14, 1) },
    steps: [
      { en: "You send pickle to your son abroad. The work is split into 7 small jobs, called layers.", bn: "বিদেশে ছেলের কাছে আচার পাঠাবেন। কাজটা ৭টা ছোট ভাগে, একেকটাকে বলে স্তর।", f: [] },
      { en: "Going down on your side: each layer does its bit and hands the parcel on.", bn: "আপনার দিকে ওপর থেকে নিচে: প্রতিটা স্তর নিজের কাজ করে পরেরটাকে দেয়।", f: [{ p: { x: 150, y: 56, o: 1 }, me: 0 }] },
      { en: "At the bottom it travels by road, like a signal in a cable.", bn: "একদম নিচে গিয়ে রাস্তায় চলে, যেমন তারের ভেতর সংকেত।", f: [{ p: [250, 220] }] },
      { en: "On your son's side it goes up, opened layer by layer, until he has the pickle.", bn: "ছেলের দিকে নিচ থেকে ওপরে, এক এক স্তর খুলে শেষে আচার তার হাতে।", f: [] }
    ],
    tap: { en: "Your turn: tap a layer on the left to see its job.", bn: "এবার আপনি: বাঁ দিকের একটা স্তরে চাপ দিয়ে তার কাজ জানুন।", on: {} }
  };
  [["7 Application", "What you see and use: a website or an email. Like writing the note in the parcel.", "আপনি যা দেখেন: ওয়েবসাইট, ইমেইল। যেন পার্সেলে চিরকুট লেখা।"], ["6 Presentation", "Puts it in a form the other side understands, and can lock it.", "অন্য পক্ষ বুঝবে এমন রূপ দেয়, দরকার হলে তালাও দেয়।"], ["5 Session", "Keeps the conversation open until both are finished.", "দুজনের কথা শেষ না হওয়া পর্যন্ত আলাপ চালু রাখে।"], ["4 Transport", "TCP or UDP. Makes sure the delivery is handled the right way.", "টিসিপি বা ইউডিপি। মাল কীভাবে পৌঁছাবে তা সামলায়।"], ["3 Network", "Reads the IP address and finds the route.", "আইপি ঠিকানা দেখে পথ খুঁজে বের করে।"], ["2 Data Link", "Hands it to the next device on the same network, by MAC address.", "ম্যাক নম্বর দেখে একই নেটওয়ার্কের পরের যন্ত্রকে দেয়।"], ["1 Physical", "The cable or radio wave. An unplugged cable is a \"layer 1 problem\".", "তার বা বেতার তরঙ্গ। তার খোলা থাকলে সেটা \"লেয়ার ১-এর সমস্যা\"।"]].forEach(function (l, i) {
    var y = 56 + i * 27, bn = ["৭ অ্যাপ্লিকেশন", "৬ প্রেজেন্টেশন", "৫ সেশন", "৪ ট্রান্সপোর্ট", "৩ নেটওয়ার্ক", "২ ডেটা লিংক", "১ ফিজিক্যাল"][i], c = ["#fbe3d6", "#fdf0c8", "#e4f0dc", "#d6ecd9", "#d9e8f4", "#e8def3", "#e3e7ee"][i], f = {}, g = {};
    S[1].a["l" + i] = cell(75, y, l[0], bn, { w: 58, h: 12, c: c }); S[1].a["r" + i] = cell(325, y, l[0], bn, { w: 58, h: 12, c: c });
    f["l" + i] = { s: 1.12 }; g["l" + i] = { s: 1 };
    S[1].steps[0].f.push(mix(i ? (function () { var h = {}; h["l" + (i - 1)] = { s: 1 }; return h; })() : {}, f, { _w: 250 })); if (i === 6) S[1].steps[0].f.push(g);
    if (i) S[1].steps[1].f.push({ p: [150, y], _w: 450 });
    S[1].steps[3].f.push({ p: [250, 218 - i * 27], _w: 450 });
    S[1].tap.on["l" + i] = { name: l[0], en: l[1], bn: l[2], f: [mix(f, { p: { x: 150, y: y } })] };
  });
  S[1].a.p = ["parcel", 150, 56, off({ s: .8 })];

  S[2] = {
    a: { l1: cell(110, 65, "Application", "অ্যাপ্লিকেশন", { w: 78, h: 17, c: "#fbe3d6" }), l2: cell(110, 110, "Transport", "ট্রান্সপোর্ট", { w: 78, h: 17, c: "#d6ecd9" }), l3: cell(110, 155, "Internet", "ইন্টারনেট", { w: 78, h: 17, c: "#d9e8f4" }), l4: cell(110, 200, "Link", "লিংক", { w: 78, h: 17, c: "#e8def3" }),
      i1: ["paper", 290, 65, off({ s: .8 })], i2: ["medal", 290, 108, X], i3: ["env", 290, 155, off({ s: .9 })], i4: ["truck", 290, 196, off({ s: .8 })], n: txt(200, 250, "The real internet uses these 4", "আসল ইন্টারনেট চলে এই ৪টায়", 16, 1) },
    steps: [
      { en: "Application: first you write the letter. A website uses HTTP here.", bn: "অ্যাপ্লিকেশন: আগে চিঠি লেখা। ওয়েবসাইটে এখানে কাজ করে এইচটিটিপি।", f: [{ l1: { s: 1.1 }, i1: 1 }] },
      { en: "Transport: you register it, so it can't get lost unnoticed. That is TCP.", bn: "ট্রান্সপোর্ট: চিঠি রেজিস্ট্রি করলেন, যাতে হারালে জানা যায়। এটা টিসিপি।", f: [{ l1: { s: 1 }, l2: { s: 1.1 }, i2: 1 }] },
      { en: "Internet: the address goes on the envelope, and the route is found. That is IP.", bn: "ইন্টারনেট: খামে ঠিকানা লেখা হলো, পথ ঠিক হলো। এটা আইপি।", f: [{ l2: { s: 1 }, l3: { s: 1.1 }, i3: 1 }] },
      { en: "Link: the van carries it. That is Wi-Fi or a cable.", bn: "লিংক: গাড়ি নিয়ে চলল। এটা ওয়াইফাই বা তার।", f: [{ l3: { s: 1 }, l4: { s: 1.1 }, i4: 1 }, { i4: { x: 330 } }, { l4: { s: 1 } }] }
    ],
    tap: { en: "Your turn: the Wi-Fi at home is off. Which layer is the problem? Tap it.", bn: "এবার আপনি: বাসার ওয়াইফাই বন্ধ। সমস্যা কোন স্তরে? চাপ দিন।", on: {
      l1: { name: "Application", en: "Not here. The letter is written, but there is no van to carry it.", bn: "এখানে নয়। চিঠি লেখা হয়েছে, কিন্তু নেওয়ার গাড়ি নেই।", f: [{ i1: { s: 1 } }, { i1: { s: .8 } }] },
      l2: { name: "Transport", en: "Not here. TCP can keep trying, but without a road nothing moves.", bn: "এখানে নয়। টিসিপি চেষ্টা করতেই থাকবে, কিন্তু রাস্তা না থাকলে কিছুই যাবে না।", f: [{ i2: { s: 1.2 } }, { i2: { s: 1 } }] },
      l3: { name: "Internet", en: "Not here. The address is fine.", bn: "এখানে নয়। ঠিকানা তো ঠিকই আছে।", f: [{ i3: { s: 1.1 } }, { i3: { s: .9 } }] },
      l4: { name: "Link", en: "Right! The van is missing. Turn the Wi-Fi on and everything above works again.", bn: "ঠিক! গাড়িটাই নেই। ওয়াইফাই চালু করলে ওপরের সবই আবার চলবে।", f: [{ i4: .15 }, { i4: { o: 1, x: 290 } }, { i4: { x: 330 } }] }
    } }
  };

  S[3] = {
    a: { rd: ["wire", 20, 228, { dx: 360, dy: 0, d: 1, c: "#a9744a" }], h1: ["house", 150, 180, lab("192.168.0.10", "192.168.0.10", { fs: 12 })], h2: ["house", 245, 180, lab("192.168.0.11", "192.168.0.11", { c: G, fs: 12 })], h3: ["house", 340, 180, lab("192.168.0.12", "192.168.0.12", { c: V, fs: 12 })], pm: ["man", 40, 188, { c: Y, s: .9 }], e: ["env", 40, 110, X],
      no: say(90, 65, "No address!", "ঠিকানা নেই!", "bad"), to: say(110, 65, "To: 192.168.0.11", "প্রাপক: 192.168.0.11"), k1: ["ok", 150, 115, X], k2: ["ok", 245, 115, X], k3: ["ok", 340, 115, X] },
    steps: [
      { en: "The postman has a letter, but no address is written on it. He can't deliver it.", bn: "ডাকপিয়নের হাতে চিঠি, কিন্তু ঠিকানা লেখা নেই। তিনি দিতে পারছেন না।", f: [{ e: 1 }, { no: 1 }] },
      { en: "On a network every device has an address too, written in numbers. That is the IP address.", bn: "নেটওয়ার্কেও প্রতিটা যন্ত্রের ঠিকানা আছে, সংখ্যায় লেখা। এটাই আইপি অ্যাড্রেস।", f: [{ no: 0 }, all("h1 h2 h3", { s: 1.1 }), all("h1 h2 h3", { s: 1 })] },
      { en: "With the address written, he goes straight to the right house.", bn: "ঠিকানা লেখা থাকলে সোজা ঠিক বাড়িতে যান।", f: [{ to: 1 }, { to: 0, pm: { x: 197 }, e: [197, 110] }, { e: { x: 245, y: 150, o: 0 }, k2: 1 }] }
    ],
    tap: { en: "Your turn: tap a house to send a letter there.", bn: "এবার আপনি: একটা বাড়িতে চাপ দিয়ে চিঠি পাঠান।", on: {} }
  };
  [[1, 150, 102], [2, 245, 197], [3, 340, 292]].forEach(function (h) { var f = { k2: 0, pm: { x: h[2] }, e: { x: h[2], y: 110, o: 1 } }, g = { e: { x: h[1], y: 150, o: 0 } }; g["k" + h[0]] = 1; S[3].tap.on["h" + h[0]] = { name: "House " + h[0], en: "The number decides where it goes. Two houses on one network can't share the same number.", bn: "নম্বর দেখেই চিঠি যায়। এক নেটওয়ার্কে দুই বাড়ির নম্বর এক হতে পারে না।", f: [f, g] }; });

  S[4] = {
    a: { z: ["glow", 200, 150, { w: 190, h: 86, c: "#e4f0dc" }], zn: ["glow", 100, 150, off({ w: 90, h: 86, c: "#d9e8f4" })], zs: ["glow", 300, 150, off({ w: 90, h: 86, c: "#fbe3d6" })],
      h1: ["house", 50, 195, { s: .7, c: B }], h2: ["house", 100, 195, { s: .7, c: B }], h3: ["house", 150, 195, { s: .7, c: B }], h4: ["house", 250, 195, { s: .7 }], h5: ["house", 300, 195, { s: .7 }], h6: ["house", 350, 195, { s: .7 }],
      m: ["mic", 95, 135, { s: .9 }], m2: ["mic", 295, 135, off({ s: .9 })], t0: txt(200, 86, "One big village", "একটাই বড় গ্রাম", 16, 1), tn: txt(100, 86, "North side", "উত্তরপাড়া", 16), ts: txt(300, 86, "South side", "দক্ষিণপাড়া", 16), nz: say(200, 40, "All are woken up!", "সবার ঘুম ভাঙল!", "bad"), ql: say(300, 40, "Sleeping peacefully", "আরামে ঘুম", "good"), qn: say(100, 40, "Sleeping peacefully", "আরামে ঘুম", "good") },
    steps: [
      { en: "One big village. Any announcement wakes everyone up.", bn: "একটাই বড় গ্রাম। যেকোনো ঘোষণায় সবার ঘুম ভাঙে।", f: [{ m: { s: 1.1 } }, mix(all("h1 h2 h3 h4 h5 h6", { r: 5 }), { m: { s: .9 }, nz: 1 }), all("h1 h2 h3 h4 h5 h6", { r: 0 })] },
      { en: "Split it into two sides. This is subnetting.", bn: "গ্রামটা দুই পাড়ায় ভাগ হলো। এটাই সাবনেটিং।", f: [{ nz: 0, z: 0, t0: 0 }, { zn: 1, zs: 1, tn: 1, ts: 1 }] },
      { en: "Now news for the north stays there. The number after the slash is the size: /24 has 256 addresses, /26 has 64.", bn: "এখন উত্তরের খবর উত্তরেই থাকে। /-এর পরের সংখ্যা বলে পাড়া কত বড়: /24-এ ২৫৬ ঠিকানা, /26-এ ৬৪।", f: [{ m: { s: 1.1 } }, mix(all("h1 h2 h3", { r: 5 }), { m: { s: .9 }, ql: 1 }), all("h1 h2 h3", { r: 0 }), { m2: 1 }] }
    ],
    tap: { en: "Your turn: tap a loudspeaker. Who hears it?", bn: "এবার আপনি: একটা মাইকে চাপ দিন। কারা শুনবে?", on: {
      m: { name: "North loudspeaker", en: "Only the north hears it.", bn: "শুধু উত্তরপাড়া শুনল।", f: [{ ql: 0 }, all("h1 h2 h3", { r: 6 }), mix(all("h1 h2 h3", { r: -6 }), { ql: 1 }), all("h1 h2 h3", { r: 0 })] },
      m2: { name: "South loudspeaker", en: "Only the south hears it. Offices separate guest Wi-Fi from accounts in the same way.", bn: "শুধু দক্ষিণপাড়া শুনল। অফিসেও মেহমানের ওয়াইফাই আর হিসাব বিভাগ এভাবেই আলাদা রাখা হয়।", f: [{ ql: 0 }, all("h4 h5 h6", { r: 6 }), mix(all("h4 h5 h6", { r: -6 }), { qn: 1 }), all("h4 h5 h6", { r: 0 })] }
    } }
  };

  S[5] = {
    a: { t: ["man", 45, 190, { c: Y }], s1: cell(150, 238, "Seat 11", "সিট ১১", { w: 36 }), s2: cell(240, 238, "Seat 12", "সিট ১২", { w: 36 }), s3: cell(330, 238, "Seat 13", "সিট ১৩", { w: 36 }), a1: ["man", 150, 185, { c: B, s: .9 }], a2: ["woman", 240, 185, { c: R, s: .9 }], a3: ["man", 330, 185, { c: G, s: .9 }],
      q: say(100, 115, "Who is in seat 12?", "১২ নম্বরে কে?"), y: say(240, 115, "Me! I'm Rina", "আমি! আমি রিনা", "good"), y2: say(240, 115, "Me! I'm Karim", "আমি! আমি করিম", "good"), nb: cell(300, 50, "Seat 12 = Rina", "সিট ১২ = রিনা", { w: 78, h: 17, c: "#fffdf6", o: 0 }), nb2: cell(300, 50, "Seat 12 = Karim", "সিট ১২ = করিম", { w: 78, h: 17, c: "#fffdf6", o: 0 }), b: btn(100, 50, "Change seats", "সিট বদল", 58) },
    steps: [
      { en: "The teacher knows the seat number, but not who sits there. The seat is like an IP address.", bn: "স্যার সিট নম্বর জানেন, কিন্তু কে বসেছে জানেন না। সিট নম্বর হলো আইপি অ্যাড্রেসের মতো।", f: [{ s2: { s: 1.2 } }, { s2: { s: 1 } }] },
      { en: "He asks the whole class: who is in seat 12? This question is ARP.", bn: "তিনি পুরো ক্লাসকে জিজ্ঞেস করলেন, \"১২ নম্বরে কে?\" এই প্রশ্নটাই এআরপি।", f: [{ q: 1 }] },
      { en: "Only Rina answers. Her name is like the MAC address. He notes it down for next time.", bn: "শুধু রিনা উত্তর দিল। তার নামটা ম্যাক অ্যাড্রেসের মতো। স্যার লিখে রাখলেন, পরে কাজে লাগবে।", f: [{ q: 0, a2: { y: 175 }, y: 1 }, { nb: 1 }, { y: 0, a2: { y: 185 }, b: 1 }] }
    ],
    tap: { en: "Your turn: let the children change seats, or tap Rina.", bn: "এবার আপনি: বাচ্চাদের সিট বদলে দিন, বা রিনাকে চাপ দিন।", on: {
      b: { name: "Change seats", en: "Seat 12 now has Karim. The names stayed the same and the seats changed, so the teacher must ask again.", bn: "১২ নম্বরে এখন করিম। নাম বদলায়নি, সিট বদলেছে। তাই স্যারকে আবার জিজ্ঞেস করতে হলো।", f: [{ a1: { x: 240 }, a2: { x: 150 }, nb: 0 }, { q: 1 }, { q: 0, y2: 1 }, { nb2: 1 }] },
      a2: { name: "Rina", en: "Wherever she sits, she is still Rina. A device usually keeps its MAC, though many phones now use a random one on each Wi-Fi for privacy.", bn: "যেখানেই বসুক, সে রিনাই। যন্ত্রের ম্যাকও সাধারণত একই থাকে, তবে এখন অনেক ফোন গোপনীয়তার জন্য একেক ওয়াইফাইতে একেকটা দেখায়।", f: [{ a2: { s: 1.05 } }, { a2: { s: .9 } }] }
    } }
  };

  S[6] = {
    a: { me: ["woman", 40, 190, { c: G }], ph: ["glow", 160, 135, { w: 74, h: 88, c: "#2a3340" }], sc: ["glow", 160, 135, { w: 67, h: 78, c: "#fff" }], c1: cell(160, 85, "Rina", "রিনা", { w: 56, h: 16 }), c2: cell(160, 130, "Karim", "করিম", { w: 56, h: 16 }), c3: cell(160, 175, "Rinaa (typo)", "রিন্না (ভুল)", { w: 56, h: 16, c: "#f7e3df" }),
      ln: ["wire", 240, 190, off({ dx: 65, dy: 0, d: 1 })], r: ["woman", 340, 190, off({ c: R })], k: ["man", 340, 190, off({ c: B })], n1: say(315, 70, "01711...", "০১৭১১...", "good"), n2: say(315, 70, "01822...", "০১৮২২...", "good"), hi: say(335, 118, "Hello!", "হ্যালো!"), no: say(315, 70, "No such name", "এমন নাম নেই", "bad"), q: net("teashop.example  →  203.0.113.7") },
    steps: [
      { en: "You remember names, but the phone needs a number to call.", bn: "আপনার মনে থাকে নাম, কিন্তু কল দিতে ফোনের লাগে নম্বর।", f: [{ c1: { s: 1.1 } }, { c1: { s: 1 } }] },
      { en: "You tap Rina. The contact list finds her number, and the call goes through.", bn: "চাপলেন \"রিনা\"। কন্টাক্ট লিস্ট নম্বর বের করল, কল চলে গেল।", f: [{ c1: { s: 1.1 } }, { n1: 1 }, { ln: 1, r: 1 }, { hi: 1 }] },
      { en: "DNS is the contact list of the internet. It turns a website's name into its IP address.", bn: "ডিএনএস হলো ইন্টারনেটের কন্টাক্ট লিস্ট। সাইটের নাম দিলে আইপি নম্বর বের করে দেয়।", f: [{ hi: 0, r: 0, ln: 0, n1: 0, c1: { s: 1 } }, { q: 1 }] }
    ],
    tap: { en: "Your turn: tap a name.", bn: "এবার আপনি: একটা নামে চাপ দিন।", on: {
      c1: { name: "Rina", en: "The name became a number, and the call went to Rina.", bn: "নাম থেকে নম্বর, নম্বর থেকে রিনা।", f: [{ q: 0, n1: 1 }, { ln: 1, r: 1 }, { hi: 1 }] },
      c2: { name: "Karim", en: "Another name, another number.", bn: "আরেক নাম, আরেক নম্বর।", f: [{ q: 0, n2: 1 }, { ln: 1, k: 1 }, { hi: 1 }] },
      c3: { name: "Wrong spelling", en: "One wrong letter and there is no number. The same happens when you mistype a website's name.", bn: "একটা অক্ষর ভুল, তাই নম্বর নেই। ওয়েবসাইটের নাম ভুল লিখলেও এমন হয়।", f: [{ q: 0, no: 1 }] }
    } }
  };

  S[7] = {
    a: { d1: ["door", 235, 80, lab("201", "২০১", { ly: 50 })], d2: ["door", 295, 80, lab("202", "২০২", { ly: 50, c: B })], d3: ["door", 355, 80, lab("203", "২০৩", { ly: 50, c: G })], x1: ["no", 235, 80, {}], x2: ["no", 295, 80, {}], dk: ["desk", 175, 190, lab("Reception (router)", "রিসেপশন (রাউটার)", { c: O, fs: 13 })], g1: ["man", 50, 190, { c: B }], g2: ["woman", -40, 190, { c: V }], k: ["key", 215, 150, X],
      q: say(75, 115, "Any room for me?", "একটা রুম হবে?"), a: say(175, 125, "Take 203, for one day", "২০৩ নিন, এক দিনের জন্য", "good"), by: say(300, 160, "I'm leaving", "আমি যাচ্ছি"), a2: say(175, 125, "203 is free again", "২০৩ আবার খালি", "good") },
    steps: [
      { en: "A guest arrives at a hotel. He doesn't choose the room number himself.", bn: "হোটেলে মেহমান এলেন। রুম নম্বর তিনি নিজে ঠিক করেন না।", f: [{ q: 1 }] },
      { en: "Reception sees which room is free and lends it for a time. That is DHCP.", bn: "রিসেপশন দেখে কোন রুম খালি, তারপর কিছু সময়ের জন্য দেয়। এটাই ডিএইচসিপি।", f: [{ q: 0, a: 1, k: 1 }, { k: [80, 170] }, { a: 0, k: 0, g1: { x: 355, y: 82, s: .7 } }] },
      { en: "He leaves, and the same room goes to the next guest.", bn: "তিনি চলে গেলেন, একই রুম পেলেন পরের মেহমান।", f: [{ by: 1, g1: { x: 330, y: 200, s: 1 } }, { by: 0, g1: { x: 440 } }, { g2: { x: 60 } }, { a2: 1 }, { a2: 0, g2: { x: 355, y: 82, s: .7 } }] },
      { en: "When your phone joins a café's Wi-Fi, it gets an address the same way.", bn: "দোকানের ওয়াইফাইতে ঢুকলে আপনার ফোনও ঠিক এভাবেই ঠিকানা পায়।", f: [{ g2: { x: 330, y: 200, s: 1 } }, { g2: { x: 440 } }, { g1: { x: 50, y: 190 } }] }
    ],
    tap: { en: "Your turn: tap the guest to give him a room, or tap room 201, which is taken.", bn: "এবার আপনি: মেহমানকে চাপ দিয়ে রুম দিন, বা ২০১-এ চাপ দিন, যেটা ভরা।", on: {
      g1: { name: "Guest", en: "Reception gave the free room. You never had to type a number.", bn: "রিসেপশন খালি রুমটা দিল। আপনাকে কোনো নম্বর লিখতে হলো না।", f: [{ a: 1 }, { a: 0, g1: { x: 355, y: 82, s: .7 } }] },
      d1: { name: "Room 201", en: "It is taken. If two guests got the same room, both would have trouble, and so would two devices with one address.", bn: "এটা ভরা। দুজনকে এক রুম দিলে দুজনেরই ঝামেলা, যেমন দুই যন্ত্রের এক ঠিকানা হলে।", f: [{ x1: { s: 1.4 } }, { x1: { s: 1 } }] }
    } }
  };

  S[8] = {
    a: { t1: btn(75, 45, "TCP", "TCP", 40, 1), t2: btn(75, 150, "UDP", "UDP", 40, 1), pm: ["man", 35, 100, { c: Y, s: .75 }], hk: ["man", 35, 210, { c: O, s: .75 }], h1: ["house", 350, 95, { s: .9, c: B }], h2: ["house", 350, 205, { s: .9 }], sg: say(295, 40, "Signed: got 1, 2, 3", "সই: পেলাম ১, ২, ৩", "good"), ms: say(280, 40, "Number 2 is missing!", "২ নম্বর তো নেই!", "bad"), fs: say(285, 150, "2 is lost, never mind", "২ গেল, থাক চলুক") },
    steps: [
      { en: "Top: registered post. Bottom: a boy who throws newspapers from his bicycle.", bn: "ওপরে রেজিস্ট্রি চিঠি। নিচে হকার, যিনি সাইকেল থেকে পত্রিকা ছুড়ে দেন।", f: [{ pm: { s: .85 } }, { pm: { s: .75 }, hk: { s: .85 } }, { hk: { s: .75 } }] },
      { en: "TCP: letter 2 gets lost. The receiver notices, and it is sent again.", bn: "টিসিপি: ২ নম্বর চিঠি হারাল। প্রাপক ধরে ফেললেন, আবার পাঠানো হলো।", f: [{ a1: 1, a2: 1, a3: 1 }, { a3: { x: 300 }, a2: { x: 200 }, a1: { x: 220 } }, { a2: 0, a1: { x: 235 } }, { ms: 1 }, { ms: 0, a2: { x: 80 } }, { a2: 1 }, { a2: { x: 267 } }, { sg: 1 }] },
      { en: "UDP: it just keeps throwing. One is lost and nobody waits. For a live call that is better than a delay.", bn: "ইউডিপি: শুধু ছুড়েই যায়। একটা হারাল, কেউ অপেক্ষা করে না। লাইভ কলে দেরির চেয়ে এটাই ভালো।", f: [{ sg: 0, b1: 1, b2: 1, b3: 1 }, { b3: { x: 300 }, b2: { x: 200 }, b1: { x: 230 } }, { b2: 0, fs: 1 }] }
    ],
    tap: { en: "Your turn: tap TCP or UDP to send three things again.", bn: "এবার আপনি: TCP বা UDP-তে চাপ দিয়ে আবার তিনটা জিনিস পাঠান।", on: {
      t1: { name: "TCP", en: "All three arrive, but it takes longer. Good for files, email and payments.", bn: "তিনটাই পৌঁছাল, তবে সময় বেশি লাগল। ফাইল, ইমেইল, টাকার জন্য ভালো।", f: [{ fs: 0, a1: { x: 80, o: 1 }, a2: { x: 80, o: 1 }, a3: { x: 80, o: 1 } }, { a3: { x: 300 }, a2: { x: 200 }, a1: { x: 235 } }, { a2: 0, ms: 1 }, { ms: 0, a2: { x: 80 } }, { a2: 1 }, { a2: { x: 267 } }, { sg: 1 }] },
      t2: { name: "UDP", en: "Quick, but one is gone. Good for video calls and games.", bn: "দ্রুত, কিন্তু একটা নেই। ভিডিও কল আর গেমের জন্য ভালো।", f: [{ fs: 0, b1: { x: 80, o: 1 }, b2: { x: 80, o: 1 }, b3: { x: 80, o: 1 } }, { b3: { x: 300 }, b2: { x: 200 }, b1: { x: 230 } }, { b2: 0, fs: 1 }] }
    } }
  };
  [1, 2, 3].forEach(function (n) { var d = "০১২৩"[n]; S[8].a["a" + n] = ["env", 80, 100, off({ s: .7, l: ["" + n, d], ly: -18, fs: 20 })]; S[8].a["b" + n] = ["news", 80, 210, off({ s: .9, l: ["" + n, d], ly: -15, fs: 16 })]; });

  S[9] = {
    a: { ln: ["wire", 105, 165, { dx: 190, dy: 0, d: 1 }], m: ["woman", 55, 190, lab("You", "আপনি", { c: V })], s: ["man", 345, 190, lab("Server", "সার্ভার", { c: G })], p: ["phone", 92, 172, { s: .7 }], q: ["phone", 308, 172, { s: .7 }], q1: net("1. SYN"), q2: net("2. SYN-ACK"), q3: net("3. ACK"),
      a1: say(100, 110, "Can you hear me?", "শুনতে পাচ্ছ?"), a2: say(295, 110, "Yes! And you, me?", "পাচ্ছি! তুমি পাচ্ছ?"), a3: say(100, 110, "Yes, I hear you", "হ্যাঁ, পাচ্ছি"), d: ["env", 115, 165, off({ s: .7 })], ok: say(200, 65, "Now the real talk", "এবার আসল কথা", "good"), sl: say(200, 65, "No answer. Try again", "উত্তর নেই। আবার বলি", "bad") },
    steps: [
      { en: "Before talking, you check: can you hear me? This is SYN.", bn: "আসল কথার আগে দেখে নেন, \"শুনতে পাচ্ছ?\" এটা SYN।", f: [{ a1: 1, q1: 1 }] },
      { en: "The other side: yes, and can you hear me? This is SYN-ACK.", bn: "ওপাশ থেকে, \"পাচ্ছি, তুমি পাচ্ছ?\" এটা SYN-ACK।", f: [{ a1: 0, q1: 0 }, { a2: 1, q2: 1 }] },
      { en: "You: yes, I hear you. This is ACK. Three messages, and the line is ready.", bn: "আপনি, \"হ্যাঁ, পাচ্ছি।\" এটা ACK। তিনটা কথা, লাইন তৈরি।", f: [{ a2: 0, q2: 0 }, { a3: 1, q3: 1 }] },
      { en: "Only now does the real message go.", bn: "এবারই আসল কথা শুরু।", f: [{ a3: 0, q3: 0, ok: 1, d: 1 }, { d: { x: 285 } }, { d: 0 }] }
    ],
    tap: { en: "Your turn: tap yourself to do the three steps, or tap the server to switch it off first.", bn: "এবার আপনি: নিজেকে চাপ দিয়ে তিন ধাপ করুন, বা সার্ভারকে চাপ দিয়ে আগে বন্ধ করে দিন।", on: {
      m: { name: "You", en: "SYN, SYN-ACK, ACK, and then the data.", bn: "SYN, SYN-ACK, ACK, তারপর আসল তথ্য।", f: [{ ok: 0, a1: 1, q1: 1 }, { a1: 0, q1: 0, a2: 1, q2: 1 }, { a2: 0, q2: 0, a3: 1, q3: 1 }, { a3: 0, q3: 0, ok: 1, d: { x: 115, o: 1 } }, { d: { x: 285 } }, { d: 0 }] },
      s: { name: "Server off", en: "Without the second message, no real data is sent. You wait a little and try again.", bn: "দ্বিতীয় কথাটা না এলে আসল তথ্য যায়ই না। একটু অপেক্ষা করে আবার চেষ্টা।", f: [{ ok: 0, s: .3, q: .3 }, { a1: 1, q1: 1 }, { a1: 0, q1: 0, sl: 1 }] }
    } }
  };

  S[10] = {
    a: { bl: ["building", 290, 170, {}], d1: cell(290, 118, "443: HTTPS", "৪৪৩: HTTPS", { w: 40, h: 15, c: "#d6ecd9", fs: 12 }), d2: cell(290, 158, "80: HTTP", "৮০: HTTP", { w: 40, h: 15, c: "#ffe9b0", fs: 12 }), d3: cell(290, 198, "22: SSH", "২২: SSH", { w: 40, h: 15, c: "#d9e8f4", fs: 12 }), ip: txt(290, 65, "IP: 203.0.113.7", "আইপি: 203.0.113.7", 15, 1), pm: ["man", 60, 190, { c: Y }], e: ["env", 95, 165, { s: .7 }],
      q: say(105, 115, "Which flat?", "কোন ফ্ল্যাট?", "bad"), a1: say(130, 80, "The safe website", "নিরাপদ ওয়েবসাইট", "good"), a2: say(130, 80, "The open website", "সাধারণ ওয়েবসাইট"), a3: say(130, 80, "Remote control", "দূর থেকে চালানো", "good"), n1: net("203.0.113.7:443"), n2: net("203.0.113.7:80"), n3: net("203.0.113.7:22") },
    steps: [
      { en: "The IP address brings the letter to the building. But which flat?", bn: "আইপি ঠিকানা চিঠিকে দালান পর্যন্ত আনে। কিন্তু কোন ফ্ল্যাটে?", f: [{ pm: { x: 190 }, e: { x: 222 } }, { q: 1 }] },
      { en: "The port is the flat number. Port 443 is where the safe website lives.", bn: "পোর্ট হলো ফ্ল্যাট নম্বর। নিরাপদ ওয়েবসাইট থাকে ৪৪৩ নম্বরে।", f: [{ q: 0, n1: 1, d1: { s: 1.12 } }, { e: { x: 218, y: 118 } }, { a1: 1 }] },
      { en: "Building plus flat, IP plus port: one end of a connection. The program holds that end with a socket.", bn: "দালান আর ফ্ল্যাট, মানে আইপি আর পোর্ট: সংযোগের এক মাথা। প্রোগ্রাম সেটা ধরে রাখে সকেট দিয়ে।", f: [{ n1: { s: 1.1 } }, { n1: { s: 1 } }, { a1: 0, n1: 0, d1: { s: 1 }, e: { x: 222, y: 165 } }] }
    ],
    tap: { en: "Your turn: tap a flat to deliver the letter there.", bn: "এবার আপনি: একটা ফ্ল্যাটে চাপ দিয়ে চিঠি পৌঁছে দিন।", on: {
      d1: { name: "Port 443", en: "443 is HTTPS, the locked website.", bn: "৪৪৩ হলো HTTPS, তালা দেওয়া ওয়েবসাইট।", f: [{ n1: 1, d1: { s: 1.12 }, e: { x: 218, y: 118 } }, { a1: 1 }] },
      d2: { name: "Port 80", en: "80 is HTTP, the website without a lock.", bn: "৮০ হলো HTTP, তালা ছাড়া ওয়েবসাইট।", f: [{ n2: 1, d2: { s: 1.12 }, e: { x: 218, y: 158 } }, { a2: 1 }] },
      d3: { name: "Port 22", en: "22 is SSH, for controlling a computer from far away.", bn: "২২ হলো SSH, দূর থেকে কম্পিউটার চালানোর জন্য।", f: [{ n3: 1, d3: { s: 1.12 }, e: { x: 218, y: 198 } }, { a3: 1 }] }
    } }
  };

  S[11] = {
    a: { me: ["woman", 40, 190, { c: R }], sp: ["shop", 350, 185, { c: G }], pm: ["man", 200, 195, { c: Y, s: .9 }], pc: cell(75, 110, "PIN 1234", "পিন ১২৩৪", { w: 44, h: 22, c: "#fff", o: 0 }), ev: ["env", 75, 110, off({ s: 1.4 })], lk: ["lock", 75, 110, off({ s: .8 })], rd: say(200, 60, "Ha, I can read it!", "আরে, পড়ে ফেললাম!", "bad"), un: say(200, 60, "I can't read this", "কিছুই পড়া যায় না", "good"), h1: net("http://teashop.example"), h2: net("https://teashop.example"),
      b1: btn(110, 250, "Postcard: HTTP", "পোস্টকার্ড: HTTP", 74), b2: btn(290, 250, "Envelope: HTTPS", "খাম: HTTPS", 74) },
    steps: [
      { en: "HTTP is a postcard. The postman on the way can read your PIN.", bn: "এইচটিটিপি হলো খোলা পোস্টকার্ড। পথে ডাকপিয়নও আপনার পিন পড়তে পারেন।", f: [{ h1: 1, pc: 1 }, { pc: { x: 200, y: 115 } }, { rd: 1 }] },
      { en: "HTTPS is a locked envelope. He carries it but can't read it.", bn: "এইচটিটিপিএস হলো তালা দেওয়া খাম। তিনি বয়ে নেন, কিন্তু পড়তে পারেন না।", f: [{ rd: 0, pc: 0, h1: 0 }, { h2: 1, ev: 1, lk: 1 }, { ev: { x: 200, y: 115 }, lk: { x: 200, y: 115 } }, { un: 1 }, { un: 0, ev: { x: 325 }, lk: { x: 325 } }] },
      { en: "But be careful: a cheat can also send a locked envelope. Always check the name of the website too.", bn: "তবে সাবধান: ঠগও তালা দেওয়া খাম পাঠাতে পারে। তাই সাইটের নামটাও দেখে নেবেন।", f: [{ h2: { s: 1.15 } }, { h2: { s: 1 } }, { h2: 0, ev: { x: 75, y: 110, o: 0 }, lk: { x: 75, y: 110, o: 0 }, pc: { x: 75, y: 110 } }, { b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: how will you send your PIN?", bn: "এবার আপনি: পিন কীভাবে পাঠাবেন?", on: {
      b1: { name: "Postcard", en: "Everyone on the way saw it. Never type a password on an http:// page.", bn: "পথের সবাই দেখে ফেলল। http:// পাতায় কখনো পাসওয়ার্ড লিখবেন না।", f: [{ h1: 1, pc: 1 }, { pc: { x: 200, y: 115 } }, { rd: 1 }] },
      b2: { name: "Envelope", en: "Safe on the way. Only the shop can open it.", bn: "পথে নিরাপদ। শুধু দোকানই খুলতে পারে।", f: [{ h2: 1, ev: 1, lk: 1 }, { ev: { x: 200, y: 115 }, lk: { x: 200, y: 115 } }, { un: 1 }, { ev: { x: 325 }, lk: { x: 325 } }] }
    } }
  };

  S[12] = {
    a: { me: ["woman", 60, 190, { c: V }], of: ["man", 240, 190, { c: B }], fk: ["man", 350, 190, off({ c: "#39485a" })], id: ["glow", 240, 100, off({ w: 62, h: 26, c: "#d9e8f4", l: ["ID: Bank", "পরিচয়: ব্যাংক"], ly: 5 })], sl: ["ok", 312, 100, X], idf: ["glow", 240, 100, off({ w: 62, h: 26, c: "#f3e3e0", l: ["ID: Bank??", "পরিচয়: ব্যাংক??"], ly: 5 })], nx: ["no", 312, 100, X],
      q: say(80, 118, "Show me your ID", "পরিচয়পত্র দেখান"), k1: ["key", 95, 175, X], k2: ["key", 200, 175, X], sc: say(150, 60, "x8#kQ2!", "x8#kQ2!", "good"), tr: say(80, 118, "Seal is real", "সিল আসল", "good"), go: say(80, 118, "Fake seal! Go away", "সিল নকল! চলে যান", "bad") },
    steps: [
      { en: "A man says he is from the bank. First you ask for his ID.", bn: "একজন এসে বললেন তিনি ব্যাংকের লোক। আগে পরিচয়পত্র চাইলেন।", f: [{ q: 1 }] },
      { en: "He shows it, and you check the seal. A website's ID is called a certificate, signed by an authority you trust.", bn: "তিনি দেখালেন, আপনি সিল মিলিয়ে নিলেন। ওয়েবসাইটের পরিচয়পত্রের নাম সার্টিফিকেট, বিশ্বস্ত কর্তৃপক্ষের সই করা।", f: [{ q: 0, id: 1 }, { sl: 1, tr: 1 }] },
      { en: "Then you two agree on a secret key. From now on, others hear only nonsense. That is TLS.", bn: "তারপর দুজনে একটা গোপন চাবি ঠিক করলেন। এখন থেকে অন্যরা শুধু হিজিবিজি শোনে। এটাই টিএলএস।", f: [{ id: 0, sl: 0, tr: 0, k1: 1, k2: 1 }, { sc: 1 }, { sc: 0, k1: 0, k2: 0, fk: 1 }] }
    ],
    tap: { en: "Your turn: two men are at the door. Tap one to check his ID.", bn: "এবার আপনি: দরজায় দুজন। একজনকে চাপ দিয়ে পরিচয় যাচাই করুন।", on: {
      of: { name: "Bank officer", en: "The seal is real, so you can talk in secret.", bn: "সিল আসল, এবার গোপনে কথা বলা যায়।", f: [{ id: 1 }, { sl: 1, tr: 1 }] },
      fk: { name: "Stranger", en: "The seal is fake. This is when the browser shows a big warning. Take it seriously.", bn: "সিল নকল। এমন হলেই ব্রাউজার বড় করে সতর্কবার্তা দেখায়। সেটা অবহেলা করবেন না।", f: [{ idf: 1 }, { nx: 1, go: 1 }, { fk: { x: 440 } }] }
    } }
  };

  S[13] = {
    a: { bl: ["building", 80, 170, {}], ph: ["phone", 80, 115, { s: .7 }], tv: ["tv", 80, 165, { s: .8 }], g: ["guard", 180, 190, lab("Guard (router)", "দারোয়ান (রাউটার)", { fs: 13 })], ip: say(200, 25, "One address: 203.0.113.7", "একটাই ঠিকানা: 203.0.113.7"), sh: ["shop", 350, 185, lab("Internet", "ইন্টারনেট", { c: V })], e: ["env", 115, 115, off({ s: .7 })], f: ["env", 115, 165, off({ s: .7, c: "#cfe0ee" })],
      nb: ["glow", 220, 95, off({ w: 74, h: 38, c: "#fffdf6" })], n1: txt(220, 88, "40000: phone", "৪০০০০: ফোন", 13), n2: txt(220, 112, "40001: TV", "৪০০০১: টিভি", 13) },
    steps: [
      { en: "A whole house uses one address outside. The guard at the gate handles all letters.", bn: "পুরো বাড়ির বাইরের ঠিকানা একটাই। গেটের দারোয়ান সব চিঠি সামলান।", f: [{ ip: 1 }] },
      { en: "The phone and the TV each send a letter. The guard notes who sent which.", bn: "ফোন আর টিভি দুজনেই চিঠি পাঠাল। দারোয়ান লিখে রাখলেন কোনটা কার।", f: [{ nb: 1, e: 1 }, { e: { x: 180, y: 145 }, n1: 1 }, { e: { x: 315, y: 160 }, f: 1 }, { f: { x: 180, y: 145 }, n2: 1 }, { f: { x: 315, y: 185 } }] },
      { en: "Replies come back to the one address, and his notebook tells him whom each belongs to. That is NAT.", bn: "উত্তর আসে ওই এক ঠিকানায়। খাতা দেখে তিনি বোঝেন কোনটা কার। এটাই ন্যাট।", f: [{ e: { x: 180, y: 145 } }, { e: { x: 115, y: 115 } }, { f: { x: 180, y: 145 } }, { f: { x: 115, y: 165 } }] }
    ],
    tap: { en: "Your turn: tap the phone or the TV to ask for something.", bn: "এবার আপনি: ফোন বা টিভিতে চাপ দিয়ে কিছু চান।", on: {
      ph: { name: "Phone", en: "The reply came with 40000, so it went to the phone.", bn: "উত্তরে লেখা ৪০০০০, তাই গেল ফোনে।", f: [{ f: 0, e: { x: 180, y: 145 } }, { e: { x: 315, y: 160 } }, { e: { x: 180, y: 145 }, n1: { s: 1.15 } }, { e: { x: 115, y: 115 }, n1: { s: 1 } }] },
      tv: { name: "TV", en: "The reply came with 40001, so it went to the TV.", bn: "উত্তরে লেখা ৪০০০১, তাই গেল টিভিতে।", f: [{ e: 0, f: { x: 180, y: 145 } }, { f: { x: 315, y: 160 } }, { f: { x: 180, y: 145 }, n2: { s: 1.15 } }, { f: { x: 115, y: 165 }, n2: { s: 1 } }] }
    } }
  };

  S[14] = {
    a: { w1: ["wire", 45, 150, { dx: 85, dy: 0, w: 6, c: "#c9b98f" }], w2: ["wire", 130, 150, { dx: 75, dy: -60, w: 6, c: "#c9b98f" }], w3: ["wire", 130, 150, { dx: 75, dy: 55, w: 6, c: "#c9b98f" }], w4: ["wire", 205, 90, { dx: 75, dy: 60, w: 6, c: "#c9b98f" }], w5: ["wire", 205, 205, { dx: 75, dy: -55, w: 6, c: "#c9b98f" }], w6: ["wire", 280, 150, { dx: 70, dy: 0, w: 6, c: "#c9b98f" }],
      hs: ["house", 350, 145, { s: .9 }], r1: ["router", 130, 150, { s: .75 }], r2: ["router", 205, 90, { s: .75 }], r3: ["router", 205, 205, { s: .75 }], r4: ["router", 280, 150, { s: .75 }], me: ["man", 40, 145, { c: B, s: .8 }], x2: ["no", 205, 90, X], x3: ["no", 205, 205, X],
      a1: say(105, 65, "Go up, ask again", "ওপরের মোড়ে যান"), a2: say(260, 40, "Now go right", "এবার ডানে"), a3: say(105, 65, "Closed! Go down", "বন্ধ! নিচ দিয়ে যান", "bad"), ok: say(325, 80, "I arrived!", "পৌঁছে গেছি!", "good") },
    steps: [
      { en: "You are in a new town and don't know the way. You ask at each corner.", bn: "অচেনা শহর, রাস্তা জানেন না। মোড়ে মোড়ে জিজ্ঞেস করেন।", f: [{ me: { x: 95 } }, { a1: 1 }] },
      { en: "Each corner tells you only the next step, not the whole route. Corners are routers.", bn: "প্রতিটা মোড় শুধু পরের ধাপটা বলে, পুরো পথ নয়। এই মোড়গুলোই রাউটার।", f: [{ a1: 0, me: { x: 170, y: 70 } }, { a2: 1 }, { a2: 0, me: { x: 280, y: 110 } }] },
      { en: "Corner by corner, you reach the house.", bn: "মোড় ধরে ধরে বাড়িতে পৌঁছে গেলেন।", f: [{ me: { x: 315, y: 150 } }, { ok: 1 }, { ok: 0, me: { x: 40, y: 145 } }] }
    ],
    tap: { en: "Your turn: tap the top or bottom corner to close that road.", bn: "এবার আপনি: ওপরের বা নিচের মোড়ে চাপ দিয়ে রাস্তা বন্ধ করুন।", on: {
      r2: { name: "Top corner", en: "The top road is closed, so you were sent along the bottom. The internet keeps working the same way when a cable is cut.", bn: "ওপরের রাস্তা বন্ধ, তাই নিচ দিয়ে পাঠাল। তার কাটলেও ইন্টারনেট এভাবেই অন্য পথে চলে।", f: [{ x2: 1, w2: .3, w4: .3 }, { me: { x: 95 } }, { a3: 1 }, { a3: 0, me: { x: 170, y: 190 } }, { me: { x: 280, y: 110 } }, { me: { x: 315, y: 150 } }, { ok: 1 }] },
      r3: { name: "Bottom corner", en: "The bottom road is closed, but you use the top one, so you notice nothing.", bn: "নিচের রাস্তা বন্ধ, কিন্তু আপনি তো ওপর দিয়ে যান, টেরই পেলেন না।", f: [{ x3: 1, w3: .3, w5: .3 }, { me: { x: 170, y: 70 } }, { me: { x: 280, y: 110 } }, { me: { x: 315, y: 150 } }, { ok: 1 }] }
    } }
  };

  S[15] = {
    a: { hm: ["glow", 125, 145, { w: 115, h: 88, c: "#f7ecd8", l: ["Your home", "আপনার বাসা"], ly: -70 }], w1: ["wire", 50, 170, { dx: 75, dy: -30 }], w2: ["wire", 125, 140, { dx: 70, dy: 30 }], w3: ["wire", 125, 140, { dx: 115, dy: 0 }], w4: ["wire", 245, 140, { dx: 100, dy: 0, d: 1 }], lp: ["laptop", 50, 185, { l: ["Laptop", "ল্যাপটপ"], ly: 36, fs: 13 }], tv: ["tv", 195, 185, { s: .9, l: ["TV", "টিভি"], ly: 40, fs: 14 }], sw: ["glow", 125, 140, { w: 27, h: 13, c: "#2f7d5b" }], ro: ["router", 245, 140, { s: .9 }], web: ["shop", 350, 150, lab("Website", "ওয়েবসাইট", { c: V })],
      t1: txt(125, 118, "Switch", "সুইচ", 14, 1), t2: txt(262, 100, "Router", "রাউটার", 14, 1), d: ["env", 50, 160, off({ s: .6 })], s1: say(140, 30, "Stays inside the house", "বাড়ির ভেতরেই", "good"), s2: say(250, 30, "Goes out through the gate", "সদর দরজা দিয়ে বাইরে", "good") },
    steps: [
      { en: "A house has rooms joined by a corridor, and one front gate to the road.", bn: "বাড়িতে ঘরগুলো বারান্দা দিয়ে জোড়া, আর রাস্তায় যাওয়ার একটাই সদর দরজা।", f: [{ sw: { s: 1.2 } }, { sw: { s: 1 }, ro: { s: 1.1 } }, { ro: { s: .9 } }] },
      { en: "Laptop to TV: both are inside, so the switch (the corridor) is enough.", bn: "ল্যাপটপ থেকে টিভি: দুটোই ভেতরে, তাই সুইচ, মানে বারান্দাই যথেষ্ট।", f: [{ d: 1 }, { d: { x: 125, y: 140 } }, { d: { x: 195, y: 165 }, s1: 1 }] },
      { en: "Laptop to a website: that is outside, so it must pass the router (the gate).", bn: "ল্যাপটপ থেকে ওয়েবসাইট: সেটা বাইরে, তাই রাউটার, মানে সদর দরজা পার হতে হয়।", f: [{ s1: 0, d: { x: 50, y: 160 } }, { d: { x: 125, y: 140 } }, { d: { x: 245, y: 140 }, s2: 1 }, { d: { x: 330, y: 140 } }, { s2: 0, d: { x: 50, y: 160, o: 0 } }] }
    ],
    tap: { en: "Your turn: tap where the laptop should send its message.", bn: "এবার আপনি: ল্যাপটপ কোথায় খবর পাঠাবে, সেখানে চাপ দিন।", on: {
      tv: { name: "TV", en: "Inside the same network: only the switch was used.", bn: "একই নেটওয়ার্কের ভেতরে: শুধু সুইচ লাগল।", f: [{ d: 1 }, { d: { x: 125, y: 140 } }, { d: { x: 195, y: 165 }, s1: 1 }] },
      web: { name: "Website", en: "To another network: first the switch, then the router.", bn: "অন্য নেটওয়ার্কে: আগে সুইচ, তারপর রাউটার।", f: [{ d: 1 }, { d: { x: 125, y: 140 } }, { d: { x: 245, y: 140 }, s2: 1 }, { d: { x: 330, y: 140 } }] }
    } }
  };

  S[16] = {
    a: { bl: ["building", 335, 170, {}], g: ["guard", 245, 190, {}], li: ["glow", 190, 72, { w: 78, h: 38, c: "#fffdf6" }], l1: txt(190, 65, "Allowed: 443, 22", "ঢুকবে: ৪৪৩, ২২", 14, 1), l2: txt(190, 92, "Others: stop", "বাকিরা: থামো", 14, 1), p1: ["woman", 50, 190, lab("443", "৪৪৩", { c: G, s: .9 })], p2: ["man", 105, 190, lab("3389", "৩৩৮৯", { c: "#39485a", s: .9 })], p3: ["man", 160, 190, lab("22", "২২", { c: B, s: .9 })],
      y: say(245, 135, "Please come in", "আসুন", "good"), n: say(245, 135, "Not on the list!", "তালিকায় নেই!", "bad") },
    steps: [
      { en: "A guard stands at the building with a list of rules. That is a firewall.", bn: "দালানের সামনে দারোয়ান, হাতে নিয়মের তালিকা। এটাই ফায়ারওয়াল।", f: [{ li: { s: 1.06 } }, { li: { s: 1 } }] },
      { en: "443 is on the list, so she may go in.", bn: "৪৪৩ তালিকায় আছে, তাই তিনি ঢুকতে পারেন।", f: [{ p2: .3, p3: .3, p1: { x: 200 } }, { y: 1 }, { y: 0, p1: { x: 335, o: 0 } }] },
      { en: "3389 is not on the list. The gate stays closed for him.", bn: "৩৩৮৯ তালিকায় নেই। তার জন্য গেট খুলল না।", f: [{ p2: { x: 200, o: 1 } }, { n: 1 }, { n: 0, p2: { x: 105 } }, { p1: { x: 50 } }, { p1: 1, p3: 1 }] }
    ],
    tap: { en: "Your turn: tap a visitor to see if they get in.", bn: "এবার আপনি: একজনকে চাপ দিয়ে দেখুন তিনি ঢুকতে পারেন কি না।", on: {
      p1: { name: "443", en: "443 (HTTPS) is allowed.", bn: "৪৪৩ (HTTPS) ঢুকতে পারে।", f: [{ p2: .3, p3: .3, p1: { x: 200 } }, { y: 1 }, { p1: { x: 335, o: 0 } }] },
      p2: { name: "3389", en: "3389 is remote desktop. It isn't on the list, so it is blocked. Close every door you don't need.", bn: "৩৩৮৯ হলো রিমোট ডেস্কটপ। তালিকায় নেই, তাই আটকে গেল। যে দরজা লাগে না, বন্ধ রাখুন।", f: [{ p1: .3, p3: .3, p2: { x: 200 } }, { n: 1 }, { p2: { x: 105 } }] },
      p3: { name: "22", en: "22 (SSH) is on the list, so it is allowed.", bn: "২২ (SSH) তালিকায় আছে, তাই ঢুকল।", f: [{ p1: .3, p2: .3, p3: { x: 200 } }, { y: 1 }, { p3: { x: 335, o: 0 } }] }
    } }
  };

  S[17] = {
    a: { me: ["woman", 40, 185, { c: V }], sh: ["shop", 355, 185, lab("Shop", "দোকান", { c: G })], nb: ["man", 180, 190, lab("Neighbour's boy", "পাশের বাসার ছেলে", { c: Y, s: .85, fs: 14, ly: 54 })], tn: ["glow", 180, 180, off({ w: 100, h: 24, c: "#8492a2", l: ["Locked tunnel", "তালা দেওয়া সুড়ঙ্গ"], ly: -34 })], ow: ["man", 285, 190, off(lab("VPN owner", "ভিপিএনের মালিক", { c: B, s: .85, fs: 12, ly: 54 }))], ey: ["man", 180, 75, off({ c: "#39485a", s: .8 })], p: ["parcel", 355, 180, X], e: ["env", 75, 180, off({ s: .6 })],
      s1: say(290, 118, "Who is it for?", "কার জন্য?"), s2: say(180, 28, "I can't see anything", "কিছুই দেখা যায় না", "good"), s3: say(290, 118, "I can see it", "আমি কিন্তু দেখি"), b1: btn(75, 40, "Proxy", "প্রক্সি", 40), b2: btn(320, 40, "VPN", "ভিপিএন", 40) },
    steps: [
      { en: "Proxy: you send the neighbour's boy to the shop. The shop sees only him, not you.", bn: "প্রক্সি: পাশের বাসার ছেলেকে দোকানে পাঠালেন। দোকানি শুধু তাকেই দেখেন, আপনাকে না।", f: [{ nb: { x: 305 } }, { s1: 1, p: 1 }, { s1: 0, nb: { x: 100 }, p: { x: 130 } }] },
      { en: "VPN: your message goes through a locked tunnel. People on the road can't see it.", bn: "ভিপিএন: আপনার খবর যায় তালা দেওয়া সুড়ঙ্গ দিয়ে। রাস্তার মানুষ কিছু দেখে না।", f: [{ nb: 0, p: 0 }, { tn: 1, ey: 1, e: 1 }, { e: { x: 180, o: 0 }, s2: 1 }, { ow: 1, e: { x: 262 } }] },
      { en: "But the owner of the tunnel can see where you go. Choose one you trust.", bn: "তবে সুড়ঙ্গের মালিক দেখতে পান আপনি কোথায় যাচ্ছেন। তাই বিশ্বস্ত ভিপিএন নিন।", f: [{ s2: 0, s3: 1 }, { s3: 0, ey: 0, b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: tap Proxy or VPN to compare them.", bn: "এবার আপনি: প্রক্সি বা ভিপিএনে চাপ দিয়ে মিলিয়ে দেখুন।", on: {
      b1: { name: "Proxy", en: "Someone fetches it for you. The road itself is not locked.", bn: "আপনার হয়ে কেউ এনে দেয়। রাস্তাটা কিন্তু তালা দেওয়া নয়।", f: [{ tn: 0, ow: 0, nb: { x: 180, o: 1 }, p: { x: 355 } }, { nb: { x: 305 }, p: 1 }, { nb: { x: 100 }, p: { x: 130 } }] },
      b2: { name: "VPN", en: "Everything from your device goes through the tunnel. People working from home reach the office this way.", bn: "যন্ত্রের সব তথ্য সুড়ঙ্গ দিয়ে যায়। বাসা থেকে অফিসের কাজ অনেকে এভাবেই করেন।", f: [{ e: { x: 75, o: 1 } }, { e: { x: 180, o: 0 } }, { e: { x: 262 } }, { e: 1 }, { e: { x: 325 } }] }
    } }
  };

  S[18] = {
    a: { g: ["guard", 165, 190, {}], c1: ["counter", 320, 85, { c: B, s: .9 }], c2: ["counter", 320, 180, { c: O, s: .9 }], t1: txt(335, 45, "Take out money", "টাকা তোলা", 14, 1), t2: txt(335, 140, "Open an account", "অ্যাকাউন্ট খোলা", 14, 1), v1: ["woman", 90, 190, { c: V, s: .85 }], v2: ["man", 40, 190, { c: G, s: .85 }],
      l4: say(165, 125, "One here, one there", "একজন এদিকে, একজন ওদিকে"), l7: say(165, 125, "What do you need?", "কী কাজে এসেছেন?"), w1: say(75, 75, "Take out money", "টাকা তুলব"), w2: say(75, 75, "Open an account", "অ্যাকাউন্ট খুলব"), bad: say(200, 30, "Wrong counter!", "ভুল কাউন্টার!", "bad"), gd: say(200, 30, "Right counter!", "ঠিক কাউন্টার!", "good"), b4: btn(100, 252, "Layer 4 guard", "লেয়ার ৪", 60), b7: btn(270, 252, "Layer 7 guard", "লেয়ার ৭", 60) },
    steps: [
      { en: "A layer 4 guard only counts heads: first here, second there. He is very quick.", bn: "লেয়ার ৪ দারোয়ান শুধু মাথা গোনেন: প্রথমজন এদিকে, পরেরজন ওদিকে। খুব দ্রুত।", f: [{ l4: 1 }, { v1: { x: 275, y: 90 } }, { v2: { x: 275, y: 188 } }] },
      { en: "But he doesn't know what they came for. She wanted a new account and got the wrong counter.", bn: "কিন্তু কে কী কাজে এসেছেন, তিনি জানেন না। মহিলা অ্যাকাউন্ট খুলবেন, গেলেন ভুল কাউন্টারে।", f: [{ l4: 0, bad: 1 }, { bad: 0, v1: { x: 90, y: 190 }, v2: { x: 40, y: 190 } }] },
      { en: "A layer 7 guard asks first, and then sends each person to the right place.", bn: "লেয়ার ৭ দারোয়ান আগে জিজ্ঞেস করেন, তারপর ঠিক জায়গায় পাঠান।", f: [{ l7: 1 }, { w2: 1 }, { l7: 0, w2: 0, v1: { x: 275, y: 188 } }, { gd: 1 }, { gd: 0, v1: { x: 90, y: 190 } }, { b4: 1, b7: 1 }] }
    ],
    tap: { en: "Your turn: she still wants to open an account. Which guard should help her?", bn: "এবার আপনি: তিনি এখনো অ্যাকাউন্ট খুলতে চান। কোন দারোয়ান সাহায্য করবেন?", on: {
      b4: { name: "Layer 4", en: "Quick, but only by luck will it be the right one. It suits work where every counter does the same thing.", bn: "দ্রুত, কিন্তু ঠিক জায়গায় যাবেন কেবল কপালে থাকলে। সব কাউন্টারে একই কাজ হলে এটা ভালো।", f: [{ v1: { x: 275, y: 90 } }, { bad: 1 }] },
      b7: { name: "Layer 7", en: "He asked, so she got the right counter. It can send /video to video servers and /home to others.", bn: "জিজ্ঞেস করলেন, তাই ঠিক কাউন্টার। এভাবে /video যায় ভিডিও সার্ভারে, /home যায় অন্যটায়।", f: [{ l7: 1, w2: 1 }, { l7: 0, w2: 0, v1: { x: 275, y: 188 } }, { gd: 1 }] }
    } }
  };

  S[19] = {
    a: { rv: ["river", 235, 222, { s: 1.4 }], c: ["man", 40, 190, { c: B, s: .85 }], m1: ["woman", 125, 190, lab("Next room", "পাশের ঘর", { c: R, fs: 13, ly: 52 })], m2: ["woman", 345, 190, lab("Across the river", "নদীর ওপার", { c: G, fs: 13, ly: 52 })], cl: say(60, 125, "Mother!", "মা!"), a1: say(135, 90, "Yes, dear", "কী বাবা", "good"), a2: say(335, 90, "Yes, dear", "কী বাবা", "good"), d: ["paint", 65, 160, off({ c: "#f0c14b" })], t1: txt(200, 45, "5 ms", "৫ মিলিসেকেন্ড", 20), t2: txt(200, 45, "130 ms", "১৩০ মিলিসেকেন্ড", 20) },
    steps: [
      { en: "You call your mother in the next room, and she answers at once.", bn: "পাশের ঘর থেকে মাকে ডাকলেন, সঙ্গে সঙ্গে সাড়া।", f: [{ cl: 1, d: 1 }, { d: { x: 110 }, _w: 500 }, { a1: 1, d: { x: 65 } }, { d: 0, t1: 1 }] },
      { en: "Call across the river, and the sound must go there and come back. You wait.", bn: "নদীর ওপারে ডাকলে শব্দ যাবে, তারপর সাড়া ফিরবে। অপেক্ষা করতে হয়।", f: [{ a1: 0, t1: 0, d: 1 }, { d: { x: 160 } }, { d: { x: 250 } }, { d: { x: 325 } }, { a2: 1, d: { x: 250 } }, { d: { x: 160 } }, { d: { x: 65 } }, { d: 0, t2: 1 }] },
      { en: "This waiting time is latency. The farther the server, the longer the wait, even with fast internet.", bn: "এই অপেক্ষার সময়টাই ল্যাটেন্সি। সার্ভার যত দূরে, অপেক্ষা তত বেশি, নেট যত ভালোই হোক।", f: [{ t2: { s: 1.2 } }, { t2: { s: 1 } }, { a2: 0, t2: 0 }] }
    ],
    tap: { en: "Your turn: tap one of the mothers to call her.", bn: "এবার আপনি: একজন মাকে চাপ দিয়ে ডাকুন।", on: {
      m1: { name: "Next room", en: "Near, so the answer is quick. That is why companies put servers close to users.", bn: "কাছে, তাই উত্তরও তাড়াতাড়ি। এ জন্যই কোম্পানিগুলো ব্যবহারকারীর কাছে সার্ভার রাখে।", f: [{ d: 1 }, { d: { x: 110 }, _w: 500 }, { a1: 1, d: { x: 65 } }, { d: 0, t1: 1 }] },
      m2: { name: "Across the river", en: "Far, so you wait. On overseas calls people talk at the same time because of this.", bn: "দূরে, তাই অপেক্ষা। বিদেশে কথা বলার সময় দুজন একসঙ্গে বলে ফেলেন এ জন্যই।", f: [{ d: 1 }, { d: { x: 160 } }, { d: { x: 250 } }, { d: { x: 325 } }, { a2: 1, d: { x: 250 } }, { d: { x: 160 } }, { d: { x: 65 } }, { d: 0, t2: 1 }] }
    } }
  };

  S[20] = {
    a: { rd: ["glow", 200, 145, { w: 195, h: 65, c: "#6b7682" }], n1: ["wire", 10, 124, { dx: 380, dy: 0, d: 1, c: "#fff" }], n2: ["wire", 10, 166, { dx: 380, dy: 0, d: 1, c: "#fff" }], nr: ["glow", 200, 145, off({ w: 195, h: 24, c: "#6b7682" })], c1: ["car", 60, 102, { s: .7 }], c2: ["bus", 60, 142, { s: .6 }], c3: ["car", 60, 186, { s: .7 }], c4: ["car", 130, 102, { s: .7 }], c5: ["car", 130, 142, { s: .7 }], c6: ["bus", 130, 184, { s: .6 }], bk: ["truck", 260, 142, off({ s: .9 })],
      t1: txt(200, 55, "Bandwidth: 100 can pass", "ব্যান্ডউইথ: ১০০টা যেতে পারে", 17), t2: txt(200, 55, "Throughput: 70 really pass", "থ্রুপুট: আসলে যাচ্ছে ৭০টা", 17), t3: txt(200, 55, "Now nearly 100 pass", "এখন যাচ্ছে প্রায় ১০০টা", 17), t4: txt(200, 55, "Only 20 can pass", "যেতে পারে মাত্র ২০টা", 17), b1: btn(105, 245, "Move the truck", "ট্রাক সরান", 66), b2: btn(295, 245, "Narrow road", "সরু রাস্তা", 66) },
    steps: [
      { en: "A wide road with three lanes. The most cars that can pass is the bandwidth.", bn: "চওড়া রাস্তা, তিন লেন। সবচেয়ে বেশি যত গাড়ি যেতে পারে, সেটাই ব্যান্ডউইথ।", f: [{ t1: 1 }, all("c1 c2 c3", { x: 250 }), all("c4 c5 c6", { x: 330 })] },
      { en: "But a truck has broken down in the middle. Fewer cars get through. What really passes is the throughput.", bn: "কিন্তু মাঝখানে একটা ট্রাক নষ্ট। গাড়ি যাচ্ছে কম। আসলে যতটা যাচ্ছে, সেটা থ্রুপুট।", f: [all("c1 c2 c3 c4 c5 c6", 0), { c1: { x: 60 }, c2: { x: 60 }, c3: { x: 60 }, c4: { x: 130 }, c5: { x: 130 }, c6: { x: 130 } }, mix(all("c1 c2 c3 c4 c5 c6", 1), { t1: 0, bk: 1 }), { c4: { x: 340 }, c6: { x: 340 }, c5: { x: 200 }, c1: { x: 250 }, c3: { x: 250 }, t2: 1 }] },
      { en: "So a \"100 Mbps\" plan may show 70 in a speed test. The road is wide, but not empty.", bn: "তাই \"১০০ এমবিপিএস\" প্যাকেজেও পরীক্ষায় ৭০ দেখাতে পারে। রাস্তা চওড়া, কিন্তু ফাঁকা নয়।", f: [{ t2: { s: 1.1 } }, { t2: { s: 1 } }, { b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: move the truck, or make the road narrow.", bn: "এবার আপনি: ট্রাক সরান, বা রাস্তা সরু করে দিন।", on: {
      b1: { name: "Move the truck", en: "The jam is gone, so throughput comes close to bandwidth.", bn: "জ্যাম নেই, তাই থ্রুপুট ব্যান্ডউইথের কাছাকাছি।", f: [{ bk: 0, t2: 0 }, { t3: 1, c2: { x: 180 }, c5: { x: 330 } }] },
      b2: { name: "Narrow road", en: "Even without a jam, a narrow road carries few cars. That is low bandwidth.", bn: "জ্যাম না থাকলেও সরু রাস্তায় গাড়ি যায় কম। এটাই কম ব্যান্ডউইথ।", f: [mix(all("rd n1 n2 bk c1 c3 c4 c6 t2", 0), { nr: 1, t4: 1 }), { c2: { x: 170 }, c5: { x: 310 } }] }
    } }
  };
})();
