/* SSC Chapter 5 demos: pixels and resolution; layers playground. */
(function () {
  /* ---------- pixels ---------- */
  var r = document.getElementById("pxR"), c = document.getElementById("pxC"), out = document.getElementById("pxOut");
  if (r && c) {
    var ctx = c.getContext("2d"), off = document.createElement("canvas"), octx = off.getContext("2d");
    function scene(g, n) {
      var s = n / 100;
      g.fillStyle = "#9cc0dc"; g.fillRect(0, 0, n, n);
      g.fillStyle = "#2f6b4f"; g.fillRect(0, 70 * s, n, 30 * s);
      g.fillStyle = "#f4b400"; g.beginPath(); g.arc(72 * s, 26 * s, 13 * s, 0, 7); g.fill();
      g.fillStyle = "#b3261e"; g.beginPath(); g.arc(34 * s, 52 * s, 16 * s, 0, 7); g.fill();
      g.fillStyle = "#16202e"; g.font = "bold " + (14 * s) + "px Arial"; g.fillText("ICT", 54 * s, 62 * s);
    }
    function draw() {
      var n = +r.value; off.width = n; off.height = n; octx.imageSmoothingEnabled = true; scene(octx, n);
      ctx.imageSmoothingEnabled = false; ctx.clearRect(0, 0, 320, 320); ctx.drawImage(off, 0, 0, 320, 320);
      out.innerHTML = "<b>" + n + " &times; " + n + "</b> pixels = <b>" + (n * n).toLocaleString() + "</b> little squares. " +
        (n < 24 ? "Very blocky: you can see every pixel." : n < 64 ? "Better, but edges are still jagged." : "Smooth: the pixels are too small to notice.");
    }
    r.oninput = draw; draw();
  }

  /* ---------- layers ---------- */
  var svg = document.getElementById("lyS"), panel = document.getElementById("lyP");
  if (!svg) return;
  var layers = [
    { name: "Text", vis: true, op: 100, draw: '<text x="160" y="200" text-anchor="middle" font-family="Arial" font-weight="700" font-size="30" fill="#16202e">My School</text>' },
    { name: "Sun", vis: true, op: 100, draw: '<circle cx="220" cy="80" r="46" fill="#f4b400"/>' },
    { name: "Sky and field", vis: true, op: 100, draw: '<rect width="320" height="150" fill="#9cc0dc"/><rect y="150" width="320" height="70" fill="#7fbf7f"/>' }
  ];
  function render() {
    svg.innerHTML = layers.slice().reverse().map(function (l) { return l.vis ? '<g opacity="' + l.op / 100 + '">' + l.draw + "</g>" : ""; }).join("");
    panel.innerHTML = '<div style="font-weight:700;margin-bottom:6px">Layers (top to bottom)</div>' + layers.map(function (l, i) {
      return '<div style="display:flex;gap:8px;align-items:center;border:1px solid #d7e0ea;border-radius:8px;padding:6px 8px;margin:4px 0;background:#fff">' +
        '<button data-a="vis" data-i="' + i + '" title="show / hide" class="btn ghost" style="padding:2px 8px;min-width:54px">' + (l.vis ? "Hide" : "Show") + '</button>' +
        '<span style="flex:1;font-weight:600">' + l.name + '</span>' +
        '<input type="range" min="0" max="100" value="' + l.op + '" data-a="op" data-i="' + i + '" style="width:80px" title="opacity"><span style="width:38px;font-size:13px">' + l.op + '%</span>' +
        '<button data-a="up" data-i="' + i + '" ' + (i === 0 ? "disabled" : "") + ' title="move up">&#9650;</button><button data-a="down" data-i="' + i + '" ' + (i === layers.length - 1 ? "disabled" : "") + ' title="move down">&#9660;</button></div>';
    }).join("") + '<p class="note" style="margin-top:6px">Try: move the sky to the top. What happens to the sun and the text?</p>';
    panel.querySelectorAll("button").forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.i, a = b.dataset.a;
        if (a === "vis") layers[i].vis = !layers[i].vis;
        if (a === "up" && i > 0) layers.splice(i - 1, 0, layers.splice(i, 1)[0]);
        if (a === "down" && i < layers.length - 1) layers.splice(i + 1, 0, layers.splice(i, 1)[0]);
        render();
      };
    });
    panel.querySelectorAll('input[data-a="op"]').forEach(function (s) {
      s.oninput = function () { layers[+s.dataset.i].op = +s.value; s.nextSibling.textContent = s.value + "%"; svg.innerHTML = layers.slice().reverse().map(function (l) { return l.vis ? '<g opacity="' + l.op / 100 + '">' + l.draw + "</g>" : ""; }).join(""); };
    });
  }
  render();
})();
