const form = document.getElementById("service-form");
const tableBody = document.getElementById("service-table");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const date = document.getElementById("date").value;
  const odometer = document.getElementById("odometer").value;
  const type = document.getElementById("type").value;
  const notes = document.getElementById("notes").value.trim();

  if (date === "" || odometer === "" || type === "") {
    alert("Please fill in date, odometer and service type.");
    return;
  }

  const row = document.createElement("tr");
  row.innerHTML = "<td>" + date + "</td><td>" + odometer +
                  "</td><td>" + type + "</td><td>" + notes + "</td>";
  tableBody.appendChild(row);

  form.reset();
});