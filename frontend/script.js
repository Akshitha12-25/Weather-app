let isCelsius = true;
let tempC = 0;
let feelsC = 0;
let isNight = false;

async function getWeather() {
  const city = cityInput.value.trim();
  error.innerText = "";
  weatherBox.classList.add("hidden");
  loader.classList.remove("hidden");

  if (!city) {
    error.innerText = "Enter a city name";
    loader.classList.add("hidden");
    return;
  }

  const res = await fetch(`http://localhost:3000/weather?city=${city}`);
  const data = await res.json();

  if (data.error) {
    error.innerText = data.error;
    loader.classList.add("hidden");
    return;
  }

  tempC = data.temp;
  feelsC = data.feels;

  setIcon(data.weather);

  humidity.innerText = data.humidity;
  wind.innerText = data.wind;
  cityName.innerText =
    data.city.charAt(0).toUpperCase() + data.city.slice(1);

  updateTemp();

  weatherBox.classList.remove("hidden");
  loader.classList.add("hidden");
}

/* Icons */
function setIcon(weather) {
  if (weather === "Mist" || weather === "Haze") {
    weatherIcon.className = "weather-icon fa-solid fa-cloud";
    return;
  }

  const map = {
    Clear: "fa-sun",
    Clouds: "fa-cloud",
    Rain: "fa-cloud-rain",
    Snow: "fa-snowflake"
  };

  weatherIcon.className =
    `weather-icon fa-solid ${map[weather] || "fa-cloud"}`;
}

/* Units */
function toggleUnit() {
  isCelsius = !isCelsius;
  updateTemp();
}

function updateTemp() {
  if (!isCelsius) {
    temp.innerText = `${(tempC * 9/5 + 32).toFixed(1)}°F`;
    feels.innerText =
      `Feels like ${(feelsC * 9/5 + 32).toFixed(1)}°F`;
  } else {
    temp.innerText = `${tempC.toFixed(1)}°C`;
    feels.innerText =
      `Feels like ${feelsC.toFixed(1)}°C`;
  }
}

/* 🌙 Night mode toggle */
function toggleTheme() {
  isNight = !isNight;
  document.body.className = isNight ? "night" : "day";
}
