import React, { useState } from 'react';
import DemoForm from '../../components/DemoForm';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Install Data Loggers',
    desc: 'LogPRO® gateways are installed at substations, distribution transformers, and feeder points to collect voltage, current, and energy data remotely — no downtime required.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="6" width="22" height="12" rx="2"/><path d="M12 12h.01"/></svg>,
  },
  {
    step: '02',
    title: 'IoT Cloud Aggregation',
    desc: 'Energy meter data from every feeder and DT is pushed to the M2MLogger cloud over 4G/Ethernet. All readings are time-stamped and stored for long-term analysis.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
  },
  {
    step: '03',
    title: 'Dashboards & Analytics',
    desc: 'Feeder-wise energy accounting, load profiles, T&D loss calculations, and distribution efficiency reports — all accessible from any browser with role-based access control.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  },
  {
    step: '04',
    title: 'Alerts & Remote Control',
    desc: 'SMS/email alerts for overload, voltage sag, and energy theft anomalies. Switch feeders ON/OFF remotely from the cloud with a single click — no field visit needed.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  },
];

const FEATURES = [
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    title: 'Real-Time Energy Monitoring',
    desc: 'Track energy consumption across every feeder, DT, and consumer point in real time — with 15-minute interval data and live dashboard updates.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>,
    title: 'Detailed Energy Audit Reports',
    desc: 'Feeder-wise energy accounting, T&D loss reports, and distribution efficiency analytics for regulatory submissions and internal audits.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    title: 'Energy Theft Detection',
    desc: 'Automated consumption pattern analysis flags anomalies at the DT or feeder level — identify unauthorised tapping immediately before losses escalate.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    title: 'Overload & Spike Alerts',
    desc: 'Instant SMS/email alerts when power consumption exceeds defined overload thresholds — prevent transformer failures and feeder trips before they happen.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><rect x="1" y="6" width="22" height="12" rx="2"/><path d="M12 12h.01"/></svg>,
    title: 'Load Shedding Management',
    desc: 'Plan and execute load shedding schedules remotely — switch feeder segments ON/OFF from the cloud dashboard with one click and log every action.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    title: 'Consumption Pattern Analysis',
    desc: 'Identify peak demand periods, usage trends, and optimisation opportunities using historical load profiles — with actionable efficiency recommendations.',
  },
];

const MONITOR_PARAMS = [
  {
    group: 'Power Quality',
    color: 'var(--orange)',
    items: ['Voltage — R, Y, B Phase (V)', 'Current per Phase (A)', 'Power Factor (PF)', 'Frequency (Hz)', 'THD — Voltage & Current', 'Voltage Unbalance (%)'],
  },
  {
    group: 'Energy & Demand',
    color: '#3B82F6',
    items: ['Active Energy (kWh)', 'Reactive Energy (kVARh)', 'Maximum Demand (kVA)', 'Load Profile (15 min)', 'T&D Losses (kWh)', 'Distribution Efficiency (%)'],
  },
  {
    group: 'Grid Events',
    color: '#EF4444',
    items: ['Overload / Fault Flag', 'Voltage Sag / Swell Events', 'Energy Theft Anomaly Flag', 'Load Shedding Events', 'Breaker Trip Status', 'Feeder ON/OFF State'],
  },
];

const BENEFITS = [
  { stat: '↓ 30%',  label: 'T&D Losses',            desc: 'Feeder-level energy accounting pinpoints where losses occur — reducing aggregate T&D losses by 20–30%.' },
  { stat: '< 1 hr', label: 'Theft Detection Time',   desc: 'Automated anomaly detection flags consumption irregularities within minutes — versus days by manual audit.' },
  { stat: '↓ 25%',  label: 'Transformer Failures',   desc: 'Overload alerts and load trend analysis prevent transformer failures before they occur.' },
  { stat: '100%',   label: 'Load Shedding Logged',   desc: 'Every feeder switching event is time-stamped and cloud-stored — full audit trail for regulatory review.' },
];

const SECTORS = [
  { icon: '⚡', title: 'DISCOMs & Utilities',         desc: 'Last-mile feeder monitoring, DT energy accounting, and theft detection for state power distribution companies.' },
  { icon: '🏙', title: 'Smart City Projects',          desc: 'Integrated grid intelligence for urban area distribution networks under Smart Cities Mission and AMRUT programmes.' },
  { icon: '🏭', title: 'Industrial Captive Power',     desc: '11 kV / 33 kV feeder monitoring for captive power plants and industrial grid connections.' },
  { icon: '🏢', title: 'Commercial Complexes',         desc: 'HT metering, transformer monitoring, and energy audit for malls, IT parks, and mixed-use developments.' },
  { icon: '🌾', title: 'Rural Electrification',        desc: 'Low-cost feeder monitoring for agricultural feeders and rural distribution networks under DDUGJY/SAUBHAGYA.' },
  { icon: '🔋', title: 'Renewable Integration',        desc: 'Grid-edge monitoring for solar and wind injection points — reconcile generation vs grid drawl in real time.' },
];

