/* HSC Chapter 5 demos: a C program tracer (line-by-line with variables) and a viewer of 24 tested programs. */
(function () {
  /* ---------- tracer ---------- */
  var P = {
    "Sum 1 to 5 (for loop)": {
      code: ["int n, sum = 0;", "for (n = 1; n <= 5; n = n + 1)", "    sum = sum + n;", 'printf("%d\\n", sum);'],
      run: function (S) { var sum = 0, n; S(0, { sum: sum, n: "?" }, "sum starts at 0"); for (n = 1; ; n++) { S(1, { sum: sum, n: n }, "is n <= 5? " + (n <= 5 ? "yes" : "no, leave the loop")); if (n > 5) break; sum += n; S(2, { sum: sum, n: n }, "sum = " + (sum - n) + " + " + n); } S(3, { sum: sum, n: n }, "print", sum + "\n"); }
    },
    "Reverse an array (swap)": {
      code: ["int a[] = {10, 20, 30, 40, 50};", "for (i = 0; i < 5 / 2; i++) {", "    temp = a[i];", "    a[i] = a[4 - i];", "    a[4 - i] = temp;", "}", "/* print a[0] .. a[4] */"],
      run: function (S) {
        var a = [10, 20, 30, 40, 50], t = "?", i; var st = function () { return { a: "[" + a.join(", ") + "]", i: i, temp: t }; };
        S(0, st(), "the array as given");
        for (i = 0; ; i++) { S(1, st(), "is i < 2? " + (i < 2 ? "yes" : "no, done")); if (i >= 2) break; t = a[i]; S(2, st(), "keep a[" + i + "] in temp"); a[i] = a[4 - i]; S(3, st(), "copy a[" + (4 - i) + "] into a[" + i + "]"); a[4 - i] = t; S(4, st(), "put temp into a[" + (4 - i) + "]"); }
        S(6, st(), "reversed", a.join(" ") + "\n");
      }
    },
    "Linear search for 21": {
      code: ["int a[] = {1, 2, 3, 5, 8, 13, 21, 34, 55};", "for (i = 0; i < 9; i++) {", "    if (a[i] == key) {", '        printf("found at %d", i);', "        break;", "    }", "}"],
      run: function (S) {
        var a = [1, 2, 3, 5, 8, 13, 21, 34, 55], key = 21, i;
        S(0, { key: key, i: "?" }, "looking for 21");
        for (i = 0; i < 9; i++) { S(1, { key: key, i: i, "a[i]": a[i] }, "check index " + i); S(2, { key: key, i: i, "a[i]": a[i] }, a[i] + " == 21? " + (a[i] === key ? "yes" : "no")); if (a[i] === key) { S(3, { key: key, i: i, "a[i]": a[i] }, "found", "found at " + i + "\n"); S(4, { key: key, i: i }, "break: stop searching"); break; } }
      }
    },
    "GCD of 8 and 3 (Euclid)": {
      code: ["int a = 8, b = 3, r;", "while (b != 0) {", "    r = a % b;", "    a = b;", "    b = r;", "}", 'printf("%d\\n", a);'],
      run: function (S) { var a = 8, b = 3, r = "?"; S(0, { a: a, b: b, r: r }, "start"); while (true) { S(1, { a: a, b: b, r: r }, "is b != 0? " + (b !== 0 ? "yes" : "no, leave the loop")); if (b === 0) break; r = a % b; S(2, { a: a, b: b, r: r }, "r = " + a + " % " + b); a = b; S(3, { a: a, b: b, r: r }, "a takes b"); b = r; S(4, { a: a, b: b, r: r }, "b takes r"); } S(6, { a: a, b: b, r: r }, "the GCD is a", a + "\n"); }
    }
  };
  var sel = document.getElementById("trSel"), codeEl = document.getElementById("trCode"), vars = document.getElementById("trVars"), out = document.getElementById("trOut");
  if (sel) {
    var steps = [], k = 0, esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
    Object.keys(P).forEach(function (n) { var o = document.createElement("option"); o.textContent = n; sel.appendChild(o); });
    function build() {
      steps = []; var printed = "";
      P[sel.value].run(function (line, v, note, o) { if (o) printed += o; steps.push({ line: line, v: JSON.parse(JSON.stringify(v)), note: note, out: printed }); });
      k = 0; show();
    }
    function show() {
      var s = steps[k], p = P[sel.value];
      codeEl.innerHTML = p.code.map(function (l, i) { return '<div style="padding:1px 6px;border-radius:4px;' + (i === s.line ? "background:#f47230;color:#fff;font-weight:700" : "") + '">' + esc(l) + "</div>"; }).join("");
      vars.innerHTML = "<b>Step " + (k + 1) + " of " + steps.length + "</b>: " + esc(s.note) + '<table class="tt" style="margin-top:6px"><tr>' + Object.keys(s.v).map(function (n) { return "<th>" + esc(n) + "</th>"; }).join("") + "</tr><tr>" +
        Object.keys(s.v).map(function (n) { return "<td><b>" + esc(s.v[n]) + "</b></td>"; }).join("") + "</tr></table>";
      out.textContent = "Output:\n" + s.out;
    }
    document.getElementById("trNext").onclick = function () { if (k < steps.length - 1) { k++; show(); } };
    document.getElementById("trPrev").onclick = function () { if (k > 0) { k--; show(); } };
    document.getElementById("trReset").onclick = build;
    sel.onchange = build; build();
  }

  /* ---------- tested programs ---------- */
  var ex = window.C_EXAMPLES || [], cs = document.getElementById("cxSel"), cc = document.getElementById("cxCode"), co = document.getElementById("cxOut");
  if (cs) {
    ex.forEach(function (e, i) { var o = document.createElement("option"); o.value = i; o.textContent = e.file.replace(".c", "").replace(/^(\d+)_/, "$1. ").replace(/_/g, " ") + " — " + e.title; cs.appendChild(o); });
    var showC = function () { var e = ex[+cs.value]; cc.textContent = e.code; co.textContent = "Output" + (e.inputs.length ? " (sample input: " + e.inputs.join(", ") + ")" : "") + ":\n\n" + e.output; };
    cs.onchange = showC; showC();
  }
})();
