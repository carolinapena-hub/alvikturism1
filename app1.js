// Enkel väderhämtning för Alvik via OpenWeather
const apiKey = "DIN_API_KEY"; // <-- byt ut mot egen API-nyckel från https://openweathermap.org/api
const weatherInfo = document.getElementById("weather-info");

async function getWeather() {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=Alvik,SE&units=metric&lang=sv&appid=${apiKey}`
    );
    const data = await response.json();
    weatherInfo.textContent =
      `${data.weather[0].description}, ${data.main.temp.toFixed(1)} °C`;
  } catch (error) {
    weatherInfo.textContent = "Kunde inte hämta vädret just nu.";
  }
}

getWeather();
