async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  try {
    const response = await fetch("http://localhost:8080/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (!response.ok) throw new Error("Login failed");

    const data = await response.json();
    const token = data.token;

    // Save token in localStorage
    localStorage.setItem("jwtToken", token);

    alert("✅ Login successful!");

    // Switch UI
    document.getElementById("login-section").style.display = "none";
    document.getElementById("register-section").style.display = "none";
    document.getElementById("employees-section").style.display = "block";

  } catch (error) {
    alert("❌ Invalid username or password");
  }
}
