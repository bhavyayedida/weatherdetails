import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, "../frontend")));

const API_KEY = process.env.WEATHER_API_KEY;

app.get("/weather", async (req, res) => {
  let city = req.query.city?.trim();
  if (!city) {
    return res.status(400).json({ error: "City query parameter is required" });
  }
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!data || data.cod !== 200) {
      return res.status(404).json({ error: "City not found" });
    }

    const payload = {
      name: data.name,
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      description: data.weather[0].description,
      main: data.weather[0].main,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      country: data.sys.country,
    };

    res.json(payload);
  } catch (_error) {
    res.json({ error: "Error fetching weather" });
  }
});

app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});
