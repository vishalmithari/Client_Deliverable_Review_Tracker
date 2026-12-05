import { NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'; import { LayoutDashboard, ClipboardCheck, List, Sun, Moon, GitPullRequestArrow, Menu } from 'lucide-react'; import { useState } from 'react';
import { useApp, ROLES } from './context/AppContext.jsx'; import { DeveloperDashboard, ReviewerDashboard, AllSubmissions } from './pages/Pages.jsx';
const nav = [['/developer', 'Developer Dashboard', LayoutDashboard], ['/reviewer', 'Reviewer Dashboard', ClipboardCheck], ['/submissions', 'All Submissions', List]];
export default function App() {
  const { theme, setTheme, role, setRole } = useApp(); const [open, setOpen] = useState(false); const loc = useLocation(); const navigate = useNavigate();
  const switchRole = (r) => { setRole(r); navigate(r === 'Reviewer' ? '/reviewer' : '/developer'); setOpen(false); };
  const title = nav.find((n) => loc.pathname.startsWith(n[0]))?.[1] || 'Dashboard';
  return <div className="shell"><aside className={open ? 'side open' : 'side'}><div className="brand"><GitPullRequestArrow size={22} /> <div><b>ReviewTracker</b><small>LaunchEd Global</small></div></div>
    <nav>{nav.map(([to, l, I]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}><I size={17} /> {l}</NavLink>)}</nav>
    <div className="side-foot"><button className="btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />} Theme: {theme}</button>
      <p>Demo role: <b>{role}</b></p></div></aside>
    <div className="main"><header><button className="icon-btn menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}><Menu size={20} /></button>
      <div><small className="muted">Home / {title}</small><h1>{title}</h1></div><div className="top-r">
        <select aria-label="Demo role (not a security boundary)" value={role} onChange={(e) => switchRole(e.target.value)}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select>
        <button className="icon-btn" aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
        <span className="avatar" aria-hidden>{role[0]}</span></div></header>
      <p className="demo-note">Role selector is for demonstration only and is not a security boundary.</p>
      <main><Routes><Route path="/" element={<Navigate to={role === 'Reviewer' ? '/reviewer' : '/developer'} replace />} /><Route path="/developer" element={<DeveloperDashboard />} />
        <Route path="/reviewer" element={<ReviewerDashboard />} /><Route path="/submissions" element={<AllSubmissions />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></main></div></div>;
}
