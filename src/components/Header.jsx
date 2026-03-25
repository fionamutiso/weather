import React, { useState, useRef, useEffect } from 'react'
import { useWeather } from '../hooks/useWeather'

export default function Header() {
  const { location, loading, loadWeatherByCity, loadWeatherByGeolocation } = useWeather()
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const inputRef = useRef(null)

  const handleSearch = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (trimmed) {
      loadWeatherByCity(trimmed)
      setQuery('')
      inputRef.current?.blur()
    }
  }

  return (
    <header className="relative z-20 flex items-center justify-between px-6 py-5 md:px-10">
      {/* Logo */}
      <div className="flex items-center gap-3 animate-fade-in">
        <div className="relative">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(168,85,247,0.3))', border: '1px solid rgba(255,255,255,0.1)' }}>
            <AuroraIcon />
          </div>
        </div>
        <div>
          <span className="font-syne font-bold text-lg text-white tracking-tight">Aurora</span>
          <span className="font-dm text-xs text-white/40 ml-1 font-light">Weather</span>
        </div>
      </div>

      {/* Search */}
      <form
        onSubmit={handleSearch}
        className={`relative flex items-center transition-all duration-300 ${focused ? 'w-72 md:w-96' : 'w-52 md:w-72'}`}
      >
        <div className={`relative w-full rounded-2xl transition-all duration-300 ${focused ? 'glass-strong' : 'glass'}`}
          style={{ border: focused ? '1px solid rgba(99,102,241,0.4)' : '1px solid rgba(255,255,255,0.08)' }}>
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <SearchIcon focused={focused} />
          </div>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search city..."
            className="w-full bg-transparent pl-9 pr-10 py-2.5 text-sm font-dm text-white/90 placeholder-white/30 focus:outline-none"
          />
          {query && (
            <button type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-400 hover:text-indigo-300 transition-colors">
              <EnterIcon />
            </button>
          )}
        </div>
      </form>

      {/* Location + GPS button */}
      <div className="flex items-center gap-3 animate-fade-in">
        {location && (
          <div className="hidden md:flex items-center gap-1.5 text-sm font-dm text-white/60">
            <PinIcon />
            <span className="truncate max-w-[200px]">{location.name}</span>
          </div>
        )}
        <button
          onClick={loadWeatherByGeolocation}
          disabled={loading}
          className="w-9 h-9 rounded-xl flex items-center justify-center glass transition-all duration-200 hover:bg-white/10 active:scale-95 disabled:opacity-50"
          title="Use my location"
        >
          {loading ? <SpinIcon /> : <GpsIcon />}
        </button>
      </div>
    </header>
  )
}

function AuroraIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2C10 2 3 7 3 12C3 15.3 6.1 18 10 18C13.9 18 17 15.3 17 12C17 7 10 2 10 2Z" fill="rgba(168,85,247,0.8)" />
      <path d="M10 2C10 2 16 7 10 12C4 17 10 18 10 18" fill="rgba(99,102,241,0.6)" />
      <circle cx="10" cy="12" r="2" fill="rgba(165,243,252,0.9)" />
    </svg>
  )
}

function SearchIcon({ focused }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={focused ? 'rgba(99,102,241,0.8)' : 'rgba(255,255,255,0.3)'} strokeWidth="1.5" strokeLinecap="round">
      <circle cx="6" cy="6" r="4.5" />
      <path d="M9.5 9.5L12.5 12.5" />
    </svg>
  )
}

function EnterIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3V7H2M2 7L5 4M2 7L5 10" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
      <path d="M6 1C4.3 1 3 2.3 3 4C3 6.5 6 11 6 11C6 11 9 6.5 9 4C9 2.3 7.7 1 6 1Z" />
      <circle cx="6" cy="4" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function GpsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.3" strokeLinecap="round">
      <circle cx="8" cy="8" r="2.5" />
      <path d="M8 1V3M8 13V15M1 8H3M13 8H15" />
      <circle cx="8" cy="8" r="5.5" strokeDasharray="2 2" />
    </svg>
  )
}

function SpinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="rgba(99,102,241,0.8)" strokeWidth="1.5" strokeLinecap="round" className="animate-spin">
      <path d="M8 1.5C4.4 1.5 1.5 4.4 1.5 8" />
      <path d="M8 14.5C11.6 14.5 14.5 11.6 14.5 8" />
    </svg>
  )
}
