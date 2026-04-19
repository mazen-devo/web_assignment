import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [charInput, setCharInput] = useState('');
  const [statusMessage, setStatusMessage] = useState('Too short');

  useEffect(() => {
    const length = charInput.length;
    if (length < 10) {
      setStatusMessage('Too short');
    } else if (length <= 20) {
      setStatusMessage('Good');
    } else {
      setStatusMessage('Too long');
    }
  }, [charInput]);

  const handleCharInput = (e) => {
    const value = e.target.value;
    if (value.length <= 30) {
      setCharInput(value);
    }
  };

  const statusClass = `status-pill status-pill--${statusMessage.toLowerCase().replace(' ', '-')}`;

  return (
    <div className="app-shell">
      <div className="page-container">
        <h1 className="page-title">Live Character Counter</h1>
        <section className="card">
          <div className="card-group">
            <div className="form-group">
              <input
                type="text"
                placeholder="Type something... (max 30 chars)"
                value={charInput}
                onChange={handleCharInput}
                className="input-field"
              />
            </div>
            <div className="info-row">
              <div className="badge">Characters: {charInput.length}/30</div>
              <div className={statusClass}>{statusMessage}</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;