/* Link Analysis Notebook — i2-style link chart + Kibana-style search over the pipeline output.
   No libraries: plain SVG, a small force layout, and a tiny query language. */
"use strict";

const S = {
  nodes: new Map(), edges: [], docs: [], vir: null, sum: null,
  adj: new Map(),            // id -> [{to, e}]
  social: new Map(),         // same, without page/post nodes
  docsByNode: new Map(),
  chart: new Map(),          // id -> {x,y,vx,vy,fixed}
  anchors: new Set(),
  hits: [], range: null, tmax: null, replay: null,
  selected: null, pathMode: null, hlNodes: new Set(), hlEdges: new Set(),
  labels: true, layout: "force", alpha: 0, view: {x: 0, y: 0, k: 1},
};
const SVGNS = "http://www.w3.org/2000/svg";
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const ICON = {person: "i-person", account: "i-account", phone: "i-phone", post: "i-post", page: "i-page", call: "i-call", report: "i-report"};
const TYPE_NAME = {person: "Person", account: "Social account", phone: "Phone", post: "Post", page: "News page", call: "Recorded call", report: "Tip report"};
const EDGE = {
  called:      {c: "#2e7d4f", label: (e) => `${e.count} call${e.count > 1 ? "s" : ""}`},
  replied:     {c: "#3b5b9a", arrow: true, label: (e) => `replied ×${e.count}`},
  commented:   {c: "#b9c3cf", label: (e) => (e.flagged ? "flagged comment" : e.count > 1 ? `${e.count} comments` : "")},
  uses:        {c: "#1f5fa8", label: (e) => `uses (${e.confidence})`},
  owns:        {c: "#1f5fa8", label: () => "owns"},
  same_device: {c: "#d9822b", dash: "6 4", label: () => "same device? (0.6)"},
  recorded:    {c: "#6a3fb5", label: () => "on call"},
  mentions:    {c: "#d9822b", dash: "2 4", label: () => "mentioned"},
  published:   {c: "#c9a25a", label: () => ""},
};
const LEN = {owns: 80, uses: 80, same_device: 110, called: 170, recorded: 110, replied: 150, commented: 190, mentions: 140, published: 130};

/* ------------------------------------------------------------------ load */
async function boot() {
  const get = (f) => fetch("data/" + f).then((r) => r.json());
  const [g, docs, vir, sum] = await Promise.all([get("graph.json"), get("docs.json"), get("virality.json"), get("summary.json")]);
  g.nodes.forEach((n) => S.nodes.set(n.id, n));
  S.edges = g.edges;
  S.edges.forEach((e, i) => {
    e.i = i;
    for (const [a, b] of [[e.source, e.target], [e.target, e.source]]) {
      if (!S.adj.has(a)) S.adj.set(a, []);
      S.adj.get(a).push({to: b, e});
      const ta = S.nodes.get(a).type, tb = S.nodes.get(b).type;
      if (!["page", "post"].includes(ta) && !["page", "post"].includes(tb)) {
        if (!S.social.has(a)) S.social.set(a, []);
        S.social.get(a).push({to: b, e});
      }
    }
  });
  S.docs = docs;
  docs.forEach((d) => (d.nodes || []).forEach((n) => {
    if (!S.docsByNode.has(n)) S.docsByNode.set(n, []);
    S.docsByNode.get(n).push(d);
  }));
  S.vir = vir; S.sum = sum;
  legend(); bindUI(); leftTab("poi");
  networkOfInterest();
  search("");
  window.__ready = true;
}

/* ------------------------------------------------------------- utilities */
const ts = (s) => (s ? Date.parse(s.replace(" ", "T") + "Z") : null);
const fmt = (s) => (s ? s.slice(0, 16) : "—");
function sv(tag, attrs = {}, parent) {
  const el = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (parent) parent.appendChild(el);
  return el;
}
function label(id) { const n = S.nodes.get(id); return n ? (n.type === "post" ? n.id.replace("post:", "") : n.label) : id; }
function tlabel(id) { const n = S.nodes.get(id); return n ? `${esc(label(id))} <span class="l">(${TYPE_NAME[n.type].toLowerCase()})</span>` : id; }
function shortLabel(n) {
  if (n.type === "post") return n.id.replace("post:", "") + " · " + (n.page || "");
  if (n.type === "call") return n.label;
  return n.label.length > 22 ? n.label.slice(0, 21) + "…" : n.label;
}

/* --------------------------------------------------------------- chart */
function addToChart(ids, near) {
  const box = $("chart").getBoundingClientRect();
  ids.forEach((id) => {
    if (!S.nodes.has(id) || S.chart.has(id)) return;
    let x = box.width / 2, y = box.height / 2;
    const anchor = near && S.chart.get(near) || [...(S.adj.get(id) || [])].map((l) => S.chart.get(l.to)).find(Boolean);
    if (anchor) { x = anchor.x; y = anchor.y; }
    S.chart.set(id, {x: x + (Math.random() - 0.5) * 80, y: y + (Math.random() - 0.5) * 80, vx: 0, vy: 0});
  });
  relayout();
}
function clearChart() { S.chart.clear(); S.anchors.clear(); S.hlNodes.clear(); S.hlEdges.clear(); draw(true); }

function networkOfInterest() {
  clearChart();
  const ids = new Set();
  S.sum.poi_top.slice(0, 6).forEach((s) => s.members.forEach((m) => { ids.add(m); S.anchors.add(m); }));
  (S.sum.case_study?.path || []).forEach((p) => { ids.add(p); S.anchors.add(p); });
  S.nodes.forEach((n) => { if (n.flagged) { ids.add(n.id); S.anchors.add(n.id); } });
  // posts carrying flagged comments, and the reports that mention chart entities
  S.edges.forEach((e) => {
    if (e.type === "commented" && e.flagged) ids.add(e.target);
    if (e.type === "mentions" && ids.has(e.target)) { ids.add(e.source); S.anchors.add(e.source); }
  });
  // the viral trigger's repliers (they appear live during the replay)
  const b = S.vir.bursts[0];
  if (b?.trigger) {
    S.edges.filter((e) => e.type === "replied" && e.target === b.trigger.account).slice(0, 14).forEach((e) => ids.add(e.source));
  }
  addToChart([...ids]);
  S.fitWhenSettled = true;
}

