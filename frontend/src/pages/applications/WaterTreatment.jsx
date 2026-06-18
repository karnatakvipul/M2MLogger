import React, { useState } from 'react';
import DemoForm from '../../components/DemoForm';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Install Field Sensors',
    desc: 'pH, turbidity, flow, and level sensors are mounted at inlet, outlet, and each treatment stage. Controllers wire directly to existing SCADA panels or standalone.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  },
  {
    step: '02',
    title: 'IoT Cloud Aggregation',
    desc: 'Data from every sensor point is pushed to the M2MLogger cloud over 4G/Ethernet every minute. No on-site server required — all storage and processing is cloud-native.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
  },
  {
    step: '03',
    title: 'Dashboards & Analytics',
    desc: 'Real-time treatment stage dashboards, trend charts, and compliance reports accessible from any browser or mobile device — with role-based access for operators and managers.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  },
  {
    step: '04',
    title: 'Remote ON/OFF Control',
    desc: 'Trigger pumps, dosing systems, and valves remotely with a single click from the cloud dashboard. No site visit needed for routine switching or emergency response.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>,
  },
  {
    step: '05',
    title: 'Alerts & Compliance',
    desc: 'SMS/email alerts for overflow, underflow, pH exceedance, and equipment malfunction. Auto-generated compliance reports sent to regulatory bodies on schedule.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  },
];

const FEATURES = [
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    title: 'Real-Time Remote Monitoring',
    desc: 'Track every treatment stage — pH, turbidity, flow, and tank levels — live from any device. No local server, no VPN.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>,
    title: 'Water Quality Reports',
    desc: 'Automated daily and monthly water quality reports with trend analysis — ready for CPCB/SPCB compliance submissions.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    title: 'Energy Consumption Audit',
    desc: 'Per-pump and per-stage energy tracking (kWh) to identify inefficient equipment and reduce operational costs.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    title: 'Overflow & Underflow Alarms',
    desc: 'Instant SMS/email alerts when tank levels breach set thresholds — preventing overflow incidents and regulatory violations.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>,
    title: 'Remote Pump Control',
    desc: 'Switch pumps, dosing systems, and inlet/outlet valves ON or OFF remotely with one click. Reduce unnecessary site visits.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>,
    title: 'Malfunction Localisation',
    desc: 'Pinpoint the exact stage or equipment responsible for a quality deviation or alarm event — reducing fault-diagnosis time from hours to minutes.',
  },
];

const MONITOR_PARAMS = [
  {
    group: 'Water Quality',
    color: '#3B82F6',
    items: ['pH Level', 'Turbidity (NTU)', 'Dissolved Oxygen (mg/L)', 'BOD (mg/L)', 'COD (mg/L)', 'TSS / TDS (mg/L)', 'Residual Chlorine', 'Temperature (°C)'],
  },
  {
    group: 'Flow & Levels',
    color: 'var(--orange)',
    items: ['Inlet Flow Rate (m³/hr)', 'Outlet Flow Rate (m³/hr)', 'Total Volume Treated (m³)', 'Sump / Tank Level (m)', 'Overflow / Underflow Flag', 'Pressure (bar)'],
  },
  {
    group: 'Equipment & Energy',
    color: '#22C55E',
    items: ['Pump Run Status', 'Motor Current (A)', 'Pump ON/OFF Hours', 'Energy per Stage (kWh)', 'Dosing Pump Rate', 'Valve Open/Close Status'],
  },
];

const BENEFITS = [
  { stat: '100%', label: 'Remote Visibility',   desc: 'Monitor every treatment stage from a single cloud dashboard — no on-site presence needed for routine checks.' },
  { stat: '↓ 60%', label: 'Fault Response Time', desc: 'Pinpoint malfunction location instantly and dispatch the right crew with exact equipment details.' },
  { stat: '↓ 30%', label: 'Energy Costs',        desc: 'Identify energy-hungry pumps and optimise scheduling — typically cutting energy bills 20–30%.' },
  { stat: 'Zero',   label: 'Compliance Misses',   desc: 'Auto-generated CPCB/SPCB reports and threshold alerts ensure regulatory submissions are never late.' },
];

