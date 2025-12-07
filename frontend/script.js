function getWeatherIcon(condition) {
  const icons = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Smoke: "🌫️",
    Haze: "🌫️",
    Fog: "🌫️",
  };
  return icons[condition] || "🌤️";
}

function formatDateTime() {
  const now = new Date();
  return now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) {
    document.getElementById("result").innerHTML =
      `<div class="error-message">⚠️ Please enter a city name.</div>`;
    return;
  }

  const spinner = document.getElementById("spinner");
  const resultDiv = document.getElementById("result");
  spinner.style.display = "block";
  resultDiv.innerHTML = "";

  try {
    const response = await fetch(
      `http://localhost:5000/weather?city=${encodeURIComponent(city)}`,
    );
    const data = await response.json();

    if (data.error) {
      resultDiv.innerHTML = `<div class="error-message"> ${data.error}</div>`;
    } else {
      const icon = getWeatherIcon(data.main);
      resultDiv.innerHTML = `<div id="weather-result">
           <div class="weather-icon">${icon}</div>
           <div class="temp">${data.temp}°C</div>
           <div class="location">${data.name}, ${data.country}</div>
           <div class="description">${data.description}</div>
           <div class="weather-details">
             <div class="detail-item">
               <span class="detail-label">Feels like</span>
               <span class="detail-value">${data.feelsLike}°C</span>
             </div>
             <div class="detail-item">
               <span class="detail-label">Humidity</span>
               <span class="detail-value">${data.humidity}%</span>
             </div>
             <div class="detail-item">
               <span class="detail-label">Wind</span>
               <span class="detail-value">${data.windSpeed} m/s</span>
             </div>
           </div>
           <div class="timestamp">${formatDateTime()}</div>
         </div>`;
    }
  } catch (_e) {
    resultDiv.innerHTML = `<div class="error-message">🌐 Network error. Please try again.</div>`;
  } finally {
    spinner.style.display = "none";
  }
}

function toggleTheme() {
  const body = document.body;
  const card = document.querySelector(".card");
  const icon = document.getElementById("themeIcon");
  const isDark = body.classList.toggle("dark");
  body.classList.toggle("light", !isDark);
  card.classList.toggle("dark", isDark);
  card.classList.toggle("light", !isDark);
  icon.textContent = isDark ? "🌙" : "☀️";
}

window.getWeather = getWeather;
window.toggleTheme = toggleTheme;