const PLATFORM_FEATURES = [
  { title: 'Feeder-Wise Energy Accounting', desc: 'Reconcile energy sent and received at every feeder — calculate AT&C losses with daily precision.' },
  { title: 'Theft Anomaly Engine',          desc: 'Statistical pattern analysis flags consumption irregularities at individual DTs or consumer connections.' },
  { title: 'Load Profile & Demand Charts',  desc: '15-minute interval load profiles with peak demand tracking and historical trend comparison.' },
  { title: 'Remote Feeder Switching',       desc: 'One-click ON/OFF control of feeder breakers from the cloud — with time-stamped action logs.' },
  { title: 'Auto Distribution Reports',     desc: 'Scheduled energy audit, fault, load shedding, and efficiency reports for DISCOM and regulatory submissions.' },
];

const FEEDERS = [
  { id: 'F-01 Residential',  load: 82,  kw: 124.6, status: 'Normal',   sc: '#22C55E' },
  { id: 'F-02 Industrial',   load: 96,  kw: 248.2, status: 'Near Peak', sc: '#FBBF24' },
  { id: 'F-03 Commercial',   load: 71,  kw: 186.4, status: 'Normal',   sc: '#22C55E' },
  { id: 'F-04 Agricultural', load: 45,  kw: 62.1,  status: 'Normal',   sc: '#22C55E' },
];

