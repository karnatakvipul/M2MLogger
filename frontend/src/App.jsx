import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import SolarEnergy from './pages/SolarEnergy';
import EnvironmentMonitoring from './pages/EnvironmentMonitoring';
import EnergyMonitoring from './pages/EnergyMonitoring';
import ColdStorage from './pages/ColdStorage';
import StreetLight from './pages/StreetLight';
import WaterTreatment from './pages/WaterTreatment';
import SmartGrid from './pages/SmartGrid';
import SolarFront from './pages/SolarFront';
import SolarFrontLogin from './pages/SolarFrontLogin';
import EnviroFront from './pages/EnviroFront';
import EnviroFrontLogin from './pages/EnviroFrontLogin';
import WebFront from './pages/WebFront';
import WebFrontLogin from './pages/WebFrontLogin';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAppDropdownOpen, setIsAppDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const makeScrollHandler = (id) => (e) => {
    e.preventDefault();
    closeMobile();
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${id}`);
    }
  };

  const scrollToProducts     = makeScrollHandler('products');
  const scrollToCloudPlatform = makeScrollHandler('cloud-platform');

  const isLoginPage = [
    '/products/solarfront/login',
    '/products/envirofront/login',
    '/products/webfront/login',
  ].includes(location.pathname);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsAppDropdownOpen(false);
    if (location.hash) {
      const id = location.hash.slice(1);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => {
    setIsMobileMenuOpen(false);
    setIsAppDropdownOpen(false);
  };

  return (
    <>
      {!isLoginPage && <nav className={isScrolled ? 'scrolled' : ''}>
        <Link to="/" className="nav-logo-img" aria-label="M2MLogger Home">
          <img src="/logo-light.png" alt="M2MLogger" />
        </Link>

        <div className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isMobileMenuOpen
              ? <path d="M18 6L6 18M6 6l12 12" />
              : <path d="M3 12h18M3 6h18M3 18h18" />}
          </svg>
        </div>

        <ul className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
          <li className={`nav-item-dropdown ${isAppDropdownOpen ? 'dropdown-open' : ''}`}>
            <a href="#" onClick={(e) => { e.preventDefault(); setIsAppDropdownOpen(!isAppDropdownOpen); }}>
              Applications
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className={`dropdown-arrow ${isAppDropdownOpen ? 'rotated' : ''}`}>
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="dropdown-menu">
              <Link to="/applications/solar-energy" onClick={closeMobile}>Solar Energy Monitoring</Link>
              <Link to="/applications/environment-monitoring" onClick={closeMobile}>Environmental Monitoring</Link>
              <Link to="/applications/energy-monitoring" onClick={closeMobile}>Energy Monitoring</Link>
              <Link to="/applications/cold-storage-monitoring" onClick={closeMobile}>Cold Storage Monitoring</Link>
              <Link to="/applications/intelligent-street-light" onClick={closeMobile}>Intelligent Street Light</Link>
              <Link to="/applications/water-treatment" onClick={closeMobile}>Water Treatment</Link>
              <Link to="/applications/smart-grid" onClick={closeMobile}>Smart Grid</Link>
              <Link to="/applications/generator-monitoring" onClick={closeMobile}>Generator Monitoring</Link>
            </div>
          </li>
          <li><a href="/#products" onClick={scrollToProducts}>Products</a></li>
          <li><a href="/#cloud-platform" onClick={scrollToCloudPlatform}>Cloud Platform</a></li>
          <li><Link to="#" onClick={closeMobile}>Blogs</Link></li>
          <li><Link to="#" onClick={closeMobile}>Support</Link></li>
          <li><Link to="#" onClick={closeMobile}>Contact Us</Link></li>
        </ul>

        <div className="nav-actions">
          <button className="btn-ghost hide-mobile">Login</button>
          <a href="#cta" className="btn-primary hide-mobile">Request Demo</a>
        </div>
      </nav>}

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/applications/solar-energy" element={<SolarEnergy />} />
          <Route path="/applications/environment-monitoring" element={<EnvironmentMonitoring />} />
          <Route path="/applications/energy-monitoring" element={<EnergyMonitoring />} />
          <Route path="/applications/cold-storage-monitoring" element={<ColdStorage />} />
          <Route path="/applications/intelligent-street-light" element={<StreetLight />} />
          <Route path="/applications/water-treatment" element={<WaterTreatment />} />
          <Route path="/applications/smart-grid" element={<SmartGrid />} />
          <Route path="/products/solarfront" element={<SolarFront />} />
          <Route path="/products/solarfront/login" element={<SolarFrontLogin />} />
          <Route path="/products/envirofront" element={<EnviroFront />} />
          <Route path="/products/envirofront/login" element={<EnviroFrontLogin />} />
          <Route path="/products/webfront" element={<WebFront />} />
          <Route path="/products/webfront/login" element={<WebFrontLogin />} />
        </Routes>
      </main>

      {/* Floating WhatsApp Button */}
      {!isLoginPage && <a href="https://wa.me/918010464814" target="_blank" rel="noreferrer" className="whatsapp-float" aria-label="Chat on WhatsApp">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 1.856.001 3.598.723 4.907 2.034 1.31 1.311 2.031 3.054 2.03 4.908-.001 3.825-3.113 6.938-6.937 6.938z" />
        </svg>
      </a>}

      {!isLoginPage && <footer>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="nav-logo-img footer-logo" aria-label="M2MLogger Home">
              <img src="/logo-light.png" alt="M2MLogger" />
            </Link>
            <p>At M2MLogger we provide end-to-end remote monitoring solutions to bring your metrics online — from data collection to transmission, analytics to visualisation — through an engaging self-service platform.</p>
            <div className="footer-socials">
              <a href="https://www.linkedin.com/company/m2mlogger" target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
              <a href="https://www.youtube.com/@m2mlogger" target="_blank" rel="noreferrer" className="social-btn" aria-label="YouTube">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" /></svg>
              </a>
              <a href="https://twitter.com/m2mlogger" target="_blank" rel="noreferrer" className="social-btn" aria-label="Twitter / X">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
              <a href="https://www.facebook.com/m2mlogger" target="_blank" rel="noreferrer" className="social-btn" aria-label="Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </a>
            </div>
            <div className="footer-certs">
              <div className="cert-badge"><span className="cert-dot" style={{ background: 'var(--orange)' }}></span>ISO 9001:2008</div>
              <div className="cert-badge"><span className="cert-dot" style={{ background: '#22C55E' }}></span>Make in India</div>
            </div>
          </div>

          <div className="footer-col">
            <h4>Applications</h4>
            <ul className="footer-links">
              <li><Link to="/applications/solar-energy">Solar &amp; Renewables</Link></li>
              <li><Link to="/applications/environment-monitoring">Environmental Monitoring</Link></li>
              <li><Link to="/applications/energy-monitoring">Energy Monitoring</Link></li>
              <li><Link to="#">Oil &amp; Gas</Link></li>
              <li><Link to="#">Manufacturing</Link></li>
              <li><Link to="/applications/water-treatment">Water Treatment</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Products</h4>
            <ul className="footer-links">
              <li><Link to="#">LogPRO® Series</Link></li>
              <li><Link to="#">EZLink® Series</Link></li>
              <li><Link to="#">RTU-X® Series</Link></li>
              <li><Link to="#">SolarFRONT™</Link></li>
              <li><Link to="#">EnviroFRONT®</Link></li>
              <li><Link to="#">WebFRONT</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <ul className="footer-links">
              <li><Link to="#">Downloads</Link></li>
              <li><Link to="#">FAQs</Link></li>
              <li><Link to="#">Documentation</Link></li>
              <li><Link to="#">Contact Support</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul className="footer-links">
              <li><Link to="#">About Us</Link></li>
              <li><Link to="#">Careers</Link></li>
              <li><Link to="#">Case Studies</Link></li>
              <li><Link to="#">Blogs</Link></li>
              <li><Link to="#">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">© 2026 M2MLogger Pvt Ltd. All rights reserved.</div>
          <div className="footer-legal">
            <Link to="#">Privacy Policy</Link>
            <Link to="#">Terms of Service</Link>
            <Link to="#">Cancellation &amp; Refund</Link>
            <Link to="#">Shipping Policy</Link>
          </div>
          <div className="footer-hq">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1a4 4 0 0 1 4 4c0 3-4 7-4 7S2 8 2 5a4 4 0 0 1 4-4zm0 2.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" fill="currentColor" />
            </svg>
            Patparganj, Delhi, India
          </div>
        </div>
      </footer>}
    </>
  );
}
