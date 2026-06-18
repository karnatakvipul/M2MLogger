import React, { useState } from 'react';
import DemoForm from '../../components/DemoForm';

const ANALYZER_BRANDS = [
  'Codel', 'Dynoptic', 'Emerson', 'Enva', 'Forbes Marshall', 'Fuji',
  'Go Scientific', 'Hach', 'Horiba', 'LKS', 'Opsis', 'Prima',
  'Shimadzu', 'Sick', 'Systea', 'Thermosfisher', 'Xylem',
];

const TRUSTED_CLIENTS = [
  'ACC', 'Adani Group', 'Birla Group', 'DSCL',
  'GAIL Group', 'Hero Sugar', 'Jindal Steel & Power', 'Sun Pharma',
];

const SECTORS = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 20h20M4 20V10l8-6 8 6v10" /><rect x="9" y="14" width="6" height="6" />
      </svg>
    ),
    title: 'Industry',
    items: ['Continuous Emission Monitoring (CEMS)', 'Ambient Air Quality Monitoring (AQMS)', 'Water Quality Monitoring (WQMS)'],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    title: 'Smart Cities',
    items: ['Drinking Water Quality Monitoring', 'Noise Pollution Monitoring', 'Solid Waste Management'],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Regulators',
    items: ['Centralised software for CEMS, AQMS & WQMS', 'Real-time alerts as per statutory thresholds', 'CPCB & SPCB data submission portal'],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a5 5 0 0 0-5 5c0 3.5 5 11 5 11s5-7.5 5-11a5 5 0 0 0-5-5z" /><circle cx="12" cy="7" r="2" />
      </svg>
    ),
    title: 'Treatment Plants',
    items: ['Remote monitoring of treatment plant', 'Predictive maintenance analytics', 'Faster O&M turnaround'],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: 'Analyzer OEM',
    items: ['Online monitoring for analyzers', 'Online diagnostics & health checks', 'Remote calibration check services'],
  },
];

const PLATFORM_FEATURES = [
  { title: 'CPCB Compliant', desc: 'Data format and transfer fully compliant with CPCB/SPCB guidelines — no manual intervention.' },
  { title: 'Remote Calibration', desc: 'Perform calibration checks and diagnostics from the cloud without site visits.' },
  { title: 'Regulatory Reporting', desc: 'Automated daily, monthly, and annual compliance reports in approved formats.' },
  { title: 'Preemptive Alerts', desc: 'Rule-based SMS/Email alerts on threshold breaches and analyzer fault conditions.' },
  { title: 'CPCB/SPCB Data Transfer', desc: 'Direct push to government portals over secure, encrypted channels in real time.' },
];

const EXTRA_FEATURES = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5">
        <path d="M23 7 16 12 23 17V7z" /><rect x="1" y="5" width="15" height="14" rx="2" />
      </svg>
    ),
    title: 'PTZ Camera Integration',
    desc: 'Plugin-free integration with PTZ cameras for live visual monitoring of stacks, effluent channels, and ambient air zones.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5">
        <path d="M12 2v20M2 12h20" /><circle cx="12" cy="12" r="4" />
      </svg>
    ),
    title: 'Remote Calibration Interface',
    desc: 'Trigger span and zero calibration checks remotely via cloud. View calibration logs and audit trails for regulatory evidence.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: 'Outdoor Displays & Kiosks',
    desc: 'Mono-colour and true-colour variable message sign displays for public air quality communication at factory gates and city junctions.',
  },
];