const SECTORS = [
  { icon: '🏙', title: 'Municipal Water Works',        desc: 'Drinking water treatment plant monitoring with end-to-end flow tracking from intake to consumer tap.' },
  { icon: '🏭', title: 'Effluent Treatment Plants',    desc: 'Industrial ETP compliance monitoring — COD, BOD, TSS, and pH with automated CPCB reporting.' },
  { icon: '🌊', title: 'Sewage Treatment Plants',      desc: 'Real-time STP performance tracking for ULBs, housing boards, and smart city projects.' },
  { icon: '🏢', title: 'Common ETP (CETP)',            desc: 'Shared effluent treatment for industrial estates — multi-tenant dashboards with per-unit contributions.' },
  { icon: '🐟', title: 'Aquaculture & Fisheries',     desc: 'Dissolved oxygen, pH, and temperature monitoring for fish farms and shrimp ponds.' },
  { icon: '💊', title: 'Pharma & Food Processing',    desc: 'Ultra-pure water monitoring and effluent quality logging for GMP-compliant production facilities.' },
];

const PLATFORM_FEATURES = [
  { title: 'Treatment Stage Dashboard',   desc: 'Stage-by-stage view of inlet → primary → secondary → tertiary → outlet with live quality readings.' },
  { title: 'Threshold-Based Alerting',   desc: 'Set upper/lower limits per parameter. Breach triggers SMS, email, and in-app notification instantly.' },
  { title: 'Compliance Report Engine',   desc: 'Auto-schedule daily, monthly, and annual reports formatted for CPCB/SPCB submission.' },
  { title: 'Remote Actuation',           desc: 'Cloud-based pump and valve control — one-click switching without any site visit.' },
  { title: 'Energy Analytics',           desc: 'Per-pump kWh tracking with shift-wise and stage-wise breakdowns for cost optimisation.' },
];

const WQ_PARAMS = [
  { label: 'pH',         val: '7.2',  unit: '',      color: '#22C55E', ok: true  },
  { label: 'Turbidity', val: '3.4',  unit: 'NTU',   color: '#22C55E', ok: true  },
  { label: 'COD',        val: '248',  unit: 'mg/L',  color: '#FBBF24', ok: false },
  { label: 'DO',         val: '6.8',  unit: 'mg/L',  color: '#22C55E', ok: true  },
];

