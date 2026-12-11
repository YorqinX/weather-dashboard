import { useState } from 'react';
import App from './App';
import Exercises from './week12/Exercises';
import GitHubProfile from './week12/GitHubProfile';

function Root() {
  const [view, setView] = useState('weather');
  const tab = (id, label) => (
    <button type="button" aria-pressed={view === id} onClick={() => setView(id)}>{label}</button>
  );

  return (
    <>
      <nav className="tabs" aria-label="Week 12 work">
        {tab('weather', 'Homework')}
        {tab('exercises', 'Exercises')}
        {tab('challenge', 'Challenge')}
      </nav>
      <div hidden={view !== 'weather'}><App /></div>
      {/* Mounted only while open, so the title cleanup runs when you leave. */}
      {view === 'exercises' && <Exercises />}
      {view === 'challenge' && <GitHubProfile />}
    </>
  );
}

export default Root;
