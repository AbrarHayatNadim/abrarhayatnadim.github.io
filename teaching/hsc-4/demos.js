/* HSC Chapter 4 demo: live HTML editor. */
(function () {
  var ex = window.HTML_EXAMPLES || [], sel = document.getElementById("heSel"), code = document.getElementById("heCode"),
    view = document.getElementById("heView"), out = document.getElementById("heOut"), reset = document.getElementById("heReset");
  if (!sel) return;
  var PH = function (w, h, label) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><rect width="100%" height="100%" fill="#dfe6ee"/><text x="50%" y="50%" font-family="Arial" font-size="14" fill="#4a5668" text-anchor="middle" dominant-baseline="middle">' + label + '</text></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };
  function render() {
    var src = code.value.replace(/<img\b([^>]*?)src\s*=\s*"([^"]+)"([^>]*)>/gi, function (m, a, s, b) {
      if (/^(data:|https?:)/i.test(s)) return m;
      var w = (/width\s*=\s*"?(\d+)/i.exec(m) || [0, 160])[1], h = (/height\s*=\s*"?(\d+)/i.exec(m) || [0, 120])[1];
      return "<img" + a + 'src="' + PH(w, h, s) + '"' + b + ">";
    });
    view.srcdoc = src;
    var tags = (code.value.match(/<([a-z][a-z0-9]*)\b/gi) || []).map(function (t) { return t.slice(1).toLowerCase(); });
    var VOID = { br: 1, hr: 1, img: 1, meta: 1, input: 1, link: 1, "!doctype": 1 }, stack = [], problems = [];
    (code.value.replace(/<!--[\s\S]*?-->/g, "").match(/<\/?[a-z][a-z0-9]*\b[^>]*>/gi) || []).forEach(function (t) {
      var name = /<\/?([a-z0-9]+)/i.exec(t)[1].toLowerCase();
      if (VOID[name]) return;
      if (t[1] === "/") { if (stack[stack.length - 1] === name) stack.pop(); else problems.push("&lt;/" + name + "&gt; does not match the last open tag" + (stack.length ? " &lt;" + stack[stack.length - 1] + "&gt;" : "")); }
      else stack.push(name);
    });
    if (stack.length) problems.push("not closed: " + stack.map(function (s) { return "&lt;" + s + "&gt;"; }).join(", "));
    out.innerHTML = tags.length + " tags used. " + (problems.length ? "<span style='color:#b3261e'>Check: " + problems.slice(0, 2).join("; ") + "</span> (browsers often still show the page)" : "<span style='color:#2f6b4f'>All tags are properly closed.</span>");
  }
  ex.forEach(function (e, i) { var o = document.createElement("option"); o.value = i; o.textContent = e.file.replace(".html", "").replace(/^(\d+)_/, "$1. ").replace(/_/g, " ") + " — " + e.title; sel.appendChild(o); });
  var load = function () { code.value = ex[+sel.value].code; render(); };
  sel.onchange = load; reset.onclick = load;
  var t = null; code.addEventListener("input", function () { clearTimeout(t); t = setTimeout(render, 250); });
  code.addEventListener("keydown", function (e) {
    if (e.key === "Tab") { e.preventDefault(); var s = code.selectionStart; code.value = code.value.slice(0, s) + "  " + code.value.slice(code.selectionEnd); code.selectionStart = code.selectionEnd = s + 2; render(); }
  });
  load();
})();