function visibleEdge(e) {
  if (!S.chart.has(e.source) || !S.chart.has(e.target)) return false;
  if (S.tmax && e.first && e.first > S.tmax) return false;
  if (S.range && e.first && (e.last || e.first) < S.range[0]) return false;
  if (S.range && e.first && e.first > S.range[1]) return false;
  return true;
}
function visibleNode(id, degreeVisible) {
  const n = S.nodes.get(id);
  if (S.replay) return (S.anchors.has(id) && (!n.first || n.first <= S.tmax)) || degreeVisible > 0;
  if (S.tmax && n.first && n.first > S.tmax) return false;
  return true;
}

function relayout() {
  if (S.layout === "circle") circleLayout();
  else if (S.layout === "time") timeLayout();
  S.alpha = 1;
  if (!S.raf) S.raf = requestAnimationFrame(loop);
  draw(true);
}
function loop() {
  S.raf = null;
  if (S.layout === "force" && S.alpha > 0.02) { tick(); tick(); S.alpha *= 0.96; }
  if (S.fitWhenSettled && S.alpha < 0.08) { S.fitWhenSettled = false; fit(); }
  else if (S.layout !== "force" && S.alpha > 0.02) { ease(); S.alpha *= 0.85; }
  draw(false);
  if (S.alpha > 0.02 || S.replay) S.raf = requestAnimationFrame(loop);
}
function tick() {
  const pts = [...S.chart.entries()];
  const n = pts.length;
  const box = $("chart").getBoundingClientRect();
  const cx = box.width / 2, cy = box.height / 2;
  for (let i = 0; i < n; i++) {
    const a = pts[i][1];
    for (let j = i + 1; j < n; j++) {
      const b = pts[j][1];
      let dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
      if (d2 < 1) { dx = Math.random(); dy = Math.random(); d2 = 1; }
      if (d2 > 250000) continue;
      const f = 9000 / d2;
      const d = Math.sqrt(d2);
      a.vx += (dx / d) * f; a.vy += (dy / d) * f; b.vx -= (dx / d) * f; b.vy -= (dy / d) * f;
    }
    a.vx += (cx - a.x) * 0.0025; a.vy += (cy - a.y) * 0.0025;
  }
  S.edges.forEach((e) => {
    const a = S.chart.get(e.source), b = S.chart.get(e.target);
    if (!a || !b) return;
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
    const k = ((d - (LEN[e.type] || 110)) / d) * 0.06;
    a.vx += dx * k; a.vy += dy * k; b.vx -= dx * k; b.vy -= dy * k;
  });
  S.chart.forEach((p) => {
    if (p.fixed) { p.vx = p.vy = 0; return; }
    p.vx *= 0.6; p.vy *= 0.6;
    p.x += Math.max(-30, Math.min(30, p.vx)) * S.alpha;
    p.y += Math.max(-30, Math.min(30, p.vy)) * S.alpha;
  });
}
function ease() { S.chart.forEach((p) => { if (p.tx != null) { p.x += (p.tx - p.x) * 0.35; p.y += (p.ty - p.y) * 0.35; } }); }
function circleLayout() {
  const box = $("chart").getBoundingClientRect();
  const ids = [...S.chart.keys()].sort((a, b) => (S.nodes.get(a).community ?? 999) - (S.nodes.get(b).community ?? 999) || a.localeCompare(b));
  const r = Math.max(160, ids.length * 9);
  ids.forEach((id, i) => { const p = S.chart.get(id), t = (2 * Math.PI * i) / ids.length; p.tx = box.width / 2 + r * Math.cos(t); p.ty = box.height / 2 + r * Math.sin(t); });
}
function timeLayout() {
  const lanes = ["page", "post", "account", "person", "phone", "call", "report"];
  const ids = [...S.chart.keys()];
  const times = ids.map((id) => ts(S.nodes.get(id).first)).filter(Boolean);
  const t0 = Math.min(...times), t1 = Math.max(...times);
  const W = Math.max(900, ids.length * 14);
  const counts = {};
  ids.forEach((id) => {
    const n = S.nodes.get(id), p = S.chart.get(id);
    const lane = lanes.indexOf(n.type);
    counts[lane] = (counts[lane] || 0) + 1;
    p.tx = 80 + ((ts(n.first) || t0) - t0) / ((t1 - t0) || 1) * W;
    p.ty = 60 + lane * 95 + (counts[lane] % 3) * 24;
  });
}

