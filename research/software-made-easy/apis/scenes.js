/* Stories for chapter 4. The dark strip at the top shows the real request or answer. */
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

  S[1] = {
    a: { wall: ["glow", 325, 140, { w: 68, h: 84, c: "#dfe6ec", l: ["Kitchen", "রান্নাঘর"], ly: -64 }], cook: ["cook", 300, 185], pot: ["pot", 355, 200],
      you: ["woman", 50, 190, { c: V, l: ["You (app)", "আপনি (অ্যাপ)"] }], w: ["waiter", 150, 190, { l: ["Waiter (API)", "ওয়েটার (এপিআই)"] }],
      s: ["slip", 85, 185, X], p: ["rice", 300, 180, off({ c: "#f0c765" })], t: ["tea", 300, 180, X], m1: btn(55, 90, "Khichuri", "খিচুড়ি", 44), m2: btn(155, 90, "Tea", "চা", 44),
      ask: say(70, 130, "Khichuri, please", "এক প্লেট খিচুড়ি"), hey: say(200, 125, "Guests can't go in!", "ভেতরে যাওয়া মানা!", "bad") },
    steps: [
      { en: "You sit in a restaurant. The kitchen is behind a wall.", bn: "আপনি হোটেলে বসেছেন। রান্নাঘর দেয়ালের ওপারে।", f: [{ wall: { s: 1.04 } }, { wall: { s: 1 } }] },
      { en: "You tell the waiter what you want. He carries the order to the kitchen.", bn: "ওয়েটারকে বললেন কী চান। তিনি অর্ডার নিয়ে রান্নাঘরে গেলেন।", f: [{ ask: 1 }, { ask: 0, s: 1 }, { s: [140, 185] }, { w: [235, 190], s: [225, 185] }, { s: { x: 300, y: 185, o: 0 } }] },
      { en: "He brings back the food. You never saw how it was cooked.", bn: "তিনি খাবার এনে দিলেন। কীভাবে রান্না হলো, আপনি দেখলেনই না।", f: [{ p: 1 }, { p: [225, 180] }, { w: [150, 190], p: [140, 180] }, { p: [85, 180] }] },
      { en: "An API is this waiter: one program asks, and another program answers.", bn: "এপিআই হলো এই ওয়েটার: এক প্রোগ্রাম চায়, আরেক প্রোগ্রাম দেয়।", f: [{ w: { s: 1.12 } }, { w: { s: 1 }, p: 0 }, { m1: 1, m2: 1 }] }
    ],
    tap: { en: "Your turn: tap something on the menu, or try tapping the kitchen.", bn: "এবার আপনি: মেনুর একটা খাবারে চাপ দিন, বা রান্নাঘরে চাপ দিয়ে দেখুন।", on: {
      m1: { name: "Khichuri", en: "The waiter brings khichuri.", bn: "ওয়েটার খিচুড়ি এনে দিলেন।", f: [{ p: { x: 300, y: 180, o: 0 }, w: [235, 190] }, { p: 1 }, { p: [225, 180] }, { w: [150, 190], p: [140, 180] }, { p: [85, 180] }] },
      m2: { name: "Tea", en: "The waiter brings tea. The way of asking is the same.", bn: "ওয়েটার চা এনে দিলেন। চাওয়ার নিয়ম কিন্তু একই।", f: [{ w: [235, 190] }, { t: 1 }, { t: [225, 180] }, { w: [150, 190], t: [140, 180] }, { t: [85, 180] }] },
      wall: { name: "Kitchen", en: "You may not walk into the kitchen. A program also has to ask through the API.", bn: "রান্নাঘরে ঢোকা যায় না। প্রোগ্রামকেও এপিআই দিয়েই চাইতে হয়।", f: [{ you: [200, 190], w: [130, 190] }, { hey: 1 }, { you: [50, 190] }] }
    } }
  };

  S[2] = {
    a: { sh: ["glow", 225, 165, { w: 150, h: 5, c: "#8a5c38" }], me: ["man", 40, 190, { c: G }], q1: net("GET /books"), q2: net("GET /books/3"), q3: net("POST /books"), q4: net("DELETE /books/3"),
      gl: btn(75, 245, "GET", "GET", 36), po: btn(200, 245, "POST", "POST", 36), de: btn(325, 245, "DELETE", "DELETE", 40), b6: ["book", 350, 136, off({ c: "#39485a", l: ["4", "৪"], ly: 46 })], again: say(75, 78, "Number 3, please", "৩ নম্বরটা দিন") },
    steps: [
      { en: "A library. Every book has its own number, like an address.", bn: "একটা লাইব্রেরি। প্রতিটা বইয়ের নিজের নম্বর আছে, ঠিকানার মতো।", f: [all("b1 b2 b3", { s: 1.12 }), all("b1 b2 b3", { s: 1 })] },
      { en: "GET /books means: show me all the books.", bn: "GET /books মানে: সব বই দেখাও।", f: [{ q1: 1 }, all("b1 b2 b3", { y: 126 }), all("b1 b2 b3", { y: 136 })] },
      { en: "GET /books/3 means: only book number 3. The address says which one, and GET says what to do.", bn: "GET /books/3 মানে: শুধু ৩ নম্বর বই। ঠিকানা বলে কোনটা, GET বলে কী করতে হবে।", f: [{ q1: 0, q2: 1, again: 1 }, { b3: { y: 118, s: 1.15 } }] },
      { en: "The librarian doesn't remember you from before, so you say it fully every time.", bn: "লাইব্রেরিয়ান আগের কথা মনে রাখেন না, তাই প্রতিবার পুরো কথাটা বলতে হয়।", f: [{ again: { s: 1.12 } }, { again: { s: 1 } }, { again: 0, b3: { y: 136, s: 1 }, q2: 0, gl: 1, po: 1, de: 1 }] }
    ],
    tap: { en: "Your turn: tap an action.", bn: "এবার আপনি: একটা কাজে চাপ দিন।", on: {
      gl: { name: "GET", en: "GET only looks. Nothing on the shelf changes.", bn: "GET শুধু দেখে। তাকের কিছুই বদলায় না।", f: [{ q2: 1, b3: { y: 118, s: 1.15 } }] },
      po: { name: "POST", en: "POST adds a new book. The library gives it the next number.", bn: "POST নতুন বই যোগ করে। লাইব্রেরি তাকে পরের নম্বর দেয়।", f: [{ q3: 1 }, { b6: { y: 100, o: 1 } }, { b6: { y: 136 } }] },
      de: { name: "DELETE", en: "DELETE takes book 3 off the shelf.", bn: "DELETE ৩ নম্বর বইটা তাক থেকে সরিয়ে দেয়।", f: [{ q4: 1 }, { b3: { y: 100 } }, { b3: 0 }] }
    } }
  };
  [[B, "1", "১"], [R, "2", "২"], [Y, "3", "৩"]].forEach(function (b, i) { S[2].a["b" + (i + 1)] = ["book", 125 + i * 75, 136, { c: b[0], l: [b[1], b[2]], ly: 46 }]; });

  S[3] = {
    a: { pg: ["glow", 200, 118, { w: 110, h: 72, c: "#fffdf6", l: ["Order number 7", "৭ নম্বর অর্ডার"], ly: -48 }], a1: cell(200, 105, "2 tea", "২টা চা", { w: 80 }), a2: cell(200, 140, "1 samosa", "১টা সমুচা", { w: 80 }),
      n1: cell(200, 105, "1 biryani", "১টা বিরিয়ানি", { w: 80, o: 0, c: "#d6ecd9" }), n2: cell(200, 140, "3 tea", "৩টা চা", { w: 80, o: 0, c: "#d6ecd9" }), n3: cell(200, 105, "4 tea", "৪টা চা", { w: 80, o: 0, c: "#ffe9b0" }),
      p8: ["glow", 355, 118, off({ w: 39, h: 58, c: "#d6ecd9", l: ["Order 8", "৮ নম্বর"], ly: 5 })], pen: ["pen", 300, 90, X], len: ["lens", 120, 90, X],
      qg: net("GET /orders/7"), qp: net("POST /orders"), qu: net("PUT /orders/7"), qa: net("PATCH /orders/7"), qd: net("DELETE /orders/7"),
      g: btn(38, 245, "GET", "GET", 32), p: btn(118, 245, "POST", "POST", 34), u: btn(198, 245, "PUT", "PUT", 32), t: btn(279, 245, "PATCH", "PATCH", 36), d: btn(360, 245, "DELETE", "DELETE", 36) },
    steps: [
      { en: "GET: read the page. Nothing changes.", bn: "GET: পাতাটা পড়া। কিছুই বদলায় না।", f: [{ qg: 1, len: 1 }, { len: [280, 105] }, { len: [130, 140] }, { len: 0 }] },
      { en: "POST: write a new page. It becomes order 8.", bn: "POST: নতুন একটা পাতা লেখা। সেটা হলো ৮ নম্বর অর্ডার।", f: [{ qg: 0, qp: 1 }, { p8: 1 }] },
      { en: "PUT: rewrite the whole of page 7.", bn: "PUT: ৭ নম্বর পাতার পুরোটা নতুন করে লেখা।", f: [{ qp: 0, qu: 1, p8: 0, pen: 1 }, { a1: 0, n1: 1 }, { a2: 0, n2: 1 }, { pen: 0 }] },
      { en: "PATCH: change one small part only. 2 tea becomes 4 tea.", bn: "PATCH: শুধু একটু অংশ বদলানো। ২টা চা হলো ৪টা।", f: [{ qu: 0, qa: 1, n1: 0, n2: 0, a1: 1, a2: 1 }, { pen: 1 }, { a1: 0, n3: 1 }, { pen: 0 }] },
      { en: "DELETE: tear the page out.", bn: "DELETE: পাতাটা ছিঁড়ে ফেলা।", f: [{ qa: 0, qd: 1 }, { pg: { r: 5 }, _w: 250 }, mix(all("pg a2 n3", 0)), { pg: { r: 0 }, n3: 0, a1: 0 }, mix(all("pg a1 a2 g p u t d", 1), { qd: 0 })] }
    ],
    tap: { en: "Your turn: tap a method and watch the page.", bn: "এবার আপনি: একটা মেথডে চাপ দিন, পাতাটা দেখুন।", on: {
      g: { name: "GET", en: "You only read it.", bn: "শুধু পড়লেন।", f: [{ qg: 1, len: 1 }, { len: [280, 105] }, { len: [130, 140] }] },
      p: { name: "POST", en: "A new page is added. Send it twice and you get two new pages!", bn: "নতুন পাতা যোগ হলো। দুবার পাঠালে কিন্তু দুটো নতুন পাতা হবে!", f: [{ qp: 1 }, { p8: 1 }] },
      u: { name: "PUT", en: "Everything on page 7 is replaced.", bn: "৭ নম্বর পাতার সবকিছু বদলে গেল।", f: [{ qu: 1 }, { a1: 0, a2: 0, n1: 1, n2: 1 }] },
      t: { name: "PATCH", en: "Only the tea line changed. The samosa stayed.", bn: "শুধু চায়ের লাইন বদলাল। সমুচা আগের মতোই।", f: [{ qa: 1 }, { a1: 0, n3: 1 }] },
      d: { name: "DELETE", en: "Page 7 is gone.", bn: "৭ নম্বর পাতা আর নেই।", f: [{ qd: 1 }, all("pg a1 a2", 0)] }
    } }
  };

  S[4] = {
    a: { sp: ["shop", 270, 180, { s: 1.3, c: B }], me: ["woman", 90, 190, { c: R }], ask: say(90, 125, "Sugar, please", "চিনি দিন"), sg: ["salt", 270, 185, X], fr: ["fire", 270, 165, off({ s: 1.4 })],
      c200: say(270, 100, "Here you go", "এই নিন", "good"), c404: say(270, 100, "We have no sugar", "চিনি নেই", "bad"), c403: say(270, 100, "Not for you", "আপনাকে দেওয়া যাবে না", "bad"), c500: say(270, 100, "The shop is on fire!", "দোকানেই আগুন!", "bad"),
      q200: net("200 OK"), q404: net("404 Not Found"), q403: net("403 Forbidden"), q500: net("500 Internal Server Error"),
      b2: btn(50, 245, "200", "২০০", 38), b3: btn(150, 245, "403", "৪০৩", 38), b4: btn(250, 245, "404", "৪০৪", 38), b5: btn(350, 245, "500", "৫০০", 38) },
    steps: [
      { en: "You ask for sugar. \"Here you go.\" That is 200: all is well.", bn: "চিনি চাইলেন। \"এই নিন।\" এটা ২০০: সব ঠিক আছে।", f: [{ ask: 1 }, { sg: 1, c200: 1, q200: 1 }, { sg: [125, 185] }] },
      { en: "\"We have no sugar.\" That is 404: the thing is not there.", bn: "\"চিনি নেই।\" এটা ৪০৪: জিনিসটাই নেই।", f: [{ sg: 0, c200: 0, q200: 0 }, { c404: 1, q404: 1 }] },
      { en: "\"I know you, but not for you.\" That is 403: not allowed.", bn: "\"চিনি আপনাকে, কিন্তু দেওয়া যাবে না।\" এটা ৪০৩: অনুমতি নেই।", f: [{ c404: 0, q404: 0 }, { c403: 1, q403: 1 }] },
      { en: "The shop is on fire! That is 500: you did nothing wrong, the server broke.", bn: "দোকানেই আগুন! এটা ৫০০: আপনার ভুল নেই, সার্ভারেরই সমস্যা।", f: [{ c403: 0, q403: 0 }, { fr: 1, c500: 1, q500: 1 }] },
      { en: "Easy to remember: 2 is good, 4 is a problem with what you asked, 5 is a problem at their end.", bn: "মনে রাখার উপায়: ২ মানে ভালো, ৪ মানে আপনার চাওয়ায় সমস্যা, ৫ মানে ওদের দিকে সমস্যা।", f: [{ fr: 0, c500: 0, q500: 0 }, { b2: 1 }, { b3: 1, b4: 1 }, { b5: 1 }] }
    ],
    tap: { en: "Your turn: tap a number to hear what it means.", bn: "এবার আপনি: একটা নম্বরে চাপ দিয়ে মানে জানুন।", on: {
      b2: { name: "200", en: "200: done, here it is.", bn: "২০০: হয়ে গেছে, এই নিন।", f: [{ sg: { x: 270, y: 185, o: 1 }, c200: 1, q200: 1 }, { sg: [125, 185] }] },
      b3: { name: "403", en: "403: I know who you are, but you are not allowed.", bn: "৪০৩: আপনাকে চিনি, কিন্তু আপনার অনুমতি নেই।", f: [{ c403: 1, q403: 1 }] },
      b4: { name: "404", en: "404: there is no such thing here. You see it after opening an old link.", bn: "৪০৪: এমন কিছু এখানে নেই। পুরোনো লিংক খুললে এটা দেখা যায়।", f: [{ c404: 1, q404: 1 }] },
      b5: { name: "500", en: "500: something broke on the server. Try again later.", bn: "৫০০: সার্ভারে কিছু ভেঙেছে। পরে আবার চেষ্টা করুন।", f: [{ fr: 1, c500: 1, q500: 1 }] }
    } }
  };

  S[5] = {
    a: { ln: ["wire", 95, 150, { dx: 210, dy: 0, d: 1 }], me: ["woman", 60, 190, { c: V, l: ["You (browser)", "আপনি (ব্রাউজার)"], fs: 13 }], br: ["man", 340, 190, { c: G, l: ["Brother (server)", "ভাই (সার্ভার)"], fs: 13 }],
      e1: ["env", 95, 150, off({ c: "#cfe0ee" })], e2: ["env", 305, 150, off({ c: "#d6ecd9" })], q: say(100, 90, "How is the rice crop?", "ধান কেমন হলো?"), a1: say(300, 90, "It grew well!", "ভালো হয়েছে!", "good"),
      q1: net("Request:  GET /crop"), q2: net("Response:  200 OK  \"good\""), wt: say(200, 100, "Waiting...", "অপেক্ষা...") },
    steps: [
      { en: "You write to your brother: how is the rice crop? That is the request.", bn: "ভাইকে চিঠি লিখলেন, \"ধান কেমন হলো?\" এটা রিকোয়েস্ট।", f: [{ q: 1, e1: 1, q1: 1 }, { q: 0, e1: [200, 150] }, { e1: [305, 150] }] },
      { en: "He reads it and works out the answer.", bn: "তিনি পড়লেন, তারপর উত্তর তৈরি করলেন।", f: [{ e1: 0, wt: 1 }, { br: { s: 1.08 } }, { br: { s: 1 }, wt: 0 }] },
      { en: "His letter comes back: it grew well. That is the response.", bn: "তাঁর চিঠি ফিরে এল, \"ভালো হয়েছে।\" এটা রেসপন্স।", f: [{ q1: 0, q2: 1, a1: 1, e2: 1 }, { e2: [200, 150] }, { e2: [95, 150] }] }
    ],
    tap: { en: "Your turn: tap yourself to ask again. Or tap your brother: can he write first?", bn: "এবার আপনি: নিজেকে চাপ দিয়ে আবার জিজ্ঞেস করুন। বা ভাইকে চাপ দিন: তিনি কি আগে লিখতে পারেন?", on: {
      me: { name: "You", en: "One request, one response. A web page can make dozens of these pairs.", bn: "একটা রিকোয়েস্ট, একটা রেসপন্স। একটা ওয়েবপেজ খুলতেই এমন অনেক জোড়া লাগে।", f: [{ q2: 0, a1: 0, e2: { x: 305, o: 0 }, e1: { x: 95, o: 1 }, q1: 1 }, { e1: [305, 150] }, { e1: 0, e2: 1, q1: 0, q2: 1, a1: 1 }, { e2: [95, 150] }] },
      br: { name: "Brother", en: "In ordinary HTTP the server only answers. It waits until you ask.", bn: "সাধারণ এইচটিটিপিতে সার্ভার শুধু উত্তর দেয়। আপনি না চাইলে সে চুপচাপ অপেক্ষা করে।", f: [{ q2: 0, a1: 0, e2: 0 }, { wt: 1 }] }
    } }
  };

  S[6] = {
    a: { e: ["env", 200, 140, { s: 5.2 }], h1: cell(150, 95, "From: Rina", "প্রেরক: রিনা", { w: 70, o: 0, c: "#fff" }), h2: cell(250, 125, "Answer in Bangla", "উত্তর বাংলায় দিন", { w: 74, o: 0, c: "#fff" }), h3: cell(150, 155, "Inside: JSON", "ভেতরে: JSON", { w: 70, o: 0, c: "#fff" }),
      l: ["paper", 200, 140, X], pm: ["man", 40, 190, off({ c: Y })], q1: net("Authorization: Bearer <token>"), q2: net("Accept-Language: bn"), q3: net("Content-Type: application/json"), in1: txt(200, 252, "The letter itself is the body", "ভেতরের চিঠিটা হলো বডি") },
    steps: [
      { en: "Here is an envelope. The real message is inside.", bn: "এটা একটা খাম। আসল কথা আছে ভেতরে।", f: [{ e: { s: 5.4 } }, { e: { s: 5.2 } }] },
      { en: "On the outside we write small notes: who sent it, which language, what is inside.", bn: "খামের গায়ে ছোট ছোট নোট লেখা হয়: কে পাঠাল, কোন ভাষায়, ভেতরে কী।", f: [{ h1: 1 }, { h2: 1 }, { h3: 1 }] },
      { en: "These notes are the headers. The letter inside is the body.", bn: "এই নোটগুলোই হেডার। আর ভেতরের চিঠিটা বডি।", f: [{ l: { o: 1, y: 60, s: 1.2 }, in1: 1 }, { l: { y: 215, s: 1.2 } }] }
    ],
    tap: { en: "Your turn: tap a note to see the real header.", bn: "এবার আপনি: একটা নোটে চাপ দিয়ে আসল হেডারটা দেখুন।", on: {
      h1: { name: "Sender note", en: "Authorization tells the server who is asking.", bn: "Authorization বলে দেয় কে চাইছে।", f: [{ q1: 1, h1: { s: 1.12 } }] },
      h2: { name: "Language note", en: "Accept-Language: bn means \"Bangla, please\". Your browser sends a note like this.", bn: "Accept-Language: bn মানে \"বাংলায় দিন\"। আপনার ব্রাউজারও এমন নোট পাঠায়।", f: [{ q2: 1, h2: { s: 1.12 } }] },
      h3: { name: "Content note", en: "Content-Type says how to read what is inside.", bn: "Content-Type বলে দেয় ভেতরের লেখাটা কোন ধরনের।", f: [{ q3: 1, h3: { s: 1.12 } }] }
    } }
  };

  S[7] = {
    a: { f: ["glow", 105, 140, { w: 90, h: 82, c: "#fffdf6", l: ["Form", "ফরম"], ly: -62 }], j: ["glow", 298, 140, off({ w: 92, h: 82, c: "#16202e", l: ["JSON", "JSON"], ly: -62 })],
      n: cell(105, 105, "Name: Karim", "নাম: করিম", { w: 76 }), a1: cell(105, 142, "Age: 60", "বয়স: ৬০", { w: 76 }), k: cell(105, 179, "Likes: tea, paan", "পছন্দ: চা, পান", { w: 76 }),
      jn: ["say", 298, 105, off({ l: ['"name": "Karim"', '"name": "Karim"'], sql: 1, fs: 13.5 })], ja: ["say", 298, 142, off({ l: ['"age": 60', '"age": 60'], sql: 1, fs: 13.5 })], jk: ["say", 298, 179, off({ l: ['"likes": ["tea", "paan"]', '"likes": ["tea", "paan"]'], sql: 1, fs: 13.5 })],
      t: say(200, 242, "Words go inside \" \"", "লেখা বসে \" \" এর ভেতরে"), u: say(200, 242, "Numbers need no \" \"", "সংখ্যায় \" \" লাগে না"), v: say(200, 242, "[ ] holds a list", "[ ] এর ভেতরে তালিকা") },
    steps: [
      { en: "A filled-in form: name, age, likes.", bn: "পূরণ করা একটা ফরম: নাম, বয়স, পছন্দ।", f: [all("n a1 k", { s: 1.08 }), all("n a1 k", { s: 1 })] },
      { en: "JSON writes the same form as pairs. The box name is on the left and the answer on the right.", bn: "জেসন সেই ফরমটাই জোড়ায় জোড়ায় লেখে। বাঁয়ে ঘরের নাম, ডানে উত্তর।", f: [{ j: 1 }, { n: { s: 1.1 }, jn: 1 }, { n: { s: 1 }, a1: { s: 1.1 }, ja: 1 }, { a1: { s: 1 }, k: { s: 1.1 }, jk: 1 }, { k: { s: 1 } }] },
      { en: "You can read it, and any computer language can read it too.", bn: "আপনিও পড়তে পারেন, প্রায় সব কম্পিউটার ভাষাও পড়তে পারে।", f: [{ j: { s: 1.03 } }, { j: { s: 1 } }] }
    ],
    tap: { en: "Your turn: tap a line on the form to find it in the JSON.", bn: "এবার আপনি: ফরমের একটা লাইনে চাপ দিয়ে জেসনে সেটা খুঁজুন।", on: {
      n: { name: "Name", en: "Text goes inside quotation marks.", bn: "লেখা বসে উদ্ধৃতি চিহ্নের ভেতরে।", f: [{ ja: .25, jk: .25, jn: { s: 1.12 }, t: 1 }] },
      a1: { name: "Age", en: "A number needs no quotation marks.", bn: "সংখ্যায় উদ্ধৃতি চিহ্ন লাগে না।", f: [{ jn: .25, jk: .25, ja: { s: 1.12 }, u: 1 }] },
      k: { name: "Likes", en: "Several things go in a list, inside square brackets.", bn: "একের বেশি জিনিস হলে তালিকা, চারকোনা ব্র্যাকেটের ভেতরে।", f: [{ jn: .25, ja: .25, v: 1 }] }
    } }
  };

  S[8] = {
    a: { rd: ["wire", 20, 228, { dx: 360, dy: 0, d: 1, c: "#a9744a" }], s1: ["shop", 130, 170, { c: B, l: ["/fish", "/fish"] }], s2: ["shop", 235, 170, { c: V, l: ["/cloth", "/cloth"] }], s3: ["shop", 340, 170, { c: G, l: ["/medicine", "/medicine"] }],
      f: ["fish", 130, 105, X], c: ["cloth", 235, 105, X], m: ["med", 340, 105, X], me: ["man", 40, 195, { c: O, s: .9 }], sign: txt(235, 60, "teashop.example market", "teashop.example বাজার", 16, 1),
      q1: net("GET https://teashop.example/fish"), q2: net("GET https://teashop.example/cloth"), q3: net("GET https://teashop.example/medicine"), lost: say(70, 130, "Where is the fish?", "মাছ কোথায়?") },
    steps: [
      { en: "You want fish in a big market. Which stall?", bn: "বড় বাজারে মাছ কিনবেন। কোন দোকানে?", f: [{ lost: 1 }] },
      { en: "Each stall has an address. The fish is the resource, and its address is the endpoint.", bn: "প্রতিটা দোকানের ঠিকানা আছে। মাছ হলো রিসোর্স, আর তার ঠিকানা এন্ডপয়েন্ট।", f: [{ lost: 0, s1: { s: 1.1 } }, { s1: { s: 1 }, s2: { s: 1.1 } }, { s2: { s: 1 }, s3: { s: 1.1 } }, { s3: { s: 1 } }] },
      { en: "With the right address you walk straight to it.", bn: "ঠিকানা জানলে সোজা সেখানেই যাওয়া যায়।", f: [{ q1: 1 }, { me: [90, 195] }, { f: 1 }] }
    ],
    tap: { en: "Your turn: tap a stall to visit its address.", bn: "এবার আপনি: একটা দোকানে চাপ দিয়ে তার ঠিকানায় যান।", on: {
      s1: { name: "Fish stall", en: "The address /fish gives you fish.", bn: "/fish ঠিকানায় পাবেন মাছ।", f: [{ f: { s: 1.3 } }, { f: { s: 1 } }] },
      s2: { name: "Cloth stall", en: "The address /cloth gives you cloth.", bn: "/cloth ঠিকানায় পাবেন কাপড়।", f: [{ q1: 0, q2: 1, f: 0, me: [190, 195] }, { c: 1 }] },
      s3: { name: "Medicine stall", en: "The address /medicine gives you medicine.", bn: "/medicine ঠিকানায় পাবেন ওষুধ।", f: [{ q1: 0, q3: 1, f: 0, me: [292, 195] }, { m: 1 }] }
    } }
  };

  S[9] = {
    a: { tb: ["table", 200, 205, { s: 1.3 }], cup: ["tea", 200, 170, off({ s: 1.4 })], sug: ["salt", 275, 175, off({ s: 1.1 })], no: ["no", 275, 175, X], q0: net("GET /teas", 1), q1: net("GET /teas/5"), q2: net("GET /teas/5?size=large"), q3: net("GET /teas/5?size=large&sugar=no"),
      w1: txt(200, 70, "Which one? Number 5", "কোনটা? ৫ নম্বর", 17), w2: txt(200, 70, "How? In a big cup", "কেমন? বড় কাপে", 17), w3: txt(200, 70, "How? No sugar", "কেমন? চিনি ছাড়া", 17), me: ["woman", 50, 190, { c: G }],
      p: btn(75, 245, "/5", "/5", 44), s: btn(200, 245, "size=large", "size=large", 54), g: btn(325, 245, "sugar=no", "sugar=no", 50) },
    steps: [
      { en: "The shop has many teas. You must say which one.", bn: "দোকানে অনেক রকম চা। কোনটা চান, বলতে হবে।", f: [{ me: { s: 1.06 } }, { me: { s: 1 } }] },
      { en: "/5 in the path means tea number 5. The path says WHICH one.", bn: "পাথে /5 মানে ৫ নম্বর চা। পাথ বলে কোনটা।", f: [{ q0: 0, q1: 1, w1: 1 }, { cup: 1, sug: 1 }] },
      { en: "After the ? you say HOW you want it: a large cup...", bn: "? চিহ্নের পরে বলেন কেমন চান: বড় কাপে...", f: [{ q1: 0, q2: 1, w1: 0, w2: 1 }, { cup: { s: 2.1, y: 162 } }] },
      { en: "...and no sugar. With & you can add more wishes.", bn: "...আর চিনি ছাড়া। & দিয়ে আরও ইচ্ছা জুড়ে দেওয়া যায়।", f: [{ q2: 0, q3: 1, w2: 0, w3: 1 }, { no: 1, sug: .3 }, { p: 1, s: 1, g: 1 }] }
    ],
    tap: { en: "Your turn: tap a part of the address.", bn: "এবার আপনি: ঠিকানার একটা অংশে চাপ দিন।", on: {
      p: { name: "Path part", en: "Path: which tea. Without it, you'd get the whole list.", bn: "পাথ: কোন চা। এটা না দিলে পুরো তালিকা আসত।", f: [{ q3: 0, q1: 1, w3: 0, w1: 1, cup: { s: 1.4, y: 170 }, no: 0, sug: 1 }] },
      s: { name: "Size part", en: "Query: a large cup.", bn: "কোয়েরি: বড় কাপ।", f: [{ q3: 0, w3: 0, w2: 1, q2: 1, no: 0, sug: 1, cup: { s: 1.4, y: 170 } }, { cup: { s: 2.1, y: 162 } }] },
      g: { name: "Sugar part", en: "Query: no sugar.", bn: "কোয়েরি: চিনি ছাড়া।", f: [{ no: 0, sug: 1 }, { no: 1, sug: .3 }] }
    } }
  };

  S[10] = {
    a: { desk: ["desk", 280, 190, { c: G, l: ["Library (API)", "লাইব্রেরি (এপিআই)"] }], me: ["woman", 60, 190, { c: V, l: ["Rina", "রিনা"] }], th: ["man", -40, 190, { c: "#39485a", l: ["Thief", "চোর"] }], k: ["key", 95, 170, X],
      q: net("X-API-Key: demo-123"), hi: say(280, 110, "Yes, Rina's card", "হ্যাঁ, রিনার কার্ড", "good"), b1: ["book", 350, 130, off({ s: .7, c: R })], b2: ["book", 350, 130, off({ s: .7, c: Y })],
      c0: txt(280, 70, "Rina's books: 0", "রিনার নামে বই: ০", 16, 1), c1: txt(280, 70, "Rina's books: 1", "রিনার নামে বই: ১", 16), c2: txt(280, 70, "Rina's books: 2", "রিনার নামে বই: ২", 16),
      ouch: say(80, 105, "I didn't take that!", "ওটা আমি নিইনি!", "bad"), x: ["no", 160, 150, X], nk: btn(100, 62, "Cancel the old card", "পুরোনো কার্ড বাতিল", 84), bad: say(270, 110, "This card is cancelled", "এই কার্ড বাতিল", "bad") },
    steps: [
      { en: "Rina shows her library card. An API key is a card like this, for an app.", bn: "রিনা লাইব্রেরির কার্ড দেখালেন। এপিআই কি হলো অ্যাপের এমনই একটা কার্ড।", f: [{ k: 1, q: 1 }, { me: [180, 190], k: [215, 170] }, { hi: 1 }] },
      { en: "The library knows whose card it is, and counts her books.", bn: "লাইব্রেরি জানে কার কার্ড, আর গুনে রাখে কয়টা বই নিলেন।", f: [{ hi: 0, b1: 1 }, { b1: [148, 190], c0: 0, c1: 1 }, { me: [60, 190], b1: { x: 60, y: 150, o: 0 }, k: { x: 95, o: 0 } }] },
      { en: "If a thief gets the card, he takes books and Rina gets the blame.", bn: "চোর কার্ডটা পেলে বই নেবে সে, দায় পড়বে রিনার ওপর।", f: [{ me: { x: 40 }, th: [180, 190] }, { k: { x: 215, o: 1 } }, { b2: 1 }, { b2: [142, 195], c1: 0, c2: 1 }, { ouch: 1 }] },
      { en: "So keep the key secret. Never write it in code that others can see.", bn: "তাই কি গোপন রাখুন। যে কোড অন্যরা দেখতে পায়, সেখানে কখনো লিখবেন না।", f: [{ b2: 0, ouch: 0, nk: 1 }] }
    ],
    tap: { en: "Your turn: the thief still has the card. What should Rina do? Tap the button, or tap the thief.", bn: "এবার আপনি: কার্ড এখনো চোরের হাতে। রিনা কী করবেন? বোতামে চাপ দিন, বা চোরকে চাপ দিন।", on: {
      nk: { name: "Cancel the old card", en: "The old card stops working at once. Rina gets a new one. Do the same if your API key ever leaks.", bn: "পুরোনো কার্ড সঙ্গে সঙ্গে অচল। রিনা নতুন কার্ড নেবেন। আপনার এপিআই কি ফাঁস হলেও তাই করবেন।", f: [{ x: 1, k: .3 }, { bad: 1 }, { th: [440, 190], k: 0 }] },
      th: { name: "Thief", en: "The card still works, so he takes another book in Rina's name.", bn: "কার্ড এখনো চালু, তাই রিনার নামে সে আরও বই নিচ্ছে।", f: [{ b2: { x: 350, y: 130, o: 1 } }, { b2: [142, 195] }, { ouch: 1 }] }
    } }
  };

  S[11] = {
    a: { f3: ["door", 300, 185, { c: G, l: ["Floor 3", "৩ তলা"] }], f5: ["door", 362, 185, { c: R, l: ["Floor 5", "৫ তলা"] }], g: ["guard", 170, 190, {}], me: ["woman", 50, 190, { c: V }], id: ["slip", 85, 170, off({ c: "#cfe0ee" })],
      ps: ["glow", 170, 80, off({ w: 78, h: 36, c: "#fff4d6", l: ["Rina, floor 3, today", "রিনা, ৩ তলা, আজ"], ly: -10 })], fk: ["glow", 170, 80, off({ w: 78, h: 36, c: "#fff4d6", l: ["Rina, floor 5, today", "রিনা, ৫ তলা, আজ"], ly: -10 })], sl: ["medal", 170, 98, off({ s: .9, c: "#d9673a" })],
      ok: ["ok", 300, 130, X], no: ["no", 362, 130, X], a1: say(170, 128, "ID is fine", "পরিচয় ঠিক আছে", "good"), brk: say(290, 105, "Seal doesn't match!", "সিল মিলছে না!", "bad"), nop: say(290, 105, "Only floor 3", "শুধু ৩ তলা", "bad"), e: btn(85, 250, "Change 3 to 5", "৩ কেটে ৫ লেখা", 72) },
    steps: [
      { en: "At the office gate you show your ID to the guard, only once.", bn: "অফিসের গেটে দারোয়ানকে পরিচয়পত্র দেখালেন, মাত্র একবার।", f: [{ id: 1 }, { me: [115, 190], id: [150, 175] }, { a1: 1 }] },
      { en: "He gives you a pass with a seal: only floor 3, only today. A JWT is a sealed pass like this.", bn: "তিনি সিল মারা পাস দিলেন: শুধু ৩ তলা, শুধু আজ। জেডব্লিউটি এমনই সিল মারা পাস।", f: [{ a1: 0, id: 0 }, { ps: 1 }, { sl: 1 }] },
      { en: "On floor 3 they only look at the pass. Nobody asks for your ID or password again.", bn: "৩ তলায় শুধু পাসটাই দেখে। আর কেউ পরিচয়পত্র বা পাসওয়ার্ড চায় না।", f: [{ me: { x: 245 } }, { ok: 1 }] },
      { en: "OAuth uses such passes to let an app use one part of your account, without your password.", bn: "ওঅথ এমন পাস দিয়েই কোনো অ্যাপকে আপনার অ্যাকাউন্টের একটা অংশ ব্যবহার করতে দেয়, পাসওয়ার্ড ছাড়াই।", f: [{ ok: 0, me: { x: 50 } }, { e: 1 }] }
    ],
    tap: { en: "Your turn: tap a floor to enter it, or try to cheat by changing the pass.", bn: "এবার আপনি: একটা তলায় চাপ দিয়ে ঢুকুন, বা পাস বদলে ঠকানোর চেষ্টা করুন।", on: {
      f3: { name: "Floor 3", en: "The pass says floor 3 and the seal is right. Come in.", bn: "পাসে ৩ তলা লেখা, সিলও ঠিক। আসুন।", f: [{ me: { x: 245 } }, { ok: 1 }] },
      f5: { name: "Floor 5", en: "The pass is real, but it is only for floor 3.", bn: "পাসটা আসল, কিন্তু শুধু ৩ তলার জন্য।", f: [{ me: { x: 245 } }, { no: 1, nop: 1 }] },
      e: { name: "Change the pass", en: "You can read the pass, but if you change one letter the seal no longer matches. Caught!", bn: "পাস পড়া যায়, কিন্তু একটা অক্ষর বদলালেই সিল আর মেলে না। ধরা পড়ে গেলেন!", f: [{ ps: 0, fk: 1 }, { me: { x: 245 } }, { sl: { r: 25 } }, { no: 1, brk: 1 }] }
    } }
  };

  S[12] = {
    a: { dr: ["man", 320, 190, { c: "#c5d0dc", l: ["Doctor (API)", "ডাক্তার (এপিআই)"] }], cap: say(320, 125, "Only 30 a day", "দিনে মাত্র ৩০ জন"), p1: ["man", 170, 190, { c: B, l: ["29", "২৯"] }], p2: ["woman", 105, 190, { c: R, l: ["30", "৩০"] }], p3: ["man", 40, 190, { c: G, l: ["31", "৩১"] }],
      k: ["ok", 320, 75, X], q1: net("200 OK"), q2: net("429 Too Many Requests   Retry-After: 60"), no: say(200, 90, "Please come tomorrow", "কাল আসুন", "bad"), day: txt(200, 60, "Next day...", "পরদিন...", 18), tm: btn(120, 250, "Wait until tomorrow", "কাল পর্যন্ত অপেক্ষা", 82) },
    steps: [
      { en: "The doctor sees only 30 patients a day, so that each one gets good care.", bn: "ডাক্তার দিনে মাত্র ৩০ জন দেখেন, যাতে প্রত্যেকে ভালো সেবা পান।", f: [{ cap: 1 }] },
      { en: "Numbers 29 and 30 are seen.", bn: "২৯ আর ৩০ নম্বর দেখা হলো।", f: [{ p1: [255, 190] }, { k: 1, q1: 1 }, { p1: 0, k: 0, p2: [255, 190] }, { k: 1 }, { p2: 0, k: 0, q1: 0 }] },
      { en: "Number 31 is told to come tomorrow. In an API this answer is 429, and Retry-After says how long to wait.", bn: "৩১ নম্বরকে বলা হলো, \"কাল আসুন।\" এপিআইতে এই উত্তর হলো ৪২৯, আর Retry-After বলে কতক্ষণ অপেক্ষা করতে হবে।", f: [{ p3: [240, 190] }, { q2: 1, no: 1 }, { tm: 1 }] }
    ],
    tap: { en: "Your turn: tap patient 31 to insist, or wait until tomorrow.", bn: "এবার আপনি: ৩১ নম্বরকে চাপ দিয়ে জোর করুন, বা কাল পর্যন্ত অপেক্ষা করুন।", on: {
      p3: { name: "Patient 31", en: "Insisting doesn't help. The answer is still 429.", bn: "জোর করে লাভ নেই। উত্তর সেই ৪২৯।", f: [{ p3: { x: 250 }, _w: 250 }, { p3: { x: 240 }, _w: 250 }, { p3: { x: 250 }, _w: 250 }, { p3: { x: 240 }, no: { s: 1.15 } }] },
      tm: { name: "Wait", en: "The count starts again the next day, and he is seen. A polite program also waits first.", bn: "পরদিন আবার নতুন করে গোনা শুরু, এবার তাঁকে দেখা হলো। ভদ্র প্রোগ্রামও আগে অপেক্ষা করে।", f: [{ no: 0, q2: 0, day: 1 }, { p3: [255, 190] }, { k: 1, q1: 1, day: 0 }] }
    } }
  };

  S[13] = {
    a: { pot: ["pot", 60, 195, { s: 1.5 }], heap: ["rice", 200, 178, off({ s: 3 })], oh: say(200, 90, "Too much at once!", "একসঙ্গে এত!", "bad"),
      q1: net("GET /teas?page=1&size=2"), q2: net("GET /teas?page=2&size=2"), q3: net("GET /teas?page=3&size=2"), ph: ["glow", 265, 135, off({ w: 100, h: 72, c: "#fffdf6" })],
      t1: cell(265, 105, "1. Black tea", "১. রং চা", { w: 84, h: 16, o: 0 }), t2: cell(265, 150, "2. Milk tea", "২. দুধ চা", { w: 84, h: 16, o: 0 }), t3: cell(265, 105, "3. Green tea", "৩. গ্রিন টি", { w: 84, h: 16, o: 0 }), t4: cell(265, 150, "4. Lemon tea", "৪. লেবু চা", { w: 84, h: 16, o: 0 }), t5: cell(265, 105, "5. Masala tea", "৫. মসলা চা", { w: 84, h: 16, o: 0 }), end: txt(265, 156, "That's all", "শেষ", 14),
      b1: btn(190, 240, "1", "১", 26), b2: btn(265, 240, "2", "২", 26), b3: btn(340, 240, "3", "৩", 26) },
    steps: [
      { en: "At a feast, imagine the whole pot of rice dumped on one plate!", bn: "দাওয়াতে পুরো হাঁড়ির ভাত যদি এক পাতে ঢেলে দেয়!", f: [{ heap: 1 }, { oh: 1 }] },
      { en: "Better: one spoon at a time. An API also sends a long list in pages.", bn: "ভালো হয় এক চামচ করে দিলে। এপিআইও লম্বা তালিকা পাতায় পাতায় পাঠায়।", f: [{ oh: 0, heap: { s: 1, o: 1 } }, { heap: 0, ph: 1, q1: 1 }, { t1: 1, t2: 1 }] },
      { en: "Want more? Ask for page 2.", bn: "আরও চাই? দ্বিতীয় পাতা চান।", f: [{ q1: 0, q2: 1, t1: 0, t2: 0 }, { t3: 1, t4: 1 }, { b1: 1, b2: 1, b3: 1 }] }
    ],
    tap: { en: "Your turn: tap a page number. There are 5 teas, 2 on each page.", bn: "এবার আপনি: একটা পাতার নম্বরে চাপ দিন। চা ৫ রকম, প্রতি পাতায় ২টা।", on: {
      b1: { name: "Page 1", en: "Page 1: teas 1 and 2.", bn: "পাতা ১: চা ১ আর ২।", f: [{ q2: 0, q1: 1, t3: 0, t4: 0 }, { t1: 1, t2: 1 }] },
      b2: { name: "Page 2", en: "Page 2: teas 3 and 4.", bn: "পাতা ২: চা ৩ আর ৪।", f: [{ t3: { s: 1.06 }, t4: { s: 1.06 } }, { t3: { s: 1 }, t4: { s: 1 } }] },
      b3: { name: "Page 3", en: "Page 3 has only one tea, because 5 can't be split evenly by 2.", bn: "পাতা ৩-এ মাত্র একটা, কারণ ৫টা জিনিস দুই দুই করে সমান ভাগ হয় না।", f: [{ q2: 0, q3: 1, t3: 0, t4: 0 }, { t5: 1, end: 1 }] }
    } }
  };

  S[14] = {
    a: { b1: ["book", 120, 95, { s: 1.3, c: R, l: ["Old book /v1", "পুরোনো বই /v1"], ly: 38, fs: 11 }], b2: ["book", 290, 95, off({ s: 1.3, c: B, l: ["New book /v2", "নতুন বই /v2"], ly: 38, fs: 11 })],
      s1: ["man", 90, 195, { c: O, s: .85 }], s2: ["woman", 150, 195, { c: G, s: .85 }], s3: ["man", 440, 195, { c: V, s: .85 }], f: ["fire", 120, 95, off({ s: 1.2 })],
      q1: net('GET /v1/teas/5  →  "Milk tea"'), q2: net('GET /v2/teas/5  →  {"en": ..., "bn": ...}'), cry: say(105, 245, "How do I study now?", "এখন পড়ব কী?", "bad"), hp: say(105, 245, "I can finish my year", "বছরটা শেষ করতে পারব", "good"), kill: btn(295, 245, "Throw out v1 today", "আজই v1 ফেলে দাও", 82) },
    steps: [
      { en: "The students study from last year's book. Call it v1.", bn: "ছাত্ররা গত বছরের বই পড়ছে। এর নাম দিন v1।", f: [{ b1: { s: 1.4 } }, { b1: { s: 1.3 }, q1: 1 }] },
      { en: "A new edition comes out with big changes: v2. A new student uses it.", bn: "অনেক বদল নিয়ে নতুন সংস্করণ এল: v2। নতুন ছাত্র সেটা পড়ে।", f: [{ b2: 1 }, { s3: [290, 195] }, { q1: 0, q2: 1 }] },
      { en: "The old book stays for a while, so nobody is stuck in the middle.", bn: "পুরোনো বইও কিছুদিন থাকে, যাতে কেউ মাঝপথে আটকে না যায়।", f: [{ hp: 1 }, { hp: 0, q2: 0, kill: 1 }] }
    ],
    tap: { en: "Your turn: tap a student to see which book is used, or throw out v1 today.", bn: "এবার আপনি: একজন ছাত্রকে চাপ দিয়ে দেখুন কোন বই পড়ে, বা আজই v1 ফেলে দিন।", on: {
      s1: { name: "Old student", en: "He still uses v1, and it still works.", bn: "সে এখনো v1 পড়ে, আর সেটা এখনো চলছে।", f: [{ q1: 1, b1: { s: 1.45 } }, { hp: 1, b1: { s: 1.3 } }] },
      s3: { name: "New student", en: "He uses v2 and gets the name in two languages.", bn: "সে v2 পড়ে, আর নাম পায় দুই ভাষায়।", f: [{ q2: 1, b2: { s: 1.45 } }, { b2: { s: 1.3 } }] },
      kill: { name: "Throw out v1", en: "Old apps stop working overnight. Warn people first and give them time.", bn: "পুরোনো অ্যাপগুলো রাতারাতি অচল! আগে জানান, সময় দিন।", f: [{ f: 1 }, { b1: 0 }, { f: 0, cry: 1, s1: .6, s2: .6 }] }
    } }
  };

  S[15] = {
    a: { fan: ["fan", 200, 140, { s: 2 }], me: ["woman", 50, 190, { c: R }], n1: txt(300, 145, "Speed 1", "গতি ১", 20, 1), n2: txt(300, 145, "Speed 2", "গতি ২", 20), n3: txt(300, 145, "Speed 3", "গতি ৩", 20),
      a1: say(90, 118, "Set it to 3", "৩ নম্বরে দাও"), a2: say(90, 118, "One faster", "এক ঘর বাড়াও"), x2: say(200, 45, "Said twice", "দুবার বলা হলো"), k: ["ok", 365, 140, X], no: ["no", 365, 140, X],
      q: net("POST /payments   Idempotency-Key: order-77"), t1: btn(105, 250, "Say \"set to 3\" twice", "\"৩ নম্বরে দাও\" দুবার", 90), t2: btn(300, 250, "Say \"one faster\" twice", "\"এক ঘর বাড়াও\" দুবার", 90) },
    steps: [
      { en: "\"Set the fan to 3.\" The fan goes to 3. Say it again, and it is still 3. Safe to repeat.", bn: "\"ফ্যান ৩ নম্বরে দাও।\" ফ্যান গেল ৩-এ। আবার বললেও ৩-ই। বারবার বললেও ক্ষতি নেই।", f: [{ a1: 1 }, { n1: 0, n3: 1 }, { a1: { s: 1.15 }, x2: 1 }, { a1: { s: 1 }, k: 1 }] },
      { en: "\"Make it one faster.\" Say this twice, and it goes up two. Not safe to repeat.", bn: "\"এক ঘর বাড়াও।\" দুবার বললে দুই ঘর বেড়ে যায়। এটা বারবার বলা নিরাপদ নয়।", f: [{ a1: 0, k: 0, x2: 0, n3: 0, n1: 1 }, { a2: 1 }, { n1: 0, n2: 1 }, { a2: { s: 1.15 }, x2: 1 }, { n2: 0, n3: 1, a2: { s: 1 } }, { no: 1 }] },
      { en: "A payment is like this too. So we send a special key, and the server never charges twice for the same key.", bn: "টাকা দেওয়াও এমন। তাই সঙ্গে একটা বিশেষ চাবি যায়, আর সার্ভার একই চাবি দেখলে আবার টাকা কাটে না।", f: [{ a2: 0, no: 0, x2: 0, n3: 0, n1: 1 }, { q: 1 }, { t1: 1, t2: 1 }] }
    ],
    tap: { en: "Your turn: the fan is at 1. Tap a sentence. Where will the fan end up?", bn: "এবার আপনি: ফ্যান এখন ১-এ। একটা কথায় চাপ দিন। ফ্যান কোথায় গিয়ে থামবে?", on: {
      t1: { name: "Set to 3, twice", en: "3, then still 3. The second time changed nothing.", bn: "৩, তারপরও ৩। দ্বিতীয়বারে কিছুই বদলাল না।", f: [{ q: 0, a1: 1 }, { n1: 0, n3: 1 }, { a1: { s: 1.15 }, x2: 1 }, { a1: { s: 1 }, k: 1 }] },
      t2: { name: "One faster, twice", en: "2, then 3. Each repeat changed something.", bn: "২, তারপর ৩। প্রতিবারই কিছু বদলাল।", f: [{ q: 0, a2: 1 }, { n1: 0, n2: 1 }, { a2: { s: 1.15 }, x2: 1 }, { n2: 0, n3: 1, a2: { s: 1 } }, { no: 1 }] }
    } }
  };

  S[16] = {
    a: { h: ["house", 340, 175, { s: 1.5 }], g: ["guard", 240, 190, { l: ["Guard (browser)", "দারোয়ান (ব্রাউজার)"] }], li: ["glow", 240, 78, { w: 72, h: 32, c: "#fffdf6", l: ["List: Rahim", "তালিকা: রহিম"], ly: 5 }],
      b1: ["man", 40, 190, { c: B, s: .85, l: ["Rahim", "রহিম"], fs: 16, ly: 56 }], b2: ["man", 105, 190, { c: O, s: .85, l: ["Tota", "টোটা"], fs: 16, ly: 56 }], sw: ["mango", 340, 185, X],
      a1: say(80, 125, "May I have a mango?", "একটা আম দেবেন?"), ck: say(240, 125, "Is he on the list?", "নাম আছে তো?"), y: say(240, 125, "Yes, take it", "আছে, নাও", "good"), n: say(240, 125, "Not on the list", "তালিকায় নেই", "bad"),
      q1: net("Origin: https://shop.example"), q2: net("Access-Control-Allow-Origin: https://shop.example") },
    steps: [
      { en: "Two boys from other houses want a mango from yours. A guard stands at the door.", bn: "অন্য বাড়ির দুই ছেলে আপনার বাড়ির আম চায়। দরজায় একজন দারোয়ান।", f: [{ a1: 1 }] },
      { en: "You gave the guard a list. Rahim's name is on it, so he gets a mango.", bn: "আপনি দারোয়ানকে তালিকা দিয়েছেন। রহিমের নাম আছে, তাই সে আম পেল।", f: [{ a1: 0, q1: 1, b1: [155, 190] }, { ck: 1, li: { s: 1.1 } }, { ck: 0, y: 1, li: { s: 1 }, q1: 0, q2: 1 }, { sw: 1 }, { sw: [185, 180] }, { y: 0, sw: 0, b1: [40, 190] }] },
      { en: "CORS is this list. A website says which other sites may read its answers, and the browser checks it.", bn: "কর্স হলো এই তালিকা। একটা সাইট বলে দেয় অন্য কোন সাইট তার উত্তর পড়তে পারবে, আর ব্রাউজার সেটা মিলিয়ে দেখে।", f: [{ g: { s: 1.1 } }, { g: { s: 1 }, q2: 0, sw: { x: 340, y: 185 } }] }
    ],
    tap: { en: "Your turn: tap a boy and see if he gets a mango.", bn: "এবার আপনি: একজন ছেলেকে চাপ দিয়ে দেখুন সে আম পায় কি না।", on: {
      b1: { name: "Rahim", en: "Rahim is on the list: allowed.", bn: "রহিম তালিকায় আছে: অনুমতি পেল।", f: [{ b1: [155, 190] }, { y: 1, q2: 1 }, { sw: 1 }, { sw: [185, 180] }] },
      b2: { name: "Tota", en: "Tota is not on the list, so the browser blocks it. To allow him, the owner of the house must add his name.", bn: "টোটা তালিকায় নেই, তাই ব্রাউজার আটকে দিল। দিতে চাইলে বাড়ির মালিককেই তার নাম যোগ করতে হবে।", f: [{ b2: [175, 190] }, { n: 1 }, { b2: [105, 190] }] }
    } }
  };

  S[17] = {
    a: { me: ["woman", 45, 190, { c: G }], tr: ["glow", 185, 190, { w: 82, h: 28, c: "#cdd6df" }], r: ["rice", 235, 85, { l: ["Rice", "ভাত"], ly: 34 }], f: ["fish", 290, 85, { l: ["Fish", "মাছ"], ly: 34 }], v: ["rice", 345, 85, { c: "#6aa84f", l: ["Vegetables", "সবজি"], ly: 34, fs: 12 }],
      r1: ["rice", 235, 85, X], f1: ["fish", 290, 85, X], v1: ["rice", 345, 85, off({ c: "#6aa84f" })], q1: net("GET /lunch   (REST)"), q2: net("query { lunch { rice fish } }"), q3: net("query { lunch { rice } }"), q4: net("query { lunch { fish } }"), q5: net("query { lunch { vegetables } }"),
      w: say(90, 118, "Vegetables? No!", "সবজি তো চাইনি"), ok: say(80, 118, "Just what I asked", "ঠিক যা চেয়েছি", "good") },
    steps: [
      { en: "REST is like a set meal. Everything comes on the tray, wanted or not.", bn: "রেস্ট হলো বাঁধা থালি। চান বা না চান, সব এক থালায় আসে।", f: [{ q1: 1 }, { r1: 1, f1: 1, v1: 1 }, { r1: [135, 185], f1: [185, 187], v1: [235, 185] }, { w: 1 }] },
      { en: "GraphQL is a buffet. You write exactly what you want: rice and fish.", bn: "গ্রাফকিউএল হলো বুফে। ঠিক যা চান, তাই লিখে দেন: ভাত আর মাছ।", f: [{ w: 0, q1: 0, r1: { x: 235, y: 85, o: 0 }, f1: { x: 290, y: 85, o: 0 }, v1: { x: 345, y: 85, o: 0 } }, { q2: 1 }, { r1: 1, f1: 1 }, { r1: [145, 185], f1: [215, 187] }] },
      { en: "Only those two arrive, in one trip. Nothing extra.", bn: "শুধু ওই দুটোই এল, একবারে। বাড়তি কিছু নেই।", f: [{ ok: 1 }] }
    ],
    tap: { en: "Your turn: tap one dish to ask for only that.", bn: "এবার আপনি: একটা খাবারে চাপ দিয়ে শুধু সেটাই চান।", on: {
      r: { name: "Rice", en: "Only rice came.", bn: "শুধু ভাত এল।", f: [{ ok: 0, q2: 0, q3: 1, f1: 0, r1: { x: 235, y: 85 } }, { r1: [185, 185] }, { ok: 1 }] },
      f: { name: "Fish", en: "Only fish came.", bn: "শুধু মাছ এল।", f: [{ ok: 0, q2: 0, q4: 1, r1: 0, f1: { x: 290, y: 85 } }, { f1: [185, 187] }, { ok: 1 }] },
      v: { name: "Vegetables", en: "Only vegetables came.", bn: "শুধু সবজি এল।", f: [{ ok: 0, q2: 0, q5: 1, r1: 0, f1: 0 }, { v1: 1 }, { v1: [185, 185] }, { ok: 1 }] }
    } }
  };

  S[18] = {
    a: { a1: ["cook", 60, 120, { s: .85 }], b1: ["cook", 340, 120, { s: .85 }], a2: ["cook", 60, 215, { s: .85 }], b2: ["cook", 340, 215, { s: .85 }], w1: ["wire", 90, 125, { dx: 220, dy: 0, d: 1 }], w2: ["wire", 90, 220, { dx: 220, dy: 0, d: 1 }],
      t1: txt(200, 80, "REST: a long letter", "রেস্ট: লম্বা চিঠি", 16, 1), t2: txt(200, 180, "gRPC: a hand signal", "জিআরপিসি: হাতের ইশারা", 16, 1), l: ["env", 95, 125, X], d: ["paint", 95, 220, off({ s: 1.2, c: "#f0c14b" })], k1: ["ok", 375, 85, X], k2: ["ok", 375, 180, X],
      m1: say(118, 45, "Please add one spoon of salt", "দয়া করে এক চামচ লবণ দিন"), hu: say(200, 250, "What does it mean?", "এর মানে কী?", "bad") },
    steps: [
      { en: "Two pairs of cooks. The first pair writes full letters to each other.", bn: "দুই জোড়া বাবুর্চি। প্রথম জোড়া একে অন্যকে পুরো চিঠি লেখেন।", f: [{ m1: 1, l: 1 }, { m1: 0, l: [160, 125] }] },
      { en: "The second pair agreed on hand signals long ago. One finger means one spoon of salt.", bn: "দ্বিতীয় জোড়া আগেই ইশারা ঠিক করে রেখেছেন। এক আঙুল মানে এক চামচ লবণ।", f: [{ l: { x: 95 }, d: 1 }, { a2: { s: .95 } }, { a2: { s: .85 } }] },
      { en: "Both start together. The small signal arrives first, because there is less to carry and read.", bn: "দুজন একসঙ্গে শুরু করলেন। ছোট ইশারা আগে পৌঁছাল, কারণ বয়ে নেওয়া আর পড়ার জিনিস কম।", f: [{ d: { x: 305 }, l: { x: 170 } }, { k2: 1, l: { x: 240 } }, { l: { x: 305 } }, { k1: 1 }] }
    ],
    tap: { en: "Your turn: tap the letter or the signal to see who else can understand it.", bn: "এবার আপনি: চিঠি বা ইশারায় চাপ দিয়ে দেখুন আর কে কে বুঝতে পারে।", on: {
      l: { name: "Letter", en: "Anyone can read the letter. That is why REST suits public APIs and web browsers.", bn: "চিঠি যে কেউ পড়তে পারে। তাই সবার জন্য খোলা এপিআই আর ব্রাউজারে রেস্ট মানায়।", f: [{ l: { s: 1.4 }, m1: 1 }] },
      d: { name: "Signal", en: "Outsiders can't understand the signal. Both sides need the same agreement, so gRPC suits servers inside one company.", bn: "বাইরের কেউ ইশারা বোঝে না। দুই পক্ষেরই একই নিয়ম জানা লাগে, তাই জিআরপিসি মানায় এক কোম্পানির ভেতরের সার্ভারে।", f: [{ d: { s: 1.2 }, hu: 1 }] }
    } }
  };

  S[19] = {
    a: { sp: ["shop", 335, 163, { s: 1.2, c: V, l: ["Tailor", "দর্জি"], ly: 48 }], sh: ["shirt", 262, 185, off({ c: R })], me: ["woman", 60, 190, { c: G }], ph: ["phone", 100, 180, off({ s: .8 })], sl: ["slip", 95, 180, X],
      a1: say(210, 105, "Is it ready?", "হয়েছে?"), n1: say(320, 105, "Not yet", "না, হয়নি", "bad"), tired: say(75, 118, "Again and again!", "আর কত হাঁটব!", "bad"), rg: say(110, 118, "Your dress is ready!", "আপনার জামা হয়ে গেছে!", "good"),
      q: net('POST /my-address   {"event": "dress.ready"}'), w1: btn(110, 250, "Go and ask", "গিয়ে জিজ্ঞেস করি", 74), w2: btn(290, 250, "Leave my number", "নম্বর রেখে আসি", 74) },
    steps: [
      { en: "You keep walking to the tailor: is it ready? Not yet. This is called polling.", bn: "বারবার দর্জির কাছে যান, \"হয়েছে?\" \"না, হয়নি।\" একে বলে পোলিং।", f: [{ me: [240, 190], a1: 1 }, { n1: 1 }, { a1: 0, n1: 0, me: [60, 190] }, { me: [240, 190], a1: 1 }, { n1: 1 }, { a1: 0, n1: 0, me: [60, 190] }, { tired: 1 }] },
      { en: "This time you leave your phone number and go home.", bn: "এবার ফোন নম্বর রেখে বাড়ি চলে এলেন।", f: [{ tired: 0, sl: 1 }, { me: [240, 190], sl: [275, 180] }, { sl: { x: 335, o: 0 }, me: [60, 190] }] },
      { en: "When the dress is ready, the tailor calls you. That is a webhook: don't ask us, we will tell you.", bn: "জামা হয়ে গেলে দর্জি নিজেই ফোন করলেন। এটাই ওয়েবহুক: আপনি জিজ্ঞেস করবেন না, আমরাই জানাব।", f: [{ sh: 1 }, { ph: 1, q: 1 }, { ph: { r: 12 }, _w: 200 }, { ph: { r: -12 }, _w: 200 }, { ph: { r: 0 }, rg: 1 }, { w1: 1, w2: 1 }] }
    ],
    tap: { en: "Your turn: choose a way to find out.", bn: "এবার আপনি: জানার একটা উপায় বেছে নিন।", on: {
      w1: { name: "Go and ask", en: "Three trips, and most of them wasted.", bn: "তিনবার যাওয়া-আসা, বেশিরভাগই বৃথা।", f: [{ sh: 0, ph: 0, q: 0, rg: 0, me: [240, 190] }, { n1: 1 }, { n1: 0, me: [60, 190] }, { me: [240, 190] }, { n1: 1 }, { n1: 0, me: [60, 190] }, { me: [215, 190] }, { sh: 1 }] },
      w2: { name: "Leave my number", en: "You sit at home. One call, just when it matters.", bn: "ঘরেই বসে থাকুন। একটা ফোন, ঠিক সময়ে।", f: [{ sh: 0, ph: 0, q: 0, rg: 0 }, { sh: 1 }, { ph: 1, q: 1, rg: 1 }] }
    } }
  };

  S[20] = {
    a: { me: ["man", 45, 190, { c: B }], ck: ["cook", 350, 190, {}], a1: say(90, 118, "What do you have?", "কী কী আছে?"), b1: say(325, 118, "I'm busy cooking!", "রান্না করছি তো!", "bad"),
      mn: ["glow", 200, 145, off({ w: 92, h: 90, c: "#fffdf6", l: ["MENU", "মেনু"], ly: -68 })], m1: cell(200, 108, "Show one tea", "একটা চা দেখাও", { w: 80, h: 16, o: 0 }), m2: cell(200, 152, "Add a new tea", "নতুন চা যোগ", { w: 80, h: 16, o: 0 }), m3: cell(200, 196, "Remove a tea", "একটা চা বাদ", { w: 80, h: 16, o: 0 }),
      q1: net("GET /teas/{id}"), q2: net("POST /teas"), q3: net("DELETE /teas/{id}"), s1: say(200, 247, "Send: number. Get: 200 or 404", "দেবেন: নম্বর। পাবেন: ২০০ বা ৪০৪"), s2: say(200, 247, "Send: name, price. Get: 201", "দেবেন: নাম, দাম। পাবেন: ২০১"), s3: say(200, 247, "Send: number. Get: 204", "দেবেন: নম্বর। পাবেন: ২০৪") },
    steps: [
      { en: "Without a menu, every guest must ask the cook. He gets no work done.", bn: "মেনু না থাকলে প্রতিটা মেহমান বাবুর্চিকেই জিজ্ঞেস করেন। তাঁর আর কাজ হয় না।", f: [{ a1: 1 }, { b1: 1 }] },
      { en: "So there is a menu. It lists everything you can ask for.", bn: "তাই একটা মেনু বানানো হলো। কী কী চাওয়া যায়, সব লেখা।", f: [{ a1: 0, b1: 0, mn: 1 }, { m1: 1 }, { m2: 1 }, { m3: 1 }] },
      { en: "OpenAPI is the menu of an API: which address, what to send, what comes back.", bn: "ওপেনএপিআই হলো এপিআইয়ের মেনু: কোন ঠিকানা, কী দেবেন, কী পাবেন।", f: [{ q1: 1, m1: { s: 1.08 } }, { s1: 1 }, { q1: 0, s1: 0, m1: { s: 1 } }] }
    ],
    tap: { en: "Your turn: tap a line of the menu.", bn: "এবার আপনি: মেনুর একটা লাইনে চাপ দিন।", on: {
      m1: { name: "Show one tea", en: "The menu says: send the number. You get the tea, or 404 if there is no such tea.", bn: "মেনু বলছে: নম্বর দিন। চা পাবেন, আর এমন চা না থাকলে ৪০৪।", f: [{ q1: 1, s1: 1, m1: { s: 1.08 } }] },
      m2: { name: "Add a new tea", en: "Send the name and price. 201 means \"created\".", bn: "নাম আর দাম দিন। ২০১ মানে \"তৈরি হয়েছে\"।", f: [{ q2: 1, s2: 1, m2: { s: 1.08 } }] },
      m3: { name: "Remove a tea", en: "Send the number. 204 means \"done, nothing more to show\".", bn: "নম্বর দিন। ২০৪ মানে \"হয়ে গেছে, দেখানোর আর কিছু নেই\"।", f: [{ q3: 1, s3: 1, m3: { s: 1.08 } }] }
    } }
  };
})();
