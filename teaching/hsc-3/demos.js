/* HSC ICT Chapter 3: interactive demonstrations (no libraries). */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var DIG = "0123456789ABCDEF";
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }

  /* ---------- 1. Number converter with full working ---------- */
  function parseIn(str, base) {
    str = str.trim().toUpperCase();
    if (!str) throw "Enter a number.";
    var parts = str.split(".");
    if (parts.length > 2) throw "Use at most one point.";
    var ok = DIG.slice(0, base);
    (parts[0] + (parts[1] || "")).split("").forEach(function (c) {
      if (ok.indexOf(c) < 0) throw "'" + c + "' is not a digit in base " + base + ".";
    });
    return { int: parts[0] || "0", frac: parts[1] || "" };
  }
  function toDecimalSteps(n, base) {
    var terms = [], vals = [], value = 0;
    var L = n.int.length;
    n.int.split("").forEach(function (c, i) {
      var p = L - 1 - i, d = DIG.indexOf(c);
      terms.push(c + "×" + base + (p === 1 ? "" : "^" + p).replace("^0", "^0"));
      vals.push(d * Math.pow(base, p)); value += d * Math.pow(base, p);
    });
    n.frac.split("").forEach(function (c, i) {
      var p = -(i + 1), d = DIG.indexOf(c);
      terms.push(c + "×" + base + "^" + p);
      vals.push(d * Math.pow(base, p)); value += d * Math.pow(base, p);
    });
    var lines = ["(" + n.int + (n.frac ? "." + n.frac : "") + ")" + base + " = " + terms.join(" + "),
      "            = " + vals.map(function (v) { return +v.toFixed(6); }).join(" + "),
      "            = (" + (+value.toFixed(6)) + ")10"];
    return { value: value, lines: lines };
  }
  function fromDecimalSteps(value, base, fracDigits) {
    var ip = Math.floor(value), fp = value - ip, lines = [], digits = [];
    lines.push("Integer part " + ip + ": divide by " + base + " and keep the remainders");
    if (ip === 0) { digits.push("0"); lines.push("  0 → digit 0"); }
    var q = ip;
    while (q > 0) {
      var r = q % base, nq = Math.floor(q / base);
      lines.push("  " + String(q).padStart(6) + " ÷ " + base + " = " + String(nq).padStart(5) + "   remainder " + r + (r > 9 ? " (" + DIG[r] + ")" : ""));
      digits.push(DIG[r]); q = nq;
    }
    var intStr = digits.reverse().join("");
    lines.push("  Read the remainders from bottom to top: " + intStr);
    var fracStr = "";
    if (fp > 1e-12) {
      lines.push("Fraction part " + (+fp.toFixed(8)) + ": multiply by " + base + " and keep the whole-number part");
      for (var i = 0; i < fracDigits && fp > 1e-12; i++) {
        var m = fp * base, w = Math.floor(m + 1e-12);
        lines.push("  " + (+fp.toFixed(8)) + " × " + base + " = " + (+m.toFixed(8)) + "   → digit " + DIG[w]);
        fracStr += DIG[w]; fp = m - w;
      }
      if (fp > 1e-12) lines.push("  (stopped after " + fracDigits + " digits; the fraction does not end)");
      lines.push("  Read the digits from top to bottom: ." + fracStr);
    }
    return { str: intStr + (fracStr ? "." + fracStr : ""), lines: lines };
  }
  var BITS = { 2: 1, 8: 3, 16: 4 };
  function groupSteps(n, from, to) {
    var lines = [], bin = "", bfrac = "";
    if (from !== 2) {
      lines.push("Write each base-" + from + " digit as " + BITS[from] + " bits:");
      n.int.split("").forEach(function (c) { var b = DIG.indexOf(c).toString(2).padStart(BITS[from], "0"); lines.push("  " + c + " → " + b); bin += b; });
      n.frac.split("").forEach(function (c) { var b = DIG.indexOf(c).toString(2).padStart(BITS[from], "0"); lines.push("  ." + c + " → " + b); bfrac += b; });
    } else { bin = n.int; bfrac = n.frac; }
    if (to === 2) {
      var r = bin.replace(/^0+(?=\d)/, "") + (bfrac ? "." + bfrac.replace(/0+$/, "") : "");
      lines.push("Result: (" + r.replace(/\.$/, "") + ")2"); return { str: r.replace(/\.$/, ""), lines: lines };
    }
    var g = BITS[to];
    var ib = bin.padStart(Math.ceil(bin.length / g) * g, "0");
    var fb = bfrac ? bfrac.padEnd(Math.ceil(bfrac.length / g) * g, "0") : "";
    var gi = ib.match(new RegExp(".{" + g + "}", "g")) || [], gf = fb ? fb.match(new RegExp(".{" + g + "}", "g")) : [];
    lines.push("Group the bits in " + g + "s from the point (pad with 0s): " + gi.join(" ") + (gf.length ? " . " + gf.join(" ") : ""));
    var out = gi.map(function (x) { return DIG[parseInt(x, 2)]; }).join("").replace(/^0+(?=.)/, "");
    var of = gf.map(function (x) { return DIG[parseInt(x, 2)]; }).join("");
    lines.push("Replace each group with its base-" + to + " digit: " + gi.map(function (x) { return x + "→" + DIG[parseInt(x, 2)]; }).join("  ") + (gf.length ? "  .  " + gf.map(function (x) { return x + "→" + DIG[parseInt(x, 2)]; }).join("  ") : ""));
    return { str: out + (of ? "." + of : ""), lines: lines };
  }
  function runConvert() {
    var from = +$("cvFrom").value, to = +$("cvTo").value, out = $("cvOut");
    try {
      var n = parseIn($("cvIn").value, from), lines = [], result;
      if (from === to) { result = (n.int + (n.frac ? "." + n.frac : "")); lines.push("Same base: nothing to convert."); }
      else if (BITS[from] && BITS[to]) { var g = groupSteps(n, from, to); lines = g.lines; result = g.str; lines.unshift("Shortcut: bases " + from + " and " + to + " are both powers of 2, so go through binary."); }
      else {
        var dec = from === 10 ? { value: parseFloat(n.int + "." + (n.frac || "0")), lines: [] } : toDecimalSteps(n, from);
        if (from !== 10) { lines.push("Step 1: base " + from + " to decimal (multiply each digit by its place value)"); lines = lines.concat(dec.lines); }
        if (to === 10) { result = String(+dec.value.toFixed(6)); }
        else { var f = fromDecimalSteps(dec.value, to, 8); lines.push((from !== 10 ? "Step 2: " : "") + "decimal to base " + to); lines = lines.concat(f.lines); result = f.str; }
      }
      out.innerHTML = '<span class="big">(' + esc(n.int + (n.frac ? "." + n.frac : "")) + ")<sub>" + from + "</sub> = (" + esc(result) + ")<sub>" + to + "</sub></span>\n\n" + esc(lines.join("\n"));
    } catch (e) { out.textContent = e; }
  }
  if ($("cvGo")) { $("cvGo").addEventListener("click", runConvert); $("cvIn").addEventListener("keydown", function (e) { if (e.key === "Enter") runConvert(); }); runConvert(); }

  /* ---------- 2. Signed numbers and 2's complement (8 bits) ---------- */
  function b8(n) { return ((n & 255) >>> 0).toString(2).padStart(8, "0"); }
  function signedVal(bits) { var v = parseInt(bits, 2); return v >= 128 ? v - 256 : v; }
  function drawBits(el, bits, onClick) {
    el.innerHTML = "";
    bits.split("").forEach(function (b, i) {
      var d = document.createElement("div"); d.className = "bit" + (b === "1" ? " on" : "") + (i === 0 ? " sign" : ""); d.textContent = b;
      d.title = i === 0 ? "sign bit (place value −128 in 2's complement)" : "place value " + Math.pow(2, 7 - i);
      if (onClick) d.addEventListener("click", function () { onClick(i); });
      el.appendChild(d);
    });
  }
  var cur = "11100111";
  function showSigned() {
    drawBits($("sgBits"), cur, function (i) { cur = cur.slice(0, i) + (cur[i] === "1" ? "0" : "1") + cur.slice(i + 1); showSigned(); });
    var v = signedVal(cur), u = parseInt(cur, 2);
    var ones = cur.split("").map(function (c) { return c === "1" ? "0" : "1"; }).join("");
    var sm = cur[0] === "1" ? -parseInt(cur.slice(1), 2) : parseInt(cur.slice(1), 2);
    $("sgOut").textContent =
      "Bit pattern            " + cur + "\n" +
      "As unsigned            " + u + "\n" +
      "As sign-magnitude      " + (cur === "10000000" ? "−0 (the problem 2's complement solves)" : sm) + "\n" +
      "As 2's complement      " + v + "   (= −128×" + cur[0] + " + " + parseInt(cur.slice(1), 2) + ")\n\n" +
      "To negate it: 1's complement " + ones + ", add 1 → " + b8(parseInt(ones, 2) + 1) + " = " + signedVal(b8(parseInt(ones, 2) + 1));
  }
  function setDec() {
    var n = parseInt($("sgDec").value, 10);
    if (isNaN(n) || n < -128 || n > 127) { $("sgOut").textContent = "Enter a whole number from −128 to 127."; return; }
    cur = b8(n); showSigned();
  }
  function subtract() {
    var a = parseInt($("sbA").value, 10), b = parseInt($("sbB").value, 10), o = $("sbOut");
    if ([a, b].some(function (x) { return isNaN(x) || x < -128 || x > 127; })) { o.textContent = "Use whole numbers from −128 to 127."; return; }
    var A = b8(a), B = b8(b), ones = B.split("").map(function (c) { return c === "1" ? "0" : "1"; }).join(""), negB = b8(parseInt(ones, 2) + 1);
    var sum = parseInt(A, 2) + parseInt(negB, 2), carry = sum > 255 ? 1 : 0, R = b8(sum), r = signedVal(R), exact = a - b;
    o.textContent =
      a + " − " + b + "  is computed as  " + a + " + (−" + b + ")\n\n" +
      "  " + a + " in 8 bits            " + A + "\n" +
      "  " + b + " in 8 bits            " + B + "\n" +
      "  1's complement of " + b + "      " + ones + "\n" +
      "  add 1 → −" + b + "              " + negB + "\n\n" +
      "      " + A + "\n    + " + negB + "\n    ----------\n    " + (carry ? "1" : " ") + " " + R + (carry ? "   (the 9th bit is a carry out: ignore it)" : "") + "\n\n" +
      "  MSB is " + R[0] + (R[0] === "1" ? " → negative; take 2's complement to read it: " + (-r) + ", so the answer is " + r : " → positive; the answer is " + r) +
      (r !== exact ? "\n\n  Overflow! " + exact + " does not fit in 8 bits (range −128 to 127)." : "");
  }
  if ($("sgBits")) { $("sgSet").addEventListener("click", setDec); $("sbGo").addEventListener("click", subtract); showSigned(); subtract(); }

  /* ---------- 3. Codes: ASCII, BCD and Unicode ---------- */
  function utf8(cp) { return Array.from(new TextEncoder().encode(String.fromCodePoint(cp))); }
  function runCodes() {
    var t = $("cdIn").value, rows = [];
    Array.from(t).slice(0, 24).forEach(function (ch) {
      var cp = ch.codePointAt(0), bytes = utf8(cp);
      rows.push("<tr><td>" + esc(ch === " " ? "space" : ch) + "</td><td>U+" + cp.toString(16).toUpperCase().padStart(4, "0") + "</td><td>" +
        (cp < 128 ? cp + "</td><td>" + cp.toString(2).padStart(7, "0") : "—</td><td>not ASCII") + "</td><td>" +
        bytes.map(function (b) { return b.toString(2).padStart(8, "0"); }).join(" ") + "</td><td>" + bytes.length + "</td></tr>");
    });
    $("cdTable").innerHTML = "<tr><th>Char</th><th>Unicode</th><th>ASCII dec</th><th>ASCII 7-bit</th><th>UTF-8 bytes</th><th>Bytes</th></tr>" + rows.join("");
    var digits = t.replace(/\D/g, "");
    $("cdBcd").textContent = digits ? "BCD of the digits " + digits + ":  " + digits.split("").map(function (d) { return (+d).toString(2).padStart(4, "0"); }).join(" ") +
      "\nPlain binary of " + digits.slice(0, 15) + ":  " + BigInt(digits.slice(0, 15)).toString(2) + "\n(BCD codes each decimal digit separately, so it needs more bits but is easy to convert back.)" : "Type some digits to see their BCD code.";
  }
  if ($("cdIn")) { $("cdIn").addEventListener("input", runCodes); runCodes(); }

  /* ---------- 4. Boolean expression → truth table (and equivalence check) ---------- */
  function parseBool(src) {
    var s = src.replace(/\s+/g, ""), i = 0, vars = {};
    function peek() { return s[i]; }
    function primary() {
      var c = peek(), node;
      if (c === "(") { i++; node = orExp(); if (s[i] !== ")") throw "Missing )"; i++; }
      else if (c === "!" || c === "~" || c === "¬") { i++; node = { op: "not", a: primary() }; }
      else if (c === "0" || c === "1") { i++; node = { op: "const", v: +c }; }
      else if (/[a-zA-Z]/.test(c || "")) { i++; var name = c.toUpperCase(); vars[name] = 1; node = { op: "var", n: name }; }
      else throw c ? "Unexpected '" + c + "'" : "Expression ends too early";
      while (s[i] === "'") { i++; node = { op: "not", a: node }; }
      return node;
    }
    function andExp() {
      var n = primary();
      while (i < s.length && (s[i] === "." || s[i] === "*" || s[i] === "·" || /[a-zA-Z(!~¬01]/.test(s[i]))) {
        if (s[i] === "." || s[i] === "*" || s[i] === "·") i++;
        n = { op: "and", a: n, b: primary() };
      }
      return n;
    }
    function xorExp() { var n = andExp(); while (s[i] === "^" || s[i] === "⊕") { i++; n = { op: "xor", a: n, b: andExp() }; } return n; }
    function orExp() { var n = xorExp(); while (s[i] === "+") { i++; n = { op: "or", a: n, b: xorExp() }; } return n; }
    if (!s) throw "Type an expression.";
    var tree = orExp();
    if (i < s.length) throw "Unexpected '" + s[i] + "'";
    return { tree: tree, vars: Object.keys(vars).sort() };
  }
  function ev(n, env) {
    switch (n.op) {
      case "const": return n.v; case "var": return env[n.n]; case "not": return 1 - ev(n.a, env);
      case "and": return ev(n.a, env) & ev(n.b, env); case "or": return ev(n.a, env) | ev(n.b, env); case "xor": return ev(n.a, env) ^ ev(n.b, env);
    }
  }
  function runBool() {
    var o = $("blOut"), t = $("blTable");
    try {
      var A = parseBool($("blA").value), Bsrc = $("blB").value.trim(), B = Bsrc ? parseBool(Bsrc) : null;
      var vars = A.vars.slice(); if (B) B.vars.forEach(function (v) { if (vars.indexOf(v) < 0) vars.push(v); }); vars.sort();
      if (vars.length > 5) throw "Use at most 5 variables.";
      var head = "<tr>" + vars.map(function (v) { return "<th>" + v + "</th>"; }).join("") + "<th>F₁</th>" + (B ? "<th>F₂</th>" : "") + "</tr>", body = "", same = true, minterms = [];
      for (var r = 0; r < (1 << vars.length); r++) {
        var env = {}; vars.forEach(function (v, k) { env[v] = (r >> (vars.length - 1 - k)) & 1; });
        var fa = ev(A.tree, env), fb = B ? ev(B.tree, env) : null; if (B && fa !== fb) same = false; if (fa) minterms.push(r);
        body += "<tr>" + vars.map(function (v) { return "<td>" + env[v] + "</td>"; }).join("") + '<td class="' + (fa ? "one" : "") + '">' + fa + "</td>" + (B ? '<td class="' + (fb ? "one" : "") + '">' + fb + "</td>" : "") + "</tr>";
      }
      t.innerHTML = head + body;
      o.innerHTML = vars.length + " variable" + (vars.length > 1 ? "s" : "") + " → 2<sup>" + vars.length + "</sup> = " + (1 << vars.length) + " rows. F₁ is 1 in rows " + (minterms.length ? minterms.join(", ") : "none") + "." +
        (B ? "<br><b>" + (same ? "The two expressions are equivalent: every row matches. This is a proof by truth table." : "Not equivalent: the rows highlighted differently disagree.") + "</b>" : "");
    } catch (e) { o.textContent = e; t.innerHTML = ""; }
  }
  if ($("blGo")) {
    $("blGo").addEventListener("click", runBool);
    document.querySelectorAll("[data-bl]").forEach(function (b) { b.addEventListener("click", function () { var p = b.getAttribute("data-bl").split("|"); $("blA").value = p[0]; $("blB").value = p[1] || ""; runBool(); }); });
    runBool();
  }

  /* ---------- 5. Logic gate playground ---------- */
  var gx = 0, gy = 0;
  var GATES = [["AND", "x·y", function (a, b) { return a & b; }], ["OR", "x+y", function (a, b) { return a | b; }], ["NOT x", "x'", function (a) { return 1 - a; }],
    ["NAND", "(x·y)'", function (a, b) { return 1 - (a & b); }], ["NOR", "(x+y)'", function (a, b) { return 1 - (a | b); }],
    ["XOR", "x⊕y", function (a, b) { return a ^ b; }], ["XNOR", "(x⊕y)'", function (a, b) { return 1 - (a ^ b); }]];
  function drawGates() {
    $("gtX").className = "switch" + (gx ? " on" : ""); $("gtY").className = "switch" + (gy ? " on" : "");
    $("gtX").querySelector("b").textContent = gx; $("gtY").querySelector("b").textContent = gy;
    $("gtOut").innerHTML = '<table class="tt"><tr><th>Gate</th><th>Expression</th><th>Output</th><th>Lamp</th></tr>' + GATES.map(function (g) {
      var v = g[2](gx, gy); return "<tr><td>" + g[0] + "</td><td>" + g[1] + '</td><td class="' + (v ? "one" : "") + '">' + v + '</td><td><span class="lamp' + (v ? " on" : "") + '"></span></td></tr>';
    }).join("") + "</table>";
  }
  if ($("gtX")) { $("gtX").addEventListener("click", function () { gx = 1 - gx; drawGates(); }); $("gtY").addEventListener("click", function () { gy = 1 - gy; drawGates(); }); drawGates(); }

  /* ---------- 6. 4-bit ripple-carry adder, step by step ---------- */
  var ad = { step: -1, timer: null };
  function adBits(id) { var v = parseInt($(id).value, 10); return isNaN(v) || v < 0 || v > 15 ? null : v.toString(2).padStart(4, "0"); }
  function drawAdder() {
    var A = adBits("adA"), B = adBits("adB"), o = $("adOut");
    if (!A || !B) { o.textContent = "Enter whole numbers from 0 to 15."; return; }
    var carry = 0, S = ["", "", "", ""], C = [0, 0, 0, 0, 0], lines = [];
    for (var k = 0; k < 4; k++) {
      var i = 3 - k, a = +A[i], b = +B[i], s = a ^ b ^ carry, co = (a & b) | (b & carry) | (a & carry);
      if (k <= ad.step) { S[i] = String(s); lines.push("Full adder " + k + ":  A" + k + "=" + a + "  B" + k + "=" + b + "  Cin=" + carry + "   →  S" + k + " = " + a + "⊕" + b + "⊕" + carry + " = " + s + ",  Cout = " + co); }
      C[k + 1] = co; carry = co;
    }
    var done = ad.step >= 3;
    o.textContent = "      A = " + A + "  (" + parseInt(A, 2) + ")\n    + B = " + B + "  (" + parseInt(B, 2) + ")\n    -----------\n    S = " + (done ? C[4] : "?") + " " + S.map(function (x) { return x || "·"; }).join("") +
      (done ? "  (" + (parseInt(A, 2) + parseInt(B, 2)) + ")" : "") + "\n\n" + (lines.length ? lines.join("\n") : "Press Step (or Play) to add one bit position at a time, starting from the right.") +
      (done ? "\n\nThe last carry out (" + C[4] + ") becomes the fifth bit of the sum." : "");
    $("adStep").disabled = done;
  }
  function adReset() { clearInterval(ad.timer); ad.step = -1; drawAdder(); }
  if ($("adStep")) {
    $("adStep").addEventListener("click", function () { ad.step++; drawAdder(); });
    $("adPlay").addEventListener("click", function () { adReset(); ad.timer = setInterval(function () { ad.step++; drawAdder(); if (ad.step >= 3) clearInterval(ad.timer); }, 900); });
    $("adReset").addEventListener("click", adReset); $("adA").addEventListener("input", adReset); $("adB").addEventListener("input", adReset);
    drawAdder();
  }

  /* ---------- 7. Binary counter driven by a clock ---------- */
  var ct = { n: 0, timer: null };
  function drawCounter() {
    var bits = ct.n.toString(2).padStart(4, "0");
    drawBits($("ctBits"), bits);
    $("ctBits").querySelectorAll(".bit").forEach(function (d) { d.classList.remove("sign"); });
    $("ctOut").textContent = "Clock pulses: " + ct.n + "   Count: " + bits + " = " + ct.n + "\nBit Q0 toggles every pulse, Q1 every 2, Q2 every 4, Q3 every 8. After 15 the 4-bit counter wraps to 0: its modulus is 2^4 = 16.";
  }
  if ($("ctBits")) {
    $("ctTick").addEventListener("click", function () { ct.n = (ct.n + 1) % 16; drawCounter(); });
    $("ctRun").addEventListener("click", function () {
      if (ct.timer) { clearInterval(ct.timer); ct.timer = null; $("ctRun").textContent = "Run clock"; return; }
      ct.timer = setInterval(function () { ct.n = (ct.n + 1) % 16; drawCounter(); }, 600); $("ctRun").textContent = "Stop clock";
    });
    $("ctClr").addEventListener("click", function () { ct.n = 0; drawCounter(); });
    drawCounter();
  }
})();
