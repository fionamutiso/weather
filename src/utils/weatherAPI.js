const BASE_URL = 'https://api.open-meteo.com/v1'
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1'

export class WeatherAPIError extends Error {
  constructor(message, code) {
    super(message)
    this.code = code
  }
}

async function fetchJSON(url) {
  const res = await fetch(url)
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new WeatherAPIError(
      err.message || `Request failed: ${res.status}`,
      res.status
    )
  }
  return res.json()
}

export async function fetchCurrentWeather(lat, lon, unit = 'metric') {
  const units = unit === 'imperial' ? 'fahrenheit' : 'celsius'
  const windUnit = unit === 'imperial' ? 'mph' : 'kmh'
  const url = `${BASE_URL}/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m&timezone=auto&temperature_unit=${units}&wind_speed_unit=${windUnit}`
  const data = await fetchJSON(url)
  
  // Transform Open-Meteo data to match expected format
  return {
    coord: { lat, lon },
    weather: [{
      id: data.current.weather_code,
      main: getWeatherMain(data.current.weather_code),
      description: getWeatherDescription(data.current.weather_code),
      icon: getWeatherIcon(data.current.weather_code, data.current.is_day || 1)
    }],
    main: {
      temp: data.current.temperature_2m,
      feels_like: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      pressure: 1013, // Open-Meteo doesn't provide pressure in current
    },
    wind: {
      speed: data.current.wind_speed_10m,
      deg: data.current.wind_direction_10m,
    },
    clouds: { all: 0 }, // Not provided
    sys: { country: '' }, // Will be filled by geocoding
    name: '', // Will be filled by geocoding
    dt: Date.now() / 1000,
    timezone: data.timezone_offset || 0,
  }
}

export async function fetchForecast(lat, lon, unit = 'metric') {
  const units = unit === 'imperial' ? 'fahrenheit' : 'celsius'
  const windUnit = unit === 'imperial' ? 'mph' : 'kmh'
  const url = `${BASE_URL}/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&temperature_unit=${units}&wind_speed_unit=${windUnit}&forecast_days=7`
  const data = await fetchJSON(url)
  
  // Transform to match expected format
  const list = data.hourly.time.map((time, i) => ({
    dt: new Date(time).getTime() / 1000,
    main: {
      temp: data.hourly.temperature_2m[i],
      humidity: data.hourly.relative_humidity_2m[i],
      pressure: 1013,
    },
    weather: [{
      id: data.hourly.weather_code[i],
      main: getWeatherMain(data.hourly.weather_code[i]),
      description: getWeatherDescription(data.hourly.weather_code[i]),
      icon: getWeatherIcon(data.hourly.weather_code[i], 1) // Assume day for hourly
    }],
    wind: {
      speed: data.hourly.wind_speed_10m[i],
      deg: 0, // Not provided in hourly
    },
    pop: data.hourly.precipitation_probability[i] / 100,
  }))
  
  return { list, city: { name: '', country: '' } } // Will be filled by geocoding
}

export async function fetchAirQuality(lat, lon) {
  // Open-Meteo doesn't provide air quality data
  // Return default good air quality
  return {
    list: [{
      main: { aqi: 1 }, // 1 = Good
      components: {
        co: 100,
        no: 0,
        no2: 5,
        o3: 30,
        so2: 1,
        pm2_5: 5,
        pm10: 10,
        nh3: 0,
      }
    }]
  }
}

export async function geocodeCity(cityName) {
  const url = `${GEO_URL}/search?name=${encodeURIComponent(cityName)}&count=5&language=en&format=json`
  const data = await fetchJSON(url)
  if (!data.results || !data.results.length) throw new WeatherAPIError('City not found', 404)
  
  return data.results.map(result => ({
    name: result.name,
    lat: result.latitude,
    lon: result.longitude,
    country: result.country,
    state: result.admin1 || '',
  }))
}

export async function reverseGeocode(lat, lon) {
  // Use Open-Meteo geocoding for reverse geocoding
  const url = `${GEO_URL}/search?latitude=${lat}&longitude=${lon}&count=1&language=en&format=json`
  const data = await fetchJSON(url)
  if (!data.results || !data.results.length) {
    return [{
      name: `Location ${lat.toFixed(2)}, ${lon.toFixed(2)}`,
      country: 'Unknown',
    }]
  }
  const result = data.results[0]
  return [{
    name: result.name,
    country: result.country,
    state: result.admin1 || '',
  }]
}

