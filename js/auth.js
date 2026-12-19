/* Owner-only sign-in for a static site.
   Checks the email and a PBKDF2-SHA256 hash of the password in the browser, then reveals owner tools.
   Note: this hides the tools from visitors; on a static site it cannot be true access control. */
(function () {
  "use strict";
  var KEY = "ahn-owner-session";
  var NKEY = "ahn-notes-key";
  var BASE = (function () { var s = document.currentScript && document.currentScript.src; return s ? s.replace(/js\/auth\.js.*$/, "") : "../"; })();
  var cfg = window.AUTH_CONFIG || {};
  var dlg = null;

  function b64ToBytes(b) { var s = atob(b), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
  function bytesToB64(a) { var s = ""; a.forEach(function (x) { s += String.fromCharCode(x); }); return btoa(s); }
  function same(a, b) { if (a.length !== b.length) return false; var d = 0; for (var i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }

  // Unwraps the private notes key with the password. Only the wrapped (encrypted) key is public.
  function unwrapNotesKey(password, persist) {
    var w = cfg.notesWrapped;
    if (!w || !cfg.notesSalt) return Promise.resolve();
    var enc = new TextEncoder();
    return crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]).then(function (k) {
      return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: b64ToBytes(cfg.notesSalt), iterations: cfg.iterations || 600000 },
        k, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    }).then(function (wk) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64ToBytes(w.iv) }, wk, b64ToBytes(w.ct));
    }).then(function (raw) {
      try { (persist ? localStorage : sessionStorage).setItem(NKEY, bytesToB64(new Uint8Array(raw))); } catch (e) {}
    }).catch(function () {});
  }

  function derive(password) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]).then(function (k) {
      return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: b64ToBytes(cfg.salt), iterations: cfg.iterations || 600000 }, k, 256);
    }).then(function (bits) { return bytesToB64(new Uint8Array(bits)); });
  }

  function signedIn() { try { var v = JSON.parse(sessionStorage.getItem(KEY) || localStorage.getItem(KEY) || "null"); return !!(v && v.until > Date.now()); } catch (e) { return false; } }
  function remember(persist) {
    var v = JSON.stringify({ until: Date.now() + (persist ? 30 : 1) * 24 * 3600 * 1000 });
    try { (persist ? localStorage : sessionStorage).setItem(KEY, v); } catch (e) {}
  }
  function signOut() { try { [KEY, NKEY].forEach(function (k) { sessionStorage.removeItem(k); localStorage.removeItem(k); }); } catch (e) {} location.reload(); }
  function notesKey() { try { return sessionStorage.getItem(NKEY) || localStorage.getItem(NKEY); } catch (e) { return null; } }

  function loadScript(src) { return new Promise(function (res, rej) { var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.body.appendChild(s); }); }

  function applyState() {
    var on = signedIn();
    document.querySelectorAll("[data-auth-link]").forEach(function (a) { a.textContent = on ? "Sign out" : "Sign in"; });
    document.querySelectorAll("[data-owner-only]").forEach(function (el) { el.hidden = !on; });
    if (on && !window.CVBuilder) {
      loadScript(BASE + "js/cv-data.js").then(function () { return loadScript(BASE + "js/cv-builder.js"); }).catch(function () {});
    }
  }

  function openDialog() {
    if (!dlg) {
      dlg = document.createElement("div");
      dlg.className = "cvb-overlay";
      dlg.innerHTML =
        '<form class="cvb auth-box" role="dialog" aria-modal="true" aria-labelledby="auth-title" autocomplete="on">' +
        '<div class="cvb-head"><h2 id="auth-title">Owner sign in</h2><button class="cvb-close" type="button" aria-label="Close">&times;</button></div>' +
        '<div class="cvb-body">' +
        '<label class="cvb-field"><span>Email</span><input name="email" type="email" autocomplete="username" required></label>' +
        '<label class="cvb-field"><span>Password</span><input name="password" type="password" autocomplete="current-password" required></label>' +
        '<label class="auth-remember"><input name="remember" type="checkbox"> Keep me signed in on this device for 30 days</label>' +
        '<p class="auth-msg" aria-live="polite"></p></div>' +
        '<div class="cvb-foot"><button class="cvb-btn" type="submit">Sign in</button></div></form>';
      document.body.appendChild(dlg);
      var form = dlg.querySelector("form"), msg = dlg.querySelector(".auth-msg");
      dlg.querySelector(".cvb-close").onclick = function () { dlg.hidden = true; };
      dlg.addEventListener("mousedown", function (e) { if (e.target === dlg) dlg.hidden = true; });
      dlg.addEventListener("keydown", function (e) { if (e.key === "Escape") dlg.hidden = true; });
      form.onsubmit = function (e) {
        e.preventDefault();
        if (!cfg.salt || !cfg.hash) { msg.textContent = "Sign-in is not set up yet."; return; }
        if (!window.crypto || !crypto.subtle) { msg.textContent = "This browser cannot check the password securely."; return; }
        var btn = form.querySelector("button[type=submit]"); btn.disabled = true; msg.textContent = "Checking…";
        var email = form.email.value.trim().toLowerCase();
        derive(form.password.value).then(function (h) {
          var ok = same(h, cfg.hash) && email === String(cfg.email).toLowerCase();
          if (ok) {
            var persist = form.remember.checked, pw = form.password.value;
            msg.textContent = "Signed in. Unlocking notes…";
            return unwrapNotesKey(pw, persist).then(function () {
              remember(persist); form.reset(); dlg.hidden = true; msg.textContent = ""; applyState();
              document.dispatchEvent(new CustomEvent("ahn-signed-in"));
            });
          }
          else { msg.textContent = "Email or password is not correct."; }
        }).catch(function () { msg.textContent = "Something went wrong. Please try again."; })
          .then(function () { btn.disabled = false; });
      };
    }
    dlg.hidden = false;
    dlg.querySelector("input[name=email]").focus();
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-auth-link]");
    if (!a) return;
    e.preventDefault();
    if (signedIn()) signOut(); else openDialog();
  });
  window.AHNAuth = { signedIn: signedIn, notesKey: notesKey, open: openDialog };
  applyState();
})();
