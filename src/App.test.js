import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const ok = (body) => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(body) });
const weather = { current: { temperature_2m: 18.4, wind_speed_10m: 9.2, weather_code: 2 } };

afterEach(() => jest.restoreAllMocks());

test('shows loading, then the weather', async () => {
  global.fetch = jest.fn(() => ok(weather));
  render(<App />);
  expect(screen.getByText('Loading...')).toBeInTheDocument();
  expect(await screen.findByText('18.4 °C')).toBeInTheDocument();
  expect(screen.getByText('Partly cloudy')).toBeInTheDocument();
});

test('handles a rate limit', async () => {
  global.fetch = jest.fn(() => Promise.resolve({ ok: false, status: 429 }));
  render(<App />);
  expect(await screen.findByRole('alert')).toHaveTextContent('Too many requests');
});

test('handles a network failure, bad coordinates and an unknown city', async () => {
  global.fetch = jest.fn(() => Promise.reject(new TypeError('offline')));
  render(<App />);
  expect(await screen.findByRole('alert')).toHaveTextContent('Network problem');
  fireEvent.change(screen.getByLabelText('Latitude'), { target: { value: '200' } });
  fireEvent.change(screen.getByLabelText('Longitude'), { target: { value: '0' } });
  fireEvent.click(screen.getByRole('button', { name: 'Show' }));
  expect(screen.getByRole('alert')).toHaveTextContent('Latitude must be');
  global.fetch = jest.fn(() => ok({}));
  fireEvent.change(screen.getByLabelText('City'), { target: { value: 'zzzz' } });
  fireEvent.click(screen.getByRole('button', { name: 'Search' }));
  expect(await screen.findByText('No city found for "zzzz".')).toBeInTheDocument();
});
