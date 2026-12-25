/* HSC Chapter 2: one short interactive video per topic, explained in everyday words. */
window.VIDEOS = {
  comm: function (h) {
    var parts = [["source", "b"], ["transmitter", "o"], ["medium", "y"], ["receiver", "o"], ["destination", "g"]];
    var chain = function (n) { var e = []; parts.forEach(function (p, i) { e.push(h.box("p" + i, 90 + i * 155, 190, p[0], i < n ? p[1] : "m", 130, 64, 18)); if (i) e.push(h.arrow("a" + i, 15 + i * 155, 190, 23 + i * 155, 190, i < n ? "n" : "m")); }); return e; };
    return { title: "Five parts of every message", scenes: [
      { cap: "Sending a letter needs a writer, a post box, a road, a post office and a reader. Data communication needs the same five parts.",
        els: chain(0) },
      { cap: "The <b>source</b> makes the message, for example your voice into a microphone. The <b>transmitter</b>, your phone, turns it into a signal.",
        els: chain(2) },
      { cap: "The signal travels through a <b>medium</b>: cable, fibre or radio waves. The <b>receiver</b> turns it back, and it reaches the <b>destination</b>.",
        els: chain(5) },
      { cap: "On the way, unwanted signals called <b>noise</b> can creep in, like crackle on a radio. Good systems detect and correct it.",
        els: chain(5).concat([h.box("nz", 400, 300, "noise ⚡", "r", 140, 50, 18)]),
        ask: { q: "In a phone call, the radio waves and cables are the…", opts: ["source", "medium", "destination"], a: 1, why: "The medium carries the signal." } }
    ] };
  },
  bw: function (h) {
    return { title: "Bandwidth: the width of the pipe", scenes: [
      { cap: "Think of data as water in a pipe. A thin pipe lets a little water through each second; a wide pipe lets much more.",
        els: [h.box("thin", 400, 130, "thin pipe: 1 Mbps", "b", 300, 30, 16), h.box("wide", 400, 250, "wide pipe: 100 Mbps", "b", 460, 90, 22)] },
      { cap: "<b>Bandwidth</b> is how many bits pass each second: bps, kbps (thousand), Mbps (million), Gbps (billion).",
        els: [h.box("a", 160, 190, "bps", "m", 120, 60, 22), h.box("b", 320, 190, "kbps", "b", 120, 60, 22), h.box("c", 480, 190, "Mbps", "o", 120, 60, 22), h.box("d", 640, 190, "Gbps", "g", 120, 60, 22)] },
      { cap: "Careful: file sizes are in <b>bytes</b>, and 1 byte = 8 bits. A 20 Mbps line downloads about 2.5 megabytes each second.",
        els: [h.box("x", 400, 190, "20 Mbps ÷ 8 = 2.5 MBps", "y", 380, 80, 24)],
        ask: { q: "How many bits are in one byte?", opts: ["4", "8", "10"], a: 1, why: "So MBps = 8 × Mbps." } }
    ] };
  },
  method: function (h) {
    var bits = "10110010".split("");
    return { title: "Parallel and serial transmission", scenes: [
      { cap: "<b>Parallel</b>: eight lanes side by side, eight bits travel together. Fast, but only for short distances, like inside a computer.",
        els: bits.map(function (b, i) { return h.box("b" + i, 400, 60 + i * 36, b, "b", 40, 30, 16); }).concat([h.txt("t", 600, 190, "8 wires", "n", 20)]) },
      { cap: "<b>Serial</b>: one lane, bits one after another. Cheaper and reliable over long distances. USB is serial.",
        els: bits.map(function (b, i) { return h.box("b" + i, 160 + i * 66, 190, b, "o", 56, 44, 18); }).concat([h.txt("t", 400, 280, "1 wire", "n", 20)]) },
      { cap: "Serial comes in three kinds. <b>Asynchronous</b>: one character at a time with a start and stop bit, like typing. <b>Synchronous</b>: big blocks in a steady stream. <b>Isochronous</b>: steady timing for live audio and video.",
        els: [h.box("a", 160, 190, "asynchronous", "b", 200, 64, 18), h.box("s", 400, 190, "synchronous", "o", 200, 64, 18), h.box("i", 640, 190, "isochronous", "g", 200, 64, 18)],
        ask: { q: "A keyboard sends data using…", opts: ["asynchronous", "synchronous", "parallel"], a: 0, why: "Each key press is one character with start and stop bits." } }
    ] };
  },
  mode: function (h) {
    var pair = function (lab, a, b, c) { return [h.box("A", 180, 190, "A", "b", 90, 70, 26), h.box("B", 620, 190, "B", "b", 90, 70, 26), h.txt("m", 400, 110, lab, c, 26, null, 800)].concat(a ? [h.arrow("ab", 235, 175, 565, 175, "o")] : []).concat(b ? [h.arrow("ba", 565, 210, 235, 210, "g")] : []); };
    return { title: "Simplex, half duplex and full duplex", scenes: [
      { cap: "<b>Simplex</b>: one way only. The radio talks to you; you cannot talk back. A keyboard only sends to the computer.",
        els: pair("simplex", true, false, "o") },
      { cap: "<b>Half duplex</b>: both can talk, but one at a time, like a walkie-talkie: 'Over!'",
        els: pair("half duplex (one at a time)", true, false, "b") },
      { cap: "<b>Full duplex</b>: both talk at the same time, like a phone call.",
        els: pair("full duplex", true, true, "g") },
      { cap: "By receivers: <b>unicast</b> to one person, <b>broadcast</b> to everyone (TV), <b>multicast</b> to a chosen group (group chat).",
        els: [h.box("u", 160, 190, "unicast: 1 → 1", "b", 200, 64, 18), h.box("b", 400, 190, "broadcast: 1 → all", "o", 220, 64, 18), h.box("m", 640, 190, "multicast: 1 → group", "g", 220, 64, 18)],
        ask: { q: "A walkie-talkie uses…", opts: ["simplex", "half duplex", "full duplex"], a: 1, why: "Both can speak, but not at the same time." } }
    ] };
  },
  wired: function (h) {
    return { title: "Cables: copper and glass", scenes: [
      { cap: "<b>Twisted pair</b>: copper wires twisted in pairs so they cancel interference. Cheap, up to about 100 metres. The usual office and school cable.",
        els: [h.box("tp", 400, 190, "twisted pair (UTP / STP)", "b", 360, 70, 22)] },
      { cap: "<b>Coaxial</b>: a copper centre, insulation, a metal mesh shield and an outer jacket, all around one axis. Used for cable TV.",
        els: [{ id: "c4", k: "dot", x: 400, y: 190, r: 100, c: "m" }, { id: "c3", k: "dot", x: 400, y: 190, r: 78, c: "n" }, { id: "c2", k: "dot", x: 400, y: 190, r: 52, c: "y" }, h.dot("c1", 400, 190, "copper", "o", 24, 13)] },
      { cap: "<b>Optical fibre</b>: light inside a glass core. The cladding around it bends light back in, so it bounces along for kilometres. Huge bandwidth, no electrical noise.",
        els: [h.box("clad", 400, 190, "", "b", 600, 110), h.box("core", 400, 190, "", "y", 600, 44), h.line("r1", 110, 175, 230, 205, "o"), h.line("r2", 230, 205, 350, 175, "o"), h.line("r3", 350, 175, 470, 205, "o"), h.line("r4", 470, 205, 590, 175, "o"), h.line("r5", 590, 175, 690, 200, "o"), h.txt("t", 400, 290, "light bounces inside the core", "n", 18)] },
      { cap: "<b>Single-mode</b> fibre has a tiny core and one light path, for long distances. <b>Multi-mode</b> has a wider core and many paths, for short distances.",
        els: [h.box("s", 260, 190, "single-mode: long", "g", 240, 70, 20), h.box("m", 560, 190, "multi-mode: short", "b", 240, 70, 20)],
        ask: { q: "Which cable is not affected by electrical noise?", opts: ["Twisted pair", "Coaxial", "Optical fibre"], a: 2, why: "It carries light, not electricity." } }
    ] };
  },
  wireless: function (h) {
    return { title: "Wireless: invisible waves", scenes: [
      { cap: "<b>Radio waves</b> spread in all directions and pass through walls, like sound across a field. Good for broadcasting.",
        els: [h.dot("t", 400, 190, "tower", "o", 30, 14), { id: "w1", k: "dot", x: 400, y: 190, r: 70, c: "b", o: .35 }, { id: "w2", k: "dot", x: 400, y: 190, r: 120, c: "b", o: .2 }] },
      { cap: "<b>Microwaves</b> travel in a straight line, like a torch beam, so towers must see each other: <b>line of sight</b>. On the ground, towers stand every 40 to 50 km.",
        els: [h.box("t1", 160, 230, "tower", "b", 90, 120, 18), h.box("t2", 640, 230, "tower", "b", 90, 120, 18), h.arrow("beam", 210, 180, 590, 180, "o", "straight beam")] },
      { cap: "To cross oceans and mountains, microwaves go up to a <b>satellite</b> 36,000 km high and back down. <b>Infrared</b> is the short beam of a TV remote.",
        els: [h.dot("s", 400, 70, "satellite", "y", 32, 13), h.box("a", 200, 300, "Dhaka", "b", 120, 50, 18), h.box("b", 600, 300, "London", "b", 120, 50, 18), h.line("u", 200, 275, 380, 95, "o"), h.line("d", 420, 95, 600, 275, "o")],
        ask: { q: "Which waves need line of sight?", opts: ["Radio", "Microwave"], a: 1, why: "They travel in straight lines." } }
    ] };
  },
  wtech: function (h) {
    return { title: "Bluetooth, Wi-Fi and WiMAX", scenes: [
      { cap: "<b>Bluetooth</b> links things on your desk, a few metres away: earbuds, mouse, phone. Up to 8 devices form a <b>piconet</b>.",
        els: [h.dot("ph", 400, 190, "phone", "b", 34, 14), h.dot("e", 260, 120, "earbuds", "g", 30, 12), h.dot("m", 540, 120, "mouse", "g", 30, 12), h.dot("w", 400, 310, "watch", "g", 30, 12), { id: "r", k: "dot", x: 400, y: 190, r: 150, c: "b", o: .15 }] },
      { cap: "<b>Wi-Fi</b> covers a home or campus, tens to hundreds of metres: a wireless LAN. No licence needed, but protect it with a password.",
        els: [h.box("rt", 400, 190, "Wi-Fi router", "o", 160, 60, 20), { id: "r", k: "dot", x: 400, y: 190, r: 170, c: "o", o: .12 }] },
      { cap: "<b>WiMAX</b> can cover a whole town, 10 to 50 km, from one tower: a wireless MAN.",
        els: [h.box("rt", 400, 190, "WiMAX tower", "g", 170, 60, 20), { id: "r", k: "dot", x: 400, y: 190, r: 190, c: "g", o: .12 }],
        ask: { q: "Which covers the largest area?", opts: ["Bluetooth", "Wi-Fi", "WiMAX"], a: 2, why: "Up to about 50 km." } }
    ] };
  },
  mobile: function (h) {
    var hex = []; for (var i = 0; i < 5; i++) hex.push(h.dot("c" + i, 160 + i * 120, 190, "cell", "b", 60, 14));
    return { title: "Mobile networks and the five generations", scenes: [
      { cap: "The country is divided into small areas called <b>cells</b>, each with a tower. As you travel, your call is handed from tower to tower, like a relay race.",
        els: hex.concat([h.dot("you", 160, 190, "you", "o", 18, 12)]) },
      { cap: "Watch: you move, and the next tower takes over without dropping the call.",
        els: hex.concat([h.dot("you", 520, 190, "you", "o", 18, 12)]) },
      { cap: "1G: voice only, analog. 2G: digital calls and SMS. 3G: video calls, mobile internet. 4G: fast HD video. 5G: very fast with almost no delay, for IoT.",
        els: ["1G voice", "2G SMS", "3G video call", "4G HD", "5G IoT"].map(function (t, i) { return h.box("g" + i, 110 + i * 145, 190, t, ["m", "b", "b", "o", "g"][i], 130, 64, 18); }),
        ask: { q: "Which generation brought SMS?", opts: ["1G", "2G", "4G"], a: 1, why: "2G was the first digital generation." } }
    ] };
  },
  net: function (h) {
    var sizes = [["PAN", 50, "you"], ["LAN", 90, "building"], ["CAN", 125, "campus"], ["MAN", 160, "city"], ["WAN", 190, "world"]];
    return { title: "Networks: small to world-wide", scenes: [
      { cap: "A network is computers holding hands so they can share: one printer for a whole office, one internet line for a whole house.",
        els: [h.box("p", 400, 110, "shared printer", "o", 200, 56, 18), h.dot("a", 240, 260, "PC", "b", 30, 13), h.dot("b", 400, 280, "PC", "b", 30, 13), h.dot("c", 560, 260, "PC", "b", 30, 13), h.line("l1", 260, 240, 380, 138, "n"), h.line("l2", 400, 250, 400, 138, "n"), h.line("l3", 540, 240, 420, 138, "n")] },
      { cap: "By size: <b>PAN</b> around you, <b>LAN</b> a building, <b>CAN</b> a campus, <b>MAN</b> a city, <b>WAN</b> the world. The internet is the biggest WAN.",
        els: sizes.slice().reverse().map(function (s, i) { return { id: "z" + s[0], k: "dot", x: 400, y: 200, r: s[1], c: ["g", "y", "o", "b", "n"][i], t: "", o: .9 }; }).concat(sizes.map(function (s, i) { return h.txt("t" + i, 400, 200 - s[1] + 17, s[0] + (i ? "" : ""), "n", 15, null, 800); })) },
      { cap: "<b>Peer-to-peer</b>: all computers equal. <b>Client-server</b>: one powerful server serves many clients, like a teacher answering students.",
        els: [h.box("pp", 230, 190, "peer-to-peer", "b", 220, 70, 20), h.box("cs", 560, 190, "client-server", "o", 220, 70, 20)],
        ask: { q: "A network covering a whole city is a…", opts: ["LAN", "MAN", "PAN"], a: 1, why: "Metropolitan area network." } }
    ] };
  },
  dev: function (h) {
    return { title: "Network devices: the traffic system", scenes: [
      { cap: "A <b>hub</b> shouts every message to all computers, like a loudspeaker. A <b>switch</b> delivers each message only to the right computer, like a postman.",
        els: [h.box("hub", 230, 190, "hub: tells everyone", "m", 240, 70, 20), h.box("sw", 560, 190, "switch: right door", "g", 240, 70, 20)] },
      { cap: "A <b>router</b> joins different networks and finds the best route, like a traffic police at a big crossing. A <b>gateway</b> joins networks that speak different 'languages'.",
        els: [h.box("r", 260, 190, "router: best route", "o", 240, 70, 20), h.box("g", 560, 190, "gateway: translator", "b", 240, 70, 20)] },
      { cap: "A <b>modem</b> changes digital signals to analog and back for phone lines. A <b>repeater</b> boosts weak signals. A <b>NIC</b> connects a computer to the network.",
        els: [h.box("m", 160, 190, "modem", "y", 160, 60, 20), h.box("rp", 400, 190, "repeater", "y", 160, 60, 20), h.box("n", 640, 190, "NIC", "y", 160, 60, 20)],
        ask: { q: "Which device sends data only to the computer it is meant for?", opts: ["Hub", "Switch", "Repeater"], a: 1, why: "It uses each computer's MAC address." } }
    ] };
  },
  topo: function (h) {
    var ring = []; for (var i = 0; i < 6; i++) { var a = -Math.PI / 2 + i * Math.PI / 3; ring.push([400 + 120 * Math.cos(a), 190 + 120 * Math.sin(a)]); }
    var nodes = function (c) { return ring.map(function (p, i) { return h.dot("n" + i, p[0], p[1], String.fromCharCode(65 + i), c || "b", 22, 15); }); };
    var mesh = function () { var e = [], k = 0; for (var i = 0; i < 6; i++) for (var j = i + 1; j < 6; j++) e.push(h.line("l" + (k++), ring[i][0], ring[i][1], ring[j][0], ring[j][1], "n")); return e; };
    return { title: "Topologies: the shape of a network", scenes: [
      { cap: "<b>Bus</b>: everyone on one road, the backbone. Cheap, but if the road breaks, everything stops.",
        els: [h.line("bb", 120, 190, 680, 190, "b")].concat(ring.map(function (p, i) { return h.dot("n" + i, 150 + i * 100, i % 2 ? 260 : 120, String.fromCharCode(65 + i), "b", 22, 15); })).concat(ring.map(function (p, i) { return h.line("d" + i, 150 + i * 100, i % 2 ? 238 : 142, 150 + i * 100, 190, "n"); })) },
      { cap: "<b>Ring</b>: each joined to the next in a circle. No central server, but one failure can break the ring.",
        els: ring.map(function (p, i) { var q = ring[(i + 1) % 6]; return h.line("l" + i, p[0], p[1], q[0], q[1], "n"); }).concat(nodes()) },
      { cap: "<b>Star</b>: every computer has its own cable to a central switch. One computer failing does not affect the others, but if the switch fails, all stop.",
        els: ring.map(function (p, i) { return h.line("l" + i, p[0], p[1], 400, 190, "n"); }).concat(nodes()).concat([h.box("hub", 400, 190, "switch", "o", 80, 40, 15)]) },
      { cap: "<b>Mesh</b>: everyone joined to everyone. Very reliable, but costly: n computers need n(n−1)/2 cables. Six computers need 15!",
        els: mesh().concat(nodes("g")).concat([h.txt("f", 400, 360, "6 × 5 ÷ 2 = 15 cables", "o", 20, null, 800)]),
        ask: { q: "In which topology does one computer failing NOT affect the others?", opts: ["Ring", "Star", "Bus backbone"], a: 1, why: "Each computer has its own link to the switch." } }
    ] };
  },
  cloud: function (h) {
    return { title: "Cloud computing: power from the grid", scenes: [
      { cap: "You don't build a power plant at home; you use electricity from the grid and pay for what you use. <b>Cloud computing</b> does the same with computers.",
        els: [h.box("c", 400, 110, "cloud: servers on the internet", "y", 380, 70, 20), h.box("u1", 220, 280, "phone", "b", 120, 50, 18), h.box("u2", 400, 280, "laptop", "b", 120, 50, 18), h.box("u3", 580, 280, "office", "b", 120, 50, 18)] },
      { cap: "Three ways to rent: <b>IaaS</b> rents whole virtual computers, <b>PaaS</b> rents a ready workshop for building apps, <b>SaaS</b> rents finished apps like Google Drive.",
        els: [h.box("i", 160, 190, "IaaS: machines", "b", 200, 70, 20), h.box("p", 400, 190, "PaaS: platform", "o", 200, 70, 20), h.box("s", 640, 190, "SaaS: apps", "g", 200, 70, 20)] },
      { cap: "Benefits: grow or shrink any time, pay as you go, no maintenance. Risks: you don't know where your data is kept, so privacy and security matter.",
        els: [h.box("g", 260, 190, "flexible, pay as you go", "g", 280, 70, 20), h.box("r", 560, 190, "privacy, security", "r", 240, 70, 20)],
        ask: { q: "Google Drive is an example of…", opts: ["IaaS", "PaaS", "SaaS"], a: 2, why: "You use finished software over the internet." } }
    ] };
  }
};
