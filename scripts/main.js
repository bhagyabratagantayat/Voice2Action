const API_URL = "https://script.google.com/macros/s/AKfycbxAUqC778-r4HWWPa_VRzICqbPHsY0Ym0IrkKNwSyTM8XuiUKOc0Xrvitcr3kekm5wA/exec";

// Load all complaints
async function loadData() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    const tbody = document.querySelector("#dataTable tbody");
    tbody.innerHTML = "";
    data.reverse().forEach(row => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${row.Timestamp || ""}</td>
        <td>${row.Name || ""}</td>
        <td>${row.Phone || ""}</td>
        <td>${row.Email || ""}</td>
        <td>${row.Problem || ""}</td>
        <td>${row["Problem Dept"] || ""}</td>
        <td>${row["Call Status"] || ""}</td>
      `;
      tbody.appendChild(tr);
    });
  } catch(err) {
    console.error(err);
    alert("Failed to load data");
  }
}

// Submit new complaint
document.getElementById("leadForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = Object.fromEntries(new FormData(e.target).entries());
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    const result = await res.json();
    if(result.result === "Success") {
      alert("✅ Complaint Added Successfully!");
      e.target.reset();
      loadData();
    } else {
      alert("❌ Error: " + (result.message || ""));
    }
  } catch(err) {
    console.error(err);
    alert("❌ Submission failed");
  }
});

// Initial load
loadData();
