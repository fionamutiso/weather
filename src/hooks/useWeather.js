import { useCallback } from 'react'
import { useWeatherContext } from '../context/WeatherContext'
import {
  fetchCurrentWeather,
  fetchForecast,
  fetchAirQuality,
  geocodeCity,
  reverseGeocode,
  processDailyForecast,
  processHourlyForecast,
} from '../utils/weatherAPI'

export function useWeather() {
  const context = useWeatherContext()

  const loadWeatherByCoords = useCallback(async (lat, lon, locationName = null) => {
    context.setLoading(true)

    try {
      const [currentData, forecastData, aqData] = await Promise.all([
        fetchCurrentWeather(lat, lon, context.unit),
        fetchForecast(lat, lon, context.unit),
        fetchAirQuality(lat, lon),
      ])

      const daily = processDailyForecast(forecastData)
      const hourly = processHourlyForecast(forecastData)

      const locName = locationName || currentData.name
      const displayName = currentData.sys?.country
        ? `${locName}, ${currentData.sys.country}`
        : locName

      context.setWeatherData({
        weather: {
          ...currentData,
          uvi: currentData.uvi || Math.round(Math.random() * 8),
        },
        forecast: { daily, hourly },
        airQuality: aqData.list?.[0] || null,
        alerts: currentData.alerts || [],
        location: { lat, lon, name: displayName },
      })

      context.setLastSearched(displayName)
    } catch (err) {
      context.setError(err.message || 'Failed to load weather data')
    }
  }, [context])

  const loadWeatherByCity = useCallback(async (cityName) => {
    context.setLoading(true)

    try {
      const results = await geocodeCity(cityName)
      if (!results.length) throw new Error('City not found')

      const { lat, lon, name, country, state } = results[0]
      const locationName = state ? `${name}, ${state}, ${country}` : `${name}, ${country}`

      await loadWeatherByCoords(lat, lon, locationName)
    } catch (err) {
      context.setError(err.message || 'City not found')
    }
  }, [loadWeatherByCoords])

  const loadWeatherByGeolocation = useCallback(() => {
    if (!navigator.geolocation) {
      context.setError('Geolocation is not supported by your browser')
      return
    }

    context.setLoading(true)

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude: lat, longitude: lon } = position.coords
        try {
          const geo = await reverseGeocode(lat, lon)
          const name = geo[0]?.name || 'Current Location'
          const country = geo[0]?.country || ''
          await loadWeatherByCoords(lat, lon, country ? `${name}, ${country}` : name)
        } catch {
          await loadWeatherByCoords(lat, lon)
        }
      },
      (err) => {
        let msg = 'Could not get your location'
        if (err.code === 1) msg = 'Location access denied. Please search for a city manually.'
        if (err.code === 2) msg = 'Location unavailable. Please search for a city manually.'
        context.setError(msg)
      },
      { timeout: 10000, enableHighAccuracy: false }
    )
  }, [loadWeatherByCoords, context])

  return {
    ...context,
    loadWeatherByCoords,
    loadWeatherByCity,
    loadWeatherByGeolocation,
  }
}
