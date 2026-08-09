import { useEffect, useState } from 'react'
import Search from '../search'

export default function Weather() {
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [weatherData, setWeatherData] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  async function fetchWeatherData(param) {
    setLoading(true)
    setErrorMsg('')

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${param}&appid=${
          import.meta.env.VITE_OPENWEATHER_API_KEY
        }&units=metric`
      )
      const data = await response.json()

      if (data && data.cod === 200) {
        setWeatherData(data)
      } else {
        setWeatherData(null)
        setErrorMsg(data.message || 'City not found')
      }

      setLoading(false)
    } catch (error) {
      console.log(error)
      setLoading(false)
      setErrorMsg('Something went wrong. Please try again')
    }
  }

  function handleSearch() {
    if (search.trim() === '') return

    fetchWeatherData(search)
  }

  function getCurrentDate() {
    return new Date().toLocaleDateString('en-us', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  }

  useEffect(() => {
    fetchWeatherData('lahore')
  }, [])

  return (
    <div className="weather">
      <Search
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
      />
      {loading ? (
        <div className="loading">Loading ! Please wait</div>
      ) : errorMsg ? (
        <div className="error">{errorMsg}</div>
      ) : weatherData ? (
        <div>
          <div className="city-name">
            <h2>
              {weatherData.name}, <span>{weatherData.sys.country}</span>
            </h2>
          </div>
          <div className="date">
            <span>{getCurrentDate()}</span>
          </div>
          <div className="temp">{Math.round(weatherData.main.temp)}&deg;C</div>
          <p className="description">
            {weatherData.weather && weatherData.weather[0]
              ? weatherData.weather[0].description
              : ''}
          </p>
          <div className="weather-info">
            <div className="column">
              <div>
                <p className="wind">{weatherData.wind.speed}</p>
                <p>Wind Speed</p>
              </div>
            </div>
            <div className="column">
              <div>
                <p className="humidity">{weatherData.main.humidity}%</p>
                <p>Humidity</p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
