import React from 'react';

export default function EmployeePage() {
  return (
    <div className="cs-page">
      <div className="cs-icon" style={{ background: '#ecfdf5', color: '#10b981' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      </div>
      <h1 className="cs-title">Employee Management</h1>
      <p className="cs-desc">Manage staff records, departments, and roles. Coming soon.</p>
    </div>
  );
}
