// Apply saved theme or default
function highlight(page) {
  const id = "nav-" + page;
  const el = document.getElementById(id);
  if (el) el.classList.add("active");
}

function applyTheme() {
  const saved = localStorage.getItem("theme") || "dark";
  document.body.className = `page theme-${saved}`;
  const selector = document.getElementById("themeSelect");
  if (selector) selector.value = saved;
}

// Handle theme change from sidebar
function changeTheme(value) {
  localStorage.setItem("theme", value);
  applyTheme();
}

// Protect inner pages (except login)
function requireAuth() {
  const user = localStorage.getItem("user");
  if (!user) {
    window.location.href = "index.html";
  } else {
    const u = document.getElementById("currentUser");
    if (u) u.textContent = user;
  }
}

// Logout helper
function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

// Call this in <body onload="">
applyTheme();