export default function EnvironmentMonitoring() {
  const [activeHw, setActiveHw] = useState('logpro');

  return (
    <div className="page-transition">

      {/* ── HERO ── */}
      <section className="solar-hero">
        <div className="solar-hero-left">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            Applications / Environment Monitoring
          </div>
          <div className="env-category-chips">
            {['AQMS', 'CEMS', 'WQMS'].map((cat) => (
              <span className="env-chip" key={cat}>{cat}</span>
            ))}
          </div>
          <h1>Environment <span className="accent">Monitoring</span></h1>
          <p className="hero-desc">
            The most efficient and transparent way to meet regulatory compliance.
            Real-time AQMS, CEMS, and WQMS monitoring powered by <strong>EnviroFRONT™</strong>
            — compliant with CPCB &amp; SPCB guidelines.
          </p>
          <div className="hero-cta">
            <a href="#demo" className="btn-orange">Request Demo</a>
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
          {/* AQ Dashboard Mockup */}
          <div className="dashboard-mockup">
            <div className="dashboard-titlebar">
              <div className="titlebar-dot" style={{ background: '#FF5F57' }}></div>
              <div className="titlebar-dot" style={{ background: '#FFBC2E' }}></div>
              <div className="titlebar-dot" style={{ background: '#28CA41' }}></div>
              <span className="titlebar-url">cloud.m2mlogger.com / envirofront</span>
            </div>
            <div className="env-dash-header">
              <div className="env-aqi-block">
                <div className="dash-metric-label">AQI — Station 01</div>
                <div className="env-aqi-value">142</div>
                <div className="env-aqi-badge" style={{ background: '#FEF3C7', color: '#92400E' }}>Moderate</div>
              </div>
              <div className="env-params">
                {[
                  { label: 'PM2.5', val: '68', unit: 'µg/m³', color: '#FBBF24' },
                  { label: 'PM10',  val: '94', unit: 'µg/m³', color: '#F07830' },
                  { label: 'SO₂',   val: '12', unit: 'ppb',   color: '#22C55E' },
                  { label: 'NOₓ',   val: '38', unit: 'ppb',   color: '#3B82F6' },
                ].map((p) => (
                  <div className="env-param-cell" key={p.label}>
                    <div className="dash-metric-label">{p.label}</div>
                    <div className="env-param-val" style={{ color: p.color }}>{p.val}</div>
                    <div className="env-param-unit">{p.unit}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="dashboard-body">
              <div className="dash-chart-label">24-hr PM2.5 Trend (µg/m³)</div>
              <div className="mini-bars">
                {[30, 55, 80, 68, 90, 72, 68, 50, 40, 60, 85, 68].map((h, i) => (
                  <div
                    key={i}
                    className="mini-bar"
                    style={{
                      height: `${h}%`,
                      background: h > 80 ? '#EF4444' : h > 60 ? '#FBBF24' : 'var(--orange)',
                    }}
                  ></div>
                ))}
              </div>
              <div className="env-station-row">
                {['Stack-A', 'Stack-B', 'Ambient-1', 'WQ-01'].map((id, i) => (
                  <div key={i} className="dash-inverter-pill">
                    <span className="dash-inv-dot" style={{ background: i === 1 ? '#FBBF24' : '#22C55E' }}></span>
                    {id}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Float card */}
          <div className="solar-float-card">
            <div className="solar-float-label">CPCB Status</div>
            <div className="solar-float-value" style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#22C55E', fontSize: '20px' }}>●</span> Connected
            </div>
            <div className="solar-float-change">Data push: every 15 min</div>
          </div>
        </div>
      </section>

      {/* ── IMPACT BAND ── */}
      <section className="solar-impact-band">
        <div className="solar-impact-inner">
          <div className="solar-impact-label">Deployed across India</div>
          <div className="solar-impact-metrics">
            {[
              { val: '2,786+', desc: 'Industries Served' },
              { val: '4,517+', desc: 'Monitoring Sites' },
              { val: '6,777+', desc: 'IoT Nodes Online' },
              { val: '50.4K+', desc: 'KPIs Tracked' },
            ].map((m, i, arr) => (
              <React.Fragment key={m.desc}>
                <div className="solar-impact-item">
                  <span className="solar-impact-val">{m.val}</span>
                  <span className="solar-impact-desc">{m.desc}</span>
                </div>
                {i < arr.length - 1 && <div className="solar-impact-divider"></div>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── MONITORING CATEGORIES ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Regulatory Compliance</div>
        <div className="section-header">
          <div>
            <h2>Three Pillars of <span className="accent">EnviroFRONT™</span></h2>
          </div>
          <p className="section-desc">
            One platform handles all three mandated monitoring frameworks under CPCB and SPCB regulations.
          </p>
        </div>

        <div className="env-category-grid">
          {[
            {
              code: 'AQMS',
              name: 'Ambient Air Quality',
              desc: 'Continuous monitoring of outdoor air pollutants at factory boundaries, industrial zones, and smart-city stations.',
              params: ['PM2.5 & PM10', 'SO₂, NOₓ, CO, Ozone', 'Wind Speed & Direction', 'Ambient Temperature & Humidity'],
              color: '#3B82F6',
              icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 7c0-2.21 1.79-4 4-4s4 1.79 4 4c0 4-4 9-4 9S9 11 9 7z" /><path d="M2 17c0-2 2-3 5-3s5 1 5 3" />
                </svg>
              ),
            },
            {
              code: 'CEMS',
              name: 'Continuous Emission',
              desc: 'Stack emission monitoring for power plants, cement, steel, and chemical industries as mandated by CPCB norms.',
              params: ['SO₂, NOₓ, CO, CO₂', 'Opacity & Dust Load', 'Flow Rate & Temperature', 'O₂ & Moisture Content'],
              color: 'var(--orange)',
              icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" y1="22" x2="4" y2="15" />
                </svg>
              ),
            },
            {
              code: 'WQMS',
              name: 'Water Quality',
              desc: 'Effluent and inlet monitoring for textile, pharma, tannery, and municipal water treatment plants.',
              params: ['pH, COD, BOD, TSS', 'Turbidity & Flow', 'Heavy Metals', 'Dissolved Oxygen & TDS'],
              color: '#06B6D4',
              icon: (
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2c0 0-8 8-8 13a8 8 0 0 0 16 0c0-5-8-13-8-13z" />
                </svg>
              ),
            },
          ].map((cat) => (
            <div className="env-cat-card" key={cat.code}>
              <div className="env-cat-header">
                <div className="env-cat-icon" style={{ background: `${cat.color}18`, border: `1px solid ${cat.color}30`, color: cat.color }}>
                  {cat.icon}
                </div>
                <div>
                  <div className="env-cat-code" style={{ color: cat.color }}>{cat.code}</div>
                  <div className="env-cat-name">{cat.name}</div>
                </div>
              </div>
              <p className="env-cat-desc">{cat.desc}</p>
              <div className="env-cat-params-label">Key Parameters</div>
              <ul className="env-cat-params">
                {cat.params.map((p) => (
                  <li key={p}>
                    <span className="env-cat-dot" style={{ background: cat.color }}></span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── ENVIROFRONT PLATFORM ── */}
      <section className="section">
        <div className="section-eyebrow">EnviroFRONT™ Platform</div>
        <div className="section-header">
          <div>
            <h2>Real-Time Environment<br /><span className="accent">Monitoring Cloud</span></h2>
          </div>
          <p className="section-desc">
            From analyzer to regulator — automated data acquisition, validation, and CPCB portal submission without manual steps.
          </p>
        </div>

        <div className="solar-platform-grid">
          <div className="solar-platform-visual">
            <div className="spv-screen">
              <div className="spv-topbar">
                <span className="spv-logo-dot"></span>
                EnviroFRONT™ — CEMS Dashboard
              </div>
              <div className="spv-row">
                {[
                  { name: 'Plant A — Stack 1 (CEMS)', pct: 82, status: 'Compliant', statusColor: '#22C55E' },
                  { name: 'Plant B — Effluent (WQMS)', pct: 68, status: 'Warning', statusColor: '#FBBF24' },
                  { name: 'City Station 3 (AQMS)',     pct: 91, status: 'Compliant', statusColor: '#22C55E' },
                ].map((row) => (
                  <div className="spv-plant" key={row.name}>
                    <div className="spv-plant-name">{row.name}</div>
                    <div className="spv-plant-bar">
                      <div style={{ width: `${row.pct}%`, background: 'var(--orange)' }}></div>
                    </div>
                    <div className="spv-plant-meta">
                      Uptime: {row.pct}% &nbsp;·&nbsp;
                      Status: <span style={{ color: row.statusColor }}>● {row.status}</span>
                    </div>
                  </div>
                ))}
                <div className="spv-legend">
                  <span className="spv-legend-item"><span style={{ color: 'var(--orange)' }}>■</span> Compliant</span>
                  <span className="spv-legend-item"><span style={{ color: '#FBBF24' }}>■</span> Warning</span>
                  <span className="spv-legend-item"><span style={{ color: '#EF4444' }}>■</span> Exceeded</span>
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
              <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '11px 24px' }}>Request Compliance Demo</a>
              <a href="#" onClick={(e) => e.preventDefault()} className="spf-brochure-btn">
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
        <div className="section-eyebrow">Seamless Deployment</div>
        <div className="section-header">
          <div>
            <h2>How It <span className="accent">Works</span></h2>
          </div>
          <p className="section-desc">
            From analyzer to CPCB portal — automated and auditable end to end.
          </p>
        </div>

        <div className="hiw-grid">
          {[
            {
              step: '01',
              title: 'Install Edge Gateway',
              desc: 'LogPRO® or EZLink® connects to your analyzers over RS232/RS485/Ethernet. Supports all 17+ major analyzer brands out of the box.',
              icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>,
            },
            {
              step: '02',
              title: 'Cloud Aggregation',
              desc: 'Encrypted 15-minute data packets flow into EnviroFRONT™. Automated data validation flags missing or out-of-range readings.',
              icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" /></svg>,
            },
            {
              step: '03',
              title: 'Dashboards & Reports',
              desc: 'Live parameter dashboards, trend charts, exceedance reports, and automated daily/monthly compliance reports in CPCB formats.',
              icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>,
            },
            {
              step: '04',
              title: 'CPCB Portal Push',
              desc: 'Data transferred directly to CPCB and SPCB portals in real time. SMS/email alerts on threshold exceedances and analyzer faults.',
              icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
            },
          ].map((step, i, arr) => (
            <div className="hiw-card" key={step.step}>
              <div className="hiw-step-num">{step.step}</div>
              <div className="hiw-icon">{step.icon}</div>
              <div className="hiw-title">{step.title}</div>
              <p className="hiw-desc">{step.desc}</p>
              {i < arr.length - 1 && <div className="hiw-arrow">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* ── APPLICATIONS BY SECTOR ── */}
      <section className="section">
        <div className="section-eyebrow">Use Cases</div>
        <div className="section-header">
          <div>
            <h2>Applications Across <span className="accent">Every Sector</span></h2>
          </div>
          <p className="section-desc">
            EnviroFRONT™ adapts to industrial compliance, urban air quality, and water management — all from one platform.
          </p>
        </div>

        <div className="env-sector-grid">
          {SECTORS.map((sec) => (
            <div className="env-sector-card" key={sec.title}>
              <div className="env-sector-icon">{sec.icon}</div>
              <div className="env-sector-title">{sec.title}</div>
              <ul className="env-sector-list">
                {sec.items.map((item) => (
                  <li key={item}>
                    <span className="env-cat-dot" style={{ background: 'var(--orange)' }}></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── ANALYZER BRANDS ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Plug-and-Play Compatibility</div>
        <div className="section-header">
          <div>
            <h2>Compatible <span className="accent">Analyzer Brands</span></h2>
          </div>
          <p className="section-desc">
            Pre-built drivers for 17+ major analyzer brands. No custom protocol work. Commissioning in hours.
          </p>
        </div>

        <div className="inverter-brand-grid">
          {ANALYZER_BRANDS.map((brand) => (
            <div className="inverter-brand-pill" key={brand}>{brand}</div>
          ))}
          <div className="inverter-brand-pill inverter-brand-more">+ More on request</div>
        </div>
        <p className="inverter-footnote">
          Don't see your analyzer?{' '}
          <a href="#demo" className="inverter-footnote-link">Contact us</a>
          {' '}— custom drivers added in 2–4 weeks.
        </p>
      </section>

      {/* ── HARDWARE SELECTION ── */}
      <section className="section">
        <div className="section-eyebrow">Edge Hardware</div>
        <div className="section-header">
          <div>
            <h2>Choose Your <span className="accent">Gateway</span></h2>
          </div>
          <p className="section-desc">
            Both ship pre-configured with EnviroFRONT™ firmware and CPCB communication stack.
          </p>
        </div>

        <div className="hw-selector-tabs">
          <button className={`hw-tab ${activeHw === 'ezlink' ? 'hw-tab-active' : ''}`} onClick={() => setActiveHw('ezlink')}>EZLink™ Series</button>
          <button className={`hw-tab ${activeHw === 'logpro' ? 'hw-tab-active' : ''}`} onClick={() => setActiveHw('logpro')}>LogPRO™ Series</button>
        </div>

        <div className="hw-detail-card">
          {activeHw === 'ezlink' ? (
            <>
              <div className="hw-detail-left">
                <div className="hw-badge hw-badge-orange" style={{ marginBottom: '20px' }}>EZLink®</div>
                <h3 className="hw-detail-name">EZLink™ Series</h3>
                <p className="hw-detail-segment">For flow-meters &amp; SPM analysers</p>
                <p className="hw-detail-desc">
                  Compact IoT logger for lighter environmental monitoring loads — flow meters, SPM analysers, and ambient air quality stations.
                  Quick Wi-Fi or 4G deployment.
                </p>
                <ul className="hw-detail-specs">
                  <li>Connectivity: Wi-Fi / 4G SIM / Ethernet</li>
                  <li>Protocols: RS232, RS485, Modbus, TCP</li>
                  <li>CPCB data push: built-in</li>
                  <li>Data interval: 15 min (configurable)</li>
                  <li>Install time: &lt; 30 minutes</li>
                  <li>Operating temp: −20°C to +65°C</li>
                </ul>
                <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '8px', display: 'inline-block' }}>Get EZLink™</a>
              </div>
              <div className="hw-detail-right">
                <svg width="220" height="160" viewBox="0 0 220 160" fill="none">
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
                <p className="hw-detail-segment">For stack &amp; water quality analysers</p>
                <p className="hw-detail-desc">
                  Industrial-grade gateway for continuous emission monitoring and water quality systems.
                  Handles high-frequency data from multi-parameter CEMS and WQMS analysers simultaneously.
                </p>
                <ul className="hw-detail-specs">
                  <li>Connectivity: 4G LTE Cat-12, Dual SIM, Ethernet</li>
                  <li>Protocols: RS232, RS485, Modbus, DNP3, MQTT</li>
                  <li>CPCB / SPCB portal push: built-in</li>
                  <li>Data interval: 1 min (configurable to 1s)</li>
                  <li>IP Rating: IP65 / DIN-rail mountable</li>
                  <li>Operating temp: −40°C to +75°C</li>
                </ul>
                <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '8px', display: 'inline-block' }}>Get LogPRO™</a>
              </div>
              <div className="hw-detail-right">
                <svg width="220" height="160" viewBox="0 0 220 160" fill="none">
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

      {/* ── EXTRA CAPABILITIES ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Beyond Monitoring</div>
        <div className="section-header">
          <div>
            <h2>Advanced <span className="accent">Capabilities</span></h2>
          </div>
          <p className="section-desc">
            EnviroFRONT™ goes beyond data logging — it integrates cameras, calibration, and public displays for complete compliance management.
          </p>
        </div>

        <div className="env-extra-grid">
          {EXTRA_FEATURES.map((f) => (
            <div className="env-extra-card" key={f.title}>
              <div className="env-extra-icon">{f.icon}</div>
              <div className="env-extra-title">{f.title}</div>
              <p className="env-extra-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TRUSTED CLIENTS ── */}
      <section className="section section-dark">
        <div className="section-eyebrow" style={{ color: 'var(--orange)' }}>Trusted By Leaders</div>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 className="on-dark">Companies That <span className="accent">Trust Us</span></h2>
          <p style={{ color: '#A09A94', fontSize: '15px', marginTop: '12px' }}>
            Monitoring compliance for India's largest industrial groups since 2014.
          </p>
        </div>

        <div className="env-clients-grid">
          {TRUSTED_CLIENTS.map((client) => (
            <div className="env-client-chip" key={client}>{client}</div>
          ))}
        </div>
      </section>

      {/* ── CTA + DEMO FORM ── */}
      <section className="cta-section" id="demo">
        <div className="cta-left">
          <div className="section-eyebrow section-eyebrow-dark" style={{ marginBottom: '16px' }}>Get Compliant</div>
          <h2 className="cta-heading">Deploy EnviroFRONT™<br />At Your <span className="accent">Facility Today</span></h2>
          <ul className="cta-points">
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M9 2l2 5h5l-4 3 1.5 5L9 12l-4.5 3L6 10 2 7h5z" />
                </svg>
              </div>
              <div>
                <div className="cta-point-title">CPCB / SPCB Ready</div>
                <div className="cta-point-desc">Pre-configured data formats and direct portal push. Zero manual reporting effort.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <circle cx="9" cy="9" r="7" /><path d="M9 5v4l3 3" />
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Works With Existing Analyzers</div>
                <div className="cta-point-desc">17+ pre-built drivers. Retrofit your current CEMS or AQMS system without replacement.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M4 9l4 4 6-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="cta-point-title">24×7 Online Support</div>
                <div className="cta-point-desc">Industry-hardened hardware backed by round-the-clock technical support from our team.</div>
              </div>
            </li>
          </ul>
        </div>
        <DemoForm />
      </section>

    </div>
  );
}
