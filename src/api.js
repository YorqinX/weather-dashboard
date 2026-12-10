const FORECAST = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING = 'https://geocoding-api.open-meteo.com/v1/search';

const DESCRIPTIONS = {
  0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
  45: 'Fog', 48: 'Freezing fog',
  51: 'Light drizzle', 53: 'Drizzle', 55: 'Heavy drizzle',
  56: 'Light freezing drizzle', 57: 'Freezing drizzle',
  61: 'Light rain', 63: 'Rain', 65: 'Heavy rain',
  66: 'Light freezing rain', 67: 'Freezing rain',
  71: 'Light snow', 73: 'Snow', 75: 'Heavy snow', 77: 'Snow grains',
  80: 'Light showers', 81: 'Showers', 82: 'Violent showers',
  85: 'Light snow showers', 86: 'Snow showers',
  95: 'Thunderstorm', 96: 'Thunderstorm with hail', 99: 'Thunderstorm with heavy hail',
};

export const describe = (code) => DESCRIPTIONS[code] || 'Unknown weather';

async function getJson(url, signal) {
  let response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('Network problem. Check your connection and try again.');
  }
  if (response.status === 429) throw new Error('Too many requests. Wait a minute and try again.');
  if (!response.ok) throw new Error(`The weather service returned an error (${response.status}).`);
  return response.json();
}

export async function findCity(name) {
  const data = await getJson(`${GEOCODING}?name=${encodeURIComponent(name)}&count=1&language=en`);
  if (!data.results?.length) throw new Error(`No city found for "${name}".`);
  const { latitude, longitude, name: city, country } = data.results[0];
  return { latitude, longitude, label: country ? `${city}, ${country}` : city };
}

export async function getWeather(latitude, longitude, signal) {
  const url = `${FORECAST}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code`;
  const data = await getJson(url, signal);
  return data.current;
}
