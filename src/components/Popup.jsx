import React, { useEffect } from 'react';
import './Popup.css';

/**
 * Shared popup / modal component.
 *
 * Props:
 *   open    – controls visibility
 *   onClose – called when overlay or ✕ is clicked, or Escape pressed
 *   title   – header text
 *   size    – 'sm' | 'md' | 'lg'  (default: 'md')
 *   footer  – React node rendered in the footer bar (usually action buttons)
 *   children – popup body content
 */
export default function Popup({ open, onClose, title, size = 'md', footer, children }) {
  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (e.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className={`popup-box popup-${size}`} onClick={(e) => e.stopPropagation()}>

        <div className="popup-header">
          <h2 className="popup-title">{title}</h2>
          <button className="popup-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="popup-body">{children}</div>

        {footer && <div className="popup-footer">{footer}</div>}

      </div>
    </div>
  );
}
