import { describe } from '../api';

function WeatherCard({ label, weather }) {
  return (
    <article className="card">
      <p>{label}</p>
      <p className="temp">{weather.temperature_2m} °C</p>
      <p className="description">{describe(weather.weather_code)}</p>
      <p>Wind {weather.wind_speed_10m} km/h</p>
    </article>
  );
}

export default WeatherCard;
