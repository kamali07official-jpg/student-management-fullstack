import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api.js';
import { useDebounced } from '../hooks.js';
import { DEPARTMENTS, colorFor, deptColor, initials } from '../utils.js';
import StudentCard from '../components/StudentCard.jsx';
import StudentModal from '../components/StudentModal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import { useToast } from '../components/Toast.jsx';

export default function Students() {
  const [params, setParams] = useSearchParams();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState('');
  const [sort, setSort] = useState('newest');
  const [view, setView] = useState('cards');
  const [modal, setModal] = useState(params.get('add') ? {} : null);
  const [toDelete, setToDelete] = useState(null);
  const search = useDebounced(q);
  const toast = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ q: search, department, year, sort }).toString();
      const r = await api('/students?' + qs);
      setStudents(r.data);
    } catch (e) { toast(e.message, true); }
    finally { setLoading(false); }
  }, [search, department, year, sort, toast]);

  useEffect(() => { load(); }, [load]);

  const closeModal = () => { setModal(null); if (params.get('add')) setParams({}); };
  const saved = () => { closeModal(); load(); };

  async function confirmDelete() {
    try { await api(`/students/${toDelete.id}`, { method: 'DELETE' }); toast('Student deleted'); }
    catch (e) { toast(e.message, true); }
    setToDelete(null);
    load();
  }

  return (
    <>
      <header className="top">
        <div><h1>Students</h1><p>{students.length} {students.length === 1 ? 'student' : 'students'} match your filters.</p></div>
        <button className="btn" onClick={() => setModal({})}>Register student</button>
      </header>

      <div className="tools">
        <input className="search" type="search" placeholder="Search by name, roll number, email or city" aria-label="Search students" value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label="Filter by department" value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option value="">All departments</option>
          {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
        </select>
        <select aria-label="Filter by year" value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="">All years</option>
          {[1, 2, 3, 4].map((y) => <option key={y} value={y}>Year {y}</option>)}
        </select>
        <select aria-label="Sort students" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="name">Name A to Z</option>
          <option value="year">Year</option>
        </select>
        <div className="toggle" role="group" aria-label="Layout">
          <button className={view === 'cards' ? 'on' : ''} onClick={() => setView('cards')}>Cards</button>
          <button className={view === 'table' ? 'on' : ''} onClick={() => setView('table')}>Table</button>
        </div>
      </div>

      {loading && students.length === 0 ? <p className="loading">Loading students...</p> :
        students.length === 0 ? (
          <div className="empty"><h3>No students found</h3><p>Change the filters or register a new student.</p></div>
        ) : view === 'cards' ? (
          <div className="cards">{students.map((s) => <StudentCard key={s.id} s={s} onEdit={setModal} onDelete={setToDelete} />)}</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Student</th><th>Roll no.</th><th>Department</th><th>Year</th><th>Phone</th><th>City</th><th>Actions</th></tr></thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td><div className="who"><span className="avatar" style={{ background: colorFor(s.name) }}>{initials(s.name)}</span><div>{s.name}<small>{s.email}</small></div></div></td>
                    <td>{s.roll_no}</td>
                    <td><span className="tag" style={{ borderColor: deptColor(s.department) }}>{s.department}</span></td>
                    <td>Year {s.year}</td><td>{s.phone}</td><td>{s.city || '-'}</td>
                    <td><div className="actions">
                      <button className="btn ghost small" onClick={() => setModal(s)}>Edit</button>
                      <button className="btn danger small" onClick={() => setToDelete(s)}>Delete</button>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      {modal && <StudentModal student={modal} onClose={closeModal} onSaved={saved} />}
      <ConfirmDialog student={toDelete} onCancel={() => setToDelete(null)} onConfirm={confirmDelete} />
    </>
  );
}
