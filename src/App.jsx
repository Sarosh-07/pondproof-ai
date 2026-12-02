
import { useState } from 'react'
import './App.css'

const initialReadings = [
  { name: 'Water Temperature', value: 28.4, unit: '°C', status: 'Normal', icon: '🌡️', min: 26, max: 32 },
  { name: 'Dissolved Oxygen', value: 5.8, unit: 'mg/L', status: 'Normal', icon: '💧', min: 5, max: 10 },
  { name: 'pH Level', value: 7.6, unit: 'pH', status: 'Normal', icon: '⚗️', min: 6.5, max: 8.5 },
  { name: 'Water Salinity', value: 18.2, unit: 'ppt', status: 'Normal', icon: '🌊', min: 10, max: 30 },
]

const navItems = [
  { id: 'Overview', icon: '▦' },
  { id: 'Sensors', icon: '⌁' },
  { id: 'Investigation', icon: '⌕' },
  { id: 'Digital Twin', icon: '◈' },
  { id: 'Reports', icon: '▤' },
]

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [readings, setReadings] = useState(initialReadings)
  const [lastUpdated, setLastUpdated] = useState('Just now')
  const [streaming, setStreaming] = useState(true)
  const [pond, setPond] = useState('Pond Alpha')
  const [simulation, setSimulation] = useState(50)

  const refreshReadings = () => {
    if (!streaming) return

    setReadings((previous) =>
      previous.map((sensor) => {
        const change = (Math.random() - 0.5) * 0.6
        const value = Number(Math.max(0, sensor.value + change).toFixed(1))
        const status =
          value < sensor.min || value > sensor.max ? 'Warning' : 'Normal'

        return { ...sensor, value, status }
      })
    )
    setLastUpdated(new Date().toLocaleTimeString())
  }

  const warningCount = readings.filter((item) => item.status === 'Warning').length

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">P</div>
          <div>
            <h2>PONDPROOF<span>AI</span></h2>
            <small>AQUACULTURE INTELLIGENCE</small>
          </div>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <div className="pond-selector">
          <span className="pond-icon">◉</span>
          <select value={pond} onChange={(e) => setPond(e.target.value)}>
            <option>Pond Alpha</option>
            <option>Pond Beta</option>
            <option>Pond Gamma</option>
          </select>
          <span>⌄</span>
        </div>

        <div className="nav-label">MONITORING</div>
        <nav className="navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.id}
              {item.id === 'Investigation' && warningCount > 0 && (
                <span className="nav-count">{warningCount}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="status-dot" />
            <div>
              <strong>System operational</strong>
              <small>Prototype environment</small>
            </div>
          </div>
          <div className="profile">
            <div className="avatar">PP</div>
            <div>
              <strong>Project workspace</strong>
              <small>Hackathon prototype</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> {activePage}</div>
          <div className="topbar-right">
            <span className="demo-tag">DEMO DATA</span>
            <span className="top-date">{lastUpdated}</span>
            <div className="top-avatar">PP</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow">AQUACULTURE INTELLIGENCE PLATFORM</div>
              <h1>{activePage === 'Overview' ? 'Pond overview' : activePage}</h1>
              <p>
                Monitor pond conditions, understand sensor reliability and
                investigate potential incidents.
              </p>
            </div>
            <div className="action-buttons">
              <button
                className="secondary-button"
                onClick={() => setStreaming(!streaming)}
              >
                {streaming ? 'Ⅱ Pause stream' : '▶ Resume stream'}
              </button>
              <button className="primary-button" onClick={refreshReadings}>
                ↻ Refresh data
              </button>
            </div>
          </section>

          {activePage === 'Overview' && (
            <>
              <section className="overview-banner">
                <div>
                  <div className="banner-kicker">POND STATUS · {pond.toUpperCase()}</div>
                  <h2>{warningCount > 0 ? 'Attention required' : 'Conditions looking stable'}</h2>
                  <p>
                    {warningCount > 0
                      ? `${warningCount} reading(s) are outside the configured demonstration range.`
                      : 'Your current demonstration readings are within the configured ranges.'}
                  </p>
                  <button
                    className="banner-button"
                    onClick={() => setActivePage('Investigation')}
                  >
                    Explore pond insights <span>→</span>
                  </button>
                </div>
                <div className="water-visual" aria-hidden="true">
                  <div className="water-circle">≈</div>
                  <div className="water-caption">WATER<br />INTELLIGENCE</div>
                </div>
              </section>

              <section className="section-heading">
                <div>
                  <h2>Water quality indicators</h2>
                  <p>Current readings from the selected pond</p>
                </div>
                <span className="updated-label">Updated {lastUpdated}</span>
              </section>

              <section className="metric-grid">
                {readings.map((sensor) => (
                  <article className="metric-card" key={sensor.name}>
                    <div className="metric-top">
                      <span className="metric-icon">{sensor.icon}</span>
                      <span className={`pill ${sensor.status.toLowerCase()}`}>
                        <span /> {sensor.status}
                      </span>
                    </div>
                    <p className="metric-name">{sensor.name}</p>
                    <div className="metric-value">
                      {sensor.value}<span>{sensor.unit}</span>
                    </div>
                    <div className="metric-range">
                      Expected range: {sensor.min}–{sensor.max} {sensor.unit}
                    </div>
                  </article>
                ))}
              </section>

              <section className="lower-grid">
                <article className="panel chart-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Water quality trends</h2>
                      <p>Illustrative dissolved oxygen trend</p>
                    </div>
                    <span className="chart-period">DEMO</span>
                  </div>
                  <div className="chart-area">
                    <div className="chart-y-labels">
                      <span>8</span><span>6</span><span>4</span><span>2</span>
                    </div>
                    <svg viewBox="0 0 600 180" preserveAspectRatio="none" role="img" aria-label="Illustrative dissolved oxygen trend chart">
                      <defs>
                        <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#25b9a0" stopOpacity=".25" />
                          <stop offset="100%" stopColor="#25b9a0" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {[25, 70, 115, 160].map((y) => (
                        <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#e9eff0" strokeDasharray="4 5" />
                      ))}
                      <path d="M0 105 C45 98 55 115 100 91 S165 83 200 96 S265 60 300 74 S365 93 400 67 S465 79 500 55 S565 65 600 43 L600 180 L0 180 Z" fill="url(#chartFill)" />
                      <path d="M0 105 C45 98 55 115 100 91 S165 83 200 96 S265 60 300 74 S365 93 400 67 S465 79 500 55 S565 65 600 43" fill="none" stroke="#169d89" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </div>
                  <div className="chart-x-labels">
                    <span>06:00</span><span>09:00</span><span>12:00</span><span>15:00</span><span>18:00</span>
                  </div>
                  <div className="chart-note">Illustrative chart data — connect real sensor history in a later development stage.</div>
                </article>

                <article className="panel sensor-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Sensor health</h2>
                      <p>Prototype sensor status overview</p>
                    </div>
                    <button className="text-button" onClick={() => setActivePage('Sensors')}>View all →</button>
                  </div>
                  {readings.map((sensor, index) => (
                    <div className="sensor-row" key={sensor.name}>
                      <div className="sensor-symbol">{['T', 'DO', 'pH', 'S'][index]}</div>
                      <div className="sensor-details">
                        <strong>{sensor.name}</strong>
                        <small>Sensor 0{index + 1}</small>
                      </div>
                      <span className={`sensor-state ${sensor.status.toLowerCase()}`}>
                        {sensor.status}
                      </span>
                    </div>
                  ))}
                </article>
              </section>
            </>
          )}

          {activePage === 'Sensors' && (
            <section className="panel page-panel">
              <div className="panel-heading">
                <div>
                  <h2>Sensor monitoring</h2>
                  <p>Readings and configured ranges for {pond}</p>
                </div>
                <button className="primary-button" onClick={refreshReadings}>↻ Refresh</button>
              </div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Sensor</th><th>Current reading</th><th>Expected range</th><th>Status</th></tr></thead>
                  <tbody>
                    {readings.map((sensor) => (
                      <tr key={sensor.name}>
                        <td>{sensor.name}</td>
                        <td>{sensor.value} {sensor.unit}</td>
                        <td>{sensor.min}–{sensor.max} {sensor.unit}</td>
                        <td><span className={`pill ${sensor.status.toLowerCase()}`}><span />{sensor.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="chart-note">Sensor trust checks such as stuck values, missing data and implausible readings will be implemented in the next development stage.</p>
            </section>
          )}

          {activePage === 'Investigation' && (
            <section className="panel page-panel">
              <div className="eyebrow">INCIDENT FORENSICS</div>
              <h2>Incident investigation workspace</h2>
              <p className="panel-description">Review potential pond events and examine supporting sensor evidence.</p>
              <div className="empty-state">
                <div className="empty-icon">⌕</div>
                <h3>No investigation generated yet</h3>
                <p>The investigation engine will analyze sensor patterns and produce evidence-based findings after the backend and anomaly detection modules are connected.</p>
                <span className="demo-tag">ENGINE UNDER DEVELOPMENT</span>
              </div>
            </section>
          )}

          {activePage === 'Digital Twin' && (
            <section className="panel page-panel">
              <div className="eyebrow">POND SIMULATION</div>
              <h2>Aquaculture Digital Twin</h2>
              <p className="panel-description">Explore a demonstration pond scenario. This slider is a UI preview, not a validated physical model.</p>
              <div className="twin-preview">
                <div className="pond-illustration">
                  <div className="pond-ripple">≈　≈　≈</div>
                  <div className="pond-fish">🐟　🐟</div>
                  <span>{pond}</span>
                </div>
                <div className="simulation-control">
                  <label htmlFor="scenario">Scenario intensity</label>
                  <div className="simulation-value">{simulation}%</div>
                  <input id="scenario" type="range" min="0" max="100" value={simulation} onChange={(e) => setSimulation(Number(e.target.value))} />
                  <div className="range-labels"><span>Low</span><span>High</span></div>
                  <p>Scenario setting for future what-if simulation development.</p>
                </div>
              </div>
            </section>
          )}

          {activePage === 'Reports' && (
            <section className="panel page-panel">
              <div className="eyebrow">DATA SUMMARY</div>
              <h2>Reports and records</h2>
              <p className="panel-description">A snapshot of the current demonstration readings.</p>
              <div className="report-summary">
                <div><span>Selected pond</span><strong>{pond}</strong></div>
                <div><span>Indicators</span><strong>{readings.length}</strong></div>
                <div><span>Warnings</span><strong>{warningCount}</strong></div>
                <div><span>Last refreshed</span><strong>{lastUpdated}</strong></div>
              </div>
              <button className="primary-button" onClick={() => window.print()}>Print this summary</button>
            </section>
          )}

          <footer className="footer">
            <span>© 2026 PONDPROOF AI · Aquaculture intelligence</span>
            <span>Prototype · Simulated readings</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
