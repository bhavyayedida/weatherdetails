# 🌤️ Weather App

A responsive weather application that provides real-time weather information for any city worldwide.

## ✨ Features

- 🌡️ Real-time weather data (temperature, feels-like, humidity, wind speed)
- 🌍 Search any city worldwide
- 🌓 Dark/Light theme toggle
- 📱 Fully responsive design

## 📦 Installation

1. Clone the repository:

```bash
git clone https://github.com/bhavyayedida/WeatherApp.git
cd WeatherApp
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variable:

```bash
export WEATHER_API_KEY="your_openweathermap_api_key"
```

Or add to `~/.zshrc` for persistence.

4. Get your API key from [OpenWeatherMap](https://openweathermap.org/api)

## 🚀 Usage

**Development mode (with auto-reload):**

```bash
npm run dev
```

**Production mode:**

```bash
npm start
```

Open your browser and navigate to `http://localhost:5000`

## 📝 Available Scripts

- `npm start` - Start the server
- `npm run dev` - Start with nodemon (auto-reload)
- `npm run lint` - Check code quality
- `npm run format` - Format code with Prettier

## 🌐 API Reference

This app uses the [OpenWeatherMap API](https://openweathermap.org/api) to fetch weather data.
