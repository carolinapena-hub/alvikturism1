// Enkel "fejkväder" för test
const weatherInfo = document.getElementById("weather-info");

function fakeWeather() {
  const exempel = [
    "Soligt, 22 °C",
    "Halvklart, 18 °C",
    "Regn, 14 °C",
    "Molnigt, 16 °C",
    "Snöfall, -1 °C"
  ];
  const slump = exempel[Math.floor(Math.random() * exempel.length)];
  weatherInfo.textContent = slump;
}

fakeWeather();


