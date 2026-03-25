import React, { useEffect } from 'react'
import { useWeather } from '../hooks/useWeather'
import WeatherCanvas from '../components/WeatherCanvas'
import Header from '../components/Header'
import CurrentWeatherCard from '../components/CurrentWeatherCard'
import ForecastSection from '../components/ForecastSection'
import HourlyForecast from '../components/HourlyForecast'
import AirQualityCard from '../components/AirQualityCard'
import AlertsBanner from '../components/AlertsBanner'
import UnitToggle from '../components/UnitToggle'
import LoadingScreen from '../components/LoadingScreen'
import ErrorBanner from '../components/ErrorBanner'
import WelcomeScreen from '../components/WelcomeScreen'

export default function WeatherDashboard() {
  const { weather, loading, error, location, loadWeatherByGeolocation, lastSearched, loadWeatherByCity } = useWeather()

  // Auto-load on mount
  useEffect(() => {
    if (!weather && !loading) {
      if (lastSearched) {
        loadWeatherByCity(lastSearched)
      }
    }
  }, [])

  const showWelcome = !weather && !loading
  const showDashboard = !!weather

  return (
    <div className="relative min-h-screen overflow-x-hidden"
      style={{ background: 'linear-gradient(180deg, #030308 0%, #06061a 40%, #080820 100%)' }}>

      {/* Canvas animation background */}
      <WeatherCanvas weather={weather} />

      {/* Deep overlay for readability */}
      <div className="fixed inset-0 z-[1] pointer-events-none"
        style={{ background: 'linear-gradient(180deg, rgba(3,3,8,0.6) 0%, rgba(3,3,8,0.2) 30%, rgba(3,3,8,0.7) 100%)' }} />

      {/* Content layer */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <Header />

        <ErrorBanner />

        {loading && <LoadingScreen />}

        {showWelcome && !loading && (
          <div className="flex-1 flex items-center justify-center">
            <WelcomeScreen />
          </div>
        )}

        {showDashboard && (
          <main className="flex-1 px-6 md:px-10 pb-12">
            {/* Unit toggle row */}
            <div className="flex justify-end mb-6 animate-fade-in">
              <UnitToggle />
            </div>

            {/* Two-column layout on large screens */}
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 lg:gap-8">

                {/* Left column */}
                <div className="space-y-6">
                  {/* Alerts */}
                  <AlertsBanner />

                  {/* Current weather hero */}
                  <CurrentWeatherCard />

                  {/* Hourly */}
                  <HourlyForecast />

                  {/* Air quality */}
                  <AirQualityCard />
                </div>

                {/* Right column — 7-day forecast */}
                <div>
                  <div className="lg:sticky lg:top-6">
                    <ForecastSection />
                  </div>
                </div>
              </div>

              {/* Footer info */}
              <FooterInfo weather={weather} location={location} />
            </div>
          </main>
        )}
      </div>
    </div>
  )
}

function FooterInfo({ weather, location }) {
  if (!weather) return null
  const updated = weather.dt
    ? new Date(weather.dt * 1000).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })
    : null

  return (
    <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 animate-fade-in">
      <div className="font-dm text-xs text-white/20">
        {updated && `Last updated ${updated}`}
        {location?.name && ` · ${location.name}`}
      </div>
      <div className="flex items-center gap-2">
        <span className="font-dm text-xs text-white/15">Powered by</span>
        <span className="font-syne text-xs font-semibold text-white/20">Open-Meteo</span>
        <span className="w-1 h-1 rounded-full bg-white/10" />
        <span className="font-syne text-xs font-semibold text-white/20">Aurora Weather</span>
      </div>
    </div>
  )
}
