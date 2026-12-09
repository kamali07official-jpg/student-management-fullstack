import { useState } from 'react';
import { api } from '../api.js';
import { DEPARTMENTS } from '../utils.js';
import { useToast } from './Toast.jsx';

const EMPTY = { roll_no: '', name: '', email: '', phone: '', department: '', year: '', city: '' };

export default function StudentModal({ student, onClose, onSaved }) {
  const editing = Boolean(student?.id);
  const [form, setForm] = useState(editing ? { ...EMPTY, ...student } : EMPTY);
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    setErrors([]);
    try {
      await api(editing ? `/students/${student.id}` : '/students', { method: editing ? 'PUT' : 'POST', body: JSON.stringify(form) });
      toast(editing ? 'Student updated' : 'Student registered');
      onSaved();
    } catch (err) {
      setErrors(err.details.length ? err.details : [err.message]);
    } finally { setSaving(false); }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <form className="modal" onSubmit={submit} noValidate onClick={(e) => e.stopPropagation()}>
        <h2>{editing ? 'Edit student' : 'Register a student'}</h2>
        {errors.length > 0 && <ul className="errors" role="alert">{errors.map((x) => <li key={x}>{x}</li>)}</ul>}
        <div className="fgrid">
          <div className="field"><label htmlFor="roll_no">Roll number</label><input id="roll_no" value={form.roll_no} onChange={set('roll_no')} placeholder="CS101" /></div>
          <div className="field"><label htmlFor="name">Full name</label><input id="name" value={form.name} onChange={set('name')} placeholder="Priya Sharma" /></div>
          <div className="field"><label htmlFor="email">Email</label><input id="email" type="email" value={form.email} onChange={set('email')} placeholder="priya@example.com" /></div>
          <div className="field"><label htmlFor="phone">Phone (10 digits)</label><input id="phone" inputMode="numeric" maxLength={10} value={form.phone} onChange={set('phone')} placeholder="9876543210" /></div>
          <div className="field"><label htmlFor="department">Department</label>
            <select id="department" value={form.department} onChange={set('department')}>
              <option value="">Choose a department</option>
              {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
            </select></div>
          <div className="field"><label htmlFor="year">Year</label>
            <select id="year" value={form.year} onChange={set('year')}>
              <option value="">Choose a year</option>
              {[1, 2, 3, 4].map((y) => <option key={y} value={y}>Year {y}</option>)}
            </select></div>
          <div className="field full"><label htmlFor="city">City (optional)</label><input id="city" value={form.city || ''} onChange={set('city')} placeholder="Chennai" /></div>
        </div>
        <div className="form-actions">
          <button className="btn" disabled={saving}>{saving ? 'Saving...' : 'Save student'}</button>
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
