import React, { useState } from 'react';
import DemoForm from '../../components/DemoForm';

const INVERTER_BRANDS = [
  'ABB', 'Delta', 'Fronius', 'Growatt', 'GOODWE Solar', 'HBL',
  'Huawei', 'KSTAR', 'KACO', 'POLYCAB', 'REFUsol', 'Schneider',
  'SMA', 'Statcon Energiaa', 'Sungrow', 'TBEA', 'WAAREE', 'Zever Solar',
];

const WEATHER_SENSORS = [
  { icon: '☀', label: 'Pyranometer', desc: 'GTI & POA irradiance measurement' },
  { icon: '💨', label: 'Anemometer', desc: 'Wind speed & direction' },
  { icon: '🌡', label: 'Module Temperature', desc: 'Panel surface thermal monitoring' },
  { icon: '🌤', label: 'Ambient Temp & Humidity', desc: 'Environmental conditions' },
  { icon: '🌧', label: 'Rain Gauge', desc: 'Precipitation detection & logging' },
  { icon: '📡', label: 'Radiation Sensor', desc: 'Total solar radiation intensity' },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Install IoT Edge Gateways',
    desc: 'LogPRO® or EZLink® hardware is installed at site, connecting to inverters, meters, and weather stations over RS485/Modbus, TCP/IP, or wireless.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Cloud Data Aggregation',
    desc: 'Encrypted data streams into SolarFRONT™ cloud every 5–15 minutes. Redundant storage with 5-year historical data retention.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Dashboards & Analytics',
    desc: 'Live single-line diagrams, PR curves, yield vs irradiance graphs, and automated daily/weekly/monthly reports in PDF & Excel.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    step: '04',
    title: 'SMS / Email Alerts',
    desc: 'Rule-based alarms notify your O&M team instantly on inverter faults, low PR, grid anomalies, and communication failures.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z" />
      </svg>
    ),
  },
];

const PLATFORM_FEATURES = [
  { title: 'Portfolio View', desc: 'Manage all plants from a single dashboard with drill-down to individual inverter strings.' },
  { title: 'All Major Brands', desc: 'Out-of-box driver support for 18+ inverter brands including Huawei, Sungrow, ABB, and Fronius.' },
  { title: 'Self-Service Reporting', desc: 'Automated daily, weekly, and monthly generation reports without manual data entry.' },
  { title: '24×7 Operation', desc: 'Rugged industrial gateways + redundant cloud infrastructure ensure zero blind spots.' },
  { title: 'Zero Export Control', desc: 'Dynamically limit inverter output to meet utility compliance policies in real time.' },
];

