import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { useCountUp } from '../hooks.js';
import { PALETTE, colorFor, initials } from '../utils.js';
import Donut from '../components/Donut.jsx';
import { useToast } from '../components/Toast.jsx';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const toast = useToast();
  useEffect(() => {
    api('/stats').then((r) => setStats(r.data)).catch((e) => toast(e.message, true));
  }, [toast]);

  const count = useCountUp(stats?.total || 0);
  if (!stats) return <p className="loading">Loading your campus...</p>;

  const maxYear = Math.max(1, ...stats.byYear.map((y) => y.count));
  const topDept = stats.byDepartment[0];

  return (
    <>
      <header className="top">
        <div><h1>Your campus at a glance</h1><p>Live numbers straight from the MySQL database.</p></div>
        <Link className="btn" to="/students?add=1">Register student</Link>
      </header>

      <section className="hero">
        <div className="count-card">
          <span className="kicker">Students enrolled</span>
          <div className="big">{count}</div>
          <p>{topDept ? `${topDept.department} is the biggest department with ${topDept.count}.` : 'Register your first student to bring this card to life.'}</p>
          <div className="chips">
            <span>{stats.byDepartment.length} departments</span>
            <span>{stats.cities} cities</span>
          </div>
        </div>

        <div className="panel">
          <h2>Where students study</h2>
          <p className="sub">Share of students in each department.</p>
          {stats.total ? (
            <div className="donut-row">
              <Donut data={stats.byDepartment} total={stats.total} />
              <ul className="legend">
                {stats.byDepartment.map((d, i) => (
                  <li key={d.department}><i style={{ background: PALETTE[i % PALETTE.length] }} />{d.department}<b>{d.count}</b></li>
                ))}
              </ul>
            </div>
          ) : <p className="sub">Nothing to chart yet.</p>}
        </div>
      </section>

      <section className="grid2">
        <div className="panel">
          <h2>Students in each year</h2>
          <p className="sub">Taller bar means a bigger batch.</p>
          <div className="years">
            {[1, 2, 3, 4].map((y) => {
              const c = stats.byYear.find((r) => r.year === y)?.count || 0;
              return (
                <div className="col" key={y}>
                  <em>{c}</em>
                  <div className="bar" style={{ height: `${(c / maxYear) * 100}%`, background: PALETTE[(y - 1) % PALETTE.length] }} />
                  <em>Year {y}</em>
                </div>
              );
            })}
          </div>
        </div>

        <div className="panel">
          <h2>Recently joined</h2>
          <p className="sub">The latest five registrations.</p>
          <ul className="recent">
            {stats.recent.length === 0 && <li className="meta">Nobody has joined yet.</li>}
            {stats.recent.map((s) => (
              <li key={s.id}>
                <span className="avatar" style={{ background: colorFor(s.name) }}>{initials(s.name)}</span>
                <div><b>{s.name}</b><div className="meta">{s.roll_no}, {s.department}, Year {s.year}</div></div>
              </li>
            ))}
          </ul>
          <Link className="textlink" to="/students">See all students</Link>
        </div>
      </section>
    </>
  );
}
