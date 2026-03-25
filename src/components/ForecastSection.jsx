import React, { memo } from 'react'
import { useWeather } from '../hooks/useWeather'
import { getDayName, getWeatherIconUrl, formatTemp } from '../utils/weatherUtils'

const ForecastSection = memo(function ForecastSection() {
  const { forecast, unit } = useWeather()

  if (!forecast?.daily?.length) return null

  const daily = forecast.daily
  const maxTemp = Math.max(...daily.map(d => d.tempMax))
  const minTemp = Math.min(...daily.map(d => d.tempMin))
  const range = maxTemp - minTemp || 1

  return (
    <div className="animate-slide-up opacity-0-init delay-200" style={{ animationFillMode: 'forwards' }}>
      <SectionLabel>7-Day Forecast</SectionLabel>

      <div className="space-y-1.5">
        {daily.map((day, i) => (
          <DayRow
            key={day.date}
            day={day}
            unit={unit}
            maxTemp={maxTemp}
            minTemp={minTemp}
            range={range}
            delay={i * 50}
            isToday={i === 0}
          />
        ))}
      </div>
    </div>
  )
})

function DayRow({ day, unit, maxTemp, minTemp, range, delay, isToday }) {
  const tempUnit = unit === 'imperial' ? '°F' : '°C'
  const barLeft = ((day.tempMin - minTemp) / range) * 100
  const barWidth = ((day.tempMax - day.tempMin) / range) * 100

  return (
    <div
      className="glass rounded-2xl px-4 py-3 flex items-center gap-4 card-glow cursor-default"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Day name */}
      <div className="w-20 flex-shrink-0">
        <span className={`font-syne font-semibold text-sm ${isToday ? 'text-cyan-400' : 'text-white/80'}`}>
          {getDayName(day.date)}
        </span>
      </div>

      {/* Icon */}
      <div className="w-8 flex-shrink-0 flex justify-center">
        {day.icon ? (
          <img
            src={getWeatherIconUrl(day.icon, '2x')}
            alt={day.condition}
            className="w-8 h-8 object-contain"
          />
        ) : (
          <span className="text-base">🌤️</span>
        )}
      </div>

      {/* Precip chance */}
      <div className="w-10 flex-shrink-0 text-right">
        {day.pop > 0 ? (
          <span className="font-dm text-xs text-cyan-400/80">{day.pop}%</span>
        ) : (
          <span className="font-dm text-xs text-white/20">—</span>
        )}
      </div>

      {/* Temp bar */}
      <div className="flex-1 flex items-center gap-2 min-w-0">
        <span className="font-dm text-sm text-white/50 w-10 text-right flex-shrink-0">
          {day.tempMin}{tempUnit}
        </span>
        <div className="flex-1 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              marginLeft: `${barLeft}%`,
              width: `${Math.max(barWidth, 5)}%`,
              background: 'linear-gradient(90deg, #06b6d4, #818cf8, #c084fc)',
            }}
          />
        </div>
        <span className="font-dm text-sm text-white/90 w-10 flex-shrink-0">
          {day.tempMax}{tempUnit}
        </span>
      </div>
    </div>
  )
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <span className="font-syne font-semibold text-xs uppercase tracking-widest text-white/40">{children}</span>
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.08), transparent)' }} />
    </div>
  )
}

export default ForecastSection
