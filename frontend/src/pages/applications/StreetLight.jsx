import React, { useState } from 'react';
import DemoForm from '../../components/DemoForm';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Install Field Controllers',
    desc: 'Smart controllers are fitted on individual lamps or feeder pillars. Each unit measures voltage, current, and power factor while enabling remote on/off and dimming commands.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
  },
  {
    step: '02',
    title: 'IoT Cloud Aggregation',
    desc: 'Controllers communicate over GPRS, 4G, or mesh radio back to the M2MLogger cloud. Every lamp\'s status, burn hours, and energy reading is logged in real time.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
  },
  {
    step: '03',
    title: 'Dashboards & Analytics',
    desc: 'GIS-mapped lamp view, energy audit reports, fault heatmaps, and automatic schedule configuration — all accessible from any browser or mobile device.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  },
  {
    step: '04',
    title: 'Alerts & Automation',
    desc: 'SMS/email alerts on lamp burnouts, current leakage, and feeder faults. Sunrise/sunset scheduling and midnight-dimming policies are set once and run automatically.',
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  },
];

const FEATURES = [
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
    title: 'Remote Light Management',
    desc: 'Turn individual lamps or entire zones on/off from the cloud dashboard. No site visits required for routine switching or emergency response.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>,
    title: 'Individual Line Control',
    desc: 'Control every lamp or feeder independently — set different dimming levels for arterial roads, residential streets, and pedestrian paths.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    title: 'Light Intensity Dimming',
    desc: 'Automatically reduce brightness to 30–50% after midnight when traffic is minimal. Recover full brightness on motion or schedule.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    title: 'Fast Fault Detection',
    desc: 'Real-time identification of lamp burnouts, driver failures, and feeder faults — with GPS coordinates so field crews go straight to the problem.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>,
    title: 'Detailed Energy Audit',
    desc: 'Per-lamp kWh tracking, feeder-level energy accounting, and carbon savings reports to support municipal sustainability mandates.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    title: 'Automatic Schedule Config',
    desc: 'Sunrise/sunset-based switching schedules update automatically with location and season — no manual adjustment, ever.',
  },
];

const MONITOR_PARAMS = [
  {
    group: 'Electrical',
    color: 'var(--orange)',
    items: ['Voltage per Phase (V)', 'Current per Lamp / Cluster (A)', 'Active Power (W)', 'Power Factor', 'Energy Consumed (kWh)', 'THD — Voltage & Current'],
  },
  {
    group: 'Lamp Status',
    color: '#3B82F6',
    items: ['ON / OFF Status', 'Dimming Level (0–100%)', 'Cumulative Burn Hours', 'Lamp Burnout Detection', 'Driver Health', 'Current Leakage Flag'],
  },
  {
    group: 'Feeder & Environment',
    color: '#22C55E',
    items: ['Feeder Pillar Status', 'MCB / Fuse Trip Events', 'Ambient Light Level (Lux)', 'Sunrise / Sunset Time', 'Carbon Emission Saved', 'GPS Location Tag'],
  },
];

const BENEFITS = [
  { stat: '↓ 40%',  label: 'Energy Savings',       desc: 'Dimming and precise scheduling cut street lighting energy bills by 30–40% vs conventional timers.' },
  { stat: '< 5 min', label: 'Fault Response Time',  desc: 'Burnout detected and GPS-located instantly — field crew dispatched in minutes, not days.' },
  { stat: '↓ 60%',  label: 'Carbon Emissions',      desc: 'Real-time carbon savings tracking supports Smart City and municipal sustainability reporting.' },
  { stat: '100%',   label: 'Schedule Accuracy',     desc: 'Automatic sunrise/sunset schedules eliminate human error and lights-on-at-noon incidents.' },
];

const SECTORS = [
  { icon: '🏙', title: 'Urban Municipalities',   desc: 'City-wide lamp management across arterial roads, residential streets, and public parks from a single dashboard.' },
  { icon: '🛣', title: 'National Highways',       desc: 'High-mast and median lighting control with per-zone dimming for traffic-density-based brightness adjustment.' },
  { icon: '🏭', title: 'Industrial Campuses',     desc: 'Factory and logistics park perimeter lighting with shift-based schedules and instant fault escalation.' },
  { icon: '✈', title: 'Airports & Ports',         desc: 'Apron, taxiway, and cargo zone lighting with aviation-compliant monitoring and redundancy alerts.' },
  { icon: '🎓', title: 'Educational Institutes',  desc: 'Campus lighting automation with schedule profiles for academic hours, evenings, and holidays.' },
  { icon: '🌿', title: 'Smart City Projects',      desc: 'Integrated with city command centres via open APIs for unified urban infrastructure management.' },
];

