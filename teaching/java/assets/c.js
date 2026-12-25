(function () {
  "use strict";
  var bs = [].slice.call(document.querySelectorAll(".lang [data-l]"));
  function set(l) { document.body.dataset.lang = l; bs.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.l === l)); }); document.dispatchEvent(new Event("langchange")); }
  var l = "both"; try { l = localStorage.getItem("c-lang") || "both"; } catch (e) {}
  set(l);
  bs.forEach(function (b) { b.addEventListener("click", function () { set(b.dataset.l); try { localStorage.setItem("c-lang", b.dataset.l); } catch (e) {} }); });
  var q = document.getElementById("q"); if (!q) return;
  q.addEventListener("input", function () {
    var w = q.value.trim().toLowerCase(), any = false;
    [].forEach.call(document.querySelectorAll("[data-q]"), function (e) { var ok = !w || e.dataset.q.indexOf(w) >= 0; e.hidden = !ok; any = any || ok; });
    [].forEach.call(document.querySelectorAll(".chap"), function (c) { c.hidden = !c.querySelector("[data-q]:not([hidden])"); });
    document.getElementById("none").hidden = any;
  });
})();
