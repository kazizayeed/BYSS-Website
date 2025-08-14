
// ===== BYSS Quiz =====
(function(){
  const quizRoot = document.getElementById('quizApp');
  if (!quizRoot) return;

  // Questions (edit to your liking)
  const quiz = [
    {
      q: 'What does BYSS stand for?',
      options: ['Bengali Youth Student Society', 'Bangla Young Scholars & Scientists', 'Bengali Youth Sports Society', 'Bangla Yearly Social Summit'],
      answer: 0,
    },
    {
    q: 'What is the capital of Bangladesh?',
    options: ['Chittagong', 'Dhaka', 'Khulna', 'Sylhet'],
    answer: 1,
    },
    {
    q: 'Which animal is a national symbol of Bangladesh?',
    options: ['Asiatic lion', 'Royal Bengal Tiger', 'Snow leopard', 'Red panda'],
    answer: 1,
    },
    {
    q: 'What is the national flower of Bangladesh?',
    options: ['Lotus', 'Water lily (Shapla)', 'Rose', 'Marigold'],
    answer: 1,
    },
    {
      q: 'Did you have fun??!!',
      options: ['yes...', "YES!!!"],
      answer: 1,
    }
  ];

  // Elements
  const questionEl = document.getElementById('quizQuestion');
  const optionsEl  = document.getElementById('quizOptions');
  const nextBtn    = document.getElementById('quizNext');
  const prevBtn    = document.getElementById('quizPrev');
  const resultWrap = document.getElementById('quizResult');
  const scoreEl    = document.getElementById('quizScore');
  const restartBtn = document.getElementById('quizRestart');
  const progressEl = document.getElementById('quizProgress');
  const barFill    = document.getElementById('quizBarFill');

  let i = 0;            // current question index
  let score = 0;        // number correct
  let picked = null;    // selected option index for current question
  const picks = new Array(quiz.length).fill(null);

  function render(){
    // UI states
    resultWrap.hidden = true;
    nextBtn.hidden = false;
    prevBtn.hidden = false;

    // Bounds
    if (i <= 0) prevBtn.disabled = true; else prevBtn.disabled = false;
    nextBtn.textContent = (i === quiz.length - 1) ? 'Finish' : 'Next';

    // Progress
    progressEl.textContent = `Question ${i+1} of ${quiz.length}`;
    barFill.style.width = `${((i)/quiz.length)*100}%`;

    // Question + options
    const { q, options } = quiz[i];
    questionEl.textContent = q;
    optionsEl.innerHTML = '';

    picked = picks[i]; // restore previous selection if any
    options.forEach((text, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.textContent = text;
      btn.setAttribute('aria-pressed', picked === idx ? 'true' : 'false');
      btn.addEventListener('click', () => select(idx));
      optionsEl.appendChild(btn);
    });

    nextBtn.disabled = (picked === null);
  }

  function select(idx){
    picked = idx;
    picks[i] = idx;
    // update UI pressed state
    optionsEl.querySelectorAll('.quiz-option').forEach((b, j) => {
      b.setAttribute('aria-pressed', j === idx ? 'true' : 'false');
    });
    nextBtn.disabled = false;
  }

  function revealAnswer(){
    const correctIndex = quiz[i].answer;
    optionsEl.querySelectorAll('.quiz-option').forEach((b, j) => {
      b.classList.remove('correct','wrong');
      if (j === correctIndex) b.classList.add('correct');
      if (j === picked && picked !== correctIndex) b.classList.add('wrong');
    });
  }

  function next(){
    if (picked === null) return;
    // score if correct
    if (picked === quiz[i].answer) score++;
    // quick reveal (optional: comment this out to skip reveal)
    revealAnswer();

    // move after a short delay to let colors show
    setTimeout(() => {
      i++;
      if (i >= quiz.length) return finish();
      render();
    }, 250);
  }

  function prev(){
    if (i <= 0) return;
    // If we had previously scored this question as correct, undo it when going back
    // Recompute score from scratch for safety:
    score = 0;
    for (let k = 0; k < quiz.length; k++){
      if (picks[k] === quiz[k].answer) score++;
    }
    i--;
    render();
  }

  function finish(){
    // Finalize progress bar
    barFill.style.width = '100%';
    // Show result
    questionEl.textContent = 'All done!';
    optionsEl.innerHTML = '';
    nextBtn.hidden = true;
    prevBtn.hidden = true;
    resultWrap.hidden = false;
    scoreEl.textContent = `You scored ${score} / ${quiz.length}`;
  }

  function restart(){
    i = 0;
    score = 0;
    picked = null;
    picks.fill(null);
    render();
  }

  // Wire buttons
  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);
  restartBtn.addEventListener('click', restart);

  // Init
  render();
})();
