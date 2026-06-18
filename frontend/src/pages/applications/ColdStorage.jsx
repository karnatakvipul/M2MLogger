import React, { useState } from 'react';
import DemoForm from '../../components/DemoForm';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Install Field Sensors',
    desc: 'PT100, thermocouple, or digital sensors are installed inside each chamber, ante-room, and transport unit. Door switches and humidity probes connect to the gateway via RS485 or analog inputs.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" /></svg>,
  },
  {
    step: '02',
    title: 'Record Energy & DG Usage',
    desc: 'Energy meters and DG fuel sensors feed into the same gateway — so you see compressor kWh, diesel consumption, and run hours alongside temperature trends on one screen.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
  },
  {
    step: '03',
    title: 'Cloud Data Aggregation',
    desc: 'Encrypted data streams into the M2MLogger cloud every 5 minutes. 5-year historical retention with tamper-proof audit logs for regulatory and insurance compliance.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" /></svg>,
  },
  {
    step: '04',
    title: 'Dashboards & Analytics',
    desc: 'Live temperature maps per chamber, 24-hr trend overlays, door-open event logs, and automated daily/weekly reports in PDF. Correlate temperature deviations with door events and compressor faults.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>,
  },
  {
    step: '05',
    title: 'SMS / Email Alerts',
    desc: 'Instant alerts when temperature breaches thresholds, door is left open, compressor fails, or power is cut. Escalation chains ensure the right person is notified every time.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z" /></svg>,
  },
];

const MONITOR_PARAMS = [
  {
    group: 'Temperature',
    color: '#3B82F6',
    items: ['Chamber Temperature (°C)', 'Ante-Room / Staging Area', 'Return Air Temperature', 'Defrost Cycle Tracking'],
  },
  {
    group: 'Refrigeration',
    color: 'var(--orange)',
    items: ['Compressor On/Off Status', 'Refrigerant Pressure', 'Condenser Temperature', 'Evaporator Performance'],
  },
  {
    group: 'Facility & Power',
    color: '#22C55E',
    items: ['Door Open/Close Events', 'Humidity per Chamber', 'Energy (kWh) per Unit', 'DG Fuel Level & Run Hours'],
  },
];

const SENSOR_TYPES = [
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" /></svg>,
    title: 'PT100 / PT1000',
    desc: 'Industrial RTD probes for precise ±0.1°C accuracy in deep-freeze and blast-chiller chambers (−80°C to +200°C range).',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
    title: 'Thermocouple (K-type)',
    desc: 'Wide-range temperature sensing for blast freezers and industrial cold rooms requiring extended temperature ranges.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12" y2="18.01" /></svg>,
    title: 'Digital Sensors (DS18B20)',
    desc: 'Cost-effective multi-drop digital probes — up to 64 sensors on a single cable for large warehouse deployments.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M12 2a10 10 0 0 1 0 20A10 10 0 0 1 12 2m0 5v5l3 3" /></svg>,
    title: 'Humidity Sensors',
    desc: 'Capacitive humidity probes for fruit & vegetable stores and pharmaceutical warehouses requiring RH% monitoring.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3" /></svg>,
    title: 'Door Contact Switches',
    desc: 'Reed-switch sensors log every door-open event with timestamp — critical for traceability and spoilage root-cause analysis.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>,
    title: 'Wireless Data Loggers',
    desc: 'Battery-powered Bluetooth/Zigbee loggers for transport vehicles, reefer trucks, and hard-to-wire locations.',
  },
];

const BENEFITS = [
  { stat: '↓ 60%', label: 'Spoilage Rate',        desc: 'Early breach alerts allow corrective action before product is lost — cutting spoilage by up to 60%.' },
  { stat: '↓ 25%', label: 'Energy Consumption',   desc: 'Identify inefficient compressor cycles and over-cooling patterns driving unnecessary kWh spend.' },
  { stat: '↑ 100%', label: 'Audit Traceability',  desc: 'Tamper-proof temperature logs satisfy FSSAI, WHO-GDP, and pharmaceutical cold chain regulations.' },
  { stat: '↓ 40%', label: 'DG & HVAC Breakdowns', desc: 'Predictive alerts on compressor overloads and refrigerant pressure drops prevent costly breakdowns.' },
];

