import React, { useState, memo } from 'react'
import { useWeather } from '../hooks/useWeather'

const AlertsBanner = memo(function AlertsBanner() {
  const { alerts } = useWeather()
  const [expanded, setExpanded] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  if (!alerts?.length || dismissed) return null

  const alert = alerts[0]
  const severity = getSeverity(alert.event || alert.headline || '')

  return (
    <div
      className="animate-slide-up opacity-0-init rounded-2xl overflow-hidden"
      style={{ animationFillMode: 'forwards' }}
    >
      <div
        className="alert-gradient p-4"
        style={{
          background: `linear-gradient(135deg, ${severity.bg} 0%, rgba(168,85,247,0.08) 100%)`,
          border: `1px solid ${severity.color}40`,
        }}
      >
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            <AlertIcon color={severity.color} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="font-syne font-semibold text-sm"
                style={{ color: severity.color }}
              >
                {alert.event || 'Weather Alert'}
              </span>
              <span
                className="font-dm text-xs px-2 py-0.5 rounded-full"
                style={{ background: `${severity.color}20`, color: severity.color }}
              >
                {severity.label}
              </span>
            </div>

            {alert.description && (
              <div className={`font-dm text-xs text-white/60 leading-relaxed overflow-hidden transition-all duration-300 ${expanded ? '' : 'line-clamp-2'}`}>
                {alert.description}
              </div>
            )}

            {alert.description && alert.description.length > 120 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="font-dm text-xs mt-1 transition-colors"
                style={{ color: severity.color }}
              >
                {expanded ? 'Show less ↑' : 'Read more ↓'}
              </button>
            )}

            {(alert.start || alert.end) && (
              <div className="flex gap-3 mt-2">
                {alert.start && (
                  <span className="font-dm text-xs text-white/40">
                    From: {new Date(alert.start * 1000).toLocaleString('en', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
                {alert.end && (
                  <span className="font-dm text-xs text-white/40">
                    Until: {new Date(alert.end * 1000).toLocaleString('en', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
              </div>
            )}
          </div>

          <button
            onClick={() => setDismissed(true)}
            className="flex-shrink-0 text-white/30 hover:text-white/60 transition-colors p-1"
          >
            <CloseIcon />
          </button>
        </div>

        {alerts.length > 1 && (
          <div className="mt-2 pt-2 border-t border-white/10">
            <span className="font-dm text-xs text-white/40">
              +{alerts.length - 1} more alert{alerts.length > 2 ? 's' : ''}
            </span>
          </div>
        )}
      </div>
    </div>
  )
})

function getSeverity(eventName) {
  const lower = eventName.toLowerCase()
  if (lower.includes('extreme') || lower.includes('tornado') || lower.includes('hurricane') || lower.includes('emergency')) {
    return { label: 'Extreme', color: '#ef4444', bg: 'rgba(239,68,68,0.12)' }
  }
  if (lower.includes('warning') || lower.includes('severe') || lower.includes('storm')) {
    return { label: 'Warning', color: '#fb923c', bg: 'rgba(251,146,60,0.1)' }
  }
  if (lower.includes('watch') || lower.includes('advisory')) {
    return { label: 'Watch', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)' }
  }
  return { label: 'Advisory', color: '#818cf8', bg: 'rgba(129,140,248,0.1)' }
}

function AlertIcon({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M9 1L16.5 15H1.5L9 1Z" stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M9 7V10" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="9" cy="13" r="0.8" fill={color} />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 2L12 12M12 2L2 12" />
    </svg>
  )
}

export default AlertsBanner
