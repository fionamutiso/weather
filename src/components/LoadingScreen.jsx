import React from 'react'

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-50"
      style={{ background: 'rgba(3, 3, 8, 0.85)', backdropFilter: 'blur(20px)' }}>

      {/* Aurora orb animation */}
      <div className="relative w-32 h-32 mb-8">
        <div className="absolute inset-0 rounded-full animate-ping"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.3), transparent)', animationDuration: '1.5s' }} />
        <div className="absolute inset-4 rounded-full animate-breathe"
          style={{ background: 'radial-gradient(circle, rgba(165,243,252,0.15) 0%, rgba(99,102,241,0.1) 50%, transparent 100%)' }} />
        <div className="absolute inset-8 rounded-full flex items-center justify-center"
          style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.3), rgba(99,102,241,0.2))' }}>
          <AuroraLogo />
        </div>

        {/* Orbiting dot */}
        <div className="absolute inset-0 animate-spin-slow">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-2 h-2 rounded-full"
            style={{ background: 'rgba(165,243,252,0.8)', boxShadow: '0 0 8px rgba(165,243,252,0.6)' }} />
        </div>
      </div>

      <div className="text-center">
        <div className="font-syne font-bold text-2xl text-white/90 mb-2">Aurora</div>
        <div className="font-dm text-sm text-white/40 animate-pulse">Gathering weather data...</div>
      </div>

      {/* Scanning line */}
      <div className="absolute bottom-0 left-0 right-0 h-px overflow-hidden">
        <div className="h-full w-1/3 animate-shimmer"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.5), transparent)', backgroundSize: '200% 100%' }} />
      </div>
    </div>
  )
}

function AuroraLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M14 3C14 3 5 10 5 17C5 21.4 9.1 25 14 25C18.9 25 23 21.4 23 17C23 10 14 3 14 3Z"
        fill="rgba(168,85,247,0.7)" />
      <path d="M14 3C14 3 21 10 14 17C7 24 14 25 14 25"
        fill="rgba(99,102,241,0.5)" />
      <circle cx="14" cy="17" r="3" fill="rgba(165,243,252,0.9)" />
    </svg>
  )
}
