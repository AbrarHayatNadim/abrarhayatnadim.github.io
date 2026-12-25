/* HSC Chapter 6 demos: SQL playground (MiniSQL) and Caesar cipher. */
(function () {
  var sel = document.getElementById("sqSel"), code = document.getElementById("sqCode"), out = document.getElementById("sqOut");
  if (sel && window.MiniSQL) {
    var db, esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
    var fresh = function () { db = new MiniSQL(); db.exec(window.SCHOOL_SQL); };
    var table = function (r) {
      if (!r.cols) return "<div style='color:#2f6b4f'>" + esc(r.msg) + "</div>";
      return '<table class="tt"><tr>' + r.cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>" +
        r.rows.map(function (row) { return "<tr>" + row.map(function (v) { return "<td>" + (v === null ? "<i style='color:#9aa4b2'>NULL</i>" : esc(v)) + "</td>"; }).join("") + "</tr>"; }).join("") +
        "</table><div style='color:#4a5668;font-size:13px'>" + r.rows.length + " row" + (r.rows.length === 1 ? "" : "s") + "</div>";
    };
    var run = function () {
      try { var res = db.exec(code.value); out.innerHTML = res.length ? res.map(table).join("<hr>") : "Nothing to run."; }
      catch (e) { out.innerHTML = "<span style='color:#b3261e'><b>Error:</b> " + esc(e) + "</span>"; }
    };
    window.SQL_EXAMPLES.forEach(function (q, i) { var o = document.createElement("option"); o.value = i; o.textContent = q.length > 90 ? q.slice(0, 87) + "…" : q; sel.appendChild(o); });
    sel.onchange = function () { code.value = window.SQL_EXAMPLES[+sel.value]; run(); };
    document.getElementById("sqRun").onclick = run;
    document.getElementById("sqReset").onclick = function () { fresh(); out.innerHTML = "<span style='color:#2f6b4f'>Database reset to the original sample data.</span>"; };
    document.getElementById("sqTables").onclick = function () {
      out.innerHTML = Object.keys(db.tables).map(function (t) { var T = db.tables[t]; return "<b>" + esc(t) + "</b> (" + T.cols.map(function (c) { return esc(c) + " " + esc(T.types[c]); }).join(", ") + ") &mdash; " + T.rows.length + " rows"; }).join("<br>");
    };
    code.addEventListener("keydown", function (e) { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") run(); });
    fresh(); code.value = window.SQL_EXAMPLES[0]; run();
  }

  var ci = document.getElementById("ccIn"), ck = document.getElementById("ccKey"), co = document.getElementById("ccOut");
  if (ci) {
    var shift = function (s, k) { return s.replace(/[a-z]/gi, function (c) { var b = c <= "Z" ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + k + 26) % 26 + b); }); };
    var show = function () {
      var k = ((parseInt(ck.value, 10) || 0) % 26 + 26) % 26, enc = shift(ci.value, k);
      co.innerHTML = "Plain text: <b>" + ci.value.replace(/</g, "&lt;") + "</b><br>Cipher text (key " + k + "): <b style='color:#b3541e'>" + enc.replace(/</g, "&lt;") + "</b><br>Decrypted with the same key: <b style='color:#2f6b4f'>" + shift(enc, -k).replace(/</g, "&lt;") + "</b>";
    };
    ci.oninput = ck.oninput = show; show();
  }
})();
