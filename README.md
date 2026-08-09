# Weather App

Search any city and get the current temperature, condition, wind speed and humidity from the OpenWeatherMap API. Loads Lahore by default.

You need a free API key from https://openweathermap.org/api. Copy `.env.example` to `.env` and put your key in it:

```
VITE_OPENWEATHER_API_KEY=your_key_here
```

## Hooks used

- `useState` for search input, loading, error and weather data
- `useEffect` to load the default city on mount
- props lifted so the search bar stays a controlled dumb component

## Run locally

```bash
npm install
npm run dev
```
