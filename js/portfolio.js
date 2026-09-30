// Initialize virtual wallet
function initWallet() {
  let balance = localStorage.getItem("walletBalance");
  if (!balance) {
    let amount = prompt("Choose starting wallet amount:\n1 = ₹1,00,000\n2 = ₹5,00,000\n3 = ₹10,00,000");
    if (amount === "2") balance = 500000;
    else if (amount === "3") balance = 1000000;
    else balance = 100000;
    localStorage.setItem("walletBalance", balance);
  }
  document.getElementById("walletBalance").textContent = "₹" + balance;
}

// Reset wallet + holdings
function resetWallet() {
  if (confirm("Reset wallet to new selection and clear portfolio?")) {
    localStorage.removeItem("walletBalance");
    localStorage.removeItem("portfolio");
    location.reload();
  }
}

// Render portfolio table
function renderPortfolio() {
  const table = document.getElementById("portfolioTable");
  const data = JSON.parse(localStorage.getItem("portfolio") || "[]");

  table.innerHTML = `
    <tr>
      <th>Stock</th>
      <th>Qty</th>
      <th>Avg Price</th>
      <th>Total Value</th>
    </tr>
  `;

  let balance = parseFloat(localStorage.getItem("walletBalance"));

  data.forEach(row => {
    const total = row.qty * row.avgPrice;
    table.innerHTML += `
      <tr>
        <td>${row.symbol}</td>
        <td>${row.qty}</td>
        <td>₹${row.avgPrice}</td>
        <td>₹${total}</td>
      </tr>
    `;
  });

  document.getElementById("walletBalance").textContent = "₹" + balance;
}

// Buy
function buyStock() {
  let symbol = buySymbol.value.toUpperCase();
  let qty = parseInt(buyQty.value);
  let price = parseFloat(buyPrice.value);

  if (!symbol || !qty || !price) return alert("Enter all fields");

  let cost = qty * price;
  let balance = parseFloat(localStorage.getItem("walletBalance"));

  if (cost > balance) return alert("Not enough balance!");

  balance -= cost;
  localStorage.setItem("walletBalance", balance);

  let data = JSON.parse(localStorage.getItem("portfolio") || "[]");
  let row = data.find(r => r.symbol === symbol);

  if (row) {
    let totalQty = row.qty + qty;
    row.avgPrice = ((row.avgPrice * row.qty) + (qty * price)) / totalQty;
    row.qty = totalQty;
  } else {
    data.push({ symbol, qty, avgPrice: price });
  }

  localStorage.setItem("portfolio", JSON.stringify(data));
  renderPortfolio();
}

// Sell
function sellStock() {
  let symbol = sellSymbol.value.toUpperCase();
  let qty = parseInt(sellQty.value);
  let price = parseFloat(sellPrice.value);

  if (!symbol || !qty || !price) return alert("Enter all fields");

  let data = JSON.parse(localStorage.getItem("portfolio") || "[]");
  let row = data.find(r => r.symbol === symbol);

  if (!row || row.qty < qty) return alert("Not enough holdings!");

  let revenue = qty * price;
  let balance = parseFloat(localStorage.getItem("walletBalance"));
  balance += revenue;
  localStorage.setItem("walletBalance", balance);

  row.qty -= qty;
  if (row.qty <= 0) {
    data = data.filter(r => r.symbol !== symbol);
  }

  localStorage.setItem("portfolio", JSON.stringify(data));
  renderPortfolio();
}
