import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { NAV_ROUTES } from '../router/routes';
import './MainLayout.css';

/* ── Inline SVG icon map ─────────────────────────────────────────────────── */
const ICONS = {
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="14" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/>
    </>
  ),
  tenders: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
    </>
  ),
  employees: (
    <>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </>
  ),
  reports: (
    <>
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6"  y1="20" x2="6"  y2="14"/>
    </>
  ),
  ai: (
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  ),
  bell: (
    <>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M22 12h-2M2 12h2M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41M12 22v-2M12 2v2"/>
    </>
  ),
  menu: (
    <>
      <line x1="3"  y1="6"  x2="21" y2="6"/>
      <line x1="3"  y1="12" x2="21" y2="12"/>
      <line x1="3"  y1="18" x2="21" y2="18"/>
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </>
  ),
  chevron: <polyline points="6 9 12 15 18 9"/>,
  user: (
    <>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </>
  ),
  logout: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/>
      <line x1="21" y1="12" x2="9" y2="12"/>
    </>
  ),
};

function Ico({ k, size = 18 }) {
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[k]}
    </svg>
  );
}

/* ── Layout ──────────────────────────────────────────────────────────────── */
export default function MainLayout() {
  const [collapsed,  setCollapsed]  = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userOpen,   setUserOpen]   = useState(false);
  const location = useLocation();
  const userRef  = useRef(null);

  /* close sidebar on route change (mobile) */
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  /* close user dropdown on outside click */
  useEffect(() => {
    const fn = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const onToggle = () => {
    if (window.innerWidth <= 768) setMobileOpen(v => !v);
    else setCollapsed(v => !v);
  };

  const sidebarCls = ['sidebar', collapsed && 'collapsed', mobileOpen && 'mobile-open']
    .filter(Boolean).join(' ');
  const mainCls = ['layout-main', collapsed && 'sb-collapsed'].filter(Boolean).join(' ');

  return (
    <div className="layout">

      {/* ── Topbar ──────────────────────────────────────────────────────── */}
      <header className="topbar">
        <button className="tb-icon-btn" onClick={onToggle} aria-label="Toggle sidebar">
          <Ico k="menu" size={20} />
        </button>

        <div className="tb-brand">
          <div className="brand-mark">TP</div>
          <span className="brand-name">TenderPro</span>
        </div>

        <div className="tb-search">
          <span className="search-ico"><Ico k="search" size={16} /></span>
          <input type="search" className="search-inp" placeholder="Search anything..." />
        </div>

        <div className="tb-right">
          {/* Notification bell */}
          <NavLink to="/notifications" className="tb-icon-btn notif-btn" aria-label="Notifications">
            <Ico k="bell" size={20} />
            <span className="notif-dot">3</span>
          </NavLink>

          {/* User menu */}
          <div className="user-wrap" ref={userRef}>
            <button
              className="user-avatar-btn"
              onClick={() => setUserOpen(v => !v)}
              aria-label="User menu"
            >
              <span className="avatar-circle">AD</span>
              <span className={`avatar-chev${userOpen ? ' open' : ''}`}>
                <Ico k="chevron" size={14} />
              </span>
            </button>

            {userOpen && (
              <div className="user-dropdown" role="menu">
                <div className="ud-header">
                  <div className="ud-avatar">AD</div>
                  <div className="ud-info">
                    <span className="ud-name">Admin User</span>
                    <span className="ud-email">admin@tenderpro.com</span>
                  </div>
                </div>
                <div className="ud-divider" />
                <button className="ud-item" role="menuitem">
                  <Ico k="user" size={15} /> Profile
                </button>
                <button className="ud-item" role="menuitem">
                  <Ico k="settings" size={15} /> Account Settings
                </button>
                <div className="ud-divider" />
                <button className="ud-item ud-danger" role="menuitem">
                  <Ico k="logout" size={15} /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ── Body ────────────────────────────────────────────────────────── */}
      <div className="layout-body">

        {/* Mobile overlay backdrop */}
        {mobileOpen && (
          <div className="sb-backdrop" onClick={() => setMobileOpen(false)} aria-hidden="true" />
        )}

        {/* ── Sidebar ─────────────────────────────────────────────────── */}
        <aside className={sidebarCls}>
          <nav className="sb-nav" aria-label="Main navigation">
            {NAV_ROUTES.map(({ path, label, iconKey, badge, end, section }) => (
              <React.Fragment key={path}>
                {section && (
                  <div className="sb-section" aria-hidden="true">
                    <span className="sb-section-label">{section}</span>
                  </div>
                )}
                <NavLink
                  to={path}
                  end={end}
                  title={collapsed ? label : undefined}
                  className={({ isActive }) =>
                    ['sb-item', isActive && 'active'].filter(Boolean).join(' ')
                  }
                >
                  <span className="sb-icon"><Ico k={iconKey} size={18} /></span>
                  <span className="sb-label">{label}</span>
                  {badge > 0 && <span className="sb-badge">{badge}</span>}
                </NavLink>
              </React.Fragment>
            ))}
          </nav>

          <div className="sb-footer">
            <span className="sb-version">v1.0.0</span>
          </div>
        </aside>

        {/* ── Main content ────────────────────────────────────────────── */}
        <main className={mainCls}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
