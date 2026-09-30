// Reuse same date axis
const cmpDates = ["2024-01-01","2024-01-02","2024-01-03","2024-01-04","2024-01-05","2024-01-06","2024-01-07","2024-01-08","2024-01-09","2024-01-10"];

// Mock price data per stock (close prices)
const cmpData = {
  "TCS":     [3510,3530,3520,3565,3595,3610,3605,3625,3655,3675],
  "INFY":    [1500,1512,1508,1520,1535,1540,1536,1545,1558,1565],
  "WIPRO":   [380, 382, 381, 385, 388, 390, 389, 392, 395, 398],
  "RELIANCE":[2400,2415,2420,2435,2450,2462,2458,2470,2488,2500],
};

// Helper: convert to indexed (start at 100)
function toIndexed(arr) {
  const base = arr[0];
  return arr.map(v => (v / base) * 100);
}

// Helper: calculate % growth
function growthPercent(arr) {
  const start = arr[0];
  const end = arr[arr.length - 1];
  return ((end - start) / start) * 100;
}

function renderComparison() {
  const s1 = document.getElementById("s1").value;
  const s2 = document.getElementById("s2").value;
  const s3 = document.getElementById("s3").value;
  const s4 = document.getElementById("s4").value;

  const selected = [s1, s2, s3, s4].filter(x => x);

  if (selected.length < 2) {
    alert("Select at least two stocks for comparison.");
    return;
  }

  // LINE CHART DATA
  const lineTraces = selected.map(sym => ({
    x: cmpDates,
    y: toIndexed(cmpData[sym]),
    mode: "lines",
    name: sym
  }));

  Plotly.newPlot("lineChart", lineTraces, {
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    font: { color: "var(--text)" },
    height: 360,
    margin: { t: 20, r: 20, b: 40, l: 40 },
    yaxis: { title: "Indexed (Base = 100)" },
    xaxis: { title: "Date" }
  }, { displaylogo: false, responsive: true });

  // BAR CHART DATA
  const bars = selected.map(sym => ({
    x: [sym],
    y: [growthPercent(cmpData[sym]).toFixed(2)],
    type: "bar",
    name: sym
  }));

  Plotly.newPlot("barChart", bars, {
    barmode: "group",
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    font: { color: "var(--text)" },
    height: 300,
    margin: { t: 20, r: 20, b: 40, l: 40 },
    yaxis: { title: "Growth % over period" }
  }, { displaylogo: false, responsive: true });
}
