/* Story player: draws everyday objects as SVG and moves them step by step.
   A scene is { a: {id: [icon, x, y, props]}, steps: [{en, bn, f: [frame, ...]}], tap: {en, bn, on: {id: {en, bn, f}}} }.
   A frame says what changes: id: [x, y] moves, id: 0..1 fades, id: {x, y, o, s, r} sets anything. _w = wait in ms. */
(function () {
  "use strict";
  var SKIN = "#c98d63", HAIR = "#2a2320", INK = "#16202e";
  function eyes() { return '<circle cx="-4" cy="-23" r="1.4" fill="' + INK + '"/><circle cx="4" cy="-23" r="1.4" fill="' + INK + '"/><path d="M-4-18q4 3.5 8 0" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-linecap="round"/>'; }
  function man(c, top) {
    return '<path d="M-10 12h20v22h-8V20h-4v14h-8z" fill="#39485a"/><path d="M-13-2v15M13-2v15" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="-13" cy="16" r="3.6" fill="' + SKIN + '"/><circle cx="13" cy="16" r="3.6" fill="' + SKIN + '"/><path d="M-12 16V-3q0-9 9-9h6q9 0 9 9v19z" fill="' + c + '"/>' +
      '<circle cx="0" cy="-23" r="11" fill="' + SKIN + '"/><path d="M-11.500-23a11.500 11.500 0 0 1 23 0q-5-6-11.500-6t-11.500 6z" fill="' + HAIR + '"/>' + eyes() + (top || "");
  }
  function woman(c) {
    return '<circle cx="0" cy="-24" r="13" fill="' + HAIR + '"/><circle cx="10" cy="-33" r="5.500" fill="' + HAIR + '"/><path d="M-11-9q11-6 22 0l8 43h-38z" fill="' + c + '"/><path d="M-11-9l8-3L18 27l1 7H9L-13 4z" fill="#fff" opacity=".35"/>' +
      '<circle cx="-14" cy="12" r="3.600" fill="' + SKIN + '"/><circle cx="14" cy="12" r="3.600" fill="' + SKIN + '"/><circle cx="0" cy="-22" r="10" fill="' + SKIN + '"/><path d="M-10-24q10-12 20 0-5-4-10-4t-10 4z" fill="' + HAIR + '"/>' + eyes() + '<circle cx="0" cy="-28" r="1.500" fill="#c0392b"/>';
  }
  function r(x, y, w, h, f, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"/>'; }
  function lines(x, w, ys, c) { return ys.map(function (y) { return r(x, y, w, 2.5, c || "#b9c4d0", 1); }).join(""); }
  var I = {
    man: function (p) { return man(p.c || "#2b6ca3"); },
    woman: function (p) { return woman(p.c || "#b0413e"); },
    cook: function () { return man("#c5d0dc", '<path d="M-10-30q-6-12 4-12 6-6 12 0 10 0 4 12z" fill="#fff" stroke="#c9d2dc"/>'); },
    guard: function () { return man("#5b6b3a", '<path d="M-11-28q11-14 22 0z" fill="#3e4a26"/><path d="M-14-28h28" stroke="#3e4a26" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-32" r="2" fill="#f0c14b"/>'); },
    waiter: function () { return man("#c5d0dc", '<path d="M-12 2h24v14h-24z" fill="#39485a"/><path d="M-5-9l5 3 5-3v6l-5-3-5 3z" fill="#b0413e"/>'); },
    house: function (p) { return r(-24, -8, 48, 40, "#f3e2c4") + '<path d="M-31-6L0-34 31-6z" fill="' + (p.c || "#b0533a") + '"/>' + r(-6, 8, 13, 24, "#7a4b2a", 1) + r(-19, 2, 10, 10, "#9fc7e0", 1) + r(11, 2, 10, 10, "#9fc7e0", 1); },
    shop: function (p) { var c = p.c || "#d9673a", s = r(-28, -14, 56, 46, "#fbf1de"); for (var i = 0; i < 6; i++) s += '<path d="M' + (-31 + i * 10.4) + '-26h10.4v14a5.200 5.200 0 0 1-10.400 0z" fill="' + (i % 2 ? "#fff" : c) + '"/>'; return s + r(-22, 8, 44, 7, "#a9744a", 1) + r(-22, 15, 44, 17, "#c99566") + '<circle cx="-13" cy="4" r="4" fill="#d9673a"/><circle cx="-4" cy="4" r="4" fill="#e2b33c"/>' + r(6, -4, 7, 12, "#2f7d5b", 2); },
    factory: function () { return r(-32, -2, 64, 34, "#a7b2bf") + '<path d="M-32-2v-14l16 14v-14l16 14v-14l16 14z" fill="#8492a2"/>' + r(18, -34, 9, 34, "#7a5247") + '<g class="steam"><circle cx="23" cy="-42" r="6" fill="#d5dce4"/><circle cx="29" cy="-49" r="4" fill="#d5dce4"/></g>' + r(-24, 8, 9, 9, "#ffe08a") + r(-8, 8, 9, 9, "#ffe08a") + r(9, 14, 13, 18, "#5b4a42"); },
    truck: function () { return r(-40, -20, 52, 38, "#2f7d5b", 3) + '<path d="M12-8h16l10 13v13H12z" fill="#e2b33c"/>' + '<path d="M17-4h9l7 9H17z" fill="#cfe6f3"/>' + '<circle cx="-24" cy="20" r="8" fill="#2a3340"/><circle cx="24" cy="20" r="8" fill="#2a3340"/><circle cx="-24" cy="20" r="3" fill="#c9d2dc"/><circle cx="24" cy="20" r="3" fill="#c9d2dc"/>'; },
    phone: function (p) { return r(-13, -24, 26, 48, "#2a3340", 5) + r(-10.5, -19, 21, 36, p.c || "#cfe6f3", 2) + '<circle cx="0" cy="20.500" r="1.800" fill="#c9d2dc"/>'; },
    book: function (p) { var c = p.c || "#2b6ca3"; return r(-19, -24, 38, 48, c, 3) + r(-19, -24, 7, 48, INK, 2) + r(-6, -15, 19, 11, "#fff", 1) + lines(-3, 13, [-12, -8]); },
    open: function () { return '<path d="M0-18q-18-10-38-3v40q20-7 38 3 18-10 38-3v-40q-20-7-38 3z" fill="#fffdf6" stroke="#a9744a" stroke-width="2.500"/><path d="M0-18v40" stroke="#d9c8a8" stroke-width="2"/>' + lines(-32, 26, [-12, -5, 2, 9]) + lines(7, 26, [-12, -5, 2, 9]); },
    paper: function (p) { return r(-15, -20, 30, 40, p.c || "#fffdf6", 2) + '<rect x="-15" y="-20" width="30" height="40" rx="2" fill="none" stroke="#a7b2bf"/>' + lines(-10, 20, [-13, -7, -1]) + '<circle cx="7" cy="12" r="5" fill="#c0392b"/>'; },
    slip: function (p) { return r(-13, -9, 26, 18, p.c || "#ffe9a8", 2) + lines(-9, 18, [-5, 0], "#a9824a"); },
    form: function () { return r(-28, -34, 56, 68, "#fff", 3) + '<rect x="-28" y="-34" width="56" height="68" rx="3" fill="none" stroke="#2b6ca3" stroke-width="2"/><path d="M-28-18h56M-28-2h56M-28 14h56M-4-34v68" stroke="#2b6ca3" stroke-width="1.500"/>' + lines(-23, 14, [-27, -11, 5, 22], "#2b6ca3") + lines(2, 20, [-27, -11, 5, 22]); },
    diary: function () { return r(-28, -34, 56, 68, "#fff4d6", 5) + '<rect x="-28" y="-34" width="56" height="68" rx="5" fill="none" stroke="#a9744a" stroke-width="2"/><path d="M-20-22q8-6 16 0t16 0" stroke="#7a55a5" stroke-width="2.500" fill="none"/><circle cx="-10" cy="-4" r="8" fill="#e2b33c"/><path d="M4-10h16M4-4h11" stroke="#7a4b2a" stroke-width="2"/><path d="M-19 24l9-13 8 9 7-6 13 10z" fill="#2f7d5b"/>'; },
    salt: function () { return '<path d="M-9-8h18l3 24h-24z" fill="#eaf3f9" stroke="#8aa5b8" stroke-width="1.500"/><path d="M-10 4h20l1.500 11h-23z" fill="#fff"/>' + r(-10, -16, 20, 8, "#8492a2", 3) + '<circle cx="-4" cy="-12" r="1.200" fill="#fff"/><circle cx="0" cy="-12" r="1.200" fill="#fff"/><circle cx="4" cy="-12" r="1.200" fill="#fff"/>'; },
    table: function () { return r(-44, -4, 88, 8, "#a9744a", 3) + r(-38, 4, 7, 26, "#8a5c38") + r(31, 4, 7, 26, "#8a5c38"); },
    round: function () { return '<circle r="60" fill="#c99566"/><circle r="52" fill="#f7e8cf"/><circle r="7" fill="#2f7d5b"/><circle r="3" fill="#e2b33c"/>'; },
    board: function () { return r(-50, -26, 100, 52, "#c99a62", 4) + '<rect x="-50" y="-26" width="100" height="52" rx="4" fill="none" stroke="#7a4b2a" stroke-width="4"/>'; },
    soap: function (p) { return r(-13, -8, 26, 16, p.c || "#e58fb0", 6) + '<path d="M-7-3h14" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>'; },
    oil: function () { return r(-4, -19, 8, 7, "#b0413e", 1) + '<path d="M-5-12h10l5 8v20q0 2-2 2H-8q-2 0-2-2V-4z" fill="#f0c14b"/>' + r(-10, 1, 20, 9, "#fff"); },
    fan: function () { return r(-3, 8, 6, 20, "#5b6b7a") + r(-14, 27, 28, 5, "#39485a", 2) + '<circle cx="0" cy="-6" r="19" fill="#eaf3f9" stroke="#39485a" stroke-width="2.500"/><g transform="translate(0 -6)"><g class="spin"><path d="M0 0q-9-8 0-16 7 6 0 16zM0 0q11-4 14 8-9 3-14-8zM0 0q-2 12-14 8 2-10 14-8z" fill="#2b6ca3"/></g></g><circle cx="0" cy="-6" r="3" fill="#39485a"/>'; },
    pot: function (p) { return '<g class="steam"><path d="M-8-22q-5-6 0-12M6-22q-5-6 0-12" stroke="#c3ccd6" stroke-width="3" fill="none" stroke-linecap="round"/></g><path d="M-22-10h44l-4 20q-1 6-8 6h-20q-7 0-8-6z" fill="' + (p.c || "#8492a2") + '"/>' + r(-25, -15, 50, 6, "#5b6b7a", 3) + '<g class="flick"><path d="M-12 26q-2-6 3-9 0 4 3 5 0-4 5-7 3 5 3 7 2-1 3-4 4 5 1 8z" fill="#e8742c"/></g>'; },
    crack: function () { return '<path d="M2-18l-7 11 9 6-8 14" fill="none" stroke="' + INK + '" stroke-width="3.500" stroke-linejoin="round"/>'; },
    plate: function () { return '<circle r="11" fill="#fff" stroke="#a7b2bf" stroke-width="2"/><circle r="6" fill="#f6eccd"/>'; },
    door: function (p) { return r(-20, -32, 40, 64, "#d9c8a8", 2) + r(-16, -28, 32, 60, p.c || "#7a4b2a", 1) + '<circle cx="10" cy="4" r="2.500" fill="#f0c14b"/>'; },
    counter: function (p) { return r(-3, -30, 40, 34, "#eaf3f9", 2) + '<g transform="translate(17 4) scale(.75)">' + man(p.c || "#2b6ca3") + "</g>" + r(-10, 10, 54, 22, "#a9744a", 2) + r(-13, 6, 60, 6, "#8a5c38", 2); },
    desk: function (p) { return '<g transform="translate(0 -8)">' + woman(p.c || "#2f7d5b") + "</g>" + r(-32, 8, 64, 26, "#a9744a", 2) + r(-36, 3, 72, 7, "#8a5c38", 2) + r(-28, -7, 9, 10, "#2a3340", 1); },
    lift: function () { return r(-34, -48, 68, 96, "#a7b2bf", 3) + r(-27, -36, 54, 84, "#39485a", 1) + r(-12, -46, 24, 8, INK, 2); },
    cabin: function () { return r(-26, -34, 52, 68, "#f7e8cf", 1) + '<path d="M0-34v68" stroke="#8492a2" stroke-width="2"/><path d="M-20 4h14M6 4h14" stroke="#8492a2" stroke-width="3"/>'; },
    btn: function () { return '<circle r="17" fill="#c9d2dc"/><circle r="12" fill="#e2b33c"/><path d="M0-6l6 9h-12z" fill="' + INK + '"/>'; },
    mic: function () { return '<path d="M-14-7h9l19-14v42L-5 7h-9z" fill="#5b6b7a"/><ellipse cx="14" cy="0" rx="6" ry="21" fill="#8492a2"/><path d="M27-10q6 10 0 20M35-16q10 16 0 32" stroke="#d9673a" stroke-width="3.500" fill="none" stroke-linecap="round" class="flick"/>'; },
    heart: function () { return '<g class="beat"><path d="M0 14C-22-2-14-17-6-15q5 1 6 6 1-5 6-6c8-2 16 13-6 29z" fill="#c0392b"/></g>'; },
    note: function (p) { return r(-20, -11, 40, 22, p.c || "#79b38f", 2) + '<circle r="7" fill="#fff" opacity=".7"/><text y="5" text-anchor="middle" font-size="13" font-weight="700" fill="' + INK + '">৳</text>'; },
    bank: function (p) { return '<path d="M-34-14L0-34l34 20z" fill="' + (p.c || "#2b6ca3") + '"/>' + r(-30, -13, 60, 5, "#d9dfe6") + r(-26, -8, 8, 32, "#eef1f5") + r(-4, -8, 8, 32, "#eef1f5") + r(18, -8, 8, 32, "#eef1f5") + r(-14, -8, 6, 32, "#c3ccd6") + r(8, -8, 6, 32, "#c3ccd6") + r(-34, 24, 68, 8, "#a7b2bf"); },
    fish: function () { return '<path d="M-20 0q12-15 28 0-16 15-28 0z" fill="#6c94ab"/><path d="M6 0l14-9v18z" fill="#4f778e"/><circle cx="-11" cy="-2" r="2" fill="#fff"/>'; },
    cupboard: function (p) { return r(-26, -36, 52, 70, p.c || "#8a5c38", 2) + r(-22, -32, 21, 62, "#a9744a", 1) + r(1, -32, 21, 62, "#a9744a", 1) + '<circle cx="-5" cy="0" r="2" fill="#f0c14b"/><circle cx="5" cy="0" r="2" fill="#f0c14b"/>'; },
    water: function () { return '<path d="M-60 24V-2q10-9 20 0t20 0 20 0 20 0 20 0 20 0v26z" fill="#4f9ec9" opacity=".8"/>'; },
    tea: function () { return '<g class="steam"><path d="M-5-14q-4-5 0-10M4-14q-4-5 0-10" stroke="#b3bfcb" stroke-width="2.5" fill="none" stroke-linecap="round"/></g><path d="M11-5q10 0 7 8-2 6-10 5" fill="none" stroke="#d9673a" stroke-width="3.500"/><path d="M-13-10h26l-3 20q-1 4-5 4H-5q-4 0-5-4z" fill="#d9673a"/><ellipse cx="0" cy="-10" rx="13" ry="3.500" fill="#8a4b24"/><ellipse cx="0" cy="16" rx="18" ry="3.500" fill="#f3e2c4"/>'; },
    samosa: function () { return '<path d="M0-17q3 0 5 4l14 23q2 5-4 5h-30q-6 0-4-5L-5-13q2-4 5-4z" fill="#dca04a"/><path d="M-13 11q13-7 26 0M0-12v10" stroke="#a96f24" stroke-width="2.500" fill="none" stroke-linecap="round"/>'; },
    biryani: function () { return '<path d="M-20 2q4-19 20-19T20 2z" fill="#f0c765"/><path d="M-9-5l4-4M1-9l5 3M8-1l4-4M-3 0l5-2" stroke="#d9673a" stroke-width="3" stroke-linecap="round"/><path d="M-6-13q8-9 14 1-7 6-14-1z" fill="#9a5528"/><path d="M-25 2h50q-4 13-15 13h-20Q-21 15-25 2z" fill="#2b6ca3"/>'; },
    coin: function () { return '<circle r="13" fill="#e2b33c" stroke="#a97c14" stroke-width="2"/><text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#6d4e08">৳</text>'; },
    pen: function () { return '<path d="M-14 14l4-11L9-16l7 7L-3 10z" fill="#e2b33c"/><path d="M-14 14l4-11 7 7z" fill="#f3d9b1"/><path d="M-14 14l1.500-4.500 3 3z" fill="#16202e"/><path d="M9-16l4-3q3-1 5 1l1 2q1 2-1 4l-2 3z" fill="#b0413e"/>'; },
    medal: function (p) { return '<path d="M-7-20h6l4 12h-5zM7-20H1l-4 12h5z" fill="#2b6ca3"/><circle cy="3" r="12" fill="' + (p.c || "#e2b33c") + '" stroke="#8a6410" stroke-width="1.500"/>'; },
    gift: function () { return r(-15, -6, 30, 22, "#b0413e", 2) + r(-18, -12, 36, 8, "#8f2f2c", 2) + r(-3, -12, 6, 28, "#f0c14b") + '<path d="M0-12q-14-1-10-9 7-3 10 9 3-12 10-9 4 8-10 9z" fill="#f0c14b"/>'; },
    bowl: function () { return '<path d="M-20-4h40q0 20-14 20H-6Q-20 16-20-4z" fill="#eef1f5" stroke="#8492a2" stroke-width="1.500"/><ellipse cy="-4" rx="20" ry="6" fill="#c1531f"/>'; },
    fire: function () { return r(-26, 14, 52, 10, "#7a5247", 3) + '<g class="flick"><path d="M-22 15q-6-18 8-28 0 10 6 12 0-18 12-26 0 14 9 20 3-4 3-8 11 14 3 30z" fill="#e8742c"/><path d="M-9 15q-3-10 5-15 1 6 5 7 0-7 5-10 7 9 2 18z" fill="#ffd35c"/></g>'; },
    tab: function (p) { return '<path d="M-14-13h20q9 0 9 13t-9 13h-20z" fill="' + (p.c || "#d9673a") + '"/>'; },
    env: function (p) { return r(-22, -14, 44, 28, p.c || "#fff4d6", 2) + '<path d="M-22-14L0 4l22-18" fill="none" stroke="#a9744a" stroke-width="2"/><rect x="-22" y="-14" width="44" height="28" rx="2" fill="none" stroke="#a9744a" stroke-width="2"/>'; },
    key: function (p) { return '<circle cx="-10" cy="0" r="8" fill="none" stroke="' + (p.c || "#c78a12") + '" stroke-width="5"/><path d="M-2 0h22M12 0v8M19 0v7" stroke="' + (p.c || "#c78a12") + '" stroke-width="5" stroke-linecap="round"/>'; },
    shirt: function (p) { return '<path d="M-9-18l-15 8 5 12 6-3v20h26V-1l6 3 5-12-15-8q-9 8-18 0z" fill="' + (p.c || "#7a55a5") + '"/><path d="M0-12v30" stroke="#fff" stroke-width="1.500" stroke-dasharray="2 4"/>'; },
    rice: function (p) { return '<path d="M-18 1q4-17 18-17T18 1z" fill="' + (p.c || "#fff") + '" stroke="#c9d2dc"/><path d="M-23 1h46q-4 13-14 13H-9Q-19 14-23 1z" fill="#2f7d5b"/>'; },
    bell: function () { return r(-3, -34, 6, 10, "#7a4b2a") + '<path d="M-20 12q4-6 4-18 0-18 16-18T16-6q0 12 4 18z" fill="#e2b33c"/>' + r(-24, 11, 48, 6, "#b98a1a", 3) + '<circle cy="21" r="5" fill="#7a4b2a"/>'; },
    tiffin: function () { return '<path d="M-15-22q0-14 15-14t15 14" fill="none" stroke="#5b6b7a" stroke-width="4"/>' + r(-22, -22, 44, 14, "#aebac6", 4) + r(-22, -7, 44, 14, "#c5d0dc", 2) + r(-22, 8, 44, 16, "#aebac6", 4) + r(-26, -12, 5, 26, "#5b6b7a", 2) + r(21, -12, 5, 26, "#5b6b7a", 2); },
    parcel: function () { return r(-18, -14, 36, 30, "#c99a62", 2) + r(-4, -14, 8, 30, "#e8cf9e") + '<path d="M-18-14l5-6h26l5 6z" fill="#b0834b"/>'; },
    brk: function (p) { return r(-26, -36, 52, 72, "#dfe6ec", 5) + r(-14, -24, 28, 48, "#39485a", 3) + r(-9, p.down ? 2 : -20, 18, 18, p.down ? "#b0312a" : "#2f7d5b", 2); },
    bus: function () { return r(-38, -24, 76, 40, "#b0413e", 6) + r(-32, -17, 15, 13, "#cfe6f3", 2) + r(-13, -17, 15, 13, "#cfe6f3", 2) + r(6, -17, 15, 13, "#cfe6f3", 2) + r(26, -17, 10, 26, "#cfe6f3", 2) + '<circle cx="-22" cy="17" r="8" fill="#2a3340"/><circle cx="22" cy="17" r="8" fill="#2a3340"/>'; },
    car: function () { return '<path d="M-34 10v-12l12-3 9-13h22l11 13 14 4v11z" fill="#2b6ca3"/><path d="M-15-5l6-9h7v9zM2-14h6l7 9H2z" fill="#cfe6f3"/><circle cx="-19" cy="11" r="8" fill="#2a3340"/><circle cx="20" cy="11" r="8" fill="#2a3340"/>'; },
    router: function () { return '<path d="M-14-6v-22M14-6v-22" stroke="#39485a" stroke-width="4" stroke-linecap="round"/>' + r(-26, -8, 52, 20, "#39485a", 4) + '<circle cx="-14" cy="2" r="3" fill="#7bd389"/><circle cx="-4" cy="2" r="3" fill="#7bd389"/><circle cx="6" cy="2" r="3" fill="#f0c14b"/>'; },
    laptop: function (p) { return r(-22, -20, 44, 30, "#39485a", 3) + r(-19, -17, 38, 24, p.c || "#cfe6f3", 1) + '<path d="M-28 10h56l4 7h-64z" fill="#8492a2"/>'; },
    tv: function () { return r(-26, -20, 52, 34, "#2a3340", 3) + r(-23, -17, 46, 28, "#9fc7e0", 1) + r(-10, 14, 20, 5, "#5b6b7a"); },
    lock: function () { return '<path d="M-8-2v-8q0-9 8-9t8 9v8" fill="none" stroke="#5b6b7a" stroke-width="4"/>' + r(-13, -3, 26, 20, "#e2b33c", 3) + '<circle cy="6" r="3" fill="#6d4e08"/>'; },
    river: function () { return r(-30, 0, 60, 48, "#4f9ec9") + '<path d="M-24 12q6-5 12 0t12 0 12 0 12 0M-24 30q6-5 12 0t12 0 12 0 12 0" stroke="#cfe6f3" stroke-width="2.5" fill="none"/>'; },
    news: function () { return r(-16, -11, 32, 22, "#fff", 2) + r(-12, -7, 24, 4, "#39485a") + lines(-12, 24, [1, 5]); },
    building: function () { return r(-46, -80, 92, 130, "#dcc9ae", 2) + r(-50, -86, 100, 8, "#a9744a", 2); },
    folder: function (p) { return '<path d="M-24-16h18l5 6h25v28h-48z" fill="#b98a1a"/><path d="M-24-6h48v24h-48z" fill="' + (p.c || "#e2b33c") + '"/>'; },
    blank: function () { return '<rect x="-15" y="-20" width="30" height="40" rx="2" fill="#fff" stroke="#a7b2bf"/>'; },
    clock: function () { return '<circle r="26" fill="#fff" stroke="#39485a" stroke-width="5"/><path d="M0-19v4M0 15v4M-19 0h4M15 0h4" stroke="#8492a2" stroke-width="2.5"/>'; },
    hand: function () { return '<path d="M0 0v-14" stroke="#b0312a" stroke-width="4" stroke-linecap="round"/><circle r="3" fill="#39485a"/>'; },
    pump: function (p) { return r(-20, 0, 40, 26, p.off ? "#8492a2" : "#2b6ca3", 4) + r(-6, -20, 12, 22, "#5b6b7a", 2) + r(-6, -22, 30, 8, "#5b6b7a", 2) + (p.off ? "" : '<g class="flick"><path d="M21-12q6 9 0 14-6-5 0-14z" fill="#4f9ec9"/><path d="M21 6q6 9 0 14-6-5 0-14z" fill="#4f9ec9"/></g>'); },
    glasses: function () { return '<g fill="#cfe6f3" fill-opacity=".7" stroke="#16202e" stroke-width="3"><circle cx="-10" r="8"/><circle cx="10" r="8"/></g><path d="M-2 0h4M-18-2l-5-5M18-2l5-5" stroke="#16202e" stroke-width="3" stroke-linecap="round"/>'; },
    fridge: function () { return r(-26, -48, 52, 96, "#dfe6ec", 5) + r(-26, -14, 52, 3, "#a7b2bf") + r(16, -38, 4, 16, "#8492a2", 2) + r(16, -4, 4, 22, "#8492a2", 2); },
    arrow: function (p) { var n = Math.sqrt(p.dx * p.dx + p.dy * p.dy), ux = p.dx / n, uy = p.dy / n, bx = p.dx - ux * 13, by = p.dy - uy * 13, c = p.c || "#d9673a"; return '<path d="M0 0L' + bx + " " + by + '" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/><path d="M' + p.dx + " " + p.dy + "L" + (bx - uy * 8) + " " + (by + ux * 8) + "L" + (bx + uy * 8) + " " + (by - ux * 8) + 'z" fill="' + c + '"/>'; },
    grid: function (p) { var s = "", i, g = p.g || 40; for (i = 0; i <= p.nx; i++) s += "M" + i * g + " 0V" + p.ny * g; for (i = 0; i <= p.ny; i++) s += "M0 " + i * g + "H" + p.nx * g; return '<path d="' + s + '" stroke="#c3d3df" stroke-width="1.500" fill="none"/>'; },
    curve: function (p) { return '<path d="' + p.d + '" fill="' + (p.f || "none") + '" stroke="' + (p.c || "#39485a") + '" stroke-width="' + (p.w || 5) + '" stroke-linecap="round"/>'; },
    bar: function (p) { return r(-(p.w || 12), -p.h, 2 * (p.w || 12), p.h, p.c || "#2b6ca3", 2); },
    dots: function (p) { var s = ""; for (var i = 0; i < p.n; i++) s += '<circle cx="' + (i % p.cols) * 13 + '" cy="' + Math.floor(i / p.cols) * 13 + '" r="4.500" fill="' + p.c + '"/>'; return s; },
    roti: function (p) { return '<ellipse rx="' + p.rx + '" ry="' + p.ry + '" fill="#f0d9a8" stroke="#c99a52" stroke-width="3"/>'; },
    dice: function (p) { var at = { 1: [[0, 0]], 2: [[-6, -6], [6, 6]], 3: [[-6, -6], [0, 0], [6, 6]], 4: [[-6, -6], [6, -6], [-6, 6], [6, 6]], 5: [[-6, -6], [6, -6], [0, 0], [-6, 6], [6, 6]], 6: [[-6, -7], [6, -7], [-6, 0], [6, 0], [-6, 7], [6, 7]] }[p.n]; return '<rect x="-14" y="-14" width="28" height="28" rx="5" fill="#fff" stroke="#39485a" stroke-width="2"/>' + at.map(function (d) { return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="2.800" fill="#b0312a"/>'; }).join(""); },
    cloud: function (p) { var c = p.c || "#6b7682"; return '<circle cx="-16" cy="2" r="13" fill="' + c + '"/><circle cx="2" cy="-6" r="17" fill="' + c + '"/><circle cx="19" cy="3" r="12" fill="' + c + '"/>' + r(-17, 2, 37, 13, c, 6); },
    rain: function () { return '<g class="flick"><path d="M-16 0l-4 12M-4 0l-4 12M8 0l-4 12M20 0l-4 12" stroke="#2b6ca3" stroke-width="3.500" stroke-linecap="round"/></g>'; },
    sun: function () { return '<circle r="15" fill="#f0c14b"/><path d="M0-21v-7M0 21v7M-21 0h-7M21 0h7M-15-15l-5-5M15-15l5-5M-15 15l-5 5M15 15l5 5" stroke="#f0c14b" stroke-width="4" stroke-linecap="round"/>'; },
    bag: function (p) { return '<path d="M-14-20h28l-5 9q22 12 17 32-2 8-10 8h-32q-8 0-10-8-5-20 17-32z" fill="' + (p.c || "#a9744a") + '"/><path d="M-11-11h22" stroke="#7a4b2a" stroke-width="4" stroke-linecap="round"/>'; },
    hills: function () { return [92, 72, 52, 32, 13].map(function (q, i) { return '<ellipse rx="' + q * 1.25 + '" ry="' + q + '" fill="' + ["#dcefe2", "#c4e2cd", "#a9d3b6", "#8cc39d", "#6fb085"][i] + '"/>'; }).join(""); },
    pic: function (p) { var k = p.k, s = r(-68, -52, 136, 62, "#bfe0f2") + r(-68, 10, 136, 42, "#8cc39d"); if (k > 1) s += r(-34, -10, 56, 42, "#f3e2c4") + '<path d="M-42-10L-6-38 30-10z" fill="#b0533a"/>'; if (k > 2) s += r(-12, 8, 14, 24, "#7a4b2a") + r(-28, 2, 11, 11, "#4f778e") + r(7, 2, 11, 11, "#4f778e") + '<circle cx="50" cy="-36" r="9" fill="#f0c14b"/>'; if (k > 3) s += '<path d="M-60 44l3-9 3 9M-45 38l3-9 3 9M36 42l3-9 3 9M52 36l3-9 3 9M44 26l3-9 3 9M-56 24l3-9 3 9" stroke="#2f7d5b" stroke-width="2.500" fill="none"/><path d="M-56-38q5-5 9 0 5-5 9 0" stroke="#39485a" stroke-width="2" fill="none"/>'; return s; },
    cloth: function () { return r(-17, -11, 34, 22, "#7a55a5", 3) + '<path d="M-17-3h34M-17 5h34" stroke="#fff" stroke-width="1.5" opacity=".6"/><path d="M-10-7h20" stroke="#e2b33c" stroke-width="3" stroke-dasharray="3 3"/>'; },
    med: function () { return r(-10, -9, 20, 22, "#fff", 3) + r(-8, -16, 16, 7, "#b0413e", 2) + '<path d="M0-3v10M-5 2h10" stroke="#b0413e" stroke-width="3.500"/>'; },
    ok: function () { return '<circle r="13" fill="#2f7d5b"/><path d="M-6 0l4 5 8-9" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>'; },
    no: function () { return '<circle r="13" fill="#b0312a"/><path d="M-5-5L5 5M5-5L-5 5" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>'; },
    mango: function () { return '<path d="M-10 4q-4-16 9-16 13 1 11 13-3 12-12 10-6-1-8-7z" fill="#eda62b"/><path d="M0-12q3-9 12-8-2 8-12 8z" fill="#2f7d5b"/>'; },
    lens: function () { return '<circle cx="-4" cy="-4" r="13" fill="#cfe6f3" fill-opacity=".45" stroke="' + INK + '" stroke-width="4"/><path d="M6 6l12 12" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>'; },
    paint: function (p) { return '<circle r="8" fill="' + p.c + '" stroke="' + INK + '" stroke-width="1.500"/>'; },
    wire: function (p) { return '<path d="M0 0L' + p.dx + " " + p.dy + '" stroke="' + (p.c || "#8492a2") + '" stroke-width="' + (p.w || 3) + '"' + (p.d ? ' stroke-dasharray="6 6"' : "") + ' stroke-linecap="round"/>'; },
    glow: function (p) { return r(-(p.w || 34), -(p.h || 38), 2 * (p.w || 34), 2 * (p.h || 38), p.c || "#ffe08a", 8); },
    say: function () { return ""; }, text: function () { return ""; }
  };
  var NS = "http://www.w3.org/2000/svg";
  function el(n, at, parent) { var e = document.createElementNS(NS, n); for (var k in at) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
  function lang() { return document.body.dataset.lang === "en" ? 0 : 1; }
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches, all = [];

  function Player(box, scene) {
    var self = this, svg = el("svg", { viewBox: "0 0 400 270", role: "group", "aria-label": "Animated story" });
    this.box = box; this.scene = scene; this.i = 0; this.timers = []; this.auto = false; this.nodes = {}; this.words = [];
    el("rect", { width: 400, height: 270, fill: "#eaf3f9" }, svg); el("rect", { y: 222, width: 400, height: 48, fill: "#e6dcc6" }, svg);
    var base = {};
    Object.keys(scene.a).forEach(function (id) {
      var d = scene.a[id], p = d[3] || {}, g = el("g", { "class": "actor", "data-id": id }, svg);
      base[id] = { x: d[1], y: d[2], o: p.o === undefined ? 1 : p.o, s: p.s || 1, r: p.r || 0 };
      if (!I[d[0]]) throw new Error("no icon " + d[0]);
      g.innerHTML = I[d[0]](p);
      if (p.l) {
        var say = d[0] === "say", w = { p: p, say: say };
        // p.sql makes a dark strip that shows the command being run
        if (say && p.sql) w.rect = el("rect", { y: -14, height: 27, rx: 5, fill: INK }, g);
        else if (say) { w.tail = el("path", { d: "M-7 11l7 10 7-10z", fill: p.bad ? "#b0312a" : p.good ? "#2f7d5b" : "#fff" }, g); w.rect = el("rect", { y: -14, height: 27, rx: 9, fill: p.bad ? "#b0312a" : p.good ? "#2f7d5b" : "#fff" }, g); }
        w.t = el("text", { y: say ? 5 : p.ly === undefined ? 50 : p.ly, "text-anchor": "middle", "font-size": p.fs || 14, "class": say ? "say" : "lab", fill: say && (p.bad || p.good || p.sql) ? "#fff" : p.tc || INK }, g);
        self.words.push(w);
      }
      self.nodes[id] = g;
    });
    // the finished picture after every step, so any step can be opened directly
    this.end = [base];
    scene.steps.forEach(function (s, n) { self.end.push((s.f || []).reduce(self.merge, self.end[n])); });
    box.querySelector(".stage").prepend(svg);
    this.bn = box.querySelector(".cap-bn"); this.en = box.querySelector(".cap-en");
    this.playB = box.querySelector(".p-play"); this.count = box.querySelector(".p-count");
    this.total = scene.steps.length + (scene.tap ? 1 : 0);
    box.querySelector(".p-big").onclick = function () { self.start(); };
    box.querySelector(".p-prev").onclick = function () { self.stop(); self.go(Math.max(1, self.i - 1)); };
    box.querySelector(".p-next").onclick = function () { self.stop(); self.go(self.i >= self.total ? 1 : self.i + 1); };
    this.playB.onclick = function () { if (self.auto) self.stop(); else self.start(); };
    if (scene.tap) Object.keys(scene.tap.on).forEach(function (id) {
      var g = self.nodes[id];
      g.addEventListener("click", function () { self.tap(id); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); self.tap(id); } });
    });
    this.show(base, true); this.relabel();
    // an invisible pad behind each tappable object, so a finger landing in a gap still counts
    if (scene.tap) Object.keys(scene.tap.on).forEach(function (id) {
      var g = self.nodes[id], b = g.getBBox();
      g.insertBefore(el("rect", { x: b.x - 3, y: b.y - 3, width: b.width + 6, height: b.height + 6, fill: "transparent" }), g.firstChild);
    });
  }
  Player.prototype = {
    merge: function (state, frame) {
      var out = {}, id;
      for (id in state) out[id] = state[id];
      for (id in frame) {
        if (id === "_w") continue;
        if (!state[id]) throw new Error("no actor " + id);
        var c = frame[id]; if (Array.isArray(c)) c = { x: c[0], y: c[1] }; else if (typeof c === "number") c = { o: c };
        out[id] = Object.assign({}, state[id], c);
      }
      return out;
    },
    show: function (state, now) {
      this.state = state;
      for (var id in state) { var s = state[id], n = this.nodes[id].style; n.transition = now ? "none" : ""; n.transform = "translate(" + s.x + "px," + s.y + "px) rotate(" + s.r + "deg) scale(" + s.s + ")"; n.opacity = s.o; n.pointerEvents = s.o < .1 || !(this.scene.tap && this.scene.tap.on[id]) ? "none" : ""; }
      if (now) this.box.getBoundingClientRect();
    },
    relabel: function () {
      var k = lang();
      this.words.forEach(function (w) { w.t.textContent = w.p.l[k]; if (w.say) { var n = w.t.getComputedTextLength() + 20; if (n > 386) { w.t.setAttribute("font-size", (w.p.fs || 14) * 366 / (n - 20)); n = 386; } w.rect.setAttribute("width", n); w.rect.setAttribute("x", -n / 2); } });
    },
    clear: function () { this.timers.forEach(clearTimeout); this.timers = []; },
    run: function (frames) {
      var self = this, t = 60;
      (frames || []).forEach(function (f) { self.timers.push(setTimeout(function () { self.show(self.merge(self.state, f), calm); }, t)); t += f._w || 950; });
      return t;
    },
    caption: function (c) { this.en.textContent = c.en; this.bn.textContent = c.bn; },
    go: function (n) {
      var self = this, last = n > this.scene.steps.length, s = last ? this.scene.tap : this.scene.steps[n - 1];
      this.clear(); this.box.classList.add("on"); this.i = n;
      this.show(this.end[n - 1], true);
      this.caption(s); this.count.textContent = n + " / " + this.total;
      this.targets(last);
      var t = last ? 0 : this.run(s.f);
      if (last) this.auto = false;
      this.box.classList.toggle("playing", this.auto); this.label();
      if (this.auto) this.timers.push(setTimeout(function () { if (self.i < self.total) self.go(self.i + 1); else self.stop(); }, Math.max(t + 900, 1500 + s.bn.length * 55)));
    },
    targets: function (on) {
      var tap = this.scene.tap; if (!tap) return;
      for (var id in tap.on) { var g = this.nodes[id]; g.classList.toggle("tappable", on); if (on) { g.setAttribute("tabindex", 0); g.setAttribute("role", "button"); g.setAttribute("aria-label", tap.on[id].name || id); } else ["tabindex", "role", "aria-label"].forEach(function (a) { g.removeAttribute(a); }); }
    },
    tap: function (id) {
      if (this.i <= this.scene.steps.length) return;
      this.clear(); this.show(this.end[this.end.length - 1], true);
      this.caption(this.scene.tap.on[id]); this.run(this.scene.tap.on[id].f);
    },
    start: function () { all.forEach(function (p) { p.stop(); }); this.auto = true; this.go(this.i >= this.total || !this.i ? 1 : this.i); },
    stop: function () { if (!this.auto) return; this.auto = false; this.clear(); this.show(this.end[Math.min(this.i, this.end.length - 1)]); this.box.classList.remove("playing"); this.label(); },
    label: function () { this.playB.setAttribute("aria-label", this.auto ? "Pause" : "Play"); this.playB.querySelector("path").setAttribute("d", this.auto ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l13 8-13 8z"); }
  };
  document.querySelectorAll(".anim").forEach(function (box) {
    var scene = (window.SCENES || {})[box.dataset.scene]; if (!scene) return;
    box.hidden = false; all.push(new Player(box, scene));
  });
  window.PLAYERS = all;
  function words() { all.forEach(function (p) { p.relabel(); }); }
  document.addEventListener("click", function (e) { if (e.target.closest(".lang")) setTimeout(words, 0); });
  if (document.fonts) document.fonts.ready.then(words);
})();
