import React from 'react';

export default function ProductCard({ product }) {
  const renderHardwareSvg = (sku) => {
    switch (sku) {
      case 'LOGPRO':
        return (
          <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" style={{display: 'block'}}>
            <rect x="10" y="15" width="100" height="55" rx="4" fill="#D4D4D4"/>
            <rect x="10" y="15" width="100" height="55" rx="4" fill="url(#m1)"/>
            <defs><linearGradient id="m1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#E4E4E4"/><stop offset="100%" stopColor="#B0B0B0"/></linearGradient></defs>
            <rect x="16" y="21" width="2" height="43" rx="1" fill="#C4C4C4"/>
            <rect x="20" y="21" width="2" height="43" rx="1" fill="#C4C4C4"/>
            <rect x="24" y="21" width="2" height="43" rx="1" fill="#C4C4C4"/>
            <rect x="36" y="28" width="72" height="38" rx="3" fill="#C8C8C8"/>
            <rect x="44" y="55" width="14" height="8" rx="1" fill="#333"/>
            <rect x="62" y="55" width="14" height="8" rx="1" fill="#333"/>
            <rect x="80" y="55" width="14" height="8" rx="1" fill="#333"/>
            <circle cx="40" cy="60" r="3" fill="#E8531F"/>
            <circle cx="104" cy="22" r="2" fill="#22C55E"/>
          </svg>
        );
      case 'EZLINK':
        return (
          <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" style={{display: 'block'}}>
            <rect x="35" y="5" width="50" height="70" rx="4" fill="#E0E0E0"/>
            <rect x="35" y="5" width="50" height="70" rx="4" fill="url(#m2)"/>
            <defs><linearGradient id="m2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#EEEEEE"/><stop offset="100%" stopColor="#C0C0C0"/></linearGradient></defs>
            <rect x="42" y="14" width="36" height="36" rx="2" fill="#D0D0D0"/>
            <circle cx="60" cy="32" r="10" fill="none" stroke="#E8531F" strokeWidth="2"/>
            <circle cx="60" cy="32" r="5" fill="none" stroke="#E8531F" strokeWidth="1.5"/>
            <circle cx="60" cy="32" r="2" fill="#E8531F"/>
            <rect x="48" y="58" width="12" height="8" rx="1" fill="#333"/>
            <rect x="64" y="58" width="12" height="8" rx="1" fill="#333"/>
            <rect x="38" y="2" width="4" height="30" rx="2" fill="#999"/>
            <circle cx="40" cy="2" r="3" fill="#777"/>
            <text x="38" y="93" fontSize="8" fill="#E8531F" fontFamily="Inter" fontWeight="600">EZLink</text>
          </svg>
        );
      case 'RTUX':
        return (
          <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" style={{display: 'block'}}>
             <rect x="20" y="10" width="80" height="65" rx="3" fill="#C8C8C8"/>
             <rect x="20" y="10" width="80" height="65" rx="3" fill="url(#m3)"/>
             <defs><linearGradient id="m3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#DCDCDC"/><stop offset="100%" stopColor="#ABABAB"/></linearGradient></defs>
             <rect x="28" y="18" width="64" height="30" rx="2" fill="#1a1a1a"/>
             <rect x="32" y="22" width="56" height="22" rx="1" fill="#111"/>
             <text x="36" y="38" fontSize="9" fill="#22C55E" fontFamily="monospace">RTU-X 3.1.2</text>
             <rect x="28" y="56" width="16" height="10" rx="1" fill="#444"/>
             <rect x="48" y="56" width="16" height="10" rx="1" fill="#444"/>
             <rect x="68" y="56" width="16" height="10" rx="1" fill="#444"/>
             <rect x="88" y="56" width="10" height="10" rx="1" fill="#E8531F"/>
             <circle cx="24" cy="18" r="2" fill="#B0B0B0" stroke="#999" strokeWidth="0.5"/>
             <circle cx="96" cy="18" r="2" fill="#B0B0B0" stroke="#999" strokeWidth="0.5"/>
             <circle cx="24" cy="72" r="2" fill="#B0B0B0" stroke="#999" strokeWidth="0.5"/>
             <circle cx="96" cy="72" r="2" fill="#B0B0B0" stroke="#999" strokeWidth="0.5"/>
          </svg>
        );
      default:
        return <div style={{height: '80px', background: '#e5e5e5', borderRadius: '4px', width: '120px'}}></div>;
    }
  };

  return (
    <div className="hw-card">
      <span className={`hw-badge ${product.badgeClass || 'hw-badge-black'}`}>{product.badgeText || 'Device'}</span>
      <div className="hw-image">
        {renderHardwareSvg(product.skuCode)}
      </div>
      <div className="hw-name">{product.name}</div>
      <div className="hw-subtitle">{product.subtitle}</div>
      <p className="hw-desc" style={{marginBottom: '16px'}}>{product.description}</p>
      
      <details className="specs-accordion">
        <summary>View Technical Specifications</summary>
        <div className="specs-content">
          <ul className="hw-specs" style={{marginBottom: 0}}>
            {product.specs && product.specs.length > 0 ? product.specs.map((spec, idx) => (
              <li key={idx}>{spec}</li>
            )) : <li>Specifications available on datasheet</li>}
          </ul>
        </div>
      </details>

      <a href="#" className="hw-link" style={{marginTop: 'auto'}}>Download Datasheet <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
    </div>
  );
}