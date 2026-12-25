/* SSC Chapter 2: one short interactive video per topic, explained in everyday words. */
window.VIDEOS = {

  maint: function (h) {
    return { title: "Computer maintenance: care before repair", scenes: [
      { cap: "Think of a bicycle. Oil the chain and pump the tyres every week, and it runs for years. That is <b>preventive</b> care.",
        els: [h.box("a", 260, 180, "care before", "g", 220, 80, 24), h.txt("t", 260, 270, "oil, clean, check", "n", 20)] },
      { cap: "If you wait until the chain snaps, you need a repair shop. That is <b>corrective</b> care: fixing after something breaks.",
        els: [h.box("a", 260, 180, "care before", "g", 220, 80, 24), h.txt("t", 260, 270, "oil, clean, check", "n", 20), h.box("b", 540, 180, "repair after", "r", 220, 80, 24), h.txt("u", 540, 270, "replace broken part", "n", 20)] },
      { cap: "A computer is the same. Preventive: virus scans, clean-up, updates. Corrective: replacing a broken part, usually by a technician.",
        els: [h.box("a", 260, 150, "preventive", "g", 220, 70, 24), h.txt("t", 260, 230, "scan · clean · update", "n", 20), h.box("b", 540, 150, "corrective", "r", 220, 70, 24), h.txt("u", 540, 230, "repair · replace", "n", 20)] },
      { cap: "Keep it away from its enemies: <b>heat, water, dust, smoke and magnets</b>. And use an earthed socket, so it never gives a shock.",
        els: [h.box("pc", 400, 190, "computer", "b", 160, 90, 24), h.box("e1", 160, 110, "heat", "r", 110, 50, 20), h.box("e2", 640, 110, "water", "r", 110, 50, 20), h.box("e3", 160, 280, "dust", "r", 110, 50, 20), h.box("e4", 640, 280, "magnets", "r", 120, 50, 20)],
        ask: { q: "A weekly virus scan is which kind of maintenance?", opts: ["Preventive", "Corrective"], a: 0, why: "It is done before any problem appears." } }
    ] };
  },

  soft: function (h) {
    var junk = []; for (var i = 0; i < 10; i++) junk.push(h.box("j" + i, 230 + (i % 5) * 85, 140 + Math.floor(i / 5) * 80, "tmp", "m", 70, 56, 16));
    return { title: "Software care: clean, update and guard", scenes: [
      { cap: "Every time you browse or open programs, the computer leaves little <b>temporary files</b> behind, like empty packets piling up in a kitchen.",
        els: junk.concat([h.txt("t", 400, 320, "the disk fills up and slows down", "r", 22)]) },
      { cap: "<b>Disk clean-up</b> throws the rubbish out. The <b>defragmenter</b> puts the pieces of each file back together, so the disk reads faster.",
        els: [h.box("c", 280, 190, "disk clean-up", "g", 220, 80, 22), h.box("d", 540, 190, "defragment", "g", 220, 80, 22)] },
      { cap: "<b>Updates</b> are like repairs to the lock on your door: they fix holes that thieves could use. Keep automatic updates on.",
        els: [h.box("u", 400, 190, "updates fix holes", "b", 280, 80, 24)] },
      { cap: "And keep a guard at the door: an <b>antivirus</b>, kept up to date, catches harmful programs before they do damage.",
        els: [h.box("u", 260, 190, "antivirus", "o", 200, 80, 24), h.arrow("a", 370, 190, 470, 190, "o", "blocks"), h.box("m", 560, 190, "malware", "r", 150, 70, 22)],
        ask: { q: "Which tool removes unneeded temporary files?", opts: ["Disk clean-up", "Printer driver", "Autorun"], a: 0, why: "Disk clean-up deletes files the computer no longer needs." } }
    ] };
  },

  install: function (h) {
    var chk = function (n) {
      var items = ["hardware fits?", "read the readme", "close other work", "admin permission"], e = [];
      items.forEach(function (t, i) { e.push(h.box("c" + i, 400, 90 + i * 72, (i < n ? "✓ " : "") + t, i < n ? "g" : "m", 300, 54, 20)); });
      return e;
    };
    return { title: "Installing software: check, then install", scenes: [
      { cap: "Before moving a new cupboard into your room, you check it will fit. Before installing a program, we also check a few things.",
        els: chk(0) },
      { cap: "Does my computer have enough power and space for it? Is there something important in the <b>readme</b> file?",
        els: chk(2) },
      { cap: "Close other programs, and make sure you have <b>administrator permission</b>. Now it is safe to begin.",
        els: chk(4) },
      { cap: "From a CD, the <b>Autorun</b> program starts the setup. From a download, open the setup file. Follow the steps, and restart if it asks.",
        els: [h.box("s1", 170, 190, "setup", "b", 140, 70, 22), h.arrow("a1", 245, 190, 315, 190, "n"), h.box("s2", 400, 190, "follow steps", "b", 160, 70, 20), h.arrow("a2", 485, 190, 555, 190, "n"), h.box("s3", 640, 190, "restart", "g", 140, 70, 22)],
        ask: { q: "Which program starts the setup when you insert a software CD?", opts: ["Readme", "Autorun", "Antivirus"], a: 1, why: "Autorun starts the installation and asks for permission." } }
    ] };
  },

  uninst: function (h) {
    return { title: "Uninstall, don't just delete", scenes: [
      { cap: "Tearing the name-plate off a shop does not remove the shop. Deleting a program's <b>shortcut</b> is the same: the program is still inside.",
        els: [h.box("sc", 250, 190, "shortcut", "m", 160, 70, 22), h.box("pg", 550, 190, "program files", "o", 200, 100, 22), h.txt("t", 400, 310, "delete the shortcut → files stay", "r", 20)] },
      { cap: "To remove it properly: Start, then <b>Control Panel</b>, then <b>Programs</b>, choose the program and click <b>Uninstall</b>.",
        els: [h.box("s1", 140, 190, "Start", "b", 110, 60, 20), h.box("s2", 300, 190, "Control Panel", "b", 170, 60, 18), h.box("s3", 470, 190, "Programs", "b", 130, 60, 20), h.box("s4", 640, 190, "Uninstall", "o", 140, 60, 20),
          h.arrow("a1", 197, 190, 213, 190, "n"), h.arrow("a2", 387, 190, 403, 190, "n"), h.arrow("a3", 537, 190, 568, 190, "n")] },
      { cap: "The program's own remover cleans away its files. On a phone it is even easier: Settings, Apps, choose the app, Uninstall.",
        els: [h.box("pg", 400, 190, "removed cleanly", "g", 260, 90, 24)] },
      { cap: "A few leftovers may stay in the system's <b>registry</b>. Only experts should touch it, and only after making a backup, because one mistake can stop the computer.",
        els: [h.box("r", 400, 170, "registry", "y", 200, 70, 24), h.txt("t", 400, 270, "backup first · experts only", "r", 22)],
        ask: { q: "Deleting a program's desktop shortcut…", opts: ["removes the program", "leaves the program inside"], a: 1, why: "Only the link is gone; use Uninstall to remove the program." } }
    ] };
  },

  sec: function (h) {
    return { title: "Information security: open notice or house key?", scenes: [
      { cap: "Some information is like a notice on the school board: everyone may read it. News, articles and public notices are <b>open information</b>.",
        els: [h.box("o", 260, 190, "open information", "g", 240, 90, 22), h.txt("t", 260, 290, "news · notices · articles", "n", 18)] },
      { cap: "Some is like the key to your house: only for you. Passwords, PINs, national ID and bank details are <b>confidential information</b>.",
        els: [h.box("o", 260, 190, "open information", "g", 240, 90, 22), h.txt("t", 260, 290, "news · notices · articles", "n", 18), h.box("c", 540, 190, "confidential", "r", 240, 90, 22), h.txt("u", 540, 290, "password · PIN · NID · bank", "n", 18)] },
      { cap: "If confidential information leaks, someone can steal money or pretend to be you. Keeping it safe is called <b>information security</b>.",
        els: [h.box("c", 400, 190, "keep it safe", "o", 260, 90, 26)],
        ask: { q: "Which of these is confidential information?", opts: ["A newspaper headline", "Your bank PIN", "A school notice"], a: 1, why: "A PIN is for you alone." } }
    ] };
  },

  crime: function (h) {
    var atk = []; for (var i = 0; i < 8; i++) atk.push(h.dot("d" + i, 120, 70 + i * 40, "", "r", 14));
    return { title: "Cyber crime: four tricks thieves use", scenes: [
      { cap: "<b>Hacking</b> is getting into a computer or account without permission. A <b>white-hat</b> hacker is hired to find weak spots so they can be fixed; a <b>black-hat</b> hacker breaks in to steal.",
        els: [h.box("w", 260, 190, "white hat: helps", "g", 240, 80, 22), h.box("b", 540, 190, "black hat: steals", "r", 240, 80, 22)] },
      { cap: "<b>Brute force</b>: a thief with a huge bunch of keys tries them one by one. A computer can try billions of passwords a second, so short passwords fall fast.",
        els: [h.box("k", 230, 190, "1234? abcd? …", "r", 230, 70, 20), h.arrow("a", 350, 190, 470, 190, "r"), h.box("l", 560, 190, "account lock", "m", 180, 80, 22)] },
      { cap: "<b>Interception</b>: someone cuts into the pipe between sender and receiver to read the data. <b>Encryption</b> scrambles it, so the thief sees only nonsense.",
        els: [h.box("s", 140, 170, "sender", "b", 130, 60, 20), h.line("p", 205, 170, 595, 170, "n"), h.box("r", 660, 170, "receiver", "b", 130, 60, 20), h.dot("x", 400, 270, "thief", "r", 32, 15), h.line("t", 400, 238, 400, 172, "r"), h.txt("e", 400, 130, "x7#k!q (encrypted)", "g", 18)] },
      { cap: "<b>DDoS</b>: thousands of devices rush at a website at once, like a crowd blocking a shop door. Real customers cannot get in.",
        els: atk.concat([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return h.line("l" + i, 135, 70 + i * 40, 540, 190, "r"); })).concat([h.box("w", 620, 190, "website down", "r", 170, 80, 20)]),
        ask: { q: "Trying password after password until one works is called…", opts: ["DDoS", "brute force", "encryption"], a: 1, why: "It guesses by trial and error, very fast." } }
    ] };
  },

  malware: function (h) {
    var t = [["virus", "spreads through files"], ["worm", "spreads by itself"], ["trojan", "looks useful, harms"], ["spyware", "watches you"], ["ransomware", "locks files for money"], ["adware", "floods with ads"]];
    var cards = function (n) { return t.slice(0, n).map(function (x, i) { return h.box("m" + i, 160 + (i % 3) * 240, 130 + Math.floor(i / 3) * 120, x[0], "r", 200, 56, 22); })
      .concat(t.slice(0, n).map(function (x, i) { return h.txt("w" + i, 160 + (i % 3) * 240, 178 + Math.floor(i / 3) * 120, x[1], "n", 15); })); };
    return { title: "Malware: pickpockets among programs", scenes: [
      { cap: "<b>Malware</b> means a program made on purpose to cause harm, like a pickpocket hiding in a crowd. A program that fails by accident is just a <b>bug</b>.",
        els: [h.box("a", 400, 190, "malware = made to harm", "r", 340, 80, 24)] },
      { cap: "A <b>virus</b> rides on files you copy, a <b>worm</b> crawls across networks on its own, and a <b>trojan</b> looks like a nice gift but has harm inside.",
        els: cards(3) },
      { cap: "<b>Spyware</b> secretly watches you, <b>ransomware</b> locks your files and asks for money, and <b>adware</b> floods you with advertisements.",
        els: cards(6) },
      { cap: "Warning signs: the computer restarts by itself, slows down, or files turn into shortcuts. A friend's pen drive is a common way in: scan it first.",
        els: [h.box("s1", 200, 190, "restarts", "y", 170, 60, 20), h.box("s2", 400, 190, "slow", "y", 170, 60, 20), h.box("s3", 600, 190, "shortcuts", "y", 170, 60, 20)],
        ask: { q: "Which malware locks your files and demands money?", opts: ["Adware", "Ransomware", "Worm"], a: 1, why: "It holds your files to ransom." } }
    ] };
  },

  bully: function (h) {
    return { title: "Cyberbullying and fake news: speak up", scenes: [
      { cap: "Bullying used to stop at the school gate. Now it can follow a child home through the phone: insults, rumours, private photos shared without permission. That is <b>cyberbullying</b>.",
        els: [h.box("p", 400, 180, "hurtful messages", "r", 280, 80, 24), h.txt("t", 400, 280, "again and again, online", "n", 20)] },
      { cap: "<b>Fake news</b> is a made-up story dressed as news. Before believing or sharing, ask: who published it? Do trusted sources say the same?",
        els: [h.box("f", 260, 190, "a shocking post", "y", 220, 70, 22), h.arrow("a", 375, 190, 455, 190, "o", "check"), h.box("s", 560, 190, "trusted source?", "b", 200, 70, 22)] },
      { cap: "If it happens to you, do not stay silent. <b>Keep the evidence</b>, do not reply, and <b>tell your parents or teacher</b>.",
        els: [h.box("s1", 180, 190, "screenshots", "b", 180, 60, 20), h.box("s2", 400, 190, "don't reply", "b", 180, 60, 20), h.box("s3", 620, 190, "tell an adult", "g", 180, 60, 20)] },
      { cap: "Then report it: call the national helpline <b>109</b> or <b>999</b>, block and report the account, and file a <b>General Diary</b> with the police, even online.",
        els: [h.box("n1", 220, 190, "109", "o", 140, 80, 32), h.box("n2", 400, 190, "999", "o", 140, 80, 32), h.box("n3", 600, 190, "GD at police", "o", 190, 80, 22)],
        ask: { q: "What is the first thing to do if you are bullied online?", opts: ["Reply angrily", "Keep evidence and tell an adult", "Delete everything"], a: 1, why: "Evidence and adult help make reporting possible." } }
    ] };
  },

  safe: function (h) {
    return { title: "Strong passwords and two locks (2FA)", scenes: [
      { cap: "A password like <b>rahim2009</b> is a cheap lock: a guessing program opens it in seconds, because names and years are the first things it tries.",
        els: [h.box("w", 400, 170, "rahim2009", "r", 260, 80, 30), h.txt("t", 400, 260, "guessed in seconds", "r", 22)] },
      { cap: "Join unrelated words and add digits and symbols: <b>Megh#Brishti7!Nodi</b>. Long and mixed means years and years of guessing.",
        els: [h.box("w", 400, 170, "Megh#Brishti7!Nodi", "g", 360, 80, 28), h.txt("t", 400, 260, "long + mixed = strong", "g", 22)] },
      { cap: "<b>Two-factor authentication</b> adds a second lock. After the password, a one-time code arrives on <b>your phone</b>.",
        els: [h.box("l1", 220, 190, "1. password", "b", 200, 70, 22), h.arrow("a", 325, 190, 455, 190, "n"), h.box("l2", 560, 190, "2. code on phone", "o", 220, 70, 22)] },
      { cap: "A thief who stole your password still cannot get in without your phone. And the code works only once, for a few minutes. <b>Never share it.</b>",
        els: [h.dot("t", 200, 190, "thief", "r", 40, 16), h.box("l1", 400, 190, "password ✓", "m", 170, 60, 20), h.box("l2", 600, 190, "code ✗", "r", 150, 60, 22)],
        ask: { q: "Someone asks you for the code sent to your phone. You should…", opts: ["Send it", "Never share it"], a: 1, why: "That code is your second lock." } }
    ] };
  },

  addict: function (h) {
    return { title: "Addiction: when fun takes over", scenes: [
      { cap: "A spoon of sugar makes tea sweet. Ten spoons make you ill. Games and social media are the same: fun in small amounts, harmful in large ones.",
        els: [h.box("a", 260, 190, "a little: fun", "g", 220, 80, 24), h.box("b", 540, 190, "too much: harm", "r", 220, 80, 24)] },
      { cap: "<b>Addiction</b> means you cannot stop even when you know it hurts you: missing study, sleep and meals, feeling restless without the phone, waiting for likes.",
        els: [h.box("s1", 200, 190, "no sleep", "r", 160, 60, 20), h.box("s2", 400, 190, "no study", "r", 160, 60, 20), h.box("s3", 600, 190, "restless", "r", 160, 60, 20)] },
      { cap: "These apps are designed to keep you looking, because the longer you stay, the more money they earn from advertisements.",
        els: [h.box("app", 400, 190, "more time = more money for them", "y", 400, 80, 22)] },
      { cap: "The way out: note your screen time, make a timetable with study, outdoor play and family, and use games only as a reward after work is done.",
        els: [h.box("p1", 180, 190, "track time", "g", 170, 60, 20), h.box("p2", 400, 190, "timetable", "g", 170, 60, 20), h.box("p3", 620, 190, "game as reward", "g", 190, 60, 20)],
        ask: { q: "What is a good way to control game time?", opts: ["Play first, study later", "Play only after work is done", "Play all night on holidays"], a: 1, why: "Games become a reward, not a replacement." } }
    ] };
  },

  copy: function (h) {
    return { title: "Copyright, piracy and the right to information", scenes: [
      { cap: "If you plant a mango tree, the mangoes are yours. A book, song or program belongs to its maker in the same way. <b>Copyright</b> protects that right.",
        els: [h.box("m", 260, 190, "maker", "b", 160, 70, 22), h.arrow("a", 345, 190, 455, 190, "g", "owns"), h.box("w", 560, 190, "book · song · app", "g", 220, 70, 20)] },
      { cap: "Copying or selling it without permission is <b>piracy</b>, like taking someone's mangoes. The maker loses the money earned by their work. Software piracy is illegal in Bangladesh.",
        els: [h.box("w", 400, 190, "piracy = stealing work", "r", 320, 80, 24)] },
      { cap: "On the other side, the <b>Right to Information Act 2009</b> says every citizen may ask government offices for information, and they must answer. That keeps them honest.",
        els: [h.box("c", 230, 190, "citizen asks", "b", 190, 70, 22), h.arrow("a", 330, 190, 460, 190, "g", "must answer"), h.box("o", 560, 190, "public office", "g", 190, 70, 22)] },
      { cap: "Only secrets that could harm the country's security, or things like exam questions, may be withheld.",
        els: [h.box("s", 400, 190, "secrets stay secret", "y", 300, 80, 24)],
        ask: { q: "In which year was the Right to Information Act passed?", opts: ["2006", "2009", "2018"], a: 1, why: "Right to Information Act 2009." } }
    ] };
  },

  fix: function (h) {
    return { title: "Troubleshooting: be a detective", scenes: [
      { cap: "When something goes wrong, be a detective: start with the <b>simplest</b> cause, and check one thing at a time.",
        els: [h.box("a", 400, 190, "simplest cause first", "b", 300, 80, 24)] },
      { cap: "Computer won't start? First: is the cable plugged in and the socket on? Only then suspect the power supply.",
        els: [h.box("s1", 170, 190, "cable?", "g", 150, 60, 22), h.arrow("a1", 245, 190, 305, 190, "n"), h.box("s2", 390, 190, "socket?", "g", 150, 60, 22), h.arrow("a2", 465, 190, 525, 190, "n"), h.box("s3", 630, 190, "power supply", "o", 180, 60, 20)] },
      { cap: "Gets hot and switches off? The fan is probably full of dust. Wrong date at every start? The small <b>CMOS battery</b> is tired.",
        els: [h.box("p1", 260, 150, "hot → clean the fan", "b", 280, 60, 20), h.box("p2", 540, 250, "wrong date → CMOS battery", "b", 320, 60, 20)] },
      { cap: "Safety first: switch off and unplug before opening anything, and let an adult or expert do work inside. A shock means the socket is not earthed: call an electrician.",
        els: [h.box("w", 400, 190, "unplug first · ask an adult", "r", 380, 80, 22)],
        ask: { q: "The date resets every time the computer starts. What should be replaced?", opts: ["The mouse", "The CMOS battery", "The monitor"], a: 1, why: "It keeps the clock running while the power is off." } }
    ] };
  }
};
