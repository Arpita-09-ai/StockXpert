const quiz = [
  { q:"What does a stock represent?",
    a:["A company loan", "Ownership in a company", "Employee bonus", "Inventory"],
    c:1 },
  { q:"What causes stock prices to rise?",
    a:["High supply", "High demand", "No investors", "Low EPS"],
    c:1 },
  { q:"What does SMA indicate?",
    a:["Rate of inflation", "Price stability & trend", "Tax change", "Govt policy"],
    c:1 },
  { q:"MACD is mainly used to study:",
    a:["Momentum & trend reversal", "Bond market", "Inflation", "Dividends"],
    c:0 },
  { q:"Which is safer?",
    a:["One stock", "10 diversified stocks", "Crypto", "No difference"],
    c:1 },
  { q:"Higher returns usually mean:",
    a:["Lower risk", "Higher risk", "Zero risk", "No relation"],
    c:1 },
  { q:"PE Ratio compares price with:",
    a:["Revenue", "Earnings", "Demand", "Trading volume"],
    c:1 },
  { q:"Revenue growth indicates:",
    a:["Company performs better over time", "Share split", "Tax rate", "Bonus issue"],
    c:0 },
  { q:"Holding 3 stocks from different sectors is called:",
    a:["Day trading", "Diversification", "Short selling", "Intraday"],
    c:1 },
  { q:"Portfolio value increases when:",
    a:["You panic sell", "Stock value rises", "Trading stops", "There is inflation"],
    c:1 },
];

let index = 0;
let score = 0;

function loadBestScore() {
  const best = localStorage.getItem("bestScore");
  document.getElementById("bestScore").textContent = best ? best : 0;
}

function startQuiz() {
  index = 0;
  score = 0;
  document.getElementById("quizBox").innerHTML = "";
  ask();
}

function ask() {
  const q = quiz[index];
  document.getElementById("quizBox").innerHTML = `
    <p style="font-size:1.05rem; font-weight:bold; margin-bottom:8px;">${index+1}. ${q.q}</p>
    ${q.a.map((x,i)=>`<button class="btn btn-ghost" style="display:block; width:100%; margin:4px 0;" onclick="check(${i})">${x}</button>`).join("")}
  `;
}

function check(choice) {
  if (choice === quiz[index].c) score++;
  index++;
  if (index < quiz.length) ask();
  else finish();
}

function finish() {
  quizBox.innerHTML = `
    <h3>Quiz finished!</h3>
    <p>Your Score: <b>${score}</b> / 10</p>
    <button class="btn btn-primary" style="margin-top:6px;" onclick="startQuiz()">Restart Quiz</button>
  `;
  const best = localStorage.getItem("bestScore") || 0;
  if (score > best) localStorage.setItem("bestScore", score);
  loadBestScore();
}
