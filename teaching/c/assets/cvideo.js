/* Two players for the C lessons.
   Story: everyday objects standing in 5 x 2 places, moved step by step, ending with something to tap.
   Program: a recorded run of a real C program, one line at a time. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg", INK = "#16202e", all = [], calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function el(n, at, p) { var e = document.createElementNS(NS, n); for (var k in at) e.setAttribute(k, at[k]); if (p) p.appendChild(e); return e; }
  function h(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function lang() { return document.body.dataset.lang || "both"; }
  function k() { return lang() === "en" ? 0 : 1; }
  function spot(s) { return { x: 40 + (+s[0] - 1) * 80, y: s[1] === "a" ? 90 : 190 }; }
  function fit(t, max, size) { var s = size; t.style.fontSize = s + "px"; while (s > 7 && t.getComputedTextLength() > max) { s -= .5; t.style.fontSize = s + "px"; } }
  /* reading aloud */
  function voice(l) { var v = window.speechSynthesis ? speechSynthesis.getVoices() : []; return v.filter(function (x) { return x.lang.toLowerCase().indexOf(l) === 0; })[0]; }
  function hush() { if (window.speechSynthesis) speechSynthesis.cancel(); }
  function speak(c, done) {
    var bn = lang() !== "en" && voice("bn"), v = bn || voice("en"); hush();
    var u = new SpeechSynthesisUtterance(bn ? c[1] : c[0]); if (v) u.voice = v; u.lang = bn ? bn.lang : "en-US"; u.rate = .9; u.onend = done; u.onerror = done; speechSynthesis.speak(u);
  }
  function bar(box, name) {
    box.innerHTML = '<div class="v-top"><span class="v-tag">' + name + '</span><span class="v-n"></span></div><div class="v-body"></div><div class="v-cap" aria-live="polite"><p class="for-bn" lang="bn"></p><p class="for-en"></p></div>' +
      '<div class="v-bar"><button type="button" class="v-prev" aria-label="Back">◀</button><button type="button" class="v-play">Play</button><button type="button" class="v-next" aria-label="Next">▶</button><input type="range" class="v-seek" min="0" value="0" aria-label="Step"><button type="button" class="v-voice" aria-pressed="false" aria-label="Read aloud">🔊</button></div>';
    if (!window.speechSynthesis) box.querySelector(".v-voice").hidden = true;
  }
  /* shared controls: self.total steps, self.draw(i, animate) shows step i, self.wait(i) = ms, self.cap(i) = [en, bn] */
  function control(self, box) {
    var q = function (s) { return box.querySelector(s); }, seek = q(".v-seek"), play = q(".v-play"), vb = q(".v-voice"), timer;
    self.i = 0; self.on = false; self.aloud = false; seek.max = self.total - 1;
    self.caption = function (c) { q(".v-cap .for-en").textContent = c[0]; q(".v-cap .for-bn").textContent = c[1]; };
    function label() { var on = lang() === "en"; play.textContent = self.on ? (on ? "Pause" : "থামাও") : self.i >= self.total - 1 && self.seen ? (on ? "Again" : "আবার") : (on ? "Play" : "চালাও"); box.classList.toggle("playing", self.on); }
    self.stop = function () { clearTimeout(timer); if (self.on) hush(); self.on = false; label(); };
    self.go = function (i, anim) {
      clearTimeout(timer); self.i = i; self.seen = self.seen || i > 0; seek.value = i; q(".v-n").textContent = (i + 1) + " / " + self.total;
      var c = self.cap(i); self.caption(c); self.draw(i, anim); label();
      if (!self.on) { if (self.aloud) speak(c); return; }
      var next = function () { if (!self.on) return; if (self.i < self.total - 1) self.go(self.i + 1, true); else self.stop(); };
      if (self.aloud) speak(c, function () { timer = setTimeout(next, 500); }); else timer = setTimeout(next, self.wait(i));
    };
    self.start = function () { all.forEach(function (p) { if (p !== self) p.stop(); }); self.on = true; self.go(self.i >= self.total - 1 ? 0 : self.i + (self.seen ? 1 : 0), true); };
    play.onclick = function () { if (self.on) self.stop(); else self.start(); };
    q(".v-prev").onclick = function () { self.stop(); self.go(Math.max(0, self.i - 1)); };
    q(".v-next").onclick = function () { self.stop(); self.go(self.i >= self.total - 1 ? 0 : self.i + 1, true); };
    seek.oninput = function () { self.stop(); self.go(+seek.value); };
    vb.onclick = function () { self.aloud = !self.aloud; vb.setAttribute("aria-pressed", String(self.aloud)); if (self.aloud) speak(self.cap(self.i)); else hush(); };
    self.relabel = function () { label(); if (self.words) self.words(); };
    all.push(self);
  }

  function Story(box, S) {
    var self = this, svg = el("svg", { viewBox: "0 0 400 250", role: "group", "aria-label": "Animated story" }), nodes = {}, names = [], links = [];
    bar(box, 'Story · <span lang="bn">গল্প</span>');
    var body = box.querySelector(".v-body"); body.className = "v-body v-stage"; body.appendChild(svg);
    el("rect", { width: 400, height: 250, fill: "#eaf3f9" }, svg); el("rect", { y: 146, width: 400, height: 104, fill: "#f3ecdc" }, svg);
    var mk = el("marker", { id: "ar" + all.length, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto" }, el("defs", {}, svg)); el("path", { d: "M0 0L10 5 0 10z", fill: "#d9673a" }, mk);
    Object.keys(S.a).forEach(function (id) {
      var d = S.a[id], g = el("g", { "class": "actor", "data-id": id }, svg), ic = el("g", {}, g); ic.innerHTML = window.ICONS[d.i]({ c: d.c, off: d.off });
      nodes[id] = { g: g, ic: ic, d: d };
      nodes[id].v = el("text", { "class": "val", y: { tin: 12, sign: -13, folder: 12, tv: 3, laptop: 0, phone: 4 }[d.i] || 6, "text-anchor": "middle", fill: d.i === "sign" || d.i === "book" || d.i === "door" || d.i === "tab" ? "#fff" : INK }, g);
      if (d.l) { nodes[id].t = el("text", { "class": "lab", y: 48, "text-anchor": "middle", fill: INK }, g); names.push(id); }
    });
    Object.keys(nodes).forEach(function (id) { var g = nodes[id].g; g.insertBefore(el("rect", { x: -38, y: -40, width: 76, height: 94, rx: 8, "class": "pad" }), g.firstChild); });
    var arrows = el("g", {}), bub = el("g", { "class": "bub" }, svg), tail = el("path", { d: "M-7 12l7 11 7-11z" }, bub), br = el("rect", { y: -14, height: 28, rx: 9 }, bub), bt = el("text", { y: 5, "text-anchor": "middle" }, bub);
    svg.insertBefore(arrows, nodes[Object.keys(nodes)[0]].g);
    // every step's full picture
    var st = { at: {}, on: {}, v: {}, link: [], say: null, hot: [] }, pics = [];
    Object.keys(S.a).forEach(function (id) { st.at[id] = S.a[id].at; st.on[id] = !S.a[id].hide; st.v[id] = S.a[id].v || ""; });
    function apply(s, acts) {
      var n = { at: Object.assign({}, s.at), on: Object.assign({}, s.on), v: Object.assign({}, s.v), link: s.link.slice(), say: null, hot: [] };
      acts.forEach(function (a) {
        if (a[0] === "mv") { n.at[a[1]] = a[2]; n.on[a[1]] = true; } else if (a[0] === "+") n.on[a[1]] = true; else if (a[0] === "-") n.on[a[1]] = false;
        else if (a[0] === "=") { n.v[a[1]] = a[2]; n.hot.push(a[1]); } else if (a[0] === "*") n.hot.push(a[1]); else if (a[0] === "say") n.say = [a[1], a[2]];
        else if (a[0] === "link") n.link.push([a[1], a[2]]); else if (a[0] === "cut") n.link = n.link.filter(function (l) { return !(l[0] === a[1] && l[1] === a[2]); });
      });
      return n;
    }
    S.s.forEach(function (x, i) { pics.push(apply(i ? pics[i - 1] : st, x.d)); });
    var last = pics[pics.length - 1]; pics.push(apply(last, []));
    this.total = S.s.length + 1; this.pics = pics; this.scene = S; this.svg = svg;
    this.words = function () {
      names.forEach(function (id) { var n = nodes[id]; n.t.textContent = n.d.l[k()]; fit(n.t, 77, 13); });
      if (self.cur) paint(self.cur, true);
    };
    function paint(s, now) {
      self.cur = s;
      Object.keys(nodes).forEach(function (id) {
        var n = nodes[id], p = spot(s.at[id]);
        if (!n.sc) { var b = n.ic.getBBox(); n.sc = Math.min(1.5, 66 / (b.width || 1), 66 / (b.height || 1)); n.cy = b.y + b.height / 2; n.cx = b.x + b.width / 2; n.ic.setAttribute("transform", "scale(" + n.sc + ") translate(" + (-n.cx) + " " + (-n.cy) + ")"); }
        n.g.style.transition = now ? "none" : ""; n.g.style.transform = "translate(" + p.x + "px," + p.y + "px)"; n.g.style.opacity = s.on[id] ? 1 : 0;
        n.g.style.pointerEvents = self.live && s.on[id] && S.t.o[id] ? "" : "none"; n.g.classList.toggle("hot", s.hot.indexOf(id) >= 0);
        n.v.textContent = s.v[id]; fit(n.v, { card: 58, cell: 58, tin: 38, sign: 56, board: 56 }[n.d.i] || 42, 19);
      });
      arrows.innerHTML = "";
      s.link.forEach(function (l) {
        var a = spot(s.at[l[0]]), b = spot(s.at[l[1]]), dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1, f = dx === 0 || dy === 0 ? 34 : 42;
        var up = dy === 0 && Math.abs(dx) > 90 ? -48 : 0;
        if (up) el("path", { d: "M" + a.x + " " + (a.y - 30) + "Q" + (a.x + dx / 2) + " " + (a.y - 30 + up) + " " + b.x + " " + (b.y - 32), "class": "ln", "marker-end": "url(#" + mk.id + ")" }, arrows);
        else if (dx === 0) el("path", { d: "M" + a.x + " " + (dy > 0 ? a.y + 50 : a.y - 34) + "V" + (dy > 0 ? b.y - 32 : b.y + 52), "class": "ln", "marker-end": "url(#" + mk.id + ")" }, arrows);
        else el("path", { d: "M" + (a.x + dx / d * f) + " " + (a.y + dy / d * f) + "L" + (b.x - dx / d * f) + " " + (b.y - dy / d * f), "class": "ln", "marker-end": "url(#" + mk.id + ")" }, arrows);
      });
      bub.style.opacity = s.say ? 1 : 0;
      if (s.say) {
        bt.textContent = s.say[1][k()]; fit(bt, 366, 14.5); var w = bt.getComputedTextLength() + 22, x = spot(s.at[s.say[0]]).x, cx = Math.max(w / 2 + 4, Math.min(396 - w / 2, x));
        br.setAttribute("x", -w / 2); br.setAttribute("width", w); tail.setAttribute("transform", "translate(" + Math.max(-w / 2 + 12, Math.min(w / 2 - 12, x - cx)) + " 0)"); bub.setAttribute("transform", "translate(" + cx + " 22)");
      }
    }
    this.cap = function (i) { return i < S.s.length ? [S.s[i].en, S.s[i].bn] : S.t.q; };
    this.wait = function (i) { var c = self.cap(i); return Math.max(3200, 1300 + c[k()].length * 62); };
    this.draw = function (i, anim) {
      self.live = i === self.total - 1;
      if (i > 0 && anim && !calm) { paint(Object.assign({}, pics[i - 1], { say: null, hot: [] }), true); svg.getBoundingClientRect(); requestAnimationFrame(function () { if (self.i === i) paint(pics[i], false); }); } else paint(pics[i], true);
      Object.keys(S.t.o).forEach(function (id) {
        var g = nodes[id].g; g.classList.remove("yes", "nope"); g.classList.toggle("tappable", self.live);
        if (self.live) { g.setAttribute("tabindex", 0); g.setAttribute("role", "button"); g.setAttribute("aria-label", (nodes[id].d.l || [id])[0]); } else ["tabindex", "role", "aria-label"].forEach(function (a) { g.removeAttribute(a); });
      });
    };
    this.pick = function (id) {
      if (!self.live) return; self.stop(); var o = S.t.o[id];
      Object.keys(S.t.o).forEach(function (x) { nodes[x].g.classList.remove("yes", "nope"); }); nodes[id].g.classList.add(o.ok ? "yes" : "nope");
      var c = [(o.ok ? "✓ " : "✗ ") + o.en, (o.ok ? "✓ " : "✗ ") + o.bn]; self.caption(c); if (self.aloud) speak([o.en, o.bn]);
    };
    control(this, box); this.go(0); this.words();
    Object.keys(S.t.o).forEach(function (id) {
      var g = nodes[id].g;
      g.addEventListener("click", function () { self.pick(id); }); g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); self.pick(id); } });
    });
  }

  var KW = /^(auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|int|long|register|return|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|while)$/;
  var JAVA = document.body.dataset.course === "java";
  if (JAVA) KW = /^(abstract|assert|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|enum|exports|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|module|native|new|package|private|protected|provides|public|record|requires|return|short|static|super|switch|synchronized|this|throw|throws|transient|try|uses|var|void|volatile|while|true|false|null)$/;
  function paintCode(src) {
    var out = "", m, re = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(^[ \t]*[#@][^\n]*?(?=\/\*|\/\/|$))|([A-Za-z_]\w*)|([\s\S])/gm;
    while ((m = re.exec(src))) {
      if (m[1]) out += m[1].split("\n").map(function (x) { return '<i class="c">' + h(x) + "</i>"; }).join("\n"); else if (m[2]) out += '<i class="s">' + h(m[2]) + "</i>";
      else if (m[3]) out += '<i class="p">' + h(m[3]) + "</i>"; else if (m[4]) out += KW.test(m[4]) ? '<i class="k">' + m[4] + "</i>" : m[4]; else out += h(m[5]);
    }
    return out.split("\n");
  }
  window.paintCode = paintCode;
  function flat(v) { return Array.isArray(v) ? "[" + v.slice(1).map(flat).join(" ") + "]" : v; }
  function Program(box, P) {
    var self = this; bar(box, 'Program, line by line · <span lang="bn">প্রোগ্রাম, লাইন ধরে</span>');
    var body = box.querySelector(".v-body"), L = paintCode(P.src);
    body.className = "v-body v-prog";
    body.innerHTML = '<div class="code" tabindex="0" role="region" aria-label="Program">' + L.map(function (x, i) { return '<div data-n="' + (i + 1) + '"><b>' + (i + 1) + "</b><span>" + (x || " ") + "</span></div>"; }).join("") + '</div><div class="side"><div class="mem"></div>' + (P.in ? '<div class="scr in"><small>Typed in · <span lang="bn">যা টাইপ করা হলো</span></small><pre>' + h(P.in) + "</pre></div>" : "") + '<div class="scr"><small>Screen · <span lang="bn">পর্দা</span></small><pre class="o"></pre></div></div>';
    var code = body.querySelector(".code"), mem = body.querySelector(".mem"), out = body.querySelector(".o"), rows = code.children;
    this.total = P.steps.length + 1;
    function vars(i) { var m = {}; if (i >= 0 && i < P.steps.length) P.steps[i].f.forEach(function (f, d) { f[1].forEach(function (v) { m[(f[0] === "heap" || f[0] === "global" ? f[0] : d + f[0]) + "/" + v[0]] = flat(v[1]); }); }); return m; }
    this.cap = function (i) {
      if (i >= P.steps.length) return [P.end ? "The program has finished." : "We stop recording here. The program runs on in the same way.", P.end ? "প্রোগ্রাম শেষ।" : "এখানে রেকর্ডিং থামল। বাকিটা একইভাবে চলে।"];
      var s = P.steps[i], a = vars(i - 1), b = vars(i), en = [], bn = [], key;
      if (i) {
        var was = P.steps[i - 1].f.filter(function (f) { return f[0].slice(-2) === "()"; }), is = s.f.filter(function (f) { return f[0].slice(-2) === "()"; });
        if (is.length > was.length) { en.push("We go into " + is[is.length - 1][0] + "."); bn.push(is[is.length - 1][0] + (JAVA ? " মেথডে ঢুকলাম।" : " ফাংশনে ঢুকলাম।")); }
        if (is.length < was.length) { en.push("Back in " + is[is.length - 1][0] + "."); bn.push("ফিরে এলাম " + is[is.length - 1][0] + (JAVA ? " মেথডে।" : " ফাংশনে।")); }
        for (key in b) if (b[key] !== a[key] && b[key] !== "?" && en.length < 3) { var n = key.split("/")[1]; if (b[key].length < 34) { en.push(n + " is now " + b[key] + "."); bn.push(n + " এখন " + b[key] + "।"); } else { en.push(n + " changed."); bn.push(n + " বদলেছে।"); } }
        if (s.o !== P.steps[i - 1].o) { en.push("Something appeared on the screen."); bn.push("পর্দায় লেখা এলো।"); }
      }
      en.push((i ? "Next is" : "We start at") + " line " + s.l + "."); bn.push((i ? "এবার " : "শুরু ") + s.l + " নম্বর লাইন" + (i ? "।" : " থেকে।"));
      return [en.join(" "), bn.join(" ")];
    };
    this.wait = function (i) { return 1500 + self.cap(i)[0].length * 26; };
    this.draw = function (i) {
      var end = i >= P.steps.length, s = P.steps[Math.min(i, P.steps.length - 1)], a = vars(i - 1), was = body.querySelector(".at"); if (was) was.classList.remove("at");
      if (!end) { var r = rows[s.l - 1]; r.classList.add("at"); if (r.offsetTop < code.scrollTop + 24 || r.offsetTop + r.offsetHeight > code.scrollTop + code.clientHeight - 24) code.scrollTop = r.offsetTop - code.clientHeight / 2; code.scrollLeft = 0; }
      mem.innerHTML = s.f.map(function (f, d) {
        var id = (f[0] === "heap" || f[0] === "global" ? f[0] : d + f[0]) + "/";
        var nm = JAVA && f[0] === "heap" ? 'Objects in memory · <span lang="bn">মেমরিতে অবজেক্ট</span>' : JAVA && f[0] === "global" ? 'Static, one for all · <span lang="bn">সবার জন্য একটাই</span>' : f[0] === "heap" ? 'Borrowed memory (heap) · <span lang="bn">ধার নেওয়া মেমরি</span>' : f[0] === "global" ? 'Shared by all (global) · <span lang="bn">সবার জন্য</span>' : f[0];
        return '<div class="fr"><small>' + nm + "</small>" + (f[1].length ? f[1].map(function (v) {
          var ch = !end && i > 0 && a[id + v[0]] !== flat(v[1]) ? " new" : "", x = v[1];
          var val = Array.isArray(x) ? '<span class="arr">' + x.slice(1).map(function (y, n) { return '<span class="ce"><em>' + n + "</em>" + h(flat(y)) + "</span>"; }).join("") + "</span>" : '<span class="va' + (x === "?" ? " un" : /^→/.test(x) ? " pt" : "") + '">' + h(x) + "</span>";
          return '<div class="var' + ch + '"><span class="nm">' + h(v[0]) + "</span>" + val + "</div>";
        }).join("") : '<div class="none">–</div>') + "</div>";
      }).join("");
      out.textContent = (end && P.end ? P.out : s.o) || " ";
    };
    control(this, box); this.go(0);
  }
  /* start each player only when it comes near the screen */
  function boot() {
    var D = window.LESSONS || {}, make = function (b) { if (b.dataset.ready) return; b.dataset.ready = 1; var d = D[b.dataset.id]; b.player = b.dataset.kind === "story" ? new Story(b, d.story) : new Program(b, d.prog); };
    var boxes = [].slice.call(document.querySelectorAll(".cv")); window.bootAll = function () { boxes.forEach(make); };
    if (!("IntersectionObserver" in window)) return window.bootAll();
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); make(e.target); } }); }, { rootMargin: "700px" });
    boxes.forEach(function (b) { io.observe(b); });
    /* a link straight to one lesson: draw the players above it first, so that the page does not slide away */
    var land = function () {
      var t = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (!t) return;
      boxes.forEach(function (b) { if (t.contains(b) || t.compareDocumentPosition(b) & 2) make(b); });
      t.scrollIntoView();
    };
    land(); window.addEventListener("hashchange", land); window.addEventListener("load", land);
  }
  document.addEventListener("langchange", function () { all.forEach(function (p) { p.stop(); p.relabel(); }); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { all.forEach(function (p) { if (p.words) p.words(); }); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
