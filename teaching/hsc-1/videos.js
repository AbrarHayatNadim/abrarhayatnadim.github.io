/* HSC Chapter 1: one short interactive video per topic, explained in everyday words. */
window.VIDEOS = {
  gv: function (h) {
    var pos = [[150, 120], [650, 120], [150, 280], [650, 280], [400, 80], [400, 320]], names = ["Dhaka", "London", "Tokyo", "Toronto", "Riyadh", "Sydney"];
    var nodes = pos.map(function (p, i) { return h.dot("n" + i, p[0], p[1], names[i], "b", 40, 14); });
    return { title: "The global village", scenes: [
      { cap: "In a village, if something happens in the morning, every house knows by lunch. People help each other because they are close.",
        els: [h.box("v", 400, 190, "one village", "g", 240, 100, 26)] },
      { cap: "In the 1960s, Marshall McLuhan predicted that electronic communication would make the <b>whole world</b> feel like that village.",
        els: nodes.concat([h.box("v", 400, 200, "the world", "g", 200, 70, 24)]) },
      { cap: "Today the internet links them all: news, jobs, lessons, doctors and friends cross the world in seconds. That is the <b>global village</b>.",
        els: pos.map(function (p, i) { return h.line("l" + i, 400, 200, p[0], p[1], "o"); }).concat(nodes).concat([h.box("v", 400, 200, "internet", "o", 160, 60, 22)]) },
      { cap: "It brings freelancing, telemedicine, e-learning and smart homes, but also fake news, cyber attacks and loss of local culture.",
        els: [h.box("p", 260, 190, "jobs · health · learning", "g", 300, 80, 20), h.box("n", 560, 190, "fake news · cyber crime", "r", 280, 80, 20)],
        ask: { q: "What matters most for the global village?", opts: ["Hardware", "Connectivity", "Paper"], a: 1, why: "Connecting people everywhere is the key." } }
    ] };
  },
  vr: function (h) {
    return { title: "Virtual reality: a world made by computer", scenes: [
      { cap: "Put on a <b>head-mounted display</b>. Each eye sees a slightly different picture, so your brain sees depth: a 3D world.",
        els: [h.box("l", 320, 180, "left eye view", "b", 150, 100, 18), h.box("r", 480, 180, "right eye view", "b", 150, 100, 18), h.txt("t", 400, 290, "brain combines → 3D", "o", 22)] },
      { cap: "Turn your head and sensors change the view. Add sound, and you feel you are really there: in a cockpit, a museum or inside a heart.",
        els: [h.box("w", 400, 190, "virtual cockpit", "o", 300, 140, 26)] },
      { cap: "Pilots, drivers, surgeons and soldiers train safely in VR. <b>Augmented reality</b> is different: it adds pictures on top of the real world you still see.",
        els: [h.box("a", 260, 190, "VR: replaces the world", "b", 260, 80, 20), h.box("b", 560, 190, "AR: adds to the world", "g", 260, 80, 20)],
        ask: { q: "A flight simulator for training pilots uses…", opts: ["virtual reality", "biometrics", "nanotechnology"], a: 0, why: "It creates a realistic virtual cockpit." } }
    ] };
  },
  ai: function (h) {
    var lay = function (on) {
      var e = [], X = [200, 400, 600], N = [2, 3, 1];
      X.forEach(function (x, l) { for (var i = 0; i < N[l]; i++) { var y = 190 + (i - (N[l] - 1) / 2) * 90; e.push(h.dot("u" + l + i, x, y, "", on ? ["b", "o", "g"][l] : "m", 26)); } });
      return e;
    };
    var links = function (c) { var e = [], N = [2, 3, 1], X = [200, 400, 600], k = 0; for (var l = 0; l < 2; l++) for (var i = 0; i < N[l]; i++) for (var j = 0; j < N[l + 1]; j++) e.push(h.line("k" + (k++), X[l], 190 + (i - (N[l] - 1) / 2) * 90, X[l + 1], 190 + (j - (N[l + 1] - 1) / 2) * 90, c)); return e; };
    return { title: "Artificial intelligence: learning from examples", scenes: [
      { cap: "How does a child learn what a cat is? By seeing many cats and being told 'cat'. <b>Machine learning</b> teaches computers the same way.",
        els: [h.box("c", 260, 190, "many cat photos", "y", 220, 90, 22), h.arrow("a", 375, 190, 455, 190, "n"), h.box("m", 560, 190, "learns 'cat'", "g", 180, 90, 22)] },
      { cap: "Labelled examples is <b>supervised</b> learning. Finding groups by itself is <b>unsupervised</b>. Learning by reward and mistakes is <b>reinforcement</b>.",
        els: [h.box("s", 160, 190, "supervised", "b", 180, 70, 20), h.box("u", 400, 190, "unsupervised", "o", 190, 70, 20), h.box("r", 640, 190, "reinforcement", "g", 190, 70, 20)] },
      { cap: "Inside is a <b>neural network</b>: artificial neurons called perceptrons in input, hidden and output layers. Training adjusts the connections until answers are right.",
        els: links("n").concat(lay(true)).concat([h.txt("t1", 200, 340, "input", "b", 18), h.txt("t2", 400, 340, "hidden", "o", 18), h.txt("t3", 600, 340, "output", "g", 18)]) },
      { cap: "Many hidden layers is <b>deep learning</b>. It powers driverless cars, translation, face unlock and chatbots like ChatGPT.",
        els: [h.box("e1", 200, 190, "driverless cars", "b", 190, 60, 18), h.box("e2", 400, 190, "chatbots", "b", 160, 60, 18), h.box("e3", 600, 190, "face unlock", "b", 170, 60, 18)],
        ask: { q: "Learning from labelled examples is…", opts: ["supervised learning", "unsupervised learning"], a: 0, why: "The examples carry the correct answers." } }
    ] };
  },
  robot: function (h) {
    return { title: "Robotics: tireless workers", scenes: [
      { cap: "A robot is a machine that does a job by following a <b>program</b>. It needs power, sensors to feel, and motors to move.",
        els: [h.box("b", 400, 150, "processor", "b", 160, 60, 20), h.box("s", 220, 260, "sensors", "g", 150, 56, 20), h.box("m", 400, 260, "motors", "g", 150, 56, 20), h.box("p", 580, 260, "power", "g", 150, 56, 20)] },
      { cap: "Robots do jobs that are dangerous, boring or need great precision: defusing bombs, welding cars, placing tiny chips, even helping surgeons.",
        els: [h.box("a", 160, 190, "bombs, mines", "r", 170, 60, 18), h.box("b", 340, 190, "factories", "b", 150, 60, 18), h.box("c", 500, 190, "tiny chips", "b", 150, 60, 18), h.box("d", 660, 190, "surgery", "g", 140, 60, 18)],
        ask: { q: "Which job suits a robot best?", opts: ["Defusing a bomb", "Choosing a country's policy"], a: 0, why: "Robots are ideal for dangerous, repetitive or precise physical work." } }
    ] };
  },
  iot: function (h) {
    var things = ["fridge", "fan", "pump", "camera", "watch"];
    return { title: "Internet of Things and the cloud", scenes: [
      { cap: "Imagine your fridge, fan, water pump and door camera could talk. Give them sensors and an internet connection, and they can. That is the <b>Internet of Things</b>.",
        els: things.map(function (t, i) { return h.box("t" + i, 120 + i * 140, 280, t, "b", 120, 56, 18); }).concat([h.box("ph", 400, 100, "your phone", "o", 180, 60, 20)]) },
      { cap: "The fridge notices the milk is finished and tells your phone. The farm pump turns on when the soil is dry. You control them from anywhere.",
        els: things.map(function (t, i) { return h.box("t" + i, 120 + i * 140, 280, t, "b", 120, 56, 18); }).concat([h.box("ph", 400, 100, "your phone", "o", 180, 60, 20)])
          .concat(things.map(function (t, i) { return h.line("l" + i, 400, 130, 120 + i * 140, 252, "o"); })) },
      { cap: "Their data is kept in the <b>cloud</b>: powerful computers on the internet that store files and run programs, so you can reach them from any device.",
        els: [h.box("c", 400, 120, "cloud servers", "y", 260, 70, 22), h.box("d1", 220, 270, "phone", "b", 130, 56, 18), h.box("d2", 400, 270, "laptop", "b", 130, 56, 18), h.box("d3", 580, 270, "tablet", "b", 130, 56, 18)],
        ask: { q: "A pump that switches on by itself when the soil is dry is an example of…", opts: ["IoT", "VR", "plagiarism"], a: 0, why: "A connected object sensing and acting." } }
    ] };
  },
  space: function (h) {
    return { title: "Space exploration and satellites", scenes: [
      { cap: "1957: <b>Sputnik</b>, the first satellite. 1961: <b>Yuri Gagarin</b>, the first person in space. 1969: <b>Neil Armstrong</b> walks on the Moon.",
        els: [h.line("tl", 100, 250, 700, 250, "n"), h.box("a", 180, 170, "1957 Sputnik", "b", 170, 56, 18), h.box("b", 400, 170, "1961 Gagarin", "b", 170, 56, 18), h.box("c", 620, 170, "1969 Moon", "b", 170, 56, 18)] },
      { cap: "A <b>geostationary</b> satellite circles 36,000 km above the equator once a day, as fast as Earth turns. So it seems to stand still over one place.",
        els: [{ id: "orb", k: "dot", x: 400, y: 220, r: 150, c: "m", o: .5 }, h.dot("e", 400, 220, "Earth", "g", 60, 20), h.dot("s", 400, 70, "satellite", "y", 30, 13)] },
      { cap: "Satellites give us GPS, TV, weather and cyclone warnings. Bangladesh launched its own on <b>12 May 2018</b>, the 57th country to do so.",
        els: [h.box("g1", 180, 190, "GPS", "b", 120, 60, 22), h.box("g2", 330, 190, "TV", "b", 120, 60, 22), h.box("g3", 480, 190, "weather", "b", 130, 60, 22), h.box("g4", 640, 190, "12 May 2018", "o", 170, 60, 20)],
        ask: { q: "Why does a geostationary satellite seem to stand still?", opts: ["It does not move", "It orbits as fast as Earth turns"], a: 1, why: "One orbit takes 24 hours, the same as one turn of the Earth." } }
    ] };
  },
  prod: function (h) {
    return { title: "ICT in factories, farms and defence", scenes: [
      { cap: "In factories, designs are drawn with <b>CAD</b> software, and computer-controlled machines and robot arms cut and assemble them day and night.",
        els: [h.box("c", 230, 190, "CAD design", "b", 180, 70, 22), h.arrow("a", 325, 190, 455, 190, "n"), h.box("m", 560, 190, "machine makes it", "g", 210, 70, 20)] },
      { cap: "Farmers get weather forecasts and advice on disease and fertiliser on their phones. Soldiers use satellites, GPS, drones and simulators.",
        els: [h.box("f", 260, 190, "farm advice", "g", 200, 70, 22), h.box("d", 540, 190, "satellite · drones", "b", 240, 70, 20)],
        ask: { q: "Software used to design products on a computer is…", opts: ["CAD", "GPS", "EFT"], a: 0, why: "Computer-aided design." } }
    ] };
  },
  bio: function (h) {
    return { title: "Biometrics: you are the password", scenes: [
      { cap: "A password is something you <b>know</b>; it can be forgotten or stolen. Biometrics uses something you <b>are</b>.",
        els: [h.box("p", 260, 190, "password: you know", "m", 240, 80, 20), h.box("b", 560, 190, "biometric: you are", "g", 240, 80, 20)] },
      { cap: "Body features: fingerprint, hand shape, iris, face and DNA. DNA is the most accurate, but slow; fingerprints are the most common.",
        els: ["fingerprint", "hand", "iris", "face", "DNA"].map(function (t, i) { return h.box("f" + i, 120 + i * 140, 190, t, i === 4 ? "o" : "b", 120, 60, 18); }) },
      { cap: "Behaviour features: how you type, sign your name or speak. Biometrics opens phones, checks attendance and makes national ID cards.",
        els: [h.box("k", 200, 190, "typing rhythm", "y", 190, 60, 18), h.box("s", 400, 190, "signature", "y", 170, 60, 18), h.box("v", 600, 190, "voice", "y", 150, 60, 18)],
        ask: { q: "Which is a behavioural biometric?", opts: ["Iris", "Signature", "DNA"], a: 1, why: "It depends on how a person writes." } }
    ] };
  },
  binf: function (h) {
    var seq = "ATGCGTACCTGA".split("");
    return { title: "Bioinformatics: computers read the book of life", scenes: [
      { cap: "Every living thing carries an instruction book written in four letters, A, T, G and C: its <b>DNA</b>. A human's has about 3 billion letters.",
        els: h.row("d", 125, 190, seq, seq.map(function (c) { return { A: "g", T: "r", G: "b", C: "y" }[c]; }), 46, 4, 20) },
      { cap: "No person could read and compare such long books. <b>Bioinformatics</b> uses computers and databases to store, search and analyse them.",
        els: [h.box("db", 400, 190, "DNA database + algorithms", "b", 360, 90, 22)] },
      { cap: "It helps design medicines, find the causes of disease, improve crops and study evolution.",
        els: [h.box("u1", 200, 190, "medicines", "g", 170, 60, 20), h.box("u2", 400, 190, "diseases", "g", 170, 60, 20), h.box("u3", 600, 190, "better crops", "g", 170, 60, 20)],
        ask: { q: "Bioinformatics combines biology with…", opts: ["computer science", "music", "geography"], a: 0, why: "Computers store and analyse the biological data." } }
    ] };
  },
  gen: function (h) {
    return { title: "Genetic engineering: editing the recipe", scenes: [
      { cap: "DNA is a recipe book. A <b>gene</b> is one recipe in it, for example how tall a plant grows or whether it resists a disease.",
        els: [h.box("b", 400, 190, "DNA = recipe book", "y", 300, 100, 24), h.box("g", 540, 260, "gene", "o", 100, 44, 18)] },
      { cap: "Genetic engineers cut a useful gene from one organism and insert it into another: <b>recombinant DNA</b>. The result is a <b>GMO</b>.",
        els: [h.box("a", 200, 190, "useful gene", "o", 170, 60, 20), h.arrow("x", 290, 190, 400, 190, "n", "insert"), h.box("b", 520, 190, "rice plant", "g", 200, 90, 22)] },
      { cap: "Benefits: high-yield and disease-resistant crops, insulin made by bacteria. Concerns: loss of local varieties and unknown long-term effects.",
        els: [h.box("p", 260, 190, "more food, medicines", "g", 260, 70, 20), h.box("n", 560, 190, "biodiversity loss?", "r", 240, 70, 20)],
        ask: { q: "An organism whose DNA has been changed in a lab is called…", opts: ["a GMO", "a robot", "a pixel"], a: 0, why: "Genetically modified organism." } }
    ] };
  },
  nano: function (h) {
    return { title: "Nanotechnology: building tiny", scenes: [
      { cap: "A nanometre is a billionth of a metre. A human hair is about 80,000 nanometres wide.",
        els: [h.box("hair", 400, 190, "one hair ≈ 80,000 nm", "y", 420, 100, 24), h.dot("n", 640, 290, "", "o", 4)] },
      { cap: "At that tiny size, materials change: some become far stronger, lighter or more reactive. We can build <b>bottom-up</b> from atoms, or <b>top-down</b> by cutting big pieces small.",
        els: [h.box("bu", 260, 190, "bottom-up: atoms → object", "g", 300, 70, 18), h.box("td", 560, 190, "top-down: big → tiny", "b", 260, 70, 18)] },
      { cap: "Uses: smaller computer chips, targeted medicines, food packaging, light sports gear and solar cells. Its health effects are still being studied.",
        els: [h.box("u1", 200, 190, "chips", "b", 150, 60, 20), h.box("u2", 400, 190, "medicine", "b", 150, 60, 20), h.box("u3", 600, 190, "solar cells", "b", 150, 60, 20)],
        ask: { q: "One nanometre is…", opts: ["10⁻³ m", "10⁻⁶ m", "10⁻⁹ m"], a: 2, why: "A billionth of a metre." } }
    ] };
  },
  ethics: function (h) {
    return { title: "Ethics online: right and wrong", scenes: [
      { cap: "Ethics means doing right even when no one is watching. Online, it means not harming, stealing, snooping or lying.",
        els: [h.box("e", 400, 190, "do right, even unseen", "g", 320, 90, 24)] },
      { cap: "Wrong acts: <b>hacking</b>, <b>phishing</b> (fake messages to steal passwords), <b>spam</b>, <b>piracy</b> and <b>plagiarism</b>.",
        els: ["hacking", "phishing", "spam", "piracy", "plagiarism"].map(function (t, i) { return h.box("w" + i, 120 + i * 140, 190, t, "r", 124, 60, 18); }) },
      { cap: "Plagiarism is copying someone's work as your own. Checkers compare your writing with millions of pages and highlight copied phrases. Write in your own words and cite sources.",
        els: [h.box("a", 260, 190, "copied text", "r", 200, 80, 22), h.arrow("x", 365, 190, 455, 190, "n", "checker"), h.box("b", 560, 190, "87% match!", "r", 180, 80, 22)] },
      { cap: "Laws protect us: the UK's Computer Misuse Act of 1990 was the first; Bangladesh has passed several, from the ICT Act 2006 to the latest cyber security law.",
        els: [h.box("l", 400, 190, "cyber laws", "b", 240, 80, 24)],
        ask: { q: "A fake bank e-mail asking for your password is…", opts: ["phishing", "spam only", "piracy"], a: 0, why: "It fishes for your secrets." } }
    ] };
  },
  soc: function (h) {
    return { title: "ICT and society: a surgeon's knife", scenes: [
      { cap: "A surgeon's knife can save a life or take one. ICT is the same: what matters is how we use it.",
        els: [h.box("k", 400, 190, "the same tool", "y", 240, 80, 24)] },
      { cap: "Good: online admission and results, telemedicine, mobile banking, farm advice, staying in touch with family abroad.",
        els: [h.box("g", 400, 190, "learning · health · banking · contact", "g", 460, 80, 20)] },
      { cap: "Harm: addiction, cyber bullying, fake news, eye and back problems, poor sleep and fewer real friendships. Use it, don't let it use you.",
        els: [h.box("b", 400, 190, "addiction · bullying · health", "r", 420, 80, 20)],
        ask: { q: "Which is a negative effect of ICT?", opts: ["Telemedicine", "Internet addiction", "Online results"], a: 1, why: "Too much use harms study, sleep and health." } }
    ] };
  },
  econ: function (h) {
    return { title: "ICT and Bangladesh's economy", scenes: [
      { cap: "A young freelancer in Rangpur designs websites for clients abroad and earns foreign currency without leaving home.",
        els: [h.dot("f", 220, 190, "freelancer", "g", 56, 15), h.dot("c", 580, 190, "client abroad", "b", 56, 14), h.arrow("w", 280, 170, 520, 170, "o", "work"), h.arrow("m", 520, 215, 280, 215, "g", "money")] },
      { cap: "Money moves by phone, shops sell online, farmers check prices, and offices work faster: ICT raises productivity everywhere.",
        els: [h.box("a", 180, 190, "mobile banking", "b", 190, 60, 18), h.box("b", 400, 190, "e-commerce", "b", 170, 60, 18), h.box("c", 610, 190, "e-agriculture", "b", 180, 60, 18)] },
      { cap: "Bangladesh builds the base: a National Data Centre, hi-tech parks, startups, QR-code payments and even locally made laptops.",
        els: [h.box("d1", 200, 150, "data centre", "o", 180, 56, 18), h.box("d2", 420, 150, "hi-tech parks", "o", 180, 56, 18), h.box("d3", 300, 250, "startups", "o", 160, 56, 18), h.box("d4", 520, 250, "QR payments", "o", 170, 56, 18)],
        ask: { q: "How does freelancing help the economy?", opts: ["It brings foreign currency and jobs", "It closes factories"], a: 0, why: "Skills are sold abroad from home." } }
    ] };
  }
};