let edgeEls = new Map(), nodeEls = new Map();
function draw(rebuild) {
  const eg = $("edges"), ng = $("nodes");
  if (rebuild) { eg.textContent = ""; ng.textContent = ""; edgeEls = new Map(); nodeEls = new Map(); }
  const vis = S.edges.filter(visibleEdge);
  const deg = new Map();
  vis.forEach((e) => { deg.set(e.source, (deg.get(e.source) || 0) + 1); deg.set(e.target, (deg.get(e.target) || 0) + 1); });
  const shown = new Set([...S.chart.keys()].filter((id) => visibleNode(id, deg.get(id) || 0)));
  const focus = S.hlNodes.size > 0;

  const seenE = new Set();
  vis.forEach((e) => {
    if (!shown.has(e.source) || !shown.has(e.target)) return;
    seenE.add(e.i);
    let g = edgeEls.get(e.i);
    const st = EDGE[e.type] || {c: "#999", label: () => ""};
    if (!g) {
      g = sv("g", {class: "edge"}, eg);
      const w = e.type === "called" ? 1.2 + Math.log2(e.count + 1) : e.type === "commented" ? 1 : 1.8;
      g.line = sv("line", {stroke: e.flagged ? "#c0392b" : st.c, "stroke-width": w, ...(st.dash ? {"stroke-dasharray": st.dash} : {}), ...(st.arrow ? {"marker-end": "url(#arrow)"} : {})}, g);
      g.text = sv("text", {"text-anchor": "middle"}, g);
      g.text.textContent = (e.count <= 1 && (e.type === "replied" || e.type === "commented") && !e.flagged) ? "" : st.label(e);
      edgeEls.set(e.i, g);
    }
    const a = S.chart.get(e.source), b = S.chart.get(e.target);
    let x2 = b.x, y2 = b.y;
    if (st.arrow) { const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1; x2 = b.x - (dx / d) * 22; y2 = b.y - (dy / d) * 22; }
    g.line.setAttribute("x1", a.x); g.line.setAttribute("y1", a.y); g.line.setAttribute("x2", x2); g.line.setAttribute("y2", y2);
    g.text.setAttribute("x", (a.x + b.x) / 2); g.text.setAttribute("y", (a.y + b.y) / 2 - 3);
    g.text.style.display = S.labels ? "" : "none";
    g.classList.toggle("hl", S.hlEdges.has(e.i));
    g.classList.toggle("dim", focus && !S.hlEdges.has(e.i));
    g.style.display = "";
  });
  edgeEls.forEach((g, i) => { if (!seenE.has(i)) g.style.display = "none"; });

  S.chart.forEach((p, id) => {
    let g = nodeEls.get(id);
    const n = S.nodes.get(id);
    if (!g) {
      g = sv("g", {class: "node"}, ng);
      g.dataset.id = id;
      const big = (n.poi_score || 0) > 0.3;
      if (big) sv("circle", {r: 27, fill: "rgba(31,95,168,.10)", stroke: "rgba(31,95,168,.35)", "stroke-width": 1}, g);
      sv("circle", {class: "ring", r: 22, fill: "none", stroke: "transparent", "stroke-width": 2}, g);
      if (n.flagged) sv("circle", {r: 21, fill: "none", stroke: "#c0392b", "stroke-width": 3}, g);
      sv("use", {href: "#" + ICON[n.type], x: -17, y: -17, width: 34, height: 34}, g);
      if (n.flagged) {
        sv("circle", {cx: 14, cy: -14, r: 7, fill: "#c0392b"}, g);
        const t = sv("text", {x: 14, y: -10.5, "text-anchor": "middle", style: "fill:#fff;stroke:none;font-weight:700;font-size:10px"}, g);
        t.textContent = "!";
      }
      const t1 = sv("text", {y: 33, "text-anchor": "middle"}, g); t1.textContent = shortLabel(n);
      const subtxt = n.type === "person" ? (n.phone || "") : n.type === "account" ? (n.lives_in || "") : n.type === "call" ? `ASR ${n.asr_confidence}` : "";
      if (subtxt) { const t2 = sv("text", {y: 44, "text-anchor": "middle", class: "sub"}, g); t2.textContent = subtxt; }
      g.addEventListener("pointerdown", nodeDown);
      g.addEventListener("click", (ev) => { ev.stopPropagation(); nodeClick(id); });
      g.addEventListener("dblclick", (ev) => { ev.stopPropagation(); expand(id); });
      nodeEls.set(id, g);
    }
    g.setAttribute("transform", `translate(${p.x},${p.y})`);
    g.style.display = shown.has(id) ? "" : "none";
    g.classList.toggle("sel", S.selected === id);
    g.classList.toggle("hl", S.hlNodes.has(id));
    g.classList.toggle("dim", focus && !S.hlNodes.has(id));
  });
  const v = S.view;
  $("viewport").setAttribute("transform", `translate(${v.x},${v.y}) scale(${v.k})`);
}

function fit() {
  const pts = [...S.chart.values()];
  if (!pts.length) return;
  const box = $("chart").getBoundingClientRect();
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
  const x0 = Math.min(...xs) - 60, x1 = Math.max(...xs) + 60, y0 = Math.min(...ys) - 60, y1 = Math.max(...ys) + 70;
  const k = Math.min(2, box.width / (x1 - x0), box.height / (y1 - y0));
  S.view = {k, x: (box.width - (x1 + x0) * k) / 2, y: (box.height - (y1 + y0) * k) / 2};
  draw(false);
}

/* pan / zoom / drag */
let drag = null;
function nodeDown(ev) {
  ev.stopPropagation();
  const id = ev.currentTarget.dataset.id;
  drag = {id, sx: ev.clientX, sy: ev.clientY, moved: false};
  S.chart.get(id).fixed = true;
}
function bindChart() {
  const svg = $("chart");
  let pan = null;
  svg.addEventListener("pointerdown", (ev) => { pan = {x: ev.clientX, y: ev.clientY, vx: S.view.x, vy: S.view.y}; svg.classList.add("panning"); });
  window.addEventListener("pointermove", (ev) => {
    if (drag) {
      const p = S.chart.get(drag.id);
      p.x += (ev.clientX - drag.sx) / S.view.k; p.y += (ev.clientY - drag.sy) / S.view.k;
      drag.sx = ev.clientX; drag.sy = ev.clientY; drag.moved = true;
      draw(false);
    } else if (pan) {
      S.view.x = pan.vx + ev.clientX - pan.x; S.view.y = pan.vy + ev.clientY - pan.y; draw(false);
    }
  });
  window.addEventListener("pointerup", () => { drag = null; pan = null; svg.classList.remove("panning"); });
  svg.addEventListener("wheel", (ev) => {
    ev.preventDefault();
    const r = svg.getBoundingClientRect(), mx = ev.clientX - r.left, my = ev.clientY - r.top;
    const k2 = Math.max(0.2, Math.min(4, S.view.k * (ev.deltaY < 0 ? 1.12 : 1 / 1.12)));
    S.view.x = mx - ((mx - S.view.x) * k2) / S.view.k; S.view.y = my - ((my - S.view.y) * k2) / S.view.k; S.view.k = k2;
    draw(false);
  }, {passive: false});
  svg.addEventListener("click", () => { if (!S.pathMode) { S.hlNodes.clear(); S.hlEdges.clear(); draw(false); } });
}

