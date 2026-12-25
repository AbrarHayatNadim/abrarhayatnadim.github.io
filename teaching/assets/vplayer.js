/* Interactive lesson videos.
   A video is a list of scenes. Each scene lists the shapes on screen and a caption.
   Between scenes, shapes with the same id glide to their new place; new ones fade in.
   A scene may carry a question ("ask"): the video stops until the student answers.

   TeachVideo.mount(container, { title, scenes: [ { els:[...], cap:"...", dur:5, ask:{q, opts:[...], a:index, why} } ] })
   Shapes: {id, k:'box'|'txt'|'dot'|'line'|'arrow', x, y, w, h, r, x2, y2, t, c, s, o}
     c (colour style): 'n' plain, 'b' blue, 'o' orange, 'g' green, 'r' red, 'm' muted, 'd' dark
*/
(function () {
  var W = 800, H = 400, MOVE = 650;
  var FILL = { n: "#ffffff", b: "#e8f1f8", o: "#fff1e8", g: "#e9f5ef", r: "#fdecea", m: "#f1f3f6", d: "#16202e", y: "#fff8d6" };
  var LINE = { n: "#c9d3df", b: "#1f5f8b", o: "#f47230", g: "#2f6b4f", r: "#b3261e", m: "#dfe4ea", d: "#16202e", y: "#d4a20b" };
  var INK = { n: "#16202e", b: "#1f5f8b", o: "#b3541e", g: "#2f6b4f", r: "#b3261e", m: "#9aa4b2", d: "#ffffff", y: "#6b5200" };
  var esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var ease = function (p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
  var lerp = function (a, b, p) { return a == null ? b : b == null ? a : a + (b - a) * p; };
  var NUM = ["x", "y", "w", "h", "r", "x2", "y2", "s", "o"];

  function shape(e) {
    var o = e.o == null ? 1 : e.o, c = e.c || "n", t = esc(e.t), s = e.s || 20;
    if (o <= 0.01) return "";
    var g = '<g opacity="' + o.toFixed(3) + '">';
    if (e.k === "box") {
      var w = e.w || 80, h = e.h || 56;
      g += '<rect x="' + (e.x - w / 2) + '" y="' + (e.y - h / 2) + '" width="' + w + '" height="' + h + '" rx="10" fill="' + FILL[c] + '" stroke="' + LINE[c] + '" stroke-width="2.5"/>';
      if (t) g += '<text x="' + e.x + '" y="' + e.y + '" text-anchor="middle" dominant-baseline="central" font-size="' + s + '" font-weight="700" fill="' + INK[c] + '">' + t + '</text>';
    } else if (e.k === "dot") {
      g += '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + (e.r || 22) + '" fill="' + FILL[c] + '" stroke="' + LINE[c] + '" stroke-width="2.5"/>';
      if (t) g += '<text x="' + e.x + '" y="' + e.y + '" text-anchor="middle" dominant-baseline="central" font-size="' + s + '" font-weight="700" fill="' + INK[c] + '">' + t + '</text>';
    } else if (e.k === "line" || e.k === "arrow") {
      g += '<line x1="' + e.x + '" y1="' + e.y + '" x2="' + e.x2 + '" y2="' + e.y2 + '" stroke="' + LINE[c] + '" stroke-width="3" stroke-linecap="round"' + (e.k === "arrow" ? ' marker-end="url(#ah-' + c + ')"' : "") + '/>';
      if (t) g += '<text x="' + ((e.x + e.x2) / 2) + '" y="' + ((e.y + e.y2) / 2 - 10) + '" text-anchor="middle" font-size="' + s + '" font-weight="600" fill="' + INK[c] + '">' + t + '</text>';
    } else { /* txt */
      var a = e.a || "middle";
      g += '<text x="' + e.x + '" y="' + e.y + '" text-anchor="' + a + '" dominant-baseline="central" font-size="' + s + '" font-weight="' + (e.wt || 600) + '" fill="' + INK[c] + '">' + t + '</text>';
    }
    return g + "</g>";
  }

  function defs() {
    var d = "<defs>";
    for (var c in LINE) d += '<marker id="ah-' + c + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + LINE[c] + '"/></marker>';
    return d + "</defs>";
  }

  function mount(root, video) {
    var scenes = video.scenes, cur = 0, playing = false, timer = null, anim = null, shown = {}, speak = false;
    root.classList.add("tv");
    root.innerHTML =
      '<div class="tv-top"><span class="tv-tag">Video</span><b>' + esc(video.title) + '</b><span class="tv-n"></span></div>' +
      '<div class="tv-stage"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(video.title) + '"></svg>' +
      '<button class="tv-big" aria-label="Play">&#9654;</button></div>' +
      '<div class="tv-cap" aria-live="polite"></div><div class="tv-ask" hidden></div>' +
      '<div class="tv-bar"><button data-a="prev" aria-label="Back">&#9664;&#9664;</button><button data-a="play">Play</button>' +
      '<button data-a="next" aria-label="Forward">&#9654;&#9654;</button><div class="tv-dots"></div>' +
      '<label class="tv-voice"><input type="checkbox"> Read aloud</label></div>';
    var svg = root.querySelector("svg"), cap = root.querySelector(".tv-cap"), ask = root.querySelector(".tv-ask"),
      big = root.querySelector(".tv-big"), pbtn = root.querySelector('[data-a="play"]'), dots = root.querySelector(".tv-dots"),
      num = root.querySelector(".tv-n"), voice = root.querySelector(".tv-voice input");
    if (!("speechSynthesis" in window)) root.querySelector(".tv-voice").style.display = "none";
    scenes.forEach(function (_, i) {
      var b = document.createElement("button"); b.className = "tv-dot"; b.setAttribute("aria-label", "Scene " + (i + 1));
      b.onclick = function () { go(i, true); }; dots.appendChild(b);
    });

    function stateOf(i) { var m = {}; scenes[i].els.forEach(function (e) { m[e.id] = e; }); return m; }
    function draw(m) {
      var out = ""; for (var id in m) out += shape(m[id]);
      svg.innerHTML = defs() + out;
    }
    function tween(from, to, done) {
      cancelAnimationFrame(anim);
      var ids = {}, k; for (k in to) ids[k] = 1; for (k in from) ids[k] = 1;
      var t0 = performance.now();
      (function frame(now) {
        var p = ease(Math.min(1, (now - t0) / MOVE)), m = {};
        for (k in ids) {
          var a = from[k], b = to[k], e = {};
          if (a && b) {
            for (var f in b) e[f] = b[f];
            NUM.forEach(function (f) { if (a[f] != null || b[f] != null) e[f] = lerp(a[f], b[f], p); });
            e.o = lerp(a.o == null ? 1 : a.o, b.o == null ? 1 : b.o, p);
            if (p < .5 && a.t !== b.t) { e.t = a.t; } if (p < .5) e.c = a.c;
          } else if (b) { for (var f2 in b) e[f2] = b[f2]; e.o = (b.o == null ? 1 : b.o) * p; }
          else { for (var f3 in a) e[f3] = a[f3]; e.o = (a.o == null ? 1 : a.o) * (1 - p); }
          m[k] = e;
        }
        draw(m);
        if (p < 1) anim = requestAnimationFrame(frame); else { shown = to; done && done(); }
      })(t0);
    }
    function say(text, then) {
      if (!speak) return false;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ""));
      u.rate = 0.92; u.lang = "en-US"; u.onend = then; speechSynthesis.speak(u);
      return true;
    }
    function hold() {
      clearTimeout(timer);
      if (!playing) return;
      var s = scenes[cur];
      var after = function () { if (!playing) return; if (s.ask) return showAsk(); next(); };
      if (!say(s.cap, function () { timer = setTimeout(after, 500); })) timer = setTimeout(after, (s.dur || 5) * 1000);
    }
    function showAsk() {
      setPlay(false, true);
      var s = scenes[cur].ask;
      ask.hidden = false;
      ask.innerHTML = '<p><b>Your turn:</b> ' + s.q + '</p><div class="tv-opts">' +
        s.opts.map(function (o, i) { return '<button data-i="' + i + '">' + o + '</button>'; }).join("") + '</div><p class="tv-why"></p>';
      ask.querySelectorAll("button").forEach(function (b) {
        b.onclick = function () {
          var i = +b.dataset.i, ok = i === s.a;
          ask.querySelectorAll("button").forEach(function (x, j) { x.disabled = true; if (j === s.a) x.classList.add("ok"); });
          if (!ok) b.classList.add("bad");
          ask.querySelector(".tv-why").innerHTML = (ok ? "Correct. " : "Not quite. ") + (s.why || "") +
            ' <button class="tv-go">Continue</button>';
          ask.querySelector(".tv-go").onclick = function () { ask.hidden = true; setPlay(true); next(); };
        };
      });
    }
    function go(i, user) {
      if (i < 0 || i >= scenes.length) return;
      ask.hidden = true; clearTimeout(timer);
      if (user && cur !== i) { big.hidden = true; delete big.dataset.again; }
      if (speak) speechSynthesis.cancel();
      var from = shown; cur = i;
      cap.innerHTML = scenes[i].cap;
      num.textContent = (i + 1) + " / " + scenes.length;
      dots.querySelectorAll(".tv-dot").forEach(function (d, j) { d.classList.toggle("on", j === i); d.classList.toggle("past", j < i); });
      tween(from, stateOf(i), function () { if (user && !playing) return; hold(); });
    }
    function next() { if (cur + 1 < scenes.length) go(cur + 1); else { setPlay(false); big.innerHTML = "&#8635;"; big.hidden = false; big.dataset.again = 1; } }
    function setPlay(on, keepBig) {
      playing = on; pbtn.textContent = on ? "Pause" : "Play";
      if (on) big.hidden = true; else if (!keepBig) { clearTimeout(timer); if (speak) speechSynthesis.cancel(); }
    }
    big.onclick = function () {
      if (big.dataset.again) { delete big.dataset.again; big.innerHTML = "&#9654;"; setPlay(true); go(0); return; }
      setPlay(true); hold();
    };
    pbtn.onclick = function () { if (playing) setPlay(false); else { ask.hidden = true; setPlay(true); if (big.dataset.again) { delete big.dataset.again; go(0); } else hold(); } };
    root.querySelector('[data-a="prev"]').onclick = function () { go(cur - 1, true); };
    root.querySelector('[data-a="next"]').onclick = function () { go(cur + 1, true); };
    voice.onchange = function () { speak = voice.checked; if (!speak) speechSynthesis.cancel(); else if (playing) hold(); };
    go(0, true);
    return { go: go, scenes: scenes.length };
  }

  /* little helpers for writing scenes */
  var H_ = {
    box: function (id, x, y, t, c, w, h, s) { return { id: id, k: "box", x: x, y: y, t: t, c: c, w: w, h: h, s: s }; },
    dot: function (id, x, y, t, c, r, s) { return { id: id, k: "dot", x: x, y: y, t: t, c: c, r: r, s: s }; },
    txt: function (id, x, y, t, c, s, a, wt) { return { id: id, k: "txt", x: x, y: y, t: t, c: c, s: s, a: a, wt: wt }; },
    line: function (id, x, y, x2, y2, c, t) { return { id: id, k: "line", x: x, y: y, x2: x2, y2: y2, c: c, t: t, s: 15 }; },
    arrow: function (id, x, y, x2, y2, c, t) { return { id: id, k: "arrow", x: x, y: y, x2: x2, y2: y2, c: c, t: t, s: 15 }; },
    row: function (pre, x0, y, items, c, w, gap, s, ht) {
      w = w || 56; gap = gap || 8;
      return items.map(function (t, i) { return { id: pre + i, k: "box", x: x0 + i * (w + gap), y: y, t: t, c: Array.isArray(c) ? c[i] : c, w: w, h: ht || w, s: s || 24 }; });
    }
  };

  window.TeachVideo = { mount: mount, h: H_ };
  document.addEventListener("DOMContentLoaded", function () {
    var lib = window.VIDEOS || {};
    document.querySelectorAll("[data-video]").forEach(function (el) {
      var v = lib[el.dataset.video]; if (v) mount(el, typeof v === "function" ? v(H_) : v);
    });
  });
})();