export default function WaterTreatment() {
  const [activeHw, setActiveHw] = useState('hydro');

  return (
    <div className="page-transition">

      {/* ── HERO ── */}
      <section className="solar-hero">
        <div className="solar-hero-left">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            Applications / Water Infrastructure
          </div>
          <div className="env-category-chips">
            {['Water Quality', 'Flow Monitoring', 'Remote Control', 'Compliance'].map(c => (
              <span className="env-chip" key={c}>{c}</span>
            ))}
          </div>
          <h1>Water <span className="accent">Treatment</span><br />Monitoring</h1>
          <p className="hero-desc">
            Remotely monitor wastewater treatment plants in real time. Track pH, turbidity,
            flow, and tank levels across every treatment stage — with SMS/email alerts and
            one-click remote pump control from the cloud.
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
          {/* Water Treatment Dashboard Mockup */}
          <div className="dashboard-mockup">
            <div className="dashboard-titlebar">
              <div className="titlebar-dot" style={{ background: '#FF5F57' }}></div>
              <div className="titlebar-dot" style={{ background: '#FFBC2E' }}></div>
              <div className="titlebar-dot" style={{ background: '#28CA41' }}></div>
              <span className="titlebar-url">cloud.m2mlogger.com / water-treatment</span>
            </div>

            <div className="dashboard-header">
              <div className="dash-metric">
                <div className="dash-metric-label">Total Treated Today</div>
                <div className="dash-metric-value" style={{ color: '#3B82F6' }}>4,820 m³</div>
                <div className="dash-metric-sub dash-green">↑ 3% vs yesterday</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Inlet Flow</div>
                <div className="dash-metric-value" style={{ color: 'var(--orange)' }}>42.6 m³/hr</div>
                <div className="dash-metric-sub" style={{ color: '#888' }}>● Normal</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Active Alarms</div>
                <div className="dash-metric-value" style={{ color: '#FBBF24' }}>1</div>
                <div className="dash-metric-sub" style={{ color: '#FBBF24' }}>COD high</div>
              </div>
            </div>

            <div className="dashboard-body">
              <div className="dash-chart-label">Water Quality — Live Parameters</div>
              <div className="wt-quality-grid">
                {WQ_PARAMS.map(p => (
                  <div className="wt-quality-card" key={p.label}>
                    <div className="wt-quality-label">{p.label}</div>
                    <div className="wt-quality-val" style={{ color: p.color }}>
                      {p.val}<span className="wt-quality-unit">{p.unit}</span>
                    </div>
                    <div className="wt-quality-status" style={{ color: p.color }}>
                      {p.ok ? '● OK' : '▲ High'}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tank level bar */}
              <div className="dash-chart-label" style={{ marginTop: '10px' }}>Equalization Tank Level</div>
              <div className="wt-tank-bar-wrap">
                <div className="wt-tank-bar">
                  <div className="wt-tank-fill" style={{ width: '68%' }}></div>
                  <span className="wt-tank-label">68%</span>
                </div>
                <span className="wt-tank-safe">Safe range: 30–85%</span>
              </div>
            </div>
          </div>

          {/* Float card */}
          <div className="solar-float-card">
            <div className="solar-float-label">Active Alarm</div>
            <div className="solar-float-value" style={{ fontSize: '13px', color: '#FBBF24', lineHeight: 1.4 }}>
              Secondary Clarifier
            </div>
            <div className="solar-float-change" style={{ color: '#FBBF24' }}>COD: 248 mg/L (limit: 200)</div>
          </div>
        </div>
      </section>

      {/* ── IMPACT BAND ── */}
      <section className="solar-impact-band">
        <div className="solar-impact-inner">
          <div className="solar-impact-label">Measurable outcomes across water infrastructure</div>
          <div className="solar-impact-metrics">
            {[
              { val: '100%',  desc: 'Remote Visibility' },
              { val: '↓ 60%', desc: 'Fault Response Time' },
              { val: '↓ 30%', desc: 'Energy Costs' },
              { val: 'Zero',  desc: 'Compliance Misses' },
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
        <div className="section-eyebrow">M2MLogger Water Platform</div>
        <div className="section-header">
          <div>
            <h2>HydroFRONT™<br /><span className="accent">Water Intelligence Cloud</span></h2>
          </div>
          <p className="section-desc">
            A single platform for municipal water works, ETPs, STPs, and CETPs —
            covering real-time monitoring, compliance reporting, and remote equipment control.
          </p>
        </div>

        <div className="solar-platform-grid">
          <div className="solar-platform-visual">
            <div className="spv-screen">
              <div className="spv-topbar">
                <span className="spv-logo-dot"></span>
                HydroFRONT™ — Treatment Overview
              </div>
              <div className="spv-row">
                {[
                  { name: 'Inlet → Primary Treatment',       pct: 100, tag: 'Normal',  sc: '#22C55E' },
                  { name: 'Secondary Clarifier',             pct: 80,  tag: 'COD High', sc: '#FBBF24' },
                  { name: 'Tertiary Filter → Outlet',        pct: 100, tag: 'Normal',  sc: '#22C55E' },
                ].map(row => (
                  <div className="spv-plant" key={row.name}>
                    <div className="spv-plant-name">{row.name}</div>
                    <div className="spv-plant-bar">
                      <div style={{ width: `${row.pct}%`, background: row.pct < 90 ? '#FBBF24' : 'var(--orange)' }}></div>
                    </div>
                    <div className="spv-plant-meta">
                      Status: <span style={{ color: row.sc }}>● {row.tag}</span>
                    </div>
                  </div>
                ))}
                <div className="spv-legend">
                  <span className="spv-legend-item"><span style={{ color: '#22C55E' }}>●</span> Within Limits</span>
                  <span className="spv-legend-item"><span style={{ color: '#FBBF24' }}>●</span> Threshold Breach</span>
                  <span className="spv-legend-item"><span style={{ color: '#EF4444' }}>●</span> Alarm</span>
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
            From sensor installation to compliance-ready dashboards in under 72 hours — no civil work, no SCADA replacement.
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

      {/* ── FEATURES ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Full Control</div>
        <div className="section-header">
          <div><h2>What Our Platform <span className="accent">Does</span></h2></div>
          <p className="section-desc">
            Every capability your plant operators, compliance officers, and management teams need.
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
            End-to-end parameter coverage from inlet quality to outlet compliance and equipment health.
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
          <div><h2>Why Smart Water Monitoring <span className="accent">Pays Off</span></h2></div>
          <p className="section-desc">
            Measurable improvements in uptime, compliance, energy cost, and operational efficiency.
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
            Auto-generated reports for CPCB/SPCB compliance, internal audits, and operational reviews.
          </p>
        </div>
        <div className="energy-report-grid">
          {[
            { icon: '💧', title: 'Water Quality Report',      desc: 'Daily and monthly pH, turbidity, COD, BOD, and TSS trends — formatted for regulatory submission.' },
            { icon: '⚡', title: 'Energy Consumption Report', desc: 'Per-pump and per-stage energy audit (kWh) for identifying inefficient equipment and reducing OPEX.' },
            { icon: '⚠', title: 'Malfunction & Alarm Report', desc: 'Full history of threshold breaches, equipment failures, and overflow events with timestamps and locations.' },
            { icon: '📊', title: 'Volume & Flow Report',       desc: 'Total daily/monthly volume treated, inlet vs outlet flow reconciliation, and treatment efficiency ratios.' },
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
          <div><h2>Built For <span className="accent">Every Water Facility</span></h2></div>
          <p className="section-desc">
            Municipal waterworks to pharma ETPs — one platform handles all water treatment verticals.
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
            Both options ship pre-configured with water treatment firmware and support Modbus, 4–20 mA, and SDI-12 sensors out of the box.
          </p>
        </div>

        <div className="hw-selector-tabs">
          <button className={`hw-tab ${activeHw === 'hydro' ? 'hw-tab-active' : ''}`} onClick={() => setActiveHw('hydro')}>LogPRO® HydroMET</button>
          <button className={`hw-tab ${activeHw === 'ezlink' ? 'hw-tab-active' : ''}`} onClick={() => setActiveHw('ezlink')}>EZLink® 4G</button>
        </div>

        <div className="hw-detail-card">
          {activeHw === 'hydro' ? (
            <>
              <div className="hw-detail-left">
                <div className="hw-badge hw-badge-black" style={{ marginBottom: '20px' }}>LogPRO® HydroMET</div>
                <h3 className="hw-detail-name">LogPRO® HydroMET</h3>
                <p className="hw-detail-segment">For municipal waterworks, STPs &amp; large ETPs</p>
                <p className="hw-detail-desc">
                  Industrial-grade water station datalogger with multi-protocol sensor support and
                  built-in environmental protection for harsh plant environments. Handles large
                  sensor arrays across multiple treatment stages.
                </p>
                <ul className="hw-detail-specs">
                  <li>Analog inputs: 8× 4–20 mA / 0–5 V</li>
                  <li>Digital inputs: 16× DI / 8× DO (relay)</li>
                  <li>Protocols: Modbus RTU/TCP, SDI-12, HART</li>
                  <li>Connectivity: 4G LTE, Ethernet, RS485</li>
                  <li>IP Rating: IP67 — dust and immersion proof</li>
                  <li>Operating temp: −20°C to +65°C</li>
                </ul>
                <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '8px', display: 'inline-block' }}>Get HydroMET</a>
              </div>
              <div className="hw-detail-right">
                <svg width="220" height="160" viewBox="0 0 220 160" fill="none">
                  <rect x="20" y="30" width="180" height="100" rx="8" fill="#2E2E2E"/>
                  <rect x="34" y="48" width="80" height="64" rx="4" fill="#1C1C1C"/>
                  <text x="74" y="72" textAnchor="middle" fill="var(--orange)" fontSize="8" fontFamily="monospace">LogPRO® HydroMET</text>
                  <rect x="38" y="78" width="18" height="8" rx="2" fill="#333"/>
                  <rect x="60" y="78" width="18" height="8" rx="2" fill="#333"/>
                  <rect x="82" y="78" width="18" height="8" rx="2" fill="#444"/>
                  <rect x="38" y="90" width="18" height="8" rx="2" fill="#333"/>
                  <rect x="60" y="90" width="18" height="8" rx="2" fill="#333"/>
                  <circle cx="160" cy="52" r="5" fill="#22C55E"/>
                  <circle cx="176" cy="52" r="5" fill="#3B82F6" opacity="0.8"/>
                  <rect x="148" y="68" width="40" height="6" rx="2" fill="#444"/>
                  <rect x="148" y="80" width="30" height="6" rx="2" fill="#444"/>
                  <text x="110" y="148" textAnchor="middle" fill="#9A9590" fontSize="12" fontFamily="Inter,sans-serif">LogPRO® HydroMET Gateway</text>
                </svg>
              </div>
            </>
          ) : (
            <>
              <div className="hw-detail-left">
                <div className="hw-badge hw-badge-orange" style={{ marginBottom: '20px' }}>EZLink® 4G</div>
                <h3 className="hw-detail-name">EZLink® 4G</h3>
                <p className="hw-detail-segment">For small ETPs, STPs &amp; satellite monitoring points</p>
                <p className="hw-detail-desc">
                  Compact 4G IoT gateway ideal for smaller treatment facilities or distributed
                  monitoring points (pump stations, intermediate tanks). Quick-deploy with
                  plug-and-play sensor support and built-in SIM management.
                </p>
                <ul className="hw-detail-specs">
                  <li>Analog inputs: 4× 4–20 mA / 0–10 V</li>
                  <li>Digital inputs: 8× DI / 4× DO (relay)</li>
                  <li>Connectivity: 4G LTE Cat-4, Wi-Fi option</li>
                  <li>Data interval: 1 min (configurable)</li>
                  <li>IP Rating: IP65 — panel or wall mount</li>
                  <li>Operating temp: −20°C to +60°C</li>
                </ul>
                <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '8px', display: 'inline-block' }}>Get EZLink® 4G</a>
              </div>
              <div className="hw-detail-right">
                <svg width="220" height="160" viewBox="0 0 220 160" fill="none">
                  <rect x="30" y="30" width="160" height="100" rx="10" fill="#F6F5F2" stroke="#E5E1DA" strokeWidth="1.5"/>
                  <rect x="50" y="52" width="120" height="56" rx="6" fill="#fff" stroke="#E5E1DA"/>
                  <circle cx="75" cy="80" r="12" fill="#3B82F6" opacity="0.15"/>
                  <circle cx="75" cy="80" r="6" fill="#3B82F6"/>
                  <rect x="96" y="72" width="60" height="7" rx="3" fill="#E5E1DA"/>
                  <rect x="96" y="84" width="40" height="5" rx="2" fill="#E5E1DA"/>
                  <circle cx="166" cy="44" r="5" fill="#22C55E"/>
                  <text x="110" y="130" textAnchor="middle" fill="#9A9590" fontSize="12" fontFamily="Inter,sans-serif">EZLink® 4G IoT Gateway</text>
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
          <h2 className="cta-heading">Start Monitoring Your<br />Water Plant <span className="accent">Today</span></h2>
          <ul className="cta-points">
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <circle cx="9" cy="9" r="7"/><path d="M9 5v4l3 3"/>
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Live in Under 72 Hours</div>
                <div className="cta-point-desc">Sensors install at the field — no SCADA replacement, no civil work required.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M9 2l2 5h5l-4 3 1.5 5L9 12l-4.5 3L6 10 2 7h5z"/>
                </svg>
              </div>
              <div>
                <div className="cta-point-title">CPCB/SPCB Compliance Ready</div>
                <div className="cta-point-desc">Auto-scheduled reports formatted for regulatory submission — no manual data entry.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M4 9l4 4 6-7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Works With Existing Sensors</div>
                <div className="cta-point-desc">Supports 4–20 mA, Modbus, SDI-12, and HART — integrate your installed sensors without replacement.</div>
              </div>
            </li>
          </ul>
        </div>
        <DemoForm />
      </section>

    </div>
  );
}
