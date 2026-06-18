import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DemoForm from '../../components/DemoForm';

const CORE_CAPABILITIES = [
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    title: 'Live Emission Mapping',
    desc: 'GIS-based station map showing real-time AQI, PM2.5, and SO₂ levels at every monitoring point — colour-coded by CPCB standard limits.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>,
    title: 'Regulatory API Push',
    desc: 'Automatic data submission to CPCB and SPCB servers via the official regulatory API — eliminating manual uploads and compliance penalties.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>,
    title: 'Remote Calibration',
    desc: 'Schedule and trigger zero/span calibration of analyzers from the cloud — no field visits, full audit trail of every calibration event.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    title: 'SMS / Email Alerts',
    desc: 'Instant notifications when any parameter exceeds CPCB or custom thresholds. Separate alert profiles for operators, managers, and regulators.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>,
    title: 'Multi-Station Dashboard',
    desc: 'Unified view across all AQMS, CEMS, and WQMS stations. Compare stations, identify outliers, and drill down to individual sensor readings.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    title: 'Secure & 99% Uptime',
    desc: 'Enterprise-grade infrastructure with TLS encryption, role-based access, firewall protection, and 99% uptime SLA for continuous regulatory data delivery.',
  },
];

const PLATFORM_TABS = [
  {
    label: 'AQMS',
    title: 'Ambient Air Quality Monitoring',
    desc: 'Monitor AQI and individual pollutants at every station in real time. Auto-calculate AQI from raw analyzer data and push to CPCB portal on schedule.',
    points: [
      'AQI computation from PM2.5, PM10, SO₂, NO₂, CO, O₃, NH₃',
      'Station health status — online, offline, calibrating',
      'CPCB colour-coded AQI bands (Good / Moderate / Poor / Severe)',
      'Trend charts and pollutant correlation analysis',
    ],
  },
  {
    label: 'CEMS',
    title: 'Continuous Emission Monitoring',
    desc: 'Stack emission monitoring for industries under CPCB/SPCB consent conditions. Auto-push data to regulatory portal and flag limit exceedances instantly.',
    points: [
      'Stack parameters: SPM, SO₂, NOₓ, HCl, HF, NH₃',
      'Flow rate, temperature, moisture correction',
      'Exceedance alerts with SMS to SPCB-defined contacts',
      'Monthly emission load reports for consent compliance',
    ],
  },
  {
    label: 'WQMS',
    title: 'Water Quality Monitoring',
    desc: 'Online water quality monitoring stations at rivers, drains, and effluent discharge points — with automatic CPCB OCEMS data push.',
    points: [
      'Parameters: pH, DO, BOD, COD, TSS, conductivity, temperature',
      'Flow-proportional composite sampling triggers',
      'Effluent discharge compliance vs consent limits',
      'River stretch water quality mapping',
    ],
  },
  {
    label: 'Compliance',
    title: 'Automated Regulatory Reporting',
    desc: 'EnviroFRONT\'s compliance engine handles CPCB/SPCB data submission automatically — so your team spends zero time on manual uploads.',
    points: [
      'Auto-push to CPCB CAAQMS / OCEMS / WQMS portals',
      'Data gap detection and substitute value flagging',
      'Compliance status dashboard with submission audit trail',
      'Monthly, quarterly, and annual report generation',
    ],
  },
];

const METRICS = [
  { val: '99%',  label: 'Platform Uptime SLA' },
  { val: 'CPCB', label: 'API Compliant' },
  { val: '6',    label: 'Station Types Supported' },
  { val: '1 min', label: 'Data Refresh Interval' },
];

const USE_CASES = [
  { icon: '🏭', title: 'Industries & Factories',      desc: 'CEMS for thermal power plants, cement, steel, paper, and chemical industries under CPCB consent conditions.' },
  { icon: '🌆', title: 'Urban AQMS Networks',          desc: 'Municipal AQMS stations for smart cities, pollution control boards, and ministry deployments.' },
  { icon: '🌊', title: 'River & Water Bodies',          desc: 'WQMS at river monitoring stations, CETP outlets, and industrial effluent discharge points.' },
  { icon: '⛏', title: 'Mining & Quarrying',           desc: 'Fugitive dust and SPM monitoring at mine lease boundaries and nearby habitations.' },
  { icon: '✈', title: 'Airports & Ports',              desc: 'Air quality monitoring at aviation hubs and port areas for community health compliance.' },
  { icon: '💊', title: 'Pharma & Chemical',            desc: 'Multi-parameter stack and ambient monitoring for pharmaceutical and specialty chemical manufacturers.' },
];

