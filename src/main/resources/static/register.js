async function register() {
  const username = document.getElementById("reg-username").value;
  const password = document.getElementById("reg-password").value;

  try {
    const response = await fetch("http://localhost:8080/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (!response.ok) throw new Error("Registration failed");

    alert("✅ User registered successfully! Please login.");
    document.getElementById("reg-username").value = "";
    document.getElementById("reg-password").value = "";
  } catch (error) {
    alert("❌ Error registering user");
  }
}
