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
  const km = parseFloat(slider.value);

  if (isNaN(liters) || liters <= 0 || km <= 0) {
    result.textContent = "Enter the liters and move the slider above 0 km.";
    return;
  }

  const consumption = (liters / km) * 100;
  result.textContent = "Fuel consumption: " + consumption.toFixed(2) + " L/100 km";
});