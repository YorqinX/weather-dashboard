import { act, fireEvent, render, screen } from '@testing-library/react';
import Exercises from './week12/Exercises';
import GitHubProfile from './week12/GitHubProfile';

const reply = (status, body) => Promise.resolve({ ok: status === 200, status, json: async () => body });
afterEach(() => jest.useRealTimers());

test('exercises: title, user and stopwatch', async () => {
  jest.useFakeTimers();
  global.fetch = jest.fn(() => reply(200, { name: 'Leanne', email: 'l@x.co' }));
  const { unmount } = render(<Exercises />);
  await act(async () => {});
  expect(screen.getByText('l@x.co')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Tab title'), { target: { value: 'Hi' } });
  expect(document.title).toBe('Hi');
  fireEvent.click(screen.getByRole('button', { name: 'Start' }));
  act(() => jest.advanceTimersByTime(3000));
  fireEvent.click(screen.getByRole('button', { name: 'Stop' }));
  act(() => jest.advanceTimersByTime(3000));
  expect(screen.getByText('3s')).toBeInTheDocument();
  unmount();
  expect(document.title).toBe('WebPro');
});

test('challenge: debounces and shows a 404', async () => {
  jest.useFakeTimers();
  global.fetch = jest.fn(() => reply(404, {}));
  render(<GitHubProfile />);
  for (const value of ['n', 'no', 'nob']) fireEvent.change(screen.getByLabelText('GitHub username'), { target: { value } });
  expect(global.fetch).not.toHaveBeenCalled();
  await act(async () => jest.advanceTimersByTime(500));
  expect(global.fetch).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('alert')).toHaveTextContent('404');
});
