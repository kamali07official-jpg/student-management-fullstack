import { Routes, Route, Link } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import { ToastProvider } from './components/Toast.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Students from './pages/Students.jsx';

export default function App() {
  return (
    <ToastProvider>
      <div className="shell">
        <Sidebar />
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="*" element={<div className="empty"><h3>This page does not exist</h3><Link className="btn" to="/">Back to dashboard</Link></div>} />
          </Routes>
        </main>
      </div>
    </ToastProvider>
  );
}
