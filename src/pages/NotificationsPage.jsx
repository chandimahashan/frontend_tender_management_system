import React from 'react';

export default function NotificationsPage() {
  return (
    <div className="cs-page">
      <div className="cs-icon" style={{ background: '#eff6ff', color: '#3b82f6' }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
      </div>
      <h1 className="cs-title">Notifications</h1>
      <p className="cs-desc">Alerts, deadline reminders, and system notifications. Coming soon.</p>
    </div>
  );
}
