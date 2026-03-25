import React from 'react'
import { WeatherProvider } from './context/WeatherContext'
import WeatherDashboard from './pages/WeatherDashboard'

export default function App() {
  return (
    <WeatherProvider>
      <WeatherDashboard />
    </WeatherProvider>
  )
}
