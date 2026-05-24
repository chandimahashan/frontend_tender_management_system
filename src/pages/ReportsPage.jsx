import React from 'react';

export default function ReportsPage() {
  return (
    <div className="cs-page">
      <div className="cs-icon" style={{ background: '#f5f3ff', color: '#8b5cf6' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10"/>
          <line x1="12" y1="20" x2="12" y2="4"/>
          <line x1="6"  y1="20" x2="6"  y2="14"/>
        </svg>
      </div>
      <h1 className="cs-title">Reports &amp; Analytics</h1>
      <p className="cs-desc">Generate tender reports, performance metrics, and export data. Coming soon.</p>
    </div>
  );
}
