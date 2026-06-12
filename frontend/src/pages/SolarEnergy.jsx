import React from 'react';
import DemoForm from '../components/DemoForm';

export default function SolarEnergy() {
  return (
    <div className="page-transition">
      {/* HERO SECTION */}
      <section className="hero" style={{ minHeight: 'auto', paddingBottom: '0' }}>
        <div className="hero-left">
          <div className="eyebrow"><span className="eyebrow-dot" style={{background: '#F59E0B'}}></span>Applications / Renewables</div>
          <h1>Solar PV Plant <span className="accent" style={{color: '#F59E0B'}}>SCADA</span> & Monitoring</h1>
          <p className="hero-desc">
            Maximize yield, minimize downtime, and ensure grid compliance. Enterprise-grade monitoring for utility-scale solar parks and distributed rooftop assets, powered by <strong>SolarFRONT™</strong>.
          </p>
          <div className="hero-cta">
            <a href="#demo" className="btn-orange" style={{background: '#F59E0B'}}>Request Solar Demo</a>
            <button className="btn-hero-secondary">
              <span className="play-icon">
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M1 1l8 5-8 5V1z" fill="currentColor"/></svg>
              </span>
              View Architecture
            </button>
          </div>
        </div>

        <div className="hero-right">
          <div className="dashboard-mockup" style={{ width: '100%', maxWidth: '500px' }}>
            <div className="dashboard-titlebar">
              <div className="titlebar-dot" style={{ background: '#FF5F57' }}></div>
              <div className="titlebar-dot" style={{ background: '#FFBC2E' }}></div>
              <div className="titlebar-dot" style={{ background: '#28CA41' }}></div>
              <span className="titlebar-url">cloud.m2mlogger.com/solarfront</span>
            </div>
            <div className="dashboard-header">
              <div className="dash-metric">
                <div className="dash-metric-label">Active Power</div>
                <div className="dash-metric-value dash-orange" style={{color: '#F59E0B'}}>12.4 MW</div>
                <div className="dash-metric-sub dash-green">↑ Peak</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Performance Ratio</div>
                <div className="dash-metric-value dash-green">78.5%</div>
                <div className="dash-metric-sub" style={{ color: '#555' }}>● Normal</div>
              </div>
              <div className="dash-metric">
                <div className="dash-metric-label">Irradiance (WMS)</div>
                <div className="dash-metric-value dash-blue">842 W/m²</div>
              </div>
            </div>
            <div className="dashboard-body">
              <div className="dash-chart-block" style={{ height: '140px' }}>
                <div className="dash-chart-label">Daily Yield (kWh) vs Irradiance</div>
                <div className="mini-bars" style={{ height: '90px' }}>
                  <div className="mini-bar" style={{ height: '20%', background: '#F59E0B' }}></div>
                  <div className="mini-bar" style={{ height: '45%', background: '#F59E0B' }}></div>
                  <div className="mini-bar" style={{ height: '70%', background: '#F59E0B' }}></div>
                  <div className="mini-bar" style={{ height: '100%', background: '#F59E0B' }}></div>
                  <div className="mini-bar" style={{ height: '85%', background: '#F59E0B' }}></div>
                  <div className="mini-bar" style={{ height: '60%', background: '#F59E0B' }}></div>
                  <div className="mini-bar" style={{ height: '30%', background: '#F59E0B' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE MONITORING FEATURES */}
      <section className="section section-gray">
        <div className="section-eyebrow" style={{color: '#F59E0B'}}>Complete Visibility</div>
        <div className="section-header">
          <div>
            <h2>What We <span className="accent" style={{color: '#F59E0B'}}>Monitor</span></h2>
          </div>
          <p className="section-desc">Our hardware gateways seamlessly integrate with hundreds of protocols to pull data from every critical component of your solar infrastructure.</p>
        </div>

        <div className="hardware-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="hw-card">
            <div className="hw-image" style={{ height: '80px' }}><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg></div>
            <div className="hw-name" style={{ fontSize: '18px' }}>Inverter Analytics</div>
            <p className="hw-desc" style={{ marginTop: '12px' }}>Real-time tracking of DC/AC voltages, currents, frequency, internal temperature, and efficiency. Instant alerts for inverter faults or clipping.</p>
          </div>
          <div className="hw-card">
            <div className="hw-image" style={{ height: '80px' }}><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5"><path d="M12 3v18M3 12h18M18.36 5.64l-12.72 12.72M5.64 5.64l12.72 12.72" /></svg></div>
            <div className="hw-name" style={{ fontSize: '18px' }}>Weather Stations (WMS)</div>
            <p className="hw-desc" style={{ marginTop: '12px' }}>Integrate pyranometers (GTI & POA), anemometers, module temperature sensors, and humidity sensors for accurate Performance Ratio (PR) calculation.</p>
          </div>
          <div className="hw-card">
            <div className="hw-image" style={{ height: '80px' }}><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg></div>
            <div className="hw-name" style={{ fontSize: '18px' }}>String Monitoring (SMB)</div>
            <p className="hw-desc" style={{ marginTop: '12px' }}>Pinpoint exact locations of underperforming panels with String Combiner Box monitoring. Detect blown fuses, shading, and PID degradation instantly.</p>
          </div>
          <div className="hw-card">
            <div className="hw-image" style={{ height: '80px' }}><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg></div>
            <div className="hw-name" style={{ fontSize: '18px' }}>Zero Export Control</div>
            <p className="hw-desc" style={{ marginTop: '12px' }}>Dynamically throttle inverter active power output to ensure your plant never exports power back to the grid, adhering strictly to utility compliance policies.</p>
          </div>
          <div className="hw-card">
            <div className="hw-image" style={{ height: '80px' }}><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg></div>
            <div className="hw-name" style={{ fontSize: '18px' }}>Energy Meters</div>
            <p className="hw-desc" style={{ marginTop: '12px' }}>Integrate Main Incomer, DG, and Load meters to monitor total site consumption, self-sufficiency, and grid import/export tariffs.</p>
          </div>
          <div className="hw-card">
            <div className="hw-image" style={{ height: '80px' }}><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.5"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg></div>
            <div className="hw-name" style={{ fontSize: '18px' }}>Automated Reporting</div>
            <p className="hw-desc" style={{ marginTop: '12px' }}>Auto-generate daily, weekly, and monthly generation reports. Export directly to PDF/Excel or integrate with standard utility portals.</p>
          </div>
        </div>
      </section>

      <section className="cta-section" id="demo">
        <div className="cta-left">
          <div className="section-eyebrow section-eyebrow-dark" style={{ marginBottom: '16px', color: '#F59E0B' }}>Take Control</div>
          <h2 className="cta-heading">Deploy SolarFRONT™<br />On Your Plant</h2>
          <ul className="cta-points">
            <li className="cta-point">
              <div className="cta-icon"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#F59E0B" strokeWidth="1.5"><circle cx="9" cy="9" r="7"/><path d="M9 5v4l3 3"/></svg></div>
              <div>
                <div className="cta-point-title">Retrofit Existing Plants</div>
                <div className="cta-point-desc">Our LogPRO hardware communicates with legacy inverters and meters.</div>
              </div>
            </li>
            <li className="cta-point">
              <div className="cta-icon"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#F59E0B" strokeWidth="1.5"><path d="M9 2l2 5h5l-4 3 1.5 5L9 12l-4.5 3L6 10 2 7h5z"/></svg></div>
              <div>
                <div className="cta-point-title">Utility-Scale Ready</div>
                <div className="cta-point-desc">Proven architecture for plants scaling from 1MW to 500MW+.</div>
              </div>
            </li>
          </ul>
        </div>
        <DemoForm />
      </section>
    </div>
  );
}