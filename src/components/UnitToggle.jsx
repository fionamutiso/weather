import React from 'react'
import { useWeather } from '../hooks/useWeather'

export default function UnitToggle() {
  const { unit, setUnit } = useWeather()

  return (
    <div className="flex items-center gap-1 glass rounded-xl p-1">
      <button
        onClick={() => setUnit('metric')}
        className={`font-syne font-semibold text-xs px-3 py-1.5 rounded-lg transition-all duration-200 ${
          unit === 'metric'
            ? 'text-white'
            : 'text-white/30 hover:text-white/60'
        }`}
        style={unit === 'metric' ? {
          background: 'linear-gradient(135deg, rgba(99,102,241,0.4), rgba(168,85,247,0.3))',
          boxShadow: '0 0 12px rgba(99,102,241,0.2)',
        } : {}}
      >
        °C
      </button>
      <button
        onClick={() => setUnit('imperial')}
        className={`font-syne font-semibold text-xs px-3 py-1.5 rounded-lg transition-all duration-200 ${
          unit === 'imperial'
            ? 'text-white'
            : 'text-white/30 hover:text-white/60'
        }`}
        style={unit === 'imperial' ? {
          background: 'linear-gradient(135deg, rgba(99,102,241,0.4), rgba(168,85,247,0.3))',
          boxShadow: '0 0 12px rgba(99,102,241,0.2)',
        } : {}}
      >
        °F
      </button>
    </div>
  )
}
