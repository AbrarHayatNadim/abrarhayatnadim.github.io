/* HSC Chapter 6: one short interactive video per topic, explained in everyday words. */
window.VIDEOS = {
  dbms: function (h) {
    return { title: "Database and DBMS: the register and the clerk", scenes: [
      { cap: "A school once kept everything in paper registers. Finding which days one child was absent meant turning hundreds of pages.",
        els: [0, 1, 2, 3].map(function (i) { return h.box("r" + i, 240 + i * 26, 170 + i * 14, i === 3 ? "registers" : "", "y", 180, 120, 20); }) },
      { cap: "A <b>database</b> is that register kept by a computer, neatly organised. The <b>DBMS</b> is the clerk: ask it, and it finds, adds, changes or deletes records in seconds.",
        els: [h.dot("u", 140, 190, "you", "b", 40, 15), h.arrow("a", 185, 175, 300, 175, "o", "request"), h.box("d", 380, 190, "DBMS", "o", 140, 80, 24), h.arrow("b", 455, 190, 545, 190, "n"), h.box("db", 640, 190, "database", "g", 150, 110, 20), h.arrow("c", 300, 210, 185, 210, "g", "answer")] },
      { cap: "Most databases today are <b>relational</b>: data in linked tables. Newer <b>NoSQL</b> databases store data in other shapes for some web apps.",
        els: [h.box("r", 260, 190, "relational: tables", "b", 240, 70, 20), h.box("n", 560, 190, "NoSQL: other shapes", "m", 240, 70, 20)],
        ask: { q: "The software between the user and the database is the…", opts: ["DBMS", "RAM", "browser"], a: 0, why: "Database management system." } }
    ] };
  },
  table: function (h) {
    var hdr = ["name", "roll", "class", "section"], r1 = ["Mizan", "3", "9", "morning"], r2 = ["Promila", "2", "8", "day"];
    var t = function (hlCol, hlRow) { return hdr.map(function (c, i) { return h.box("h" + i, 190 + i * 140, 110, c, i === hlCol ? "o" : "b", 134, 48, 18); })
      .concat(r1.map(function (c, i) { return h.box("a" + i, 190 + i * 140, 165, c, hlRow === 0 || i === hlCol ? "o" : "n", 134, 48, 18); }))
      .concat(r2.map(function (c, i) { return h.box("b" + i, 190 + i * 140, 220, c, i === hlCol ? "o" : "n", 134, 48, 18); })); };
    return { title: "Tables: columns and rows", scenes: [
      { cap: "A table is like the class register: the first row holds the headings, and every other row is one student.",
        els: t(-1, -1) },
      { cap: "Each column is a <b>field</b>, one kind of information, with a data type such as text or integer. Here the 'class' field is an integer.",
        els: t(2, -1).concat([h.txt("f", 470, 300, "field = column", "o", 22)]) },
      { cap: "Each row is a <b>record</b>: everything about one student.",
        els: t(-1, 0).concat([h.txt("f", 400, 300, "record = row", "o", 22)]),
        ask: { q: "All the information about one student in a table is a…", opts: ["field", "record", "data type"], a: 1, why: "A row is a record." } }
    ] };
  },
  key: function (h) {
    return { title: "Keys: one label for one person", scenes: [
      { cap: "Can we find one student by name? No: there may be two Mizanur Rahmans. Roll numbers repeat in every class. We need something unique.",
        els: [h.box("a", 260, 160, "Mizanur, class 4", "b", 240, 60, 20), h.box("b", 560, 160, "Mizanur, class 9", "b", 240, 60, 20), h.txt("q", 400, 260, "which one?", "r", 26)] },
      { cap: "A <b>primary key</b> is like a national ID number: unique for every record and never empty. Often an <b>id</b> with auto increment does the job: 1, 2, 3…",
        els: [h.box("a", 260, 160, "id 1: Mizanur", "g", 240, 60, 20), h.box("b", 560, 160, "id 2: Mizanur", "g", 240, 60, 20), h.txt("q", 400, 260, "unique id → exactly one", "g", 24)] },
      { cap: "Sometimes several columns together are unique: class + section + roll. That is a <b>composite key</b>. And a missing value is <b>NULL</b>, which is not the same as 0.",
        els: [h.box("c", 260, 190, "class+section+roll", "o", 260, 70, 18), h.box("n", 560, 190, "phone: NULL", "m", 200, 70, 20)],
        ask: { q: "Which makes the best primary key?", opts: ["name", "an auto-increment id", "phone number"], a: 1, why: "It is always unique and never empty." } }
    ] };
  },
  rel: function (h) {
    return { title: "Relations: how tables hold hands", scenes: [
      { cap: "<b>One-to-one</b>: each student has exactly one contact card. Both tables are linked by roll.",
        els: [h.box("a", 230, 190, "student_info", "b", 200, 70, 20), h.line("l", 330, 190, 470, 190, "o", "1 — 1"), h.box("b", 570, 190, "student_contact", "g", 210, 70, 18)] },
      { cap: "<b>One-to-many</b>: one student has many rows in the result table, one per subject.",
        els: [h.box("a", 230, 190, "student", "b", 180, 70, 20), h.box("r1", 580, 110, "Bangla 79", "g", 160, 50, 18), h.box("r2", 580, 190, "English 76", "g", 160, 50, 18), h.box("r3", 580, 270, "Maths 74", "g", 160, 50, 18),
          h.line("l1", 320, 190, 500, 110, "o"), h.line("l2", 320, 190, 500, 190, "o"), h.line("l3", 320, 190, 500, 270, "o")] },
      { cap: "<b>Many-to-many</b>: many students join many clubs. A third table, student_club, stores the pairs. The column that points to another table's primary key is a <b>foreign key</b>.",
        els: [h.box("a", 160, 190, "student", "b", 160, 70, 20), h.box("m", 400, 190, "student_club", "o", 190, 70, 18), h.box("b", 640, 190, "club", "g", 140, 70, 20), h.line("l1", 240, 190, 305, 190, "n"), h.line("l2", 495, 190, 570, 190, "n")],
        ask: { q: "One student with many exam results is which relation?", opts: ["one-to-one", "one-to-many", "many-to-many"], a: 1, why: "One row matches many rows." } }
    ] };
  },
  sql: function (h) {
    return { title: "SQL: asking the database", scenes: [
      { cap: "In C or Python you tell the computer <b>how</b>, step by step. In SQL you just say <b>what</b> you want: 'show me all class 9 students'. That is a <b>declarative</b> language.",
        els: [h.box("p", 260, 190, "C: how, step by step", "m", 260, 70, 20), h.box("s", 560, 190, "SQL: just what", "o", 220, 70, 22)] },
      { cap: "Two families of commands. <b>DDL</b> builds the shelves: CREATE and DROP tables. <b>DML</b> handles what is on them: INSERT, SELECT, UPDATE, DELETE.",
        els: [h.box("d", 230, 160, "DDL", "b", 140, 60, 24), h.txt("dd", 230, 230, "CREATE · DROP", "b", 18), h.box("m", 560, 160, "DML", "g", 140, 60, 24), h.txt("mm", 560, 230, "INSERT · SELECT · UPDATE · DELETE", "g", 16)],
        ask: { q: "Which command family creates tables?", opts: ["DDL", "DML"], a: 0, why: "Data Definition Language." } }
    ] };
  },
  create: function (h) {
    var hdr = ["name TEXT", "class INTEGER", "roll INTEGER", "section TEXT"];
    return { title: "Creating a table", scenes: [
      { cap: "Open (or create) a database file: <b>sqlite3 school.db</b>. It is like getting a new, empty register.",
        els: [h.box("db", 400, 190, "school.db (empty)", "y", 280, 140, 22)] },
      { cap: "<b>CREATE TABLE student (…)</b> rules the columns and writes the headings, each with its data type.",
        els: hdr.map(function (c, i) { return h.box("h" + i, 175 + i * 150, 150, c, "b", 146, 54, 15); }).concat([0, 1, 2, 3].map(function (i) { return h.box("e" + i, 175 + i * 150, 210, "", "n", 146, 44); })) },
      { cap: "Text values always go in single quotes: 'morning'. Without quotes, SQL thinks morning is a column and complains.",
        els: [h.box("ok", 260, 190, "section = 'morning' ✓", "g", 280, 64, 18), h.box("no", 570, 190, "section = morning ✗", "r", 260, 64, 18)],
        ask: { q: "How must a text value be written in SQL?", opts: ["without quotes", "in single quotes", "in brackets"], a: 1, why: "Otherwise it is read as a column name." } }
    ] };
  },
  query: function (h) {
    var rows = [["Mizan", 9, "morning"], ["David", 9, "morning"], ["Promila", 8, "day"], ["Sourav", 9, "day"]];
    var show = function (f) { return rows.map(function (r, i) { var on = f(r); return h.box("r" + i, 400, 110 + i * 56, r.join("  ·  "), on ? "g" : "m", 340, 46, 18); }); };
    return { title: "INSERT and SELECT ... WHERE", scenes: [
      { cap: "<b>INSERT INTO student … VALUES (…)</b> writes a new line in the register.",
        els: show(function () { return true; }).concat([h.txt("q", 400, 345, "INSERT INTO student VALUES ('Sourav', 9, 1, 'day')", "o", 16)]) },
      { cap: "<b>SELECT * FROM student</b> reads every row. Add <b>WHERE class = 9</b>, and only the class 9 rows remain, like a sieve.",
        els: show(function (r) { return r[1] === 9; }).concat([h.txt("q", 400, 345, "SELECT * FROM student WHERE class = 9", "o", 18)]) },
      { cap: "Combine filters with <b>AND</b> (both must match) or <b>OR</b> (either). class = 9 AND section = 'morning' keeps just two.",
        els: show(function (r) { return r[1] === 9 && r[2] === "morning"; }).concat([h.txt("q", 400, 345, "WHERE class = 9 AND section = 'morning'", "o", 18)]),
        ask: { q: "Which keyword filters the rows of a SELECT?", opts: ["FROM", "WHERE", "INTO"], a: 1, why: "WHERE keeps only rows that match." } }
    ] };
  },
  update: function (h) {
    return { title: "UPDATE, DELETE and joins", scenes: [
      { cap: "<b>UPDATE … SET class = 10 WHERE name = 'Fardeen Munir'</b> corrects an entry. Without a precise WHERE, it would change every row!",
        els: [h.box("o", 260, 190, "Fardeen: class 9", "m", 220, 60, 20), h.arrow("a", 375, 190, 445, 190, "o", "UPDATE"), h.box("n", 560, 190, "Fardeen: class 10", "g", 220, 60, 20)] },
      { cap: "<b>DELETE FROM … WHERE …</b> rubs out matching rows. Add extra conditions so you delete only the one you mean.",
        els: [h.box("o", 400, 190, "Fardeen Munir, 10, 1, day ✗", "r", 360, 60, 20)] },
      { cap: "A <b>join</b> puts two tables side by side and matches rows with the same roll: WHERE result.roll = student_info.roll. Now each mark has a name beside it.",
        els: [h.box("a", 200, 140, "student_info: 1 Mizan", "b", 250, 50, 16), h.box("b", 600, 140, "result: 1 Bangla 79", "b", 250, 50, 16), h.arrow("j1", 200, 168, 360, 240, "o"), h.arrow("j2", 600, 168, 440, 240, "o"), h.box("c", 400, 270, "Mizan · 1 · Bangla · 79", "g", 320, 56, 18)],
        ask: { q: "What happens if you run DELETE FROM student; with no WHERE?", opts: ["Nothing", "All rows are deleted", "Only the first row"], a: 1, why: "Always add a WHERE condition." } }
    ] };
  },
  security: function (h) {
    return { title: "Data security and encryption", scenes: [
      { cap: "First protect against loss: take regular <b>backups</b> and keep them in another place, because fire or flood can destroy one building.",
        els: [h.box("a", 260, 190, "main data", "b", 180, 80, 22), h.arrow("x", 355, 190, 445, 190, "o", "backup"), h.box("b", 560, 190, "copy elsewhere", "g", 200, 80, 20)] },
      { cap: "<b>Encryption</b> turns plain text into secret <b>cipher text</b>. Caesar moved each letter 3 places: HELLO becomes KHOOR. Only someone with the key can turn it back.",
        els: [h.box("p", 230, 190, "HELLO", "b", 180, 70, 28), h.arrow("e", 325, 190, 475, 190, "o", "shift 3"), h.box("c", 570, 190, "KHOOR", "r", 180, 70, 28)] },
      { cap: "<b>Symmetric</b>: one shared secret key locks and unlocks. <b>Asymmetric</b>: a public key locks, and only the owner's private key unlocks, like a post box anyone can drop letters into.",
        els: [h.box("s", 260, 190, "symmetric: 1 key", "b", 240, 70, 20), h.box("a", 560, 190, "public + private", "g", 240, 70, 20)],
        ask: { q: "In asymmetric encryption, which key decrypts the message?", opts: ["the public key", "the receiver's private key"], a: 1, why: "Only the private key can unlock it." } }
    ] };
  },
  rdbms: function (h) {
    return { title: "RDBMS in real life", scenes: [
      { cap: "<b>Edgar F. Codd</b> invented the relational model and set 12 rules. In short: everything is in tables, and any value can be found by table, key and column.",
        els: [h.box("c", 400, 190, "table + key + column → value", "b", 400, 80, 22)] },
      { cap: "Big companies run <b>ERP</b> software: accounts, stock, salaries and customers share one database across all branches.",
        els: [h.box("db", 400, 120, "one database", "o", 200, 60, 20), h.box("m1", 160, 260, "accounts", "b", 150, 50, 18), h.box("m2", 330, 260, "inventory", "b", 150, 50, 18), h.box("m3", 500, 260, "payroll", "b", 150, 50, 18), h.box("m4", 660, 260, "customers", "b", 150, 50, 18)] },
      { cap: "Governments store NID, passports and land records. When databases are linked, your SSC and HSC results reach the university, and you don't fill the same form again.",
        els: [h.box("a", 230, 190, "education board", "b", 220, 70, 20), h.arrow("x", 345, 190, 455, 190, "g", "shares results"), h.box("b", 570, 190, "university", "g", 200, 70, 20)],
        ask: { q: "Software that links a company's accounts, stock and payroll in one database is called…", opts: ["ERP", "HTML", "OTP"], a: 0, why: "Enterprise Resource Planning." } }
    ] };
  }
};
