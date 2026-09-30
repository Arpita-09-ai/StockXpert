function handleLogin() {
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("pass").value.trim();
  if (!email || !pass) {
    alert("Please enter email and password");
    return;
  }
  // Super simple auth for demo
  localStorage.setItem("user", email);
  window.location.href = "dashboard.html";
}
