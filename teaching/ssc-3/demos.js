/* SSC Chapter 3 demos: URL explorer and request/response. */
(function () {
  var inp = document.getElementById("urlIn"), out = document.getElementById("urlOut"), ex = document.getElementById("urlEx");
  var samples = ["https://www.google.com/maps", "http://www.shikkha.com", "https://forms.gov.bd/forms/download", "https://nctb.gov.bd/site/page/books"];
  function show() {
    var raw = inp.value.trim(), m = raw.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):\/\/([^\/?#]+)([^?#]*)?(\?[^#]*)?(#.*)?$/);
    if (!m) { out.innerHTML = "This does not look like a full URL. A URL needs a protocol, like <b>https://</b>, then a host name, like <b>www.example.com</b>."; return; }
    var host = m[2], parts = host.split("."), tld = parts[parts.length - 1];
    var row = function (c, label, val, note) { return '<div style="margin:6px 0"><span style="display:inline-block;min-width:110px;font-weight:700;color:' + c + '">' + label + '</span><code style="font-size:16px">' + val + '</code> <span style="color:#4a5668">' + note + '</span></div>'; };
    out.innerHTML =
      '<div style="font:700 18px monospace;margin-bottom:10px"><span style="color:#1f5f8b">' + m[1] + '://</span><span style="color:#b3541e">' + host + '</span><span style="color:#2f6b4f">' + (m[3] || "") + '</span><span style="color:#8a94a6">' + (m[4] || "") + (m[5] || "") + '</span></div>' +
      row("#1f5f8b", "Protocol", m[1], m[1] === "https" ? "secure: the data is encrypted on the way" : m[1] === "http" ? "not encrypted: avoid typing passwords here" : "the rule used to fetch it") +
      row("#b3541e", "Host name", host, "the computer (website) to ask" + (tld === "bd" ? "; .bd means Bangladesh" + (parts[parts.length - 2] === "gov" ? ", .gov.bd a government site" : "") : "")) +
      row("#2f6b4f", "Path", m[3] || "/", m[3] && m[3] !== "/" ? "the page or file on that website" : "nothing after the host: the site's home page");
  }
  if (inp) {
    samples.forEach(function (u) { var b = document.createElement("button"); b.className = "btn ghost"; b.style.padding = "4px 10px"; b.textContent = u; b.onclick = function () { inp.value = u; show(); }; ex.appendChild(b); });
    inp.addEventListener("input", show); show();
  }
  var go = document.getElementById("rrGo"), rr = document.getElementById("rrOut");
  if (go) go.onclick = function () {
    var steps = ["Browser (web client): I need the page at www.example.com", "→ REQUEST sent over the internet:  GET /  (HTTPS)", "   …travelling through routers using TCP/IP…",
      "Web server: found the file index.html", "← RESPONSE sent back:  200 OK + the HTML of the page", "Browser: reading the HTML, drawing the page on your screen ✓"];
    rr.textContent = ""; go.disabled = true;
    steps.forEach(function (s, i) { setTimeout(function () { rr.textContent += (i ? "\n" : "") + s; if (i === steps.length - 1) go.disabled = false; }, i * 700); });
  };
})();
