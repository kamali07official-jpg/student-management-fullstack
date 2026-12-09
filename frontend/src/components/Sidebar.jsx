import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { api } from '../api.js';

export default function Sidebar() {
  const [db, setDb] = useState('checking');
  useEffect(() => {
    api('/health').then(() => setDb('on')).catch(() => setDb('off'));
  }, []);

  return (
    <aside className="side">
      <div className="brand"><i>R</i><span>Campus Roots</span></div>
      <nav className="nav">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/students">Students</NavLink>
      </nav>
      <div className="foot">
        <span className="pill"><i className={'dot ' + db} />{db === 'on' ? 'Database connected' : db === 'off' ? 'Database offline' : 'Checking database'}</span>
      </div>
    </aside>
  );
}
