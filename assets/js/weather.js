let weatherData = [];

function loadWeather() {
  fetch("https://api.dastyar.io/express/weather?city=Tehran")
    .then((res) => res.json())
    .then((data) => {
      if (!data || !data.length) return;
      weatherData = data;

      const today = data[0];

      // Use customDescription emoji instead of image
      const emoji = today.customDescription?.emoji || "🌡️";
      document.getElementById("weather-icon").textContent = emoji;
      document.getElementById("weather-temp").textContent = `${Math.round(
        today.current
      )}°C`;
    })
    .catch((err) => console.error(err));
}
loadWeather();

const weather = document.querySelector("#weather");
const weatherContainer = document.querySelector(".weather-container");
const weatherPopup = document.getElementById("weather-popup");

weather.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = weatherPopup.classList.contains("show");
  datePopup.classList.remove("show");
  popup.classList.remove("show");
  eventsPopup.classList.remove("show");
  if (isOpen) {
    weatherPopup.classList.remove("show");
  }
  if (!isOpen) {
    weatherPopup.classList.add("show");
    renderWeatherPopup();
  }
});

function renderWeatherPopup() {
  if (!weatherData || !weatherData.length) return;

  const today = weatherData[0];
  const min = today.min,
    max = today.max,
    current = today.current;
  let percent = ((current - min) / (max - min)) * 100;
  percent = Math.max(0, Math.min(100, percent));

  const weatherEmojis = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Fog: "🌁",
    Haze: "🌤️",
  };

  const todayEmoji =
    today.customDescription?.emoji || weatherEmojis[today.weather.main] || "🌡️";

  let html = `
    <div class="today-header">
      <div>
        <div class="today-weather">
            <span>${todayEmoji}</span>
            <div>${Math.round(today.current)}°</div>
        </div>

        <span class="custom-description">
          ${today.customDescription?.text || ""} ${
    today.customDescription?.emoji || ""
  }
        </span>
      </div>

      <div class="weather-progress">
        <span>${Math.round(max)}°</span>

        <div class="weather-progress-bar">
            <div class="bar-bg"></div>
            <div class="bar-fill-dot" style="left: ${percent}%;"></div>
            <div class="dot start-dot"></div>
            <div class="dot end-dot"></div>
        </div>

        <span>${Math.round(min)}°</span>
      </div>
    </div>

    <div class="future-days">
  `;

  weatherData.forEach((day, i) => {
    if (i === 0) return;
    const emoji =
      day.customDescription?.emoji || weatherEmojis[day.weather.main] || "🌡️";
    html += `
      <div class="day">
        <div>
            <span>${emoji}</span>
            <span>${day.dateTitle}</span>
        </div>

        <span>${Math.round(day.min)}° / ${Math.round(day.max)}°</span>
      </div>
    `;
  });

  html += `</div>`;
  weatherPopup.innerHTML = html;
}
