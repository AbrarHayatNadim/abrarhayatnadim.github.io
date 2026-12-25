/* HSC Chapter 1 demos: a trainable perceptron; a simple plagiarism checker. */
(function () {
  var out = document.getElementById("pcOut");
  if (out) {
    var goal = "AND", w1, w2, b, steps, rows = [[0, 0], [0, 1], [1, 0], [1, 1]], LR = 1;
    var target = function (x) { return goal === "AND" ? (x[0] & x[1]) : (x[0] | x[1]); };
    var predict = function (x) { return w1 * x[0] + w2 * x[1] + b > 0 ? 1 : 0; };
    function reset() { w1 = 0; w2 = 0; b = 0; steps = 0; draw("Weights start at zero: the neuron knows nothing yet."); }
    function draw(msg) {
      var ok = 0, t = '<table class="tt"><tr><th>input 1</th><th>input 2</th><th>total = ' + w1 + '&times;x1 + ' + w2 + '&times;x2 + (' + b + ')</th><th>neuron says</th><th>goal (' + goal + ')</th><th></th></tr>';
      rows.forEach(function (x) {
        var s = w1 * x[0] + w2 * x[1] + b, p = predict(x), g = target(x); if (p === g) ok++;
        t += "<tr><td>" + x[0] + "</td><td>" + x[1] + "</td><td>" + s + "</td><td><b>" + p + "</b></td><td>" + g + "</td><td>" + (p === g ? "✓" : "✗") + "</td></tr>";
      });
      out.innerHTML = "<b>weight 1 = " + w1 + ", weight 2 = " + w2 + ", bias = " + b + "</b> &nbsp; (says 1 when the total is above 0)<br>" + t + "</table>" +
        "<b>" + ok + " of 4 correct</b> after " + steps + " learning step" + (steps === 1 ? "" : "s") + ". " + (ok === 4 ? "It has learnt " + goal + "! " : "") + (msg || "");
    }
    function step() {
      for (var i = 0; i < 4; i++) {
        var x = rows[(steps + i) % 4], err = target(x) - predict(x);
        if (err) {
          w1 += LR * err * x[0]; w2 += LR * err * x[1]; b += LR * err; steps++;
          draw("It got (" + x + ") wrong, so it " + (err > 0 ? "raised" : "lowered") + " the weights of the active inputs and the bias.");
          return;
        }
      }
      draw("Nothing to correct.");
    }
    document.getElementById("pcStep").onclick = step;
    document.getElementById("pcReset").onclick = reset;
    document.querySelectorAll("[data-goal]").forEach(function (bt) { bt.onclick = function () { goal = bt.dataset.goal; reset(); }; });
    reset();
  }

  var A = document.getElementById("plA"), B = document.getElementById("plB"), po = document.getElementById("plOut");
  if (A) {
    var words = function (s) { return s.toLowerCase().replace(/[^a-z0-9\u0980-\u09ff\s]/g, " ").split(/\s+/).filter(Boolean); };
    var check = function () {
      var a = words(A.value), b = words(B.value), set = {}, shared = [], marks = b.map(function () { return false; });
      for (var i = 0; i + 2 < a.length; i++) set[a.slice(i, i + 3).join(" ")] = 1;
      var total = Math.max(b.length - 2, 0), hit = 0;
      for (var j = 0; j + 2 < b.length; j++) { var g = b.slice(j, j + 3).join(" "); if (set[g]) { hit++; marks[j] = marks[j + 1] = marks[j + 2] = true; } }
      var pct = total ? Math.round(100 * hit / total) : 0;
      po.innerHTML = "<b>" + pct + "%</b> of the answer's three-word phrases also appear in the source. " +
        (pct >= 50 ? "<span style='color:#b3261e'>Very likely copied.</span>" : pct >= 20 ? "<span style='color:#9a6a00'>Some copied phrases: check and cite.</span>" : "<span style='color:#2f6b4f'>Looks like original writing.</span>") +
        "<br><span style='color:#4a5668'>Copied words highlighted:</span><br>" + b.map(function (w, k) { return marks[k] ? "<mark>" + w + "</mark>" : w; }).join(" ");
    };
    A.oninput = B.oninput = check; check();
  }
})();