const STATION_DATA = [
  { id: 'AQMS-01 Delhi',    aqi: 142, status: 'Poor',     sc: '#FBBF24' },
  { id: 'AQMS-02 Noida',    aqi: 88,  status: 'Moderate', sc: '#22C55E' },
  { id: 'CEMS-01 Plant-A',  aqi: 62,  status: 'Good',     sc: '#22C55E' },
];

export default function EnviroFront() {
  const [activeTab, setActiveTab] = useState(0);
  const tab = PLATFORM_TABS[activeTab];

  return (
    <div className="page-transition">

      {/* ── HERO ── */}
      <section className="solar-hero">
        <div className="solar-hero-left">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            Cloud Platform / Environmental Monitoring
          </div>
          <div className="env-category-chips">
            {['AQMS', 'CEMS', 'WQMS', 'CPCB Compliant', '99% Uptime'].map(c => (
              <span className="env-chip" key={c}>{c}</span>
            ))}
          </div>
          <h1><span className="accent">EnviroFRONT®</span></h1>
          <p style={{ fontSize: '13px', color: 'var(--gray-light)', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
            Real-Time Environment Monitoring Cloud
          </p>
          <p className="hero-desc">
            Advanced, highly scalable, enterprise-wide environmental monitoring cloud.
            Monitor AQMS, CEMS, and WQMS stations in real time — with automatic CPCB/SPCB
            regulatory API push and remote calibration from any device.
          </p>
          <div className="hero-cta">
            <Link to="/products/envirofront/login" className="btn-orange">Launch EnviroFRONT®</Link>
            <a href="#demo" className="btn-hero-secondary">
              <span className="play-icon">
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M1 1l8 5-8 5V1z" fill="currentColor"/></svg>
              </span>
              Request Demo
            </a>
          </div>
        </div>

        <div className="solar-hero-right">
          <div className="dashboard-mockup">
            <div className="dashboard-titlebar">
              <div className="titlebar-dot" style={{ background: '#FF5F57' }}></div>
              <div className="titlebar-dot" style={{ background: '#FFBC2E' }}></div>
              <div className="titlebar-dot" style={{ background: '#28CA41' }}></div>
              <span className="titlebar-url">envirofront.m2mlogger.com / stations</span>
            </div>

            <div className="dashboard-header">
              <div className="dash-metric">
                <div className="dash-metric-label">Stations Online</div>
                <div className="dash-metric-value" style={{ color: '#22C55E' }}>14 / 16</div>
                <div className="dash-metric-sub" style={{ color: '#888' }}>2 calibrating</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">City AQI</div>
                <div className="dash-metric-value" style={{ color: '#FBBF24' }}>142</div>
                <div className="dash-metric-sub" style={{ color: '#FBBF24' }}>● Poor</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">CPCB Submissions</div>
                <div className="dash-metric-value" style={{ color: 'var(--orange)' }}>100%</div>
                <div className="dash-metric-sub dash-green">Today on time</div>
              </div>
            </div>

            <div className="dashboard-body">
              <div className="dash-chart-label">Station Network — Live AQI</div>
              <div className="sg-feeder-grid">
                {STATION_DATA.map(s => (
                  <div className="sg-feeder-row" key={s.id}>
                    <div className="sg-feeder-id" style={{ minWidth: '110px' }}>{s.id}</div>
                    <div className="sg-feeder-bar-wrap">
                      <div className="sg-feeder-bar">
                        <div className="sg-feeder-fill" style={{ width: `${Math.min(s.aqi / 2, 100)}%`, background: s.aqi > 100 ? '#FBBF24' : '#22C55E' }}/>
                      </div>
                    </div>
                    <div className="sg-feeder-kw" style={{ color: s.sc }}>AQI {s.aqi}</div>
                  </div>
                ))}
              </div>

              <div className="dash-chart-label" style={{ marginTop: '10px' }}>PM2.5 — Last 12 hrs (µg/m³)</div>
              <div className="mini-bars" style={{ height: '44px' }}>
                {[42,48,55,60,72,85,90,88,82,78,68,62].map((h, i) => (
                  <div key={i} className="mini-bar" style={{ height: `${h}%`, background: h > 80 ? '#EF4444' : h > 60 ? '#FBBF24' : 'var(--orange)' }}/>
                ))}
              </div>
            </div>
          </div>

          <div className="solar-float-card">
            <div className="solar-float-label">CPCB Push Status</div>
            <div className="solar-float-value" style={{ fontSize: '13px', color: '#22C55E', lineHeight: 1.4 }}>
              All 16 stations ✓
            </div>
            <div className="solar-float-change" style={{ color: '#22C55E' }}>Last push: 2 min ago</div>
          </div>
        </div>
      </section>

      {/* ── METRICS BAND ── */}
      <section className="solar-impact-band">
        <div className="solar-impact-inner">
          <div className="solar-impact-label">Regulatory-grade environmental monitoring — built for compliance</div>
          <div className="solar-impact-metrics">
            {METRICS.map((m, i, arr) => (
              <React.Fragment key={m.label}>
                <div className="solar-impact-item">
                  <span className="solar-impact-val">{m.val}</span>
                  <span className="solar-impact-desc">{m.label}</span>
                </div>
                {i < arr.length - 1 && <div className="solar-impact-divider"></div>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAPABILITIES ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Platform Capabilities</div>
        <div className="section-header">
          <div><h2>Built for <span className="accent">Regulatory Compliance</span></h2></div>
          <p className="section-desc">
            Every feature designed around CPCB/SPCB requirements — so your monitoring system never becomes a compliance liability.
          </p>
        </div>
        <div className="solar-monitor-grid" style={{ marginTop: '48px' }}>
          {CORE_CAPABILITIES.map(c => (
            <div className="solar-monitor-card" key={c.title}>
              <div className="solar-monitor-icon">{c.icon}</div>
              <div className="solar-monitor-title">{c.title}</div>
              <p className="solar-monitor-desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PLATFORM TABS ── */}
      <section className="section">
        <div className="section-eyebrow">Monitoring Domains</div>
        <div className="section-header">
          <div><h2>One Platform, <span className="accent">Every Domain</span></h2></div>
          <p className="section-desc">
            AQMS, CEMS, and WQMS — all managed from a single EnviroFRONT® dashboard with unified compliance reporting.
          </p>
        </div>
        <div style={{ marginTop: '48px' }}>
          <div className="hw-selector-tabs">
            {PLATFORM_TABS.map((t, i) => (
              <button key={t.label} className={`hw-tab ${activeTab === i ? 'hw-tab-active' : ''}`} onClick={() => setActiveTab(i)}>{t.label}</button>
            ))}
          </div>
          <div className="hw-detail-card" style={{ marginTop: '0', borderTopLeftRadius: '0' }}>
            <div className="hw-detail-left">
              <h3 className="hw-detail-name" style={{ fontSize: '22px' }}>{tab.title}</h3>
              <p className="hw-detail-desc" style={{ marginTop: '12px' }}>{tab.desc}</p>
              <ul className="hw-detail-specs" style={{ marginTop: '20px' }}>
                {tab.points.map(p => <li key={p}>{p}</li>)}
              </ul>
              <Link to="/products/envirofront/login" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '24px', display: 'inline-block' }}>
                Open EnviroFRONT®
              </Link>
            </div>
            <div className="hw-detail-right">
              <svg width="240" height="170" viewBox="0 0 240 170" fill="none">
                {activeTab === 0 && <>
                  <rect x="10" y="10" width="220" height="150" rx="8" fill="#F6F5F2" stroke="#E5E1DA"/>
                  <circle cx="120" cy="85" r="55" fill="none" stroke="#E5E1DA" strokeWidth="12"/>
                  <circle cx="120" cy="85" r="55" fill="none" stroke="#FBBF24" strokeWidth="12" strokeDasharray="173 173" strokeDashoffset="69" strokeLinecap="round" transform="rotate(-90 120 85)"/>
                  <text x="120" y="79" textAnchor="middle" fill="#2E2E2E" fontSize="22" fontFamily="var(--font-display)" fontWeight="700">142</text>
                  <text x="120" y="96" textAnchor="middle" fill="#FBBF24" fontSize="11" fontFamily="Inter,sans-serif" fontWeight="600">AQI — Poor</text>
                  <text x="120" y="158" textAnchor="middle" fill="#9A9590" fontSize="11" fontFamily="Inter,sans-serif">Live AQI Gauge</text>
                </>}
                {activeTab === 1 && <>
                  <rect x="10" y="10" width="220" height="150" rx="8" fill="#1C1C1C"/>
                  {[
                    { label: 'SPM',  val: '48 mg/m³',  ok: true },
                    { label: 'SO₂',  val: '182 mg/m³', ok: false },
                    { label: 'NOₓ',  val: '124 mg/m³', ok: true },
                  ].map((r, i) => (
                    <g key={r.label}>
                      <rect x="20" y={28 + i * 38} width="200" height="28" rx="4" fill="#2E2E2E"/>
                      <text x="32" y={47 + i * 38} fill="#9A9590" fontSize="10" fontFamily="monospace">{r.label}</text>
                      <text x="90" y={47 + i * 38} fill={r.ok ? '#22C55E' : '#EF4444'} fontSize="12" fontFamily="var(--font-display)" fontWeight="700">{r.val}</text>
                      <text x="196" y={47 + i * 38} textAnchor="end" fill={r.ok ? '#22C55E' : '#EF4444'} fontSize="10">{r.ok ? '✓ OK' : '▲ High'}</text>
                    </g>
                  ))}
                  <text x="120" y="158" textAnchor="middle" fill="#9A9590" fontSize="11" fontFamily="Inter,sans-serif">Stack CEMS live readings</text>
                </>}
                {activeTab === 2 && <>
                  <rect x="10" y="10" width="220" height="150" rx="8" fill="#F6F5F2" stroke="#E5E1DA"/>
                  {[
                    { l: 'pH',          v: '7.4',    c: '#22C55E' },
                    { l: 'DO (mg/L)',   v: '6.8',    c: '#22C55E' },
                    { l: 'COD (mg/L)', v: '186',    c: '#FBBF24' },
                    { l: 'TSS (mg/L)', v: '42',     c: '#22C55E' },
                  ].map((p, i) => (
                    <g key={p.l}>
                      <rect x={i < 2 ? 16 : 124} y={i % 2 === 0 ? 26 : 94} width="100" height="52" rx="6" fill="#fff" stroke="#E5E1DA"/>
                      <text x={i < 2 ? 66 : 174} y={i % 2 === 0 ? 52 : 120} textAnchor="middle" fill={p.c} fontSize="16" fontFamily="var(--font-display)" fontWeight="700">{p.v}</text>
                      <text x={i < 2 ? 66 : 174} y={i % 2 === 0 ? 67 : 135} textAnchor="middle" fill="#9A9590" fontSize="9">{p.l}</text>
                    </g>
                  ))}
                  <text x="120" y="160" textAnchor="middle" fill="#9A9590" fontSize="11" fontFamily="Inter,sans-serif">WQMS live parameters</text>
                </>}
                {activeTab === 3 && <>
                  <rect x="10" y="10" width="220" height="150" rx="8" fill="#F6F5F2" stroke="#E5E1DA"/>
                  <rect x="20" y="22" width="200" height="28" rx="4" fill="#fff" stroke="#E5E1DA"/>
                  <text x="30" y="41" fill="var(--orange)" fontSize="11" fontFamily="var(--font-display)" fontWeight="700">CPCB Submission Log</text>
                  {[
                    { time: '06:00', status: '✓ Pushed', c: '#22C55E' },
                    { time: '07:00', status: '✓ Pushed', c: '#22C55E' },
                    { time: '08:00', status: '✓ Pushed', c: '#22C55E' },
                    { time: '09:00', status: '⟳ Pending', c: '#FBBF24' },
                  ].map((r, i) => (
                    <g key={r.time}>
                      <rect x="20" y={58 + i * 22} width="200" height="16" rx="3" fill={i % 2 === 0 ? '#F6F5F2' : '#fff'}/>
                      <text x="30" y={71 + i * 22} fill="#6A6560" fontSize="10" fontFamily="monospace">{r.time}</text>
                      <text x="195" y={71 + i * 22} textAnchor="end" fill={r.c} fontSize="10" fontWeight="600">{r.status}</text>
                    </g>
                  ))}
                  <text x="120" y="158" textAnchor="middle" fill="#9A9590" fontSize="11" fontFamily="Inter,sans-serif">Regulatory submission audit trail</text>
                </>}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Who Uses EnviroFRONT®</div>
        <div className="section-header">
          <div><h2>Built for <span className="accent">Every Regulated Industry</span></h2></div>
          <p className="section-desc">Any facility with a CPCB or SPCB consent condition for environmental monitoring.</p>
        </div>
        <div className="env-extra-grid" style={{ marginTop: '48px' }}>
          {USE_CASES.map(u => (
            <div className="env-extra-card" key={u.title}>
              <div className="energy-sector-emoji">{u.icon}</div>
              <div className="env-extra-title">{u.title}</div>
              <p className="env-extra-desc">{u.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── DARK INFRA ── */}
      <section className="section section-dark">
        <div className="section-eyebrow" style={{ color: 'var(--orange)' }}>Infrastructure</div>
        <div className="section-header" style={{ marginBottom: '48px' }}>
          <div><h2 className="on-dark">Secure, Compliant <span className="accent">Architecture</span></h2></div>
          <p className="section-desc" style={{ color: '#A09A94' }}>
            Designed for continuous, uninterrupted regulatory data delivery — 24×7, 365 days.
          </p>
        </div>
        <div className="energy-report-grid">
          {[
            { icon: '🔒', title: 'End-to-End Encryption',   desc: 'TLS 1.3 in transit, AES-256 at rest. Role-based access ensures field operators, managers, and regulators see only their authorised data.' },
            { icon: '☁', title: 'Multi-Region Redundancy',  desc: '99% uptime SLA with automatic failover — regulatory data submissions never miss even during planned maintenance.' },
            { icon: '🗄', title: 'Big-Data Time Series',     desc: 'High-frequency environmental data stored and queryable for years — run historical trend analysis on 1-minute interval readings.' },
            { icon: '🔌', title: 'Regulatory API Ready',     desc: 'Pre-integrated with CPCB CAAQMS, OCEMS, and WQMS portals. Also supports SPCB-specific APIs and custom regulatory endpoints.' },
          ].map(r => (
            <div className="energy-report-card" key={r.title}>
              <div className="energy-report-icon">{r.icon}</div>
              <div className="energy-report-title">{r.title}</div>
              <p className="energy-report-desc">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section" id="demo">
        <div className="cta-left">
          <div className="section-eyebrow section-eyebrow-dark" style={{ marginBottom: '16px' }}>Get Started</div>
          <h2 className="cta-heading">Automate Your<br />Compliance on <span className="accent">EnviroFRONT®</span></h2>
          <ul className="cta-points">
            <li className="cta-point">
              <div className="cta-icon"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5"><circle cx="9" cy="9" r="7"/><path d="M9 5v4l3 3"/></svg></div>
              <div>
                <div className="cta-point-title">Live in Under 48 Hours</div>
                <div className="cta-point-desc">Analyzers connect to the cloud — CPCB API push active from day one.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg></div>
              <div>
                <div className="cta-point-title">Zero Manual Uploads</div>
                <div className="cta-point-desc">CPCB and SPCB data submissions happen automatically — no staff effort, no missed deadlines.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M4 9l4 4 6-7" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
              <div>
                <div className="cta-point-title">AQMS + CEMS + WQMS in One</div>
                <div className="cta-point-desc">Monitor all station types from a single platform — no separate software for each domain.</div>
              </div>
            </li>
          </ul>
          <Link to="/products/envirofront/login" className="btn-orange" style={{ marginTop: '28px', display: 'inline-block' }}>
            Launch EnviroFRONT® →
          </Link>
        </div>
        <DemoForm />
      </section>
    </div>
  );
}
