import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SolarFrontLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = 'https://solarfront.m2mlogger.com/';
  };

  return (
    <div className="sf-login-root">

      {/* ── LEFT PANEL ── */}
      <div className="sf-login-left">
        <Link to="/" className="sf-login-back">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M10 3L5 8l5 5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back to M2MLogger
        </Link>

        {/* Logo */}
        <div className="sf-login-brand">
          <img src="/logo.png" alt="M2MLogger" className="sf-login-mlogo" />
          <div className="sf-login-divider-v"></div>
          <div className="sf-login-product-name">
            <span className="sf-login-product-accent">Solar</span>FRONT™
          </div>
        </div>

        <div className="sf-login-tagline">A Solar Energy Monitoring Cloud.</div>

        {/* Decorative mini dashboard */}
        <div className="sf-login-dash-preview">
          <div className="sf-dash-header">
            <div className="sf-dash-dot green"></div>
            <div className="sf-dash-dot yellow"></div>
            <div className="sf-dash-dot red"></div>
            <span>Fleet Overview</span>
          </div>

          <div className="sf-dash-stats">
            <div className="sf-dash-stat">
              <div className="sf-dash-stat-val" style={{ color: 'var(--orange)' }}>4.82 MW</div>
              <div className="sf-dash-stat-label">Live Generation</div>
            </div>
            <div className="sf-dash-stat">
              <div className="sf-dash-stat-val" style={{ color: '#22C55E' }}>82.4%</div>
              <div className="sf-dash-stat-label">Avg PR Today</div>
            </div>
            <div className="sf-dash-stat">
              <div className="sf-dash-stat-val" style={{ color: '#60A5FA' }}>18,640</div>
              <div className="sf-dash-stat-label">kWh Generated</div>
            </div>
          </div>

          {/* Mini bar chart */}
          <div className="sf-dash-bars">
            {[10,20,38,55,68,75,80,82,83,84,83,82,80,76,72,65,54,40,28,14].map((h, i) => (
              <div key={i} className="sf-dash-bar" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="sf-dash-x-label">Generation curve — today</div>

          {/* Plant rows */}
          <div className="sf-dash-plants">
            {[
              { name: 'Rajasthan — 2 MW',   pr: 85 },
              { name: 'Gujarat — 500 kW',   pr: 79 },
              { name: 'Punjab — 1.5 MW',    pr: 88 },
            ].map(p => (
              <div className="sf-dash-plant-row" key={p.name}>
                <span className="sf-dash-plant-name">{p.name}</span>
                <div className="sf-dash-plant-bar-wrap">
                  <div className="sf-dash-plant-bar">
                    <div className="sf-dash-plant-fill" style={{ width: `${p.pr}%`, background: p.pr < 80 ? '#FBBF24' : 'var(--orange)' }}/>
                  </div>
                </div>
                <span className="sf-dash-plant-pr" style={{ color: p.pr < 80 ? '#FBBF24' : '#22C55E' }}>PR {p.pr}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="sf-login-stats">
          <div className="sf-login-stat"><span>99%</span>Uptime SLA</div>
          <div className="sf-login-stat-sep"></div>
          <div className="sf-login-stat"><span>18+</span>Inverter Brands</div>
          <div className="sf-login-stat-sep"></div>
          <div className="sf-login-stat"><span>500 MW</span>Fleet Capacity</div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="sf-login-right">
        <div className="sf-login-form-wrap">

          <div className="sf-login-form-header">
            <div className="sf-login-form-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                <circle cx="12" cy="12" r="5"/>
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
              </svg>
            </div>
            <h1 className="sf-login-title">Welcome back</h1>
            <p className="sf-login-subtitle">Sign in to your SolarFRONT™ account</p>
          </div>

          <form className="sf-login-form" onSubmit={handleSubmit}>
            <div className="sf-field-group">
              <label className="sf-label" htmlFor="sf-username">Username</label>
              <div className="sf-input-wrap">
                <svg className="sf-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <input
                  id="sf-username"
                  type="text"
                  className="sf-input"
                  placeholder="Enter your username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div className="sf-field-group">
              <div className="sf-label-row">
                <label className="sf-label" htmlFor="sf-password">Password</label>
                <a href="https://solarfront.m2mlogger.com/SetPassword" target="_blank" rel="noreferrer" className="sf-forgot">
                  Forgot password?
                </a>
              </div>
              <div className="sf-input-wrap">
                <svg className="sf-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input
                  id="sf-password"
                  type={showPw ? 'text' : 'password'}
                  className="sf-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button type="button" className="sf-pw-toggle" onClick={() => setShowPw(!showPw)} tabIndex={-1}>
                  {showPw
                    ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            <button type="submit" className="sf-login-btn">
              Sign In to SolarFRONT™
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>

          <div className="sf-login-support">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Don't have an account? Contact&nbsp;
            <a href="mailto:support@m2mlogger.com">support@m2mlogger.com</a>
          </div>

          <div className="sf-login-footer">
            <Link to="/products/solarfront" className="sf-login-footer-link">About SolarFRONT™</Link>
            <span>·</span>
            <a href="https://www.m2mlogger.com" className="sf-login-footer-link">M2MLogger</a>
            <span>·</span>
            <Link to="#" className="sf-login-footer-link">Privacy Policy</Link>
          </div>

          <div className="sf-login-version">SolarFRONT ver: 2.2.0 &nbsp;·&nbsp; © 2026 M2MLogger</div>
        </div>
      </div>

    </div>
  );
}
