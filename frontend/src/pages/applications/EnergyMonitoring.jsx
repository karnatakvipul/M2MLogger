import React, { useState } from 'react';
import DemoForm from '../../components/DemoForm';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Install Data Logger',
    desc: 'LogPRO® or EZLink® gateway connects to energy meters, CT/PT sensors, and sub-meters over RS485/Modbus or Ethernet. No rewiring required.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>,
  },
  {
    step: '02',
    title: 'Cloud Data Aggregation',
    desc: 'Encrypted energy data streams into WebFRONT™ every 1–15 minutes. Supports multi-site, multi-meter hierarchies from a single dashboard.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" /></svg>,
  },
  {
    step: '03',
    title: 'Advanced Analytics',
    desc: 'Identify energy consumption patterns, peak demand windows, power factor issues, and harmonic distortion with automated AI-driven insights.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
  },
  {
    step: '04',
    title: 'Optimize & Save',
    desc: 'Design efficient power policies, receive SMS/email alerts on demand spikes, and generate energy audit reports for BEE compliance.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
  },
];

const MONITOR_PARAMS = [
  { label: 'Active Power (kW)', group: 'Power' },
  { label: 'Reactive Power (kVAR)', group: 'Power' },
  { label: 'Apparent Power (kVA)', group: 'Power' },
  { label: 'Power Factor', group: 'Power' },
  { label: 'Energy (kWh)', group: 'Energy' },
  { label: 'Import / Export kWh', group: 'Energy' },
  { label: 'Maximum Demand (MD)', group: 'Energy' },
  { label: 'TOD Energy Blocks', group: 'Energy' },
  { label: 'Voltage L-N & L-L', group: 'Electrical' },
  { label: 'Current per Phase', group: 'Electrical' },
  { label: 'Frequency (Hz)', group: 'Electrical' },
  { label: 'THD — Voltage & Current', group: 'Electrical' },
];

const METER_TYPES = [
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>,
    title: 'Main Incomer Meter',
    desc: 'Monitor your total grid import at the utility point. Track demand charges and identify tariff-saving opportunities.',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
    title: 'DG / Generator Meter',
    desc: 'Track diesel generator run hours, fuel consumption, load factor, and total kWh generated for accurate cost accounting.',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>,
    title: 'Feeder / Load Meter',
    desc: 'Sub-meter individual production lines, HVAC units, lighting circuits, and equipment to pinpoint energy hogs.',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>,
    title: 'Solar / DER Integration',
    desc: 'Integrate rooftop solar generation meters to track self-consumption, net export, and payback period in real time.',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><rect x="1" y="6" width="22" height="13" rx="2" /><path d="M5 6V4M19 6V4" /></svg>,
    title: 'Substation / HT Meter',
    desc: 'High-tension metering at 11kV / 33kV substations for industrial plants and large commercial complexes.',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>,
    title: 'Energy Audit Reports',
    desc: 'Auto-generated BEE-format energy audit reports with consumption breakdown, losses, and recommendations.',
  },
];

const BENEFITS = [
  { stat: '↓ 15–25%', label: 'Energy Cost Reduction', desc: 'Customers report 15–25% savings within the first year by acting on WebFRONT™ optimization insights.' },
  { stat: '↓ 40%',    label: 'Carbon Footprint',     desc: 'Reduce Scope 2 emissions through demand-side management and renewable integration tracking.' },
  { stat: '100%',     label: 'Billing Accuracy',     desc: 'Eliminate meter-reading errors and disputed bills with tamper-proof digital logs and audit trails.' },
  { stat: '24 × 7',  label: 'Live Visibility',      desc: 'Real-time alerts on demand spikes, power factor dips, and tripped feeders — before the bill arrives.' },
];

const SECTORS = [
  { icon: '🏭', title: 'Manufacturing', desc: 'Line-level sub-metering to allocate energy costs per production unit and SKU.' },
  { icon: '🏢', title: 'Commercial Buildings', desc: 'HVAC, lighting, and elevator load profiling for LEED and ECBC compliance.' },
  { icon: '🏨', title: 'Hotels & Hospitality', desc: 'Guest-floor metering and kitchen energy tracking to reduce utility spend per occupied room.' },
  { icon: '🏥', title: 'Hospitals', desc: 'Critical load monitoring and DG changeover tracking for uninterrupted power assurance.' },
  { icon: '🎓', title: 'Educational Institutes', desc: 'Campus-wide energy dashboards to meet sustainability mandates and reduce operational costs.' },
  { icon: '⚡', title: 'Utilities & Substations', desc: 'HT metering, feeder loss calculation, and distribution automation for power utilities.' },
];

