import { useMemo, useState } from 'react'; import { Search, ExternalLink, Eye, ClipboardCheck, Inbox } from 'lucide-react';
import { Badge, fmt } from './ui.jsx';
export default function SubmissionTable({ data, loading, error, onRetry, onView, onReview }) {
  const [q, setQ] = useState(''), [status, setStatus] = useState(''), [sort, setSort] = useState('desc');
  const rows = useMemo(() => data.filter((r) => (!status || r.status === status) && r.project_title.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => (sort === 'desc' ? -1 : 1) * (a.created_at.localeCompare(b.created_at) || a.id - b.id)), [data, q, status, sort]);
  return <section className="card"><div className="toolbar">
    <label className="search"><Search size={16} /><input aria-label="Search by project title" placeholder="Search by title…" value={q} onChange={(e) => setQ(e.target.value)} /></label>
    <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option><option>Pending</option><option>Approved</option><option>Changes Requested</option></select>
    <select aria-label="Sort by date" value={sort} onChange={(e) => setSort(e.target.value)}><option value="desc">Newest first</option><option value="asc">Oldest first</option></select></div>
    {error ? <div className="empty err">{error} <button className="btn" onClick={onRetry}>Retry</button></div>
    : loading ? <div className="skeletons">{[1, 2, 3, 4].map((i) => <div key={i} className="skeleton" />)}</div>
    : !rows.length ? <div className="empty"><Inbox size={32} /><p>No submissions match your filters.</p></div>
    : <div className="table-wrap"><table><thead><tr><th>ID</th><th>Project</th><th>Repository</th><th>Summary</th><th>Submitted</th><th>Status</th><th>Feedback</th><th>Actions</th></tr></thead><tbody>
      {rows.map((r) => <tr key={r.id}><td>#{r.id}</td><td className="strong">{r.project_title}</td>
        <td><a href={r.github_url} target="_blank" rel="noopener noreferrer" className="link">Open <ExternalLink size={13} /></a></td>
        <td className="clip" title={r.summary}>{r.summary}</td><td>{fmt(r.created_at)}</td><td><Badge status={r.status} /></td>
        <td className="clip" title={r.reviewer_feedback || ''}>{r.reviewer_feedback || '—'}</td>
        <td className="actions"><button className="btn sm" onClick={() => onView(r)}><Eye size={14} /> View</button>
          {onReview && <button className="btn sm primary" onClick={() => onReview(r)}><ClipboardCheck size={14} /> Review</button>}</td></tr>)}</tbody></table></div>}</section>;
}
