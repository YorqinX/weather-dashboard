import { useEffect, useState } from 'react';
import SearchForm from './components/SearchForm';
import WeatherCard from './components/WeatherCard';
import { findCity, getWeather } from './api';
import './App.css';

const SEOUL = { latitude: 37.57, longitude: 126.98, label: 'Seoul' };

function App() {
  const [place, setPlace] = useState(SEOUL);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch again whenever the coordinates change.
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setWeather(null);
    getWeather(place.latitude, place.longitude, controller.signal)
      .then((current) => {
        setWeather(current);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return; // a newer request replaced this one
        setError(err.message);
        setLoading(false);
      });
    return () => controller.abort();
  }, [place]);

  const showError = (message) => {
    setWeather(null);
    setLoading(false);
    setError(message);
  };

  const searchCity = (name) => {
    findCity(name).then(setPlace).catch((err) => showError(err.message));
  };

  const locate = () => {
    if (!navigator.geolocation) {
      showError('Your browser does not support location.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => setPlace({ latitude: coords.latitude, longitude: coords.longitude, label: 'My location' }),
      () => showError('Could not get your location. Allow location access or search for a city.')
    );
  };

  return (
    <main className="app">
      <h1>Weather Dashboard</h1>
      <SearchForm onCity={searchCity} onCoords={setPlace} onLocate={locate} onError={showError} />
      <div aria-live="polite">
        {loading && <p>Loading...</p>}
        {error && <p className="error" role="alert">{error}</p>}
        {weather && <WeatherCard label={place.label} weather={weather} />}
      </div>
    </main>
  );
}

export default App;
