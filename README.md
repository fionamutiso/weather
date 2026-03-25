# Aurora — Weather

> Immersive weather experiences, beautifully rendered.

A production-ready weather application built with React + Vite, TailwindCSS, and the HTML5 Canvas API. Features real-time weather data transformed into dynamic, animated visual experiences.

---

## ✨ Features

- **Dynamic Canvas Animations** — Rain, snow, aurora borealis, thunderstorms, clouds, and more — all rendered at 60fps via `requestAnimationFrame`
- **Real-time Weather Data** — Current conditions, 7-day forecast, hourly forecast, air quality index, and UV index
- **Browser Geolocation** — One-click location detection
- **City Search** — Manual city search with autocomplete
- **Persistent Storage** — Last searched location saved to `localStorage`
- **Performance Adaptive** — Particle density auto-adjusts based on device capability
- **Tab Visibility API** — Animations pause when the tab is hidden
- **PWA Ready** — Installable as a Progressive Web App
- **Responsive** — Mobile-first design, optimized for all screen sizes
- **Glassmorphism UI** — Deep space aesthetic with glassmorphism cards

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. API Configuration

Aurora uses the free Open-Meteo API for weather data and geocoding — no API key required!

The app is ready to run immediately with global weather coverage.

### 3. Start development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

---

## 🌦️ Weather Animations

| Condition | Animation |
|-----------|-----------|
| Clear Night | Animated aurora borealis waves + star field |
| Clear Day | Light rays |
| Rain | Falling droplets with ripple splash effects |
| Snow | Floating particles with depth and wobble |
| Thunderstorm | Lightning bolts + heavy rain overlay |
| Clouds | Layered drifting cloud forms |
| Fog | Soft radial fog blobs |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── AlertsBanner.jsx      # Severe weather alerts
│   ├── AirQualityCard.jsx    # AQI + UV index panel
│   ├── CurrentWeatherCard.jsx # Main weather hero card
│   ├── ErrorBanner.jsx       # Error notifications
│   ├── ForecastSection.jsx   # 7-day forecast list
│   ├── Header.jsx            # Search bar + location
│   ├── HourlyForecast.jsx    # Horizontal hourly scroll
│   ├── LoadingScreen.jsx     # Loading overlay
│   ├── UnitToggle.jsx        # °C / °F toggle
│   ├── WeatherCanvas.jsx     # Canvas animation wrapper
│   └── WelcomeScreen.jsx     # Onboarding/splash screen
├── context/
│   └── WeatherContext.jsx    # Global state (React Context + useReducer)
├── hooks/
│   └── useWeather.js         # Custom hook — weather actions
├── pages/
│   └── WeatherDashboard.jsx  # Main layout page
└── utils/
    ├── animationEngine.js    # Canvas animation engine class
    ├── weatherAPI.js         # OpenWeatherMap API calls + mock data
    └── weatherUtils.js       # Helpers: formatting, AQI, UV, wind
```

---

## 🎨 Design System

- **Fonts:** Syne (display/headings) + DM Sans (body)
- **Theme:** Deep space dark — `#030308` base with indigo/violet/cyan accents
- **Glass cards:** `backdrop-filter: blur(16px)` + subtle white borders
- **Animations:** CSS keyframes + Canvas `requestAnimationFrame`

---

## 🌍 Deployment

### Vercel

```bash
npm i -g vercel
vercel
```

Add `VITE_OPENWEATHER_API_KEY` in your Vercel project's Environment Variables settings.

### Netlify

```bash
npm run build
# drag dist/ folder to Netlify UI, or use netlify CLI
```

---

## 📡 APIs Used

- **OpenWeatherMap Current Weather API** — `/data/2.5/weather`
- **OpenWeatherMap Forecast API** — `/data/2.5/forecast` (3-hourly → processed to daily + hourly)
- **OpenWeatherMap Air Pollution API** — `/data/2.5/air_pollution`
- **OpenWeatherMap Geocoding API** — `/geo/1.0/direct` + `/geo/1.0/reverse`

---

## 📄 License

MIT — free to use, modify, and deploy.
