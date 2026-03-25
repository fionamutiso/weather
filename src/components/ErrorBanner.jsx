import React from 'react'
import { useWeather } from '../hooks/useWeather'

export default function ErrorBanner() {
  const { error, clearError } = useWeather()

  if (!error) return null

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-slide-up opacity-0-init"
      style={{ animationFillMode: 'forwards', maxWidth: '420px', width: 'calc(100% - 2rem)' }}>
      <div className="glass-strong rounded-2xl p-4 flex items-start gap-3"
        style={{ border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.08)' }}>
        <div className="flex-shrink-0 mt-0.5">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="7.5" stroke="#ef4444" strokeWidth="1.4" />
            <path d="M9 5V9" stroke="#ef4444" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="9" cy="12" r="0.8" fill="#ef4444" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-syne font-semibold text-sm text-red-400 mb-0.5">Something went wrong</div>
          <div className="font-dm text-xs text-white/60 leading-relaxed">{error}</div>
        </div>
        <button
          onClick={clearError}
          className="flex-shrink-0 text-white/30 hover:text-white/70 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M2 2L12 12M12 2L2 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
