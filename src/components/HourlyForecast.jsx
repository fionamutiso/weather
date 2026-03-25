import React, { memo, useRef } from 'react'
import { useWeather } from '../hooks/useWeather'
import { getWeatherIconUrl } from '../utils/weatherUtils'

const HourlyForecast = memo(function HourlyForecast() {
  const { forecast, unit } = useWeather()
  const scrollRef = useRef(null)

  if (!forecast?.hourly?.length) return null

  const hourly = forecast.hourly
  const tempUnit = unit === 'imperial' ? '°F' : '°C'
  const temps = hourly.map(h => h.temp)
  const maxT = Math.max(...temps)
  const minT = Math.min(...temps)
  const range = maxT - minT || 1

  return (
    <div className="animate-slide-up opacity-0-init delay-300" style={{ animationFillMode: 'forwards' }}>
      <SectionLabel>Hourly Forecast</SectionLabel>

      <div
        ref={scrollRef}
        className="forecast-scroll overflow-x-auto"
      >
        <div className="flex gap-2 pb-2" style={{ minWidth: 'max-content' }}>
          {hourly.map((hour, i) => {
            const barHeight = ((hour.temp - minT) / range) * 40 + 10
            return (
              <div
                key={i}
                className="glass rounded-2xl px-3 py-3 flex flex-col items-center gap-2 card-glow flex-shrink-0 w-[72px]"
              >
                <span className="font-dm text-xs text-white/40">{hour.time}</span>
                {hour.icon ? (
                  <img
                    src={getWeatherIconUrl(hour.icon, '2x')}
                    alt={hour.condition}
                    className="w-8 h-8 object-contain"
                  />
                ) : (
                  <span className="text-lg">🌤️</span>
                )}

                {/* Mini temp bar */}
                <div className="w-full flex flex-col items-center gap-1">
                  <div className="w-1.5 rounded-full" style={{
                    height: `${barHeight}px`,
                    background: `linear-gradient(180deg, rgba(165,243,252,0.8) 0%, rgba(99,102,241,0.5) 100%)`,
                    minHeight: '10px',
                  }} />
                </div>

                <span className="font-syne font-semibold text-sm text-white/90">
                  {hour.temp}{tempUnit}
                </span>

                {hour.pop > 0 && (
                  <span className="font-dm text-xs text-cyan-400/70">{hour.pop}%</span>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
})

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <span className="font-syne font-semibold text-xs uppercase tracking-widest text-white/40">{children}</span>
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.08), transparent)' }} />
    </div>
  )
}

export default HourlyForecast
