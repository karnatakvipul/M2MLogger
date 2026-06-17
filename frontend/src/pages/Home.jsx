import React, { useState, useEffect } from 'react';
import DemoForm from '../components/DemoForm';
import ProductCard from '../components/ProductCard';

const scrollCards = [
  {
    type: 'Cloud Platform',
    title: 'SolarFRONT™',
    subtitle: 'Solar Energy Monitoring Cloud',
    desc: 'Manage generation of Distributed Solar PV plants & bring transparency to O&M operations.',
    tags: ['Solar PV', 'Inverter Monitoring', 'Yield Analysis'],
    metric: '0.5% ↑ Plant Generation',
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="3.2" fill="#F07830"/>
        <g stroke="#F07830" strokeWidth="1.5" strokeLinecap="round">
          <line x1="10" y1="1.5" x2="10" y2="3.2"/><line x1="10" y1="16.8" x2="10" y2="18.5"/>
          <line x1="1.5" y1="10" x2="3.2" y2="10"/><line x1="16.8" y1="10" x2="18.5" y2="10"/>
          <line x1="4.1" y1="4.1" x2="5.4" y2="5.4"/><line x1="14.6" y1="14.6" x2="15.9" y2="15.9"/>
          <line x1="4.1" y1="15.9" x2="5.4" y2="14.6"/><line x1="14.6" y1="5.4" x2="15.9" y2="4.1"/>
        </g>
      </svg>
    ),
  },
  {
    type: 'Cloud Platform',
    title: 'EnviroFRONT®',
    subtitle: 'Environment Monitoring Cloud',
    desc: 'Real Time Environment & Pollution monitoring. CPCB & PCB compliant automated data submission. Zero manual compliance fines.',
    tags: ['AQMS', 'CEMS', 'WQMS'],
    metric: '100% CPCB Compliance',
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <path d="M10 2C6.5 2 3.5 5.5 3.5 9.5c0 5.5 6.5 8.5 6.5 8.5s6.5-3 6.5-8.5C16.5 5.5 13.5 2 10 2z" fill="#F07830"/>
        <path d="M10 6v5" stroke="#fff" strokeWidth="1.3" strokeLinecap="round"/>
        <circle cx="10" cy="13" r="0.8" fill="#fff"/>
      </svg>
    ),
  },
  {
    type: 'Cloud Platform',
    title: 'WebFRONT',
    subtitle: 'Machine-To-Machine Cloud',
    desc: 'Universal IoT cloud for industrial machines. Connect any device via Modbus, MQTT, or OPC-UA. No coding required.',
    tags: ['Modbus', 'MQTT', 'OPC-UA'],
    metric: '14+ Protocol Support',
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="7" width="16" height="9" rx="2.5" fill="#F07830"/>
        <path d="M7 7V5.5a3 3 0 0 1 6 0V7" stroke="#F07830" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <circle cx="10" cy="11.5" r="1.5" fill="#fff"/>
      </svg>
    ),
  },
  {
    type: 'Application',
    title: 'Solar Energy Monitoring',
    desc: 'Monitor distributed solar PV plant generation and bring full transparency to O&M with real-time dashboards and string-level analytics.',
    tags: ['PV Plants', 'String Monitoring', 'Yield Analysis'],
    metric: '80% ↓ Reporting Man Hours',
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="5" width="16" height="10" rx="1.5" stroke="#F07830" strokeWidth="1.5"/>
        <line x1="2" y1="9" x2="18" y2="9" stroke="#F07830" strokeWidth="1" opacity="0.5"/>
        <line x1="2" y1="12" x2="18" y2="12" stroke="#F07830" strokeWidth="1" opacity="0.5"/>
        <line x1="7" y1="5" x2="7" y2="15" stroke="#F07830" strokeWidth="1" opacity="0.5"/>
        <line x1="13" y1="5" x2="13" y2="15" stroke="#F07830" strokeWidth="1" opacity="0.5"/>
      </svg>
    ),
  },
  {
    type: 'Application',
    title: 'Environment Monitoring',
    desc: 'Real-time environment & pollution monitoring platform for AQMS, CEMS, and WQMS installations. Fully regulatory compliant.',
    tags: ['AQMS', 'CEMS', 'WQMS'],
    metric: 'CPCB Compliant',
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7" stroke="#F07830" strokeWidth="1.5"/>
        <path d="M10 6v4l2.5 2.5" stroke="#F07830" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    type: 'Application',
    title: 'Energy Monitoring',
    desc: 'Track energy consumption across facilities in real-time. Identify waste, reduce electricity bills and manage peak demand.',
    tags: ['Smart Meters', 'Load Analysis', 'Peak Demand'],
    metric: 'Real-time Analytics',
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="#F07830">
        <path d="M11.5 2L3.5 11h6.5l-1.5 7 8-9h-6.5z"/>
      </svg>
    ),
  },
  {
    type: 'Application',
    title: 'Cold Storage Monitoring',
    desc: 'Continuous temperature & humidity monitoring across cold chain facilities with instant SMS/email alerts on threshold breach.',
    tags: ['Temperature', 'Humidity', 'Instant Alerts'],
    metric: 'IP67 Grade Sensors',
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <g stroke="#F07830" strokeWidth="1.5" strokeLinecap="round">
          <line x1="10" y1="2" x2="10" y2="18"/>
          <line x1="2" y1="10" x2="18" y2="10"/>
          <line x1="4.5" y1="4.5" x2="15.5" y2="15.5"/>
          <line x1="15.5" y1="4.5" x2="4.5" y2="15.5"/>
        </g>
        <circle cx="10" cy="10" r="2" fill="#F07830"/>
      </svg>
    ),
  },
  {
    type: 'Application',
    title: 'Water Level Measurement',
    desc: 'For Vented and Non-Vented type piezometers. Long battery life. IP65 enclosure. Remote groundwater level monitoring.',
    tags: ['Piezometers', 'Battery Powered', 'IP65'],
    metric: 'Long Battery Life',
    icon: (
      <svg width="18" height="18" viewBox="0 0 20 20" fill="#F07830">
        <path d="M10 1.5C10 1.5 4 8 4 12.5a6 6 0 0 0 12 0C16 8 10 1.5 10 1.5z"/>
      </svg>
    ),
  },
];

