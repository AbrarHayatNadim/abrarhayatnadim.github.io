/* SSC Chapter 4 demos: formatting toolbar and a mini spreadsheet with formulas. */
(function () {
  /* ---------- formatting ---------- */
  var bar = document.getElementById("wpBar"), box = document.getElementById("wpBox");
  if (bar) {
    var cmds = [["<b>B</b>", "bold"], ["<i>I</i>", "italic"], ["<u>U</u>", "underline"], ["Bigger", "big"], ["Smaller", "small"], ["Blue", "blue"], ["Red", "red"],
      ["&bull; Bullets", "insertUnorderedList"], ["1. Numbering", "insertOrderedList"], ["Spacing 1.0", "ls1"], ["Spacing 2.0", "ls2"], ["Clear", "removeFormat"]];
    var size = 3;
    cmds.forEach(function (c) {
      var b = document.createElement("button"); b.className = "btn ghost"; b.style.padding = "4px 10px"; b.innerHTML = c[0];
      b.onmousedown = function (e) { e.preventDefault(); };
      b.onclick = function () {
        box.focus();
        if (c[1] === "big") { size = Math.min(7, size + 1); document.execCommand("fontSize", false, size); }
        else if (c[1] === "small") { size = Math.max(1, size - 1); document.execCommand("fontSize", false, size); }
        else if (c[1] === "blue" || c[1] === "red") document.execCommand("foreColor", false, c[1] === "blue" ? "#1f5f8b" : "#b3261e");
        else if (c[1] === "ls1") box.style.lineHeight = "1.0";
        else if (c[1] === "ls2") box.style.lineHeight = "2.0";
        else document.execCommand(c[1], false, null);
      };
      bar.appendChild(b);
    });
  }

  /* ---------- mini spreadsheet ---------- */
  var COLS = "ABCDE".split(""), ROWS = 6;
  var raw = {
    A1: "Item", B1: "Price", C1: "Quantity", D1: "Height", E1: "Cost",
    A2: "Lentils", B2: "120", C2: "5", E2: "=B2*C2",
    A3: "Box (cm)", B3: "30", C3: "20", D3: "10", E3: "=PRODUCT(B3:D3)",
    A4: "Income", B4: "45000", C4: "30", E4: "=B4/C4",
    A5: "Total", E5: "=SUM(E2:E4)",
    A6: "400", B6: "15", E6: "=A6*B6%"
  };
  var wrap = document.getElementById("ssWrap"), info = document.getElementById("ssOut");
  if (!wrap) return;
  function val(ref, seen) {
    seen = seen || {};
    if (seen[ref]) throw "circular";
    var r = raw[ref]; if (r == null || r === "") return 0;
    if (String(r)[0] === "=") { var s2 = Object.assign({}, seen); s2[ref] = 1; return evaluate(String(r).slice(1), s2); }
    var n = parseFloat(r); return isNaN(n) ? 0 : n;
  }
  function range(a, b) {
    var c1 = a.charCodeAt(0), c2 = b.charCodeAt(0), r1 = +a.slice(1), r2 = +b.slice(1), out = [];
    for (var c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) for (var r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) out.push(String.fromCharCode(c) + r);
    return out;
  }
  function evaluate(f, seen) {
    var src = f.toUpperCase().replace(/\s+/g, ""), i = 0;
    function peek() { return src[i]; }
    function expr() { var v = term(); while (peek() === "+" || peek() === "-") { var o = src[i++], t = term(); v = o === "+" ? v + t : v - t; } return v; }
    function term() { var v = unary(); while (peek() === "*" || peek() === "/") { var o = src[i++], t = unary(); if (o === "/" && t === 0) throw "#DIV/0!"; v = o === "*" ? v * t : v / t; } return v; }
    function unary() { if (peek() === "-") { i++; return -unary(); } return post(); }
    function post() { var v = atom(); while (peek() === "%") { i++; v /= 100; } return v; }
    function atom() {
      var m;
      if (peek() === "(") { i++; var v = expr(); if (src[i++] !== ")") throw "missing )"; return v; }
      if ((m = /^(SUM|PRODUCT|AVERAGE)\(([A-E][1-6]):([A-E][1-6])\)/.exec(src.slice(i)))) {
        i += m[0].length; var cells = range(m[2], m[3]).map(function (c) { return val(c, seen); }), nums = cells;
        if (m[1] === "SUM") return nums.reduce(function (a, b) { return a + b; }, 0);
        if (m[1] === "AVERAGE") return nums.reduce(function (a, b) { return a + b; }, 0) / nums.length;
        var nonEmpty = range(m[2], m[3]).filter(function (c) { return raw[c] != null && raw[c] !== ""; });
        return nonEmpty.map(function (c) { return val(c, seen); }).reduce(function (a, b) { return a * b; }, 1);
      }
      if ((m = /^[A-E][1-6]/.exec(src.slice(i)))) { i += m[0].length; return val(m[0], seen); }
      if ((m = /^\d+(\.\d+)?/.exec(src.slice(i)))) { i += m[0].length; return parseFloat(m[0]); }
      throw "check the formula";
    }
    var v = expr(); if (i < src.length) throw "check the formula"; return v;
  }
  function show(ref) {
    var r = raw[ref]; if (r == null || r === "") return "";
    if (String(r)[0] !== "=") return r;
    try { var v = val(ref); return Math.round(v * 1000) / 1000; } catch (e) { return typeof e === "string" && e[0] === "#" ? e : "#ERROR"; }
  }
  var html = '<table class="tt" style="min-width:560px"><tr><th></th>' + COLS.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr>";
  for (var r = 1; r <= ROWS; r++) {
    html += "<tr><th>" + r + "</th>";
    COLS.forEach(function (c) { html += '<td style="padding:0"><input data-ref="' + c + r + '" style="width:100%;box-sizing:border-box;border:0;padding:8px;font:15px Inter,sans-serif;background:transparent"></td>'; });
    html += "</tr>";
  }
  wrap.innerHTML = html + "</table>";
  var inputs = wrap.querySelectorAll("input");
  function refresh(except) { inputs.forEach(function (el) { if (el !== except) el.value = show(el.dataset.ref); }); }
  inputs.forEach(function (el) {
    el.onfocus = function () { el.value = raw[el.dataset.ref] || ""; info.innerHTML = "Cell <b>" + el.dataset.ref + "</b>: " + (raw[el.dataset.ref] ? "<code>" + raw[el.dataset.ref] + "</code>" : "empty"); };
    el.onblur = function () { raw[el.dataset.ref] = el.value.trim(); refresh(); };
    el.onkeydown = function (e) {
      if (e.key === "Enter") {
        raw[el.dataset.ref] = el.value.trim(); refresh(el); el.value = show(el.dataset.ref);
        info.innerHTML = "Cell <b>" + el.dataset.ref + "</b>: <code>" + (raw[el.dataset.ref] || "empty") + "</code> = <b>" + show(el.dataset.ref) + "</b>";
        var next = wrap.querySelector('[data-ref="' + el.dataset.ref[0] + (+el.dataset.ref.slice(1) + 1) + '"]'); if (next) next.focus(); else el.blur();
      }
    };
  });
  refresh();
})();
