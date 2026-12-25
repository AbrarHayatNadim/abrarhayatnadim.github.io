/* SSC Chapter 6 demos: run Python in the browser (Pyodide), with a tested-output fallback; range() explorer. */
(function () {
  var ex = window.PY_EXAMPLES || [], sel = document.getElementById("pySel"), code = document.getElementById("pyCode"),
    out = document.getElementById("pyOut"), run = document.getElementById("pyRun"), reset = document.getElementById("pyReset");
  var PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  var py = null, loading = null;
  if (sel) {
    ex.forEach(function (e, i) { var o = document.createElement("option"); o.value = i; o.textContent = e.file.replace(".py", "").replace(/^(\d+)_/, "$1. ").replace(/_/g, " ") + " — " + e.title; sel.appendChild(o); });
    var load = function () { code.value = ex[+sel.value].code; out.textContent = "Output appears here."; };
    sel.onchange = load; reset.onclick = load; load();
    code.addEventListener("keydown", function (e) {
      if (e.key === "Tab") { e.preventDefault(); var s = code.selectionStart; code.value = code.value.slice(0, s) + "    " + code.value.slice(code.selectionEnd); code.selectionStart = code.selectionEnd = s + 4; }
    });
    function getPy() {
      if (py) return Promise.resolve(py);
      if (loading) return loading;
      loading = new Promise(function (res, rej) {
        var s = document.createElement("script"); s.src = PYODIDE + "pyodide.js";
        s.onload = function () { window.loadPyodide({ indexURL: PYODIDE }).then(function (p) { py = p; res(p); }, rej); };
        s.onerror = function () { rej(new Error("could not download Python")); };
        document.head.appendChild(s);
      });
      loading.catch(function () { loading = null; });
      return loading;
    }
    run.onclick = function () {
      var src = code.value, chosen = ex[+sel.value];
      out.textContent = py ? "Running…" : "Loading Python into your browser (first time only)…";
      run.disabled = true;
      getPy().then(function (p) {
        var buf = [];
        p.setStdout({ batched: function (s) { buf.push(s); } });
        p.setStderr({ batched: function (s) { buf.push(s); } });
        p.setStdin({ stdin: function () { var v = window.prompt("Your program is asking for input:"); if (v === null) v = ""; buf.push("> " + v); return v; } });
        return p.runPythonAsync(src).then(function () { out.textContent = buf.join("\n") || "(the program printed nothing)"; },
          function (err) { var m = String(err.message || err).trim().split("\n"); out.textContent = buf.join("\n") + (buf.length ? "\n" : "") + "Error: " + m[m.length - 1]; });
      }, function () {
        out.textContent = (src.trim() === chosen.code.trim()
          ? "Python could not be loaded here (no internet, or the network blocks it). This is what this program prints" + (chosen.inputs.length ? " with the sample input " + chosen.inputs.join(", ") : "") + ":\n\n" + chosen.output
          : "Python could not be loaded here (no internet, or the network blocks it), so your changed program cannot run. Try again online, or run it in Thonny.");
      }).then(function () { run.disabled = false; });
    };
  }
  var a = document.getElementById("rgA"), b = document.getElementById("rgB"), c = document.getElementById("rgC"), ro = document.getElementById("rgOut");
  if (a) {
    var show = function () {
      var s = parseInt(a.value, 10), e = parseInt(b.value, 10), st = parseInt(c.value, 10), nums = [];
      if (isNaN(s) || isNaN(e) || isNaN(st)) { ro.textContent = "Fill in all three numbers."; return; }
      if (st === 0) { ro.innerHTML = "<b>Error:</b> step cannot be 0 (the loop would never move)."; return; }
      for (var i = s; st > 0 ? i < e : i > e; i += st) { nums.push(i); if (nums.length > 200) break; }
      ro.innerHTML = "<code>for i in range(" + s + ", " + e + ", " + st + "):</code><br>" +
        (nums.length ? "i takes the values <b>" + nums.slice(0, 200).join(", ") + (nums.length > 200 ? " …" : "") + "</b> &nbsp;(" + Math.min(nums.length, 200) + (nums.length > 200 ? "+" : "") + " turns)" :
          "No values: the loop body never runs. (To count down, use a negative step.)") +
        "<br><span style='color:#4a5668'>The stop value " + e + " is never included.</span>";
    };
    [a, b, c].forEach(function (x) { x.oninput = show; }); show();
  }
})();
