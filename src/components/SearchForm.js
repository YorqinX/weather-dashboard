import { useState } from 'react';

function SearchForm({ onCity, onCoords, onLocate, onError }) {
  const [city, setCity] = useState('');
  const [lat, setLat] = useState('');
  const [lon, setLon] = useState('');

  const submitCity = (event) => {
    event.preventDefault();
    if (city.trim()) onCity(city.trim());
  };

  const submitCoords = (event) => {
    event.preventDefault();
    const latitude = Number(lat);
    const longitude = Number(lon);
    const valid =
      lat.trim() !== '' && lon.trim() !== '' &&
      Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180;
    if (!valid) {
      onError('Latitude must be from -90 to 90 and longitude from -180 to 180.');
      return;
    }
    onCoords({ latitude, longitude, label: `${latitude}, ${longitude}` });
  };

  return (
    <div className="forms">
      <form onSubmit={submitCity}>
        <label>City<input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Seoul" /></label>
        <button type="submit">Search</button>
      </form>
      <form onSubmit={submitCoords}>
        <label>Latitude<input inputMode="decimal" value={lat} onChange={(e) => setLat(e.target.value)} placeholder="37.57" /></label>
        <label>Longitude<input inputMode="decimal" value={lon} onChange={(e) => setLon(e.target.value)} placeholder="126.98" /></label>
        <button type="submit">Show</button>
      </form>
      <button type="button" onClick={onLocate}>Use my location</button>
    </div>
  );
}

export default SearchForm;