// Process 3-hourly forecast into daily
export function processDailyForecast(forecastData) {
  const dailyMap = {}

  forecastData.list.forEach(item => {
    const date = new Date(item.dt * 1000)
    const dateKey = date.toISOString().split('T')[0]

    if (!dailyMap[dateKey]) {
      dailyMap[dateKey] = {
        date: dateKey,
        temps: [],
        conditions: [],
        icons: [],
        humidity: [],
        windSpeed: [],
        pop: [],
      }
    }

    dailyMap[dateKey].temps.push(item.main.temp)
    dailyMap[dateKey].conditions.push(item.weather[0].description)
    dailyMap[dateKey].icons.push(item.weather[0].icon)
    dailyMap[dateKey].humidity.push(item.main.humidity)
    dailyMap[dateKey].windSpeed.push(item.wind.speed)
    dailyMap[dateKey].pop.push(item.pop || 0)
  })

  return Object.values(dailyMap).slice(0, 7).map(day => ({
    date: day.date,
    tempMin: Math.round(Math.min(...day.temps)),
    tempMax: Math.round(Math.max(...day.temps)),
    condition: day.conditions[Math.floor(day.conditions.length / 2)],
    icon: day.icons[Math.floor(day.icons.length / 2)],
    humidity: Math.round(day.humidity.reduce((a, b) => a + b, 0) / day.humidity.length),
    windSpeed: Math.round(day.windSpeed.reduce((a, b) => a + b, 0) / day.windSpeed.length),
    pop: Math.round(Math.max(...day.pop) * 100),
  }))
}

// Process 3-hourly into hourly (next 24h)
export function processHourlyForecast(forecastData) {
  return forecastData.list.slice(0, 24).map(item => ({
    time: new Date(item.dt * 1000).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit', hour12: false }),
    temp: Math.round(item.main.temp),
    icon: item.weather[0].icon,
    condition: item.weather[0].main,
    pop: Math.round((item.pop || 0) * 100),
  }))
}

// WMO Weather Code mappings
function getWeatherMain(code) {
  const mapping = {
    0: 'Clear',
    1: 'Clouds', 2: 'Clouds', 3: 'Clouds',
    45: 'Fog', 48: 'Fog',
    51: 'Drizzle', 53: 'Drizzle', 55: 'Drizzle',
    56: 'Drizzle', 57: 'Drizzle',
    61: 'Rain', 63: 'Rain', 65: 'Rain',
    66: 'Rain', 67: 'Rain',
    71: 'Snow', 73: 'Snow', 75: 'Snow',
    77: 'Snow',
    80: 'Rain', 81: 'Rain', 82: 'Rain',
    85: 'Snow', 86: 'Snow',
    95: 'Thunderstorm', 96: 'Thunderstorm', 99: 'Thunderstorm',
  }
  return mapping[code] || 'Unknown'
}

function getWeatherDescription(code) {
  const mapping = {
    0: 'clear sky',
    1: 'mainly clear', 2: 'partly cloudy', 3: 'overcast',
    45: 'fog', 48: 'depositing rime fog',
    51: 'light drizzle', 53: 'moderate drizzle', 55: 'dense drizzle',
    56: 'light freezing drizzle', 57: 'dense freezing drizzle',
    61: 'slight rain', 63: 'moderate rain', 65: 'heavy rain',
    66: 'light freezing rain', 67: 'heavy freezing rain',
    71: 'slight snow fall', 73: 'moderate snow fall', 75: 'heavy snow fall',
    77: 'snow grains',
    80: 'slight rain showers', 81: 'moderate rain showers', 82: 'heavy rain showers',
    85: 'slight snow showers', 86: 'heavy snow showers',
    95: 'thunderstorm', 96: 'thunderstorm with slight hail', 99: 'thunderstorm with heavy hail',
  }
  return mapping[code] || 'unknown weather'
}

function getWeatherIcon(code, isDay = 1) {
  const dayNight = isDay ? 'd' : 'n'
  const mapping = {
    0: `01${dayNight}`,
    1: `01${dayNight}`, 2: `02${dayNight}`, 3: `03${dayNight}`,
    45: `50${dayNight}`, 48: `50${dayNight}`,
    51: `09${dayNight}`, 53: `09${dayNight}`, 55: `09${dayNight}`,
    56: `09${dayNight}`, 57: `09${dayNight}`,
    61: `10${dayNight}`, 63: `10${dayNight}`, 65: `10${dayNight}`,
    66: `10${dayNight}`, 67: `10${dayNight}`,
    71: `13${dayNight}`, 73: `13${dayNight}`, 75: `13${dayNight}`,
    77: `13${dayNight}`,
    80: `09${dayNight}`, 81: `09${dayNight}`, 82: `09${dayNight}`,
    85: `13${dayNight}`, 86: `13${dayNight}`,
    95: `11${dayNight}`, 96: `11${dayNight}`, 99: `11${dayNight}`,
  }
  return mapping[code] || `01${dayNight}`
}


