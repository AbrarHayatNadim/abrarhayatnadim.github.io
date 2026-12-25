/* SSC Chapter 5: one short interactive video per topic, explained in everyday words. */
window.VIDEOS = {

  mm: function (h) {
    return { title: "Multimedia: many media at once", scenes: [
      { cap: "A page of plain text tells a story with only one medium: words.",
        els: [h.box("t", 400, 190, "text only", "m", 220, 120, 26)] },
      { cap: "Add pictures, a voice, music and moving drawings, and the same story becomes easier to understand and enjoy. Many media together is <b>multimedia</b>.",
        els: [h.box("t", 400, 190, "story", "o", 160, 90, 26), h.box("a", 170, 110, "text", "b", 120, 50, 20), h.box("b", 630, 110, "pictures", "b", 130, 50, 20), h.box("c", 170, 280, "sound", "b", 120, 50, 20), h.box("d", 630, 280, "video", "b", 120, 50, 20),
          h.arrow("l1", 230, 120, 318, 168, "n"), h.arrow("l2", 565, 120, 482, 168, "n"), h.arrow("l3", 230, 270, 318, 212, "n"), h.arrow("l4", 570, 270, 482, 212, "n")] },
      { cap: "When you can also click, choose and answer, like in a learning game, it is <b>interactive multimedia</b>.",
        els: [h.box("t", 400, 190, "you click, it responds", "g", 320, 90, 24)],
        ask: { q: "A video lesson with speech, pictures and animation is…", opts: ["single medium", "multimedia"], a: 1, why: "It combines several media." } }
    ] };
  },

  media: function (h) {
    var m = [["text", "b"], ["graphics", "o"], ["sound", "g"], ["video", "r"], ["animation", "y"], ["interaction", "b"]];
    var all = function (on) { return m.map(function (x, i) { return h.box("m" + i, 160 + (i % 3) * 240, 140 + Math.floor(i / 3) * 110, x[0], i < on ? x[1] : "m", 190, 70, 22); }); };
    return { title: "The six ingredients of multimedia", scenes: [
      { cap: "Multimedia is like a recipe with six ingredients. The first three: <b>text</b>, <b>graphics</b> (pictures and drawings) and <b>sound</b>.",
        els: all(3) },
      { cap: "Then <b>video</b> (moving pictures from a camera), <b>animation</b> (drawings made to move) and <b>interaction</b>, where the user takes part.",
        els: all(6),
        ask: { q: "Drawings made to look as if they move are called…", opts: ["video", "animation", "text"], a: 1, why: "Video comes from a camera; animation is drawn." } }
    ] };
  },

  use: function (h) {
    var u = ["education", "publishing", "entertainment", "advertising", "games", "cartoons"];
    return { title: "Where multimedia is used", scenes: [
      { cap: "In class, an animation of the heart beating teaches more than a page of text. That is multimedia in <b>education</b>.",
        els: [h.box("e", 400, 190, "education", "g", 240, 90, 26)] },
      { cap: "It is everywhere: digital books, films, TV adverts, computer games and cartoons.",
        els: u.map(function (t, i) { return h.box("u" + i, 160 + (i % 3) * 240, 140 + Math.floor(i / 3) * 110, t, i === 0 ? "g" : "b", 190, 66, 20); }) },
      { cap: "The people who make it are <b>multimedia developers</b>. It is a growing career, using programs such as Photoshop, Premiere and Maya.",
        els: [h.box("d", 400, 190, "multimedia developer", "o", 320, 90, 24)],
        ask: { q: "An animated TV advertisement is an example of multimedia in…", opts: ["advertising", "accounting"], a: 0, why: "Adverts use pictures, sound and motion together." } }
    ] };
  },

  ppt: function (h) {
    var slides = function (n) { var e = []; for (var i = 0; i < n; i++) e.push(h.box("s" + i, 160 + i * 160, 190, "slide " + (i + 1), i === n - 1 ? "o" : "b", 140, 100, 20)); return e; };
    return { title: "Presentation software: picture cards for a talk", scenes: [
      { cap: "When you give a talk, big picture cards help people follow. On a computer these cards are called <b>slides</b>.",
        els: slides(1) },
      { cap: "You show them one by one while you speak. Software that makes them is <b>presentation software</b>, such as PowerPoint or Google Slides.",
        els: slides(4) },
      { cap: "A printed copy for the audience is a <b>handout</b>. Each slide's arrangement of title and boxes is its <b>layout</b>.",
        els: [h.box("h", 260, 190, "handout", "g", 180, 120, 24), h.box("l", 540, 190, "layout", "y", 180, 120, 24)],
        ask: { q: "Each page of a presentation is called a…", opts: ["slide", "cell", "layer"], a: 0, why: "Slides are shown one after another." } }
    ] };
  },

  slides: function (h) {
    return { title: "Making and showing slides", scenes: [
      { cap: "Open PowerPoint. The first slide has two boxes: click 'add title' and type, then click 'add subtitle'.",
        els: [h.box("sl", 400, 190, "", "n", 420, 250), h.box("t", 400, 150, "My Country", "b", 300, 60, 28), h.box("st", 400, 230, "by Rina, Class 9", "m", 260, 44, 18)] },
      { cap: "Press <b>Ctrl + M</b> for a new slide. Small copies of every slide appear on the left, called thumbnails.",
        els: [h.box("th1", 90, 130, "1", "b", 80, 56, 18), h.box("th2", 90, 200, "2", "o", 80, 56, 18), h.box("sl", 450, 190, "", "n", 420, 250), h.box("t", 450, 120, "Our rivers", "b", 300, 56, 26)] },
      { cap: "Save it, then press <b>F5</b> to show it full screen. Arrow keys move forward and back; <b>Esc</b> ends the show.",
        els: [h.box("sl", 400, 190, "F5 → full screen", "d", 520, 260, 30)],
        ask: { q: "Which key starts the slide show from the beginning?", opts: ["F5", "Ctrl + M", "Esc"], a: 0, why: "Shift + F5 starts from the current slide." } }
    ] };
  },

  effects: function (h) {
    return { title: "Transitions and animations", scenes: [
      { cap: "A <b>transition</b> is how one slide changes into the next, like turning a page or a curtain opening.",
        els: [h.box("a", 280, 190, "slide 1", "b", 200, 140, 24), h.box("b", 520, 190, "slide 2", "o", 200, 140, 24), h.arrow("x", 385, 190, 415, 190, "n")] },
      { cap: "Now slide 2 slides in and covers slide 1. Choose effects in the Transitions tab, and 'Apply to All' if you like.",
        els: [h.box("a", 280, 190, "slide 1", "m", 200, 140, 24), h.box("b", 300, 190, "slide 2", "o", 200, 140, 24)] },
      { cap: "An <b>animation</b> is how one thing on a slide arrives: a title flying in, a picture fading in. Use Custom Animation, then Add Effect.",
        els: [h.box("sl", 400, 190, "", "n", 420, 250), h.box("t", 400, 130, "Padma Bridge", "b", 260, 56, 24), { id: "p", k: "box", x: 400, y: 230, w: 180, h: 90, c: "y", t: "picture", s: 20, o: .5 }] },
      { cap: "Backgrounds, pictures, sound and video can be added too. But keep it simple: too many effects distract from your message.",
        els: [h.box("w", 400, 190, "effects should help, not distract", "r", 420, 80, 22)],
        ask: { q: "A title flying into a slide is…", opts: ["a transition", "an animation"], a: 1, why: "Animation is for objects inside a slide." } }
    ] };
  },

  graphics: function (h) {
    var grid = function (n, sz) { var e = []; var cols = ["b", "b", "y", "b", "r", "r", "g", "g", "g"]; for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) e.push(h.box("p" + i + "_" + j, 400 - (n - 1) * sz / 2 + i * sz, 190 - (n - 1) * sz / 2 + j * sz, "", cols[(i * 7 + j * 3) % 9], sz - 2, sz - 2)); return e; };
    return { title: "Graphics: pictures made of pixels", scenes: [
      { cap: "Look very closely at a digital photo and you will see it is a mosaic of tiny coloured squares, called <b>pixels</b>.",
        els: grid(6, 40) },
      { cap: "<b>Resolution</b> is how many pixels fit in one inch. More pixels, smoother picture. At 100 pixels per inch, one square inch holds 100 × 100 = 10,000 pixels.",
        els: [h.box("a", 260, 190, "few pixels: blocky", "r", 240, 80, 20), h.box("b", 540, 190, "many pixels: smooth", "g", 240, 80, 20)] },
      { cap: "Screens mix <b>RGB</b> light: red, green, blue. Printers mix <b>CMYK</b> ink: cyan, magenta, yellow, black. <b>Photoshop</b> is the popular tool for editing these pictures.",
        els: [h.dot("r", 180, 160, "R", "r", 34, 20), h.dot("g", 250, 160, "G", "g", 34, 20), h.dot("b", 320, 160, "B", "b", 34, 20), h.txt("s", 250, 230, "screen", "n", 18),
          h.dot("c", 480, 160, "C", "b", 30, 18), h.dot("m", 545, 160, "M", "r", 30, 18), h.dot("y", 610, 160, "Y", "y", 30, 18), h.dot("k", 675, 160, "K", "d", 30, 18), h.txt("p", 575, 230, "print", "n", 18)],
        ask: { q: "Which colour mode should you choose for a poster to be printed?", opts: ["RGB", "CMYK"], a: 1, why: "Printers use cyan, magenta, yellow and black ink." } }
    ] };
  },

  select: function (h) {
    return { title: "Selecting: building a fence", scenes: [
      { cap: "Before changing part of a picture, build a fence around it. The <b>marquee</b> tool makes rectangle or oval fences; hold Shift for a perfect square or circle.",
        els: [h.box("pic", 400, 190, "", "y", 420, 260), { id: "sel", k: "box", x: 330, y: 170, w: 140, h: 140, c: "b", t: "selection", s: 16, o: .8 }] },
      { cap: "The <b>lasso</b> draws a free-hand fence around odd shapes, like a flower.",
        els: [h.box("pic", 400, 190, "", "y", 420, 260), h.dot("fl", 470, 190, "flower", "r", 60, 18), { id: "sel", k: "dot", x: 470, y: 190, r: 74, c: "b", o: .35 }] },
      { cap: "Now fill it with colour: <b>Alt + Backspace</b> uses the foreground colour. <b>Stroke</b> draws a border around it.",
        els: [h.box("pic", 400, 190, "", "y", 420, 260), h.box("sel", 330, 170, "filled", "r", 140, 140, 20)] },
      { cap: "<b>Feather</b> softens the edge, so it fades gently instead of a hard line. The <b>Move</b> tool drags the selection anywhere.",
        els: [h.box("pic", 400, 190, "", "y", 420, 260), { id: "sel", k: "dot", x: 480, y: 190, r: 70, c: "r", t: "soft edge", s: 16, o: .55 }],
        ask: { q: "To draw a perfect circle with the elliptical marquee, hold…", opts: ["Shift", "Ctrl", "Esc"], a: 0, why: "Shift keeps width and height equal." } }
    ] };
  },

  layers: function (h) {
    return { title: "Layers: clear sheets stacked up", scenes: [
      { cap: "Picture three sheets of clear plastic. On the bottom one, a sky; on the next, a sun; on the top, some words.",
        els: [h.box("l3", 300, 270, "sky", "b", 260, 70, 22), h.box("l2", 400, 190, "sun", "y", 260, 70, 22), h.box("l1", 500, 110, "text", "n", 260, 70, 22)] },
      { cap: "Stack them, and you see one picture. But each sheet is separate: you can draw on the sun sheet without touching the sky.",
        els: [h.box("l3", 400, 190, "sky", "b", 300, 180, 22), h.dot("l2", 470, 160, "sun", "y", 40, 18), h.txt("l1", 400, 250, "My School", "n", 26, null, 800)] },
      { cap: "Click the <b>eye</b> to hide a layer. Lower its <b>opacity</b> to make it see-through.",
        els: [h.box("l3", 400, 190, "sky", "b", 300, 180, 22), { id: "l2", k: "dot", x: 470, y: 160, r: 40, c: "y", t: "sun 40%", s: 14, o: .4 }, h.txt("l1", 400, 250, "My School", "n", 26, null, 800)] },
      { cap: "When finished, <b>Merge</b> or <b>Flatten</b> joins the layers into one, making the file smaller for printing.",
        els: [h.box("l3", 400, 190, "one flat picture", "g", 300, 180, 24)],
        ask: { q: "Which icon hides a layer?", opts: ["the eye", "the lock", "the brush"], a: 0, why: "Click it again to show the layer." } }
    ] };
  },

  edit: function (h) {
    return { title: "Editing photos: crop, erase, blend, brighten", scenes: [
      { cap: "A scanned photo is tilted with messy edges. The <b>Crop</b> tool keeps only the part inside your box and cuts the rest.",
        els: [h.box("pic", 400, 190, "photo", "m", 380, 250, 24), { id: "cr", k: "box", x: 400, y: 190, w: 260, h: 170, c: "o", o: .5 }] },
      { cap: "After cropping, only the good part remains. The <b>Eraser</b> can rub out a stain or spot.",
        els: [h.box("pic", 400, 190, "cropped photo", "b", 260, 170, 22)] },
      { cap: "The <b>Gradient</b> tool fills an area with a smooth blend from one colour to another: linear, radial, angle, reflected or diamond.",
        els: [0, 1, 2, 3, 4, 5, 6].map(function (i) { return h.box("g" + i, 220 + i * 60, 190, "", ["b", "b", "b", "g", "g", "y", "y"][i], 60, 120); }) },
      { cap: "A dark photo? Image, Adjustments, <b>Brightness/Contrast</b>. Slide right to brighten, and watch the preview.",
        els: [h.box("a", 260, 190, "dark", "d", 200, 140, 24), h.arrow("x", 370, 190, 430, 190, "o"), h.box("b", 540, 190, "bright", "y", 200, 140, 24)],
        ask: { q: "Which tool cuts away the unwanted edges of a photo?", opts: ["Crop", "Gradient", "Lasso"], a: 0, why: "Crop keeps only what is inside the box." } }
    ] };
  },

  ai: function (h) {
    return { title: "Illustrator: drawings that never go blurry", scenes: [
      { cap: "Enlarge a Photoshop picture too much and you see the pixel squares. That is <b>raster</b> graphics.",
        els: [h.box("r", 260, 190, "raster: pixels", "r", 240, 120, 22), h.txt("t", 260, 290, "blocky when enlarged", "r", 18)] },
      { cap: "Illustrator draws with lines and curves described by maths, called <b>vector</b> graphics. A logo stays sharp on a visiting card and on a giant billboard.",
        els: [h.box("r", 260, 190, "raster: pixels", "m", 240, 120, 22), h.box("v", 560, 190, "vector: paths", "g", 260, 140, 24), h.txt("t", 560, 300, "sharp at any size", "g", 18)] },
      { cap: "The <b>Pen</b> tool clicks <b>anchor points</b> to make straight lines, or drags to make curves. Move an anchor point and the shape changes.",
        els: [h.dot("a1", 200, 260, "", "o", 10), h.dot("a2", 330, 130, "", "o", 10), h.dot("a3", 470, 260, "", "o", 10), h.dot("a4", 600, 130, "", "o", 10),
          h.line("p1", 200, 260, 330, 130, "b"), h.line("p2", 330, 130, 470, 260, "b"), h.line("p3", 470, 260, 600, 130, "b"), h.txt("t", 400, 330, "anchor points joined by a path", "n", 18)] },
      { cap: "Every shape has a <b>fill</b>, the inside colour, and a <b>stroke</b>, the border. Text can even follow a circle, perfect for a school monogram.",
        els: [{ id: "ring", k: "dot", x: 400, y: 190, r: 94, c: "b" }, h.dot("c", 400, 190, "fill", "y", 80, 22), h.txt("t", 400, 320, "fill inside · stroke around", "n", 18)],
        ask: { q: "Why is a logo best drawn in Illustrator?", opts: ["It has more colours", "Vector paths stay sharp at any size", "It is free"], a: 1, why: "Vector graphics never become pixelated." } }
    ] };
  }
};
