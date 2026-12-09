import { colorFor, deptColor, initials } from '../utils.js';

// Looks like a campus ID card
export default function StudentCard({ s, onEdit, onDelete }) {
  return (
    <article className="idcard">
      <div className="strip" style={{ background: deptColor(s.department) }}>
        <span>{s.department}</span><b>Year {s.year}</b>
      </div>
      <div className="idbody">
        <div className="avatar big" style={{ background: colorFor(s.name) }}>{initials(s.name)}</div>
        <h3>{s.name}</h3>
        <p className="roll">{s.roll_no}</p>
        <dl>
          <div><dt>Email</dt><dd>{s.email}</dd></div>
          <div><dt>Phone</dt><dd>{s.phone}</dd></div>
          <div><dt>City</dt><dd>{s.city || 'Not added'}</dd></div>
        </dl>
      </div>
      <div className="idfoot">
        <button className="btn ghost small" onClick={() => onEdit(s)}>Edit</button>
        <button className="btn danger small" onClick={() => onDelete(s)}>Delete</button>
      </div>
    </article>
  );
}