const SEGMENTS = [
  {
    title: 'End Customers',
    desc: 'Captive solar owners, rooftop consumers, and C&I facilities who want transparent generation data and automated revenue reports.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Installers & EPC',
    desc: 'Solar EPC contractors and installers who need fast commissioning, remote diagnostics, and SLA reporting for their client portfolio.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: 'O&M Teams',
    desc: 'Operations & maintenance providers who need real-time fault alerts, performance deviation reports, and field visit optimization.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
];

export default function SolarEnergy() {
  const [activeHw, setActiveHw] = useState('logpro');

  return (
    <div className="page-transition">

      {/* ── HERO ── */}
      <section className="solar-hero">
        <div className="solar-hero-left">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            Applications / Solar &amp; Renewables
          </div>
          <h1>Solar PV Plant <span className="accent">SCADA</span> &amp; Monitoring</h1>
          <p className="hero-desc">
            Maximize yield, minimize downtime, and ensure grid compliance. Enterprise-grade
            monitoring for utility-scale solar parks and distributed rooftop assets, powered
            by <strong>SolarFRONT™</strong>.
          </p>
          <div className="hero-cta">
            <a href="#demo" className="btn-orange">Request Solar Demo</a>
            <a href="#how-it-works" className="btn-hero-secondary">
              <span className="play-icon">
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
                  <path d="M1 1l8 5-8 5V1z" fill="currentColor" />
                </svg>
              </span>
              How It Works
            </a>
          </div>
        </div>

        <div className="solar-hero-right">
          {/* Dashboard mockup */}
          <div className="dashboard-mockup">
            <div className="dashboard-titlebar">
              <div className="titlebar-dot" style={{ background: '#FF5F57' }}></div>
              <div className="titlebar-dot" style={{ background: '#FFBC2E' }}></div>
              <div className="titlebar-dot" style={{ background: '#28CA41' }}></div>
              <span className="titlebar-url">cloud.m2mlogger.com / solarfront</span>
            </div>
            <div className="dashboard-header">
              <div className="dash-metric">
                <div className="dash-metric-label">Active Power</div>
                <div className="dash-metric-value" style={{ color: 'var(--orange)' }}>12.4 MW</div>
                <div className="dash-metric-sub dash-green">↑ Peak Output</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Performance Ratio</div>
                <div className="dash-metric-value dash-green">78.5%</div>
                <div className="dash-metric-sub" style={{ color: '#888' }}>● Normal</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Irradiance (WMS)</div>
                <div className="dash-metric-value dash-blue">842 W/m²</div>
              </div>
            </div>
            <div className="dashboard-body">
              <div className="dash-chart-label">Daily Yield (kWh) vs Irradiance</div>
              <div className="mini-bars">
                {[20, 45, 70, 100, 85, 60, 30].map((h, i) => (
                  <div key={i} className="mini-bar" style={{ height: `${h}%` }}></div>
                ))}
              </div>
              <div className="dash-inverter-row">
                {['INV-01', 'INV-02', 'INV-03', 'INV-04'].map((id, i) => (
                  <div key={i} className="dash-inverter-pill" style={{ opacity: i === 2 ? 0.45 : 1 }}>
                    <span className="dash-inv-dot" style={{ background: i === 2 ? '#EF4444' : '#22C55E' }}></span>
                    {id}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating stat card */}
          <div className="solar-float-card">
            <div className="solar-float-label">Today's Generation</div>
            <div className="solar-float-value">48,210 <span>kWh</span></div>
            <div className="solar-float-change">↑ 6.2% vs yesterday</div>
          </div>
        </div>
      </section>

      {/* ── IMPACT METRICS BAND ── */}
      <section className="solar-impact-band">
        <div className="solar-impact-inner">
          <div className="solar-impact-label">Proven results across 526 live plants</div>
          <div className="solar-impact-metrics">
            <div className="solar-impact-item">
              <span className="solar-impact-val">↓ 0.5%</span>
              <span className="solar-impact-desc">Plant Generation Loss</span>
            </div>
            <div className="solar-impact-divider"></div>
            <div className="solar-impact-item">
              <span className="solar-impact-val">↓ 80%</span>
              <span className="solar-impact-desc">Reporting Man Hours</span>
            </div>
            <div className="solar-impact-divider"></div>
            <div className="solar-impact-item">
              <span className="solar-impact-val">99.5%</span>
              <span className="solar-impact-desc">Plant Uptime Achieved</span>
            </div>
            <div className="solar-impact-divider"></div>
            <div className="solar-impact-item">
              <span className="solar-impact-val">↓ 70%</span>
              <span className="solar-impact-desc">Field Visit Man Hours</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── LIVE DEPLOYMENT STATS ── */}
      <section className="section section-gray">
        <div className="solar-stats-grid">
          {[
            { val: '526', label: 'Plants Monitored', sub: 'Across India' },
            { val: '1,374', label: 'Inverters Online', sub: 'Live & reporting' },
            { val: '56,114', label: 'kWh Installed', sub: 'Total capacity managed' },
            { val: '311 GWh', label: 'Energy Generated', sub: 'Cumulatively tracked' },
          ].map((s) => (
            <div className="solar-stat-card" key={s.label}>
              <div className="solar-stat-val">{s.val}</div>
              <div className="solar-stat-label">{s.label}</div>
              <div className="solar-stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SOLARFRONT PLATFORM ── */}
      <section className="section">
        <div className="section-eyebrow">SolarFRONT™ Platform</div>
        <div className="section-header">
          <div>
            <h2>Real-Time PV Energy<br /><span className="accent">Management Cloud</span></h2>
          </div>
          <p className="section-desc">
            One unified platform for plant owners, O&amp;M teams, and EPCs — from commissioning to automated reporting, 24×7.
          </p>
        </div>

        <div className="solar-platform-grid">
          <div className="solar-platform-visual">
            <div className="spv-screen">
              <div className="spv-topbar">
                <span className="spv-logo-dot"></span>
                SolarFRONT™ — Portfolio View
              </div>
              <div className="spv-row">
                <div className="spv-plant">
                  <div className="spv-plant-name">Plant A — Rajasthan 5MW</div>
                  <div className="spv-plant-bar"><div style={{ width: '88%', background: 'var(--orange)' }}></div></div>
                  <div className="spv-plant-meta">PR: 78.5% &nbsp;·&nbsp; Status: <span style={{ color: '#22C55E' }}>●&nbsp;Online</span></div>
                </div>
                <div className="spv-plant">
                  <div className="spv-plant-name">Plant B — Gujarat 2MW</div>
                  <div className="spv-plant-bar"><div style={{ width: '71%', background: '#FBBF24' }}></div></div>
                  <div className="spv-plant-meta">PR: 71.2% &nbsp;·&nbsp; Status: <span style={{ color: '#FBBF24' }}>●&nbsp;Degraded</span></div>
                </div>
                <div className="spv-plant">
                  <div className="spv-plant-name">Plant C — Delhi NCR 100kW</div>
                  <div className="spv-plant-bar"><div style={{ width: '82%', background: 'var(--orange)' }}></div></div>
                  <div className="spv-plant-meta">PR: 82.1% &nbsp;·&nbsp; Status: <span style={{ color: '#22C55E' }}>●&nbsp;Online</span></div>
                </div>
                <div className="spv-legend">
                  <span className="spv-legend-item"><span style={{ color: 'var(--orange)' }}>■</span> Good PR (&gt;75%)</span>
                  <span className="spv-legend-item"><span style={{ color: '#FBBF24' }}>■</span> Degraded</span>
                  <span className="spv-legend-item"><span style={{ color: '#EF4444' }}>■</span> Fault</span>
                </div>
              </div>
            </div>
          </div>

          <div className="solar-platform-features">
            {PLATFORM_FEATURES.map((f) => (
              <div className="spf-item" key={f.title}>
                <div className="spf-check">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7l3.5 3.5 6-7" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <div className="spf-title">{f.title}</div>
                  <div className="spf-desc">{f.desc}</div>
                </div>
              </div>
            ))}
            <div className="spf-cta-row">
              <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '11px 24px' }}>Start Your Savings Today</a>
              <a
                href="/brochure"
                className="spf-brochure-btn"
                onClick={(e) => e.preventDefault()}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Brochure
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="section section-gray" id="how-it-works">
        <div className="section-eyebrow">Simple Deployment</div>
        <div className="section-header">
          <div>
            <h2>How It <span className="accent">Works</span></h2>
          </div>
          <p className="section-desc">
            From hardware install to live dashboards in under 2 days — no custom integration required.
          </p>
        </div>

        <div className="hiw-grid">
          {HOW_IT_WORKS.map((step, i) => (
            <div className="hiw-card" key={step.step}>
              <div className="hiw-step-num">{step.step}</div>
              <div className="hiw-icon">{step.icon}</div>
              <div className="hiw-title">{step.title}</div>
              <p className="hiw-desc">{step.desc}</p>
              {i < HOW_IT_WORKS.length - 1 && <div className="hiw-arrow">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* ── WHAT WE MONITOR ── */}
      <section className="section">
        <div className="section-eyebrow">Complete Visibility</div>
        <div className="section-header">
          <div>
            <h2>What We <span className="accent">Monitor</span></h2>
          </div>
          <p className="section-desc">
            Our hardware gateways integrate with hundreds of protocols to pull data from every critical component of your solar infrastructure.
          </p>
        </div>

        <div className="solar-monitor-grid">
          {[
            {
              icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>,
              title: 'Inverter Analytics',
              desc: 'Real-time DC/AC voltages, currents, frequency, internal temperature, and efficiency. Instant alerts for faults or clipping.',
            },
            {
              icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M12 3v18M3 12h18M18.36 5.64l-12.72 12.72M5.64 5.64l12.72 12.72" /></svg>,
              title: 'Weather Stations (WMS)',
              desc: 'Pyranometers (GTI & POA), anemometers, module temperature sensors, and humidity for accurate PR calculation.',
            },
            {
              icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>,
              title: 'String Monitoring (SMB)',
              desc: 'Pinpoint underperforming panels with String Combiner Box monitoring. Detect blown fuses, shading, and PID degradation.',
            },
            {
              icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>,
              title: 'Zero Export Control',
              desc: 'Dynamically throttle inverter active power to ensure your plant never exports back to the grid, adhering to utility policy.',
            },
            {
              icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
              title: 'Energy Meters',
              desc: 'Integrate Main Incomer, DG, and Load meters to monitor site consumption, self-sufficiency, and grid import/export tariffs.',
            },
            {
              icon: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>,
              title: 'Automated Reporting',
              desc: 'Auto-generate daily, weekly, and monthly generation reports. Export to PDF/Excel or integrate with standard utility portals.',
            },
          ].map((item) => (
            <div className="solar-monitor-card" key={item.title}>
              <div className="solar-monitor-icon">{item.icon}</div>
              <div className="solar-monitor-title">{item.title}</div>
              <p className="solar-monitor-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SUPPORTED INVERTER BRANDS ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Plug-and-Play Compatibility</div>
        <div className="section-header">
          <div>
            <h2>Supported <span className="accent">Inverter Brands</span></h2>
          </div>
          <p className="section-desc">
            Out-of-box driver library for 18+ major brands. No custom integration. Commissioning in hours, not weeks.
          </p>
        </div>

        <div className="inverter-brand-grid">
          {INVERTER_BRANDS.map((brand) => (
            <div className="inverter-brand-pill" key={brand}>{brand}</div>
          ))}
          <div className="inverter-brand-pill inverter-brand-more">+ Many more</div>
        </div>

        <p className="inverter-footnote">
          Don't see your brand?{' '}
          <a href="#demo" className="inverter-footnote-link">Contact us</a>
          {' '}— we add new drivers on request within 2–4 weeks.
        </p>
      </section>

      {/* ── WEATHER SENSORS ── */}
      <section className="section">
        <div className="section-eyebrow">Environmental Monitoring</div>
        <div className="section-header">
          <div>
            <h2>Integrated <span className="accent">Weather Sensors</span></h2>
          </div>
          <p className="section-desc">
            Accurate irradiance and environmental data is the foundation of a reliable Performance Ratio calculation.
          </p>
        </div>

        <div className="weather-sensor-grid">
          {WEATHER_SENSORS.map((s) => (
            <div className="weather-sensor-card" key={s.label}>
              <div className="weather-sensor-emoji">{s.icon}</div>
              <div className="weather-sensor-label">{s.label}</div>
              <div className="weather-sensor-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HARDWARE SELECTION ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Edge Hardware</div>
        <div className="section-header">
          <div>
            <h2>Choose Your <span className="accent">Gateway</span></h2>
          </div>
          <p className="section-desc">
            Both gateways ship pre-configured with SolarFRONT™ firmware. Select based on plant size and communication requirements.
          </p>
        </div>

        <div className="hw-selector-tabs">
          <button
            className={`hw-tab ${activeHw === 'ezlink' ? 'hw-tab-active' : ''}`}
            onClick={() => setActiveHw('ezlink')}
          >
            EZLink™ Series
          </button>
          <button
            className={`hw-tab ${activeHw === 'logpro' ? 'hw-tab-active' : ''}`}
            onClick={() => setActiveHw('logpro')}
          >
            LogPRO™ Series
          </button>
        </div>

        <div className="hw-detail-card">
          {activeHw === 'ezlink' ? (
            <>
              <div className="hw-detail-left">
                <div className="hw-badge hw-badge-orange" style={{ marginBottom: '20px' }}>EZLink®</div>
                <h3 className="hw-detail-name">EZLink™ Series</h3>
                <p className="hw-detail-segment">For residential &amp; light-commercial solar</p>
                <p className="hw-detail-desc">
                  Compact, plug-and-play IoT logger ideal for rooftop systems from 1kW to 100kW.
                  Quick setup via Wi-Fi or 4G with built-in protocol support for residential inverter brands.
                </p>
                <ul className="hw-detail-specs">
                  <li>Plant size: 1 kW – 100 kW</li>
                  <li>Connectivity: Wi-Fi / 4G SIM / Ethernet</li>
                  <li>Protocols: Modbus RTU, TCP, SunSpec</li>
                  <li>Data interval: 5 min (configurable)</li>
                  <li>Install time: &lt; 30 minutes</li>
                  <li>Operating temp: −20°C to +65°C</li>
                </ul>
                <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '8px', display: 'inline-block' }}>Get EZLink™</a>
              </div>
              <div className="hw-detail-right">
                <svg width="220" height="160" viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="30" y="30" width="160" height="100" rx="10" fill="#F6F5F2" stroke="#E5E1DA" strokeWidth="1.5" />
                  <rect x="50" y="52" width="120" height="56" rx="6" fill="#fff" stroke="#E5E1DA" />
                  <circle cx="75" cy="80" r="12" fill="var(--orange)" opacity="0.15" />
                  <circle cx="75" cy="80" r="6" fill="var(--orange)" />
                  <rect x="96" y="72" width="60" height="7" rx="3" fill="#E5E1DA" />
                  <rect x="96" y="84" width="40" height="5" rx="2" fill="#E5E1DA" />
                  <circle cx="166" cy="44" r="5" fill="#22C55E" />
                  <text x="110" y="130" textAnchor="middle" fill="#9A9590" fontSize="12" fontFamily="Inter,sans-serif">EZLink® IoT Gateway</text>
                </svg>
              </div>
            </>
          ) : (
            <>
              <div className="hw-detail-left">
                <div className="hw-badge hw-badge-black" style={{ marginBottom: '20px' }}>LogPRO®</div>
                <h3 className="hw-detail-name">LogPRO™ Series</h3>
                <p className="hw-detail-segment">For commercial &amp; utility-scale solar</p>
                <p className="hw-detail-desc">
                  Industrial-grade cellular gateway engineered for large plants from 100kW to 500MW+.
                  Quad-core processor, dual SIM, and DIN-rail mounting for harsh field conditions.
                </p>
                <ul className="hw-detail-specs">
                  <li>Plant size: 100 kW – 500 MW+</li>
                  <li>Connectivity: 4G LTE Cat-12, Dual SIM, Ethernet</li>
                  <li>Protocols: Modbus, DNP3, IEC 61850, MQTT</li>
                  <li>Data interval: 1 min (configurable to 1s)</li>
                  <li>IP Rating: IP65 / DIN-rail mountable</li>
                  <li>Operating temp: −40°C to +75°C</li>
                </ul>
                <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '8px', display: 'inline-block' }}>Get LogPRO™</a>
              </div>
              <div className="hw-detail-right">
                <svg width="220" height="160" viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="20" y="40" width="180" height="80" rx="8" fill="#2E2E2E" />
                  <rect x="34" y="56" width="70" height="48" rx="4" fill="#1C1C1C" />
                  <rect x="38" y="60" width="62" height="12" rx="2" fill="#333" />
                  <text x="69" y="71" textAnchor="middle" fill="var(--orange)" fontSize="8" fontFamily="monospace">LogPRO™ v3.1</text>
                  <rect x="38" y="76" width="15" height="6" rx="1" fill="#444" />
                  <rect x="56" y="76" width="15" height="6" rx="1" fill="#444" />
                  <rect x="74" y="76" width="15" height="6" rx="1" fill="#444" />
                  <circle cx="155" cy="68" r="5" fill="#22C55E" />
                  <circle cx="171" cy="68" r="5" fill="var(--orange)" opacity="0.8" />
                  <rect x="145" y="82" width="40" height="6" rx="2" fill="#444" />
                  <text x="110" y="140" textAnchor="middle" fill="#9A9590" fontSize="12" fontFamily="Inter,sans-serif">LogPRO® Industrial Gateway</text>
                </svg>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── WHO IT'S FOR ── */}
      <section className="section section-dark">
        <div className="section-eyebrow" style={{ color: 'var(--orange)' }}>Built For Every Stakeholder</div>
        <div className="section-header" style={{ marginBottom: '48px' }}>
          <div>
            <h2 className="on-dark">Who Uses <span className="accent">SolarFRONT™</span></h2>
          </div>
          <p className="section-desc" style={{ color: '#A09A94' }}>
            Whether you own 1 rooftop or manage 500 plants, SolarFRONT™ scales to your operational model.
          </p>
        </div>

        <div className="segments-grid">
          {SEGMENTS.map((seg) => (
            <div className="segment-card" key={seg.title}>
              <div className="segment-icon">{seg.icon}</div>
              <div className="segment-title">{seg.title}</div>
              <p className="segment-desc">{seg.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA + DEMO FORM ── */}
      <section className="cta-section" id="demo">
        <div className="cta-left">
          <div className="section-eyebrow section-eyebrow-dark" style={{ marginBottom: '16px' }}>Get Started</div>
          <h2 className="cta-heading">Deploy SolarFRONT™<br />On Your Plant <span className="accent">Today</span></h2>
          <ul className="cta-points">
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <circle cx="9" cy="9" r="7" /><path d="M9 5v4l3 3" />
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Retrofit Any Existing Plant</div>
                <div className="cta-point-desc">LogPRO hardware communicates with legacy inverters and existing meters — no rip-and-replace.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M9 2l2 5h5l-4 3 1.5 5L9 12l-4.5 3L6 10 2 7h5z" />
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Utility-Scale Ready</div>
                <div className="cta-point-desc">Proven architecture for plants from 1 kW rooftop to 500 MW+ solar parks.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M4 9l4 4 6-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Live in Under 2 Days</div>
                <div className="cta-point-desc">Pre-configured hardware + cloud setup means your first dashboard is live the same week.</div>
              </div>
            </li>
          </ul>
        </div>
        <DemoForm />
      </section>

    </div>
  );
}
