// Dark GK Quiz — 10 MCQ
const questions = [
  {q: "Which planet is known as the Red Planet?", options: ["Venus","Mars","Jupiter","Saturn"], answer:1},
  {q: "Who wrote the play 'Romeo and Juliet'?", options: ["Charles Dickens","William Shakespeare","Jane Austen","Mark Twain"], answer:1},
  {q: "The Great Barrier Reef is located in which country?", options: ["South Africa","Australia","USA","India"], answer:1},
  {q: "What is the capital city of Japan?", options: ["Tokyo","Seoul","Beijing","Bangkok"], answer:0},
  {q: "Who painted the Mona Lisa?", options: ["Vincent van Gogh","Leonardo da Vinci","Pablo Picasso","Claude Monet"], answer:1},
  {q: "Which gas do plants primarily absorb from the air?", options: ["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"], answer:2},
  {q: "What is the largest mammal in the world?", options: ["African Elephant","Blue Whale","Giraffe","Hippopotamus"], answer:1},
  {q: "Which element has the chemical symbol 'O'?", options: ["Gold","Oxygen","Osmium","Zinc"], answer:1},
  {q: "Who is known as the 'Father of Computers'?", options: ["Alan Turing","Charles Babbage","Bill Gates","Steve Jobs"], answer:1},
  {q: "Which country hosted the 2016 Summer Olympics?", options: ["China","Brazil","United Kingdom","Russia"], answer:1}
];

// Shuffle to make each run a little different (non-destructive copy)
let quiz = shuffleArray(questions.map(q=> ({...q}))).slice(0,10);
let currentIndex = 0; let score = 0; let answered = false;

const el = {
  question: document.getElementById('question'),
  options: document.getElementById('options'),
  nextBtn: document.getElementById('next-btn'),
  restartBtn: document.getElementById('restart-btn'),
  current: document.getElementById('current'),
  total: document.getElementById('total'),
  result: document.getElementById('result'),
  scoreEl: document.getElementById('score'),
  scoreTotal: document.getElementById('score-total'),
  performance: document.getElementById('performance'),
  shareBtn: document.getElementById('share-btn')
};

el.total.textContent = quiz.length;

function render(){
  const q = quiz[currentIndex];
  el.current.textContent = currentIndex+1;
  el.question.textContent = q.q;

  el.options.innerHTML = '';
  q.options.forEach((opt, i) =>{
    const li = document.createElement('li');
    li.setAttribute('role','button');
    li.setAttribute('tabindex','0');
    li.setAttribute('aria-checked','false');
    li.textContent = opt;
    li.addEventListener('click', ()=> selectOption(li, i));
    li.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') selectOption(li, i); });
    el.options.appendChild(li);
  });

  answered = false;
  el.nextBtn.disabled = true;
}

function selectOption(li, idx){
  if(answered) return;
  answered = true;
  const q = quiz[currentIndex];
  const items = Array.from(el.options.children);

  items.forEach((item, i)=>{
    item.setAttribute('aria-checked','false');
    item.classList.remove('correct','wrong');
  });

  li.setAttribute('aria-checked','true');

  if(idx === q.answer){
    li.classList.add('correct'); score++;
  } else {
    li.classList.add('wrong');
    // show correct one
    const correctEl = items[q.answer];
    if(correctEl) correctEl.classList.add('correct');
  }

  el.nextBtn.disabled = false;
}

el.nextBtn.addEventListener('click', ()=>{
  if(currentIndex < quiz.length - 1){
    currentIndex++; render();
  } else {
    showResult();
  }
});

el.restartBtn.addEventListener('click', ()=>{
  resetQuiz();
});

el.shareBtn.addEventListener('click', ()=>{
  const text = `I scored ${score}/${quiz.length} on this GK quiz!`;
  navigator.clipboard?.writeText(text).then(()=>{
    el.shareBtn.textContent = 'Copied!';
    setTimeout(()=> el.shareBtn.textContent = 'Copy result', 1500);
  });
});

function showResult(){
  document.getElementById('quiz-box').querySelectorAll('.controls, #question-area, .options').forEach(n => n.hidden = true);
  el.result.hidden = false; el.scoreEl.textContent = score; el.scoreTotal.textContent = quiz.length;
  el.performance.textContent = performanceText(score, quiz.length);
  el.restartBtn.hidden = false;
}

function resetQuiz(){
  quiz = shuffleArray(questions.map(q=> ({...q}))).slice(0,10);
  currentIndex=0; score=0;
  el.result.hidden = true; el.restartBtn.hidden = true;
  document.getElementById('quiz-box').querySelectorAll('.controls, #question-area, .options').forEach(n => n.hidden = false);
  el.nextBtn.disabled = true;
  render();
}

function performanceText(score, total){
  const pct = Math.round((score/total)*100);
  if(pct === 100) return 'Perfect — GK master!';
  if(pct >= 80) return 'Excellent!';
  if(pct >= 50) return 'Good — room to improve.';
  return 'Keep learning — you got this!';
}

function shuffleArray(a){
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

// init
render();

// Accessibility: allow keyboard nav between options using arrow keys
el.options.addEventListener('keydown', (e)=>{
  const items = Array.from(el.options.children);
  const focused = document.activeElement;
  const idx = items.indexOf(focused);
  if(e.key === 'ArrowDown'){
    e.preventDefault(); const next = items[(idx+1) % items.length]; next?.focus();
  }
  if(e.key === 'ArrowUp'){
    e.preventDefault(); const prev = items[(idx-1 + items.length) % items.length]; prev?.focus();
  }
});