/* ------------------------------------------------------- chart actions */
function expand(id) {
  const links = (S.adj.get(id) || []).filter((l) => !S.chart.has(l.to));
  links.sort((a, b) => (S.nodes.get(b.to).poi_score || 0) - (S.nodes.get(a.to).poi_score || 0) || (S.nodes.get(b.to).degree - S.nodes.get(a.to).degree));
  const take = links.slice(0, 30).map((l) => l.to);
  addToChart(take, id);
  toast(`Expanded <b>${esc(label(id))}</b>: +${take.length}${links.length > 30 ? ` (${links.length - 30} more not shown)` : ""}`, "#1f5fa8");
}
function hide(id) { S.chart.delete(id); S.anchors.delete(id); if (S.selected === id) S.selected = null; draw(true); }
function focusOn(ids, edgesToo = true) {
  S.hlNodes = new Set(ids); S.hlEdges = new Set();
  if (edgesToo) S.edges.forEach((e) => { if (S.hlNodes.has(e.source) && S.hlNodes.has(e.target)) S.hlEdges.add(e.i); });
  addToChart(ids.filter((i) => !S.chart.has(i)));
  draw(false);
}
function bfs(a, b, graph) {
  const prev = new Map([[a, null]]), q = [a];
  while (q.length) {
    const v = q.shift();
    if (v === b) break;
    for (const l of graph.get(v) || []) if (!prev.has(l.to)) { prev.set(l.to, {v, e: l.e}); q.push(l.to); }
  }
  if (!prev.has(b)) return null;
  const nodes = [], edges = [];
  for (let v = b; v != null; v = prev.get(v)?.v) { nodes.unshift(v); if (prev.get(v)) edges.unshift(prev.get(v).e); }
  return {nodes, edges};
}
function showPath(a, b) {
  const p = bfs(a, b, S.social) || bfs(a, b, S.adj);
  if (!p) { toast("No link between these entities in the data.", "#5d6b7a"); return; }
  addToChart(p.nodes);
  S.hlNodes = new Set(p.nodes); S.hlEdges = new Set(p.edges.map((e) => e.i));
  draw(false);
  const steps = p.edges.map((e, i) => `<div class="step"><div class="n">${i + 1}</div><div><b>${tlabel(p.nodes[i])}</b> → <b>${tlabel(p.nodes[i + 1])}</b><div class="l">${esc(e.type.replace("_", " "))}${e.count > 1 ? ` ×${e.count}` : ""}${e.first ? " · first " + fmt(e.first) : ""}</div></div></div>`).join("");
  $("details").innerHTML = `<h3>Shortest link: ${p.edges.length} hops</h3>${steps}<div class="callout">Co-commenting on the same post is not counted as contact. A path shows how records connect; whether it means anything is for the analyst to establish.</div>`;
}

/* ------------------------------------------------------------- details */
function nodeClick(id) {
  if (drag?.moved) return;
  if (S.pathMode) {
    if (!S.pathMode.from) { S.pathMode.from = id; toast(`Path from <b>${esc(label(id))}</b>, now pick the target`, "#d9822b"); return; }
    const from = S.pathMode.from; S.pathMode = null; $("tbPath").classList.remove("on");
    showPath(from, id); return;
  }
  select(id);
}
function select(id) {
  S.selected = id;
  const n = S.nodes.get(id);
  if (!S.chart.has(id)) addToChart([id]);
  const rows = [];
  const kv = (k, v, mono) => { if (v != null && v !== "") rows.push(`<div>${k}</div><div class="${mono ? "mono" : ""}">${esc(v)}</div>`); };
  if (n.type === "person") { kv("NID", n.nid, 1); kv("Father", n.father); kv("Mother", n.mother); kv("Address", n.address); kv("Home district", n.district); kv("Phone", n.phone, 1); }
  if (n.type === "account") { kv("Account", n.account, 1); kv("Workplace", n.workplace); kv("Study", n.study); kv("Lives in", n.lives_in); kv("From", n.from); kv("Location", n.loc ? n.loc.join(", ") : null, 1); kv("Flagged posts", n.flagged); }
  if (n.type === "phone") { kv("Number", n.label, 1); }
  if (n.type === "call") { kv("Transcript", n.text); kv("ASR confidence", n.asr_confidence, 1); kv("Audio", n.audio + " (8 kHz)", 1); }
  if (n.type === "report") { kv("Text", n.text); }
  if (n.type === "post") { kv("Page", n.page); kv("Headline", n.label); kv("English", n.text_en); kv("Posted", n.posted, 1); }
  kv("First seen", fmt(n.first), 1);
  const m = [];
  const mk = (k, v) => m.push(`<div>${k}</div><div class="mono">${v}</div>`);
  mk("Links", n.degree); mk("Betweenness", (n.betweenness ?? 0).toFixed(4)); mk("Community", n.community ?? "—");
  mk("Hops to flag", n.hops_to_flag ?? "none"); if (n.poi_score != null) mk("POI score", n.poi_score.toFixed(3));
  const links = (S.adj.get(id) || []).slice().sort((a, b) => (b.e.count || 0) - (a.e.count || 0)).slice(0, 14)
    .map((l) => `<div class="rec" data-go="${esc(l.to)}" style="cursor:pointer"><b>${esc(label(l.to))}</b> <span class="pill">${l.e.type.replace("_", " ")}${l.e.count > 1 ? " ×" + l.e.count : ""}</span></div>`).join("");
  const recs = (S.docsByNode.get(id) || []).slice().sort((a, b) => (b.time || "").localeCompare(a.time || "")).slice(0, 25)
    .map((d) => `<div class="rec ${d.flagged ? "f" : ""}"><div class="t">${fmt(d.time)} · ${d.kind}</div>${esc(d.text).slice(0, 180)}${d.terms?.length ? "<br>" + d.terms.map((t) => `<span class="term">${esc(t)}</span>`).join("") : ""}</div>`).join("");
  $("details").innerHTML = `
    <div class="ent-head"><svg viewBox="0 0 40 40"><use href="#${ICON[n.type]}"/></svg><div><div class="ty">${TYPE_NAME[n.type]}</div><div class="nm">${esc(n.label)}</div></div></div>
    <div class="acts"><button data-a="expand">Expand links</button><button data-a="focus">Focus</button><button data-a="path">Path from here</button><button data-a="records">Search records</button><button data-a="hide">Hide</button></div>
    <div class="kv">${rows.join("")}</div><h3>Metrics</h3><div class="kv">${m.join("")}</div>
    <h3>Linked entities</h3>${links || '<p class="hint">none</p>'}<h3 style="margin-top:10px">Records</h3>${recs || '<p class="hint">none</p>'}`;
  $("details").querySelectorAll("[data-go]").forEach((el) => el.addEventListener("click", () => { addToChart([el.dataset.go], id); select(el.dataset.go); }));
  $("details").querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => {
    const a = b.dataset.a;
    if (a === "expand") expand(id);
    if (a === "hide") hide(id);
    if (a === "focus") focusOn([id, ...(S.adj.get(id) || []).map((l) => l.to).filter((t) => S.chart.has(t))]);
    if (a === "path") { S.pathMode = {from: id}; $("tbPath").classList.add("on"); toast(`Path from <b>${esc(label(id))}</b>: click the target entity`, "#d9822b"); }
    if (a === "records") { const q = n.type === "phone" ? `phone:${n.label}` : n.type === "account" || n.type === "person" ? `name:"${n.label}"` : `id:${id.split(":")[1]}`; $("q").value = q; search(q); }
  }));
  draw(false);
}

