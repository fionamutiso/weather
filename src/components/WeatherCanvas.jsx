import React, { useEffect, useRef, useCallback } from 'react'
import { WeatherAnimationEngine } from '../utils/animationEngine'
import { getConditionType, isNightTime } from '../utils/weatherUtils'

export default function WeatherCanvas({ weather }) {
  const canvasRef = useRef(null)
  const engineRef = useRef(null)

  const getCondition = useCallback(() => {
    if (!weather) return 'clearNight'
    const id = weather.weather?.[0]?.id
    const night = isNightTime(weather.sys?.sunrise, weather.sys?.sunset)
    return getConditionType(id, night)
  }, [weather])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const engine = new WeatherAnimationEngine(canvas)
    engineRef.current = engine

    const setSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      engine.ctx.scale(dpr, dpr)
      engine.width = window.innerWidth
      engine.height = window.innerHeight
      engine.auroraWaves = engine._initAuroraWaves()
      engine.clouds = engine._initClouds()
      if (engine.conditionType) engine._initParticles()
    }

    setSize()
    window.addEventListener('resize', setSize)

    const condition = getCondition()
    engine.start(condition)

    return () => {
      window.removeEventListener('resize', setSize)
      engine.stop()
    }
  }, [])

  useEffect(() => {
    if (!engineRef.current) return
    const condition = getCondition()
    engineRef.current.setCondition(condition)
  }, [getCondition])

  return (
    <canvas
      ref={canvasRef}
      id="weather-canvas"
      aria-hidden="true"
    />
  )
}
