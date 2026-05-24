import React from 'react';

export default function SettingsPage() {
  return (
    <div className="cs-page">
      <div className="cs-icon" style={{ background: '#f8fafc', color: '#64748b' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M22 12h-2M2 12h2M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41M12 22v-2M12 2v2"/>
        </svg>
      </div>
      <h1 className="cs-title">Settings</h1>
      <p className="cs-desc">Application preferences, user management, and system configuration. Coming soon.</p>
    </div>
  );
}
