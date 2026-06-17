import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function WebFrontLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = 'https://webfront.m2mlogger.com/';
  };

  const DEVICE_CARDS = [
    { label: 'Energy Meter',  val: '284 kW',   proto: 'Modbus', c: 'var(--orange)' },
    { label: 'Temp Sensor',   val: '−18.4°C',  proto: 'MQTT',   c: '#3B82F6' },
    { label: 'Flow Meter',    val: '42 m³/hr', proto: 'OPC-UA', c: '#22C55E' },
    { label: 'AQ Station',    val: 'AQI 88',   proto: 'SDI-12', c: '#FBBF24' },
  ];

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

        <div className="sf-login-brand">
          <img src="/logo.png" alt="M2MLogger" className="sf-login-mlogo" />
          <div className="sf-login-divider-v"></div>
          <div className="sf-login-product-name">
            <span className="sf-login-product-accent">Web</span>FRONT
          </div>
        </div>

        <div className="sf-login-tagline">Universal IoT Cloud Platform.</div>

        {/* Decorative mini dashboard */}
        <div className="sf-login-dash-preview">
          <div className="sf-dash-header">
            <div className="sf-dash-dot green"></div>
            <div className="sf-dash-dot yellow"></div>
            <div className="sf-dash-dot red"></div>
            <span>Device Overview</span>
          </div>

          <div className="sf-dash-stats">
            <div className="sf-dash-stat">
              <div className="sf-dash-stat-val" style={{ color: '#22C55E' }}>248</div>
              <div className="sf-dash-stat-label">Devices Online</div>
            </div>
            <div className="sf-dash-stat">
              <div className="sf-dash-stat-val" style={{ color: 'var(--orange)' }}>12.4K</div>
              <div className="sf-dash-stat-label">Points / min</div>
            </div>
            <div className="sf-dash-stat">
              <div className="sf-dash-stat-val" style={{ color: '#FBBF24' }}>5</div>
              <div className="sf-dash-stat-label">Active Alarms</div>
            </div>
          </div>

          {/* Protocol badges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '10px' }}>
            {['Modbus', 'MQTT', 'OPC-UA', 'DNP3', 'BACnet', 'REST'].map((p, i) => {
              const colors = ['var(--orange)', '#3B82F6', '#22C55E', '#FBBF24', '#8B5CF6', '#EF4444'];
              return (
                <span key={p} style={{ fontSize: '8px', fontWeight: 700, padding: '2px 6px', borderRadius: '10px', background: `${colors[i]}22`, color: colors[i], fontFamily: 'monospace' }}>{p}</span>
              );
            })}
          </div>

          {/* Device rows */}
          <div className="sf-dash-plants">
            {DEVICE_CARDS.map(d => (
              <div className="sf-dash-plant-row" key={d.label}>
                <span className="sf-dash-plant-name">{d.label}</span>
                <div className="sf-dash-plant-bar-wrap">
                  <div className="sf-dash-plant-bar">
                    <div className="sf-dash-plant-fill" style={{ width: '80%', background: d.c }}/>
                  </div>
                </div>
                <span className="sf-dash-plant-pr" style={{ color: d.c }}>{d.val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="sf-login-stats">
          <div className="sf-login-stat"><span>99%</span>Uptime SLA</div>
          <div className="sf-login-stat-sep"></div>
          <div className="sf-login-stat"><span>14+</span>Protocols</div>
          <div className="sf-login-stat-sep"></div>
          <div className="sf-login-stat"><span>Any</span>Device</div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="sf-login-right">
        <div className="sf-login-form-wrap">

          <div className="sf-login-form-header">
            <div className="sf-login-form-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                <rect x="1" y="6" width="22" height="12" rx="2"/><path d="M12 12h.01"/>
              </svg>
            </div>
            <h1 className="sf-login-title">Welcome back</h1>
            <p className="sf-login-subtitle">Sign in to your WebFRONT account</p>
          </div>

          <form className="sf-login-form" onSubmit={handleSubmit}>
            <div className="sf-field-group">
              <label className="sf-label" htmlFor="wf-username">Username</label>
              <div className="sf-input-wrap">
                <svg className="sf-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <input id="wf-username" type="text" className="sf-input" placeholder="Enter your username"
                  value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" required />
              </div>
            </div>

            <div className="sf-field-group">
              <div className="sf-label-row">
                <label className="sf-label" htmlFor="wf-password">Password</label>
                <a href="https://webfront.m2mlogger.com/SetPassword" target="_blank" rel="noreferrer" className="sf-forgot">Forgot password?</a>
              </div>
              <div className="sf-input-wrap">
                <svg className="sf-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input id="wf-password" type={showPw ? 'text' : 'password'} className="sf-input" placeholder="Enter your password"
                  value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required />
                <button type="button" className="sf-pw-toggle" onClick={() => setShowPw(!showPw)} tabIndex={-1}>
                  {showPw
                    ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            <button type="submit" className="sf-login-btn">
              Sign In to WebFRONT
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
            <Link to="/products/webfront" className="sf-login-footer-link">About WebFRONT</Link>
            <span>·</span>
            <a href="https://www.m2mlogger.com" className="sf-login-footer-link">M2MLogger</a>
            <span>·</span>
            <Link to="#" className="sf-login-footer-link">Privacy Policy</Link>
          </div>

          <div className="sf-login-version">WebFRONT ver: 2.2.0 &nbsp;·&nbsp; © 2026 M2MLogger</div>
        </div>
      </div>
    </div>
  );
}