/* --------------------------------------------------------------- search */
function parse(q) {
  const toks = q.match(/-?[\w.]+(?:>=|<=|>|<|:)"[^"]*"|-?[\w.]+(?:>=|<=|>|<|:)[^\s]+|"[^"]*"|\S+/g) || [];
  const groups = [[]];
  let neg = false;
  toks.forEach((t) => {
    if (t === "OR") { groups.push([]); return; }
    if (t === "AND") return;
    if (t === "NOT") { neg = true; return; }
    let n = neg; neg = false;
    if (t.startsWith("-") && t.length > 1) { n = true; t = t.slice(1); }
    const m = t.match(/^([\w.]+)(>=|<=|>|<|:)(.*)$/);
    if (m) groups.at(-1).push({field: m[1].toLowerCase(), op: m[2], value: m[3].replace(/^"|"$/g, ""), neg: n});
    else groups.at(-1).push({field: null, op: ":", value: t.replace(/^"|"$/g, ""), neg: n});
  });
  return groups.filter((g) => g.length);
}
function glob(v) { return new RegExp("^" + v.toLowerCase().replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$"); }
function fieldVals(d, f) {
  switch (f) {
    case "kind": return [d.kind];
    case "name": return [d.name];
    case "page": return [d.page];
    case "post": return [d.post];
    case "phone": return d.phones || [];
    case "flagged": return [String(!!d.flagged)];
    case "term": return d.terms || [];
    case "category": return d.categories || [];
    case "source": return [d.source];
    case "id": return [d.id];
    case "nid": return [d.nid];
    case "district": return [d.district];
    case "text": return [d.text];
    case "score": return [d.score ?? 0];
    case "duration": return [d.duration_s ?? 0];
    case "confidence": return [d.asr_confidence ?? 0];
    case "date": return [(d.time || "").slice(0, 10)];
    default: return [];
  }
}
function testTerm(d, t) {
  let ok;
  if (!t.field) {
    const v = t.value.toLowerCase();
    ok = [d.text, d.name, d.id, d.page, ...(d.phones || [])].some((x) => x && String(x).toLowerCase().includes(v));
  } else if (t.op === ":") {
    const vals = fieldVals(d, t.field).filter((x) => x != null).map((x) => String(x).toLowerCase());
    if (t.value.includes("*")) { const re = glob(t.value); ok = vals.some((x) => re.test(x)); }
    else if (["text", "name", "page"].includes(t.field)) ok = vals.some((x) => x.includes(t.value.toLowerCase()));
    else ok = vals.some((x) => x === t.value.toLowerCase());
  } else {
    const num = parseFloat(t.value);
    ok = fieldVals(d, t.field).some((x) => {
      x = parseFloat(x);
      return t.op === ">=" ? x >= num : t.op === "<=" ? x <= num : t.op === ">" ? x > num : x < num;
    });
  }
  return t.neg ? !ok : ok;
}
function search(q) {
  const groups = parse(q.trim());
  S.query = q.trim(); S.qgroups = groups;
  let hits = S.docs.filter((d) => !groups.length || groups.some((g) => g.every((t) => testTerm(d, t))));
  S.allHits = hits;
  hist();
  if (S.range) hits = hits.filter((d) => d.time && d.time >= S.range[0] && d.time <= S.range[1]);
  hits.sort((a, b) => (a.time ? 0 : 1) - (b.time ? 0 : 1) || (a.time || "").localeCompare(b.time || ""));
  S.hits = hits;
  $("hitCount").textContent = hits.length.toLocaleString();
  $("hitQuery").textContent = q ? `for ${q}` : "(all sources)";
  const words = groups.flat().filter((t) => !t.neg && (!t.field || t.field === "text" || t.field === "term")).map((t) => t.value).filter(Boolean);
  const mark = (s) => { let h = esc(s); words.forEach((w) => { const re = new RegExp(esc(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"); h = h.replace(re, (m) => `<mark>${m}</mark>`); }); return h; };
  $("hits").innerHTML = hits.slice(0, 500).map((d, i) => `<tr data-i="${i}"><td class="mono">${fmt(d.time)}</td><td><span class="pill ${d.flagged ? "f" : ""}">${d.kind}${d.flagged ? " ⚑" : ""}</span></td><td class="mono">${esc(d.name || (d.phones || []).join(" → ") || "")}</td><td>${mark(d.text).slice(0, 400)}</td><td class="mono">${esc(d.source)}</td></tr>`).join("")
    + (hits.length > 500 ? `<tr><td colspan="5" class="hint">${hits.length - 500} more — narrow the query or the time range</td></tr>` : "");
  $("hits").querySelectorAll("tr[data-i]").forEach((tr) => tr.addEventListener("click", () => openDoc(S.hits[+tr.dataset.i])));
}
function openDoc(d) {
  const ids = (d.nodes || []).filter((n) => S.nodes.has(n));
  addToChart(ids);
  const main = ids.find((i) => i.startsWith("acc:") || i.startsWith("call:") || i.startsWith("report:") || i.startsWith("person:")) || ids[0];
  if (main) select(main);
  focusOn(ids);
}

/* ------------------------------------------------------------ histogram */
const H0 = "2021-03-10", H1 = "2021-05-22";
function hist() {
  const svg = $("hist"); svg.textContent = "";
  const W = svg.getBoundingClientRect().width || 900, Hh = 64;
  svg.setAttribute("viewBox", `0 0 ${W} ${Hh}`);
  const day0 = ts(H0 + " 00:00:00"), days = Math.round((ts(H1 + " 00:00:00") - day0) / 864e5) + 1;
  const all = new Array(days).fill(0), fl = new Array(days).fill(0);
  (S.allHits || []).forEach((d) => { if (!d.time) return; const k = Math.floor((ts(d.time) - day0) / 864e5); if (k >= 0 && k < days) { all[k]++; if (d.flagged) fl[k]++; } });
  const mx = Math.max(...all, 1), bw = W / days;
  const inR = (k) => { if (!S.range) return true; const s = new Date(day0 + k * 864e5).toISOString().slice(0, 10); return s >= S.range[0].slice(0, 10) && s <= S.range[1].slice(0, 10); };
  for (let k = 0; k < days; k++) {
    const h = (all[k] / mx) * (Hh - 14);
    sv("rect", {x: k * bw + 0.5, y: Hh - 12 - h, width: Math.max(1, bw - 1), height: h, fill: inR(k) ? "#5b8fd1" : "#c9d6e6"}, svg);
    if (fl[k]) { const hf = Math.max(3, (fl[k] / mx) * (Hh - 14)); sv("rect", {x: k * bw + 0.5, y: Hh - 12 - hf, width: Math.max(1, bw - 1), height: hf, fill: "#c0392b"}, svg); }
    const dt = new Date(day0 + k * 864e5);
    if (dt.getUTCDate() === 1 || dt.getUTCDate() === 15) { const t = sv("text", {x: k * bw + 2, y: Hh - 1, "font-size": 10, fill: "#5d6b7a"}, svg); t.textContent = dt.toISOString().slice(5, 10); }
  }
  if (S.tmax && S.replay) { const x = ((ts(S.tmax) - day0) / 864e5) * bw; sv("line", {x1: x, x2: x, y1: 0, y2: Hh - 12, stroke: "#d9822b", "stroke-width": 2}, svg); }
  S.histGeom = {day0, bw, days};
  $("histLabel").textContent = `Events per day — ${S.allHits?.length?.toLocaleString() || 0} matching (red = flagged)`;
}
function bindHist() {
  const svg = $("hist");
  let start = null, box = null;
  const dayAt = (ev) => { const r = svg.getBoundingClientRect(); const k = Math.floor(((ev.clientX - r.left) / r.width) * S.histGeom.days); return Math.max(0, Math.min(S.histGeom.days - 1, k)); };
  svg.addEventListener("pointerdown", (ev) => { start = dayAt(ev); });
  svg.addEventListener("pointerup", (ev) => {
    if (start == null) return;
    const end = dayAt(ev); const [a, b] = [Math.min(start, end), Math.max(start, end)]; start = null;
    const d = (k) => new Date(S.histGeom.day0 + k * 864e5).toISOString().slice(0, 10);
    S.range = [d(a) + " 00:00:00", d(b) + " 23:59:59"];
    $("rangeLabel").textContent = a === b ? d(a) : `${d(a)} → ${d(b)}`;
    search(S.query || ""); draw(true);
  });
  $("clearRange").addEventListener("click", () => { S.range = null; $("rangeLabel").textContent = "All time"; search(S.query || ""); draw(true); });
}

/* ------------------------------------------------------------- left tabs */
function leftTab(tab) {
  document.querySelectorAll("#leftTabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
  const P = $("leftPane"), s = S.sum;
  if (tab === "poi") {
    const w = s.poi_weights;
    P.innerHTML = `<h3>Ranked subjects</h3><p class="hint">Score = ${w.content}·content + ${w.proximity}·proximity + ${w.bridging}·bridging + ${w.influence}·influence. Weights are illustrative and shown so they can be challenged.</p>` +
      s.poi_top.slice(0, 12).map((p, i) => `<div class="poi" data-i="${i}"><div class="row"><span class="name">${esc(p.label)}</span><span class="score">${p.poi_score.toFixed(3)}</span></div>
      <div class="hint">${p.type === "person" ? "resolved person" : "unresolved account"} · ${p.accounts.length} acct · ${p.phones.length} phone${p.hops_to_flag != null ? ` · ${p.hops_to_flag} hop${p.hops_to_flag === 1 ? "" : "s"} to a flag` : ""}</div>
      <div class="bars">${["content", "proximity", "bridging", "influence"].map((k) => `<span>${k}</span><span class="bar ${k === "content" ? "c" : ""}"><i style="width:${(p.parts[k] * 100).toFixed(0)}%"></i></span>`).join("")}</div></div>`).join("");
    P.querySelectorAll(".poi").forEach((el) => el.addEventListener("click", () => { const p = s.poi_top[+el.dataset.i]; focusOn(p.members); select(p.id); }));
  }
  if (tab === "flags") {
    P.innerHTML = `<h3>${s.flagged.total} flagged records</h3><p class="hint">Lexicon match, threshold ${s.lexicon.threshold}. Each flag lists the terms that fired.</p>` +
      s.flagged.items.map((f, i) => `<div class="flag" data-i="${i}"><div class="t">${fmt(f.time)} · ${f.kind} · score ${f.score}</div>${esc(f.text)}<br>${f.terms.map((t) => `<span class="term">${esc(t)}</span>`).join("")}</div>`).join("");
    P.querySelectorAll(".flag").forEach((el) => el.addEventListener("click", () => { const f = s.flagged.items[+el.dataset.i]; const d = S.docs.find((x) => x.id === f.id); if (d) openDoc(d); }));
  }
  if (tab === "viral") {
    P.innerHTML = `<h3>Comment rate per post</h3><select class="post" id="postSel">${S.vir.posts.map((p) => `<option value="${p.post_id}" ${S.vir.bursts.some((b) => b.post_id === p.post_id) ? "selected" : ""}>${p.post_id} · ${esc(p.post_text_en)}</option>`).join("")}</select><div class="viz" id="viz"></div><div id="vizTxt"></div>`;
    const drawViz = () => {
      const p = S.vir.posts.find((x) => x.post_id === $("postSel").value), b = S.vir.bursts.find((x) => x.post_id === p.post_id);
      const W = 270, Hh = 150, n = 48, bins = p.bins.slice(0, n), mx = Math.max(S.vir.threshold * 1.2, ...bins), bw = W / n;
      let svg = `<svg viewBox="0 0 ${W} ${Hh + 18}">`;
      bins.forEach((v, i) => { const h = (v / mx) * Hh; svg += `<rect x="${i * bw + 0.5}" y="${Hh - h}" width="${bw - 1}" height="${h}" fill="${p.burst_bins.includes(i) ? "#d9822b" : "#5b8fd1"}"/>`; });
      const ty = Hh - (S.vir.threshold / mx) * Hh;
      svg += `<line x1="0" x2="${W}" y1="${ty}" y2="${ty}" stroke="#c0392b" stroke-dasharray="4 3"/><text x="${W - 2}" y="${ty - 3}" font-size="9" text-anchor="end" fill="#c0392b">burst threshold ${S.vir.threshold}</text>`;
      if (b?.trigger) { const mins = (ts(b.trigger.time) - ts(p.post_time)) / 6e4, x = (mins / 5) * bw; svg += `<line x1="${x}" x2="${x}" y1="0" y2="${Hh}" stroke="#18222e" stroke-width="1.5"/><text x="${x + 3}" y="10" font-size="9" fill="#18222e">trigger comment</text>`; }
      [0, 12, 24, 36].forEach((k) => (svg += `<text x="${k * bw}" y="${Hh + 13}" font-size="9" fill="#5d6b7a">+${k * 5}m</text>`));
      $("viz").innerHTML = svg + "</svg>";
      $("vizTxt").innerHTML = b ? `<div class="callout"><b>Burst at ${b.onset.slice(11, 16)}</b>: ${b.comments_30min_before} comments in the 30 min before, ${b.comments_30min_after} in the 30 min after (peak ${b.peak_per_5min} per 5 min).<br><br>Trigger: <b>${esc(b.trigger.display_name)}</b> at ${b.trigger.time.slice(11, 16)} — ${b.trigger.replies_within_1h} direct replies within an hour.<br><i>${esc(b.trigger.text)}</i><br><br><button id="showTrig">Show trigger and repliers on chart</button></div>` : `<p class="hint">${p.comments} comments, peak ${p.peak} per 5 min — no burst above the pooled threshold.</p>`;
      $("showTrig")?.addEventListener("click", () => { const ids = [b.trigger.account, ...S.edges.filter((e) => e.type === "replied" && e.target === b.trigger.account).map((e) => e.source)]; focusOn(ids); select(b.trigger.account); });
    };
    $("postSel").addEventListener("change", drawViz); drawViz();
  }
  if (tab === "case") {
    const c = s.case_study, st = s.stream;
    P.innerHTML = c ? `<h3>From an ordinary commenter to a tip-line number</h3><p class="hint">Analyst question: how is <b>${esc(label(c.from))}</b> connected to the phone named in tip report ${esc(c.via_report.replace("report:", ""))}?</p>` +
      c.steps.map((x, i) => `<div class="step"><div class="n">${i + 1}</div><div><b>${tlabel(x.from)}</b> → <b>${tlabel(x.to)}</b><div class="l">${esc((x.type || "").replace("_", " "))}${x.count > 1 ? ` ×${x.count}` : ""}${x.first ? " · " + fmt(x.first) : ""}</div></div></div>`).join("") +
      `<button id="showCase">Show path on chart</button>
       <div class="callout"><b>${c.hops} hops</b> separate her from the subject, and the link chain formed by <b>${st ? fmt(st.case_path_first_available) : "—"}</b>, minutes after her reply. Her own record is one comment asking for calm and one 38-second incoming call. Her person-of-interest score is ${c.from_score?.toFixed(3) ?? "—"} (rank ${c.from_rank ?? "—"} of ${c.subjects ?? "—"}), so the score keeps her off the shortlist even though the path exists. This is why a path is a lead, not evidence: the same speed that finds a handler can put an innocent person on a chart.</div>
       <h3 style="margin-top:12px">Pipeline run</h3><div class="kv">
       ${Object.entries(s.sources).map(([k, v]) => `<div>${esc(k)}</div><div class="mono">${v} records</div>`).join("")}
       <div>quarantined</div><div class="mono">${s.quarantined}</div><div>entities</div><div class="mono">${s.graph.nodes} nodes / ${s.graph.edges} links</div>
       <div>resolved</div><div class="mono">${s.resolution.linked} accounts → persons</div><div>batch run</div><div class="mono">${s.timing_s.total} s</div>
       ${st ? `<div>stream</div><div class="mono">${st.batches} × ${st.window_min}-min batches, median ${st.batch_ms_median} ms</div><div>alert latency</div><div class="mono">median ${st.alert_latency_s_median} s, max ${st.alert_latency_s_max} s</div>` : ""}</div>` : "<p>No case study in this run.</p>";
    $("showCase")?.addEventListener("click", () => showPath(c.from, c.to));
  }
}

/* --------------------------------------------------------------- replay */
const R0 = "2021-05-20 18:00:00", R1 = "2021-05-21 01:00:00", RDUR = 45000;
function replay() {
  if (S.replay) { stopReplay(); return; }
  networkOfInterest();
  S.replay = {t0: performance.now(), last: R0, shown: new Set()};
  S.tmax = R0;
  $("replayBtn").classList.add("on"); $("replayBtn").textContent = "■ Stop";
  $("clock").classList.add("on");
  const flagged = S.docs.filter((d) => d.flagged && d.time >= R0 && d.time <= R1);
  const pathAt = S.sum.stream?.case_path_first_available;
  const stepAt = (f) => {
    if (!S.replay) return;
    const t = new Date(ts(R0) + f * (ts(R1) - ts(R0))).toISOString().replace("T", " ").slice(0, 19);
    flagged.forEach((d) => { if (d.time > S.replay.last && d.time <= t) toast(`<b>ALERT ${d.time.slice(11, 16)}</b> ${d.kind}: ${esc(d.text).slice(0, 90)}<br>${d.terms.map((x) => `<span class="term">${esc(x)}</span>`).join("")}`); });
    if (pathAt && pathAt > S.replay.last && pathAt <= t) toast(`<b>LINK ${pathAt.slice(11, 16)}</b> path formed: ordinary commenter → subject → handler`, "#d9822b");
    S.replay.last = t; S.tmax = t;
    const n = S.docs.filter((d) => d.kind === "comment" && d.post === "POST10" && d.time <= t).length;
    $("clock").textContent = `${t.slice(0, 16)} · ${n} comments on POST10`;
    hist(); draw(false);
  };
  window.__replayAt = stepAt;
  const step = () => {
    if (!S.replay) return;
    const f = Math.min(1, (performance.now() - S.replay.t0) / RDUR);
    stepAt(f);
    if (f < 1) S.replayTimer = requestAnimationFrame(step);
    else setTimeout(stopReplay, 2500);
  };
  if (new URLSearchParams(location.search).has("capture")) { stepAt(0); return; }
  if (!S.raf) S.raf = requestAnimationFrame(loop);
  step();
}
function stopReplay() {
  cancelAnimationFrame(S.replayTimer);
  S.replay = null; S.tmax = null;
  $("replayBtn").classList.remove("on"); $("replayBtn").textContent = "▶ Live replay";
  $("clock").classList.remove("on"); hist(); draw(true);
}
function toast(html, color) {
  const el = document.createElement("div");
  el.className = "toast"; el.innerHTML = html;
  if (color) el.style.borderLeftColor = color;
  $("toasts").prepend(el);
  setTimeout(() => el.remove(), new URLSearchParams(location.search).has("capture") ? 30000 : 6500);
  while ($("toasts").children.length > 5) $("toasts").lastChild.remove();
}

/* ------------------------------------------------------------------ UI */
function legend() {
  const items = Object.entries(TYPE_NAME).map(([k, v]) => `<span><svg viewBox="0 0 40 40"><use href="#${ICON[k]}"/></svg>${v}</span>`);
  items.push('<span><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="none" stroke="#c0392b" stroke-width="5"/></svg>flagged</span>');
  items.push('<span><svg viewBox="0 0 40 40"><path d="M2 20h36" stroke="#d9822b" stroke-width="4" stroke-dasharray="7 5"/></svg>possible alias</span>');
  items.push('<span><svg viewBox="0 0 40 40"><path d="M2 20h36" stroke="#2e7d4f" stroke-width="5"/></svg>calls</span>');
  $("legend").innerHTML = items.join("");
}
function bindUI() {
  bindChart(); bindHist();
  $("searchForm").addEventListener("submit", (ev) => { ev.preventDefault(); search($("q").value); });
  document.querySelectorAll("#leftTabs button").forEach((b) => b.addEventListener("click", () => leftTab(b.dataset.tab)));
  $("tbFit").addEventListener("click", fit);
  $("tbNet").addEventListener("click", networkOfInterest);
  $("tbClear").addEventListener("click", clearChart);
  $("tbPath").addEventListener("click", () => { S.pathMode = S.pathMode ? null : {}; $("tbPath").classList.toggle("on", !!S.pathMode); if (S.pathMode) toast("Click the first entity, then the second.", "#d9822b"); });
  $("tbLayout").addEventListener("change", (ev) => { S.layout = ev.target.value; S.chart.forEach((p) => { p.fixed = false; }); relayout(); setTimeout(fit, 700); });
  $("tbLabels").addEventListener("change", (ev) => { S.labels = ev.target.checked; draw(false); });
  $("replayBtn").addEventListener("click", replay);
  $("addHits").addEventListener("click", () => { const ids = new Set(); S.hits.slice(0, 120).forEach((d) => (d.nodes || []).forEach((n) => ids.add(n))); addToChart([...ids]); setTimeout(fit, 700); });
  $("exportHits").addEventListener("click", () => {
    const rows = [["time", "kind", "id", "who", "phones", "flagged", "score", "text", "source"]].concat(S.hits.map((d) => [d.time, d.kind, d.id, d.name || "", (d.phones || []).join(" "), !!d.flagged, d.score ?? "", d.text, d.source]));
    const csv = rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], {type: "text/csv"})); a.download = "search_results.csv"; a.click();
  });
  window.addEventListener("resize", () => hist());
  const params = new URLSearchParams(location.search);
  if (params.get("q")) { $("q").value = params.get("q"); }
}
boot().then(() => { const p = new URLSearchParams(location.search); if (p.get("q")) search(p.get("q")); if (p.has("replay")) replay(); });
