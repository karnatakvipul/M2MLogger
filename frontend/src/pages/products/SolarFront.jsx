import React, { useState } from 'react';
import DemoForm from '../../components/DemoForm';

const CORE_CAPABILITIES = [
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    title: 'Advanced Analytics',
    desc: 'String-level yield analysis, Performance Ratio trending, PR loss breakdown, and soiling loss estimation — all computed automatically from raw inverter data.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>,
    title: 'Engaging Visualisations',
    desc: 'Live gauges, trend charts, heat maps, and plant single-line diagrams. Every widget is interactive and drillable — from fleet view to individual string.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>,
    title: 'Self-Service Reporting',
    desc: 'Automated daily generation summaries, monthly energy statements, PR reports, and carbon certificates — scheduled and emailed without any manual effort.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    title: 'Secure & Reliable',
    desc: '99% platform uptime SLA backed by multi-region cloud infrastructure. Data encrypted at rest and in transit. Role-based access control for every user.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
    title: 'Universal Accessibility',
    desc: 'Fully responsive web platform — works on desktop, laptop, tablet, and mobile. No app install required. Access your fleet from anywhere, anytime.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
    title: 'Powerful Device Management',
    desc: 'Remote configuration, firmware updates, and health checks for hundreds of connected data loggers and inverters — from a single management console.',
  },
];

const PLATFORM_SECTIONS = [
  {
    label: 'Monitoring',
    title: 'Real-Time Fleet Overview',
    desc: 'A live dashboard shows every plant in your portfolio — generation, PR, active alerts, and weather — updated every minute. Drill down from fleet to plant to inverter to string with a single click.',
    points: [
      'Fleet-level generation (kW / MWh) with PR %',
      'Per-plant inverter status grid (online / offline / fault)',
      'String-level current heat map for hotspot detection',
      'Live weather overlay — irradiance, temperature, wind',
    ],
  },
  {
    label: 'Analytics',
    title: 'Insightful Performance Analysis',
    desc: 'Go beyond raw kWh numbers. SolarFRONT breaks down exactly where your generation shortfall is coming from and what it\'s costing you.',
    points: [
      'Performance Ratio trending vs irradiance baseline',
      'PR loss waterfall — shading, soiling, downtime, clipping',
      'PID degradation detection with string comparison',
      'Specific yield (kWh/kWp) benchmarking across plants',
    ],
  },
  {
    label: 'Alerts',
    title: 'Early Fault Detection',
    desc: 'SolarFRONT\'s anomaly engine compares live generation against expected irradiance-based targets — flagging underperformance before it compounds into significant yield loss.',
    points: [
      'Inverter trip & communication loss alerts',
      'String current deviation flags (blown fuse / open circuit)',
      'Zero-generation during daylight hours alert',
      'Configurable SMS, email, and in-app notifications',
    ],
  },
  {
    label: 'Reports',
    title: 'Automated Reporting Engine',
    desc: 'SolarFRONT generates and delivers reports on your schedule — no manual data pull, no spreadsheet wrangling. Every report is branded and export-ready.',
    points: [
      'Daily generation & PR summary (auto-emailed at 06:00)',
      'Monthly energy statement with loss breakdown',
      'Carbon offset certificate (CO₂ saved)',
      'CSV / Excel / PDF export for any time range',
    ],
  },
];

const INVERTER_BRANDS = [
  'ABB', 'SMA', 'Fronius', 'Huawei', 'Sungrow', 'Growatt', 'Goodwe',
  'Solaredge', 'Enphase', 'Delta', 'KACO', 'Fimer', 'Ginlong Solis',
  'INVT', 'Sofar Solar', 'Deye', 'Luxpower', 'Schneider',
];

const METRICS = [
  { val: '99%',    label: 'Platform Uptime SLA' },
  { val: '18+',    label: 'Inverter Brands Supported' },
  { val: '500 MW', label: 'Largest Plant Monitored' },
  { val: '1 min',  label: 'Data Refresh Interval' },
];

