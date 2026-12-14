const slider = document.getElementById("distance-slider");
const sliderValue = document.getElementById("distance-value");
const fuelForm = document.getElementById("fuel-form");
const result = document.getElementById("fuel-result");

slider.addEventListener("input", function () {
  sliderValue.textContent = slider.value;
});

fuelForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const liters = parseFloat(document.getElementById("liters").value);
  const odometer = parseFloat(document.getElementById("odometer").value);
  const km = parseFloat(slider.value);

  if (isNaN(liters) || isNaN(odometer) || liters <= 0 || km <= 0) {
    result.className = "message error";
    result.textContent = "Enter the liters and your odometer, and move the slider above 0 km.";
    return;
  }

  const consumption = (liters / km) * 100;
  const newOdometer = odometer + km;

  result.className = "message success";
  result.innerHTML = "Fuel consumption: " + consumption.toFixed(2) + " L/100 km<br>" +
                     "Odometer after this trip: " + newOdometer + " km";
});