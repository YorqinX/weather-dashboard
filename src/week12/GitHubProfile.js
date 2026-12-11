// Week 12, Friday class: practice challenge
import { useEffect, useState } from 'react';

function GitHubProfile() {
  const [username, setUsername] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const name = username.trim();
    setUser(null);
    setError('');
    setLoading(Boolean(name));
    if (!name) return undefined;

    const controller = new AbortController();
    // Bonus: wait 500 ms after the last keystroke before fetching.
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(name)}`, { signal: controller.signal });
        if (res.status === 404) throw new Error('User not found (404).');
        if (!res.ok) throw new Error(`Request failed (HTTP ${res.status}).`);
        setUser(await res.json());
      } catch (e) {
        if (e.name === 'AbortError') return;
        setError(e.message);
      }
      setLoading(false);
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [username]);

  return (
    <main className="app">
      <h1>GitHub User Lookup</h1>
      <label>GitHub username
        <input value={username} onChange={(e) => setUsername(e.target.value)} />
      </label>
      {loading && <p role="status">Loading…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {user && (
        <article className="card">
          <img src={user.avatar_url} alt={`Avatar of ${user.login}`} width="96" height="96" />
          <h2>{user.name || user.login}</h2>
          <p>Public repos: {user.public_repos}</p>
          <p>{user.bio || 'No bio.'}</p>
        </article>
      )}
    </main>
  );
}

export default GitHubProfile;