const SECTORS = [
  { icon: '💊', title: 'Pharma & Vaccines',       desc: 'WHO-GDP compliant temperature logging for API stores, vaccine cold rooms, and blood banks.' },
  { icon: '🧊', title: 'Frozen Food & Ice Cream', desc: 'Deep-freeze (−18°C to −25°C) chamber monitoring with blast-freezer cycle tracking.' },
  { icon: '🥛', title: 'Dairy Processing',         desc: 'Pasteurisation temperature control and chilled storage monitoring for milk and cheese.' },
  { icon: '🍎', title: 'Horticulture & Floriculture', desc: 'Controlled-atmosphere storage monitoring for fruits, vegetables, and cut flowers.' },
  { icon: '🚛', title: 'Logistics & 3PL',          desc: 'Reefer truck and cold-chain transit monitoring with GPS-location tagging.' },
  { icon: '🏥', title: 'Hospitals & Blood Banks',  desc: 'Critical sample and reagent storage with escalation alerts to on-call staff 24×7.' },
];

const PLATFORM_FEATURES = [
  { title: 'Real-Time Temperature Map',  desc: 'Live chamber-by-chamber temperature view with colour-coded breach indicators.' },
  { title: 'Historic Trend Overlays',    desc: '24-hr, 7-day, and 30-day temperature profiles alongside door-open event markers.' },
  { title: 'Energy & DG Reporting',      desc: 'Compressor kWh, DG fuel consumed, and run hours — all on the same dashboard.' },
  { title: 'Automated Compliance Logs',  desc: 'Auto-generated temperature excursion reports for FSSAI, WHO-GDP, and insurance audits.' },
  { title: 'Multi-Site Management',      desc: 'Manage hundreds of cold rooms across cities from one login — with per-site drill-down.' },
];

const CHAMBERS = [
  { id: 'Chamber A', temp: '-18.4', status: 'Normal',   statusColor: '#22C55E', setpoint: '-18', humidity: '85' },
  { id: 'Chamber B', temp: '+3.8',  status: 'Normal',   statusColor: '#22C55E', setpoint: '+4',  humidity: '92' },
  { id: 'Ante Room', temp: '+11.2', status: 'Warning',  statusColor: '#FBBF24', setpoint: '+10', humidity: '78' },
  { id: 'Blast Frz', temp: '-32.1', status: 'Normal',   statusColor: '#22C55E', setpoint: '-30', humidity: '72' },
];

