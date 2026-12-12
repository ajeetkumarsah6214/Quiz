/* ---------- Data ---------- */
const QUESTIONS = [
  { q: "Which keyword declares a block-scoped variable in JavaScript?", o: ["var", "let", "define", "int"], a: 1 },
  { q: "Which hook is used to manage state in a React functional component?", o: ["useEffect", "useRef", "useState", "useMemo"], a: 2 },
  { q: "What does JSX stand for?", o: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Execute"], a: 0 },
  { q: "Which method creates a new array from an existing one by transforming each item?", o: ["forEach()", "map()", "push()", "splice()"], a: 1 },
  { q: "Which function runs code repeatedly after a fixed interval?", o: ["setTimeout()", "setInterval()", "requestFrame()", "delay()"], a: 1 }
];

const TOTAL_TIME = 60;

let S = { name: "", i: 0, ans: [], t: TOTAL_TIME, timer: null, screen: "home" };

const board = [
  { n: "Priya Sharma", s: 100 },
  { n: "Rohan Verma", s: 80 },
  { n: "Simran Kaur", s: 80 },
  { n: "Aman Gill", s: 60 },
  { n: "Neha Singh", s: 40 }
];

const $ = id => document.getElementById(id);
const app = $("app");

/* ---------- Home Screen ---------- */
function home() {
  S.screen = "home";
  app.innerHTML = `<div class="card"><h1>Welcome to the Quiz</h1><p class="sub">Test your knowledge with timed multiple choice questions.</p>
<div class="chips"><span class="chip">5 Questions</span><span class="chip">60 Seconds</span><span class="chip">Instant Score</span><span class="chip">Leaderboard</span></div>
<input id="nm" placeholder="Enter your name" value="${S.name}"><button id="go">Start Quiz</button></div>`;

  $("go").onclick = () => {
    S.name = $("nm").value.trim() || "Student";
    start();
  };
}

/* ---------- Timer ---------- */
function start() {
  S.i = 0;
  S.ans = [];
  S.t = TOTAL_TIME;
  clearInterval(S.timer);
  S.timer = setInterval(() => {
    S.t--;
    tick();
    if (S.t <= 0) finish();
  }, 1000);
  quiz();
}

function tick() {
  const e = $("tm");
  if (e) {
    e.textContent = fmt(S.t);
    e.className = "timer" + (S.t <= 10 ? " low" : "");
  }
}

const fmt = t => String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0");

/* ---------- Quiz Screen ---------- */
function quiz() {
  S.screen = "quiz";
  const q = QUESTIONS[S.i];

  app.innerHTML = `<div class="card"><div class="top"><b>Question ${S.i + 1} of ${QUESTIONS.length}</b><div id="tm" class="timer">${fmt(S.t)}</div></div>
<div class="bar"><div style="width:${(S.i / QUESTIONS.length) * 100}%"></div></div><div class="q">${q.q}</div>
${q.o.map((o, k) => `<button class="opt ${S.ans[S.i] === k ? "sel" : ""}" data-k="${k}">${String.fromCharCode(65 + k)}. ${o}</button>`).join("")}
<div style="text-align:right;margin-top:12px"><button id="nx">${S.i === QUESTIONS.length - 1 ? "Submit" : "Next"}</button></div></div>`;

  document.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    S.ans[S.i] = +b.dataset.k;
    quiz();
  });

  $("nx").onclick = () => {
    S.i === QUESTIONS.length - 1 ? finish() : (S.i++, quiz());
  };
}

/* ---------- Scoring ---------- */
function finish() {
  clearInterval(S.timer);
  const c = QUESTIONS.filter((q, k) => S.ans[k] === q.a).length;
  S.c = c;
  S.score = c * 20;
  board.push({ n: S.name, s: S.score, me: 1 });
  board.sort((a, b) => b.s - a.s);
  result();
}

/* ---------- Result Screen ---------- */
function result() {
  S.screen = "result";
  const p = S.score;

  app.innerHTML = `<div class="card" style="text-align:center"><h1>Quiz Completed!</h1><p class="sub">Well done, ${S.name}</p>
<div class="ring" style="background:conic-gradient(var(--teal) ${p * 3.6}deg,#E3E8F0 0)"><div style="background:#fff;width:130px;height:130px;border-radius:50%;display:flex;align-items:center;justify-content:center">${p}%</div></div>
<div class="stats"><div class="stat"><b>${S.c}</b>Correct</div><div class="stat"><b>${QUESTIONS.length - S.c}</b>Wrong</div><div class="stat"><b>${S.score}</b>Score</div><div class="stat"><b>${fmt(TOTAL_TIME - Math.max(S.t, 0))}</b>Time Taken</div></div>
<button id="lb">View Leaderboard</button> <button class="alt" id="rt">Try Again</button></div>`;

  $("lb").onclick = lead;
  $("rt").onclick = home;
}

/* ---------- Leaderboard Screen ---------- */
function lead() {
  S.screen = "lead";

  app.innerHTML = `<div class="card"><h1>Leaderboard</h1><p class="sub">Top performers ranked by score</p>
<table><tr><th>Rank</th><th>Name</th><th>Score</th></tr>${board.map((r, k) => `<tr class="${r.me ? "me" : ""}"><td class="rank">#${k + 1}</td><td>${r.n}</td><td>${r.s}</td></tr>`).join("")}</table>
<div style="margin-top:20px"><button class="alt" id="hm">Back to Home</button></div></div>`;

  $("hm").onclick = home;
}

/* ---------- Start App ---------- */
home();
