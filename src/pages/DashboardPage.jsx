import React from 'react';
import './DashboardPage.css';

const STATS = [
  { label: 'Active Tenders',  value: '24', sub: '+3 this week ',     color: '#3b82f6', bg: '#eff6ff' },
  { label: 'Pending Review',  value: '8',  sub: '2 require action', color: '#f59e0b', bg: '#fffbeb' },
  { label: 'Awarded',         value: '156',sub: '+12 this month',   color: '#10b981', bg: '#ecfdf5' },
  { label: 'Total Employees', value: '48', sub: '3 departments',    color: '#8b5cf6', bg: '#f5f3ff' },
];




const ACTIVITY = [
  { time: '2h ago',  text: 'Tender TN-2024-089 submitted for review' },
  { time: '4h ago',  text: 'Employee J. Doe added to Procurement dept.' },
  { time: '6h ago',  text: 'Report Q4-2024 generated successfully' },
  { time: '1d ago',  text: 'AI analysis completed for bid TN-2024-088' },
  { time: '2d ago',  text: 'Tender TN-2024-088 awarded to Vendor X' },
];

export default function DashboardPage() {
  return (
    <div className="dash-page">

      {/* ── Page header ─────────────────────────────────── */}
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Dashboard</h1>
          <p className="dash-sub">Welcome back, Admin. Here's what's happening today.</p>
        </div>
        <div className="dash-date">
          {new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
        </div>
      </div>

      {/* ── Stat cards ──────────────────────────────────── */}
      <div className="stat-grid">
        {STATS.map(({ label, value, sub, color, bg }) => (
          <div key={label} className="stat-card" style={{ '--c': color, '--bg': bg }}>
            <div className="stat-bar" />
            <div className="stat-val">{value}</div>
            <div className="stat-lbl">{label}</div>
            <div className="stat-sub">{sub}</div>
          </div>
        ))}
      </div>

      {/* ── Bottom panels ───────────────────────────────── */}
      <div className="dash-panels">

        <div className="panel">
          <h2 className="panel-title">Recent Activity</h2>
          <ul className="activity-list">
            {ACTIVITY.map((a, i) => (
              <li key={i} className="activity-item">
                <span className="activity-dot" />
                <span className="activity-text">{a.text}</span>
                <span className="activity-time">{a.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h2 className="panel-title">Quick Actions</h2>
          <div className="quick-grid">
            {[
              { label: 'New Tender',        href: '/tenders',       color: '#3b82f6' },
              { label: 'Add Employee',      href: '/employees',     color: '#10b981' },
              { label: 'Generate Report',   href: '/reports',       color: '#8b5cf6' },
              { label: 'AI Analysis',       href: '/ai-assistant',  color: '#f59e0b' },
            ].map(({ label, href, color }) => (
              <a key={label} href={href} className="qa-btn" style={{ '--qa-c': color }}>
                {label}
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
