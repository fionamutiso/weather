// Map weather condition IDs to animation types
export function getConditionType(weatherId, isNight = false) {
  if (!weatherId) return 'clear'

  if (weatherId >= 200 && weatherId < 300) return 'thunderstorm'
  if (weatherId >= 300 && weatherId < 400) return 'rain'
  if (weatherId >= 500 && weatherId < 600) {
    if (weatherId === 511) return 'snow'
    return 'rain'
  }
  if (weatherId >= 600 && weatherId < 700) return 'snow'
  if (weatherId >= 700 && weatherId < 800) return 'fog'
  if (weatherId === 800) return isNight ? 'clearNight' : 'clearDay'
  if (weatherId >= 801 && weatherId < 805) return 'clouds'
  return 'clear'
}

// Get gradient colors for each condition type
export function getConditionGradient(conditionType) {
  const gradients = {
    clearDay: ['#0a1628', '#1a3a5c', '#2563a8', '#4a8fd4'],
    clearNight: ['#030308', '#06061a', '#0a0a2e', '#1a1a4e'],
    clouds: ['#0d1117', '#1a1f2e', '#252d3e', '#323d50'],
    rain: ['#080d18', '#0d1a2d', '#0f2040', '#1a2a4a'],
    snow: ['#080d18', '#0d1520', '#141d2e', '#1e2a3d'],
    thunderstorm: ['#030308', '#0a0a18', '#0f0f20', '#1a1230'],
    fog: ['#0d1117', '#161c26', '#1e2533', '#252e3d'],
    clearNightAurora: ['#030308', '#050515', '#080820', '#0d0d2e'],
  }
  return gradients[conditionType] || gradients.clearDay
}

// Get background overlay color tinting for each condition
export function getConditionTint(conditionType) {
  const tints = {
    clearDay: 'rgba(37, 99, 168, 0.15)',
    clearNight: 'rgba(99, 102, 241, 0.08)',
    clouds: 'rgba(100, 116, 139, 0.12)',
    rain: 'rgba(30, 64, 175, 0.15)',
    snow: 'rgba(186, 230, 253, 0.08)',
    thunderstorm: 'rgba(109, 40, 217, 0.12)',
    fog: 'rgba(148, 163, 184, 0.1)',
  }
  return tints[conditionType] || 'rgba(0,0,0,0)'
}

// Human-readable condition descriptions
export function getConditionLabel(conditionType) {
  const labels = {
    clearDay: 'Clear & Sunny',
    clearNight: 'Clear Night',
    clouds: 'Cloudy',
    rain: 'Rainy',
    snow: 'Snowy',
    thunderstorm: 'Thunderstorm',
    fog: 'Foggy',
  }
  return labels[conditionType] || 'Clear'
}

// UV Index assessment
export function getUVLevel(uvi) {
  if (uvi <= 2) return { label: 'Low', color: '#34d399', description: 'No protection required' }
  if (uvi <= 5) return { label: 'Moderate', color: '#fbbf24', description: 'Some protection needed' }
  if (uvi <= 7) return { label: 'High', color: '#fb923c', description: 'Protection essential' }
  if (uvi <= 10) return { label: 'Very High', color: '#ef4444', description: 'Extra protection needed' }
  return { label: 'Extreme', color: '#a855f7', description: 'Stay indoors if possible' }
}

// AQI assessment
export function getAQILevel(aqi) {
  const levels = [
    { label: 'Good', color: '#34d399', bg: 'rgba(52, 211, 153, 0.1)', description: 'Air quality is satisfactory' },
    { label: 'Fair', color: '#86efac', bg: 'rgba(134, 239, 172, 0.1)', description: 'Acceptable air quality' },
    { label: 'Moderate', color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.1)', description: 'Sensitive groups affected' },
    { label: 'Poor', color: '#fb923c', bg: 'rgba(251, 146, 60, 0.1)', description: 'Unhealthy for sensitive groups' },
    { label: 'Very Poor', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)', description: 'Health effects for everyone' },
  ]
  return levels[Math.min((aqi || 1) - 1, 4)]
}

// Wind direction from degrees
export function getWindDirection(deg) {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  return dirs[Math.round(deg / 22.5) % 16]
}

// Format temperature
export function formatTemp(temp, unit = 'metric') {
  const rounded = Math.round(temp)
  return unit === 'imperial' ? `${rounded}°F` : `${rounded}°C`
}

// Format wind speed
export function formatWind(speed, unit = 'metric') {
  return unit === 'imperial' ? `${Math.round(speed)} mph` : `${Math.round(speed)} m/s`
}

// Get day name from date string
export function getDayName(dateStr, short = false) {
  const date = new Date(dateStr + 'T12:00:00')
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  if (date.toDateString() === today.toDateString()) return 'Today'
  if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow'

  return date.toLocaleDateString('en', { weekday: short ? 'short' : 'long' })
}

// Get weather emoji for visual display
export function getWeatherEmoji(conditionType) {
  const emojis = {
    clearDay: '☀️',
    clearNight: '🌙',
    clouds: '☁️',
    rain: '🌧️',
    snow: '❄️',
    thunderstorm: '⛈️',
    fog: '🌫️',
  }
  return emojis[conditionType] || '🌤️'
}

// Get OpenWeatherMap icon URL
export function getWeatherIconUrl(iconCode, size = '2x') {
  return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`
}

// Check if current time is night
export function isNightTime(sunrise, sunset) {
  const now = Date.now() / 1000
  return now < sunrise || now > sunset
}
