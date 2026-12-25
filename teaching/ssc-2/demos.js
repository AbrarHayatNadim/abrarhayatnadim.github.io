/* SSC Chapter 2 demos: password strength meter and troubleshooting helper. */
(function () {
  var inp = document.getElementById("pwIn"), bar = document.querySelector("#pwBar div"), out = document.getElementById("pwOut");
  var common = ["123456", "12345678", "password", "qwerty", "111111", "abc123", "123456789", "iloveyou", "bangladesh"];
  function human(sec) {
    var u = [["seconds", 60], ["minutes", 60], ["hours", 24], ["days", 365], ["years", 1000], ["thousand years", 1000], ["million years", 1000], ["billion years", 1e9]];
    if (sec < 1) return "less than a second";
    if (sec > 3.15e16) return "more than a billion years";
    var v = sec;
    for (var i = 0; i < u.length; i++) { if (v < u[i][1] || i === u.length - 1) { var r = Math.round(v); return r.toLocaleString() + " " + (r === 1 ? u[i][0].replace(/s$/, "") : u[i][0]); } v /= u[i][1]; }
  }
  if (inp) inp.addEventListener("input", function () {
    var p = inp.value, pool = 0, tips = [];
    if (/[a-z]/.test(p)) pool += 26; else tips.push("small letters");
    if (/[A-Z]/.test(p)) pool += 26; else tips.push("capital letters");
    if (/[0-9]/.test(p)) pool += 10; else tips.push("digits");
    if (/[^a-zA-Z0-9]/.test(p)) pool += 33; else tips.push("symbols like # ! @");
    if (!p) { out.textContent = "Start typing…"; bar.style.width = 0; return; }
    var bits = p.length * Math.log2(pool || 1);
    var nameYear = /^[a-zA-Z]{2,12}[0-9]{1,4}$/.test(p);
    if (common.indexOf(p.toLowerCase()) >= 0 || /^(.)\1+$/.test(p)) bits = 5; else if (nameYear) bits = Math.min(bits, 28);
    var sec = Math.pow(2, bits) / 2 / 1e10;
    var pct = Math.min(100, bits / 90 * 100);
    bar.style.width = pct + "%";
    bar.style.background = bits < 40 ? "#b3261e" : bits < 65 ? "#d4a20b" : "#2f6b4f";
    var verdict = bits < 40 ? "Weak" : bits < 65 ? "Medium" : "Strong";
    out.innerHTML = "<b>" + verdict + "</b> · " + p.length + " characters · a guessing program would need about <b>" + human(sec) + "</b>." +
      (p.length < 12 ? "<br>Make it longer: 12 or more characters." : "") + (tips.length ? "<br>Add: " + tips.join(", ") + "." : "") +
      (bits === 5 ? "<br>This is one of the most common passwords: it would be guessed instantly." : "") +
      (nameYear && bits !== 5 ? "<br>A word followed by a year (like a name and birth year) is one of the first things guessing programs try." : "");
  });

  var ts = {
    "The computer does not start": ["Is the power cable firmly plugged in at both ends?", "Is the power board / socket switched on and working?", "Try another socket; if still dead, the power supply unit may be faulty.", "Take it to a service centre."],
    "Nothing shows on the monitor": ["Is the monitor's power light on?", "Is the video cable firmly connected to the computer and monitor?", "Adjust brightness and contrast.", "With the power unplugged, an adult can remove, clean and reseat the RAM."],
    "It gets hot and switches off": ["Is the CPU fan turning?", "Unplug, open the case and clean dust from the fan and heat sink (with an adult).", "Keep air vents clear; do not use it on a bed or cushion.", "If it continues, see a technician."],
    "It is very slow or freezes": ["Close programs you are not using.", "Run an updated antivirus scan.", "Clear temporary files and uninstall unused programs.", "Install system updates; consider more RAM."],
    "The date and time are wrong at every start": ["The CMOS battery on the motherboard is weak.", "Replace the small coin battery (with an adult or technician).", "Set the correct date and time again."],
    "The printer does not print": ["Is the correct printer selected?", "Is the printer on, and are the cables connected?", "Is there paper, and is any paper jammed?", "Is there ink in the cartridge?", "Reinstall the printer driver."]
  };
  var sel = document.getElementById("tsSel"), ol = document.getElementById("tsOut");
  if (sel) {
    Object.keys(ts).forEach(function (k) { var o = document.createElement("option"); o.textContent = k; sel.appendChild(o); });
    var show = function () { ol.innerHTML = ts[sel.value].map(function (s) { return "<li>" + s + "</li>"; }).join(""); };
    sel.onchange = show; show();
  }
})();
