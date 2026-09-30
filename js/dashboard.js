// ===== Sample price data (same as before) =====
const sampleDates = ["2024-01-01","2024-01-02","2024-01-03","2024-01-04","2024-01-05","2024-01-06","2024-01-07","2024-01-08","2024-01-09","2024-01-10"];
const sampleOpen  = [3500,3520,3510,3550,3580,3600,3590,3615,3640,3660];
const sampleHigh  = [3520,3540,3530,3570,3600,3620,3610,3630,3660,3680];
const sampleLow   = [3480,3500,3490,3520,3560,3580,3570,3600,3620,3640];
const sampleClose = [3510,3530,3520,3565,3595,3610,3605,3625,3655,3675];

// SMA
const sma = sampleClose.map((v,i,a)=>i<5?null:a.slice(i-5,i).reduce((s,x)=>s+x)/5);

// MACD mock
const macd = sampleClose.map((v,i)=>i===0?0:v-sampleClose[i-1]);
const signal = macd.map((v,i)=>i===0?0:v-macd[i-1]);

// ===== Company Snapshot Data (mock) =====
const financialData = {
  "TCS": { eps: 136, pe: 29, mcap: "₹13.7 L Cr", rev: "11% YoY" },
  "INFY": { eps: 59, pe: 23, mcap: "₹6.2 L Cr", rev: "7% YoY" },
  "WIPRO": { eps: 36, pe: 18, mcap: "₹2.4 L Cr", rev: "5% YoY" },
  "RELIANCE": { eps: 100, pe: 27, mcap: "₹17.1 L Cr", rev: "9% YoY" },
};

// ===== Risk Score Calculation =====
function calculateRisk() {
  const volatility = Math.max(...sampleHigh) - Math.min(...sampleLow); // price swing
  const momentum = Math.abs(macd[macd.length - 1]) * 5;
  const smaDeviation = Math.abs(sampleClose[sampleClose.length - 1] - sma[sma.length - 1]);
  let risk = Math.min(100, Math.round((volatility/50) + momentum + smaDeviation/10));
  return risk;
}

// ===== Render speedometer gauge =====
function renderGauge(score) {
  Plotly.newPlot('gauge', [{
    type: "indicator",
    mode: "gauge+number",
    value: score,
    gauge: {
      axis: { range: [0, 100] },
      bar: { color: "var(--accent)" },
      steps: [
        { range: [0,35], color: "rgba(34,197,94,0.5)" },
        { range: [35,70], color: "rgba(234,179,8,0.5)" },
        { range: [70,100], color: "rgba(239,68,68,0.5)" }
      ]
    }
  }], {
    paper_bgcolor: "rgba(0,0,0,0)",
    font: { color: "var(--text)" }
  });

  let label = "Medium Risk 🟠";
  if (score <= 35) label = "Low Risk 🟢";
  if (score >= 70) label = "High Risk 🔴";
  document.getElementById("riskLabel").textContent = label;
}

// ===== Load Company Snapshot =====
function loadSnapshot(symbol) {
  const snap = financialData[symbol] || { eps: "--", pe: "--", mcap: "--", rev: "--" };
  document.getElementById("snapEPS").textContent  = snap.eps;
  document.getElementById("snapPE").textContent   = snap.pe;
  document.getElementById("snapMCap").textContent = snap.mcap;
  document.getElementById("snapRev").textContent  = snap.rev;
}

// ===== Alert System =====
let alertPrice = null;
function setAlert() {
  const v = parseFloat(alertInput.value);
  if (!v) return alert("Enter a price");
  alertPrice = v;
  alertMessage.textContent = "Alert active.";
}
function checkAlert() {
  if (!alertPrice) return;
  const last = sampleClose[sampleClose.length - 1];
  if (last >= alertPrice) alertMessage.textContent = "🚨 Alert: Price target crossed!";
}

// ===== Prediction =====
function updatePrediction() {
  const diff = sampleClose.at(-1) - sampleClose.at(-2);
  prediction.textContent = diff > 0
    ? "Likely to go UP 📈 (bullish trend)"
    : diff < 0
    ? "Likely to go DOWN 📉 (bearish trend)"
    : "Neutral trend";
}

// ===== Load chart =====
function loadChart() {
  const symbol = (stockInput.value || "TCS").toUpperCase();
  stockTitle.textContent = `${symbol} — Demo chart data`;

  Plotly.newPlot("chart", [
    {
      x: sampleDates, open: sampleOpen, high: sampleHigh, low: sampleLow, close: sampleClose,
      type: "candlestick",
      increasing: { line:{color:"#22c55e"} },
      decreasing: { line:{color:"#ef4444"} }
    },
    { x: sampleDates, y: sma, mode:"lines", name:"SMA", line:{color:"#3b82f6"} },
    { x: sampleDates, y: macd, mode:"lines", name:"MACD", line:{color:"#eab308"}, yaxis:"y2" },
    { x: sampleDates, y: signal, mode:"lines", name:"Signal", line:{color:"#a855f7"}, yaxis:"y2" }
  ],
  {
    grid:{rows:2, columns:1, subplots:["xy","xy2"], roworder:"bottom to top"},
    height:420,
    paper_bgcolor:"rgba(0,0,0,0)",
    plot_bgcolor:"rgba(0,0,0,0)",
    font:{color:"var(--text)"}
  });

  // update right panel
  updatePrediction();
  renderGauge(calculateRisk());
  loadSnapshot(symbol);
  checkAlert();
}
