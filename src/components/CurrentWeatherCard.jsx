import React, { memo } from 'react'
import { useWeather } from '../hooks/useWeather'
import {
  getConditionType, getWeatherIconUrl, formatTemp,
  formatWind, getWindDirection, isNightTime
} from '../utils/weatherUtils'

const CurrentWeatherCard = memo(function CurrentWeatherCard() {
  const { weather, location, unit } = useWeather()

  if (!weather) return null

  const condId = weather.weather?.[0]?.id
  const night = isNightTime(weather.sys?.sunrise, weather.sys?.sunset)
  const condType = getConditionType(condId, night)
  const icon = weather.weather?.[0]?.icon
  const desc = weather.weather?.[0]?.description || ''
  const temp = Math.round(weather.main?.temp)
  const feelsLike = Math.round(weather.main?.feels_like)
  const humidity = weather.main?.humidity
  const pressure = weather.main?.pressure
  const wind = weather.wind?.speed
  const windDeg = weather.wind?.deg
  const visibility = weather.visibility ? Math.round(weather.visibility / 1000) : null
  const tempUnit = unit === 'imperial' ? '°F' : '°C'

  const now = new Date()
  const timeStr = now.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })
  const dateStr = now.toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="animate-slide-up opacity-0-init" style={{ animationFillMode: 'forwards' }}>
      {/* Main temp display */}
      <div className="mb-6">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <div className="font-syne font-extrabold leading-none mb-2"
              style={{
                fontSize: 'clamp(72px, 15vw, 120px)',
                background: 'linear-gradient(135deg, #ffffff 30%, rgba(165,243,252,0.9) 70%, rgba(99,102,241,0.8) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
              {temp}{tempUnit}
            </div>

            <div className="flex items-center gap-3 mb-3">
              <span className="text-white/90 font-dm font-light text-xl capitalize">{desc}</span>
            </div>

            <div className="font-dm text-white/40 text-sm">
              Feels like {feelsLike}{tempUnit} · {dateStr} · {timeStr}
            </div>
          </div>

          {/* Weather icon */}
          <div className="animate-float mt-2">
            {icon ? (
              <img
                src={getWeatherIconUrl(icon, '4x')}
                alt={desc}
                className="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-lg"
                style={{ filter: 'drop-shadow(0 0 20px rgba(165,243,252,0.3))' }}
              />
            ) : (
              <ConditionFallbackIcon condType={condType} />
            )}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<HumidityIcon />}
          label="Humidity"
          value={`${humidity}%`}
          delay="delay-100"
        />
        <StatCard
          icon={<WindIcon />}
          label="Wind"
          value={`${formatWind(wind, unit)} ${getWindDirection(windDeg)}`}
          delay="delay-200"
        />
        {pressure && (
          <StatCard
            icon={<PressureIcon />}
            label="Pressure"
            value={`${pressure} hPa`}
            delay="delay-300"
          />
        )}
        {visibility !== null && (
          <StatCard
            icon={<VisibilityIcon />}
            label="Visibility"
            value={`${visibility} km`}
            delay="delay-400"
          />
        )}
      </div>
    </div>
  )
})

function StatCard({ icon, label, value, delay }) {
  return (
    <div className={`glass rounded-2xl p-3.5 card-glow animate-slide-up opacity-0-init ${delay}`}
      style={{ animationFillMode: 'forwards' }}>
      <div className="flex items-center gap-2 mb-1.5">
        <span className="text-white/40">{icon}</span>
        <span className="font-dm text-xs text-white/40 uppercase tracking-wider">{label}</span>
      </div>
      <div className="font-syne font-semibold text-white/90 text-sm">{value}</div>
    </div>
  )
}

function ConditionFallbackIcon({ condType }) {
  const icons = {
    clearDay: '☀️',
    clearNight: '🌙',
    clouds: '☁️',
    rain: '🌧️',
    snow: '❄️',
    thunderstorm: '⛈️',
    fog: '🌫️',
  }
  return <span style={{ fontSize: '80px' }}>{icons[condType] || '🌤️'}</span>
}

function HumidityIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path d="M7 1L10 6C11.1 7.7 11 10.2 9.2 11.7C7.4 13.2 4.6 13.2 2.8 11.7C1 10.2 0.9 7.7 2 6L7 1Z" />
    </svg>
  )
}

function WindIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path d="M1 5H9C10.1 5 11 4.1 11 3C11 1.9 10.1 1 9 1C7.9 1 7 1.9 7 3" />
      <path d="M1 9H11C12.1 9 13 8.1 13 7C13 5.9 12.1 5 11 5" />
      <path d="M1 12H7C8.1 12 9 11.1 9 10C9 8.9 8.1 8 7 8" />
    </svg>
  )
}

function PressureIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <circle cx="7" cy="7" r="6" />
      <path d="M7 4V7L9 9" />
      <circle cx="7" cy="7" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function VisibilityIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path d="M1 7C1 7 3 3 7 3C11 3 13 7 13 7C13 7 11 11 7 11C3 11 1 7 1 7Z" />
      <circle cx="7" cy="7" r="2" />
    </svg>
  )
}

export default CurrentWeatherCard
