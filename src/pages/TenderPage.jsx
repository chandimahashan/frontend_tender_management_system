import React, { useCallback, useEffect, useState } from 'react';
import { tenderApi, STATUSES } from '../api/tenderApi';
import TenderTable from '../components/TenderTable';
import TenderForm  from '../components/TenderForm';
import Button      from '../components/Button';
import Popup       from '../components/Popup';
import './TenderPage.css';

export default function TenderPage() {
  const [tenders,     setTenders]     = useState([]);
  const [loading,     setLoading]     = useState(false);
  const [saving,      setSaving]      = useState(false);
  const [error,       setError]       = useState(null);
  const [showForm,    setShowForm]    = useState(false);
  const [editTarget,  setEditTarget]  = useState(null);
  const [deleteModal, setDeleteModal] = useState(null);

  // Search filters — match the DB columns
  const [filterStatus,   setFilterStatus]   = useState('');
  const [filterKeyword,  setFilterKeyword]  = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (filterStatus)   params.status   = filterStatus;
      if (filterKeyword)  params.keyword  = filterKeyword;
      if (filterCategory) params.category = filterCategory;

      const hasFilter = Object.keys(params).length > 0;
      const res = hasFilter
        ? await tenderApi.search(params)
        : await tenderApi.getAll();
      setTenders(res.data);
    } catch (err) {
      setError(err.response?.data?.error ?? 'Failed to load tenders. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, [filterStatus, filterKeyword, filterCategory]);

  useEffect(() => { load(); }, [load]);

  const handleCreate = async (data) => {
    setSaving(true);
    try {
      const { files, ...payload } = data;
      const response = await tenderApi.create(payload);
      const tender = response.data;
      if (files?.length > 0) {
        await tenderApi.uploadAttachments(tender.tenderId, files);
      }
      setShowForm(false);
      load();
    } catch (err) {
      alert(err.response?.data?.error ?? 'Failed to create tender');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (data) => {
    setSaving(true);
    try {
      const { files, ...payload } = data;
      await tenderApi.update(editTarget.tenderId, payload);
      if (files?.length > 0) {
        await tenderApi.uploadAttachments(editTarget.tenderId, files);
      }
      setEditTarget(null);
      load();
    } catch (err) {
      alert(err.response?.data?.error ?? 'Failed to update tender');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteModal) return;
    try {
      await tenderApi.remove(deleteModal.tenderId);
      setDeleteModal(null);
      load();
    } catch (err) {
      alert(err.response?.data?.error ?? 'Failed to delete tender');
    }
  };

  const statusCount = (s) => tenders.filter(t => t.status === s).length;

  return (
    <div className="tender-page">

      {/* Summary cards */}
      <div className="summary-cards">
        {STATUSES.map(s => (
          <div key={s} className={`summary-card status-${s.toLowerCase()}`}>
            <span className="card-count">{statusCount(s)}</span>
            <span className="card-label">{s}</span>
          </div>
        ))}
        <div className="summary-card status-total">
          <span className="card-count">{tenders.length}</span>
          <span className="card-label">TOTAL</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="page-toolbar">
        <div className="filters">
          <input
            className="filter-input"
            placeholder="Search title..."
            value={filterKeyword}
            onChange={e => setFilterKeyword(e.target.value)}
          />
          <select className="filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">All Statuses</option>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <Button variant="ghost" size="sm" onClick={() => { setFilterStatus(''); setFilterKeyword(''); setFilterCategory(''); }}>
            Reset
          </Button>
        </div>
        <Button variant="primary" onClick={() => setShowForm(true)}>+ New Tender</Button>
      </div>

      {/* Error banner */}
      {error && <div className="error-banner">{error}</div>}

      {/* Table */}
      <TenderTable
        tenders={tenders}
        loading={loading}
        onEdit={t  => setEditTarget(t)}
        onDelete={t => setDeleteModal(t)}
      />

      {/* Create modal */}
      {showForm && (
        <TenderForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
          loading={saving}
        />
      )}

      {/* Edit modal */}
      {editTarget && (
        <TenderForm
          initial={editTarget}
          onSubmit={handleUpdate}
          onCancel={() => setEditTarget(null)}
          loading={saving}
        />
      )}

      {/* Delete confirm */}
      <Popup
        open={!!deleteModal}
        onClose={() => setDeleteModal(null)}
        title="Delete Tender"
        size="sm"
        footer={
          <>
            <Button variant="ghost"  onClick={() => setDeleteModal(null)}>Cancel</Button>
            <Button variant="danger" onClick={handleDelete}>Delete</Button>
          </>
        }
      >
        <p className="confirm-msg">
          Are you sure you want to delete <strong>{deleteModal?.tenderNo}</strong>?<br />
          This action cannot be undone.
        </p>
      </Popup>

    </div>
  );
}
