import { createContext, useContext, useEffect, useState, useCallback } from 'react';
export const ROLES = ['Developer', 'Reviewer'];
const Ctx = createContext(); export const useApp = () => useContext(Ctx);
export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [role, setRoleState] = useState(() => { const r = localStorage.getItem('role'); return ROLES.includes(r) ? r : 'Developer'; });
  const setRole = useCallback((r) => { if (ROLES.includes(r)) setRoleState(r); }, []);
  const [toasts, setToasts] = useState([]);
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('theme', theme); }, [theme]);
  useEffect(() => { localStorage.setItem('role', role); }, [role]);
  const toast = useCallback((message, type = 'success') => { const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]); setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000); }, []);
  return <Ctx.Provider value={{ theme, setTheme, role, setRole, toast }}>{children}
    <div className="toasts" aria-live="polite">{toasts.map((t) => <div key={t.id} className={`toast ${t.type}`}>{t.message}</div>)}</div></Ctx.Provider>;
}
