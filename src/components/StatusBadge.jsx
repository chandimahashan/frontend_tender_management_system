import React from 'react';
import { STATUS_COLORS } from '../api/tenderApi';

export default function StatusBadge({ status }) {
  const colors = STATUS_COLORS[status] ?? { bg: '#f5f5f5', text: '#616161', border: '#e0e0e0' };
  return (
    <span style={{
      background:   colors.bg,
      color:        colors.text,
      border:       `1px solid ${colors.border}`,
      borderRadius: '12px',
      padding:      '2px 10px',
      fontSize:     '0.75rem',
      fontWeight:   600,
      letterSpacing: '0.5px',
      whiteSpace:   'nowrap',
    }}>
      {status}
    </span>
  );
}
