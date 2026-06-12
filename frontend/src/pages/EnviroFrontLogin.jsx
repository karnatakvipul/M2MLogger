import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function EnviroFrontLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = 'https://envirofront.m2mlogger.com/';
  };

  return (
    <div className="sf-login-root">

      {/* ── LEFT PANEL ── */}
      <div className="sf-login-left" style={{ background: '#1a2a1a' }}>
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
            <span className="sf-login-product-accent">Enviro</span>FRONT®
          </div>
        </div>

        <div className="sf-login-tagline">Real-Time Environment Monitoring Cloud.</div>

        {/* Decorative mini dashboard */}
        <div className="sf-login-dash-preview">
          <div className="sf-dash-header">
            <div className="sf-dash-dot green"></div>
            <div className="sf-dash-dot yellow"></div>
            <div className="sf-dash-dot red"></div>
            <span>Station Network</span>
          </div>

          <div className="sf-dash-stats">
            <div className="sf-dash-stat">
              <div className="sf-dash-stat-val" style={{ color: '#22C55E' }}>14 / 16</div>
              <div className="sf-dash-stat-label">Stations Online</div>
            </div>
            <div className="sf-dash-stat">
              <div className="sf-dash-stat-val" style={{ color: '#FBBF24' }}>142</div>
              <div className="sf-dash-stat-label">City AQI</div>
            </div>
            <div className="sf-dash-stat">
              <div className="sf-dash-stat-val" style={{ color: 'var(--orange)' }}>100%</div>
              <div className="sf-dash-stat-label">CPCB Uptime</div>
            </div>
          </div>

          {/* AQI gauge strip */}
          <div style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '9px', color: '#555', marginBottom: '4px' }}>AQI Scale</div>
            <div style={{ display: 'flex', height: '10px', borderRadius: '5px', overflow: 'hidden' }}>
              {[['#22C55E','Good'],['#A3E635','Satisf.'],['#FBBF24','Mod.'],['#F97316','Poor'],['#EF4444','V.Poor'],['#7C3AED','Severe']].map(([c,l]) => (
                <div key={l} style={{ flex: 1, background: c, opacity: 0.8 }} title={l}/>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8px', color: '#555', marginTop: '2px' }}>
              <span>0</span><span>50</span><span>100</span><span>200</span><span>300</span><span>400+</span>
            </div>
          </div>

          {/* Station rows */}
          <div className="sf-dash-plants">
            {[
              { name: 'AQMS-01 Delhi',   val: 'AQI 142', c: '#FBBF24' },
              { name: 'AQMS-02 Noida',   val: 'AQI 88',  c: '#22C55E' },
              { name: 'CEMS-01 Plant-A', val: 'SPM OK',  c: '#22C55E' },
            ].map(s => (
              <div className="sf-dash-plant-row" key={s.name}>
                <span className="sf-dash-plant-name">{s.name}</span>
                <div className="sf-dash-plant-bar-wrap">
                  <div className="sf-dash-plant-bar">
                    <div className="sf-dash-plant-fill" style={{ width: '85%', background: s.c }}/>
                  </div>
                </div>
                <span className="sf-dash-plant-pr" style={{ color: s.c }}>{s.val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="sf-login-stats">
          <div className="sf-login-stat"><span>99%</span>Uptime SLA</div>
          <div className="sf-login-stat-sep"></div>
          <div className="sf-login-stat"><span>CPCB</span>API Compliant</div>
          <div className="sf-login-stat-sep"></div>
          <div className="sf-login-stat"><span>3-in-1</span>AQMS+CEMS+WQMS</div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="sf-login-right">
        <div className="sf-login-form-wrap">

          <div className="sf-login-form-header">
            <div className="sf-login-form-icon" style={{ background: '#F0FFF4' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="1.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <h1 className="sf-login-title">Welcome back</h1>
            <p className="sf-login-subtitle">Sign in to your EnviroFRONT® account</p>
          </div>

          <form className="sf-login-form" onSubmit={handleSubmit}>
            <div className="sf-field-group">
              <label className="sf-label" htmlFor="ef-username">Username</label>
              <div className="sf-input-wrap">
                <svg className="sf-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <input id="ef-username" type="text" className="sf-input" placeholder="Enter your username"
                  value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" required />
              </div>
            </div>

            <div className="sf-field-group">
              <div className="sf-label-row">
                <label className="sf-label" htmlFor="ef-password">Password</label>
                <a href="https://envirofront.m2mlogger.com/SetPassword" target="_blank" rel="noreferrer" className="sf-forgot">Forgot password?</a>
              </div>
              <div className="sf-input-wrap">
                <svg className="sf-input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input id="ef-password" type={showPw ? 'text' : 'password'} className="sf-input" placeholder="Enter your password"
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
              Sign In to EnviroFRONT®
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
            <Link to="/products/envirofront" className="sf-login-footer-link">About EnviroFRONT®</Link>
            <span>·</span>
            <a href="https://www.m2mlogger.com" className="sf-login-footer-link">M2MLogger</a>
            <span>·</span>
            <Link to="#" className="sf-login-footer-link">Privacy Policy</Link>
          </div>

          <div className="sf-login-version">EnviroFRONT® ver: 2.2.0 &nbsp;·&nbsp; © 2026 M2MLogger</div>
        </div>
      </div>
    </div>
  );
}
