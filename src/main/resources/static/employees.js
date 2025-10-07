async function fetchEmployees() {
  const token = localStorage.getItem("jwtToken");

  if (!token) {
    alert("⚠️ Please login first!");
    return;
  }

  try {
    const response = await fetch("http://localhost:8080/api/employees", {
      method: "GET",
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    if (!response.ok) throw new Error("Failed to fetch employees");

    const employees = await response.json();

    const list = document.getElementById("employee-list");
    list.innerHTML = ""; // clear old list

    employees.forEach(emp => {
      const li = document.createElement("li");
      li.textContent = `${emp.firstName} ${emp.lastName} - ${emp.department}`;
      list.appendChild(li);
    });

  } catch (error) {
    alert("❌ Error fetching employees");
  }
}