const USE_CASES = [
  { icon: '🏭', title: 'Utility-Scale Solar Farms',    desc: 'Monitor multi-MW ground-mount plants with block-level and string-level analytics. Integrate with plant SCADA via Modbus TCP.' },
  { icon: '🏢', title: 'Commercial Rooftop (C&I)',      desc: 'Track energy export, net metering reconciliation, and ROI across distributed commercial rooftop portfolios.' },
  { icon: '🔋', title: 'Hybrid Solar + Storage',        desc: 'Monitor PV generation alongside BESS charge/discharge — optimise self-consumption and peak shaving strategies.' },
  { icon: '🌾', title: 'Agri & Rural Solar',            desc: 'Remote monitoring for off-grid and PM-KUSUM solar pumping schemes with minimal connectivity requirements.' },
  { icon: '🏗', title: 'EPC Contractors',               desc: 'Manage projects from commissioning to handover. Share live dashboards with clients and generate O&M reports automatically.' },
  { icon: '📊', title: 'IPPs & Fund Managers',          desc: 'Portfolio-level yield variance analysis, PR benchmarking, and investor-ready generation reports across multiple projects.' },
];

export default function SolarFront() {
  const [activeTab, setActiveTab] = useState(0);

  const tab = PLATFORM_SECTIONS[activeTab];

  return (
    <div className="page-transition">

      {/* ── HERO ── */}
      <section className="solar-hero">
        <div className="solar-hero-left">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            Cloud Platform / Solar &amp; Renewables
          </div>
          <div className="env-category-chips">
            {['Real-Time Monitoring', 'Analytics', 'Automated Reports', '99% Uptime'].map(c => (
              <span className="env-chip" key={c}>{c}</span>
            ))}
          </div>
          <h1><span className="accent">SolarFRONT™</span></h1>
          <p style={{ fontSize: '13px', color: 'var(--gray-light)', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
            Real-Time PV Generation Monitoring Cloud Platform
          </p>
          <p className="hero-desc">
            Advanced, highly scalable, enterprise-wide PV generation monitoring cloud.
            Track every inverter, string, and weather station across your entire portfolio —
            with actionable analytics and automated reports delivered on schedule.
          </p>
          <div className="hero-cta">
            <a href="/products/solarfront/login" className="btn-orange">Launch SolarFRONT™</a>
            <a href="#demo" className="btn-hero-secondary">
              <span className="play-icon">
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
                  <path d="M1 1l8 5-8 5V1z" fill="currentColor"/>
                </svg>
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
              <span className="titlebar-url">solarfront.m2mlogger.com / fleet</span>
            </div>

            <div className="dashboard-header">
              <div className="dash-metric">
                <div className="dash-metric-label">Fleet Generation</div>
                <div className="dash-metric-value" style={{ color: 'var(--orange)' }}>4.82 MW</div>
                <div className="dash-metric-sub dash-green">↑ PR 82.4%</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Today's Yield</div>
                <div className="dash-metric-value dash-blue">18,640 kWh</div>
                <div className="dash-metric-sub" style={{ color: '#888' }}>6 plants online</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Active Alerts</div>
                <div className="dash-metric-value" style={{ color: '#FBBF24' }}>3</div>
                <div className="dash-metric-sub" style={{ color: '#FBBF24' }}>2 inverters · 1 string</div>
              </div>
            </div>

            <div className="dashboard-body">
              <div className="dash-chart-label">Plant Portfolio — Live PR %</div>
              {[
                { name: 'Rajasthan Plant — 2 MW',    pr: 85, ok: true  },
                { name: 'Gujarat Rooftop — 500 kW',  pr: 79, ok: false },
                { name: 'Punjab Farm — 1.5 MW',      pr: 88, ok: true  },
              ].map(p => (
                <div className="sg-feeder-row" key={p.name} style={{ marginBottom: '6px' }}>
                  <div className="sg-feeder-id" style={{ minWidth: '140px', fontSize: '9px' }}>{p.name}</div>
                  <div className="sg-feeder-bar-wrap">
                    <div className="sg-feeder-bar">
                      <div className="sg-feeder-fill" style={{ width: `${p.pr}%`, background: p.pr < 80 ? '#FBBF24' : 'var(--orange)' }}/>
                    </div>
                    <span className="sg-feeder-pct">PR {p.pr}%</span>
                  </div>
                </div>
              ))}

              <div className="mini-bars" style={{ height: '44px', marginTop: '12px' }}>
                {[10,20,38,55,68,75,80,82,83,84,83,82,81,80,78,76,72,65,55,42,28,15,5,0].map((h, i) => (
                  <div key={i} className="mini-bar" style={{ height: `${Math.max(h, 2)}%` }} />
                ))}
              </div>
              <div className="dash-chart-label" style={{ marginTop: '4px' }}>Generation curve — today</div>
            </div>
          </div>

          <div className="solar-float-card">
            <div className="solar-float-label">⚠ String Alert</div>
            <div className="solar-float-value" style={{ fontSize: '13px', color: '#FBBF24', lineHeight: 1.4 }}>
              Gujarat · INV-04 · String 7
            </div>
            <div className="solar-float-change" style={{ color: '#FBBF24' }}>Current 0A — open circuit</div>
          </div>
        </div>
      </section>

      {/* ── METRICS BAND ── */}
      <section className="solar-impact-band">
        <div className="solar-impact-inner">
          <div className="solar-impact-label">Enterprise-grade solar monitoring — proven at scale</div>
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

      {/* ── CORE CAPABILITIES ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Platform Capabilities</div>
        <div className="section-header">
          <div><h2>Everything Your Solar Portfolio <span className="accent">Needs</span></h2></div>
          <p className="section-desc">
            From a single rooftop to a 500 MW utility farm — SolarFRONT scales with your fleet
            without adding operational complexity.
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

      {/* ── PLATFORM DEEP DIVE (tabbed) ── */}
      <section className="section">
        <div className="section-eyebrow">Inside the Platform</div>
        <div className="section-header">
          <div><h2>Built for <span className="accent">Every Role</span></h2></div>
          <p className="section-desc">
            Operators, analysts, O&amp;M managers, and investors each get the view they need —
            without wading through data meant for someone else.
          </p>
        </div>

        <div className="sf-tabs" style={{ marginTop: '48px' }}>
          <div className="hw-selector-tabs">
            {PLATFORM_SECTIONS.map((s, i) => (
              <button
                key={s.label}
                className={`hw-tab ${activeTab === i ? 'hw-tab-active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="hw-detail-card" style={{ marginTop: '0', borderTopLeftRadius: '0' }}>
            <div className="hw-detail-left">
              <h3 className="hw-detail-name" style={{ fontSize: '22px' }}>{tab.title}</h3>
              <p className="hw-detail-desc" style={{ marginTop: '12px' }}>{tab.desc}</p>
              <ul className="hw-detail-specs" style={{ marginTop: '20px' }}>
                {tab.points.map(p => <li key={p}>{p}</li>)}
              </ul>
              <a href="/products/solarfront/login" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '24px', display: 'inline-block' }}>
                See it Live
              </a>
            </div>
            <div className="hw-detail-right">
              {/* Tab-specific SVG illustration */}
              {activeTab === 0 && (
                <svg width="240" height="170" viewBox="0 0 240 170" fill="none">
                  <rect x="10" y="10" width="220" height="150" rx="8" fill="#F6F5F2" stroke="#E5E1DA"/>
                  <rect x="20" y="24" width="200" height="24" rx="4" fill="#fff" stroke="#E5E1DA"/>
                  <circle cx="32" cy="36" r="5" fill="var(--orange)"/>
                  <rect x="42" y="31" width="80" height="8" rx="3" fill="#E5E1DA"/>
                  <rect x="180" y="31" width="32" height="8" rx="3" fill="#E5E1DA"/>
                  {[0,1,2,3].map(r => (
                    <g key={r}>
                      <rect x="20" y={56 + r*24} width="200" height="18" rx="3" fill={r % 2 === 0 ? '#F6F5F2' : '#fff'}/>
                      <circle cx="30" cy={65 + r*24} r="4" fill={r === 1 ? '#FBBF24' : '#22C55E'}/>
                      <rect x="40" y={62 + r*24} width="80" height="6" rx="2" fill="#D1D5DB"/>
                      <rect x="170" y={62 + r*24} width="40" height="6" rx="2" fill="var(--orange)" opacity="0.4"/>
                    </g>
                  ))}
                </svg>
              )}
              {activeTab === 1 && (
                <svg width="240" height="170" viewBox="0 0 240 170" fill="none">
                  <rect x="10" y="10" width="220" height="150" rx="8" fill="#F6F5F2" stroke="#E5E1DA"/>
                  {[100,82,78,90,85,70,65,80,88,92,85,80].map((h, i) => (
                    <rect key={i} x={20 + i * 17} y={130 - h * 0.8} width="12" height={h * 0.8} rx="3"
                      fill={h < 75 ? '#FBBF24' : 'var(--orange)'} opacity={0.7 + i * 0.02}/>
                  ))}
                  <line x1="20" y1="130" x2="224" y2="130" stroke="#E5E1DA" strokeWidth="1"/>
                  <text x="120" y="158" textAnchor="middle" fill="#9A9590" fontSize="11" fontFamily="Inter,sans-serif">Monthly PR % trend</text>
                </svg>
              )}
              {activeTab === 2 && (
                <svg width="240" height="170" viewBox="0 0 240 170" fill="none">
                  <rect x="10" y="10" width="220" height="150" rx="8" fill="#1C1C1C"/>
                  {[
                    { x: 20,  y: 28, color: '#EF4444', msg: 'INV-04 trip — Gujarat' },
                    { x: 20,  y: 68, color: '#FBBF24', msg: 'String 7 current 0A' },
                    { x: 20, y: 108, color: '#22C55E', msg: 'INV-01 back online' },
                  ].map(a => (
                    <g key={a.msg}>
                      <rect x={a.x} y={a.y} width="200" height="30" rx="4" fill="#2E2E2E"/>
                      <circle cx={a.x + 12} cy={a.y + 15} r="5" fill={a.color}/>
                      <text x={a.x + 24} y={a.y + 20} fill="#E5E1DA" fontSize="10" fontFamily="monospace">{a.msg}</text>
                    </g>
                  ))}
                  <text x="120" y="156" textAnchor="middle" fill="#9A9590" fontSize="11" fontFamily="Inter,sans-serif">Live alert feed</text>
                </svg>
              )}
              {activeTab === 3 && (
                <svg width="240" height="170" viewBox="0 0 240 170" fill="none">
                  <rect x="10" y="10" width="220" height="150" rx="8" fill="#F6F5F2" stroke="#E5E1DA"/>
                  <rect x="20" y="22" width="200" height="32" rx="4" fill="#fff" stroke="#E5E1DA"/>
                  <text x="30" y="34" fill="var(--orange)" fontSize="10" fontFamily="var(--font-display)" fontWeight="700">Monthly Generation Report</text>
                  <text x="30" y="46" fill="#9A9590" fontSize="9" fontFamily="Inter,sans-serif">June 2026 · All Plants · PDF</text>
                  <rect x="20" y="62" width="92" height="56" rx="4" fill="#fff" stroke="#E5E1DA"/>
                  <text x="66" y="84" textAnchor="middle" fill="var(--orange)" fontSize="16" fontFamily="var(--font-display)" fontWeight="700">18.6</text>
                  <text x="66" y="96" textAnchor="middle" fill="#9A9590" fontSize="9">MWh generated</text>
                  <rect x="122" y="62" width="98" height="56" rx="4" fill="#fff" stroke="#E5E1DA"/>
                  <text x="171" y="84" textAnchor="middle" fill="#22C55E" fontSize="16" fontFamily="var(--font-display)" fontWeight="700">82.4%</text>
                  <text x="171" y="96" textAnchor="middle" fill="#9A9590" fontSize="9">Avg PR</text>
                  <rect x="20" y="126" width="200" height="20" rx="3" fill="#E5E1DA" opacity="0.5"/>
                  <rect x="20" y="126" width="140" height="20" rx="3" fill="var(--orange)" opacity="0.3"/>
                  <text x="120" y="160" textAnchor="middle" fill="#9A9590" fontSize="11" fontFamily="Inter,sans-serif">Auto-generated · emailed 06:00</text>
                </svg>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── SUPPORTED INVERTERS ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Broad Compatibility</div>
        <div className="section-header">
          <div><h2>Supported <span className="accent">Inverter Brands</span></h2></div>
          <p className="section-desc">
            Native driver support for 18+ inverter manufacturers — no middleware, no custom integration required.
          </p>
        </div>
        <div className="inverter-brand-grid" style={{ marginTop: '40px' }}>
          {INVERTER_BRANDS.map(b => (
            <div className="inverter-brand-pill" key={b}>{b}</div>
          ))}
        </div>
        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '13px', color: 'var(--gray-text)' }}>
          Don't see your brand? <a href="#demo" style={{ color: 'var(--orange)', fontWeight: 600 }}>Contact us</a> — we add new drivers within 2 weeks.
        </p>
      </section>

      {/* ── USE CASES ── */}
      <section className="section">
        <div className="section-eyebrow">Who Uses SolarFRONT™</div>
        <div className="section-header">
          <div><h2>Built for <span className="accent">Every Solar Business</span></h2></div>
          <p className="section-desc">
            From a 10 kW rooftop installer to a 500 MW IPP — SolarFRONT adapts to your business model.
          </p>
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

      {/* ── TECH SPECS BAND ── */}
      <section className="section section-dark">
        <div className="section-eyebrow" style={{ color: 'var(--orange)' }}>Infrastructure</div>
        <div className="section-header" style={{ marginBottom: '48px' }}>
          <div><h2 className="on-dark">Secure, Scalable <span className="accent">Architecture</span></h2></div>
          <p className="section-desc" style={{ color: '#A09A94' }}>
            Enterprise-grade infrastructure so you never have to worry about uptime, data loss, or security.
          </p>
        </div>
        <div className="energy-report-grid">
          {[
            { icon: '🔒', title: 'End-to-End Encryption',    desc: 'All data encrypted in transit (TLS 1.3) and at rest (AES-256). Role-based access ensures every user sees only their authorised plants.' },
            { icon: '☁', title: 'Multi-Region Cloud',        desc: 'Distributed across multiple availability zones with automatic failover — delivering the 99% uptime SLA with no maintenance windows.' },
            { icon: '🗄', title: 'Big-Data Storage',          desc: 'Time-series database optimised for high-frequency sensor data. Store and query years of 1-minute interval readings with sub-second response.' },
            { icon: '🔌', title: 'Open API Access',           desc: 'REST API and webhook support for integration with SCADA, ERP, and BI tools. Export any dataset in JSON, CSV, or Excel format.' },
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
          <h2 className="cta-heading">Start Monitoring Your<br />Solar Fleet on <span className="accent">SolarFRONT™</span></h2>
          <ul className="cta-points">
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <circle cx="9" cy="9" r="7"/><path d="M9 5v4l3 3"/>
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Live in Under 24 Hours</div>
                <div className="cta-point-desc">Connect your first inverter and see live data on your dashboard before end of day.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M9 2l2 5h5l-4 3 1.5 5L9 12l-4.5 3L6 10 2 7h5z"/>
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Scales to Any Fleet Size</div>
                <div className="cta-point-desc">One dashboard manages a single rooftop or a 500 MW portfolio — no architecture changes as you grow.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M4 9l4 4 6-7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Works With Your Existing Hardware</div>
                <div className="cta-point-desc">Native support for 18+ inverter brands and any Modbus-compatible energy meter — no rip-and-replace.</div>
              </div>
            </li>
          </ul>
          <a href="/products/solarfront/login" className="btn-orange" style={{ marginTop: '28px', display: 'inline-block' }}>
            Launch SolarFRONT™ →
          </a>
        </div>
        <DemoForm />
      </section>

    </div>
  );
}