export default function SmartGrid() {
  const [activeHw, setActiveHw] = useState('plus2');

  return (
    <div className="page-transition">

      {/* ── HERO ── */}
      <section className="solar-hero">
        <div className="solar-hero-left">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            Applications / Power Distribution
          </div>
          <div className="env-category-chips">
            {['Energy Audit', 'Theft Detection', 'Load Shedding', 'Remote Control'].map(c => (
              <span className="env-chip" key={c}>{c}</span>
            ))}
          </div>
          <h1>Smart <span className="accent">Grid</span><br />Monitoring</h1>
          <p className="hero-desc">
            Monitor energy consumption across every feeder and distribution transformer in real time.
            Detect energy theft, manage load shedding remotely, and generate audit-ready AT&amp;C
            loss reports — all from one cloud platform.
          </p>
          <div className="hero-cta">
            <a href="#demo" className="btn-orange">Request Demo</a>
            <a href="#how-it-works" className="btn-hero-secondary">
              <span className="play-icon">
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
                  <path d="M1 1l8 5-8 5V1z" fill="currentColor"/>
                </svg>
              </span>
              How It Works
            </a>
          </div>
        </div>

        <div className="solar-hero-right">
          {/* Smart Grid Dashboard Mockup */}
          <div className="dashboard-mockup">
            <div className="dashboard-titlebar">
              <div className="titlebar-dot" style={{ background: '#FF5F57' }}></div>
              <div className="titlebar-dot" style={{ background: '#FFBC2E' }}></div>
              <div className="titlebar-dot" style={{ background: '#28CA41' }}></div>
              <span className="titlebar-url">cloud.m2mlogger.com / smart-grid</span>
            </div>

            <div className="dashboard-header">
              <div className="dash-metric">
                <div className="dash-metric-label">Total Distributed Today</div>
                <div className="dash-metric-value" style={{ color: 'var(--orange)' }}>18.4 MWh</div>
                <div className="dash-metric-sub dash-green">↑ 2.1% vs yesterday</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">T&amp;D Loss</div>
                <div className="dash-metric-value" style={{ color: '#FBBF24' }}>6.2%</div>
                <div className="dash-metric-sub" style={{ color: '#888' }}>Target: &lt; 8%</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Active Alarms</div>
                <div className="dash-metric-value" style={{ color: '#EF4444' }}>2</div>
                <div className="dash-metric-sub" style={{ color: '#EF4444' }}>1 overload · 1 theft</div>
              </div>
            </div>

            <div className="dashboard-body">
              <div className="dash-chart-label">Feeder Load — Live</div>
              <div className="sg-feeder-grid">
                {FEEDERS.map(f => (
                  <div className="sg-feeder-row" key={f.id}>
                    <div className="sg-feeder-id">{f.id}</div>
                    <div className="sg-feeder-bar-wrap">
                      <div className="sg-feeder-bar">
                        <div
                          className="sg-feeder-fill"
                          style={{
                            width: `${f.load}%`,
                            background: f.load > 90 ? '#FBBF24' : 'var(--orange)',
                          }}
                        />
                      </div>
                      <span className="sg-feeder-pct">{f.load}%</span>
                    </div>
                    <div className="sg-feeder-kw" style={{ color: f.sc }}>{f.kw} kW</div>
                  </div>
                ))}
              </div>

              {/* 24hr load profile sparkline */}
              <div className="dash-chart-label" style={{ marginTop: '10px' }}>24-hr Load Profile</div>
              <div className="mini-bars" style={{ height: '40px' }}>
                {[30,40,55,60,75,80,92,98,95,88,85,90,88,84,80,75,70,68,72,78,82,65,50,35].map((h, i) => (
                  <div
                    key={i}
                    className="mini-bar"
                    style={{
                      height: `${h}%`,
                      background: h > 90 ? '#FBBF24' : 'var(--orange)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Float card */}
          <div className="solar-float-card">
            <div className="solar-float-label">⚠ Energy Theft Alert</div>
            <div className="solar-float-value" style={{ fontSize: '13px', color: '#EF4444', lineHeight: 1.4 }}>
              DT-14 · F-03 Commercial
            </div>
            <div className="solar-float-change" style={{ color: '#EF4444' }}>+38% consumption anomaly</div>
          </div>
        </div>
      </section>

      {/* ── IMPACT BAND ── */}
      <section className="solar-impact-band">
        <div className="solar-impact-inner">
          <div className="solar-impact-label">Proven outcomes across power distribution networks</div>
          <div className="solar-impact-metrics">
            {[
              { val: '↓ 30%',  desc: 'T&D Losses' },
              { val: '< 1 hr', desc: 'Theft Detection' },
              { val: '↓ 25%',  desc: 'Transformer Failures' },
              { val: '100%',   desc: 'Load Shedding Logged' },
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
        <div className="section-eyebrow">M2MLogger Grid Intelligence</div>
        <div className="section-header">
          <div>
            <h2>GridFRONT™<br /><span className="accent">Distribution Intelligence Cloud</span></h2>
          </div>
          <p className="section-desc">
            From a single substation to a city-wide distribution network — one platform for feeder
            monitoring, theft detection, load management, and AT&amp;C loss reporting.
          </p>
        </div>

        <div className="solar-platform-grid">
          <div className="solar-platform-visual">
            <div className="spv-screen">
              <div className="spv-topbar">
                <span className="spv-logo-dot"></span>
                GridFRONT™ — Substation Overview
              </div>
              <div className="spv-row">
                {[
                  { name: 'Substation A — 6 Feeders (4.8 MVA)',  pct: 78, tag: 'Normal',   sc: '#22C55E' },
                  { name: 'Substation B — 4 Feeders (3.2 MVA)',  pct: 94, tag: 'Near Peak', sc: '#FBBF24' },
                  { name: 'Substation C — 8 Feeders (6.4 MVA)',  pct: 65, tag: 'Normal',   sc: '#22C55E' },
                ].map(row => (
                  <div className="spv-plant" key={row.name}>
                    <div className="spv-plant-name">{row.name}</div>
                    <div className="spv-plant-bar">
                      <div style={{ width: `${row.pct}%`, background: row.pct > 90 ? '#FBBF24' : 'var(--orange)' }}></div>
                    </div>
                    <div className="spv-plant-meta">
                      Load: {row.pct}% &nbsp;·&nbsp;
                      Status: <span style={{ color: row.sc }}>● {row.tag}</span>
                    </div>
                  </div>
                ))}
                <div className="spv-legend">
                  <span className="spv-legend-item"><span style={{ color: '#22C55E' }}>●</span> Normal</span>
                  <span className="spv-legend-item"><span style={{ color: '#FBBF24' }}>●</span> Near Peak</span>
                  <span className="spv-legend-item"><span style={{ color: '#EF4444' }}>●</span> Overload / Theft</span>
                </div>
              </div>
            </div>
          </div>

          <div className="solar-platform-features">
            {PLATFORM_FEATURES.map(f => (
              <div className="spf-item" key={f.title}>
                <div className="spf-check">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7l3.5 3.5 6-7" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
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
            From data logger installation to live feeder dashboards in under 48 hours — no substation downtime.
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

      {/* ── FEATURES ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Full Intelligence</div>
        <div className="section-header">
          <div><h2>What Our Platform <span className="accent">Delivers</span></h2></div>
          <p className="section-desc">
            Every capability your DISCOM operations, loss reduction, and compliance teams need.
          </p>
        </div>
        <div className="solar-monitor-grid" style={{ marginTop: '48px' }}>
          {FEATURES.map(f => (
            <div className="solar-monitor-card" key={f.title}>
              <div className="solar-monitor-icon">{f.icon}</div>
              <div className="solar-monitor-title">{f.title}</div>
              <p className="solar-monitor-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PARAMETERS ── */}
      <section className="section">
        <div className="section-eyebrow">Complete Visibility</div>
        <div className="section-header">
          <div><h2>Parameters <span className="accent">We Monitor</span></h2></div>
          <p className="section-desc">
            From power quality at the substation bus to energy theft flags at the last-mile DT.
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

      {/* ── BENEFITS ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Business Impact</div>
        <div className="section-header">
          <div><h2>Why Smart Grid Monitoring <span className="accent">Pays Off</span></h2></div>
          <p className="section-desc">
            Measurable reductions in losses, theft, and outage duration — with a clear ROI payback period.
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
            Auto-generated reports for DISCOM loss-reduction programmes, regulatory audits, and management reviews.
          </p>
        </div>
        <div className="energy-report-grid">
          {[
            { icon: '⚡', title: 'Total Energy Distributed',       desc: 'Feeder-wise and DT-wise daily / monthly energy accounting — the foundation of AT&C loss calculation.' },
            { icon: '🔌', title: 'Load Shedding Report',           desc: 'Complete log of every feeder switching event with duration, affected load, and operator action record.' },
            { icon: '⚠', title: 'Fault & Alarm Report',           desc: 'Timestamped history of overloads, voltage events, trips, and energy theft anomalies with location IDs.' },
            { icon: '📊', title: 'Distribution Efficiency Report', desc: 'AT&C losses, distribution efficiency percentage, and power quality KPIs formatted for regulatory submission.' },
          ].map(r => (
            <div className="energy-report-card" key={r.title}>
              <div className="energy-report-icon">{r.icon}</div>
              <div className="energy-report-title">{r.title}</div>
              <p className="energy-report-desc">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTORS ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Where We Deploy</div>
        <div className="section-header">
          <div><h2>Built For <span className="accent">Every Grid Operator</span></h2></div>
          <p className="section-desc">
            From state DISCOMs to captive industrial grids — one platform scales across any distribution network.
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
          <div><h2>Choose Your <span className="accent">Data Logger</span></h2></div>
          <p className="section-desc">
            Both options ship pre-configured with grid monitoring firmware and support Modbus, DNP3, and IEC 61850 energy meters out of the box.
          </p>
        </div>

        <div className="hw-selector-tabs">
          <button className={`hw-tab ${activeHw === 'plus2' ? 'hw-tab-active' : ''}`} onClick={() => setActiveHw('plus2')}>LogPRO® PLUS 2</button>
          <button className={`hw-tab ${activeHw === 'ezlink' ? 'hw-tab-active' : ''}`} onClick={() => setActiveHw('ezlink')}>EZLink® EVO</button>
        </div>

        <div className="hw-detail-card">
          {activeHw === 'plus2' ? (
            <>
              <div className="hw-detail-left">
                <div className="hw-badge hw-badge-black" style={{ marginBottom: '20px' }}>LogPRO® PLUS 2</div>
                <h3 className="hw-detail-name">LogPRO® PLUS 2</h3>
                <p className="hw-detail-segment">For substations, primary feeders &amp; large DTs</p>
                <p className="hw-detail-desc">
                  Industrial-grade substation data logger with multi-protocol energy meter integration
                  and DIN-rail form factor. Handles large analog and digital I/O counts for full
                  substation bay monitoring and remote breaker control.
                </p>
                <ul className="hw-detail-specs">
                  <li>Energy meter protocols: Modbus, DNP3, IEC 61850, DLMS</li>
                  <li>Analog inputs: 16× 4–20 mA / 0–10 V</li>
                  <li>Digital I/O: 32× DI / 16× DO (relay)</li>
                  <li>Connectivity: 4G LTE Cat-12, Dual SIM, Ethernet, RS485</li>
                  <li>IP Rating: IP65 / DIN-rail mount</li>
                  <li>Operating temp: −40°C to +75°C</li>
                </ul>
                <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '8px', display: 'inline-block' }}>Get LogPRO® PLUS 2</a>
              </div>
              <div className="hw-detail-right">
                <svg width="220" height="160" viewBox="0 0 220 160" fill="none">
                  <rect x="20" y="40" width="180" height="80" rx="8" fill="#2E2E2E"/>
                  <rect x="34" y="56" width="70" height="48" rx="4" fill="#1C1C1C"/>
                  <text x="69" y="77" textAnchor="middle" fill="var(--orange)" fontSize="8" fontFamily="monospace">LogPRO® PLUS 2</text>
                  <rect x="38" y="82" width="18" height="8" rx="2" fill="#333"/>
                  <rect x="60" y="82" width="18" height="8" rx="2" fill="#333"/>
                  <rect x="82" y="82" width="14" height="8" rx="2" fill="#444"/>
                  <rect x="38" y="94" width="18" height="6" rx="1" fill="#333"/>
                  <rect x="60" y="94" width="18" height="6" rx="1" fill="#333"/>
                  <circle cx="158" cy="60" r="5" fill="#22C55E"/>
                  <circle cx="174" cy="60" r="5" fill="var(--orange)" opacity="0.8"/>
                  <rect x="148" y="74" width="40" height="6" rx="2" fill="#444"/>
                  <rect x="148" y="86" width="30" height="6" rx="2" fill="#444"/>
                  <text x="110" y="140" textAnchor="middle" fill="#9A9590" fontSize="12" fontFamily="Inter,sans-serif">LogPRO® PLUS 2 Gateway</text>
                </svg>
              </div>
            </>
          ) : (
            <>
              <div className="hw-detail-left">
                <div className="hw-badge hw-badge-orange" style={{ marginBottom: '20px' }}>EZLink® EVO</div>
                <h3 className="hw-detail-name">EZLink® EVO</h3>
                <p className="hw-detail-segment">For distribution transformers &amp; secondary feeders</p>
                <p className="hw-detail-desc">
                  Compact 4G IoT gateway designed for DT-level energy monitoring and last-mile feeder
                  data collection. Installs directly at the pole-mounted or pad-mounted transformer with
                  minimal wiring effort.
                </p>
                <ul className="hw-detail-specs">
                  <li>Energy meter protocols: Modbus RTU, optical port (IEC 62056)</li>
                  <li>Analog inputs: 4× 4–20 mA / 0–5 V</li>
                  <li>Digital I/O: 8× DI / 4× DO (relay)</li>
                  <li>Connectivity: 4G LTE, Wi-Fi, NB-IoT option</li>
                  <li>IP Rating: IP65 — pole or kiosk mount</li>
                  <li>Operating temp: −20°C to +65°C</li>
                </ul>
                <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '8px', display: 'inline-block' }}>Get EZLink® EVO</a>
              </div>
              <div className="hw-detail-right">
                <svg width="220" height="160" viewBox="0 0 220 160" fill="none">
                  <rect x="30" y="30" width="160" height="100" rx="10" fill="#F6F5F2" stroke="#E5E1DA" strokeWidth="1.5"/>
                  <rect x="50" y="52" width="120" height="56" rx="6" fill="#fff" stroke="#E5E1DA"/>
                  <circle cx="75" cy="80" r="12" fill="var(--orange)" opacity="0.15"/>
                  <circle cx="75" cy="80" r="6" fill="var(--orange)"/>
                  <rect x="96" y="72" width="60" height="7" rx="3" fill="#E5E1DA"/>
                  <rect x="96" y="84" width="40" height="5" rx="2" fill="#E5E1DA"/>
                  <circle cx="166" cy="44" r="5" fill="#22C55E"/>
                  <text x="110" y="130" textAnchor="middle" fill="#9A9590" fontSize="12" fontFamily="Inter,sans-serif">EZLink® EVO IoT Gateway</text>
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
          <h2 className="cta-heading">Deploy Grid Intelligence<br />Across Your <span className="accent">Network Today</span></h2>
          <ul className="cta-points">
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <circle cx="9" cy="9" r="7"/><path d="M9 5v4l3 3"/>
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Live in Under 48 Hours</div>
                <div className="cta-point-desc">Loggers install at the substation or DT — no feeder downtime, no panel redesign required.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="6"/><line x1="16.5" y1="16.5" x2="21" y2="21"/>
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Detect Theft Immediately</div>
                <div className="cta-point-desc">Automated anomaly detection flags consumption irregularities at DT level — alert your field crew instantly.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M4 9l4 4 6-7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <div className="cta-point-title">AT&amp;C Loss Reports on Demand</div>
                <div className="cta-point-desc">Auto-scheduled feeder energy accounting and efficiency reports — ready for DISCOM and regulatory submissions.</div>
              </div>
            </li>
          </ul>
        </div>
        <DemoForm />
      </section>

    </div>
  );
}
