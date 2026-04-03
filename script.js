// Simple login system
function studentLogin() {
  const user = document.getElementById("studentUser").value;
  const pass = document.getElementById("studentPass").value;

  // Example credentials
  if (user === "student" && pass === "1234") {
    window.location.href = "student.html";
  } else {
    alert("Invalid student login!");
  }
}

function adminLogin() {
  const user = document.getElementById("adminUser").value;
  const pass = document.getElementById("adminPass").value;

  // Example credentials
  if (user === "admin" && pass === "admin123") {
    window.location.href = "admin.html";
  } else {
    alert("Invalid admin login!");
  }
}

// Shared laundry data
let laundryData = JSON.parse(localStorage.getItem("laundryData")) || [];

// Track laundry (Student Portal)
function trackLaundry() {
  const name = document.getElementById("studentName").value;
  const id = document.getElementById("laundryId").value;
  const resultDiv = document.getElementById("trackResult");

  const record = laundryData.find(item => item.name === name && item.id === id);

  if (record) {
    resultDiv.innerHTML = `<p>Status: ${record.status}</p>`;
    if (record.status === "Ready") {
      alert("✅ Your laundry is ready for pickup!");
    }
  } else {
    resultDiv.innerHTML = "<p>No record found.</p>";
  }
}

// Update status (Admin Portal)
function updateStatus() {
  const name = document.getElementById("adminName").value;
  const id = document.getElementById("adminId").value;
  const status = document.getElementById("statusSelect").value;

  let record = laundryData.find(item => item.name === name && item.id === id);

  if (record) {
    record.status = status;
  } else {
    laundryData.push({ name, id, status });
  }

  localStorage.setItem("laundryData", JSON.stringify(laundryData));
  alert("Status updated successfully!");
}
