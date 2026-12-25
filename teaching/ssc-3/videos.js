/* SSC Chapter 3: one short interactive video per topic, explained in everyday words. */
window.VIDEOS = {

  net: function (h) {
    var pos = [[150, 110], [300, 80], [480, 100], [650, 130], [180, 280], [380, 300], [560, 290], [690, 260], [400, 190]];
    var nodes = pos.map(function (p, i) { return h.dot("c" + i, p[0], p[1], i === 8 ? "you" : "PC", i === 8 ? "o" : "b", 26, 13); });
    var links = [[8, 0], [8, 1], [8, 2], [8, 5], [0, 4], [2, 3], [3, 7], [5, 6], [6, 7], [1, 2], [4, 5]];
    return { title: "The internet: roads between computers", scenes: [
      { cap: "Imagine millions of computers all over the world, each in its own house.",
        els: nodes },
      { cap: "Now join them with roads: cables under the sea, wires along the street, and invisible radio waves. This giant road network is the <b>internet</b>.",
        els: links.map(function (l, i) { return h.line("l" + i, pos[l[0]][0], pos[l[0]][1], pos[l[1]][0], pos[l[1]][1], "o"); }).concat(nodes) },
      { cap: "On these roads travel messages, pictures, songs and videos. Websites, e-mail and video calls are <b>services</b> that use the roads.",
        els: links.map(function (l, i) { return h.line("l" + i, pos[l[0]][0], pos[l[0]][1], pos[l[1]][0], pos[l[1]][1], "o"); }).concat(nodes).concat([h.box("m", 400, 370, "web · e-mail · video calls", "g", 320, 40, 18)]),
        ask: { q: "The internet is best described as…", opts: ["one big computer", "a network joining computers worldwide", "a website"], a: 1, why: "It connects computers and devices across the world." } }
    ] };
  },

  content: function (h) {
    return { title: "Digital content: four kinds", scenes: [
      { cap: "Anything a computer keeps as 0s and 1s is <b>digital content</b>. A letter, a photo, a song or a film: inside the computer they are all just files.",
        els: [h.box("f", 400, 190, "0101 1100 1010 …", "d", 360, 80, 26)] },
      { cap: "There are four kinds: <b>text</b> like blogs and news, <b>images</b> like photos and infographics, <b>audio</b> like songs and talks, and <b>video</b>.",
        els: [h.box("a", 160, 190, "text", "b", 150, 80, 24), h.box("b", 320, 190, "image", "o", 150, 80, 24), h.box("c", 480, 190, "audio", "g", 150, 80, 24), h.box("d", 640, 190, "video", "r", 150, 80, 24)] },
      { cap: "Video is growing fastest, because nearly every phone can record it. Watching a video while it arrives, like a live match, is called <b>streaming</b>.",
        els: [h.box("a", 160, 190, "text", "m", 150, 80, 24), h.box("b", 320, 190, "image", "m", 150, 80, 24), h.box("c", 480, 190, "audio", "m", 150, 80, 24), h.box("d", 640, 190, "video", "r", 170, 100, 28), h.txt("s", 640, 290, "streaming", "r", 22)],
        ask: { q: "A recorded radio talk is which kind of content?", opts: ["Text", "Audio", "Image"], a: 1, why: "It is sound." } }
    ] };
  },

  ebook: function (h) {
    var books = []; for (var i = 0; i < 12; i++) books.push(h.box("b" + i, 470 + (i % 6) * 45, 150 + Math.floor(i / 6) * 70, "", "y", 36, 56));
    return { title: "E-books: a library in your pocket", scenes: [
      { cap: "A shelf of printed books is heavy and needs space. An <b>e-book</b> is a book you read on a screen.",
        els: books.concat([h.box("ph", 200, 190, "phone", "b", 120, 170, 22)]) },
      { cap: "Hundreds of them fit in one phone. You can download one in a minute, search any word, and carry them everywhere.",
        els: books.map(function (b, i) { return h.box("b" + i, 200, 190, "", "y", 20, 30); }).concat([h.box("ph", 200, 190, "phone", "b", 120, 170, 22), h.txt("t", 520, 190, "hundreds in one phone", "o", 24)]) },
      { cap: "E-books come in different kinds: a <b>PDF</b> copy of the printed book, <b>EPUB</b> books that fit any screen, web books in <b>HTML</b>, and smart e-books with sound, video and quizzes.",
        els: [h.box("p", 160, 190, "PDF", "b", 140, 70, 24), h.box("e", 320, 190, "EPUB", "b", 140, 70, 24), h.box("w", 480, 190, "HTML", "b", 140, 70, 24), h.box("s", 640, 190, "smart", "o", 140, 70, 24)],
        ask: { q: "An exact copy of a printed book is usually a…", opts: ["PDF", "MP3", "EPUB"], a: 0, why: "PDF keeps the printed page layout." } }
    ] };
  },

  edu: function (h) {
    return { title: "The internet in education", scenes: [
      { cap: "With a phone and the internet, a student holds a library, a teacher and a laboratory in one hand.",
        els: [h.box("ph", 400, 190, "phone + internet", "b", 220, 90, 22), h.box("a", 160, 100, "library", "g", 140, 50, 20), h.box("b", 640, 100, "teacher", "g", 140, 50, 20), h.box("c", 400, 320, "laboratory", "g", 160, 50, 20)] },
      { cap: "But there are problems: a small screen, slow or costly internet in some places, and not enough lessons in Bangla.",
        els: [h.box("p1", 200, 190, "small screen", "r", 180, 60, 20), h.box("p2", 400, 190, "slow internet", "r", 180, 60, 20), h.box("p3", 600, 190, "little Bangla", "r", 180, 60, 20)] },
      { cap: "And a device alone does not teach. What matters is <b>how</b> the student uses it: searching for answers and watching lessons, not only playing games.",
        els: [h.box("g", 400, 190, "how you use it matters", "o", 340, 80, 24)],
        ask: { q: "What matters most for learning with the internet?", opts: ["The price of the phone", "How the student uses it", "The colour of the screen"], a: 1, why: "Good use turns the internet into a teacher." } }
    ] };
  },

  subject: function (h) {
    return { title: "The internet and my school subjects", scenes: [
      { cap: "Lost your textbook? All NCTB textbooks are on the internet. You can download a new copy in minutes.",
        els: [h.box("n", 260, 190, "NCTB website", "b", 200, 70, 22), h.arrow("a", 365, 190, 455, 190, "g", "download"), h.box("b", 560, 190, "textbook", "g", 170, 70, 22)] },
      { cap: "Volunteers have recorded textbooks as <b>audio books</b>, so students who cannot see can listen and learn.",
        els: [h.box("a", 400, 190, "audio textbooks", "o", 260, 80, 24)] },
      { cap: "You can join online science and maths clubs and take part in olympiads. But the internet only lights the lamp; you still have to walk the road.",
        els: [h.box("c1", 260, 170, "online clubs", "g", 200, 60, 22), h.box("c2", 540, 170, "olympiads", "g", 200, 60, 22), h.txt("t", 400, 280, "you still have to walk", "n", 22)],
        ask: { q: "How can blind students use textbooks?", opts: ["Audio versions", "Bigger paper", "They cannot"], a: 0, why: "Volunteers have recorded spoken versions of the books." } }
    ] };
  },

  web: function (h) {
    var pages = function (c) { var e = []; for (var i = 0; i < 4; i++) e.push(h.box("p" + i, 330 + i * 18, 160 + i * 18, i === 3 ? "page" : "", c, 110, 140, 20)); return e; };
    return { title: "Web page, website and web portal", scenes: [
      { cap: "A <b>web page</b> is one page you see in the browser. It is written in <b>HTML</b> and can have text, pictures, video and <b>links</b> to other pages.",
        els: [h.box("p3", 400, 190, "web page", "b", 150, 180, 22)] },
      { cap: "A <b>website</b> is a group of related pages kept together, like the pages of one book. Your school's website might have pages for notices, results and teachers.",
        els: pages("b").concat([h.txt("t", 400, 350, "website = many pages", "n", 22)]) },
      { cap: "A <b>web portal</b> is a big front door that leads to many services and websites. Bangladesh's national portal, bangladesh.gov.bd, leads to every government office.",
        els: [h.box("door", 400, 120, "web portal", "o", 220, 70, 24), h.box("s1", 160, 280, "health", "b", 130, 50, 18), h.box("s2", 320, 280, "education", "b", 130, 50, 18), h.box("s3", 480, 280, "land", "b", 130, 50, 18), h.box("s4", 640, 280, "passport", "b", 130, 50, 18),
          h.arrow("a1", 360, 160, 180, 252, "o"), h.arrow("a2", 390, 160, 330, 252, "o"), h.arrow("a3", 410, 160, 470, 252, "o"), h.arrow("a4", 440, 160, 620, 252, "o")],
        ask: { q: "bangladesh.gov.bd, which leads to all government offices, is a…", opts: ["web page", "web portal", "browser"], a: 1, why: "It gathers many services in one place." } }
    ] };
  },

  server: function (h) {
    return { title: "Web server and client: kitchen and customer", scenes: [
      { cap: "Think of a restaurant. The kitchen keeps the food and cooks orders. On the web, that kitchen is the <b>web server</b>: it stores the websites.",
        els: [h.box("s", 600, 190, "web server", "o", 180, 120, 24), h.txt("t", 600, 290, "the kitchen", "n", 18)] },
      { cap: "You are the customer. Your browser, the <b>web client</b>, places an order, called a <b>request</b>: please send me this page.",
        els: [h.box("c", 180, 190, "browser", "b", 160, 100, 24), h.box("s", 600, 190, "web server", "o", 180, 120, 24), h.arrow("rq", 265, 165, 505, 165, "b", "request")] },
      { cap: "The kitchen sends the dish back: the <b>response</b>, the page itself. They speak a common language called <b>HTTP</b>, or <b>HTTPS</b> when it is locked and secure.",
        els: [h.box("c", 180, 190, "browser", "b", 160, 100, 24), h.box("s", 600, 190, "web server", "o", 180, 120, 24), h.arrow("rq", 265, 165, 505, 165, "b", "request"), h.arrow("rs", 505, 220, 265, 220, "g", "response"), h.txt("p", 385, 310, "HTTP / HTTPS", "n", 22)] },
      { cap: "One kitchen can serve thousands of customers at the same time. That is why everyone can open the same website at once.",
        els: [h.box("s", 600, 190, "web server", "o", 180, 120, 24)].concat([0, 1, 2, 3].map(function (i) { return h.box("c" + i, 160, 80 + i * 75, "browser", "b", 130, 50, 18); }))
          .concat([0, 1, 2, 3].map(function (i) { return h.line("l" + i, 225, 80 + i * 75, 510, 190, "g"); })),
        ask: { q: "The browser's message asking for a page is called a…", opts: ["response", "request", "server"], a: 1, why: "The server's reply is the response." } }
    ] };
  },

  load: function (h) {
    return { title: "Downloading and uploading", scenes: [
      { cap: "Think of the internet as a cloud above you. <b>Downloading</b> brings something <b>down</b> from it into your phone, like saving a textbook or an admit card.",
        els: [h.box("cl", 400, 90, "internet (server)", "b", 260, 70, 22), h.box("ph", 400, 300, "your device", "g", 220, 70, 22), h.arrow("d", 400, 128, 400, 262, "g", "download")] },
      { cap: "<b>Uploading</b> sends something <b>up</b> from your device: attaching a photo to a form or posting a video.",
        els: [h.box("cl", 400, 90, "internet (server)", "b", 260, 70, 22), h.box("ph", 400, 300, "your device", "g", 220, 70, 22), h.arrow("u", 400, 262, 400, 128, "o", "upload")],
        ask: { q: "Posting a photo on a social site is…", opts: ["downloading", "uploading"], a: 1, why: "It goes from your device up to the server." } }
    ] };
  },

  browser: function (h) {
    return { title: "Browsers and web addresses", scenes: [
      { cap: "A <b>browser</b> is the window through which you look at the web: Chrome, Firefox, Edge, Safari and Opera are browsers.",
        els: [h.box("w", 400, 190, "browser window", "b", 420, 200, 26)] },
      { cap: "Every page has an address, the <b>URL</b>, like the address on an envelope. It has three parts.",
        els: [h.box("u", 400, 160, "https://www.google.com/maps", "n", 520, 70, 26)] },
      { cap: "<b>https://</b> is the protocol, the rule for fetching it. <b>www.google.com</b> is the host, the house to visit. <b>/maps</b> is the path, the room inside.",
        els: [h.box("p1", 175, 160, "https://", "b", 140, 60, 22), h.box("p2", 395, 160, "www.google.com", "o", 260, 60, 22), h.box("p3", 610, 160, "/maps", "g", 130, 60, 22),
          h.txt("l1", 175, 230, "protocol", "b", 18), h.txt("l2", 395, 230, "host name", "o", 18), h.txt("l3", 610, 230, "path", "g", 18)] },
      { cap: "Handy buttons: <b>Bookmark</b> saves a page to return to, <b>Reload</b> fetches the newest version, <b>Stop</b> halts a slow page. A <b>search engine</b> like Google finds pages for you.",
        els: [h.box("b1", 160, 190, "bookmark", "b", 160, 60, 20), h.box("b2", 330, 190, "reload", "b", 140, 60, 20), h.box("b3", 480, 190, "stop", "b", 120, 60, 20), h.box("b4", 650, 190, "search engine", "o", 180, 60, 20)],
        ask: { q: "In https://www.google.com/maps, what is www.google.com?", opts: ["the protocol", "the host name", "the path"], a: 1, why: "It names the website (the computer) to ask." } }
    ] };
  }
};
