import { useEffect, useRef } from 'react'; import { X } from 'lucide-react';
export const Badge = ({ status }) => <span className={`badge ${status.replace(' ', '-').toLowerCase()}`}>{status}</span>;
export const fmt = (d) => d ? new Date(d.replace(' ', 'T') + 'Z').toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
export function Modal({ title, onClose, children }) {
  const ref = useRef(); useEffect(() => { ref.current?.focus(); const k = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  return <div className="overlay" onClick={onClose}><div className="modal" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={ref} onClick={(e) => e.stopPropagation()}>
    <div className="modal-h"><h3>{title}</h3><button className="icon-btn" aria-label="Close dialog" onClick={onClose}><X size={18} /></button></div>{children}</div></div>;
}
export const Stats = ({ items }) => <div className="stats">{items.map(([label, value, cls]) => <div key={label} className={`card stat ${cls}`}><span>{label}</span><strong>{value}</strong></div>)}</div>;
export const countBy = (d) => ({ total: d.length, pending: d.filter((x) => x.status === 'Pending').length, approved: d.filter((x) => x.status === 'Approved').length, changes: d.filter((x) => x.status === 'Changes Requested').length });
