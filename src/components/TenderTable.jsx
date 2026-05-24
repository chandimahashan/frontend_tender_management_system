import React from 'react';
import StatusBadge from './StatusBadge';
import Button from './Button';
import './TenderTable.css';

export default function TenderTable({ tenders, onEdit, onDelete, loading }) {
  if (loading) {
    return (
      <div className="table-state">
        <div className="spinner" />
        <p>Loading tenders...</p>
      </div>
    );
  }

  if (!tenders.length) {
    return (
      <div className="table-state">
        <p className="empty-msg">No tenders found.</p>
      </div>
    );
  }

  const fmt = (val) =>
    val == null ? '—' : Number(val).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  const fmtDate = (val) =>
    val ? new Date(val).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

  return (
    <div className="table-wrapper">
      <table className="tender-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Tender No</th>
            <th>Title</th>
            <th>Category</th>
            <th>Budget</th>
            <th>Status</th>
            <th>Deadline</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tenders.map((t, idx) => (
            <tr key={t.tenderId} className="table-row">
              <td className="td-center muted">{idx + 1}</td>
              <td className="td-mono">{t.tenderNo}</td>
              <td className="td-title">{t.tenderTitle}</td>
              <td>{t.category ?? '—'}</td>
              <td className="td-right">{fmt(t.budget)}</td>
              <td className="td-center"><StatusBadge status={t.status} /></td>
              <td className="td-center">{fmtDate(t.deadline)}</td>
              <td className="td-center muted">{fmtDate(t.createdDate)}</td>
              <td className="td-actions">
                <Button variant="icon" className="edit"   onClick={() => onEdit(t)}   title="Edit">✏️</Button>
                <Button variant="icon" className="delete" onClick={() => onDelete(t)} title="Delete">🗑️</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="table-footer">Showing {tenders.length} record{tenders.length !== 1 ? 's' : ''}</div>
    </div>
  );
}