const PLATFORM_FEATURES = [
  { title: 'GIS Lamp Map',           desc: 'Visual map of every lamp\'s live status — green (on), yellow (dim), red (fault), grey (off).' },
  { title: 'Zone-Based Control',     desc: 'Group lamps by road, ward, or zone and apply dimming schedules or on/off commands in bulk.' },
  { title: 'Burnout Identification', desc: 'Automatic lamp burnout detection with exact pole ID and GPS coordinates for maintenance crew.' },
  { title: 'Energy & Carbon Reports',desc: 'Per-feeder kWh, carbon saved vs baseline, and monthly audit reports for compliance submissions.' },
  { title: 'Adaptive Scheduling',    desc: 'Sunrise/sunset auto-adjustment with seasonal correction — set once, accurate forever.' },
];

const LAMPS = [
  { id: 'Feeder-01', on: 48, total: 48, fault: 0,  kw: 12.4, ok: true },
  { id: 'Feeder-02', on: 45, total: 48, fault: 3,  kw: 11.2, ok: false },
  { id: 'Feeder-03', on: 48, total: 48, fault: 0,  kw: 11.8, ok: true },
];

export default function StreetLight() {
  const [activeHw, setActiveHw] = useState('ezlink');

  return (
    <div className="page-transition">

      {/* ── HERO ── */}
      <section className="solar-hero">
        <div className="solar-hero-left">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            Applications / Smart City
          </div>
          <div className="env-category-chips">
            {['Remote Control', 'Dimming', 'Fault Detection', 'Energy Audit'].map(c => (
              <span className="env-chip" key={c}>{c}</span>
            ))}
          </div>
          <h1>Intelligent <span className="accent">Street Light</span></h1>
          <p className="hero-desc">
            Remotely manage, dim, and monitor every street lamp in your network.
            Cut energy bills by 40%, detect burnouts in under 5 minutes, and meet
            Smart City sustainability targets — all from one cloud dashboard.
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
          {/* Street Light Dashboard Mockup */}
          <div className="dashboard-mockup">
            <div className="dashboard-titlebar">
              <div className="titlebar-dot" style={{ background: '#FF5F57' }}></div>
              <div className="titlebar-dot" style={{ background: '#FFBC2E' }}></div>
              <div className="titlebar-dot" style={{ background: '#28CA41' }}></div>
              <span className="titlebar-url">cloud.m2mlogger.com / streetlight</span>
            </div>

            <div className="dashboard-header">
              <div className="dash-metric">
                <div className="dash-metric-label">Lamps Online</div>
                <div className="dash-metric-value" style={{ color: '#22C55E' }}>141 / 144</div>
                <div className="dash-metric-sub" style={{ color: '#888' }}>3 faults</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Dimming Level</div>
                <div className="dash-metric-value" style={{ color: 'var(--orange)' }}>50%</div>
                <div className="dash-metric-sub" style={{ color: '#888' }}>● Night mode</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Tonight's kWh</div>
                <div className="dash-metric-value dash-blue">35.4</div>
                <div className="dash-metric-sub dash-green">↓ 38% vs baseline</div>
              </div>
            </div>

            <div className="dashboard-body">
              <div className="dash-chart-label">Feeder Status — Live</div>
              <div className="sl-feeder-grid">
                {LAMPS.map(f => (
                  <div className="sl-feeder-row" key={f.id}>
                    <div className="sl-feeder-id">{f.id}</div>
                    <div className="sl-lamp-dots">
                      {Array.from({ length: Math.min(f.total, 16) }).map((_, i) => (
                        <div
                          key={i}
                          className="sl-lamp-dot"
                          style={{
                            background: i < f.fault ? '#EF4444'
                              : i < f.on ? '#22C55E'
                              : '#E5E1DA',
                          }}
                        />
                      ))}
                      {f.total > 16 && <span className="sl-lamp-more">+{f.total - 16}</span>}
                    </div>
                    <div className="sl-feeder-kw" style={{ color: f.ok ? 'var(--orange)' : '#FBBF24' }}>
                      {f.kw} kW
                    </div>
                  </div>
                ))}
              </div>
              <div className="mini-bars" style={{ height: '56px', marginTop: '10px' }}>
                {[100, 100, 100, 50, 50, 50, 50, 50, 100, 100, 100, 100].map((h, i) => (
                  <div key={i} className="mini-bar" style={{ height: `${h}%`, opacity: h < 100 ? 0.5 : 1 }} />
                ))}
              </div>
              <div className="dash-chart-label" style={{ marginTop: '4px' }}>Dimming Schedule — 24 hr</div>
            </div>
          </div>

          {/* Float card */}
          <div className="solar-float-card">
            <div className="solar-float-label">Active Fault</div>
            <div className="solar-float-value" style={{ fontSize: '13px', color: '#EF4444', lineHeight: 1.4 }}>
              Feeder-02 · Pole 23–25
            </div>
            <div className="solar-float-change" style={{ color: '#EF4444' }}>Lamp burnout · 3 units</div>
          </div>
        </div>
      </section>

      {/* ── IMPACT BAND ── */}
      <section className="solar-impact-band">
        <div className="solar-impact-inner">
          <div className="solar-impact-label">Proven smart lighting results</div>
          <div className="solar-impact-metrics">
            {[
              { val: '↓ 40%',  desc: 'Energy Savings' },
              { val: '< 5 min', desc: 'Fault Response Time' },
              { val: '↓ 60%',  desc: 'Carbon Emissions' },
              { val: '100%',   desc: 'Schedule Accuracy' },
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
        <div className="section-eyebrow">M2MLogger Street Light Platform</div>
        <div className="section-header">
          <div>
            <h2>Intelligent Lighting<br /><span className="accent">Management Cloud</span></h2>
          </div>
          <p className="section-desc">
            From a single feeder pillar to a city-wide network of 100,000 lamps —
            one platform handles control, monitoring, and compliance reporting.
          </p>
        </div>

        <div className="solar-platform-grid">
          <div className="solar-platform-visual">
            <div className="spv-screen">
              <div className="spv-topbar">
                <span className="spv-logo-dot"></span>
                M2MLogger — Street Light Overview
              </div>
              <div className="spv-row">
                {[
                  { name: 'Zone A — Main Arterial (240 lamps)',  pct: 98, status: 'All OK',  sc: '#22C55E' },
                  { name: 'Zone B — Residential (144 lamps)',    pct: 94, status: '3 Faults', sc: '#FBBF24' },
                  { name: 'Zone C — Highway (320 lamps)',        pct: 99, status: 'All OK',  sc: '#22C55E' },
                ].map(row => (
                  <div className="spv-plant" key={row.name}>
                    <div className="spv-plant-name">{row.name}</div>
                    <div className="spv-plant-bar">
                      <div style={{ width: `${row.pct}%`, background: row.pct < 96 ? '#FBBF24' : 'var(--orange)' }}></div>
                    </div>
                    <div className="spv-plant-meta">
                      Online: {row.pct}% &nbsp;·&nbsp;
                      Status: <span style={{ color: row.sc }}>● {row.status}</span>
                    </div>
                  </div>
                ))}
                <div className="spv-legend">
                  <span className="spv-legend-item"><span style={{ color: '#22C55E' }}>●</span> On / Normal</span>
                  <span className="spv-legend-item"><span style={{ color: 'var(--orange)' }}>●</span> Dimmed</span>
                  <span className="spv-legend-item"><span style={{ color: '#EF4444' }}>●</span> Fault</span>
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
            From controller install to live GIS lamp map in under 48 hours — no network rewiring.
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
        <div className="section-eyebrow">Complete Control</div>
        <div className="section-header">
          <div><h2>What You Can <span className="accent">Do</span></h2></div>
          <p className="section-desc">
            Every capability your operations team needs — from individual lamp control to city-wide energy audits.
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
            Every electrical and operational metric from feeder pillar to individual lamp pole.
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
          <div><h2>Why Smart Lighting <span className="accent">Pays Off</span></h2></div>
          <p className="section-desc">
            Measurable outcomes across energy cost, maintenance effort, and sustainability targets.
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
            Auto-generated reports for municipal councils, Smart City projects, and energy efficiency programmes.
          </p>
        </div>
        <div className="energy-report-grid">
          {[
            { icon: '💡', title: 'Light ON/OFF Report',       desc: 'Per-lamp switching log with timestamps — verify exact on/off times against schedule for compliance.' },
            { icon: '⚠', title: 'Fault Detection Report',    desc: 'Burnout, current leakage, and feeder fault history with GPS pole IDs for maintenance dispatch.' },
            { icon: '📊', title: 'Detailed Energy Audit',     desc: 'kWh per feeder, per zone, and per lamp — with savings vs conventional timer baseline.' },
            { icon: '🌿', title: 'Carbon Emission Savings',   desc: 'Monthly carbon reduction reports for Smart City dashboards and sustainability disclosures.' },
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
        <div className="section-eyebrow">Where We Deploy</div>
        <div className="section-header">
          <div><h2>Built For <span className="accent">Every Installation</span></h2></div>
          <p className="section-desc">
            From city intersections to airport aprons — one platform adapts to any outdoor lighting network.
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
          <div><h2>Choose Your <span className="accent">Controller</span></h2></div>
          <p className="section-desc">
            Both options ship pre-configured with street light firmware and support DALI, 0–10V, and relay dimming out of the box.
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
                <p className="hw-detail-segment">For residential streets &amp; campus lighting</p>
                <p className="hw-detail-desc">
                  Compact smart lighting controller ideal for residential zones, campuses, and small feeder pillars.
                  Supports up to 32 lamp points with 4G connectivity and 0–10V dimming output.
                </p>
                <ul className="hw-detail-specs">
                  <li>Lamp points: up to 32 per controller</li>
                  <li>Dimming: 0–10V / DALI / PWM / Relay</li>
                  <li>Connectivity: 4G SIM / Wi-Fi / Ethernet</li>
                  <li>Data interval: 1 min (configurable)</li>
                  <li>IP Rating: IP65 (pole/pillar mount)</li>
                  <li>Operating temp: −20°C to +65°C</li>
                </ul>
                <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '8px', display: 'inline-block' }}>Get EZLink™</a>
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
                  <text x="110" y="130" textAnchor="middle" fill="#9A9590" fontSize="12" fontFamily="Inter,sans-serif">EZLink® Smart Controller</text>
                </svg>
              </div>
            </>
          ) : (
            <>
              <div className="hw-detail-left">
                <div className="hw-badge hw-badge-black" style={{ marginBottom: '20px' }}>LogPRO®</div>
                <h3 className="hw-detail-name">LogPRO™ Series</h3>
                <p className="hw-detail-segment">For highways, arterials &amp; city-wide networks</p>
                <p className="hw-detail-desc">
                  Industrial-grade controller for large feeder pillars managing hundreds of lamp points.
                  Dual SIM for uninterrupted connectivity, DIN-rail mount, and full SCADA integration via DNP3/IEC 61850.
                </p>
                <ul className="hw-detail-specs">
                  <li>Lamp points: unlimited via RS485 / Ethernet</li>
                  <li>Dimming: DALI-2 / 0–10V / Relay / Modbus</li>
                  <li>Connectivity: 4G LTE Cat-12, Dual SIM, Ethernet</li>
                  <li>Protocols: Modbus, DNP3, IEC 61850, MQTT</li>
                  <li>IP Rating: IP65 / DIN-rail mountable</li>
                  <li>Operating temp: −40°C to +75°C</li>
                </ul>
                <a href="#demo" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '8px', display: 'inline-block' }}>Get LogPRO™</a>
              </div>
              <div className="hw-detail-right">
                <svg width="220" height="160" viewBox="0 0 220 160" fill="none">
                  <rect x="20" y="40" width="180" height="80" rx="8" fill="#2E2E2E"/>
                  <rect x="34" y="56" width="70" height="48" rx="4" fill="#1C1C1C"/>
                  <rect x="38" y="60" width="62" height="12" rx="2" fill="#333"/>
                  <text x="69" y="71" textAnchor="middle" fill="var(--orange)" fontSize="8" fontFamily="monospace">LogPRO™ v3.1</text>
                  <rect x="38" y="76" width="15" height="6" rx="1" fill="#444"/>
                  <rect x="56" y="76" width="15" height="6" rx="1" fill="#444"/>
                  <rect x="74" y="76" width="15" height="6" rx="1" fill="#444"/>
                  <circle cx="155" cy="68" r="5" fill="#22C55E"/>
                  <circle cx="171" cy="68" r="5" fill="var(--orange)" opacity="0.8"/>
                  <rect x="145" y="82" width="40" height="6" rx="2" fill="#444"/>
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
          <h2 className="cta-heading">Deploy Smart Lighting<br />Across Your <span className="accent">Network Today</span></h2>
          <ul className="cta-points">
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <circle cx="9" cy="9" r="7"/><path d="M9 5v4l3 3"/>
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Live in Under 48 Hours</div>
                <div className="cta-point-desc">Controllers install at the feeder pillar — no lamp rewiring, no civil work required.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M9 2l2 5h5l-4 3 1.5 5L9 12l-4.5 3L6 10 2 7h5z"/>
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Scales From 10 to 100,000 Lamps</div>
                <div className="cta-point-desc">Same platform manages a single campus or an entire city network with no architecture changes.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5">
                  <path d="M4 9l4 4 6-7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <div className="cta-point-title">Smart City API Ready</div>
                <div className="cta-point-desc">Open REST APIs integrate with city command centres, SCADA systems, and third-party GIS platforms.</div>
              </div>
            </li>
          </ul>
        </div>
        <DemoForm />
      </section>

    </div>
  );
}
