// Week 12, Friday class: practice exercises
import { useEffect, useState } from 'react';

function TitleEditor() {
  const [text, setText] = useState('');

  useEffect(() => {
    document.title = text || 'WebPro';
    return () => { document.title = 'WebPro'; }; // cleanup on unmount
  }, [text]);

  return (
    <input aria-label="Tab title" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type to change tab title…" />
  );
}

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, []); // empty array: run once on mount

  if (loading) return <p>Loading…</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
}

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined; // do nothing when stopped
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id); // cleanup when running changes or on unmount
  }, [running]);

  return (
    <div>
      <p>{seconds}s</p>
      <button type="button" onClick={() => setRunning(true)}>Start</button>{' '}
      <button type="button" onClick={() => setRunning(false)}>Stop</button>{' '}
      <button type="button" onClick={() => { setRunning(false); setSeconds(0); }}>Reset</button>
    </div>
  );
}

function Exercises() {
  return (
    <main className="app">
      <h1>Week 12 Exercises</h1>
      <section><h2>1. Tab title</h2><TitleEditor /></section>
      <section><h2>2. User profile</h2><UserProfile /></section>
      <section><h2>3. Stopwatch</h2><Stopwatch /></section>
    </main>
  );
}

export default Exercises;
