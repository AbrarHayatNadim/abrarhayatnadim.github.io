/* Decrypts and shows the owner's private notes (AES-256-GCM). The key exists only in the
   owner's browser after sign-in; the file on the server is ciphertext. */
(function () {
  "use strict";
  var root = document.getElementById("qa-root"), msg = document.getElementById("qa-msg");
  var tools = document.getElementById("qa-tools");

  function b64(b) { var s = atob(b), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
  function say(html) { root.innerHTML = '<p class="note">' + html + "</p>"; }

  function load() {
    var A = window.AHNAuth;
    if (!A || !A.signedIn()) {
      say('These notes are private. <a href="#" data-auth-link>Sign in</a> to read them.');
      return;
    }
    var key = A.notesKey();
    if (!key) {
      say("You are signed in, but this browser doesn't have the notes key yet. " +
          (window.AUTH_CONFIG && window.AUTH_CONFIG.notesWrapped
            ? '<a href="#" data-auth-link>Sign out</a>, then sign in again to unlock the notes.'
            : "The one-time notes setup hasn't been completed yet."));
      return;
    }
    msg && (msg.textContent = "Decrypting…");
    Promise.all([
      fetch("notes.enc.json", { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error("fetch"); return r.json(); }),
      crypto.subtle.importKey("raw", b64(key), { name: "AES-GCM" }, false, ["decrypt"])
    ]).then(function (x) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(x[0].iv) }, x[1], b64(x[0].ct));
    }).then(function (buf) {
      root.innerHTML = new TextDecoder().decode(buf);
      tools.hidden = false;
      wire();
    }).catch(function () {
      say("The notes could not be unlocked on this browser. Sign out and sign in again.");
    });
  }

  function wire() {
    var items = Array.prototype.slice.call(root.querySelectorAll("details.qa"));
    var search = document.getElementById("qa-search");
    var practice = document.getElementById("qa-practice");
    var expand = document.getElementById("qa-expand");
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      items.forEach(function (d) { d.hidden = q && d.textContent.toLowerCase().indexOf(q) < 0; if (q && !d.hidden && !practice.checked) d.open = true; });
      root.querySelectorAll(".qa-sec").forEach(function (s) {
        s.hidden = q && !s.querySelector("details.qa:not([hidden])");
      });
    });
    practice.addEventListener("change", function () { if (practice.checked) items.forEach(function (d) { d.open = false; }); });
    expand.addEventListener("click", function () {
      var open = expand.textContent === "Open all";
      items.forEach(function (d) { d.open = open; });
      expand.textContent = open ? "Close all" : "Open all";
    });
  }

  document.addEventListener("ahn-signed-in", load);
  load();
})();
