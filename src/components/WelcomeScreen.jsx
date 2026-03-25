import React from 'react'
import { useWeather } from '../hooks/useWeather'

export default function WelcomeScreen() {
  const { loadWeatherByGeolocation, loadWeatherByCity, lastSearched } = useWeather()

  const suggestions = ['Tokyo', 'New York', 'London', 'Sydney', 'Paris', 'Dubai']

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6 animate-fade-in">
      {/* Logo */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto animate-breathe"
          style={{
            background: 'radial-gradient(circle at 40% 40%, rgba(168,85,247,0.3), rgba(99,102,241,0.2), rgba(6,182,212,0.1))',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 0 60px rgba(99,102,241,0.15)',
          }}>
          <AuroraLogoLarge />
        </div>
        <div className="absolute -inset-4 rounded-[40px] animate-ping opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.3), transparent)', animationDuration: '3s' }} />
      </div>

      <h1 className="font-syne font-extrabold text-4xl md:text-5xl text-white mb-3">
        Aurora <span className="text-shimmer">Weather</span>
      </h1>
      <p className="font-dm text-white/40 text-lg mb-10 max-w-sm font-light">
        Immersive weather experiences, beautifully rendered.
      </p>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 mb-10">
        <button
          onClick={loadWeatherByGeolocation}
          className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-syne font-semibold text-sm text-white transition-all duration-200 hover:scale-105 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, rgba(99,102,241,0.5), rgba(168,85,247,0.4))',
            border: '1px solid rgba(99,102,241,0.3)',
            boxShadow: '0 0 30px rgba(99,102,241,0.2)',
          }}
        >
          <GPSIcon />
          Use My Location
        </button>

        {lastSearched && (
          <button
            onClick={() => loadWeatherByCity(lastSearched)}
            className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-dm font-medium text-sm text-white/70 glass transition-all duration-200 hover:bg-white/10 active:scale-95"
          >
            <ClockIcon />
            {lastSearched}
          </button>
        )}
      </div>

      {/* City suggestions */}
      <div>
        <div className="font-dm text-xs text-white/30 uppercase tracking-widest mb-3">Popular Cities</div>
        <div className="flex flex-wrap justify-center gap-2">
          {suggestions.map(city => (
            <button
              key={city}
              onClick={() => loadWeatherByCity(city)}
              className="font-dm text-sm px-4 py-2 rounded-xl text-white/60 glass transition-all duration-200 hover:text-white/90 hover:bg-white/10 active:scale-95"
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* API notice */}
      <div className="mt-12 glass rounded-2xl px-5 py-3 max-w-sm">
        <p className="font-dm text-xs text-white/30 leading-relaxed">
          Powered by <span className="text-indigo-400">Open-Meteo</span> — free weather API with global coverage.
        </p>
      </div>
    </div>
  )
}

function AuroraLogoLarge() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
      <path d="M26 5C26 5 9 18 9 31C9 39.8 16.7 47 26 47C35.3 47 43 39.8 43 31C43 18 26 5 26 5Z"
        fill="url(#auroraGrad)" />
      <path d="M26 5C26 5 40 18 26 31C12 44 26 47 26 47"
        fill="rgba(99,102,241,0.4)" />
      <circle cx="26" cy="31" r="5.5" fill="rgba(165,243,252,0.9)" />
      <defs>
        <linearGradient id="auroraGrad" x1="9" y1="5" x2="43" y2="47" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(168,85,247,0.8)" />
          <stop offset="1" stopColor="rgba(99,102,241,0.6)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function GPSIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <circle cx="8" cy="8" r="2.5" />
      <path d="M8 1.5V3.5M8 12.5V14.5M1.5 8H3.5M12.5 8H14.5" />
      <circle cx="8" cy="8" r="6" strokeDasharray="2 2" opacity="0.5" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <circle cx="7" cy="7" r="5.5" />
      <path d="M7 4V7L9 9" />
    </svg>
  )
}
