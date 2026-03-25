import React, { memo } from 'react'
import { useWeather } from '../hooks/useWeather'
import { getAQILevel, getUVLevel } from '../utils/weatherUtils'

const AirQualityCard = memo(function AirQualityCard() {
  const { airQuality, weather } = useWeather()

  const aqi = airQuality?.main?.aqi
  const components = airQuality?.components || {}
  const uvi = weather?.uvi

  if (!aqi && uvi === undefined) return null

  const aqiInfo = aqi ? getAQILevel(aqi) : null
  const uvInfo = uvi !== undefined ? getUVLevel(uvi) : null

  return (
    <div className="animate-slide-up opacity-0-init delay-400" style={{ animationFillMode: 'forwards' }}>
      <SectionLabel>Air Quality & UV</SectionLabel>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* AQI Card */}
        {aqiInfo && (
          <div className="glass rounded-2xl p-4 card-glow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-dm text-xs text-white/40 uppercase tracking-wider mb-1">Air Quality Index</div>
                <div className="font-syne font-bold text-2xl" style={{ color: aqiInfo.color }}>
                  {aqiInfo.label}
                </div>
                <div className="font-dm text-xs mt-0.5" style={{ color: aqiInfo.color + 'cc' }}>
                  {aqiInfo.description}
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: aqiInfo.bg, border: `1px solid ${aqiInfo.color}30` }}>
                <AQIIcon color={aqiInfo.color} />
              </div>
            </div>

            {/* AQI Bar */}
            <div className="relative h-2 rounded-full overflow-hidden mb-3"
              style={{ background: 'rgba(255,255,255,0.08)' }}>
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${((aqi - 1) / 4) * 100}%`,
                  background: `linear-gradient(90deg, #34d399, #fbbf24, #ef4444)`,
                }}
              />
            </div>

            {/* Pollutants grid */}
            {Object.keys(components).length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'pm2_5', label: 'PM2.5', unit: 'μg/m³' },
                  { key: 'pm10', label: 'PM10', unit: 'μg/m³' },
                  { key: 'o3', label: 'O₃', unit: 'μg/m³' },
                  { key: 'no2', label: 'NO₂', unit: 'μg/m³' },
                  { key: 'so2', label: 'SO₂', unit: 'μg/m³' },
                  { key: 'co', label: 'CO', unit: 'μg/m³' },
                ].map(({ key, label, unit }) => (
                  components[key] !== undefined && (
                    <div key={key} className="rounded-xl p-2" style={{ background: 'rgba(255,255,255,0.04)' }}>
                      <div className="font-dm text-xs text-white/30">{label}</div>
                      <div className="font-syne text-sm font-semibold text-white/70">
                        {Math.round(components[key])}
                      </div>
                    </div>
                  )
                ))}
              </div>
            )}
          </div>
        )}

        {/* UV Index Card */}
        {uvInfo && (
          <div className="glass rounded-2xl p-4 card-glow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-dm text-xs text-white/40 uppercase tracking-wider mb-1">UV Index</div>
                <div className="flex items-baseline gap-2">
                  <div className="font-syne font-bold text-2xl" style={{ color: uvInfo.color }}>
                    {uvInfo.label}
                  </div>
                  <div className="font-syne text-lg text-white/40">
                    {Math.round(uvi)}
                  </div>
                </div>
                <div className="font-dm text-xs mt-0.5" style={{ color: uvInfo.color + 'cc' }}>
                  {uvInfo.description}
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${uvInfo.color}15`, border: `1px solid ${uvInfo.color}30` }}>
                <UVIcon color={uvInfo.color} />
              </div>
            </div>

            {/* UV Scale */}
            <div className="relative h-2 rounded-full overflow-hidden mb-3"
              style={{ background: 'rgba(255,255,255,0.08)' }}>
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${Math.min((uvi / 12) * 100, 100)}%`,
                  background: 'linear-gradient(90deg, #34d399, #fbbf24, #fb923c, #ef4444, #a855f7)',
                }}
              />
            </div>

            {/* UV scale labels */}
            <div className="flex justify-between font-dm text-xs text-white/30 mb-3">
              {['Low', 'Mod', 'High', 'V.High', 'Extreme'].map(l => (
                <span key={l}>{l}</span>
              ))}
            </div>

            {/* Sun protection tips */}
            <div className="rounded-xl p-2.5" style={{ background: 'rgba(255,255,255,0.04)' }}>
              <div className="font-dm text-xs text-white/50 leading-relaxed">
                {uvi <= 2 && '✓ No sun protection needed for typical sun exposure.'}
                {uvi > 2 && uvi <= 5 && '☀ Wear sunscreen SPF 30+ when outdoors for extended periods.'}
                {uvi > 5 && uvi <= 7 && '⚠ Wear SPF 50+, protective clothing, and seek shade midday.'}
                {uvi > 7 && uvi <= 10 && '⚠ Extra protection essential. Avoid sun 10am–4pm.'}
                {uvi > 10 && '🚫 Stay indoors or in shade. Unprotected skin burns in minutes.'}
              </div>
            </div>
          </div>
        )}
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

function AQIIcon({ color }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M4 16C4 12.7 6.7 10 10 10H12C15.3 10 18 12.7 18 16" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="11" cy="7" r="3" stroke={color} strokeWidth="1.5" />
      <path d="M7 19H15" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function UVIcon({ color }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="11" r="4" stroke={color} strokeWidth="1.5" />
      <path d="M11 2V4M11 18V20M2 11H4M18 11H20M4.9 4.9L6.3 6.3M15.7 15.7L17.1 17.1M17.1 4.9L15.7 6.3M6.3 15.7L4.9 17.1"
        stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export default AirQualityCard
