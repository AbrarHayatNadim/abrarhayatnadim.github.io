/* HSC Chapter 2 demos: topology lab (break nodes or links) and bandwidth calculator. */
(function () {
  var svg = document.getElementById("tpS"), out = document.getElementById("tpOut"), btns = document.getElementById("tpBtns");
  if (svg) {
    var L = "ABCDEF".split("");
    var ring = L.map(function (_, i) { var a = -Math.PI / 2 + i * Math.PI / 3; return [260 + 120 * Math.cos(a), 160 + 120 * Math.sin(a)]; });
    var T = {
      Bus: { nodes: L.map(function (_, i) { return [60 + i * 80, i % 2 ? 230 : 90]; }).concat([[60, 160], [460, 160]]), hub: null,
        links: [[6, 7, "backbone"]].concat(L.map(function (_, i) { return [i, "bus" + i]; })), bus: true },
      Ring: { nodes: ring, links: L.map(function (_, i) { return [i, (i + 1) % 6]; }), oneWay: true },
      Star: { nodes: ring.concat([[260, 160]]), links: L.map(function (_, i) { return [i, 6]; }), center: 6 },
      Mesh: { nodes: ring, links: (function () { var l = []; for (var i = 0; i < 6; i++) for (var j = i + 1; j < 6; j++) l.push([i, j]); return l; })() },
      Tree: { nodes: [[260, 40], [140, 130], [380, 130], [80, 240], [200, 240], [320, 240], [440, 240]], links: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], labels: ["root", "A", "B", "C", "D", "E", "F"] }
    };
    var cur = "Star", broken = {};
    Object.keys(T).forEach(function (k) { var b = document.createElement("button"); b.className = "btn ghost"; b.style.padding = "4px 12px"; b.textContent = k; b.onclick = function () { cur = k; broken = {}; draw(); }; btns.appendChild(b); });
    function graph() {
      var t = T[cur], adj = {};
      var add = function (a, b) { (adj[a] = adj[a] || []).push(b); (adj[b] = adj[b] || []).push(a); };
      if (t.bus) {
        if (!broken["L0"]) L.forEach(function (_, i) { if (!broken["L" + (i + 1)]) L.forEach(function (_, j) { if (i !== j && !broken["L" + (j + 1)]) add(i, j); }); });
      } else t.links.forEach(function (l, k) { if (!broken["L" + k] && !broken["N" + l[0]] && !broken["N" + l[1]]) add(l[0], l[1]); });
      return adj;
    }
    function reach() {
      var t = T[cur], start = cur === "Tree" ? 1 : 0, adj = graph(), seen = {}, q = [start];
      if (broken["N" + start]) return seen;
      seen[start] = 1;
      while (q.length) { var v = q.shift(); (adj[v] || []).forEach(function (w) { if (!seen[w] && !broken["N" + w]) { seen[w] = 1; q.push(w); } }); }
      return seen;
    }
    function draw() {
      var t = T[cur], s = "", seen = reach(), labels = t.labels || L.concat(t.center != null ? ["switch"] : []);
      if (t.bus) {
        s += '<line data-k="L0" x1="40" y1="160" x2="480" y2="160" stroke="' + (broken.L0 ? "#b3261e" : "#1f5f8b") + '" stroke-width="7" stroke-dasharray="' + (broken.L0 ? "8 6" : "") + '" style="cursor:pointer"/>';
        L.forEach(function (_, i) { var n = t.nodes[i]; s += '<line data-k="L' + (i + 1) + '" x1="' + n[0] + '" y1="' + n[1] + '" x2="' + n[0] + '" y2="160" stroke="' + (broken["L" + (i + 1)] ? "#b3261e" : "#8aa4bd") + '" stroke-width="5" stroke-dasharray="' + (broken["L" + (i + 1)] ? "6 5" : "") + '" style="cursor:pointer"/>'; });
        s += '<rect x="30" y="150" width="10" height="20" fill="#16202e"/><rect x="480" y="150" width="10" height="20" fill="#16202e"/>';
      } else t.links.forEach(function (l, k) {
        var a = t.nodes[l[0]], b = t.nodes[l[1]], br = broken["L" + k];
        s += '<line data-k="L' + k + '" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + (br ? "#b3261e" : "#8aa4bd") + '" stroke-width="5" stroke-dasharray="' + (br ? "6 5" : "") + '" style="cursor:pointer"/>';
      });
      var n = t.bus ? 6 : t.nodes.length;
      for (var i = 0; i < n; i++) {
        var p = t.nodes[i], br = broken["N" + i], ok = seen[i], isHub = (t.center === i || (cur === "Tree" && i === 0));
        var fill = br ? "#fdecea" : ok ? "#e9f5ef" : "#f1f3f6", st = br ? "#b3261e" : ok ? "#2f6b4f" : "#9aa4b2";
        s += '<g data-k="N' + i + '" style="cursor:pointer">' + (isHub ? '<rect x="' + (p[0] - 34) + '" y="' + (p[1] - 18) + '" width="68" height="36" rx="8"' : '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="24"') +
          ' fill="' + fill + '" stroke="' + st + '" stroke-width="3"/><text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle" font-family="Inter,Arial" font-weight="700" font-size="14" fill="#16202e">' + (br ? "✗" : labels[i]) + "</text></g>";
      }
      /* wide invisible hit areas so thin cables are easy to tap */
      s = s.replace(/<line data-k="(L\d+)" ([^>]*?)stroke="[^"]*" stroke-width="\d+"([^>]*)\/>/g, function (m, k, pre) {
        return m + '<line data-k="' + k + '" ' + pre + 'stroke="transparent" stroke-width="20" style="cursor:pointer"/>';
      });
      svg.innerHTML = s;
      svg.querySelectorAll("[data-k]").forEach(function (el) { el.onclick = function () { var k = el.getAttribute("data-k"); broken[k] = !broken[k]; draw(); }; });
      var comps = t.bus ? 6 : (t.center != null ? 6 : (cur === "Tree" ? 6 : 6)), first = cur === "Tree" ? 1 : 0, cnt = 0;
      for (var j = first; j < first + 6; j++) if (seen[j]) cnt++;
      var cables = t.bus ? 7 : t.links.length;
      out.innerHTML = "<b>" + cur + "</b>: " + cables + " cables. <b>" + cnt + " of 6</b> computers can reach " + (cur === "Tree" ? "A" : "A") + ". " +
        ({ Bus: "Try breaking the backbone (the thick line).", Ring: "Break one cable: data can still go the other way round. Break a second cable and the ring splits in two.", Star: "Break the switch in the middle and see what happens.", Mesh: "Break several cables: there is almost always another path.", Tree: "Break the root, or a branch computer." })[cur];
    }
    draw();
  }

  var size = document.getElementById("bwSize"), su = document.getElementById("bwSU"), sp = document.getElementById("bwSpeed"), vu = document.getElementById("bwVU"), bo = document.getElementById("bwOut");
  if (size) {
    var calc = function () {
      var bytes = +size.value * +su.value, bps = +sp.value * +vu.value;
      if (!(bytes > 0 && bps > 0)) { bo.textContent = "Enter positive numbers."; return; }
      var bits = bytes * 8, sec = bits / bps;
      var t = sec < 60 ? sec.toFixed(1) + " seconds" : sec < 3600 ? (sec / 60).toFixed(1) + " minutes" : (sec / 3600).toFixed(2) + " hours";
      bo.innerHTML = size.value + " " + su.options[su.selectedIndex].text + " = " + (bits / 1e6).toLocaleString() + " megabits.<br>" +
        "Time = bits &divide; speed = " + (bits / 1e6).toLocaleString() + " Mb &divide; " + (bps / 1e6).toLocaleString() + " Mbps = <b>" + t + "</b> (in real life a little longer, because of overheads).";
    };
    [size, su, sp, vu].forEach(function (x) { x.oninput = x.onchange = calc; }); calc();
  }
})();
