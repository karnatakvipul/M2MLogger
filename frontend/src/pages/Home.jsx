import React, { useState, useEffect } from 'react';
import DemoForm from '../components/DemoForm';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [liveCount, setLiveCount] = useState(4821);
  const [products, setProducts] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCount(prev => prev + (Math.floor(Math.random() * 40) - 20));
    }, 1200);

    const fetchDynamicData = async () => {
      try {
        const [prodRes, testRes] = await Promise.all([
          fetch(`${import.meta.env.VITE_API_URL}/Content/products`),
          fetch(`${import.meta.env.VITE_API_URL}/Content/testimonials`)
        ]);
        if (prodRes.ok && testRes.ok) {
          setProducts(await prodRes.json());
          setTestimonials(await testRes.json());
        } else setError(true);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchDynamicData();
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-transition">

      {/* 1. HERO */}
      <section className="hero">
        <div className="hero-left">
          <div className="eyebrow"><span className="eyebrow-dot"></span>Industrial Machine-to-Machine Solutions</div>
          <h1>Robust Remote Data Logging <span className="accent">&amp; Monitoring</span></h1>
          <p className="hero-desc">
            M2MLogger provides next-generation, high-availability data logging hardware and web-based SCADA systems.
            Engineered specifically for complex field telemetry and continuous industrial automation.
          </p>
          <div className="hero-cta">
            <a href="#cta" className="btn-orange">Explore Solutions</a>
            <a href="#how-it-works" className="btn-hero-secondary">
              <span className="play-icon">
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M1 1l8 5-8 5V1z" fill="currentColor" /></svg>
              </span>
              How It Works
            </a>
          </div>
          <div className="hero-stats">
            <div><span className="stat-value">2,786+</span><span className="stat-label">Industries Served</span></div>
            <div><span className="stat-value">5,043+</span><span className="stat-label">Sites Deployed</span></div>
            <div><span className="stat-value">6,777+</span><span className="stat-label">IoT Nodes Live</span></div>
            <div><span className="stat-value">79.8K+</span><span className="stat-label">KPIs Monitored</span></div>
          </div>
        </div>

        <div className="hero-right">
          <div className="floating-card card-live">
            <div className="live-indicator"><span className="live-dot"></span> Live Data Stream</div>
            <span className="live-value">{liveCount.toLocaleString()}</span><span className="live-unit"> msg/s</span>
          </div>

          <div className="floating-card card-status">
            <div className="status-label">System Status</div>
            <div className="status-value"><span className="status-dot"></span> All Systems Operational</div>
          </div>

          <div className="hero-device">
            <svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" width="360" height="240">
              <rect x="60" y="40" width="240" height="160" rx="8" fill="url(#metalGrad)" />
              <defs>
                <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E8E8E8" />
                  <stop offset="100%" stopColor="#B8B8B8" />
                </linearGradient>
              </defs>
              <rect x="72" y="52" width="2" height="136" rx="1" fill="#C0C0C0" />
              <rect x="78" y="52" width="2" height="136" rx="1" fill="#C0C0C0" />
              <rect x="84" y="52" width="2" height="136" rx="1" fill="#C0C0C0" />
              <rect x="90" y="52" width="2" height="136" rx="1" fill="#C0C0C0" />
              <rect x="110" y="50" width="180" height="140" rx="4" fill="#D8D8D8" />
              <rect x="190" y="160" width="32" height="22" rx="2" fill="#444" />
              <rect x="230" y="160" width="32" height="22" rx="2" fill="#444" />
              <text x="196" y="150" fontSize="9" fill="#888" fontFamily="Inter">1</text>
              <text x="236" y="150" fontSize="9" fill="#888" fontFamily="Inter">2</text>
              <rect x="168" y="163" width="14" height="10" rx="1" fill="#333" />
              <rect x="272" y="163" width="14" height="10" rx="1" fill="#333" />
              <circle cx="126" cy="168" r="4" fill="#22C55E" />
              <circle cx="140" cy="168" r="4" fill="#E8531F" />
              <rect x="178" y="2" width="4" height="50" rx="2" fill="#888" />
              <circle cx="180" cy="2" r="5" fill="#666" />
              <text x="125" y="100" fontSize="11" fill="#888" fontFamily="Inter, sans-serif" fontWeight="600">M2MLogger</text>
              <text x="125" y="116" fontSize="9" fill="#999" fontFamily="Inter, sans-serif">Enterprise Gateway</text>
              <circle cx="72" cy="50" r="4" fill="#C0C0C0" stroke="#A8A8A8" strokeWidth="0.5" />
              <circle cx="288" cy="50" r="4" fill="#C0C0C0" stroke="#A8A8A8" strokeWidth="0.5" />
              <circle cx="72" cy="190" r="4" fill="#C0C0C0" stroke="#A8A8A8" strokeWidth="0.5" />
              <circle cx="288" cy="190" r="4" fill="#C0C0C0" stroke="#A8A8A8" strokeWidth="0.5" />
            </svg>
          </div>

          <div className="floating-card card-signal">
            <div style={{ fontSize: '11px', color: '#888', marginBottom: '3px' }}>Signal Strength</div>
            <div className="signal-bars">
              <div className="signal-bar" style={{ height: '6px' }}></div>
              <div className="signal-bar" style={{ height: '10px' }}></div>
              <div className="signal-bar" style={{ height: '14px' }}></div>
              <div className="signal-bar" style={{ height: '18px' }}></div>
              <div className="signal-bar" style={{ height: '14px', opacity: 0.3 }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INDUSTRIES SERVED BAR */}
      <div className="industry-bar">
        <span className="industry-bar-label">Industries Served</span>
        <div className="industry-tags">
          {['Solar & Renewables', 'Oil & Gas', 'Manufacturing', 'Water Treatment', 'Cold Storage', 'Smart Grid', 'Chemical & Pharma', 'Transportation', 'Environmental CPCB'].map(name => (
            <span key={name} className="industry-tag">{name}</span>
          ))}
        </div>
      </div>

      {/* 3. HARDWARE PORTFOLIO */}
      <section id="products" className="section section-gray">
        <div className="section-eyebrow">Hardware Infrastructure</div>
        <div className="section-header">
          <div>
            <h2>Precision Telemetry &amp; <span className="accent">Edge Gateways</span></h2>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '12px', padding: '6px 12px', background: '#e0e7ff', color: '#3730a3', border: '1px solid #c7d2fe', borderRadius: '4px', fontSize: '12.5px', fontWeight: '600' }}>
              Made in India — Field Proven &amp; Extensively Tested
            </div>
          </div>
          <p className="section-desc">IP65/IP67 mechanical protections, multi-year battery configurations, and versatile DIN-rail or wall mounting for any industrial environment.</p>
        </div>
        {error && <p style={{ color: 'red', marginBottom: '16px' }}>Cannot connect to the backend API services.</p>}
        <div className="hardware-grid">
          {loading ? <p style={{ padding: '48px', color: 'var(--gray-text)' }}>Loading systems catalog...</p> : products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* 4. CLOUD PLATFORMS */}
      <section id="cloud-platform" className="section">
        <div className="section-eyebrow">Cloud Software</div>
        <div className="section-header">
          <div>
            <h2>Purpose-Built <span className="accent">Cloud Platforms</span></h2>
          </div>
          <p className="section-desc">Three vertically optimised cloud platforms, each purpose-engineered for a specific industrial monitoring domain — not a generic IoT dashboard.</p>
        </div>
        <div className="cp-grid">
          <div className="cp-card">
            <div className="cp-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
            </div>
            <div className="cp-name">SolarFRONT™</div>
            <span className="cp-tag">Solar &amp; Renewables</span>
            <p className="cp-desc">Enterprise-grade solar PV SCADA platform. Monitors inverters, weather stations, string combiners, and energy meters — from 1kW rooftop to 500MW utility farms.</p>
            <ul className="cp-features">
              <li>String-level analytics &amp; PID detection</li>
              <li>Performance Ratio &amp; PR loss analysis</li>
              <li>Zero Export Control (net metering)</li>
              <li>Automated daily / monthly reports</li>
            </ul>
            <a href="/applications/solar-energy" className="cp-link">Explore SolarFRONT™ <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          </div>

          <div className="cp-card">
            <div className="cp-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></svg>
            </div>
            <div className="cp-name">EnviroFRONT®</div>
            <span className="cp-tag">Environmental Compliance</span>
            <p className="cp-desc">CPCB &amp; PCB compliant environmental monitoring cloud. Automates data submission for AQMS, CEMS, and WQMS installations, eliminating manual compliance fines.</p>
            <ul className="cp-features">
              <li>CPCB / PCB real-time data portal push</li>
              <li>AQMS, CEMS, WQMS sensor support</li>
              <li>Automated violation alerts &amp; logs</li>
              <li>Multi-site compliance dashboard</li>
            </ul>
            <a href="/applications/environment-monitoring" className="cp-link">Explore EnviroFRONT® <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          </div>

          <div className="cp-card">
            <div className="cp-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
            </div>
            <div className="cp-name">WebFRONT</div>
            <span className="cp-tag">Universal M2M Cloud</span>
            <p className="cp-desc">Universal machine-to-machine cloud platform. Aggregates data from any protocol — Modbus, OPC-UA, MQTT, DNP3 — into a single real-time dashboard with full API access.</p>
            <ul className="cp-features">
              <li>14+ protocol support out of the box</li>
              <li>Custom KPI dashboards &amp; widgets</li>
              <li>SMS / Email alarm escalation chains</li>
              <li>REST API &amp; webhook integrations</li>
            </ul>
            <a href="/applications/energy-monitoring" className="cp-link">Explore WebFRONT <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          </div>
        </div>
      </section>

      {/* 5. THE DATA STACK */}
      <section className="section section-dark" id="how-it-works">
        <div style={{ textAlign: 'center' }}>
          <div className="section-eyebrow section-eyebrow-dark" style={{ justifyContent: 'center' }}>The Data Pipeline</div>
          <h2 className="on-dark">End-to-End IoT Telemetry Ecosystem</h2>
        </div>
        <div className="stack-grid">
          <div className="stack-card">
            <div className="stack-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6M9 12h6M9 15h4" /></svg></div>
            <div className="stack-num">01</div>
            <div className="stack-title">Sensor Integration</div>
            <p className="stack-desc">Pulls Modbus registers, pulse inputs, and 4-20mA loops directly from distributed plant meters and instrumentation devices.</p>
          </div>
          <div className="stack-card">
            <div className="stack-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><rect x="2" y="8" width="20" height="8" rx="2" /><circle cx="6" cy="12" r="1" fill="#E8531F" /><circle cx="10" cy="12" r="1" fill="#E8531F" /><path d="M14 12h4M20 4v4M4 4v4M4 16v4M20 16v4" /></svg></div>
            <div className="stack-num">02</div>
            <div className="stack-title">Edge Intermediation</div>
            <p className="stack-desc">M2M edge logic parses data packets, normalises analog floats, checks threshold alarms, and aggregates telemetry metrics locally before transmission.</p>
          </div>
          <div className="stack-card">
            <div className="stack-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><ellipse cx="12" cy="8" rx="9" ry="3" /><path d="M3 8v4c0 1.66 4.03 3 9 3s9-1.34 9-3V8M3 12v4c0 1.66 4.03 3 9 3s9-1.34 9-3v-4" /></svg></div>
            <div className="stack-num">03</div>
            <div className="stack-title">Data Center Processing</div>
            <p className="stack-desc">Ingests parallel protocol payloads over secure, fault-tolerant endpoints, indexing events to real-time industrial database pools.</p>
          </div>
          <div className="stack-card">
            <div className="stack-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg></div>
            <div className="stack-num">04</div>
            <div className="stack-title">Cloud SCADA Panel</div>
            <p className="stack-desc">Renders historical analytics, triggers SMS/Email escalation chains, and executes remote polling commands from a unified dashboard.</p>
          </div>
        </div>
      </section>

      {/* 6. APPLICATIONS SHOWCASE */}
      <section className="section section-gray">
        <div style={{ textAlign: 'center' }}>
          <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Use Cases</div>
          <h2>Applications Across <span className="accent">Every Industry</span></h2>
          <p style={{ color: 'var(--gray-text)', maxWidth: '520px', margin: '12px auto 0', fontSize: '15px', lineHeight: '1.65' }}>
            From rooftop solar to deep-well pumps, M2MLogger hardware and cloud platforms are field-deployed across 29+ distinct industrial verticals.
          </p>
        </div>
        <div className="apps-grid">
          <div className="app-tile">
            <div className="app-tile-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg></div>
            <div className="app-tile-name">Solar Energy</div>
            <p className="app-tile-desc">PV inverter SCADA, string monitoring, weather stations &amp; automated yield reporting.</p>
            <a href="/applications/solar-energy" className="app-tile-link">Learn more →</a>
          </div>
          <div className="app-tile">
            <div className="app-tile-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></svg></div>
            <div className="app-tile-name">Environmental</div>
            <p className="app-tile-desc">CPCB-compliant AQMS, CEMS &amp; WQMS with automated regulatory data submission.</p>
            <a href="/applications/environment-monitoring" className="app-tile-link">Learn more →</a>
          </div>
          <div className="app-tile">
            <div className="app-tile-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg></div>
            <div className="app-tile-name">Energy Monitoring</div>
            <p className="app-tile-desc">Grid, DG and load consumption tracking across commercial &amp; industrial facilities.</p>
            <a href="/applications/energy-monitoring" className="app-tile-link">Learn more →</a>
          </div>
          <div className="app-tile">
            <div className="app-tile-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><path d="M20 14.66V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5.34" /><polygon points="18 2 22 6 12 16 8 16 8 12 18 2" /></svg></div>
            <div className="app-tile-name">Cold Storage</div>
            <p className="app-tile-desc">Continuous temperature &amp; humidity logging across cold chain warehouses and transport assets.</p>
            <a href="/applications/cold-storage-monitoring" className="app-tile-link">Learn more →</a>
          </div>
          <div className="app-tile">
            <div className="app-tile-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M2 12h4M18 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" /></svg></div>
            <div className="app-tile-name">Street Lighting</div>
            <p className="app-tile-desc">Intelligent municipal lighting control networks with dimming schedules &amp; fault detection.</p>
            <a href="/applications/intelligent-street-light" className="app-tile-link">Learn more →</a>
          </div>
          <div className="app-tile">
            <div className="app-tile-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg></div>
            <div className="app-tile-name">Water Treatment</div>
            <p className="app-tile-desc">Flow meters, pump SCADA, tank levels and water quality parameters for municipal utilities.</p>
            <a href="/applications/water-treatment" className="app-tile-link">Learn more →</a>
          </div>
          <div className="app-tile">
            <div className="app-tile-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><rect x="1" y="6" width="22" height="12" rx="2" /><path d="M12 12h.01" /></svg></div>
            <div className="app-tile-name">Smart Grid</div>
            <p className="app-tile-desc">AMI infrastructure, feeder monitoring and distribution automation for power utilities.</p>
            <a href="/applications/smart-grid" className="app-tile-link">Learn more →</a>
          </div>
          <div className="app-tile">
            <div className="app-tile-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg></div>
            <div className="app-tile-name">Generator</div>
            <p className="app-tile-desc">DG genset health, fuel consumption, run-hours and load tracking for backup power systems.</p>
            <a href="#cta" className="app-tile-link">Learn more →</a>
          </div>
        </div>
      </section>

      {/* 7. WHY M2MLOGGER */}
      <section className="section">
        <div style={{ textAlign: 'center', marginBottom: '0' }}>
          <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Our Advantage</div>
          <h2>Why Choose <span className="accent">M2MLogger</span></h2>
        </div>
        <div className="diff-grid">
          <div className="diff-card">
            <div className="diff-number">01</div>
            <div className="diff-title">Plug &amp; Play Deployment</div>
            <p className="diff-desc">Zero-touch provisioning with click-n-configure interfaces. Our hardware auto-registers to the cloud on first power-up — no IT team required on-site.</p>
            <span className="diff-accent">5-Minute Setup</span>
          </div>
          <div className="diff-card">
            <div className="diff-number">02</div>
            <div className="diff-title">End-to-End Solution</div>
            <p className="diff-desc">We own the full stack — hardware, firmware, edge software, and cloud SCADA. One vendor, one SLA, no integration finger-pointing between suppliers.</p>
            <span className="diff-accent">Single Accountability</span>
          </div>
          <div className="diff-card">
            <div className="diff-number">03</div>
            <div className="diff-title">Industrial-Grade Hardware</div>
            <p className="diff-desc">IP65/IP67 certified enclosures, −40°C to +75°C operating ranges, IECEx/ATEX Zone 2 rated options. Built for real field conditions, not office shelves.</p>
            <span className="diff-accent">99.9% Uptime SLA</span>
          </div>
          <div className="diff-card">
            <div className="diff-number">04</div>
            <div className="diff-title">Made in India</div>
            <p className="diff-desc">Designed, manufactured, and supported entirely from Delhi. Faster hardware replacement SLAs, local-language support, and full compliance with Indian regulatory frameworks.</p>
            <span className="diff-accent">ISO 9001:2008 Certified</span>
          </div>
        </div>
      </section>

      {/* 8. CASE STUDIES */}
      <section className="section section-gray">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Proven ROI</div>
          <h2>Industrial Case Studies</h2>
        </div>
        <div className="hardware-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', background: 'transparent', border: 'none' }}>
          <div className="case-study-card">
            <div className="cs-metric">40%</div>
            <div className="cs-title">Reduction in Solar Downtime</div>
            <div className="cs-desc">By implementing SolarFRONT™ string-level analytics, a 50MW plant in Rajasthan identified PID degradation issues 3 months earlier than standard SCADA.</div>
          </div>
          <div className="case-study-card">
            <div className="cs-metric">100%</div>
            <div className="cs-title">CPCB Compliance Automation</div>
            <div className="cs-desc">Replaced manual USB data collection at 14 chemical manufacturing sites with automated EnviroFRONT® pushes, eliminating compliance fines entirely.</div>
          </div>
          <div className="case-study-card">
            <div className="cs-metric">14+</div>
            <div className="cs-title">Legacy Protocols Unified</div>
            <div className="cs-desc">Used the LogPRO® gateway to aggregate Modbus, OPC-UA, and proprietary DNP3 meters into a single WebFRONT dashboard for a national water utility.</div>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="section">
        <div style={{ textAlign: 'center' }}>
          <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Validated Field Performance</div>
          <h2>Enterprise Reliability Reviews</h2>
        </div>
        <div className="testimonials-grid">
          {loading
            ? <p style={{ textAlign: 'center', gridColumn: '1 / -1', color: 'var(--gray-text)' }}>Loading reviews...</p>
            : testimonials.map(t => (
              <div key={t.id} className="testimonial-card">
                <div className="stars" style={{ display: 'flex', gap: '3px', marginBottom: '20px' }}>
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <svg key={i} style={{ width: '14px', height: '14px', color: 'var(--orange)' }} viewBox="0 0 14 14" fill="currentColor">
                      <path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.4l-3.7 1.9.7-4.1-3-2.9 4.2-.7z" />
                    </svg>
                  ))}
                </div>
                <p className="testimonial-quote">"{t.quote}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.authorInitials}</div>
                  <div>
                    <div className="author-name">{t.authorName}</div>
                    <div className="author-role">{t.authorRole}</div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* 10. SECURITY & CERTIFICATIONS */}
      <section className="security-block">
        <div>
          <h2 style={{ color: '#fff', marginBottom: '8px' }}>Enterprise-Grade Security &amp; Certifications</h2>
          <p style={{ color: 'silver', maxWidth: '500px', fontSize: '14px' }}>
            TLS 1.3 encryption, Role-Based Access Control (RBAC), and redundant infrastructure ensure your critical telemetry data is never compromised.
          </p>
        </div>
        <div className="security-badges">
          <div className="sec-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>
            <div>ISO 9001:2008</div>
          </div>
          <div className="sec-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
            <div>Bank-Grade SSL</div>
          </div>
          <div className="sec-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
            <div>Make in India</div>
          </div>
          <div className="sec-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
            <div>99.9% Uptime SLA</div>
          </div>
        </div>
      </section>

      {/* 11. CTA / DEMO FORM */}
      <section className="cta-section" id="cta">
        <div className="cta-left">
          <div className="section-eyebrow section-eyebrow-dark" style={{ color: 'var(--orange)' }}>Get Started</div>
          <h2 className="cta-heading">Request a Technical <br /><span className="accent">Systems Demo</span></h2>
          <ul className="cta-points">
            <li className="cta-point">
              <div className="cta-icon"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#E8531F" strokeWidth="1.5"><circle cx="9" cy="9" r="7" /><path d="M9 5v4l3 3" /></svg></div>
              <div>
                <div className="cta-point-title">Direct Engineering Consultations</div>
                <div className="cta-point-desc">Skip typical sales reps. Engage directly with a qualified systems telemetry application engineer.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#E8531F" strokeWidth="1.5"><path d="M9 2l2 5h5l-4 3 1.5 5L9 12l-4.5 3L6 10 2 7h5z" /></svg></div>
              <div>
                <div className="cta-point-title">Rigorous Confidentiality Standards</div>
                <div className="cta-point-desc">All preliminary telemetry configuration specs are fully secure. Mutual NDAs executed instantly on request.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#E8531F" strokeWidth="1.5"><path d="M14 9a5 5 0 1 1-10 0 5 5 0 0 1 10 0zM9 1v2M9 15v2M1 9h2M15 9h2" /></svg></div>
              <div>
                <div className="cta-point-title">Response Within 1 Business Day</div>
                <div className="cta-point-desc">Our Delhi-based team operates IST. Urgent deployment support available for active site requirements.</div>
              </div>
            </li>
          </ul>
        </div>
        <DemoForm />
      </section>
    </div>
  );
}
