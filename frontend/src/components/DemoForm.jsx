import React, { useState } from 'react';

export default function DemoForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    industry: '',
    deviceCount: ''
  });
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/DemoRequest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.status === 201) {
        setStatus('success');
        setFormData({ firstName: '', lastName: '', email: '', phone: '', company: '', industry: '', deviceCount: '' });
      } else {
        const errorData = await response.json();
        setStatus('error');
        setErrorMessage(errorData.title || 'An error occurred. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Unable to reach the server. Please check your connection.');
    }
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-title">Request a Technical Demo</div>
      <div className="form-subtitle">Our engineering team will respond within 1 business day.</div>

      {status === 'success' && (
        <div className="form-alert form-alert-success">
          Request received! A solutions engineer will contact you shortly.
        </div>
      )}
      {status === 'error' && (
        <div className="form-alert form-alert-error">{errorMessage}</div>
      )}

      <div className="form-row">
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">First Name *</label>
          <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="form-input" placeholder="John" required />
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Last Name *</label>
          <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="form-input" placeholder="Smith" required />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Work Email *</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-input" placeholder="john@company.com" required />
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Phone</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-input" placeholder="+91 98XXX XXXXX" />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Company *</label>
        <input type="text" name="company" value={formData.company} onChange={handleChange} className="form-input" placeholder="Your company name" required />
      </div>

      <div className="form-row">
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Industry *</label>
          <select name="industry" value={formData.industry} onChange={handleChange} className="form-select" required>
            <option value="" disabled>Select industry</option>
            <option>Solar &amp; Renewables</option>
            <option>Oil &amp; Gas</option>
            <option>Manufacturing</option>
            <option>Energy &amp; Utilities</option>
            <option>Water &amp; Wastewater</option>
            <option>Cold Storage &amp; Logistics</option>
            <option>Chemical &amp; Pharma</option>
            <option>Mining &amp; Resources</option>
            <option>Transportation</option>
            <option>Smart Grid</option>
            <option>Other</option>
          </select>
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">Device Count *</label>
          <select name="deviceCount" value={formData.deviceCount} onChange={handleChange} className="form-select" required>
            <option value="" disabled>Estimated count</option>
            <option>1–10 devices</option>
            <option>11–50 devices</option>
            <option>51–200 devices</option>
            <option>200–1,000 devices</option>
            <option>1,000+ devices</option>
          </select>
        </div>
      </div>

      <div style={{ marginTop: '20px' }}>
        <button type="submit" className="btn-orange" style={{ width: '100%' }} disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Processing...' : 'Schedule Technical Demo →'}
        </button>
      </div>
      <div className="form-disclaimer">No commitment required · NDA available on request</div>
    </form>
  );
}
