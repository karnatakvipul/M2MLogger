import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DemoForm from '../../components/DemoForm';

const CORE_CAPABILITIES = [
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    title: 'Protocol-Agnostic Connectivity',
    desc: 'Connect any device over Modbus RTU/TCP, MQTT, OPC-UA, DNP3, BACnet, or HTTP REST — no middleware, no custom drivers required.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
    title: 'Custom Dashboard Builder',
    desc: 'Drag-and-drop gauges, trend charts, tag streams, tables, and maps. Build dashboards tailored to your process — no coding required.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>,
    title: 'Self-Service Reporting',
    desc: 'Scheduled CSV, Excel, and PDF reports for any tag or group of tags. Delivered to inboxes automatically — no manual data pull needed.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>,
    title: 'Insightful Analytics',
    desc: 'Trend charts, statistical summaries, and anomaly detection across any tag combination. Spot patterns and inefficiencies before they cost you.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>,
    title: 'Remote Device Management',
    desc: 'Configure, reboot, and update firmware on connected data loggers remotely. Monitor device health and connectivity status across your entire fleet.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    title: 'Secure & 99% Uptime',
    desc: 'TLS-encrypted data pipelines, role-based user access, firewall protection, and 99% uptime SLA backed by multi-region cloud infrastructure.',
  },
];

const PLATFORM_TABS = [
  {
    label: 'Monitor',
    title: 'Universal Device Monitoring',
    desc: 'A single real-time dashboard for every connected device — regardless of manufacturer, protocol, or application domain. One login, full visibility.',
    points: [
      'Live tag values updated every minute (configurable)',
      'Device status grid — online, offline, communication error',
      'Multi-site hierarchy: organisation → site → device → tag',
      'Alarm status panel with acknowledge and escalation',
    ],
  },
  {
    label: 'Analyse',
    title: 'Insightful Data Analytics',
    desc: 'Go beyond raw data. WebFRONT surfaces patterns, correlations, and anomalies across your entire device fleet — automatically.',
    points: [
      'Trend charts with multi-tag overlay and zoom',
      'Statistical summary (min / max / avg / std dev) per tag',
      'Correlation analysis between any two tags',
      'Anomaly flagging — deviation beyond configurable bands',
    ],
  },
  {
    label: 'Control',
    title: 'Remote Device Control',
    desc: 'Write values, toggle outputs, and send commands to connected devices from the cloud — with a full audit log of every action.',
    points: [
      'Write setpoints and control outputs over Modbus / MQTT',
      'One-click relay ON/OFF with confirmation dialog',
      'Time-based automation rules (schedule-based writes)',
      'Full command audit trail with user, time, and value',
    ],
  },
  {
    label: 'Integrate',
    title: 'Enterprise Integration',
    desc: 'WebFRONT is API-first — connect it to your ERP, SCADA, BI tool, or any third-party system using REST API, webhooks, or MQTT bridge.',
    points: [
      'REST API for tag reads, writes, and historical data',
      'Webhook push on alarm or threshold events',
      'MQTT bridge to external brokers (AWS IoT, Azure IoT Hub)',
      'White-label option for OEM and channel partners',
    ],
  },
];

const PROTOCOLS = [
  'Modbus RTU', 'Modbus TCP', 'MQTT', 'OPC-UA', 'DNP3',
  'BACnet', 'SNMP', 'HTTP REST', 'IEC 61850', 'DLMS/COSEM',
  'SDI-12', 'HART', 'Profibus', 'CANopen',
];

const METRICS = [
  { val: '99%',   label: 'Platform Uptime SLA' },
  { val: '14+',   label: 'Protocols Supported' },
  { val: 'Any',   label: 'Device or Sensor' },
  { val: '1 min', label: 'Data Refresh Interval' },
];

const USE_CASES = [
  { icon: '🏭', title: 'Industrial Automation',     desc: 'Unified SCADA-like visibility across PLCs, RTUs, and field devices — without the cost of a traditional SCADA system.' },
  { icon: '🏢', title: 'Building Management',       desc: 'HVAC, energy meters, access control, and fire panels — all aggregated into a single building intelligence dashboard.' },
  { icon: '🌐', title: 'Multi-Site Networks',        desc: 'Manage hundreds of distributed sites from one cloud dashboard with per-site drill-down and role-based access.' },
  { icon: '🔬', title: 'R&D and Test Labs',          desc: 'Log any sensor or instrument over Modbus or MQTT into a time-series database — with trend charts and CSV export.' },
  { icon: '📦', title: 'OEM Applications',           desc: 'White-label WebFRONT to deliver a branded monitoring portal to your own customers — full API and branding control.' },
  { icon: '🏙', title: 'Smart City Infrastructure', desc: 'Aggregate data from street lights, water meters, air quality stations, and traffic sensors into a unified city dashboard.' },
];

