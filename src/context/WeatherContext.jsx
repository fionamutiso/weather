import React, { createContext, useContext, useReducer, useCallback } from 'react'

const WeatherContext = createContext(null)

const initialState = {
  location: null,
  weather: null,
  forecast: null,
  airQuality: null,
  alerts: [],
  loading: false,
  error: null,
  unit: 'metric', // 'metric' | 'imperial'
  lastSearched: localStorage.getItem('aurora_last_location') || null,
}

function weatherReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload, error: null }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'SET_WEATHER_DATA':
      return {
        ...state,
        weather: action.payload.weather,
        forecast: action.payload.forecast,
        airQuality: action.payload.airQuality,
        alerts: action.payload.alerts || [],
        location: action.payload.location,
        loading: false,
        error: null,
      }
    case 'SET_UNIT':
      return { ...state, unit: action.payload }
    case 'SET_LAST_SEARCHED':
      localStorage.setItem('aurora_last_location', action.payload)
      return { ...state, lastSearched: action.payload }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    default:
      return state
  }
}

export function WeatherProvider({ children }) {
  const [state, dispatch] = useReducer(weatherReducer, initialState)

  const setLoading = useCallback((loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading })
  }, [])

  const setError = useCallback((error) => {
    dispatch({ type: 'SET_ERROR', payload: error })
  }, [])

  const setWeatherData = useCallback((data) => {
    dispatch({ type: 'SET_WEATHER_DATA', payload: data })
  }, [])

  const setUnit = useCallback((unit) => {
    dispatch({ type: 'SET_UNIT', payload: unit })
  }, [])

  const setLastSearched = useCallback((location) => {
    dispatch({ type: 'SET_LAST_SEARCHED', payload: location })
  }, [])

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' })
  }, [])

  return (
    <WeatherContext.Provider value={{
      ...state,
      setLoading,
      setError,
      setWeatherData,
      setUnit,
      setLastSearched,
      clearError,
    }}>
      {children}
    </WeatherContext.Provider>
  )
}

export function useWeatherContext() {
  const context = useContext(WeatherContext)
  if (!context) throw new Error('useWeatherContext must be used within WeatherProvider')
  return context
}
