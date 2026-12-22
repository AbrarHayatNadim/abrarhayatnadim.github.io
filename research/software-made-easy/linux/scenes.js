/* Stories for chapter 7: Linux as a house you run with short notes. The dark strip shows the real command. */
(function () {
  var O = "#d9673a", G = "#2f7d5b", V = "#7a55a5", B = "#2b6ca3", R = "#b0413e", Y = "#c78a12", X = { o: 0 };
  var S = window.SCENES = {};
  function off(p) { return Object.assign({ o: 0 }, p); }
  function cmd(t, on) { return ["say", 200, 18, { l: ["$ " + t, "$ " + t], sql: 1, fs: 13.5, o: on ? 1 : 0 }]; }
  function btn(x, y, en, bn, w, on) { return ["glow", x, y, { w: w || 48, h: 16, c: "#ffe9b0", l: [en, bn], ly: 5, o: on ? 1 : 0 }]; }
  function cell(x, y, en, bn, p) { return ["glow", x, y, Object.assign({ w: 50, h: 13, c: "#eef3f8", l: [en, bn], ly: 5 }, p)]; }
  function say(x, y, en, bn, kind) { var p = { l: [en, bn], o: 0 }; if (kind) p[kind] = 1; return ["say", x, y, p]; }
  function txt(x, y, en, bn, fs, on) { return ["text", x, y, { l: [en, bn], ly: 0, fs: fs || 15, o: on ? 1 : 0 }]; }
  function all(ids, v) { var f = {}; ids.split(" ").forEach(function (i) { f[i] = v; }); return f; }
  function mix() { return Object.assign.apply(null, [{}].concat([].slice.call(arguments))); }
  function lab(en, bn, p) { return Object.assign({ l: [en, bn] }, p); }
  function room(x, y, en, bn, c, w, h) { return ["glow", x, y, { w: w || 60, h: h || 40, c: c, l: [en, bn], ly: -(h || 40) + 18, fs: 14 }]; }

  S[1] = {
    a: { rt: ["glow", 200, 145, { w: 190, h: 98, c: "#a9744a" }], nm: txt(200, 38, "/  the main door", "/  সদর দরজা", 17, 1), h: room(75, 108, "/home", "/home", "#fbe3d6"), e: room(200, 108, "/etc", "/etc", "#d9e8f4"), v: room(325, 108, "/var/log", "/var/log", "#fdf0c8"), t: room(75, 194, "/tmp", "/tmp", "#e3e7ee"), b: room(200, 194, "/bin", "/bin", "#dcefe2"), r: room(325, 194, "/root", "/root", "#e8def3"),
      i1: ["woman", 75, 122, { s: .55, c: R }], i2: ["paper", 200, 118, { s: .8 }], i3: ["open", 325, 120, { s: .55 }], i4: ["parcel", 75, 206, { s: .8 }], i5: ["pen", 200, 206, { s: .9 }], i6: ["key", 325, 206, {}] },
    steps: [
      { en: "In Linux everything is in one house. The main door is called root, written /.", bn: "লিনাক্সে সবকিছু একটাই বাড়িতে। সদর দরজার নাম রুট, লেখা হয় /।", f: [{ nm: { s: 1.15 } }, { nm: { s: 1 } }] },
      { en: "/home is where people keep their own things. /etc holds the rules and settings.", bn: "/home-এ সবাই নিজের জিনিস রাখে। /etc-তে থাকে নিয়মকানুন আর সেটিং।", f: [{ i1: { s: .7 } }, { i1: { s: .55 }, i2: { s: 1 } }, { i2: { s: .8 } }] },
      { en: "/var/log is the diary, /tmp the corner for odds and ends, /bin the tools, /root the admin's own room.", bn: "/var/log হলো ডায়েরি, /tmp হাবিজাবির কোণা, /bin যন্ত্রপাতি, আর /root অ্যাডমিনের নিজের ঘর।", f: [{ i3: { s: .7 } }, { i3: { s: .55 }, i4: { s: 1 } }, { i4: { s: .8 }, i5: { s: 1.1 } }, { i5: { s: .9 }, i6: { s: 1.2 } }, { i6: { s: 1 } }] }
    ],
    tap: { en: "Your turn: the website is broken. Which room holds the diary that tells what happened?", bn: "এবার আপনি: ওয়েবসাইট চলছে না। কী ঘটেছে তা লেখা ডায়েরি কোন ঘরে?", on: {
      v: { name: "/var/log", en: "Right! Engineers look at the logs here first.", bn: "ঠিক! ইঞ্জিনিয়াররা আগে এখানকার লগই দেখেন।", f: [{ i3: { s: .75 } }, { i3: { s: .55 } }] },
      h: { name: "/home", en: "This is where people's own files are: photos, letters, projects.", bn: "এখানে মানুষের নিজের ফাইল: ছবি, চিঠি, কাজ।", f: [{ i1: { s: .7 } }, { i1: { s: .55 } }] },
      e: { name: "/etc", en: "These are the settings. Useful next, but the diary is in /var/log.", bn: "এখানে সেটিং। পরে কাজে লাগবে, তবে ডায়েরি আছে /var/log-এ।", f: [{ i2: { s: 1 } }, { i2: { s: .8 } }] },
      t: { name: "/tmp", en: "Only temporary things. They may be cleaned away at any time.", bn: "এখানে শুধু সাময়িক জিনিস। যেকোনো সময় মুছে যেতে পারে।", f: [{ i4: { s: 1 } }, { i4: { s: .8 } }] }
    } }
  };

  S[2] = {
    a: { r1: room(105, 150, "bedroom", "শোবার ঘর", "#d9e8f4", 88, 88), r2: room(295, 150, "kitchen", "রান্নাঘর", "#fbe3d6", 88, 88), bk: ["book", 150, 200, { s: .8, l: ["book", "বই"], ly: 38, fs: 16 }], rc: ["rice", 325, 195, X], sl: ["salt", 360, 192, X], me: ["man", 85, 190, { c: B }],
      q1: cmd("pwd"), q2: cmd("ls"), q3: cmd("cd kitchen"), a1: say(105, 105, "I'm in the bedroom", "আমি শোবার ঘরে", "good"), a2: say(110, 105, "I see a book", "একটা বই দেখছি", "good"), a3: say(295, 105, "I'm in the kitchen", "আমি রান্নাঘরে", "good"), a4: say(295, 105, "Rice and salt", "চাল আর লবণ", "good"),
      b1: btn(75, 252, "pwd", "pwd", 40), b2: btn(200, 252, "ls", "ls", 40), b3: btn(325, 252, "cd", "cd", 40) },
    steps: [
      { en: "pwd: which room am I in?", bn: "pwd: আমি কোন ঘরে আছি?", f: [{ q1: 1 }, { a1: 1 }] },
      { en: "ls: what is in this room?", bn: "ls: এই ঘরে কী কী আছে?", f: [{ q1: 0, a1: 0, q2: 1 }, { bk: { s: 1 }, a2: 1 }] },
      { en: "cd kitchen: go to the kitchen.", bn: "cd kitchen: রান্নাঘরে চলো।", f: [{ a2: 0, bk: { s: .8 }, q2: 0, q3: 1 }, { me: { x: 270 } }] },
      { en: "ls again: now you see other things, because you are in another room.", bn: "আবার ls: এবার অন্য জিনিস দেখছেন, কারণ ঘর বদলেছে।", f: [{ q3: 0, q2: 1 }, { rc: 1, sl: 1, a4: 1 }, { a4: 0, q2: 0, b1: 1, b2: 1, b3: 1 }] }
    ],
    tap: { en: "Your turn: you are in the kitchen. Tap a command.", bn: "এবার আপনি: আপনি এখন রান্নাঘরে। একটা কমান্ডে চাপ দিন।", on: {
      b1: { name: "pwd", en: "pwd answers: you are in the kitchen.", bn: "pwd উত্তর দিল: আপনি রান্নাঘরে।", f: [{ q1: 1 }, { a3: 1 }] },
      b2: { name: "ls", en: "ls shows what is here: rice and salt.", bn: "ls দেখাল এখানে কী আছে: চাল আর লবণ।", f: [{ q2: 1 }, { rc: { s: 1.15 }, sl: { s: 1.15 }, a4: 1 }, { rc: { s: 1 }, sl: { s: 1 } }] },
      b3: { name: "cd", en: "cd takes you back to the bedroom.", bn: "cd দিয়ে আবার শোবার ঘরে ফিরলেন।", f: [{ me: { x: 85 } }, { a1: 1 }] }
    } }
  };

  S[3] = {
    a: { p: ["paper", 75, 130, { s: 1.4, l: ["recipe.txt", "recipe.txt"], ly: 34, fs: 10 }], c: ["paper", 75, 130, off({ s: 1.4, c: "#e3f1e6" })], cl: txt(190, 178, "copy.txt", "copy.txt", 14), bl: txt(190, 178, "backup.txt", "backup.txt", 14), fr: ["fire", 340, 185, { s: 1.2 }], q1: cmd("cp recipe.txt copy.txt"), q2: cmd("mv copy.txt backup.txt"), q3: cmd("rm recipe.txt"),
      gn: say(320, 90, "Gone for good!", "আর ফেরত আসবে না!", "bad"), b1: btn(75, 250, "cp", "cp", 40), b2: btn(190, 250, "mv", "mv", 40), b3: btn(305, 250, "rm", "rm", 40) },
    steps: [
      { en: "cp makes a photocopy. Now there are two.", bn: "cp ফটোকপি বানায়। এখন কাগজ দুটো।", f: [{ q1: 1 }, { c: 1 }, { c: { x: 190 } }, { cl: 1 }] },
      { en: "mv moves something or gives it a new name. There is still only one of it.", bn: "mv জিনিস সরায় বা নতুন নাম দেয়। জিনিসটা কিন্তু একটাই থাকে।", f: [{ q1: 0, q2: 1 }, { cl: 0, c: { y: 115 } }, { c: { y: 130 }, bl: 1 }] },
      { en: "rm burns the paper. There is no recycle bin here, so look twice before you press Enter.", bn: "rm কাগজটা পুড়িয়ে দেয়। এখানে ফেরত আনার ঝুড়ি নেই, তাই Enter চাপার আগে দুবার দেখুন।", f: [{ q2: 0, q3: 1 }, { p: { x: 340, y: 165, s: .7 } }, { p: 0, fr: { s: 1.6 } }, { fr: { s: 1.2 }, gn: 1 }] },
      { en: "Luckily there is a copy. Copy first, change later.", bn: "ভাগ্যিস কপি ছিল! আগে কপি, পরে বদল।", f: [{ gn: 0, q3: 0, c: { s: 1.6 } }, { c: { s: 1.4 } }, { c: 0, bl: 0, p: { x: 75, y: 130, s: 1.4, o: 1 } }, { b1: 1, b2: 1, b3: 1 }] }
    ],
    tap: { en: "Your turn: one paper. Tap a command and see what happens.", bn: "এবার আপনি: কাগজ একটা। কমান্ডে চাপ দিয়ে দেখুন কী হয়।", on: {
      b1: { name: "cp", en: "The first one stays and a second appears.", bn: "প্রথমটা থাকল, দ্বিতীয়টা এল।", f: [{ q1: 1, c: { x: 75 } }, { c: 1 }, { c: { x: 190 } }, { cl: 1 }] },
      b2: { name: "mv", en: "It went to a new place, and the old place is empty.", bn: "নতুন জায়গায় গেল, আগের জায়গা ফাঁকা।", f: [{ p: { x: 190 } }] },
      b3: { name: "rm", en: "You had no copy this time. It is lost.", bn: "এবার কপি ছিল না। হারিয়ে গেল।", f: [{ q3: 1 }, { p: { x: 340, y: 165, s: .7 } }, { p: 0, gn: 1 }] }
    } }
  };

  S[4] = {
    a: { f: ["folder", 200, 150, off({ s: 2.6 })], fn: txt(200, 222, "wedding", "wedding", 17), p: ["blank", 200, 60, off({ s: 1.1 })], pn: txt(200, 188, "guests.txt", "guests.txt", 14), me: ["woman", 50, 190, { c: R }], q1: cmd("mkdir wedding"), q2: cmd("touch wedding/guests.txt"), w: say(95, 115, "Wedding work begins", "বিয়ের কাজ শুরু"), e: say(320, 90, "Still empty", "এখনো সাদা"),
      b1: btn(130, 252, "mkdir food", "mkdir food", 58), b2: btn(275, 252, "touch menu.txt", "touch menu.txt", 64), f2: ["folder", 335, 165, off({ s: 1.4, c: "#8fc4a5", l: ["food", "food"], ly: 32, fs: 11 })], p2: ["blank", 335, 160, off({ l: ["menu.txt", "menu.txt"], ly: 36, fs: 13 })] },
    steps: [
      { en: "Wedding preparations begin. You need a new folder for the papers.", bn: "বিয়ের আয়োজন শুরু। কাগজপত্র রাখতে একটা নতুন ফোল্ডার চাই।", f: [{ w: 1 }] },
      { en: "mkdir makes the folder.", bn: "mkdir দিয়ে ফোল্ডার বানানো হলো।", f: [{ w: 0, q1: 1 }, { f: 1 }, { fn: 1 }] },
      { en: "touch puts a blank page in it. You will write the names later.", bn: "touch দিয়ে ভেতরে একটা সাদা কাগজ রাখা হলো। নাম পরে লিখবেন।", f: [{ q1: 0, q2: 1, p: 1 }, { p: { y: 145 } }, { pn: 1, e: 1 }, { e: 0, q2: 0, b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: make another folder or another blank page.", bn: "এবার আপনি: আরেকটা ফোল্ডার বা আরেকটা সাদা কাগজ বানান।", on: {
      b1: { name: "mkdir food", en: "mkdir made a folder, a place to keep things in.", bn: "mkdir ফোল্ডার বানাল, মানে জিনিস রাখার জায়গা।", f: [{ f2: 1 }] },
      b2: { name: "touch menu.txt", en: "touch made an empty file, a page with nothing on it yet.", bn: "touch ফাঁকা ফাইল বানাল, মানে এখনো কিছু না লেখা কাগজ।", f: [{ p2: 1 }] }
    } }
  };

  S[5] = {
    a: { pg: ["glow", 215, 130, { w: 105, h: 92, c: "#fffdf6" }], me: ["woman", 50, 190, { c: G }], q1: cmd("cat letter.txt"), q2: cmd("less letter.txt"), q3: cmd("head -n 1 letter.txt"), q4: cmd("tail -n 1 letter.txt"),
      b1: btn(55, 252, "cat", "cat", 36), b2: btn(152, 252, "less", "less", 36), b3: btn(249, 252, "head", "head", 36), b4: btn(346, 252, "tail", "tail", 36) },
    steps: [
      { en: "A long letter has come. cat reads the whole of it in one go.", bn: "লম্বা একটা চিঠি এসেছে। cat একটানে পুরোটা পড়ে।", f: [{ q1: 1 }, all("l1 l2 l3 l4 l5", { s: 1.06 }), all("l1 l2 l3 l4 l5", { s: 1 })] },
      { en: "less shows it page by page, and you turn the pages yourself.", bn: "less একটু একটু করে দেখায়, পাতা উল্টান আপনি।", f: [{ q1: 0, q2: 1, l3: .15, l4: .15, l5: .15 }, { l1: .15, l2: .15, l3: 1, l4: 1 }, { l3: .15, l4: .15, l5: 1 }] },
      { en: "head reads only the beginning.", bn: "head শুধু শুরুটা পড়ে।", f: [{ q2: 0, q3: 1, l1: 1, l5: .15 }] },
      { en: "tail reads only the end. In a log file, the newest news is at the end.", bn: "tail শুধু শেষটা পড়ে। লগ ফাইলে নতুন খবর থাকে শেষেই।", f: [{ q3: 0, q4: 1, l1: .15, l5: 1 }, mix(all("l1 l2 l3 l4 l5", 1), { q4: 0 }), { b1: 1, b2: 1, b3: 1, b4: 1 }] }
    ],
    tap: { en: "Your turn: you only want to know who sent the letter. Which command? Tap it.", bn: "এবার আপনি: শুধু জানতে চান চিঠিটা কে লিখেছে। কোন কমান্ড? চাপ দিন।", on: {
      b1: { name: "cat", en: "It works, but you had to read everything.", bn: "কাজ হলো, তবে পুরোটাই পড়তে হলো।", f: [{ q1: 1 }, all("l1 l2 l3 l4 l5", { s: 1.06 })] },
      b2: { name: "less", en: "You can get there by turning pages. Good for very long files.", bn: "পাতা উল্টে পৌঁছানো যায়। খুব লম্বা ফাইলে এটাই ভালো।", f: [{ q2: 1, l3: .15, l4: .15, l5: .15 }, { l1: .15, l2: .15, l3: 1, l4: 1 }, { l3: .15, l4: .15, l5: 1 }] },
      b3: { name: "head", en: "That is the greeting. The sender's name is at the end.", bn: "এটা তো সম্বোধন। প্রেরকের নাম থাকে শেষে।", f: [mix(all("l2 l3 l4 l5", .15), { q3: 1 })] },
      b4: { name: "tail", en: "Right! The last line says: yours, Karim.", bn: "ঠিক! শেষ লাইনে লেখা: ইতি, করিম।", f: [mix(all("l1 l2 l3 l4", .15), { q4: 1, l5: { s: 1.1 } })] }
    } }
  };
  [["Dear mother,", "প্রিয় মা,"], ["I am well.", "আমি ভালো আছি।"], ["The mangoes are ripe.", "আম পেকেছে।"], ["I'll come for Eid.", "ঈদে আসব।"], ["Yours, Karim", "ইতি, করিম"]].forEach(function (l, i) { S[5].a["l" + (i + 1)] = cell(215, 60 + i * 35, l[0], l[1], { w: 88, h: 14 }); });

  S[6] = {
    a: { d: ["book", 200, 66, { s: 1.15, c: V }], dl: txt(200, 110, "diary.txt", "diary.txt", 14, 1), p1: ["woman", 70, 172, lab("You (owner)", "আপনি (মালিক)", { c: R, fs: 13 })], p2: ["woman", 200, 179, lab("Sister (group)", "বোন (গ্রুপ)", { c: G, s: .85, fs: 15, ly: 51 })], p3: ["man", 330, 172, lab("Others", "বাকি সবাই", { c: "#39485a", fs: 13 })],
      q0: cmd("chmod 640 diary.txt"), q1: cmd("chmod 600 diary.txt"), q2: cmd("chmod 644 diary.txt"), a1: say(75, 105, "6: read + write", "৬: পড়া + লেখা", "good"), a2: say(245, 40, "x", "x"), g4: cell(200, 130, "4: only read", "৪: শুধু পড়া", { w: 48, o: 0, c: "#ffe9b0" }), g0: cell(200, 130, "0: nothing", "০: কিছুই না", { w: 48, o: 0, c: "#f7d3cb" }), o0: cell(330, 115, "0: nothing", "০: কিছুই না", { w: 48, o: 0, c: "#f7d3cb" }), o4: cell(330, 115, "4: only read", "৪: শুধু পড়া", { w: 48, o: 0, c: "#ffe9b0" }),
      b1: btn(75, 254, "600", "৬০০", 36), b2: btn(200, 254, "640", "৬৪০", 36), b3: btn(325, 254, "644", "৬৪৪", 36) },
    steps: [
      { en: "Your diary. Who may read it, and who may write in it?", bn: "আপনার ডায়েরি। কে পড়বে, কে লিখবে?", f: [{ d: { s: 1.3 } }, { d: { s: 1.15 } }] },
      { en: "You may read and write. Reading is 4 and writing is 2, so 4 + 2 = 6.", bn: "আপনি পড়তেও পারেন, লিখতেও পারেন। পড়া ৪, লেখা ২, তাই ৪ + ২ = ৬।", f: [{ p1: { s: 1.08 }, a1: 1 }, { p1: { s: 1 } }] },
      { en: "Your sister may only read: 4. Others may do nothing: 0.", bn: "বোন শুধু পড়তে পারে: ৪। বাকিরা কিছুই না: ০।", f: [{ g4: 1 }, { o0: 1 }] },
      { en: "Together that is 640. chmod writes these three numbers on the file.", bn: "একসঙ্গে লিখলে 640। chmod ফাইলের গায়ে এই তিনটা সংখ্যা বসিয়ে দেয়।", f: [{ q0: 1 }, { b1: 1, b2: 1, b3: 1 }] }
    ],
    tap: { en: "Your turn: tap a number and see who can read the diary.", bn: "এবার আপনি: একটা সংখ্যায় চাপ দিয়ে দেখুন কে ডায়েরি পড়তে পারে।", on: {
      b1: { name: "600", en: "Only you. SSH private keys must be kept like this.", bn: "শুধু আপনি। এসএসএইচের গোপন চাবি এভাবেই রাখতে হয়।", f: [{ q0: 0, q1: 1, g4: 0 }, { g0: 1, p2: .4, p3: .4 }] },
      b2: { name: "640", en: "You write, your sister reads, others are kept out.", bn: "আপনি লেখেন, বোন পড়ে, বাকিরা বাইরে।", f: [{ p3: .4 }] },
      b3: { name: "644", en: "Now everyone can read it, but only you can write. Fine for a web page, not for a diary!", bn: "এখন সবাই পড়তে পারে, তবে লেখেন শুধু আপনি। ওয়েবপেজের জন্য ঠিক, ডায়েরির জন্য নয়!", f: [{ q0: 0, q2: 1, o0: 0 }, { o4: 1 }] }
    } }
  };
  delete S[6].a.a2;

  S[7] = {
    a: { pp: ["glow", 218, 112, { w: 82, h: 58, c: "#fff8e6", l: ["Land paper", "জমির দলিল"], ly: -36 }], n1: cell(218, 119, "Owner: Karim", "মালিক: করিম", { w: 66, h: 16 }), n2: cell(218, 119, "Owner: Rina", "মালিক: রিনা", { w: 66, h: 16, o: 0, c: "#d6ecd9" }), k: ["man", 38, 176, { c: B, l: ["Karim", "করিম"] }], r: ["woman", 98, 176, { c: R, l: ["Rina", "রিনা"] }], of: ["bank", 345, 176, lab("Land office", "ভূমি অফিস", { c: Y, fs: 13 })],
      pn: ["pen", 300, 95, X], no: say(218, 33, "Permission denied", "অনুমতি নেই", "bad"), ok: ["ok", 312, 119, X], q1: cmd("chown rina photo.jpg"), q2: cmd("sudo chown rina photo.jpg"), b1: btn(105, 255, "Without sudo", "sudo ছাড়া", 64), b2: btn(265, 255, "With sudo", "sudo দিয়ে", 60) },
    steps: [
      { en: "Every file has an owner, like land has.", bn: "জমির মতো প্রতিটা ফাইলেরও একজন মালিক থাকেন।", f: [{ n1: { s: 1.12 } }, { n1: { s: 1 } }] },
      { en: "You can't just write a new name with a pen. That isn't accepted.", bn: "কলম দিয়ে নিজে নাম কেটে লিখলেই হয় না। সেটা কেউ মানবে না।", f: [{ pn: 1 }, { pn: { x: 285, y: 108 } }, { pn: 0, pp: { r: 3 }, _w: 200 }, { pp: { r: -3 }, _w: 200 }, { pp: { r: 0 } }] },
      { en: "The land office changes it properly. chown with sudo is that office.", bn: "ভূমি অফিস নিয়ম মেনে বদলে দেয়। sudo দিয়ে chown হলো সেই অফিস।", f: [{ of: { s: 1.12 }, q2: 1 }, { of: { s: 1 }, n1: 0, n2: 1 }, { ok: 1 }] },
      { en: "Now the file belongs to Rina, and she can use it.", bn: "এখন ফাইলটা রিনার, তিনি ব্যবহার করতে পারবেন।", f: [{ r: { s: 1.12 } }, { r: { s: 1 }, ok: 0, q2: 0, n2: 0, n1: 1 }, { b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: try to change the owner, with and without sudo.", bn: "এবার আপনি: sudo ছাড়া আর sudo দিয়ে মালিক বদলানোর চেষ্টা করুন।", on: {
      b1: { name: "Without sudo", en: "Refused. If anyone could do this, nobody's files would be safe.", bn: "হলো না। যে কেউ পারলে কারও ফাইলই নিরাপদ থাকত না।", f: [{ n1: { r: 4 }, _w: 200 }, { n1: { r: -4 }, _w: 200 }, { n1: { r: 0 }, no: 1 }] },
      b2: { name: "With sudo", en: "sudo means \"do it as admin\". The owner changed.", bn: "sudo মানে \"অ্যাডমিন হয়ে করো\"। মালিক বদলে গেল।", f: [{ q2: 1 }, { n1: 0, n2: 1 }, { ok: 1 }] }
    } }
  };

  S[8] = {
    a: { cl: ["glow", 300, 140, { w: 92, h: 82, c: "#d9e8f4", l: ["Class 5 room", "ক্লাস ফাইভের ঘর"], ly: -62 }], dr: ["door", 235, 172, {}], bd: ["board", 325, 125, { s: .8 }], a: ["man", 35, 178, lab("Karim", "করিম", { c: B, s: .85, fs: 14, ly: 54 })], b: ["woman", 85, 178, lab("Rina", "রিনা", { c: B, s: .85, fs: 14, ly: 54 })], c: ["man", 135, 178, lab("Tota", "টোটা", { c: O, s: .85, fs: 14, ly: 54 })], h: ["man", 185, 178, lab("root", "root", { c: "#39485a", s: .85, fs: 14, ly: 54 })], ky: ["key", 185, 115, X],
      g: say(75, 118, "We are group class5", "আমরা class5 গ্রুপ"), y: say(165, 65, "Come in", "এসো", "good"), n: say(165, 65, "Not your class", "এটা তোমার ক্লাস না", "bad"), hk: say(165, 65, "I have every key", "আমার কাছে সব চাবি"), q: cmd("sudo usermod -aG class5 tota"), b1: btn(110, 254, "Add Tota to class5", "টোটাকে class5-এ নিন", 86) },
    steps: [
      { en: "Each student is a user with a name.", bn: "প্রতিটা ছাত্র একজন ইউজার, নিজের নামসহ।", f: [all("a b c", { s: .95 }), all("a b c", { s: .85 })] },
      { en: "Karim and Rina are in the group class5, so both may enter the Class 5 room.", bn: "করিম আর রিনা class5 গ্রুপে, তাই দুজনই ক্লাস ফাইভের ঘরে ঢুকতে পারে।", f: [{ g: 1 }, { g: 0, y: 1, a: { x: 290 }, b: { x: 345 } }] },
      { en: "Tota is not in the group. The door stays closed for him.", bn: "টোটা গ্রুপে নেই। তার জন্য দরজা বন্ধ।", f: [{ y: 0, n: 1, c: { x: 190 }, h: { o: 0 } }, { c: { x: 135 } }] },
      { en: "The headmaster has the keys to every room. In Linux this user is called root.", bn: "হেডমাস্টারের কাছে সব ঘরের চাবি। লিনাক্সে এই ইউজারের নাম root।", f: [{ n: 0, h: 1, ky: 1 }, { hk: 1 }, { hk: 0, b1: 1 }] }
    ],
    tap: { en: "Your turn: tap Tota to try the door, or add him to the group first.", bn: "এবার আপনি: টোটাকে চাপ দিয়ে ঢোকার চেষ্টা করুন, বা আগে তাকে গ্রুপে নিন।", on: {
      c: { name: "Tota", en: "Still not allowed. Rights come from the group.", bn: "এখনো ঢুকতে মানা। অধিকার আসে গ্রুপ থেকে।", f: [{ n: 1 }, { c: { r: 5 }, _w: 200 }, { c: { r: -5 }, _w: 200 }, { c: { r: 0 } }] },
      b1: { name: "Add Tota", en: "Now he is in class5, and he may enter like the others.", bn: "এখন সে class5-এ, বাকিদের মতোই ঢুকতে পারে।", f: [{ q: 1 }, { y: 1, h: 0, ky: 0 }, { c: { x: 238 } }] }
    } }
  };

  S[9] = {
    a: { pg: ["glow", 215, 130, { w: 110, h: 88, c: "#fffdf6" }], l1: cell(215, 70, "Karim  rice  60", "করিম  চাল  ৬০", { w: 88, h: 15 }), l2: cell(215, 110, "Rina  oil  180", "রিনা  তেল  ১৮০", { w: 88, h: 15 }), l3: cell(215, 150, "Karim  tea  10", "করিম  চা  ১০", { w: 88, h: 15 }), l4: cell(215, 190, "Salma  salt  40", "সালমা  লবণ  ৪০", { w: 88, h: 15 }), me: ["man", 45, 190, { c: Y }], ln: ["lens", 105, 70, X],
      q1: cmd('grep "Karim" bill.txt'), q2: cmd('grep "Rina" bill.txt'), q3: cmd('grep "Jamal" bill.txt'), no: say(215, 130, "Nothing found", "কিছু পাওয়া যায়নি", "bad"), b1: btn(75, 252, "Karim", "করিম", 44), b2: btn(200, 252, "Rina", "রিনা", 44), b3: btn(325, 252, "Jamal", "জামাল", 44) },
    steps: [
      { en: "The notebook of unpaid bills. How much does Karim owe?", bn: "বাকির খাতা। করিমের কাছে কত পাওনা?", f: [{ pg: { s: 1.03 } }, { pg: { s: 1 } }] },
      { en: "You run your finger down every line, looking for Karim.", bn: "আঙুল বুলিয়ে প্রতিটা লাইনে \"করিম\" খুঁজছেন।", f: [{ ln: 1 }, { ln: { y: 110 }, _w: 600 }, { ln: { y: 150 }, _w: 600 }, { ln: { y: 190 }, _w: 600 }] },
      { en: "grep does it in a blink. It shows only the lines with Karim.", bn: "grep চোখের পলকে করে দেয়। শুধু করিমের লাইনগুলো দেখায়।", f: [{ ln: 0, q1: 1 }, { l2: .15, l4: .15, l1: { s: 1.08 }, l3: { s: 1.08 } }, { _w: 900 }, mix(all("l1 l2 l3 l4", { s: 1, o: 1 }), { q1: 0, b1: 1, b2: 1, b3: 1 })] }
    ],
    tap: { en: "Your turn: tap a name to search for it.", bn: "এবার আপনি: একটা নামে চাপ দিয়ে খুঁজুন।", on: {
      b1: { name: "Karim", en: "Two lines: 60 + 10, so 70 in all.", bn: "দুই লাইন: ৬০ + ১০, মোট ৭০।", f: [{ q1: 1 }, { l2: .15, l4: .15, l1: { s: 1.08 }, l3: { s: 1.08 } }] },
      b2: { name: "Rina", en: "One line: 180.", bn: "এক লাইন: ১৮০।", f: [{ q2: 1 }, { l1: .15, l3: .15, l4: .15, l2: { s: 1.08 } }] },
      b3: { name: "Jamal", en: "No line has Jamal, so grep stays silent. He owes nothing.", bn: "জামালের কোনো লাইন নেই, তাই grep চুপ। তাঁর কোনো বাকি নেই।", f: [{ q3: 1 }, all("l1 l2 l3 l4", .1), { no: 1 }] }
    } }
  };

  S[10] = {
    a: { r1: room(75, 95, "bedroom", "শোবার ঘর", "#d9e8f4", 66, 48), r2: room(215, 95, "kitchen", "রান্নাঘর", "#fbe3d6", 66, 48), r3: room(75, 200, "bathroom", "গোসলখানা", "#dcefe2", 66, 48), r4: room(215, 200, "store", "ভাঁড়ার", "#fdf0c8", 66, 48), bk: ["book", 75, 108, { s: .8 }], sp: ["soap", 75, 212, {}], rc: ["rice", 215, 212, {}], gl: ["glasses", 215, 110, X], me: ["woman", 345, 190, { c: V }], ln: ["lens", 110, 100, X],
      w: say(330, 118, "My glasses?", "আমার চশমা?"), f: say(330, 118, "In the kitchen!", "রান্নাঘরে!", "good"), f2: say(330, 118, "I found soap", "সাবান পেলাম", "good"), q: cmd('find home -name "glasses*"'), q2: cmd('find home -name "soap*"') },
    steps: [
      { en: "Grandmother can't remember where she put her glasses.", bn: "নানি মনে করতে পারছেন না চশমাটা কোথায় রেখেছেন।", f: [{ w: 1 }] },
      { en: "find looks in every room, and in the rooms inside rooms too.", bn: "find প্রতিটা ঘরে খোঁজে, ঘরের ভেতরের ঘরেও।", f: [{ w: 0, q: 1 }, { ln: 1 }, { ln: { x: 110, y: 205 } }, { ln: { x: 250, y: 205 } }, { ln: { x: 250, y: 100 } }] },
      { en: "There they are! find looks for the thing itself. grep looks for words inside a paper.", bn: "এই তো! find খোঁজে জিনিসটাকেই। আর grep খোঁজে কাগজের ভেতরের লেখা।", f: [{ gl: 1, f: 1 }, { gl: { s: 1.2 } }, { gl: { s: 1 }, ln: 0 }] }
    ],
    tap: { en: "Your turn: tap the glasses or the soap to find it by name.", bn: "এবার আপনি: চশমা বা সাবানে চাপ দিয়ে নাম ধরে খুঁজুন।", on: {
      gl: { name: "Glasses", en: "The answer is the full address: home/kitchen/glasses.txt", bn: "উত্তরে আসে পুরো ঠিকানা: home/kitchen/glasses.txt", f: [{ gl: { s: 1.25 } }, { gl: { s: 1 } }] },
      sp: { name: "Soap", en: "Found in the bathroom: home/bathroom/soap.txt", bn: "পাওয়া গেল গোসলখানায়: home/bathroom/soap.txt", f: [{ f: 0, q: 0, q2: 1 }, { sp: { s: 1.4 }, f2: 1 }, { sp: { s: 1 } }] }
    } }
  };

  S[11] = {
    a: { a: ["woman", 75, 185, lab("Scrubs", "মাজে", { c: R })], b: ["man", 175, 185, lab("Rinses", "ধোয়", { c: B })], c: ["woman", 275, 185, lab("Dries", "মোছে", { c: G })], cu: ["cupboard", 360, 187, lab("Cupboard  >", "আলমারি  >", { fs: 13 })], p: ["plate", 25, 120, { s: 1.3 }], w1: txt(125, 150, "|", "|", 30, 1), w2: txt(225, 150, "|", "|", 30, 1), q: cmd("scrub | rinse | dry > cupboard"), q2: cmd("sort sales.txt | uniq -c | sort -rn"),
      r: txt(200, 85, "3 tea,  1 rice,  1 oil", "৩ tea,  ১ rice,  ১ oil", 17), x: ["no", 175, 120, X], st: say(290, 95, "Nothing reaches me", "আমার কাছে কিছুই আসে না", "bad") },
    steps: [
      { en: "After the feast, the dishes are washed by three people in a line.", bn: "দাওয়াত শেষে থালা ধোয়া। তিনজন এক লাইনে দাঁড়ালেন।", f: [{ a: { s: 1.08 } }, { a: { s: 1 }, b: { s: 1.08 } }, { b: { s: 1 }, c: { s: 1.08 } }, { c: { s: 1 } }] },
      { en: "One finishes and hands it to the next. The pipe | is that handing over.", bn: "একজন শেষ করে পরেরজনের হাতে দেন। পাইপ | হলো এই হাতবদল।", f: [{ q: 1, p: { x: 75 } }, { w1: { s: 1.3 }, p: { x: 175 } }, { w1: { s: 1 }, w2: { s: 1.3 }, p: { x: 275 } }, { w2: { s: 1 } }] },
      { en: "At the end > puts the result into a file, as plates go into a cupboard.", bn: "শেষে > ফলটা ফাইলে রেখে দেয়, যেমন থালা ওঠে আলমারিতে।", f: [{ p: { x: 360, y: 180 } }, { p: 0 }] },
      { en: "Real example: sort the sales, count them, biggest first. Three small commands, one big answer.", bn: "আসল উদাহরণ: বিক্রি সাজাও, গোনো, বেশিরটা আগে দাও। তিনটা ছোট কমান্ডে একটা বড় উত্তর।", f: [{ q: 0, q2: 1 }, { r: 1 }, { r: 0, q2: 0, p: { x: 25, y: 120, o: 1 } }] }
    ],
    tap: { en: "Your turn: tap the plate to send it down the line, or tap the middle man to give him a rest.", bn: "এবার আপনি: থালায় চাপ দিয়ে লাইনে পাঠান, বা মাঝের জনকে চাপ দিয়ে ছুটি দিন।", on: {
      p: { name: "Plate", en: "Scrub, rinse, dry, put away. Each does one small job well.", bn: "মাজা, ধোয়া, মোছা, তুলে রাখা। প্রত্যেকে একটা ছোট কাজ ভালো করে করেন।", f: [{ q: 1, p: { x: 75 } }, { p: { x: 175 } }, { p: { x: 275 } }, { p: { x: 360, y: 180 } }, { p: 0 }] },
      b: { name: "Middle man", en: "With one missing, the plates stop there. In a pipe too, each command needs the one before it.", bn: "মাঝের জন না থাকলে থালা ওখানেই আটকায়। পাইপেও প্রতিটা কমান্ড আগেরটার ওপর নির্ভর করে।", f: [{ b: .3, x: 1 }, { p: { x: 75 } }, { st: 1 }] }
    } }
  };

  S[12] = {
    a: { p1: ["pot", 90, 195, lab("video", "video", { s: 1.3, ly: 38, fs: 12 })], p2: ["pot", 200, 200, lab("music", "music", { ly: 42 })], p3: ["pot", 300, 200, lab("clock", "clock", { ly: 42 })], g1: cell(90, 125, "gas 97%", "গ্যাস ৯৭%", { w: 42, o: 0, c: "#f7d3cb" }), g2: cell(200, 140, "gas 2%", "গ্যাস ২%", { w: 42, o: 0, c: "#d6ecd9" }), g3: cell(300, 140, "gas 1%", "গ্যাস ১%", { w: 42, o: 0, c: "#d6ecd9" }), bk: ["open", 200, 100, off({ l: ["Recipe = program", "রেসিপি = প্রোগ্রাম"], ly: 40 })],
      q1: cmd("ps aux"), q2: cmd("top"), fr: ["glow", 200, 150, off({ w: 180, h: 82, c: "#fff" })], cm: say(200, 60, "Click! One photo", "ক্লিক! একটা ছবি"), ey: say(200, 60, "Watching live", "সরাসরি দেখছি", "good"), hog: say(110, 85, "This one eats all the gas!", "এ-ই সব গ্যাস খাচ্ছে!", "bad"), low: say(255, 85, "Not this one", "এটা নয়", "good") },
    steps: [
      { en: "A recipe in a book is a program. The curry cooking on the stove is a process.", bn: "বইয়ের রেসিপি হলো প্রোগ্রাম। চুলায় ফুটতে থাকা তরকারি হলো প্রসেস।", f: [{ bk: 1 }, { bk: 0, p1: { s: 1.45 } }, { p1: { s: 1.3 } }] },
      { en: "ps takes one photo of the kitchen: these pots are on the stove right now.", bn: "ps রান্নাঘরের একটা ছবি তোলে: এই মুহূর্তে চুলায় কী কী আছে।", f: [{ q1: 1, fr: .7, _w: 250 }, { fr: 0, cm: 1 }] },
      { en: "top stands there and keeps watching. It shows how much gas each pot uses.", bn: "top দাঁড়িয়ে দেখতেই থাকে। কোন হাঁড়ি কত গ্যাস খাচ্ছে, তাও দেখায়।", f: [{ q1: 0, cm: 0, q2: 1, ey: 1 }, { ey: 0, g1: 1, g2: 1, g3: 1 }] }
    ],
    tap: { en: "Your turn: the computer is slow. Tap the pot that is to blame.", bn: "এবার আপনি: কম্পিউটার ধীর। কোন হাঁড়ির দোষ? চাপ দিন।", on: {
      p1: { name: "video", en: "Right! It uses 97%, so little is left for the others.", bn: "ঠিক! একাই ৯৭% নিচ্ছে, বাকিদের জন্য প্রায় কিছুই নেই।", f: [{ hog: 1, p1: { s: 1.45 } }, { p1: { s: 1.3 } }] },
      p2: { name: "music", en: "It uses only 2%. Look for the big number.", bn: "এটা মাত্র ২% নেয়। বড় সংখ্যাটা খুঁজুন।", f: [{ low: 1 }] },
      p3: { name: "clock", en: "It uses only 1%. Look for the big number.", bn: "এটা মাত্র ১% নেয়। বড় সংখ্যাটা খুঁজুন।", f: [{ low: 1 }] }
    } }
  };

  S[13] = {
    a: { tv: ["tv", 330, 165, { s: 1.6 }], tb: ["table", 330, 200, { s: .9 }], off: ["glow", 330, 162, off({ w: 37, h: 23, c: "#16202e" })], ch: ["man", 230, 192, { c: O, s: .85 }], m: ["woman", 60, 190, { c: G }], rc: ["rice", 105, 200, {}], a: say(100, 115, "Finish and come to eat", "শেষ করে খেতে এসো"), b: say(100, 115, "That's enough!", "অনেক হয়েছে!", "bad"), y: say(230, 80, "Coming, mother", "আসছি মা", "good"), n: say(230, 80, "Five more minutes...", "আর পাঁচ মিনিট..."), l: say(240, 80, "My game wasn't saved!", "গেমটা সেভ হলো না!", "bad"),
      q1: cmd("kill 4312"), q2: cmd("kill -9 4312"), b1: btn(115, 252, "kill (politely)", "kill (ভদ্রভাবে)", 72), b2: btn(290, 252, "kill -9 (at once)", "kill -9 (এখনই)", 72) },
    steps: [
      { en: "The child is watching TV. In Linux this is a running program.", bn: "ছেলে টিভি দেখছে। লিনাক্সে এটা একটা চলন্ত প্রোগ্রাম।", f: [{ tv: { s: 1.7 } }, { tv: { s: 1.6 } }] },
      { en: "kill asks politely: finish what you are doing and stop.", bn: "kill ভদ্রভাবে বলে: হাতের কাজ শেষ করে থামো।", f: [{ q1: 1, a: 1 }] },
      { en: "Usually it listens. It tidies up and closes.", bn: "সাধারণত কথা শোনে। গুছিয়ে নিয়ে বন্ধ হয়।", f: [{ a: 0, y: 1 }, { off: 1 }, { y: 0, ch: { x: 150 } }] },
      { en: "But sometimes it doesn't. Then kill -9 pulls the plug, and unsaved work is lost.", bn: "মাঝে মাঝে শোনে না। তখন kill -9 সোজা সুইচ বন্ধ করে, না রাখা কাজ হারায়।", f: [{ q1: 0, off: 0, ch: { x: 230 } }, { n: 1 }, { n: 0, q2: 1, b: 1 }, { off: 1 }, { l: 1, b: 0 }, { l: 0, q2: 0, off: 0 }, { b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: which will you try first?", bn: "এবার আপনি: আগে কোনটা চেষ্টা করবেন?", on: {
      b1: { name: "kill", en: "Good choice. Always ask politely first.", bn: "ভালো পছন্দ। আগে সবসময় ভদ্রভাবে বলুন।", f: [{ q1: 1, a: 1 }, { a: 0, y: 1 }, { off: 1 }, { y: 0, ch: { x: 150 } }] },
      b2: { name: "kill -9", en: "It stopped at once, but the game wasn't saved. Keep this for the last resort.", bn: "সঙ্গে সঙ্গে থামল, কিন্তু গেমটা সেভ হলো না। এটা রাখুন একদম শেষ উপায় হিসেবে।", f: [{ q2: 1, b: 1 }, { off: 1 }, { b: 0, l: 1 }] }
    } }
  };

  S[14] = {
    a: { sh: ["shop", 335, 180, { s: 1.3, c: G }], me: ["woman", 55, 190, { c: R }], q1: cmd("sudo apt install biryani"), q2: cmd("sudo apt upgrade"), q3: cmd("sudo apt remove biryani"), a: say(110, 115, "Everything for biryani", "বিরিয়ানির সব জিনিস দিন"), ok: say(120, 60, "Nothing forgotten!", "কিছুই বাদ পড়েনি!", "good"), nw: say(120, 60, "All fresh again", "সব আবার টাটকা", "good"),
      r: ["rice", 335, 180, X], m: ["fish", 335, 180, X], s: ["bowl", 335, 180, X], o: ["oil", 335, 180, X], b1: btn(110, 252, "upgrade", "upgrade", 56), b2: btn(270, 252, "remove", "remove", 56) },
    steps: [
      { en: "You want to cook biryani. You need many things and might forget one.", bn: "বিরিয়ানি রাঁধবেন। অনেক কিছু লাগে, একটা না একটা ভুলে যাবেন।", f: [{ me: { s: 1.06 } }, { me: { s: 1 } }] },
      { en: "You tell the trusted grocer just one thing.", bn: "বিশ্বস্ত দোকানিকে শুধু একটা কথাই বললেন।", f: [{ a: 1, q1: 1 }] },
      { en: "He brings it all: rice, fish, spices, oil. A package manager also brings everything a program needs.", bn: "তিনি সব এনে দিলেন: চাল, মাছ, মসলা, তেল। প্যাকেজ ম্যানেজারও প্রোগ্রামের যা যা লাগে সব আনে।", f: [{ a: 0, r: 1 }, { r: { x: 115 }, m: 1 }, { m: { x: 165 }, s: 1 }, { s: { x: 212 }, o: 1 }, { o: { x: 255 } }, { ok: 1 }, { ok: 0, q1: 0, b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: tap upgrade or remove.", bn: "এবার আপনি: upgrade বা remove-এ চাপ দিন।", on: {
      b1: { name: "upgrade", en: "Old things are swapped for new ones. Do it regularly, because it also closes security holes.", bn: "পুরোনো বদলে নতুন এল। নিয়মিত করুন, এতে নিরাপত্তার ফাঁকও বন্ধ হয়।", f: [{ q2: 1 }, all("r m s o", { s: 1.2 }), mix(all("r m s o", { s: 1 }), { nw: 1 })] },
      b2: { name: "remove", en: "One word, and it is taken away again.", bn: "এক কথায় আবার সরিয়েও নেওয়া যায়।", f: [{ q3: 1 }, all("r m s o", { x: 335 }), all("r m s o", 0)] }
    } }
  };

  S[15] = {
    a: { fr: ["fridge", 300, 158, { s: 1.4 }], n1: cell(296, 112, "MILK=bottom", "MILK=নিচে", { w: 41, h: 14, c: "#ffe9b0", o: 0, fs: 12 }), n2: cell(296, 112, "MILK=top", "MILK=উপরে", { w: 41, h: 14, c: "#d6ecd9", o: 0, fs: 12 }), m: ["woman", 60, 190, { c: R }], b: ["man", 130, 190, { c: B }], q1: cmd('export MILK="bottom"'), q2: cmd('export MILK="top"'), q3: cmd("echo $MILK"), a1: say(130, 115, "From the bottom shelf", "নিচের তাক থেকে নিই", "good"), a2: say(130, 115, "From the top shelf", "উপরের তাক থেকে নিই", "good"), wh: say(130, 115, "Where is the milk?", "দুধ কোথায়?"), b1: btn(110, 254, "Change the note", "চিরকুট বদলান", 70) },
    steps: [
      { en: "Mother sticks a note on the fridge: the milk is on the bottom shelf.", bn: "মা ফ্রিজের গায়ে চিরকুট লাগালেন: দুধ নিচের তাকে।", f: [{ q1: 1 }, { n1: 1 }] },
      { en: "Anyone who comes to the kitchen reads the note. Programs read these notes too.", bn: "রান্নাঘরে যে আসে সে-ই পড়ে। প্রোগ্রামও এভাবেই চিরকুট পড়ে।", f: [{ q1: 0, wh: 1 }, { wh: 0, q3: 1, b: { x: 195 } }, { a1: 1 }] },
      { en: "If the place changes, you change only the note. Nobody has to be taught again.", bn: "জায়গা বদলালে শুধু চিরকুটটা বদলান। কাউকে নতুন করে শেখাতে হয় না।", f: [{ a1: 0, q3: 0, b: { x: 130 } }, { b1: 1 }] }
    ],
    tap: { en: "Your turn: change the note, or tap the boy to send him for milk.", bn: "এবার আপনি: চিরকুট বদলান, বা ছেলেটাকে চাপ দিয়ে দুধ আনতে পাঠান।", on: {
      b1: { name: "Change the note", en: "New note, new place, same boy. An app moves from test to real settings in the same way.", bn: "নতুন চিরকুট, নতুন জায়গা, ছেলে একই। অ্যাপও এভাবেই পরীক্ষার সেটিং থেকে আসল সেটিংয়ে যায়।", f: [{ q2: 1, n1: 0, n2: 1 }, { b: { x: 195 } }, { a2: 1 }] },
      b: { name: "Boy", en: "He read the note and went to the bottom shelf.", bn: "সে চিরকুট পড়ে নিচের তাকে গেল।", f: [{ q3: 1, b: { x: 195 } }, { a1: 1 }] }
    } }
  };

  S[16] = {
    a: { pg: ["glow", 115, 130, { w: 98, h: 88, c: "#fffdf6", l: ["morning.sh", "morning.sh"], ly: -68 }], l1: cell(115, 95, "1. Boil water", "১. পানি গরম", { w: 80, h: 15 }), l2: cell(115, 135, "2. Make tea", "২. চা বানানো", { w: 80, h: 15 }), l3: cell(115, 175, "3. Wake the children", "৩. বাচ্চাদের ডাকা", { w: 80, h: 15 }), p: ["pot", 270, 125, X], t: ["tea", 335, 125, X], c: ["man", 280, 192, off({ c: O, s: .8 })], c2: ["woman", 325, 192, off({ c: V, s: .8 })],
      q: cmd("./morning.sh"), h: say(300, 60, "Three orders every day!", "রোজ তিনটা কথা বলা!", "bad"), d: say(300, 60, "Done!", "সব শেষ!", "good"), rn: btn(115, 252, "Run it", "চালান", 50) },
    steps: [
      { en: "Every morning the same three jobs. Saying them one by one is tiring.", bn: "রোজ সকালে একই তিনটা কাজ। একটা একটা করে বলতে ক্লান্ত লাগে।", f: [{ h: 1 }] },
      { en: "So write them on one sheet, in order. In Linux that sheet is a script.", bn: "তাই এক কাগজে পরপর লিখে রাখলেন। লিনাক্সে এই কাগজই স্ক্রিপ্ট।", f: [{ h: 0, l1: { s: 1.08 } }, { l1: { s: 1 }, l2: { s: 1.08 } }, { l2: { s: 1 }, l3: { s: 1.08 } }, { l3: { s: 1 } }] },
      { en: "Now one word starts everything, always in the same order.", bn: "এখন এক কথাতেই সব শুরু, সবসময় একই ক্রমে।", f: [{ q: 1 }, { l1: { s: 1.08 }, p: 1 }, { l1: { s: 1 }, l2: { s: 1.08 }, t: 1 }, { l2: { s: 1 }, l3: { s: 1.08 }, c: 1, c2: 1 }, { l3: { s: 1 }, d: 1 }, { d: 0, q: 0, p: 0, t: 0, c: 0, c2: 0, rn: 1 }] }
    ],
    tap: { en: "Your turn: run the script, or tap line 1 to cross it out and see what goes wrong.", bn: "এবার আপনি: স্ক্রিপ্ট চালান, বা ১ নম্বর লাইনে চাপ দিয়ে কেটে দিন, দেখুন কী গোলমাল হয়।", on: {
      rn: { name: "Run it", en: "Three jobs from one command. Tomorrow it will be exactly the same.", bn: "এক কমান্ডে তিনটা কাজ। কালও ঠিক এভাবেই হবে।", f: [{ q: 1 }, { p: 1 }, { t: 1 }, { c: 1, c2: 1 }, { d: 1 }] },
      l1: { name: "Line 1", en: "Without hot water there is no tea. The order and every line matter in a script.", bn: "গরম পানি ছাড়া চা হয় না। স্ক্রিপ্টে প্রতিটা লাইন আর তার ক্রম জরুরি।", f: [{ l1: .2 }, { q: 1 }, { l2: .4 }, { c: 1, c2: 1 }] }
    } }
  };

  S[17] = {
    a: { ck: ["clock", 200, 95, { s: 1.5 }], hd: ["hand", 200, 95, { s: 1.5 }], bk: ["book", 80, 176, { s: 1.1, c: B, l: ["Files", "ফাইল"], ly: 42 }], cp: ["book", 80, 176, off({ s: 1.1, c: G })], cb: ["cupboard", 330, 176, lab("Backup", "কপি রাখার আলমারি", { fs: 12 })], z: say(80, 125, "Everyone is asleep", "সবাই ঘুমে"), q1: cmd("0 2 * * *  backup.sh"), q2: cmd("0 9 * * 5  report.sh"), q3: cmd("*/5 * * * *  check.sh"), t: txt(200, 160, "2:00 at night", "রাত ২টা", 17), t2: txt(200, 160, "Friday, 9:00", "শুক্রবার সকাল ৯টা", 17), t3: txt(200, 160, "Every 5 minutes", "প্রতি ৫ মিনিটে", 17),
      ok: say(320, 115, "Copied!", "কপি হয়ে গেছে!", "good"), b1: btn(75, 254, "Every night", "রোজ রাতে", 54), b2: btn(200, 254, "Every Friday", "প্রতি শুক্রবার", 56), b3: btn(325, 254, "Every 5 min", "প্রতি ৫ মিনিট", 54) },
    steps: [
      { en: "An alarm clock only rings. You still have to do the work yourself.", bn: "অ্যালার্ম ঘড়ি শুধু বাজে। কাজটা আপনাকেই করতে হয়।", f: [{ hd: { r: 180 } }, { hd: { r: 0 } }] },
      { en: "cron also does the work. You write once: at 2 every night, make a copy.", bn: "ক্রন কাজটাও করে দেয়। একবার লিখে দিলেন: রোজ রাত ২টায় কপি করো।", f: [{ q1: 1 }] },
      { en: "At 2 o'clock everyone is asleep, and the copy is made anyway.", bn: "রাত ২টা, সবাই ঘুমে, তবু কপি হয়ে গেল।", f: [{ hd: { r: 60 }, z: 1 }, { t: 1, z: 0 }, { cp: 1 }, { cp: { x: 330 } }, { cp: 0, ok: 1 }, { ok: 0, t: 0, q1: 0, cp: { x: 80 }, hd: { r: 0 } }, { b1: 1, b2: 1, b3: 1 }] }
    ],
    tap: { en: "Your turn: choose a time and see how it is written.", bn: "এবার আপনি: একটা সময় বেছে দেখুন কীভাবে লেখা হয়।", on: {
      b1: { name: "Every night", en: "Minute 0, hour 2. The stars mean every day, every month, every weekday.", bn: "মিনিট ০, ঘণ্টা ২। তারাগুলো মানে প্রতিদিন, প্রতি মাস, সপ্তাহের প্রতি বার।", f: [{ q1: 1, hd: { r: 60 } }, { t: 1 }] },
      b2: { name: "Every Friday", en: "The last number is the weekday. 5 is Friday.", bn: "শেষের সংখ্যাটা সপ্তাহের বার। ৫ মানে শুক্রবার।", f: [{ q2: 1, hd: { r: 270 } }, { t2: 1 }] },
      b3: { name: "Every 5 minutes", en: "*/5 in the first place means every 5 minutes.", bn: "প্রথম ঘরে */5 মানে প্রতি ৫ মিনিটে।", f: [{ q3: 1, hd: { r: 360 } }, { t3: 1 }] }
    } }
  };

  S[18] = {
    a: { l: room(90, 145, "Dhaka", "ঢাকা", "#d9e8f4", 82, 84), rr: room(310, 145, "Village home", "গ্রামের বাড়ি", "#dcefe2", 82, 84), w: ["wire", 172, 165, { dx: 56, dy: 0, d: 1 }], lk: ["lock", 200, 140, X], me: ["man", 60, 185, { c: B }], ph: ["laptop", 122, 190, { s: .8 }], pu: ["pump", 310, 180, { s: 1.2 }], po: ["pump", 310, 180, off({ s: 1.2, off: 1 })], d: ["env", 150, 165, off({ s: .5 })], a: say(105, 118, "Stop the pump", "পাম্প বন্ধ করো"), y: say(310, 118, "Stopped", "বন্ধ হলো", "good"), y2: say(310, 118, "Running", "চালু হলো", "good"),
      th: ["man", 200, 215, off({ c: "#39485a", s: .7 })], ht: say(200, 250, "I hear only nonsense", "শুধু হিজিবিজি শুনি"), q1: cmd("ssh karim@village-home"), q2: cmd("sudo systemctl stop pump"), q3: cmd("sudo systemctl start pump") },
    steps: [
      { en: "You are in Dhaka. The water pump at the village home was left running.", bn: "আপনি ঢাকায়। গ্রামের বাড়ির পানির পাম্পটা চালুই রয়ে গেছে।", f: [{ pu: { s: 1.35 } }, { pu: { s: 1.2 } }] },
      { en: "ssh connects you to the far computer. Everything in between is locked.", bn: "ssh আপনাকে দূরের কম্পিউটারের সঙ্গে জুড়ে দেয়। মাঝপথে সব তালা দেওয়া।", f: [{ q1: 1 }, { lk: 1 }] },
      { en: "You type in Dhaka, and the work happens in the village.", bn: "আপনি লিখলেন ঢাকায়, কাজ হলো গ্রামে।", f: [{ q1: 0, q2: 1, a: 1 }, { d: 1 }, { d: { x: 250 } }, { d: 0, pu: 0, po: 1 }, { y: 1 }] },
      { en: "Someone listening on the way understands nothing.", bn: "পথে কেউ কান পাতলেও কিছুই বোঝে না।", f: [{ a: 0, y: 0, q2: 0, th: 1 }, { ht: 1 }, { th: 0, ht: 0 }] }
    ],
    tap: { en: "Your turn: tap the pump to start it again from Dhaka.", bn: "এবার আপনি: পাম্পে চাপ দিয়ে ঢাকা থেকেই আবার চালু করুন।", on: {
      po: { name: "Pump", en: "Started from far away. Developers look after cloud servers in the same way.", bn: "দূর থেকেই চালু হলো। ডেভেলপাররা ক্লাউড সার্ভারও এভাবেই সামলান।", f: [{ q3: 1, d: { x: 150, o: 1 } }, { d: { x: 250 } }, { d: 0, po: 0, pu: 1 }, { y2: 1 }] },
      lk: { name: "Lock", en: "Use a key pair rather than a password. The private key stays with you, and only the public one goes to the server.", bn: "পাসওয়ার্ডের চেয়ে জোড়া চাবি ভালো। গোপন চাবি আপনার কাছে, সার্ভারে যায় শুধু পাবলিকটা।", f: [{ lk: { s: 1.3 } }, { lk: { s: 1 } }] }
    } }
  };

  S[19] = {
    a: { h: ["house", 335, 170, { s: 1.5, c: G }], me: ["woman", 60, 190, { c: R }], q1: cmd("ping example.com"), q2: cmd("curl https://example.com"), q3: cmd("ss -tlnp"), k: say(235, 118, "Knock knock", "ঠক ঠক"), y: say(320, 75, "I'm here!", "আছি!", "good"), t: txt(180, 75, "20 ms", "২০ মিলিসেকেন্ড", 18), as: say(200, 118, "Some sugar, please", "একটু চিনি দিন"), s: ["salt", 325, 180, X],
      mh: ["glow", 210, 130, off({ w: 140, h: 82, c: "#f7ecd8", l: ["My own house", "আমার নিজের বাড়ি"], ly: -62 })], d1: ["door", 130, 160, off({ c: G, l: ["443 open", "৪৪৩ খোলা"], ly: 48, fs: 13 })], d2: ["door", 210, 160, off({ c: G, l: ["22 open", "২২ খোলা"], ly: 48, fs: 13 })], d3: ["door", 290, 160, off({ l: ["80 closed", "৮০ বন্ধ"], ly: 48, fs: 13 })],
      b1: btn(75, 252, "ping", "ping", 44), b2: btn(200, 252, "curl", "curl", 44), b3: btn(325, 252, "ss", "ss", 44) },
    steps: [
      { en: "ping is a knock on the door: are you there? It also measures how long the answer took.", bn: "ping হলো দরজায় টোকা: আছেন? উত্তর আসতে কত সময় লাগল, তাও মাপে।", f: [{ q1: 1, me: { x: 250 } }, { k: 1 }, { k: 0, y: 1, t: 1 }] },
      { en: "curl asks for something at the door and brings it back.", bn: "curl দরজায় দাঁড়িয়ে কিছু চায়, আর নিয়ে আসে।", f: [{ q1: 0, y: 0, t: 0, q2: 1 }, { as: 1 }, { as: 0, s: 1 }, { me: { x: 60 }, s: { x: 100 } }] },
      { en: "ss (the newer netstat) walks around your own house: which doors are open?", bn: "ss (netstat-এর নতুন রূপ) নিজের বাড়ি ঘুরে দেখে: কোন কোন দরজা খোলা?", f: [{ q2: 0, s: 0, h: 0, me: { x: 35 } }, { q3: 1, mh: 1 }, { d1: 1 }, { d2: 1 }, { d3: 1 }, { _w: 1200 }, { q3: 0, mh: 0, d1: 0, d2: 0, d3: 0, h: 1, me: { x: 60 }, s: { x: 325 } }, { b1: 1, b2: 1, b3: 1 }] }
    ],
    tap: { en: "Your turn: a website doesn't open. Tap the tools one after another.", bn: "এবার আপনি: একটা ওয়েবসাইট খুলছে না। একে একে সব কমান্ড চেষ্টা করুন।", on: {
      b1: { name: "ping", en: "It answers, so the house is there. No answer proves little, because some servers ignore pings.", bn: "সাড়া দিল, মানে বাড়িটা আছে। সাড়া না এলেও নিশ্চিত হবেন না, কিছু সার্ভার ping-এর উত্তর দেয় না।", f: [{ q1: 1, me: { x: 250 } }, { k: 1 }, { k: 0, y: 1, t: 1 }] },
      b2: { name: "curl", en: "You asked for the page itself. If this works, the website is fine and the problem is on your side.", bn: "সোজা পাতাটাই চাইলেন। এটা কাজ করলে সাইট ঠিক আছে, সমস্যা আপনার দিকে।", f: [{ q2: 1, me: { x: 250 } }, { as: 1 }, { as: 0, s: 1 }, { me: { x: 60 }, s: { x: 100 } }] },
      b3: { name: "ss", en: "On the server itself: is door 443 open? If not, no visitor can come in.", bn: "সার্ভারে গিয়ে দেখুন: ৪৪৩ নম্বর দরজা খোলা তো? না হলে কেউ ঢুকতে পারবে না।", f: [{ h: 0, me: { x: 35 }, q3: 1 }, { mh: 1 }, { d1: 1, d2: 1, d3: 1 }] }
    } }
  };

  S[20] = {
    a: { sn: ["paint", 340, 60, off({ c: "#f0c14b", s: 2.4 })], mg: ["man", 80, 176, lab("Manager (systemd)", "ম্যানেজার (systemd)", { c: V, fs: 13 })], on: ["pump", 260, 185, off({ s: 1.5 })], of: ["pump", 260, 185, { s: 1.5, off: 1 }], me: ["woman", 355, 190, off({ c: R })], q1: cmd("sudo systemctl enable --now pump"), q2: cmd("systemctl status pump"), q3: cmd("journalctl -u pump"), g: say(80, 105, "Morning! Pump on", "সকাল হলো, পাম্প চালু"), bad: say(260, 110, "It stopped!", "থেমে গেল!", "bad"), re: say(80, 105, "Starting it again", "আবার চালাচ্ছি", "good"), as: say(330, 118, "Is it running?", "চলছে তো?"), y: say(100, 105, "active (running)", "active (running)", "good"), dy: say(110, 105, "7:00 on, 9:10 stopped, 9:11 on", "৭টায় চালু, ৯:১০-এ বন্ধ, ৯:১১-তে চালু"),
      b1: btn(110, 254, "status", "status", 48), b2: btn(270, 254, "journalctl", "journalctl", 58) },
    steps: [
      { en: "A service works quietly in the background, like the water pump.", bn: "সার্ভিস পেছনে চুপচাপ কাজ করে, বাড়ির পানির পাম্পের মতো।", f: [{ of: { s: 1.65 } }, { of: { s: 1.5 } }] },
      { en: "Each morning the manager starts it himself. systemd does this when the computer starts.", bn: "রোজ সকালে ম্যানেজার নিজেই চালু করেন। কম্পিউটার চালু হলে systemd-ও তাই করে।", f: [{ sn: 1, q1: 1 }, { g: 1 }, { of: 0, on: 1 }] },
      { en: "It stops suddenly. If you have told him to, he starts it again without waking you.", bn: "হঠাৎ থেমে গেল। বলা থাকলে তিনি নিজেই আবার চালান, আপনাকে ডাকেন না।", f: [{ g: 0, q1: 0, on: 0, of: 1 }, { bad: 1 }, { bad: 0, re: 1 }, { of: 0, on: 1 }] },
      { en: "You only ask now and then: is it running?", bn: "আপনি শুধু মাঝে মাঝে জিজ্ঞেস করেন, \"চলছে তো?\"", f: [{ re: 0, me: 1 }, { as: 1, q2: 1 }, { as: 0, y: 1 }, { y: 0, q2: 0, b1: 1, b2: 1 }] }
    ],
    tap: { en: "Your turn: ask the manager, read his diary, or tap the pump to break it.", bn: "এবার আপনি: ম্যানেজারকে জিজ্ঞেস করুন, তাঁর ডায়েরি পড়ুন, বা পাম্পে চাপ দিয়ে থামিয়ে দিন।", on: {
      b1: { name: "status", en: "active (running): all is well.", bn: "active (running): সব ঠিক আছে।", f: [{ q2: 1 }, { y: 1 }] },
      b2: { name: "journalctl", en: "The diary shows what happened and when.", bn: "ডায়েরিতে লেখা কখন কী হয়েছিল।", f: [{ q3: 1 }, { dy: 1 }] },
      on: { name: "Pump", en: "You stopped it, and he started it again.", bn: "আপনি থামালেন, তিনি আবার চালালেন।", f: [{ on: 0, of: 1 }, { bad: 1 }, { bad: 0, re: 1 }, { of: 0, on: 1 }] }
    } }
  };
})();
