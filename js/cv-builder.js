/* CV builder: tick sections, edit/add/delete content, then download a tailored PDF or Word file.
   Everything happens in the visitor's browser; nothing is sent anywhere and the public site is unchanged. */
(function () {
  "use strict";
  var STORE_KEY = "ahn-cv-draft-v1";
  var BASE = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.replace(/js\/cv-builder\.js.*$/, "") : "../";
  })();

  var state = null;     // working copy of the CV
  var preset = "standard";
  var modal = null;

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function loadDraft() {
    try { var raw = localStorage.getItem(STORE_KEY); if (raw) { var d = JSON.parse(raw); if (d && d.cv) { preset = d.preset || "standard"; return d.cv; } } } catch (e) {}
    return null;
  }
  function saveDraft(silent) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ preset: preset, cv: state })); if (!silent) flash("Draft saved in this browser."); }
    catch (e) { if (!silent) flash("Could not save in this browser (private mode?). Your download still works."); }
  }

  function applyPreset(name) {
    var p = window.CV_PRESETS[name]; if (!p) return;
    preset = name;
    var byId = {}; state.sections.forEach(function (s) { byId[s.id] = s; });
    var ordered = [];
    p.order.forEach(function (id) { if (byId[id]) { ordered.push(byId[id]); delete byId[id]; } });
    Object.keys(byId).forEach(function (id) { ordered.push(byId[id]); }); // custom sections keep their place at the end
    state.sections = ordered;
    state.sections.forEach(function (s) {
      if (p.order.indexOf(s.id) >= 0) s.include = p.off.indexOf(s.id) < 0;
      if (s.id === "interests") {
        var def = window.CV_DEFAULT.sections.filter(function (x) { return x.id === "interests"; })[0];
        s.text = p.interests || def.text;
      }
    });
  }

  /* ---------------- UI ---------------- */
  function open() {
    if (!state) { state = loadDraft() || clone(window.CV_DEFAULT); }
    if (!modal) build();
    render();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".cvb-close").focus();
  }
  function close() { modal.hidden = true; document.body.style.overflow = ""; }

  function build() {
    modal = document.createElement("div");
    modal.className = "cvb-overlay";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="cvb" role="dialog" aria-modal="true" aria-labelledby="cvb-title">' +
      '<div class="cvb-head"><h2 id="cvb-title">Tailor CV</h2>' +
      '<button class="cvb-close" type="button" aria-label="Close">&times;</button></div>' +
      '<div class="cvb-body">' +
      '<p class="cvb-note">Tick the sections to include, edit any text, add or delete items, then download. Changes only affect your download; the public CV on this website stays the same.</p>' +
      '<div class="cvb-presets" role="group" aria-label="Tailor for"><span>Tailor for:</span></div>' +
      '<details class="cvb-header-edit"><summary>Name and contact lines</summary><div class="cvb-hdr"></div></details>' +
      '<div class="cvb-sections"></div>' +
      '<div class="cvb-add"><button type="button" class="cvb-btn ghost" data-act="add-section">+ Add a section</button></div>' +
      '</div>' +
      '<div class="cvb-foot">' +
      '<span class="cvb-flash" aria-live="polite"></span>' +
      '<button type="button" class="cvb-btn ghost" data-act="reset">Reset to original</button>' +
      '<button type="button" class="cvb-btn ghost" data-act="save">Save draft</button>' +
      '<button type="button" class="cvb-btn ghost" data-act="docx">Save &amp; download Word</button>' +
      '<button type="button" class="cvb-btn" data-act="pdf">Save &amp; download PDF</button>' +
      '</div></div>';
    document.body.appendChild(modal);

    var pr = modal.querySelector(".cvb-presets");
    Object.keys(window.CV_PRESETS).forEach(function (k) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "cvb-chip"; b.dataset.preset = k; b.textContent = window.CV_PRESETS[k].label;
      pr.appendChild(b);
    });

    modal.addEventListener("click", onClick);
    modal.addEventListener("input", onInput);
    modal.addEventListener("change", onInput);
    modal.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    modal.addEventListener("mousedown", function (e) { if (e.target === modal) close(); });
  }

  function render() {
    modal.querySelectorAll(".cvb-chip").forEach(function (b) { b.classList.toggle("on", b.dataset.preset === preset); });
    var h = state.header;
    modal.querySelector(".cvb-hdr").innerHTML =
      field("Name", "hdr.name", h.name) + field("Contact line 1", "hdr.contact1", h.contact1) + field("Contact line 2", "hdr.contact2", h.contact2);

    var wrap = modal.querySelector(".cvb-sections");
    var openIds = {};
    wrap.querySelectorAll(".cvb-sec.open").forEach(function (el) { openIds[el.dataset.i] = true; });
    wrap.innerHTML = state.sections.map(function (s, i) { return sectionHTML(s, i, openIds[i]); }).join("");
  }

  function field(label, path, val, area) {
    return '<label class="cvb-field"><span>' + esc(label) + '</span>' +
      (area ? '<textarea data-path="' + path + '" rows="' + Math.max(2, Math.min(10, String(val || "").split("\n").length + 1)) + '">' + esc(val) + '</textarea>'
            : '<input type="text" data-path="' + path + '" value="' + esc(val) + '">') + '</label>';
  }

  function sectionHTML(s, i, isOpen) {
    var body = "";
    if (s.type === "paragraph") {
      body = field("Text", "s." + i + ".text", s.text, true);
    } else if (s.type === "list") {
      body = field("One item per line. Use **double stars** for bold and *single stars* for italic.", "s." + i + ".lines", (s.lines || []).join("\n"), true);
    } else {
      body = (s.items || []).map(function (it, j) {
        var p = "s." + i + ".items." + j + ".";
        return '<div class="cvb-entry"><div class="cvb-grid">' +
          field("Title", p + "title", it.title) + field("Dates", p + "date", it.date) +
          field("Organisation", p + "org", it.org) + field("Location", p + "location", it.location) + '</div>' +
          field("Bullet points (one per line)", p + "bullets", (it.bullets || []).join("\n"), true) +
          '<div class="cvb-row-actions">' +
          '<button type="button" class="cvb-mini" data-act="entry-up" data-i="' + i + '" data-j="' + j + '">Move up</button>' +
          '<button type="button" class="cvb-mini danger" data-act="entry-del" data-i="' + i + '" data-j="' + j + '">Delete this entry</button></div></div>';
      }).join("") + '<button type="button" class="cvb-mini" data-act="entry-add" data-i="' + i + '">+ Add entry</button>';
    }
    return '<div class="cvb-sec' + (isOpen ? " open" : "") + (s.include ? "" : " off") + '" data-i="' + i + '">' +
      '<div class="cvb-sec-head">' +
      '<label class="cvb-tick"><input type="checkbox" data-path="s.' + i + '.include"' + (s.include ? " checked" : "") + '><span class="sr">Include</span></label>' +
      '<input class="cvb-sec-title" type="text" data-path="s.' + i + '.title" value="' + esc(s.title) + '" aria-label="Section title">' +
      '<button type="button" class="cvb-mini" data-act="up" data-i="' + i + '" aria-label="Move section up">&uarr;</button>' +
      '<button type="button" class="cvb-mini" data-act="down" data-i="' + i + '" aria-label="Move section down">&darr;</button>' +
      '<button type="button" class="cvb-mini" data-act="toggle" data-i="' + i + '">' + (isOpen ? "Done" : "Edit") + '</button>' +
      '<button type="button" class="cvb-mini danger" data-act="del" data-i="' + i + '" aria-label="Delete section">Delete</button>' +
      '</div><div class="cvb-sec-body">' + body + '</div></div>';
  }

  function setPath(path, el) {
    var parts = path.split(".");
    if (parts[0] === "hdr") { state.header[parts[1]] = el.value; return; }
    var s = state.sections[+parts[1]];
    if (parts[2] === "include") { s.include = el.checked; el.closest(".cvb-sec").classList.toggle("off", !el.checked); return; }
    if (parts[2] === "lines") { s.lines = el.value.split("\n").map(function (x) { return x.trim(); }).filter(Boolean); return; }
    if (parts[2] === "items") {
      var it = s.items[+parts[3]];
      if (parts[4] === "bullets") it.bullets = el.value.split("\n").map(function (x) { return x.trim(); }).filter(Boolean);
      else it[parts[4]] = el.value;
      return;
    }
    s[parts[2]] = el.value;
  }

  function onInput(e) { var p = e.target.dataset && e.target.dataset.path; if (p) setPath(p, e.target); }

  function onClick(e) {
    var t = e.target.closest("button"); if (!t) return;
    if (t.classList.contains("cvb-close")) return close();
    if (t.dataset.preset) {
      if (!confirm("Apply the " + window.CV_PRESETS[t.dataset.preset].label + " version? This sets the section order, which sections are ticked and the research-interests text. Your other edits stay.")) return;
      applyPreset(t.dataset.preset); render(); return;
    }
    var act = t.dataset.act, i = +t.dataset.i, j = +t.dataset.j, S = state.sections;
    if (act === "toggle") { var el = t.closest(".cvb-sec"); el.classList.toggle("open"); t.textContent = el.classList.contains("open") ? "Done" : "Edit"; return; }
    if (act === "up" && i > 0) { S.splice(i - 1, 0, S.splice(i, 1)[0]); }
    else if (act === "down" && i < S.length - 1) { S.splice(i + 1, 0, S.splice(i, 1)[0]); }
    else if (act === "del") { if (!confirm('Delete the section "' + S[i].title + '" from your CV? (Untick it instead to hide it for now.)')) return; S.splice(i, 1); }
    else if (act === "entry-add") { S[i].items.push({ title: "New entry", date: "", org: "", location: "", bullets: [] }); render(); openSec(i); return; }
    else if (act === "entry-del") { if (!confirm("Delete this entry?")) return; S[i].items.splice(j, 1); render(); openSec(i); return; }
    else if (act === "entry-up") { if (j > 0) S[i].items.splice(j - 1, 0, S[i].items.splice(j, 1)[0]); render(); openSec(i); return; }
    else if (act === "add-section") { addSection(); return; }
    else if (act === "reset") { if (!confirm("Discard all your changes and go back to the original CV?")) return; state = clone(window.CV_DEFAULT); preset = "standard"; try { localStorage.removeItem(STORE_KEY); } catch (x) {} }
    else if (act === "save") { saveDraft(); return; }
    else if (act === "pdf") { saveDraft(true); download("pdf", t); return; }
    else if (act === "docx") { saveDraft(true); download("docx", t); return; }
    render();
  }

  function openSec(i) { var el = modal.querySelector('.cvb-sec[data-i="' + i + '"]'); if (el) { el.classList.add("open"); el.querySelector('[data-act="toggle"]').textContent = "Done"; } }

  function addSection() {
    var kind = prompt("What kind of section?\n1 = Entries with title, dates and bullet points (e.g. Awards, Presentations)\n2 = Simple list, one line per item\n3 = Paragraph of text", "1");
    if (!kind) return;
    var title = prompt("Section title", "Awards and Honors"); if (!title) return;
    var s = { id: "custom-" + Date.now(), title: title, include: true };
    if (kind === "3") { s.type = "paragraph"; s.text = ""; }
    else if (kind === "2") { s.type = "list"; s.lines = []; }
    else { s.type = "entries"; s.items = [{ title: "New entry", date: "", org: "", location: "", bullets: [] }]; }
    state.sections.push(s); render(); openSec(state.sections.length - 1);
    modal.querySelector('.cvb-sec[data-i="' + (state.sections.length - 1) + '"]').scrollIntoView({ block: "center" });
  }

  var flashTimer;
  function flash(msg) { var f = modal.querySelector(".cvb-flash"); f.textContent = msg; clearTimeout(flashTimer); flashTimer = setTimeout(function () { f.textContent = ""; }, 4000); }

  /* ---------------- shared helpers ---------------- */
  function parseRuns(text) {   // **bold**, *italic*
    var out = [], re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g, last = 0, m;
    text = String(text || "");
    while ((m = re.exec(text))) {
      if (m.index > last) out.push({ t: text.slice(last, m.index) });
      var tok = m[0];
      if (tok.indexOf("**") === 0) out.push({ t: tok.slice(2, -2), b: true }); else out.push({ t: tok.slice(1, -1), i: true });
      last = m.index + tok.length;
    }
    if (last < text.length) out.push({ t: text.slice(last) });
    return out;
  }
  function included() { return state.sections.filter(function (s) { return s.include && !isEmpty(s); }); }
  function isEmpty(s) {
    if (s.type === "paragraph") return !String(s.text || "").trim();
    if (s.type === "list") return !(s.lines || []).length;
    return !(s.items || []).length;
  }
  function fileBase() { return (window.CV_PRESETS[preset] || window.CV_PRESETS.standard).file; }

  var loaded = {};
  function loadScript(src) {
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise(function (res, rej) {
      var el = document.createElement("script"); el.src = src; el.onload = res;
      el.onerror = function () { delete loaded[src]; rej(new Error("Could not load " + src)); };
      document.head.appendChild(el);
    });
    return loaded[src];
  }
  function saveBlob(blob, name) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  function download(kind, btn) {
    var label = btn.textContent; btn.disabled = true; btn.textContent = "Preparing…";
    var job = kind === "pdf"
      ? loadScript(BASE + "vendor/pdf-lib.min.js").then(makePdf).then(function (b) { saveBlob(b, fileBase() + ".pdf"); })
      : loadScript(BASE + "vendor/docx.umd.js").then(makeDocx).then(function (b) { saveBlob(b, fileBase() + ".docx"); });
    job.then(function () { flash("Downloaded. Your draft is saved in this browser."); })
       .catch(function (err) { console.error(err); flash("Sorry, the download failed: " + err.message); })
       .then(function () { btn.disabled = false; btn.textContent = label; });
  }

  /* ---------------- PDF (text-based, ATS-friendly) ---------------- */
  var MAP = { "→": "->", "←": "<-", "≥": ">=", "≤": "<=", "≈": "~", " ": " ", " ": " ", " ": " " };
  function makePdf() {
    var L = window.PDFLib, W = 612, H = 792, M = 54, CW = W - 2 * M;
    return L.PDFDocument.create().then(function (doc) {
      doc.setTitle(state.header.name + " - Curriculum Vitae");
      doc.setAuthor(state.header.name);
      doc.setCreator("abrarhayatnadim.github.io CV builder");
      return Promise.all([doc.embedFont(L.StandardFonts.Helvetica), doc.embedFont(L.StandardFonts.HelveticaBold),
        doc.embedFont(L.StandardFonts.HelveticaOblique), doc.embedFont(L.StandardFonts.HelveticaBoldOblique)])
      .then(function (f) {
        var F = { r: f[0], b: f[1], i: f[2], bi: f[3] }, page = doc.addPage([W, H]), y = H - M;
        var ok = {};
        function clean(s) {
          s = String(s || "").replace(/[→←≥≤≈   ]/g, function (c) { return MAP[c]; });
          var out = "";
          for (var k = 0; k < s.length; k++) {
            var ch = s[k];
            if (ok[ch] === undefined) { try { F.r.encodeText(ch); ok[ch] = true; } catch (e) { ok[ch] = false; } }
            out += ok[ch] ? ch : "?";
          }
          return out;
        }
        function font(run) { return run.b && run.i ? F.bi : run.b ? F.b : run.i ? F.i : F.r; }
        function need(h) { if (y - h < M) { page = doc.addPage([W, H]); y = H - M; } }
        function lineH(size) { return size * 1.28; }
        // wrap runs into lines of words, each word with its font
        function layout(runs, size, width) {
          var words = [];
          runs.forEach(function (r) {
            clean(r.t).split(/(\s+)/).forEach(function (w) { if (w === "") return; words.push({ w: w, f: font(r), sp: /^\s+$/.test(w) }); });
          });
          var lines = [], cur = [], cw = 0;
          words.forEach(function (wd) {
            var ww = wd.f.widthOfTextAtSize(wd.sp ? " " : wd.w, size);
            if (wd.sp) { if (cur.length) { cur.push({ w: " ", f: wd.f, width: ww }); cw += ww; } return; }
            if (cw + ww > width && cur.length) {
              while (cur.length && cur[cur.length - 1].w === " ") { cw -= cur.pop().width; }
              lines.push(cur); cur = []; cw = 0;
            }
            cur.push({ w: wd.w, f: wd.f, width: ww }); cw += ww;
          });
          while (cur.length && cur[cur.length - 1].w === " ") cur.pop();
          if (cur.length) lines.push(cur);
          return lines;
        }
        function drawRuns(runs, size, x, width, opt) {
          opt = opt || {};
          var lines = layout(runs, size, width);
          lines.forEach(function (ln, idx) {
            need(lineH(size));
            var total = ln.reduce(function (a, b) { return a + b.width; }, 0);
            var xx = opt.center ? M + (CW - total) / 2 : (idx === 0 ? x : (opt.hang != null ? opt.hang : x));
            // merge consecutive same-font words (with their real spaces) so extracted text keeps word gaps
            var segs = [];
            ln.forEach(function (wd) {
              var last = segs[segs.length - 1];
              if (last && last.f === wd.f) { last.t += wd.w; last.width += wd.width; }
              else segs.push({ t: wd.w, f: wd.f, width: wd.width });
            });
            segs.forEach(function (sg) { page.drawText(sg.t, { x: xx, y: y - size, size: size, font: sg.f }); xx += sg.width; });
            y -= lineH(size);
          });
        }
        function rightText(t, size, f) { var s = clean(t); var w = f.widthOfTextAtSize(s, size); page.drawText(s, { x: W - M - w, y: y - size, size: size, font: f }); return w; }

        // Header
        drawRuns([{ t: state.header.name, b: true }], 18, M, CW, { center: true }); y -= 2;
        if (state.header.contact1) drawRuns([{ t: state.header.contact1 }], 9.5, M, CW, { center: true });
        if (state.header.contact2) drawRuns([{ t: state.header.contact2 }], 9.5, M, CW, { center: true });
        y -= 4;

        var BS = 10;
        included().forEach(function (s) {
          need(40); y -= 6;
          drawRuns([{ t: s.title.toUpperCase(), b: true }], 11, M, CW);
          page.drawLine({ start: { x: M, y: y + 2 }, end: { x: W - M, y: y + 2 }, thickness: 0.6 });
          y -= 4;
          if (s.type === "paragraph") drawRuns(parseRuns(s.text), BS, M, CW);
          else if (s.type === "list") s.lines.forEach(function (l) { drawRuns(parseRuns(l), BS, M, CW, { hang: M + 12 }); y -= 2; });
          else s.items.forEach(function (it, k) {
            need(lineH(BS) * 3);
            if (k) y -= 4;
            var dw = it.date ? F.r.widthOfTextAtSize(clean(it.date), BS) + 12 : 0;
            var top = y; if (it.date) rightText(it.date, BS, F.r); y = top;
            drawRuns([{ t: it.title, b: true }], BS, M, CW - dw);
            if (it.org || it.location) {
              var top2 = y, lw = it.location ? F.i.widthOfTextAtSize(clean(it.location), BS) + 12 : 0;
              if (it.location) rightText(it.location, BS, F.i); y = top2;
              drawRuns([{ t: it.org || "", i: true }], BS, M, CW - lw);
            }
            (it.bullets || []).forEach(function (b) {
              need(lineH(BS));
              page.drawText("•", { x: M + 4, y: y - BS, size: BS, font: F.r });
              drawRuns(parseRuns(b), BS, M + 16, CW - 16, { hang: M + 16 });
            });
          });
        });
        return doc.save();
      });
    }).then(function (bytes) { return new Blob([bytes], { type: "application/pdf" }); });
  }

  /* ---------------- Word (.docx) ---------------- */
  function makeDocx() {
    var D = window.docx, FONT = "Calibri", SZ = 22, RIGHT = 12240 - 2 * 1080;
    function runs(text, base) { return parseRuns(text).map(function (r) { return new D.TextRun(Object.assign({ text: r.t, font: FONT, size: SZ, bold: !!r.b, italics: !!r.i }, base || {})); }); }
    function p(children, o) { return new D.Paragraph(Object.assign({ children: children, spacing: { after: 0 } }, o || {})); }
    var tab = [{ type: D.TabStopType.RIGHT, position: RIGHT }];
    var kids = [
      p([new D.TextRun({ text: state.header.name, font: FONT, size: 36, bold: true })], { alignment: D.AlignmentType.CENTER, spacing: { after: 60 } }),
      p(runs(state.header.contact1), { alignment: D.AlignmentType.CENTER }),
      p(runs(state.header.contact2), { alignment: D.AlignmentType.CENTER })
    ];
    included().forEach(function (s) {
      kids.push(new D.Paragraph({ heading: D.HeadingLevel.HEADING_1, children: [new D.TextRun({ text: s.title, font: FONT, size: 26, bold: true })],
        border: { bottom: { style: D.BorderStyle.SINGLE, size: 6, color: "000000", space: 1 } }, spacing: { before: 200, after: 80 }, keepNext: true }));
      if (s.type === "paragraph") kids.push(p(runs(s.text)));
      else if (s.type === "list") s.lines.forEach(function (l) { kids.push(p(runs(l), { spacing: { after: 40 }, indent: { left: 240, hanging: 240 } })); });
      else s.items.forEach(function (it, k) {
        kids.push(p([new D.TextRun({ text: it.title, font: FONT, size: SZ, bold: true })].concat(it.date ? [new D.TextRun({ text: "\t" + it.date, font: FONT, size: SZ })] : []),
          { tabStops: tab, keepNext: true, spacing: { before: k ? 100 : 0, after: 0 } }));
        if (it.org || it.location) kids.push(p([new D.TextRun({ text: it.org || "", font: FONT, size: SZ, italics: true })].concat(it.location ? [new D.TextRun({ text: "\t" + it.location, font: FONT, size: SZ, italics: true })] : []), { tabStops: tab, keepNext: true }));
        (it.bullets || []).forEach(function (b) { kids.push(new D.Paragraph({ numbering: { reference: "bul", level: 0 }, children: runs(b), spacing: { after: 20 } })); });
      });
    });
    var doc = new D.Document({
      creator: state.header.name, title: state.header.name + " - Curriculum Vitae",
      styles: {
        default: { document: { run: { font: FONT, size: SZ } } },
        paragraphStyles: [{ id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: FONT, size: 26, bold: true, color: "000000" }, paragraph: { spacing: { before: 200, after: 80 }, keepNext: true, outlineLevel: 0 } }]
      },
      numbering: { config: [{ reference: "bul", levels: [{ level: 0, format: D.LevelFormat.BULLET, text: "•", alignment: D.AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] }] },
      sections: [{ properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } } }, children: kids }]
    });
    return D.Packer.toBlob(doc);
  }

  /* ---------------- wire up ---------------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-cv-builder]");
    if (!a || !window.CV_DEFAULT) return;
    e.preventDefault(); open();
  });
  window.CVBuilder = { open: open, _state: function () { return state; } };
})();
