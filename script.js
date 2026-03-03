const apiKey = "YOUR_API_KEY_HERE"; // Replace with your OpenWeatherMap API key

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeatherByCity(city);
  }
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

// Auto detect location on load
window.onload = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      getWeatherByCoords(
        position.coords.latitude,
        position.coords.longitude
      );
    });
  }
};

function getWeatherByCity(city) {
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => updateUI(data));
}

function getWeatherByCoords(lat, lon) {
  fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => updateUI(data));
}

function updateUI(data) {
  document.getElementById("city").innerText =
    `${data.name}, ${data.sys.country}`;

  document.getElementById("temp").innerText =
    `${Math.round(data.main.temp)}°C`;

  document.getElementById("condition").innerText =
    data.weather[0].description;

  document.getElementById("humidity").innerText =
    `${data.main.humidity}%`;

  document.getElementById("wind").innerText =
    `${data.wind.speed} km/h`;

  const iconCode = data.weather[0].icon;
  document.getElementById("weatherIcon").src =
    `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  // Sunrise / Sunset
  const sunrise = new Date(data.sys.sunrise * 1000);
  const sunset = new Date(data.sys.sunset * 1000);

  document.getElementById("sunrise").innerText =
    sunrise.toLocaleTimeString();

  document.getElementById("sunset").innerText =
    sunset.toLocaleTimeString();

  // Date
  document.getElementById("dateTime").innerText =
    new Date().toLocaleString();

  // Dynamic Day/Night background
  const now = new Date();
  if (now > sunrise && now < sunset) {
    document.body.className = "day";
  } else {
    document.body.className = "night";
  }
  setWeatherAnimation(data.weather[0].main);
  function setWeatherAnimation(weatherType) {
  const container = document.getElementById("weatherAnimation");
  container.innerHTML = "";

  if (weatherType === "Rain") {
    for (let i = 0; i < 100; i++) {
      const drop = document.createElement("div");
      drop.classList.add("raindrop");
      drop.style.left = Math.random() * 100 + "vw";
      drop.style.animationDuration = (Math.random() * 1 + 0.5) + "s";
      container.appendChild(drop);
    }
  }

  else if (weatherType === "Snow") {
    for (let i = 0; i < 60; i++) {
      const snow = document.createElement("div");
      snow.classList.add("snowflake");
      snow.innerHTML = "❄";
      snow.style.left = Math.random() * 100 + "vw";
      snow.style.animationDuration = (Math.random() * 3 + 2) + "s";
      container.appendChild(snow);
    }
  }

  else if (weatherType === "Clear") {
    const sun = document.createElement("div");
    sun.classList.add("sun-glow");
    container.appendChild(sun);
  }
}
}