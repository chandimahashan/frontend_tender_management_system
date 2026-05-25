import React, { useEffect, useState } from 'react';
import { CATEGORIES, STATUSES } from '../api/tenderApi';
import Button from './Button';
import Popup  from './Popup';
import './TenderForm.css';

const EMPTY = {
  tenderNo: '', tenderTitle: '', description: '',
  category: '', budget: '', status: 'OPEN', deadline: '',
};

export default function TenderForm({ initial, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(EMPTY);
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initial) {
      setForm({
        tenderNo:     initial.tenderNo    ?? '',
        tenderTitle:  initial.tenderTitle ?? '',
        description:  initial.description ?? '',
        category:     initial.category    ?? '',
        budget:       initial.budget      ?? '',
        status:       initial.status      ?? 'OPEN',
        deadline:     initial.deadline    ? initial.deadline.substring(0, 10) : '',
      });
    } else {
      setForm(EMPTY);
    }
    setFiles([]);
    setErrors({});
  }, [initial]);

  const change = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const errs = {};
    if (!form.tenderNo.trim())    errs.tenderNo    = 'Tender number is required';
    if (!form.tenderTitle.trim()) errs.tenderTitle = 'Title is required';
    if (form.budget && isNaN(Number(form.budget))) errs.budget = 'Must be a number';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({
      ...form,
      budget:   form.budget   ? Number(form.budget)        : null,
      deadline: form.deadline ? form.deadline               : null,
      files,
    });
  };

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const isEdit = !!initial;

  const footer = (
    <>
      <Button variant="ghost" onClick={onCancel}>Cancel</Button>
      <Button variant="primary" type="submit" form="tender-form" loading={loading}>
        {isEdit ? 'Save Changes' : 'Create Tender'}
      </Button>
    </>
  );

  return (
    <Popup open onClose={onCancel} title={isEdit ? 'Edit Tender' : 'New Tender'} footer={footer}>
      <form id="tender-form" className="tender-form" onSubmit={handleSubmit}>
        <div className="form-grid">

          <div className={`form-group ${errors.tenderNo ? 'has-error' : ''}`}>
            <label>Tender No <span className="req">*</span></label>
            <input name="tenderNo" value={form.tenderNo} onChange={change}
                   placeholder="e.g. TND-2026-007" disabled={isEdit} />
            {errors.tenderNo && <span className="error-msg">{errors.tenderNo}</span>}
          </div>

          <div className="form-group">
            <label>Status</label>
            <select name="status" value={form.status} onChange={change}>
              {STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div className={`form-group span-2 ${errors.tenderTitle ? 'has-error' : ''}`}>
            <label>Title <span className="req">*</span></label>
            <input name="tenderTitle" value={form.tenderTitle} onChange={change}
                   placeholder="Tender title" />
            {errors.tenderTitle && <span className="error-msg">{errors.tenderTitle}</span>}
          </div>

          <div className="form-group span-2">
            <label>Description</label>
            <textarea name="description" rows={3} value={form.description} onChange={change}
                      placeholder="Brief description of the tender..." />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select name="category" value={form.category} onChange={change}>
              <option value="">— Select category —</option>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className={`form-group ${errors.budget ? 'has-error' : ''}`}>
            <label>Budget (USD)</label>
            <input name="budget" type="number" min="0" step="0.01"
                   value={form.budget} onChange={change} placeholder="0.00" />
            {errors.budget && <span className="error-msg">{errors.budget}</span>}
          </div>

          <div className="form-group">
            <label>Deadline</label>
            <input name="deadline" type="date" value={form.deadline} onChange={change} />
          </div>

          <div className="form-group span-2">
            <label>Attachments</label>
            <input
              name="attachments"
              type="file"
              accept=".pdf"
              multiple
              onChange={handleFileChange}
            />
            <small>Upload one or more PDF files for the tender.</small>
            {files.length > 0 && <span>{files.length} file(s) selected</span>}
          </div>

        </div>
      </form>
    </Popup>
  );
}