const PLATFORM_FEATURES = [
  { title: 'Real-Time Dashboards', desc: 'Live single-line diagrams with per-feeder power flows and demand gauges updated every minute.' },
  { title: 'Peak Demand Control', desc: 'Automated alerts and load-shedding recommendations before maximum demand thresholds are breached.' },
  { title: 'Energy Accounting', desc: 'Allocate energy costs across departments, shifts, or SKUs with multi-level meter hierarchies.' },
  { title: 'Historic Trend Analysis', desc: 'Year-on-year, month-on-month consumption trends with weather-normalized benchmarking.' },
  { title: 'BEE Audit Reports', desc: 'One-click generation of energy audit reports in Bureau of Energy Efficiency prescribed formats.' },
];

export default function EnergyMonitoring() {
  const [activeHw, setActiveHw] = useState('logpro');

  return (
    <div className="page-transition">

      {/* ── HERO ── */}
      <section className="solar-hero">
        <div className="solar-hero-left">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            Applications / Energy Monitoring
          </div>
          <div className="env-category-chips">
            {['kWh Metering', 'Demand Management', 'Power Quality', 'Energy Audit'].map(c => (
              <span className="env-chip" key={c}>{c}</span>
            ))}
          </div>
          <h1>Energy <span className="accent">Monitoring</span></h1>
          <p className="hero-desc">
            With global energy costs rising and carbon reduction targets tightening, real-time
            energy visibility is no longer optional. <strong>WebFRONT™</strong> gives you live
            consumption data, demand alerts, and audit-ready reports — from a single cloud platform.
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
          {/* Energy Dashboard Mockup */}
          <div className="dashboard-mockup">
            <div className="dashboard-titlebar">
              <div className="titlebar-dot" style={{ background: '#FF5F57' }}></div>
              <div className="titlebar-dot" style={{ background: '#FFBC2E' }}></div>
              <div className="titlebar-dot" style={{ background: '#28CA41' }}></div>
              <span className="titlebar-url">cloud.m2mlogger.com / webfront</span>
            </div>

            <div className="dashboard-header">
              <div className="dash-metric">
                <div className="dash-metric-label">Active Power</div>
                <div className="dash-metric-value" style={{ color: 'var(--orange)' }}>284 kW</div>
                <div className="dash-metric-sub" style={{ color: '#888' }}>● 3-phase</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Power Factor</div>
                <div className="dash-metric-value dash-green">0.94</div>
                <div className="dash-metric-sub dash-green">↑ Good</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Today's kWh</div>
                <div className="dash-metric-value dash-blue">1,842</div>
                <div className="dash-metric-sub" style={{ color: '#888' }}>kWh</div>
              </div>
            </div>

            <div className="dashboard-body">
              <div className="dash-chart-label">Hourly Load Profile (kW)</div>
              <div className="mini-bars">
                {[40, 55, 70, 90, 100, 95, 80, 60, 75, 88, 92, 78].map((h, i) => (
                  <div
                    key={i}
                    className="mini-bar"
                    style={{
                      height: `${h}%`,
                      background: h >= 90 ? '#EF4444' : 'var(--orange)',
                    }}
                  />
                ))}
              </div>
              {/* Meter summary row */}
              <div className="energy-meter-row">
                {[
                  { id: 'Main', kw: '284', ok: true },
                  { id: 'DG', kw: '0', ok: true },
                  { id: 'HVAC', kw: '118', ok: true },
                  { id: 'Line-1', kw: '76', ok: false },
                ].map(m => (
                  <div key={m.id} className="dash-inverter-pill">
                    <span className="dash-inv-dot" style={{ background: m.ok ? '#22C55E' : '#FBBF24' }}></span>
                    {m.id}: {m.kw} kW
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Float card */}
          <div className="solar-float-card">
            <div className="solar-float-label">Max Demand</div>
            <div className="solar-float-value">312 <span>kVA</span></div>
            <div className="solar-float-change" style={{ color: '#EF4444' }}>↑ Near threshold (350 kVA)</div>
          </div>
        </div>
      </section>

      {/* ── IMPACT BAND ── */}
      <section className="solar-impact-band">
        <div className="solar-impact-inner">
          <div className="solar-impact-label">Proven energy savings</div>
          <div className="solar-impact-metrics">
            {[
              { val: '↓ 25%', desc: 'Avg Energy Cost Reduction' },
              { val: '↓ 40%', desc: 'Carbon Footprint Cut' },
              { val: '100%',  desc: 'Billing Accuracy' },
              { val: '24×7',  desc: 'Live Demand Alerts' },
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

      {/* ── WEBFRONT PLATFORM ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">WebFRONT™ Platform</div>
        <div className="section-header">
          <div>
            <h2>Real-Time Energy<br /><span className="accent">Management Cloud</span></h2>
          </div>
          <p className="section-desc">
            One dashboard for your entire metering hierarchy — from HT substation to individual production lines, available anywhere.
          </p>
        </div>

        <div className="solar-platform-grid">
          {/* Platform Visual */}
          <div className="solar-platform-visual">
            <div className="spv-screen">
              <div className="spv-topbar">
                <span className="spv-logo-dot"></span>
                WebFRONT™ — Energy Dashboard
              </div>
              <div className="spv-row">
                {[
                  { name: 'Plant 1 — Main Incomer',     pct: 78, status: 'Normal',  sc: '#22C55E' },
                  { name: 'Plant 2 — DG + Solar',       pct: 91, status: 'High Load', sc: '#FBBF24' },
                  { name: 'Building A — HVAC + Lights',  pct: 55, status: 'Normal',  sc: '#22C55E' },
                ].map(row => (
                  <div className="spv-plant" key={row.name}>
                    <div className="spv-plant-name">{row.name}</div>
                    <div className="spv-plant-bar">
                      <div style={{ width: `${row.pct}%`, background: row.pct > 85 ? '#FBBF24' : 'var(--orange)' }}></div>
                    </div>
                    <div className="spv-plant-meta">
                      Load: {row.pct}% &nbsp;·&nbsp;
                      Status: <span style={{ color: row.sc }}>● {row.status}</span>
                    </div>
                  </div>
                ))}
                <div className="spv-legend">
                  <span className="spv-legend-item"><span style={{ color: 'var(--orange)' }}>■</span> Normal</span>
                  <span className="spv-legend-item"><span style={{ color: '#FBBF24' }}>■</span> High Load</span>
                  <span className="spv-legend-item"><span style={{ color: '#EF4444' }}>■</span> Over Limit</span>
                </div>
              </div>
            </div>
          </div>

          {/* Features list */}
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
              <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '11px 24px' }}>See WebFRONT™ Live</a>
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
          <div>
            <h2>How It <span className="accent">Works</span></h2>
          </div>
          <p className="section-desc">
            From meter to actionable insight — live in under 48 hours with no rewiring or civil work.
          </p>
        </div>
        <div className="hiw-grid">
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
          <div>
            <h2>Parameters <span className="accent">We Monitor</span></h2>
          </div>
          <p className="section-desc">
            Capture every electrical parameter across all meter types — from utility point to individual sub-circuits.
          </p>
        </div>

        {/* Parameter chips */}
        <div className="energy-param-grid">
          {['Power', 'Energy', 'Electrical'].map(group => (
            <div className="energy-param-group" key={group}>
              <div className="energy-param-group-label">{group} Parameters</div>
              <div className="energy-param-chips">
                {MONITOR_PARAMS.filter(p => p.group === group).map(p => (
                  <div className="energy-param-chip" key={p.label}>{p.label}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Meter type cards */}
        <div className="section-eyebrow" style={{ marginTop: '64px' }}>Meter Types Supported</div>
        <div className="solar-monitor-grid" style={{ marginTop: '32px' }}>
          {METER_TYPES.map(m => (
            <div className="solar-monitor-card" key={m.title}>
              <div className="solar-monitor-icon">{m.icon}</div>
              <div className="solar-monitor-title">{m.title}</div>
              <p className="solar-monitor-desc">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="section">
        <div className="section-eyebrow">Business Impact</div>
        <div className="section-header">
          <div>
            <h2>Why Energy Monitoring <span className="accent">Pays Off</span></h2>
          </div>
          <p className="section-desc">
            Measurable outcomes across cost, sustainability, and operational efficiency.
          </p>
        </div>
        <div className="energy-benefits-grid">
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
          <div>
            <h2 className="on-dark">Reporting <span className="accent">Capabilities</span></h2>
          </div>
          <p className="section-desc" style={{ color: '#A09A94' }}>
            Auto-generated reports eliminate manual data entry and keep your energy team focused on action, not spreadsheets.
          </p>
        </div>
        <div className="energy-report-grid">
          {[
            { title: 'Energy Usage Pattern', desc: 'Hourly, daily, and weekly load profiles to identify waste and shift flexible loads off-peak.', icon: '📈' },
            { title: 'Peak Power Usage',     desc: 'Maximum demand logs with breach history to negotiate better tariff slabs with the utility.',  icon: '⚡' },
            { title: 'Historic Energy Trends', desc: 'Month-on-month and year-on-year kWh comparison with weather and production normalisation.',  icon: '📅' },
            { title: 'Energy Accounting',    desc: 'Cost allocation per department, shift, or product line — plugs directly into your ERP.',       icon: '🧾' },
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
          <div>
            <h2>Built For <span className="accent">Every Sector</span></h2>
          </div>
          <p className="section-desc">
            From factory floors to hospital ICUs — WebFRONT™ adapts to any metering architecture.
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
          <div>
            <h2>Choose Your <span className="accent">Gateway</span></h2>
          </div>
          <p className="section-desc">
            Both gateways ship pre-configured with WebFRONT™ firmware and support Modbus RTU/TCP out of the box.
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
                <p className="hw-detail-segment">For commercial buildings &amp; light industry</p>
                <p className="hw-detail-desc">
                  Compact plug-and-play IoT logger ideal for commercial buildings, retail, and small industrial setups
                  with up to 8 energy meters. Wi-Fi or 4G connectivity, no panel wiring needed.
                </p>
                <ul className="hw-detail-specs">
                  <li>Meter ports: up to 8 RS485 meters</li>
                  <li>Connectivity: Wi-Fi / 4G SIM / Ethernet</li>
                  <li>Protocols: Modbus RTU, Modbus TCP</li>
                  <li>Data interval: 1 min (configurable)</li>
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
                <p className="hw-detail-segment">For industrial plants &amp; HT substations</p>
                <p className="hw-detail-desc">
                  Industrial-grade cellular gateway for large factories, HT substations, and multi-building campuses
                  with dozens of meters. Dual SIM, DIN-rail mount, rated for harsh environments.
                </p>
                <ul className="hw-detail-specs">
                  <li>Meter ports: unlimited via RS485 / Ethernet</li>
                  <li>Connectivity: 4G LTE Cat-12, Dual SIM, Ethernet</li>
                  <li>Protocols: Modbus RTU/TCP, DNP3, IEC 61850, MQTT</li>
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
          <div className="section-eyebrow section-eyebrow-dark" style={{ marginBottom: '16px' }}>Start Saving</div>
          <h2 className="cta-heading">Deploy WebFRONT™<br />At Your <span className="accent">Facility Today</span></h2>
          <ul className="cta-points">
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <circle cx="9" cy="9" r="7" /><path d="M9 5v4l3 3" />
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Live in Under 48 Hours</div>
                <div className="cta-point-desc">No rewiring, no civil work — our team commissions remotely from the first data packet.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M9 2l2 5h5l-4 3 1.5 5L9 12l-4.5 3L6 10 2 7h5z" />
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Works With Any Meter Brand</div>
                <div className="cta-point-desc">Modbus-compatible meters from Schneider, ABB, Secure, L&T, Elmeasure, and more.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M4 9l4 4 6-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Detailed Energy Audit Reports</div>
                <div className="cta-point-desc">BEE-compliant reports auto-generated monthly — no manual spreadsheets required.</div>
              </div>
            </li>
          </ul>
        </div>
        <DemoForm />
      </section>

    </div>
  );
}
