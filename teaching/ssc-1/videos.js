/* SSC Chapter 1: one short interactive video per topic, explained in everyday words. */
window.VIDEOS = {

  c21: function (h) {
    return { title: "ICT in the 21st century: knowledge is the new wealth", scenes: [
      { cap: "Ask a grandmother what made a family rich in her youth. She will say <b>land, gold, a factory</b>: things you can hold.",
        els: [h.box("a", 200, 180, "land", "m", 150, 80, 26), h.box("b", 400, 180, "gold", "y", 150, 80, 26), h.box("c", 600, 180, "factory", "m", 150, 80, 26), h.txt("t", 400, 300, "wealth in the last century", "n", 22)] },
      { cap: "Today the richest companies sell <b>ideas and information</b>: software, maps, online shops. What makes them rich is <b>knowledge</b>.",
        els: [h.box("a", 200, 180, "land", "m", 150, 80, 26), h.box("b", 400, 180, "gold", "m", 150, 80, 26), h.box("c", 600, 180, "factory", "m", 150, 80, 26),
          h.box("k", 400, 300, "KNOWLEDGE", "o", 300, 80, 32)] },
      { cap: "ICT is the tool that carries knowledge. With the internet, a boy in Sylhet can learn from a teacher in London, or work for a company in Tokyo. Distance matters less. That is <b>globalisation</b>.",
        els: [h.dot("bd", 260, 200, "Sylhet", "g", 46, 16), h.dot("uk", 540, 120, "London", "b", 46, 16), h.dot("jp", 560, 290, "Tokyo", "b", 46, 16),
          h.line("l1", 305, 190, 495, 128, "o"), h.line("l2", 305, 210, 515, 280, "o"), h.txt("t", 400, 370, "the world feels like one village", "n", 20)] },
      { cap: "To do well in this world you need a few skills: working in a team, speaking clearly, solving problems, thinking creatively, and using ICT.",
        els: [h.box("s1", 160, 150, "teamwork", "b", 180, 60, 20), h.box("s2", 400, 150, "communication", "b", 200, 60, 20), h.box("s3", 640, 150, "problem solving", "b", 200, 60, 20),
          h.box("s4", 270, 250, "creativity", "b", 180, 60, 20), h.box("s5", 530, 250, "ICT skills", "o", 180, 60, 20)],
        ask: { q: "In the 21st century, what is the main source of wealth?", opts: ["Land", "Knowledge", "Gold"], a: 1, why: "Ours is a knowledge-based economy." } }
    ] };
  },

  people: function (h) {
    var card = function (id, x, y, name, what, c) { return [h.box(id, x, y, name, c || "b", 200, 54, 18), h.txt(id + "w", x, y + 44, what, "n", 15)]; };
    return { title: "Great ICT personalities: who built what", scenes: [
      { cap: "ICT was not invented by one person. Like a house, it was built one brick at a time. Let us meet the builders, from long ago to today.",
        els: [h.line("tl", 60, 330, 740, 330, "n"), h.txt("y1", 80, 360, "1800s", "m", 16), h.txt("y2", 400, 360, "1900s", "m", 16), h.txt("y3", 720, 360, "2000s", "m", 16)] },
      { cap: "<b>Charles Babbage</b> designed calculating machines in the 1800s, so he is called the <b>father of the computer</b>. <b>Ada Lovelace</b> wrote the steps for his machine: the <b>first programmer</b>.",
        els: [h.line("tl", 60, 330, 740, 330, "n"), h.txt("y1", 80, 360, "1800s", "m", 16), h.txt("y2", 400, 360, "1900s", "m", 16), h.txt("y3", 720, 360, "2000s", "m", 16)]
          .concat(card("p1", 150, 110, "Charles Babbage", "father of the computer", "o"), card("p2", 150, 220, "Ada Lovelace", "first programmer", "o")) },
      { cap: "Then came messages without wires. Our own <b>Jagadish Chandra Bose</b> sent signals with microwaves in 1895, and <b>Marconi</b> made radio. In 1971 <b>Ray Tomlinson</b> sent the first e-mail.",
        els: [h.line("tl", 60, 330, 740, 330, "n"), h.txt("y1", 80, 360, "1800s", "m", 16), h.txt("y2", 400, 360, "1900s", "m", 16), h.txt("y3", 720, 360, "2000s", "m", 16)]
          .concat(card("p1", 150, 110, "Charles Babbage", "father of the computer", "m"), card("p2", 150, 220, "Ada Lovelace", "first programmer", "m"),
            card("p3", 400, 80, "J. C. Bose", "microwave signals, 1895", "g"), card("p4", 400, 170, "Marconi", "radio", "b"), card("p5", 400, 260, "Ray Tomlinson", "first e-mail, 1971", "b")) },
      { cap: "<b>Steve Jobs</b> and <b>Bill Gates</b> put computers in homes and offices. <b>Tim Berners-Lee</b> made the World Wide Web in 1989, and <b>Mark Zuckerberg</b> started Facebook.",
        els: [h.line("tl", 60, 330, 740, 330, "n"), h.txt("y1", 80, 360, "1800s", "m", 16), h.txt("y2", 400, 360, "1900s", "m", 16), h.txt("y3", 720, 360, "2000s", "m", 16)]
          .concat(card("p1", 150, 110, "Charles Babbage", "father of the computer", "m"), card("p2", 150, 220, "Ada Lovelace", "first programmer", "m"),
            card("p3", 400, 80, "J. C. Bose", "microwave signals, 1895", "m"), card("p4", 400, 170, "Marconi", "radio", "m"), card("p5", 400, 260, "Ray Tomlinson", "first e-mail, 1971", "m"),
            card("p6", 650, 60, "Jobs and Gates", "personal computers", "o"), card("p7", 650, 150, "Tim Berners-Lee", "World Wide Web, 1989", "o"), card("p8", 650, 240, "Mark Zuckerberg", "Facebook", "o")),
        ask: { q: "Who is called the father of the computer?", opts: ["Bill Gates", "Charles Babbage", "Tim Berners-Lee"], a: 1, why: "Babbage designed the first calculating engines in the 1800s." } }
    ] };
  },

  elearn: function (h) {
    var sch = []; for (var i = 0; i < 5; i++) sch.push(h.box("s" + i, 560, 70 + i * 62, "school " + (i + 1), "g", 150, 46, 17));
    return { title: "E-learning: one good lesson, many schools", scenes: [
      { cap: "A village school has 80 children in one class and no science teacher. The children want to learn, but no one can teach them.",
        els: [h.box("sch", 400, 170, "village school", "m", 240, 90, 24), h.txt("t", 400, 290, "80 students · no science teacher", "r", 22)] },
      { cap: "In Dhaka, a skilled teacher records one lesson, with videos of experiments and animations of a solar eclipse.",
        els: [h.box("tch", 180, 190, "skilled teacher", "b", 200, 80, 20), h.box("rec", 400, 190, "recorded lesson", "o", 180, 80, 20), h.arrow("a", 285, 190, 305, 190, "n")] },
      { cap: "Through the internet, TV or a phone, that one lesson reaches <b>hundreds of schools</b> at once. That is <b>e-learning</b>.",
        els: [h.box("tch", 180, 190, "skilled teacher", "b", 200, 80, 20), h.box("rec", 380, 190, "recorded lesson", "o", 180, 80, 20)].concat(sch)
          .concat([0, 1, 2, 3, 4].map(function (i) { return h.arrow("l" + i, 470, 190, 482, 70 + i * 62, "o"); })) },
      { cap: "But a video cannot see a puzzled face or answer every question. So e-learning <b>helps</b> the classroom teacher; it does not replace the classroom.",
        els: [h.box("p", 260, 180, "helps learning", "g", 220, 80, 22), h.box("m", 540, 180, "needs internet, devices", "r", 240, 80, 20), h.txt("t", 400, 300, "a helper, not a replacement", "n", 22)],
        ask: { q: "Can e-learning fully replace the classroom?", opts: ["Yes, completely", "No, it supports it"], a: 1, why: "Face-to-face discussion and practical work still need a classroom." } }
    ] };
  },

  egov: function (h) {
    return { title: "E-governance: the government on your phone", scenes: [
      { cap: "Not long ago, to see an exam result, a student from a remote village travelled to school and waited, sometimes for a week.",
        els: [h.box("v", 150, 190, "village", "m", 140, 70, 22), h.arrow("a", 225, 190, 500, 190, "r", "long journey, days of waiting"), h.box("s", 590, 190, "school", "m", 140, 70, 22)] },
      { cap: "Now the result arrives by <b>SMS</b> or on the internet in minutes, the same for everyone, at the same time.",
        els: [h.box("v", 150, 190, "phone", "g", 140, 70, 22), h.arrow("a", 500, 190, 225, 190, "g", "SMS in minutes"), h.box("s", 590, 190, "board", "b", 140, 70, 22)] },
      { cap: "When the government does its work through computers and the internet, it is called <b>e-governance</b>. Admission forms, bills, land records: all can be done from a phone.",
        els: [h.box("g", 400, 120, "e-governance", "o", 240, 70, 26), h.box("x1", 180, 260, "results", "b", 140, 56, 20), h.box("x2", 330, 260, "admission", "b", 140, 56, 20),
          h.box("x3", 480, 260, "bills", "b", 140, 56, 20), h.box("x4", 630, 260, "land records", "b", 150, 56, 18)] },
      { cap: "Because every step is recorded, people can see what is happening. The government becomes <b>transparent</b> and <b>accountable</b>, and middlemen lose their power.",
        els: [h.box("t1", 280, 190, "transparent", "g", 200, 80, 24), h.box("t2", 520, 190, "accountable", "g", 200, 80, 24)],
        ask: { q: "Getting your exam result by SMS is an example of…", opts: ["e-commerce", "e-governance", "entertainment"], a: 1, why: "It is a government service delivered electronically." } }
    ] };
  },

  eserv: function (h) {
    var q = []; for (var i = 0; i < 6; i++) q.push(h.dot("q" + i, 160 + i * 50, 190, "", "m", 18));
    return { title: "E-services: no more queues", scenes: [
      { cap: "Picture a long queue at the railway station before dawn, everyone waiting to buy a train ticket.",
        els: q.concat([h.box("c", 520, 190, "ticket counter", "m", 180, 70, 20)]) },
      { cap: "Now you buy the ticket on your phone and pay online. The service came to you. That is an <b>e-service</b>.",
        els: [h.box("ph", 250, 190, "phone", "g", 130, 90, 24), h.arrow("a", 320, 190, 430, 190, "o"), h.box("c", 520, 190, "e-ticket", "o", 180, 70, 22)] },
      { cap: "Bangladesh has many: farmers get an <b>e-permit</b> SMS for their sugar cane, the post office sends money by <b>MTS</b>, land records come online, and doctors give advice by phone, called <b>telemedicine</b>.",
        els: [h.box("e1", 200, 130, "e-permit", "b", 180, 60, 22), h.box("e2", 420, 130, "MTS money", "b", 180, 60, 22), h.box("e3", 640, 130, "e-ticket", "b", 160, 60, 22),
          h.box("e4", 280, 240, "land records", "b", 190, 60, 20), h.box("e5", 540, 240, "telemedicine", "b", 190, 60, 20)],
        ask: { q: "A patient in an upazila hospital talks to a Dhaka specialist by video. This is…", opts: ["telemedicine", "e-permit", "e-ticketing"], a: 0, why: "Medical advice given from a distance through ICT." } }
    ] };
  },

  ecom: function (h) {
    var st = function (n, c) {
      var names = ["choose online", "order", "pay", "delivered"], e = [];
      for (var i = 0; i < 4; i++) e.push(h.box("s" + i, 120 + i * 185, 180, names[i], i < n ? (c || "o") : "m", 150, 70, 20));
      for (var j = 0; j < 3; j++) e.push(h.arrow("a" + j, 198 + j * 185, 180, 227 + j * 185, 180, j < n - 1 ? "o" : "m"));
      return e;
    };
    return { title: "E-commerce: the shop in your phone", scenes: [
      { cap: "<b>E-commerce</b> means buying and selling through the internet. The shop is a website or a Facebook page.",
        els: st(1) },
      { cap: "You choose a product and place the order with your name, phone number and address.",
        els: st(2) },
      { cap: "You pay by card or mobile banking, or choose <b>cash on delivery</b>: you pay only when the parcel reaches your hand.",
        els: st(3).concat([h.txt("p", 490, 270, "card · mobile banking · cash on delivery", "n", 18)]) },
      { cap: "A courier brings the parcel to your door. Shopping without leaving home, any time of day.",
        els: st(4, "g"),
        ask: { q: "With cash on delivery, when do you pay?", opts: ["Before ordering", "When the parcel arrives", "Never"], a: 1, why: "You pay the courier in cash when it is delivered." } }
    ] };
  },

  jobs: function (h) {
    return { title: "ICT and jobs: work from home for the world", scenes: [
      { cap: "In offices and banks, ICT makes old jobs faster. Typing letters, keeping accounts and sending e-mail are now basic skills for almost every job.",
        els: [h.box("o", 400, 180, "office work with ICT", "b", 280, 80, 22), h.txt("t", 400, 290, "word processing · spreadsheets · e-mail", "n", 20)] },
      { cap: "ICT also creates <b>new jobs</b>: software developer, graphic designer, network technician, digital marketer.",
        els: [h.box("j1", 200, 160, "developer", "o", 170, 60, 20), h.box("j2", 400, 160, "designer", "o", 170, 60, 20), h.box("j3", 600, 160, "technician", "o", 170, 60, 20), h.box("j4", 400, 260, "digital marketer", "o", 210, 60, 20)] },
      { cap: "Karim in Rajshahi designs logos for a company in Canada. He sends the work by internet and is paid in foreign money. This is <b>outsourcing</b>, or freelancing.",
        els: [h.dot("k", 200, 200, "Karim", "g", 50, 18), h.dot("c", 600, 200, "Canada", "b", 50, 18), h.arrow("w", 255, 180, 545, 180, "o", "work"), h.arrow("m", 545, 225, 255, 225, "g", "money")],
        ask: { q: "Doing work for a foreign client through the internet is called…", opts: ["outsourcing", "e-governance", "e-learning"], a: 0, why: "Also called freelancing; it brings foreign currency into Bangladesh." } }
    ] };
  },

  social: function (h) {
    var pos = [[400, 190], [250, 110], [550, 110], [220, 280], [580, 280], [400, 330]];
    var nodes = pos.map(function (p, i) { return h.dot("n" + i, p[0], p[1], i ? "friend" : "you", i ? "b" : "o", 34, 14); });
    return { title: "Social networking: the village courtyard online", scenes: [
      { cap: "In a village, people meet in the courtyard to share news. A <b>social network</b> is the same courtyard, but on the internet.",
        els: nodes },
      { cap: "You connect with family and friends, even those abroad, and share messages, photos and videos.",
        els: [1, 2, 3, 4, 5].map(function (i) { return h.line("l" + i, 400, 190, pos[i][0], pos[i][1], "o"); }).concat(nodes) },
      { cap: "Different networks have different uses: <b>Facebook</b> for friends and groups, <b>X</b> for short posts, <b>Instagram</b> for photos, <b>LinkedIn</b> for jobs.",
        els: [h.box("f", 200, 150, "Facebook", "b", 170, 60, 22), h.box("x", 400, 150, "X (Twitter)", "b", 170, 60, 22), h.box("i", 600, 150, "Instagram", "b", 170, 60, 22), h.box("l", 400, 260, "LinkedIn: jobs", "g", 210, 60, 22)] },
      { cap: "Use it wisely: keep private things private, check a story before sharing it, and do not let it eat your study and sleep time.",
        els: [h.box("r1", 200, 190, "privacy", "r", 170, 70, 22), h.box("r2", 400, 190, "check news", "r", 170, 70, 22), h.box("r3", 600, 190, "time limit", "r", 170, 70, 22)],
        ask: { q: "Which network is mainly used for jobs and careers?", opts: ["Instagram", "LinkedIn", "X"], a: 1, why: "LinkedIn is a professional network." } }
    ] };
  },

  ent: function (h) {
    return { title: "Entertainment and ICT: from cinema hall to pocket", scenes: [
      { cap: "Our grandparents had to go out for fun: to the cinema hall for a film, to the field for a match, to a stage for music.",
        els: [h.box("a", 200, 190, "cinema hall", "m", 180, 80, 22), h.box("b", 400, 190, "playground", "m", 180, 80, 22), h.box("c", 600, 190, "concert", "m", 180, 80, 22)] },
      { cap: "Then radio and TV brought entertainment into the house. Now the computer and the phone bring it into our pocket, to watch whenever we like.",
        els: [h.box("a", 180, 190, "radio", "b", 140, 70, 22), h.arrow("x", 255, 190, 315, 190, "n"), h.box("b", 400, 190, "TV", "b", 140, 70, 22), h.arrow("y", 475, 190, 535, 190, "n"), h.box("c", 620, 190, "phone", "o", 140, 70, 22)] },
      { cap: "Computers also <b>make</b> entertainment: music, film editing, animation, and special effects like imaginary creatures in films. Games can be played with friends far away.",
        els: [h.box("m1", 200, 190, "music", "o", 150, 60, 20), h.box("m2", 400, 190, "animation", "o", 150, 60, 20), h.box("m3", 600, 190, "games", "o", 150, 60, 20)] },
      { cap: "Like sweets, games are good in small amounts. Too much gaming can harm study, sleep and health, so set a limit.",
        els: [h.box("g", 400, 190, "play in moderation", "r", 260, 80, 22)],
        ask: { q: "What is the safe way to enjoy computer games?", opts: ["All night", "In moderation", "Instead of school"], a: 1, why: "Too much gaming is harmful." } }
    ] };
  },

  digibd: function (h) {
    return { title: "Building an ICT-based Bangladesh", scenes: [
      { cap: "Bangladesh started late with ICT, but it is catching up. <b>Optical fibre</b> cables now carry fast internet towards the villages, and undersea cables link us to the world.",
        els: [h.box("d", 200, 190, "Dhaka", "b", 130, 60, 20), h.line("f", 265, 190, 535, 190, "o", "fibre cable"), h.box("v", 600, 190, "village", "g", 130, 60, 20)] },
      { cap: "Every union has a <b>Union Digital Centre</b>. People get mobile money, forms, results and records close to home.",
        els: [h.box("u", 400, 160, "Union Digital Centre", "o", 300, 80, 24), h.txt("t", 400, 270, "services close to home", "n", 22)] },
      { cap: "On <b>12 May 2018</b>, Bangladesh launched its own satellite, the 57th country to do so. It helps TV, internet in remote areas and weather forecasts.",
        els: [h.dot("sat", 400, 110, "satellite", "y", 50, 16), h.line("b1", 400, 160, 220, 300, "n"), h.line("b2", 400, 160, 580, 300, "n"), h.box("e", 400, 320, "Bangladesh", "g", 420, 50, 20), h.txt("dt", 600, 110, "12 May 2018", "o", 22)] },
      { cap: "There is still a long way to go: the textbook reports that in 2024 Bangladesh ranked 100th of 193 countries in e-government. Your skills will help close the gap.",
        els: [h.box("r", 400, 190, "100th of 193 (2024)", "r", 280, 80, 24), h.txt("t", 400, 290, "room to grow", "n", 22)],
        ask: { q: "When did Bangladesh launch its first satellite?", opts: ["12 May 2018", "16 December 2016", "26 March 2020"], a: 0, why: "It became the 57th country with its own satellite." } }
    ] };
  }
};
