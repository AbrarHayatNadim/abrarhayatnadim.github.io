/* MiniSQL: a small teaching SQL engine (a subset of SQLite).
   Supports: CREATE TABLE, DROP TABLE, INSERT INTO ... VALUES (...)[, (...)],
   SELECT cols|* FROM t1[, t2] [WHERE ...] [ORDER BY col [ASC|DESC]],
   UPDATE t SET c = v[, ...] [WHERE ...], DELETE FROM t [WHERE ...].
   WHERE: = <> != < <= > >=, AND, OR, NOT, IN (...), IS [NOT] NULL, brackets. */
(function (root) {
  function MiniSQL() { this.tables = {}; }
  var KW = /^(select|from|where|and|or|not|in|is|null|insert|into|values|create|table|drop|update|set|delete|order|by|asc|desc)$/i;

  function tokenize(s) {
    var t = [], i = 0, m;
    while (i < s.length) {
      var c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === "-" && s[i + 1] === "-") { while (i < s.length && s[i] !== "\n") i++; continue; }
      if (c === "'") { var j = i + 1, v = ""; while (j < s.length) { if (s[j] === "'" && s[j + 1] === "'") { v += "'"; j += 2; continue; } if (s[j] === "'") break; v += s[j++]; } if (j >= s.length) throw "unclosed quote"; t.push({ k: "str", v: v }); i = j + 1; continue; }
      if ((m = /^\d+(\.\d+)?/.exec(s.slice(i)))) { t.push({ k: "num", v: parseFloat(m[0]) }); i += m[0].length; continue; }
      if ((m = /^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)?/.exec(s.slice(i)))) { var w = m[0]; t.push(KW.test(w) ? { k: "kw", v: w.toLowerCase() } : { k: "id", v: w.toLowerCase(), raw: w }); i += w.length; continue; }
      if ((m = /^(<>|!=|<=|>=|=|<|>)/.exec(s.slice(i)))) { t.push({ k: "op", v: m[0] === "!=" ? "<>" : m[0] }); i += m[0].length; continue; }
      if ("(),;*".indexOf(c) >= 0) { t.push({ k: c }); i++; continue; }
      throw "unrecognized token: \"" + c + "\"";
    }
    return t;
  }

  MiniSQL.prototype.exec = function (sql) {
    var toks = tokenize(sql), results = [], self = this;
    var stmts = [[]];
    toks.forEach(function (t) { if (t.k === ";") stmts.push([]); else stmts[stmts.length - 1].push(t); });
    stmts.filter(function (s) { return s.length; }).forEach(function (s) { results.push(self.run(s)); });
    return results;
  };

  MiniSQL.prototype.run = function (T) {
    var p = 0, db = this.tables;
    var peek = function (o) { return T[p + (o || 0)] || { k: "eof" }; };
    var isKw = function (w) { var x = peek(); return x.k === "kw" && x.v === w; };
    var eat = function (k, v) { var x = peek(); if (x.k !== k || (v !== undefined && x.v !== v)) throw "near \"" + (x.raw || x.v || x.k) + "\": syntax error"; p++; return x; };
    var kw = function (w) { return eat("kw", w); };
    var ident = function () { var x = peek(); if (x.k !== "id") throw "near \"" + (x.v || x.k) + "\": syntax error (a name was expected)"; p++; return x.v; };
    var table = function (n) { if (!db[n]) throw "no such table: " + n; return db[n]; };
    var literal = function () { var x = peek(); if (x.k === "num" || x.k === "str") { p++; return x.v; } if (isKw("null")) { p++; return null; } if (x.k === "op" && x.v === "-" ) {} throw "near \"" + (x.raw || x.v || x.k) + "\": a value was expected"; };

    /* expressions evaluated against a row-environment */
    function parseExpr() { return parseOr(); }
    function both(a, b) { return function (e) { return a(e) && b(e); }; }
    function either(a, b) { return function (e) { return a(e) || b(e); }; }
    function parseOr() { var l = parseAnd(); while (isKw("or")) { p++; l = either(l, parseAnd()); } return l; }
    function parseAnd() { var l = parseNot(); while (isKw("and")) { p++; l = both(l, parseNot()); } return l; }
    function parseNot() { if (isKw("not")) { p++; var x = parseNot(); return function (e) { return !x(e); }; } return parseCmp(); }
    function operand() {
      var x = peek();
      if (x.k === "num" || x.k === "str") { p++; return function () { return x.v; }; }
      if (isKw("null")) { p++; return function () { return null; }; }
      if (x.k === "id") { p++; return function (e) { return e.get(x.v); }; }
      throw "near \"" + (x.raw || x.v || x.k) + "\": syntax error";
    }
    function cmp(a, b, op) {
      if (a === null || b === null) return false;
      var na = typeof a === "number", nb = typeof b === "number";
      if (na !== nb) { if (na && !isNaN(+b) && String(b).trim() !== "") b = +b; else if (nb && !isNaN(+a) && String(a).trim() !== "") a = +a; else { a = String(a); b = String(b); } }
      switch (op) { case "=": return a === b; case "<>": return a !== b; case "<": return a < b; case "<=": return a <= b; case ">": return a > b; case ">=": return a >= b; }
    }
    function parseCmp() {
      if (peek().k === "(") { p++; var inner = parseExpr(); eat(")"); return inner; }
      var l = operand();
      if (isKw("is")) { p++; var neg = false; if (isKw("not")) { p++; neg = true; } kw("null"); return function (e) { var v = l(e); return neg ? v !== null : v === null; }; }
      var notIn = false; if (isKw("not") && peek(1).k === "kw" && peek(1).v === "in") { p++; notIn = true; }
      if (isKw("in")) { p++; eat("("); var list = [literal()]; while (peek().k === ",") { p++; list.push(literal()); } eat(")");
        return function (e) { var v = l(e), hit = list.some(function (x) { return cmp(v, x, "="); }); return notIn ? !hit : hit; }; }
      var o = eat("op").v, r = operand();
      return function (e) { return cmp(l(e), r(e), o); };
    }
    function envFor(rows, tnames) {
      /* rows: one row per table; resolve "col" or "table.col" */
      return { get: function (name) {
        if (name.indexOf(".") > 0) { var parts = name.split("."), ti = tnames.indexOf(parts[0]); if (ti < 0) throw "no such column: " + name; if (!(parts[1] in rows[ti])) throw "no such column: " + name; return rows[ti][parts[1]]; }
        var found = [], val; tnames.forEach(function (tn, i) { if (name in rows[i]) { found.push(tn); val = rows[i][name]; } });
        if (!found.length) throw "no such column: " + name; if (found.length > 1) throw "ambiguous column name: " + name; return val;
      } };
    }
    function where() { if (isKw("where")) { p++; return parseExpr(); } return function () { return true; }; }
    function typed(t, col, v) { var ty = (t.types[col] || "").toUpperCase(); if (v === null) return null; if (/INT|REAL|NUM|DEC|FLOA|DOUB/.test(ty) && typeof v === "string" && v.trim() !== "" && !isNaN(+v)) return +v; return v; }

    var head = peek();
    if (isKw("create")) {
      kw("create"); kw("table"); var name = ident(); if (db[name]) throw "table " + name + " already exists";
      eat("("); var cols = [], types = {};
      do { var c = ident(), ty = ""; while (peek().k === "id") { ty += (ty ? " " : "") + peek().raw; p++; } cols.push(c); types[c] = ty; } while (peek().k === "," && ++p);
      eat(")"); db[name] = { cols: cols, types: types, rows: [] };
      return { msg: "Table " + name + " created with columns: " + cols.join(", ") };
    }
    if (isKw("drop")) { kw("drop"); kw("table"); var dn = ident(); table(dn); delete db[dn]; return { msg: "Table " + dn + " deleted." }; }
    if (isKw("insert")) {
      kw("insert"); kw("into"); var tn = ident(), t = table(tn), cl = t.cols.slice();
      if (peek().k === "(") { p++; cl = [ident()]; while (peek().k === ",") { p++; cl.push(ident()); } eat(")"); cl.forEach(function (c) { if (t.cols.indexOf(c) < 0) throw "table " + tn + " has no column named " + c; }); }
      kw("values"); var n = 0;
      do { eat("("); var vals = [literal()]; while (peek().k === ",") { p++; vals.push(literal()); } eat(")");
        if (vals.length !== cl.length) throw cl.length + " columns but " + vals.length + " values were supplied";
        var row = {}; t.cols.forEach(function (c) { row[c] = null; }); cl.forEach(function (c, i) { row[c] = typed(t, c, vals[i]); }); t.rows.push(row); n++;
      } while (peek().k === "," && ++p);
      return { msg: n + " row" + (n > 1 ? "s" : "") + " inserted into " + tn + "." };
    }
    if (isKw("update")) {
      kw("update"); var un = ident(), ut = table(un); kw("set"); var sets = [];
      do { var sc = ident(); if (ut.cols.indexOf(sc) < 0) throw "no such column: " + sc; eat("op", "="); sets.push([sc, literal()]); } while (peek().k === "," && ++p);
      var uw = where(), cnt = 0;
      ut.rows.forEach(function (r) { if (uw(envFor([r], [un]))) { sets.forEach(function (s) { r[s[0]] = typed(ut, s[0], s[1]); }); cnt++; } });
      return { msg: cnt + " row" + (cnt === 1 ? "" : "s") + " updated." };
    }
    if (isKw("delete")) {
      kw("delete"); kw("from"); var deln = ident(), dt = table(deln), dw = where(), before = dt.rows.length;
      dt.rows = dt.rows.filter(function (r) { return !dw(envFor([r], [deln])); });
      var gone = before - dt.rows.length; return { msg: gone + " row" + (gone === 1 ? "" : "s") + " deleted." };
    }
    if (isKw("select")) {
      kw("select"); var items = [];
      if (peek().k === "*") { p++; items.push("*"); } else { items.push(ident()); while (peek().k === ",") { p++; items.push(ident()); } }
      kw("from"); var tns = [ident()]; while (peek().k === ",") { p++; tns.push(ident()); }
      var ts = tns.map(table), w = where(), order = null;
      if (isKw("order")) { p++; kw("by"); order = { col: ident(), desc: false }; if (isKw("desc")) { p++; order.desc = true; } else if (isKw("asc")) p++; }
      if (peek().k !== "eof") throw "near \"" + (peek().raw || peek().v || peek().k) + "\": syntax error";
      var combos = [[]]; ts.forEach(function (t) { var next = []; combos.forEach(function (c) { t.rows.forEach(function (r) { next.push(c.concat([r])); }); }); combos = next; });
      var heads = [], getters = [];
      items.forEach(function (it) {
        if (it === "*") ts.forEach(function (t, i) { t.cols.forEach(function (c) { heads.push(c); getters.push((function (ti, cc) { return function (rows) { return rows[ti][cc]; }; })(i, c)); }); });
        else { heads.push(it.indexOf(".") > 0 ? it.split(".")[1] : it); getters.push(function (rows, e) { return e.get(it); }); }
      });
      var out = [];
      combos.forEach(function (rows) { var e = envFor(rows, tns); if (w(e)) out.push({ e: e, vals: getters.map(function (g) { return g(rows, e); }) }); });
      if (!combos.length && items[0] !== "*") items.forEach(function (it) { if (it.indexOf(".") < 0) { var ok = ts.some(function (t) { return t.cols.indexOf(it) >= 0; }); if (!ok) throw "no such column: " + it; } });
      if (order) out.sort(function (a, b) { var x = a.e.get(order.col), y = b.e.get(order.col); var r = x < y ? -1 : x > y ? 1 : 0; return order.desc ? -r : r; });
      return { cols: heads, rows: out.map(function (o) { return o.vals; }) };
    }
    throw "near \"" + (head.raw || head.v || head.k) + "\": syntax error";
  };
  root.MiniSQL = MiniSQL;
})(typeof window !== "undefined" ? window : this);
