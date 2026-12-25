/* Shared behaviour: multiple-choice quizzes with instant feedback and a running score. */
(function () {
  function initQuiz(root) {
    var items = root.querySelectorAll('.mcq');
    var score = 0, answered = 0, total = items.length;
    var board = root.querySelector('.score');
    function update() { if (board) board.textContent = 'Score: ' + score + ' / ' + total + (answered < total ? '  (' + (total - answered) + ' left)' : '  (done)'); }
    items.forEach(function (m) {
      var right = m.getAttribute('data-answer');
      m.querySelectorAll('.opts button').forEach(function (b) {
        b.addEventListener('click', function () {
          if (m.classList.contains('done')) return;
          m.classList.add('done'); answered++;
          if (b.getAttribute('data-k') === right) { b.classList.add('right'); score++; }
          else { b.classList.add('wrong'); m.querySelector('[data-k="' + right + '"]').classList.add('right'); }
          update();
        });
      });
    });
    var reset = root.querySelector('[data-reset]');
    if (reset) reset.addEventListener('click', function () {
      items.forEach(function (m) { m.classList.remove('done'); m.querySelectorAll('button').forEach(function (b) { b.classList.remove('right', 'wrong'); }); });
      score = 0; answered = 0; update();
    });
    update();
  }
  document.querySelectorAll('[data-quiz]').forEach(initQuiz);
})();