const DEVICE_CARDS = [
  { label: 'Energy Meter',   val: '284 kW',   proto: 'Modbus', c: 'var(--orange)' },
  { label: 'Temp Sensor',    val: '−18.4°C',  proto: 'MQTT',   c: '#3B82F6' },
  { label: 'Flow Meter',     val: '42 m³/hr', proto: 'OPC-UA', c: '#22C55E' },
  { label: 'AQ Station',     val: 'AQI 88',   proto: 'SDI-12', c: '#FBBF24' },
];

export default function WebFront() {
  const [activeTab, setActiveTab] = useState(0);
  const tab = PLATFORM_TABS[activeTab];

  return (
    <div className="page-transition">

      {/* ── HERO ── */}
      <section className="solar-hero">
        <div className="solar-hero-left">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            Cloud Platform / Universal IoT
          </div>
          <div className="env-category-chips">
            {['Any Protocol', 'Any Device', 'Custom Dashboards', 'API-First'].map(c => (
              <span className="env-chip" key={c}>{c}</span>
            ))}
          </div>
          <h1><span className="accent">WebFRONT</span></h1>
          <p style={{ fontSize: '13px', color: 'var(--gray-light)', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
            Universal IoT Cloud Platform
          </p>
          <p className="hero-desc">
            Advanced, highly scalable, enterprise-wide IoT cloud — connects any device over any
            protocol into a single real-time dashboard. Track opportunities, realise cost savings,
            and never miss a glitch in your metrics.
          </p>
          <div className="hero-cta">
            <Link to="/products/webfront/login" className="btn-orange">Launch WebFRONT</Link>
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
              <span className="titlebar-url">webfront.m2mlogger.com / dashboard</span>
            </div>

            <div className="dashboard-header">
              <div className="dash-metric">
                <div className="dash-metric-label">Devices Online</div>
                <div className="dash-metric-value" style={{ color: '#22C55E' }}>248 / 256</div>
                <div className="dash-metric-sub" style={{ color: '#888' }}>8 offline</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Active Alarms</div>
                <div className="dash-metric-value" style={{ color: '#FBBF24' }}>5</div>
                <div className="dash-metric-sub" style={{ color: '#FBBF24' }}>Across 3 sites</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Data Points / min</div>
                <div className="dash-metric-value" style={{ color: 'var(--orange)' }}>12.4K</div>
                <div className="dash-metric-sub dash-green">↑ Healthy</div>
              </div>
            </div>

            <div className="dashboard-body">
              <div className="dash-chart-label">Connected Devices — Live</div>
              <div className="wf-device-grid">
                {DEVICE_CARDS.map(d => (
                  <div className="wf-device-card" key={d.label}>
                    <div className="wf-device-proto" style={{ background: `${d.c}22`, color: d.c }}>{d.proto}</div>
                    <div className="wf-device-val" style={{ color: d.c }}>{d.val}</div>
                    <div className="wf-device-label">{d.label}</div>
                  </div>
                ))}
              </div>

              <div className="dash-chart-label" style={{ marginTop: '10px' }}>Tag stream — last 24 hrs</div>
              <div className="mini-bars" style={{ height: '40px' }}>
                {[60,65,70,72,75,78,80,82,80,78,76,74,72,70,75,78,82,85,80,76,70,65,62,60].map((h, i) => (
                  <div key={i} className="mini-bar" style={{ height: `${h}%` }}/>
                ))}
              </div>
            </div>
          </div>

          <div className="solar-float-card">
            <div className="solar-float-label">Protocol Mix</div>
            <div className="solar-float-value" style={{ fontSize: '12px', lineHeight: 1.6, color: 'var(--orange)' }}>
              Modbus · MQTT · OPC-UA
            </div>
            <div className="solar-float-change" style={{ color: '#22C55E' }}>All streams live</div>
          </div>
        </div>
      </section>

      {/* ── METRICS BAND ── */}
      <section className="solar-impact-band">
        <div className="solar-impact-inner">
          <div className="solar-impact-label">One platform for every device, every protocol, every industry</div>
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
          <div><h2>Connect Anything, <span className="accent">Monitor Everything</span></h2></div>
          <p className="section-desc">
            WebFRONT removes the barrier between your physical assets and actionable intelligence —
            regardless of manufacturer, protocol, or industry.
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
        <div className="section-eyebrow">Inside the Platform</div>
        <div className="section-header">
          <div><h2>From Raw Data to <span className="accent">Actionable Intelligence</span></h2></div>
          <p className="section-desc">
            Monitor, analyse, control, and integrate — all from a single WebFRONT workspace.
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
              <Link to="/products/webfront/login" className="btn-orange" style={{ fontSize: '14px', padding: '10px 22px', marginTop: '24px', display: 'inline-block' }}>
                Open WebFRONT
              </Link>
            </div>
            <div className="hw-detail-right">
              <svg width="240" height="170" viewBox="0 0 240 170" fill="none">
                {activeTab === 0 && <>
                  <rect x="10" y="10" width="220" height="150" rx="8" fill="#F6F5F2" stroke="#E5E1DA"/>
                  {DEVICE_CARDS.map((d, i) => (
                    <g key={d.label}>
                      <rect x={i < 2 ? 16 : 126} y={i % 2 === 0 ? 22 : 96} width="98" height="60" rx="6" fill="#fff" stroke="#E5E1DA"/>
                      <rect x={i < 2 ? 20 : 130} y={i % 2 === 0 ? 26 : 100} width="40" height="14" rx="3" fill={`${d.c}22`}/>
                      <text x={i < 2 ? 40 : 150} y={i % 2 === 0 ? 37 : 111} textAnchor="middle" fill={d.c} fontSize="8" fontFamily="monospace" fontWeight="700">{d.proto}</text>
                      <text x={i < 2 ? 65 : 175} y={i % 2 === 0 ? 62 : 136} textAnchor="middle" fill={d.c} fontSize="13" fontFamily="var(--font-display)" fontWeight="700">{d.val}</text>
                      <text x={i < 2 ? 65 : 175} y={i % 2 === 0 ? 75 : 149} textAnchor="middle" fill="#9A9590" fontSize="9">{d.label}</text>
                    </g>
                  ))}
                  <text x="120" y="162" textAnchor="middle" fill="#9A9590" fontSize="11" fontFamily="Inter,sans-serif">Multi-protocol device view</text>
                </>}
                {activeTab === 1 && <>
                  <rect x="10" y="10" width="220" height="150" rx="8" fill="#F6F5F2" stroke="#E5E1DA"/>
                  <polyline points="20,130 40,110 60,90 80,100 100,75 120,60 140,70 160,55 180,65 200,50 220,58" fill="none" stroke="var(--orange)" strokeWidth="2" strokeLinecap="round"/>
                  <polyline points="20,140 40,130 60,120 80,125 100,110 120,100 140,108 160,95 180,102 200,88 220,95" fill="none" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 2"/>
                  <line x1="20" y1="145" x2="220" y2="145" stroke="#E5E1DA" strokeWidth="1"/>
                  <text x="120" y="160" textAnchor="middle" fill="#9A9590" fontSize="11" fontFamily="Inter,sans-serif">Multi-tag trend comparison</text>
                </>}
                {activeTab === 2 && <>
                  <rect x="10" y="10" width="220" height="150" rx="8" fill="#1C1C1C"/>
                  {[
                    { action: 'WRITE Relay-1 → ON',    user: 'admin',  c: '#22C55E' },
                    { action: 'WRITE Setpoint → 24.5', user: 'ops01', c: '#22C55E' },
                    { action: 'WRITE Relay-3 → OFF',   user: 'admin',  c: '#FBBF24' },
                  ].map((r, i) => (
                    <g key={r.action}>
                      <rect x="18" y={26 + i * 38} width="204" height="28" rx="4" fill="#2E2E2E"/>
                      <text x="28" y={42 + i * 38} fill={r.c} fontSize="9" fontFamily="monospace">{r.action}</text>
                      <text x="28" y={50 + i * 38} fill="#555" fontSize="8" fontFamily="monospace">by {r.user}</text>
                    </g>
                  ))}
                  <text x="120" y="158" textAnchor="middle" fill="#9A9590" fontSize="11" fontFamily="Inter,sans-serif">Remote control audit log</text>
                </>}
                {activeTab === 3 && <>
                  <rect x="10" y="10" width="220" height="150" rx="8" fill="#F6F5F2" stroke="#E5E1DA"/>
                  {[
                    { label: 'REST API',   badge: 'GET /tags/live',         c: '#22C55E' },
                    { label: 'Webhook',    badge: 'POST → your-server.com', c: '#3B82F6' },
                    { label: 'MQTT Fwd',  badge: 'aws-iot.amazonaws.com',  c: 'var(--orange)' },
                    { label: 'White-label', badge: 'custom-brand.com',      c: '#8B5CF6' },
                  ].map((r, i) => (
                    <g key={r.label}>
                      <rect x="18" y={22 + i * 32} width="204" height="22" rx="4" fill="#fff" stroke="#E5E1DA"/>
                      <text x="28" y={37 + i * 32} fill="#6A6560" fontSize="10" fontFamily="monospace" fontWeight="700">{r.label}</text>
                      <text x="195" y={37 + i * 32} textAnchor="end" fill={r.c} fontSize="9" fontFamily="monospace">{r.badge}</text>
                    </g>
                  ))}
                  <text x="120" y="160" textAnchor="middle" fill="#9A9590" fontSize="11" fontFamily="Inter,sans-serif">Integration endpoints</text>
                </>}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROTOCOLS ── */}
      <section className="section section-gray">
        <div className="section-eyebrow">Broad Compatibility</div>
        <div className="section-header">
          <div><h2>Supported <span className="accent">Protocols & Standards</span></h2></div>
          <p className="section-desc">
            Native support for 14+ industrial protocols — connect your existing devices without custom middleware.
          </p>
        </div>
        <div className="inverter-brand-grid" style={{ marginTop: '40px' }}>
          {PROTOCOLS.map(p => (
            <div className="inverter-brand-pill" key={p}>{p}</div>
          ))}
        </div>
        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '13px', color: 'var(--gray-text)' }}>
          Need a protocol not listed? <a href="#demo" style={{ color: 'var(--orange)', fontWeight: 600 }}>Contact us</a> — custom driver integration available.
        </p>
      </section>

      {/* ── USE CASES ── */}
      <section className="section">
        <div className="section-eyebrow">Who Uses WebFRONT</div>
        <div className="section-header">
          <div><h2>Built for <span className="accent">Every Industry</span></h2></div>
          <p className="section-desc">Any application with connected devices that need monitoring, analytics, or control.</p>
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
          <div><h2 className="on-dark">Scalable, Secure <span className="accent">Architecture</span></h2></div>
          <p className="section-desc" style={{ color: '#A09A94' }}>
            Gets smarter with time — designed for data-intensive applications that grow.
          </p>
        </div>
        <div className="energy-report-grid">
          {[
            { icon: '🔒', title: 'End-to-End Security',    desc: 'TLS 1.3 in transit, AES-256 at rest. Firewall and filter protection with role-based access for every user in your organisation.' },
            { icon: '☁', title: '99% Uptime SLA',          desc: 'Multi-region cloud with automatic failover — your devices stay connected and your dashboards stay live, always.' },
            { icon: '🗄', title: 'Big-Data Storage',        desc: 'Time-series database built for high-frequency, high-volume sensor data. Store years of 1-minute readings without performance degradation.' },
            { icon: '🔌', title: 'API-First Architecture', desc: 'Every feature accessible via REST API. Integrate WebFRONT data into ERP, BI, or SCADA systems with standard HTTP calls.' },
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
          <h2 className="cta-heading">Connect Your Devices<br />to <span className="accent">WebFRONT Today</span></h2>
          <ul className="cta-points">
            <li className="cta-point">
              <div className="cta-icon"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5"><circle cx="9" cy="9" r="7"/><path d="M9 5v4l3 3"/></svg></div>
              <div>
                <div className="cta-point-title">Live in Under 24 Hours</div>
                <div className="cta-point-desc">Connect your first device and see live data on a custom dashboard before end of day.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" transform="scale(0.75) translate(3,3)"/></svg></div>
              <div>
                <div className="cta-point-title">No Protocol Lock-In</div>
                <div className="cta-point-desc">Modbus, MQTT, OPC-UA, DNP3 — connect existing devices without replacing hardware.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="var(--orange)" strokeWidth="1.5"><path d="M4 9l4 4 6-7" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
              <div>
                <div className="cta-point-title">Scales to Hundreds of Devices</div>
                <div className="cta-point-desc">One dashboard grows from a pilot site to an enterprise-wide deployment — no re-architecture needed.</div>
              </div>
            </li>
          </ul>
          <Link to="/products/webfront/login" className="btn-orange" style={{ marginTop: '28px', display: 'inline-block' }}>
            Launch WebFRONT →
          </Link>
        </div>
        <DemoForm />
      </section>
    </div>
  );
}