export default function ColdStorage() {
  const [activeHw, setActiveHw] = useState('logpro');

  return (
    <div className="page-transition">

      {/* ── HERO ── */}
      <section className="solar-hero">
        <div className="solar-hero-left">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            Applications / Cold Storage
          </div>
          <div className="env-category-chips">
            {['Temperature', 'Humidity', 'Energy & DG', 'Cold Chain Compliance'].map(c => (
              <span className="env-chip" key={c}>{c}</span>
            ))}
          </div>
          <h1>Cold Storage <span className="accent">Monitoring</span></h1>
          <p className="hero-desc">
            Continuous monitoring of temperature is crucial for refrigeration and cold storage
            industries to ensure sustainability of temperature-critical products.
            M2MLogger keeps your chambers compliant and your products safe — 24×7.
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
          {/* Cold Chain Dashboard Mockup */}
          <div className="dashboard-mockup">
            <div className="dashboard-titlebar">
              <div className="titlebar-dot" style={{ background: '#FF5F57' }}></div>
              <div className="titlebar-dot" style={{ background: '#FFBC2E' }}></div>
              <div className="titlebar-dot" style={{ background: '#28CA41' }}></div>
              <span className="titlebar-url">cloud.m2mlogger.com / cold-chain</span>
            </div>

            <div className="dashboard-header">
              <div className="dash-metric">
                <div className="dash-metric-label">Chambers Online</div>
                <div className="dash-metric-value" style={{ color: '#22C55E' }}>4 / 4</div>
                <div className="dash-metric-sub" style={{ color: '#888' }}>● All Active</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Active Alerts</div>
                <div className="dash-metric-value" style={{ color: '#FBBF24' }}>1</div>
                <div className="dash-metric-sub" style={{ color: '#FBBF24' }}>⚠ Ante Room</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Today's kWh</div>
                <div className="dash-metric-value dash-blue">384</div>
                <div className="dash-metric-sub" style={{ color: '#888' }}>kWh</div>
              </div>
            </div>

            <div className="dashboard-body">
              <div className="dash-chart-label">Chamber Temperatures — Live</div>
              <div className="cs-chamber-grid">
                {CHAMBERS.map(ch => (
                  <div className="cs-chamber-pill" key={ch.id}>
                    <div className="cs-chamber-id">{ch.id}</div>
                    <div className="cs-chamber-temp" style={{ color: ch.statusColor }}>{ch.temp}°C</div>
                    <div className="cs-chamber-sp">SP: {ch.setpoint}°C</div>
                    <span className="cs-chamber-badge" style={{
                      background: ch.status === 'Normal' ? '#D1FAE5' : '#FEF3C7',
                      color:      ch.status === 'Normal' ? '#065F46' : '#92400E',
                    }}>{ch.status}</span>
                  </div>
                ))}
              </div>
              <div className="mini-bars" style={{ height: '60px', marginTop: '12px' }}>
                {[-18, -19, -18, -17, -18, -18, -19, -18, -16, -17, -18, -18].map((v, i) => (
                  <div key={i} className="mini-bar" style={{
                    height: `${Math.abs(v) / 19 * 100}%`,
                    background: v > -17 ? '#FBBF24' : 'var(--orange)',
                  }} />
                ))}
              </div>
              <div className="dash-chart-label" style={{ marginTop: '4px' }}>Chamber A — 12-hr Trend (°C)</div>
            </div>
          </div>

          {/* Float card */}
          <div className="solar-float-card">
            <div className="solar-float-label">Door Event — Ante Room</div>
            <div className="solar-float-value" style={{ fontSize: '14px', color: '#FBBF24' }}>Open 4 min ago</div>
            <div className="solar-float-change" style={{ color: '#EF4444' }}>↑ Temp +1.2°C since open</div>
          </div>
        </div>
      </section>

      {/* ── IMPACT BAND ── */}
      <section className="solar-impact-band">
        <div className="solar-impact-inner">
          <div className="solar-impact-label">Proven cold chain results</div>
          <div className="solar-impact-metrics">
            {[
              { val: '↓ 60%', desc: 'Spoilage Rate' },
              { val: '↓ 25%', desc: 'Energy Consumption' },
              { val: '100%',  desc: 'Audit Traceability' },
              { val: '↓ 40%', desc: 'HVAC Breakdowns' },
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

      {/* ── PLATFORM ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">M2MLogger Cold Chain Platform</div>
        <div className="section-header">
          <div>
            <h2>Real-Time Cold Storage<br /><span className="accent">Management Cloud</span></h2>
          </div>
          <p className="section-desc">
            One platform for all your chambers, transport vehicles, and remote cold rooms —
            temperature, energy, and compliance in a single login.
          </p>
        </div>

        <div className="solar-platform-grid">
          <div className="solar-platform-visual">
            <div className="spv-screen">
              <div className="spv-topbar">
                <span className="spv-logo-dot"></span>
                M2MLogger — Cold Chain Overview
              </div>
              <div className="spv-row">
                {[
                  { name: 'Warehouse A — 6 Chambers (Delhi)',   pct: 95, status: 'Compliant', sc: '#22C55E' },
                  { name: 'Warehouse B — 4 Chambers (Mumbai)',  pct: 72, status: 'Warning',   sc: '#FBBF24' },
                  { name: 'Reefer Truck — Route NCR–Agra',      pct: 88, status: 'Compliant', sc: '#22C55E' },
                ].map(row => (
                  <div className="spv-plant" key={row.name}>
                    <div className="spv-plant-name">{row.name}</div>
                    <div className="spv-plant-bar">
                      <div style={{ width: `${row.pct}%`, background: row.pct < 80 ? '#FBBF24' : 'var(--orange)' }}></div>
                    </div>
                    <div className="spv-plant-meta">
                      Uptime: {row.pct}% &nbsp;·&nbsp;
                      Status: <span style={{ color: row.sc }}>● {row.status}</span>
                    </div>
                  </div>
                ))}
                <div className="spv-legend">
                  <span className="spv-legend-item"><span style={{ color: 'var(--orange)' }}>■</span> Compliant</span>
                  <span className="spv-legend-item"><span style={{ color: '#FBBF24' }}>■</span> Warning</span>
                  <span className="spv-legend-item"><span style={{ color: '#EF4444' }}>■</span> Breach</span>
                </div>
              </div>
            </div>
          </div>

          <div className="solar-platform-features">
            {PLATFORM_FEATURES.map(f => (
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
              <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '11px 24px' }}>See Platform Live</a>
              <a href="#" onClick={e => e.preventDefault()} className="spf-brochure-btn">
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
      <section className="section" id="how-it-works">
        <div className="section-eyebrow">Simple Deployment</div>
        <div className="section-header">
          <div><h2>How It <span className="accent">Works</span></h2></div>
          <p className="section-desc">
            From sensor install to live alerts in under a day — no gateway programming, no complex wiring.
          </p>
        </div>
        <div className="cs-hiw-grid">
          {HOW_IT_WORKS.map((step, i, arr) => (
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

      {/* ── WHAT WE MONITOR ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Complete Visibility</div>
        <div className="section-header">
          <div><h2>Parameters <span className="accent">We Monitor</span></h2></div>
          <p className="section-desc">
            Every critical variable — from deep-freeze temperature to DG fuel level — on one unified dashboard.
          </p>
        </div>
        <div className="energy-param-grid" style={{ marginTop: '48px' }}>
          {MONITOR_PARAMS.map(group => (
            <div className="energy-param-group" key={group.group} style={{ borderTopColor: group.color }}>
              <div className="energy-param-group-label" style={{ color: group.color }}>{group.group}</div>
              <div className="energy-param-chips">
                {group.items.map(item => (
                  <div className="energy-param-chip" key={item}>{item}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SENSOR TYPES ── */}
      <section className="section">
        <div className="section-eyebrow">Hardware Compatibility</div>
        <div className="section-header">
          <div><h2>Supported <span className="accent">Sensor Types</span></h2></div>
          <p className="section-desc">
            Compatible with all major temperature sensor technologies — retrofit any existing cold room without replacing sensors.
          </p>
        </div>
        <div className="solar-monitor-grid" style={{ marginTop: '48px' }}>
          {SENSOR_TYPES.map(s => (
            <div className="solar-monitor-card" key={s.title}>
              <div className="solar-monitor-icon">{s.icon}</div>
              <div className="solar-monitor-title">{s.title}</div>
              <p className="solar-monitor-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Business Impact</div>
        <div className="section-header">
          <div><h2>Why Cold Chain Monitoring <span className="accent">Pays Off</span></h2></div>
          <p className="section-desc">
            Measurable outcomes across spoilage, energy, compliance, and equipment uptime.
          </p>
        </div>
        <div className="energy-benefits-grid" style={{ marginTop: '56px' }}>
          {BENEFITS.map(b => (
            <div className="energy-benefit-card" key={b.label}>
              <div className="energy-benefit-stat">{b.stat}</div>
              <div className="energy-benefit-label">{b.label}</div>
              <p className="energy-benefit-desc">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── REPORTING ── */}
      <section className="section section-dark">
        <div className="section-eyebrow" style={{ color: 'var(--orange)' }}>Audit-Ready Reports</div>
        <div className="section-header" style={{ marginBottom: '48px' }}>
          <div><h2 className="on-dark">Reporting <span className="accent">Capabilities</span></h2></div>
          <p className="section-desc" style={{ color: '#A09A94' }}>
            Auto-generated reports for compliance, insurance, and operational review — no manual data entry.
          </p>
        </div>
        <div className="energy-report-grid">
          {[
            { icon: '🌡', title: 'Real-Time Temp Profile',  desc: 'Live and historic temperature per chamber with breach markers and door-event overlays.' },
            { icon: '📊', title: 'Historic Energy Usage',    desc: 'kWh trends per compressor unit, daily energy cost allocation, and anomaly detection.' },
            { icon: '⚡', title: 'Peak Power Usage',         desc: 'Demand charge analysis, DG vs grid switchover logs, and fuel consumption accounting.' },
            { icon: '🧾', title: 'Energy Accounting',        desc: 'Cost-per-chamber breakdown for accurate facility cost allocation and tariff negotiation.' },
          ].map(r => (
            <div className="energy-report-card" key={r.title}>
              <div className="energy-report-icon">{r.icon}</div>
              <div className="energy-report-title">{r.title}</div>
              <p className="energy-report-desc">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTOR USE CASES ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Industries We Serve</div>
        <div className="section-header">
          <div><h2>Built For <span className="accent">Every Cold Chain</span></h2></div>
          <p className="section-desc">
            From deep-freeze warehouses to reefer trucks — one platform adapts to your entire cold chain.
          </p>
        </div>
        <div className="env-extra-grid" style={{ marginTop: '48px' }}>
          {SECTORS.map(s => (
            <div className="env-extra-card" key={s.title}>
              <div className="energy-sector-emoji">{s.icon}</div>
              <div className="env-extra-title">{s.title}</div>
              <p className="env-extra-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HARDWARE ── */}
      <section className="section">
        <div className="section-eyebrow">Edge Hardware</div>
        <div className="section-header">
          <div><h2>Choose Your <span className="accent">Gateway</span></h2></div>
          <p className="section-desc">
            Both gateways support analog (4–20mA), digital (RS485), and wireless sensor inputs out of the box.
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
                <p className="hw-detail-segment">For small cold rooms &amp; retail refrigeration</p>
                <p className="hw-detail-desc">
                  Compact plug-and-play IoT logger ideal for supermarket display chillers, pharmacy refrigerators,
                  and small cold rooms with up to 8 temperature points. Wi-Fi or 4G — installs in under 30 minutes.
                </p>
                <ul className="hw-detail-specs">
                  <li>Sensor inputs: up to 8 analog / RS485</li>
                  <li>Connectivity: Wi-Fi / 4G SIM / Ethernet</li>
                  <li>Temp range: −80°C to +200°C (with PT100)</li>
                  <li>Data interval: 5 min (configurable to 1 min)</li>
                  <li>Battery backup: 4-hour onboard</li>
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
                <p className="hw-detail-segment">For large warehouses &amp; multi-chamber plants</p>
                <p className="hw-detail-desc">
                  Industrial-grade gateway for cold storage facilities with dozens of chambers, multiple
                  energy meters, and DG monitoring. Dual SIM ensures zero data loss even during power cuts.
                </p>
                <ul className="hw-detail-specs">
                  <li>Sensor inputs: unlimited via RS485 / Ethernet</li>
                  <li>Connectivity: 4G LTE Cat-12, Dual SIM, Ethernet</li>
                  <li>Protocols: Modbus RTU/TCP, MQTT, DNP3</li>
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

      {/* ── CTA + DEMO FORM ── */}
      <section className="cta-section" id="demo">
        <div className="cta-left">
          <div className="section-eyebrow section-eyebrow-dark" style={{ marginBottom: '16px' }}>Get Started</div>
          <h2 className="cta-heading">Protect Your <span className="accent">Cold Chain</span><br />Starting Today</h2>
          <ul className="cta-points">
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M9 2l2 5h5l-4 3 1.5 5L9 12l-4.5 3L6 10 2 7h5z" />
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Retrofit Any Existing Cold Room</div>
                <div className="cta-point-desc">Works with your current PT100, thermocouple, or digital sensors — no sensor replacement needed.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <circle cx="9" cy="9" r="7" /><path d="M9 5v4l3 3" />
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Live in Under 24 Hours</div>
                <div className="cta-point-desc">Pre-configured hardware means your first temperature dashboard is live the same day of installation.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M4 9l4 4 6-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="cta-point-title">FSSAI & WHO-GDP Ready</div>
                <div className="cta-point-desc">Tamper-proof temperature logs and automated excursion reports satisfy regulatory and insurance audits.</div>
              </div>
            </li>
          </ul>
        </div>
        <DemoForm />
      </section>

    </div>
  );
}