const cloudCards = scrollCards.slice(0, 3);
const appCards   = scrollCards.slice(3);

export default function Home() {
  const [liveCount, setLiveCount] = useState(4821);
  const [products, setProducts] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [activeTab, setActiveTab]           = useState('cloud');
  const [activeIdx, setActiveIdx]           = useState(0);
  const [showcaseProgress, setShowcaseProgress] = useState(0);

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
      }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [loading]);

  useEffect(() => {
    setShowcaseProgress(0);
    const cards = activeTab === 'cloud' ? cloudCards : appCards;
    const DURATION = 4500;
    const TICK = 40;
    let elapsed = 0;
    const timer = setInterval(() => {
      elapsed += TICK;
      setShowcaseProgress(Math.min((elapsed / DURATION) * 100, 100));
      if (elapsed >= DURATION) {
        setActiveIdx(prev => (prev + 1) % cards.length);
      }
    }, TICK);
    return () => clearInterval(timer);
  }, [activeTab, activeIdx]);

  return (
    <div className="page-transition">

      {/* 1. HERO — full dark, gradient text, signal rings */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-left-accent" />
          <div className="eyebrow"><span className="eyebrow-dot"></span>Simplifying Connectivity</div>
          <h1>INDUSTRIAL <span className="hero-accent">IoT</span>SOLUTIONS<br />FOR YOUR <span className="hero-accent">ENTERPRISE</span></h1>
          <p className="hero-desc">
            At M2MLogger we provide end-to-end remote monitoring solutions — from data collection
            to transmission, analytics to visualisation — through an engaging self-service platform.
          </p>
          <div className="hero-tags">
            {['Remote Monitoring', 'IoT Cloud', 'Data Analytics', 'Predictive Maintenance'].map(tag => (
              <span key={tag} className="hero-tag">{tag}</span>
            ))}
          </div>
          <div className="hero-cta">
            <a href="#cta" className="btn-orange">Request for Demo</a>
            <a href="#how-it-works" className="btn-hero-secondary">
              <span className="play-icon">
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M1 1l8 5-8 5V1z" fill="currentColor" /></svg>
              </span>
              How It Works
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">2,791+</span>
              <div className="stat-bar" />
              <span className="stat-label">Industries</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">5,051+</span>
              <div className="stat-bar" />
              <span className="stat-label">Sites</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">6,778+</span>
              <div className="stat-bar" />
              <span className="stat-label">IoT Nodes</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">79.77K+</span>
              <div className="stat-bar" />
              <span className="stat-label">KPIs</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          {(() => {
            const cards = activeTab === 'cloud' ? cloudCards : appCards;
            const card  = cards[activeIdx] || cards[0];
            return (
              <div className="hsc-wrapper">

                {/* Category tabs */}
                <div className="hsc-tabs">
                  <button
                    className={`hsc-tab ${activeTab === 'cloud' ? 'active' : ''}`}
                    onClick={() => { setActiveTab('cloud'); setActiveIdx(0); }}
                  >
                    Cloud Platforms
                  </button>
                  <button
                    className={`hsc-tab ${activeTab === 'apps' ? 'active' : ''}`}
                    onClick={() => { setActiveTab('apps'); setActiveIdx(0); }}
                  >
                    Applications
                  </button>
                </div>

                {/* Active card — key change triggers fade-in animation */}
                <div className="hsc-card" key={`${activeTab}-${activeIdx}`}>
                  <div className="hsc-card-top">
                    <div className="hsc-icon">{card.icon}</div>
                    <span className="hsc-type">{card.type}</span>
                  </div>
                  <div className="hsc-title">{card.title}</div>
                  {card.subtitle && <div className="hsc-subtitle">{card.subtitle}</div>}
                  <p className="hsc-desc">{card.desc}</p>
                  <div className="hsc-tags">
                    {card.tags.map(t => <span key={t} className="hsc-tag">{t}</span>)}
                  </div>
                  <div className="hsc-metric">{card.metric}</div>
                </div>

                {/* Dot nav + progress bar */}
                <div className="hsc-nav">
                  <div className="hsc-dots">
                    {cards.map((_, i) => (
                      <button
                        key={i}
                        className={`hsc-dot ${i === activeIdx ? 'active' : ''}`}
                        onClick={() => setActiveIdx(i)}
                        aria-label={`View ${cards[i].title}`}
                      />
                    ))}
                  </div>
                  <div className="hsc-progress-bar">
                    <div className="hsc-progress-fill" style={{ width: `${showcaseProgress}%` }} />
                  </div>
                </div>

              </div>
            );
          })()}
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <div className="industry-bar">
        <span className="industry-bar-label">Trusted By: </span>
        <div className="industry-tags">
          {['ACC', 'Adani Group', 'MP Birla', 'DSCL Sugar', 'GAIL India', 'Hero MotoCorp', 'Jindal Steel', 'Sun Pharma', 'CPCB India'].map(name => (
            <span key={name} className="industry-tag">{name}</span>
          ))}
        </div>
      </div>

      {/* 3. HARDWARE PORTFOLIO */}
      <section id="products" className="section section-gray">
        <div className="section-eyebrow reveal">Hardware Portfolio</div>
        <div className="section-header">
          <div>
            <h2 className="reveal" style={{ '--delay': '0.08s' }}>Field-Grade Hardware. <span className="accent">Zero Compromise.</span></h2>
          </div>
          <p className="section-desc reveal" style={{ '--delay': '0.16s' }}>IP65/IP67 certified enclosures engineered for extreme conditions — from desert solar farms to coastal pump stations. Multi-year battery configurations, −40°C to +75°C operating range.</p>
        </div>
        {error && <p style={{ color: 'red', marginBottom: '16px' }}>Cannot connect to the backend API services.</p>}
        <div className="hardware-grid">
          {loading ? <p style={{ padding: '48px', color: 'var(--gray-text)' }}>Loading systems catalog...</p> : products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* 4. CLOUD PLATFORMS */}
      <section id="cloud-platform" className="section section-navy">
        <div className="section-eyebrow reveal">Cloud Intelligence</div>
        <div className="section-header">
          <div>
            <h2 className="reveal" style={{ '--delay': '0.08s' }}>Cloud Platforms Built <span className="accent">for Industry.</span></h2>
          </div>
          <p className="section-desc reveal" style={{ '--delay': '0.16s' }}>Domain-specific SCADA clouds that speak your protocol — Modbus to MQTT — with automated compliance reporting, real-time alerts, and full API access built in from day one.</p>
        </div>
        <div className="cp-grid">
          <div className="cp-card reveal" style={{ '--delay': '0s' }}>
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
            <a href="/products/solarfront" className="cp-link">Explore SolarFRONT™ <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          </div>

          <div className="cp-card reveal" style={{ '--delay': '0.1s' }}>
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
            <a href="/products/envirofront" className="cp-link">Explore EnviroFRONT® <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          </div>

          <div className="cp-card reveal" style={{ '--delay': '0.2s' }}>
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
            <a href="/products/webfront" className="cp-link">Explore WebFRONT <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
          </div>
        </div>
      </section>

      {/* 5. THE DATA STACK */}
      <section className="section section-dark" id="how-it-works">
        <div style={{ textAlign: 'center' }}>
          <div className="section-eyebrow section-eyebrow-dark reveal" style={{ justifyContent: 'center' }}>The Data Pipeline</div>
          <h2 className="on-dark reveal" style={{ '--delay': '0.08s' }}>From Field Sensor to <span style={{ color: 'var(--orange)' }}>Cloud Dashboard.</span></h2>
        </div>
        <div className="stack-grid">
          {[
            { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6M9 12h6M9 15h4" /></svg>, num: '01', title: 'Sensor Integration', desc: 'Pulls Modbus registers, pulse inputs, and 4-20mA loops directly from distributed plant meters and instrumentation devices.' },
            { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><rect x="2" y="8" width="20" height="8" rx="2" /><circle cx="6" cy="12" r="1" fill="#E8531F" /><circle cx="10" cy="12" r="1" fill="#E8531F" /><path d="M14 12h4M20 4v4M4 4v4M4 16v4M20 16v4" /></svg>, num: '02', title: 'Edge Intermediation', desc: 'M2M edge logic parses data packets, normalises analog floats, checks threshold alarms, and aggregates telemetry metrics locally before transmission.' },
            { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><ellipse cx="12" cy="8" rx="9" ry="3" /><path d="M3 8v4c0 1.66 4.03 3 9 3s9-1.34 9-3V8M3 12v4c0 1.66 4.03 3 9 3s9-1.34 9-3v-4" /></svg>, num: '03', title: 'Data Center Processing', desc: 'Ingests parallel protocol payloads over secure, fault-tolerant endpoints, indexing events to real-time industrial database pools.' },
            { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>, num: '04', title: 'Cloud SCADA Panel', desc: 'Renders historical analytics, triggers SMS/Email escalation chains, and executes remote polling commands from a unified dashboard.' },
          ].map((s, i) => (
            <div key={s.num} className="stack-card reveal" style={{ '--delay': `${i * 0.1}s` }}>
              <div className="stack-icon">{s.icon}</div>
              <div className="stack-num">{s.num}</div>
              <div className="stack-title">{s.title}</div>
              <p className="stack-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. APPLICATIONS SHOWCASE */}
      <section className="section section-gray">
        <div style={{ textAlign: 'center' }}>
          <div className="section-eyebrow reveal" style={{ justifyContent: 'center' }}>Industry Applications</div>
          <h2 className="reveal" style={{ '--delay': '0.08s' }}>Built For <span className="accent">Every Industrial Vertical</span></h2>
          <p className="reveal" style={{ color: 'var(--gray-text)', maxWidth: '520px', margin: '12px auto 0', fontSize: '15px', lineHeight: '1.65', '--delay': '0.16s' }}>
            From rooftop solar to deep-well pumps, M2MLogger hardware and cloud platforms are field-deployed across 29+ distinct industrial verticals.
          </p>
        </div>
        <div className="apps-grid">
          {[
            { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>, name: 'Solar Energy', desc: 'PV inverter SCADA, string monitoring, weather stations & automated yield reporting.', href: '/applications/solar-energy' },
            { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></svg>, name: 'Environmental', desc: 'CPCB-compliant AQMS, CEMS & WQMS with automated regulatory data submission.', href: '/applications/environment-monitoring' },
            { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>, name: 'Energy Monitoring', desc: 'Grid, DG and load consumption tracking across commercial & industrial facilities.', href: '/applications/energy-monitoring' },
            { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><path d="M20 14.66V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5.34" /><polygon points="18 2 22 6 12 16 8 16 8 12 18 2" /></svg>, name: 'Cold Storage', desc: 'Continuous temperature & humidity logging across cold chain warehouses and transport assets.', href: '/applications/cold-storage-monitoring' },
            { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M2 12h4M18 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" /></svg>, name: 'Street Lighting', desc: 'Intelligent municipal lighting control networks with dimming schedules & fault detection.', href: '/applications/intelligent-street-light' },
            { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>, name: 'Water Treatment', desc: 'Flow meters, pump SCADA, tank levels and water quality parameters for municipal utilities.', href: '/applications/water-treatment' },
            { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><rect x="1" y="6" width="22" height="12" rx="2" /><path d="M12 12h.01" /></svg>, name: 'Smart Grid', desc: 'AMI infrastructure, feeder monitoring and distribution automation for power utilities.', href: '/applications/smart-grid' },
            { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8531F" strokeWidth="1.5"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>, name: 'Generator', desc: 'DG genset health, fuel consumption, run-hours and load tracking for backup power systems.', href: '#cta' },
          ].map((app, i) => (
            <div key={app.name} className="app-tile reveal" style={{ '--delay': `${(i % 4) * 0.08}s` }}>
              <div className="app-tile-icon">{app.icon}</div>
              <div className="app-tile-name">{app.name}</div>
              <p className="app-tile-desc">{app.desc}</p>
              <a href={app.href} className="app-tile-link">Learn more →</a>
            </div>
          ))}
        </div>
      </section>

      {/* 7. WHY M2MLOGGER */}
      <section className="section section-navy">
        <div style={{ textAlign: 'center', marginBottom: '0' }}>
          <div className="section-eyebrow reveal" style={{ justifyContent: 'center' }}>Why Choose Us</div>
          <h2 className="reveal" style={{ '--delay': '0.08s' }}>Why Choose <span className="accent">M2MLogger</span></h2>
          <p className="section-desc reveal" style={{ '--delay': '0.14s', maxWidth: '560px', margin: '12px auto 0', textAlign: 'center', color: 'var(--text-on-dark-muted)' }}>One-stop solution to derive operational efficiency from real-time data.</p>
        </div>
        <div className="diff-grid">
          {[
            { n: '01', title: 'Simplified Connectivity', desc: 'Plug-n-Play installation — our hardware auto-registers to the cloud on first power-up. No IT team required on-site. No coding. Operational within minutes.', badge: 'Plug-n-Play' },
            { n: '02', title: 'End-to-End Solution', desc: 'Hardware and IoT Platform under one roof. We own the full stack — devices, firmware, edge software, and cloud SCADA. One vendor, one SLA.', badge: 'Hardware + IoT Platform' },
            { n: '03', title: 'Industrial Grade Electronics', desc: 'IP65/IP67 certified enclosures tested for over 2 years in real field conditions. −40°C to +75°C operating range. Enterprise-wide solution that scales.', badge: 'Tested 2+ Years' },
            { n: '04', title: 'Made in India', desc: 'Designed, manufactured, and supported entirely from Delhi. 24x7 local support, faster replacement SLAs, full compliance with Indian regulatory frameworks.', badge: 'ISO 9001:2008 Certified' },
          ].map((d, i) => (
            <div key={d.n} className="diff-card diff-card-bordered reveal" style={{ '--delay': `${i * 0.1}s` }}>
              <div className="diff-number">{d.n}</div>
              <div className="diff-title">{d.title}</div>
              <p className="diff-desc">{d.desc}</p>
              <span className="diff-accent">{d.badge}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CASE STUDIES — orange bg with dot texture */}
      <section className="section section-orange-bg">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-eyebrow reveal" style={{ justifyContent: 'center' }}>Proven Results</div>
          <h2 className="reveal" style={{ '--delay': '0.08s' }}>Real Impact. <span style={{ color: 'rgba(255,255,255,0.60)' }}>Real ROI.</span></h2>
        </div>
        <div className="hardware-grid reveal" style={{ gridTemplateColumns: 'repeat(3, 1fr)', background: 'transparent', border: 'none', '--delay': '0.16s' }}>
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
      <section className="section section-navy">
        <div style={{ textAlign: 'center' }}>
          <div className="section-eyebrow reveal" style={{ justifyContent: 'center' }}>Validated Field Performance</div>
          <h2 className="reveal" style={{ '--delay': '0.08s' }}>Enterprise Reliability Reviews</h2>
        </div>
        <div className="testimonials-grid">
          {loading
            ? <p style={{ textAlign: 'center', gridColumn: '1 / -1', color: 'var(--gray-text)' }}>Loading reviews...</p>
            : testimonials.map((t, i) => (
              <div key={t.id} className="testimonial-card reveal" style={{ '--delay': `${i * 0.12}s` }}>
                <div className="stars" style={{ display: 'flex', gap: '3px', marginBottom: '20px' }}>
                  {[...Array(t.rating || 5)].map((_, j) => (
                    <svg key={j} style={{ width: '14px', height: '14px', color: 'var(--orange)' }} viewBox="0 0 14 14" fill="currentColor">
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
          {[
            { label: 'ISO 9001:2008', icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></> },
            { label: 'Bank-Grade SSL', icon: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></> },
            { label: 'Make in India', icon: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></> },
            { label: '99.9% Uptime SLA', icon: <path d="M22 12h-4l-3 9L9 3l-3 9H2" /> },
          ].map(b => (
            <div key={b.label} className="sec-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{b.icon}</svg>
              <div>{b.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. CTA / DEMO FORM */}
      <section className="cta-section" id="cta">
        <div className="cta-left">
          <div className="section-eyebrow section-eyebrow-dark" style={{ color: 'var(--orange)' }}>Get Started</div>
          <h2 className="cta-heading">Deploy in Days,<br /><span className="accent">Not Months.</span></h2>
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
