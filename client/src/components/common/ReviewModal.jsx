import { useState } from 'react'; import { CheckCircle2, MessageSquareWarning } from 'lucide-react';
import { Modal, Badge } from './ui.jsx'; import { reviewSubmission } from '../../services/api.js'; import { useApp } from '../../context/AppContext.jsx';
export default function ReviewModal({ s, onClose, onDone }) {
  const { toast } = useApp(); const [mode, setMode] = useState(null), [fb, setFb] = useState(''), [busy, setBusy] = useState(false), [err, setErr] = useState('');
  const submit = async (status) => {
    if (status === 'Changes Requested' && fb.trim().length < 5) return setErr('Please provide meaningful feedback (at least 5 characters).');
    setBusy(true); setErr('');
    try { await reviewSubmission(s.id, { status, feedback: fb }); toast(status === 'Approved' ? 'Deliverable approved.' : 'Changes requested.'); await onDone(); onClose(); }
    catch (e) { setErr(e.message); toast(e.message, 'error'); } finally { setBusy(false); }
  };
  return <Modal title={`Review: ${s.project_title}`} onClose={onClose}>
    <p className="muted">{s.summary}</p><p><a className="link" href={s.github_url} target="_blank" rel="noopener noreferrer">{s.github_url}</a></p>
    <p>Current status: <Badge status={s.status} /></p>{s.reviewer_feedback && <p className="note"><b>Previous feedback:</b> {s.reviewer_feedback}</p>}
    {!mode && <div className="row"><button className="btn success" onClick={() => setMode('Approved')}><CheckCircle2 size={16} /> Approve</button>
      <button className="btn danger" onClick={() => setMode('Changes Requested')}><MessageSquareWarning size={16} /> Request changes</button></div>}
    {mode === 'Approved' && <div><p><b>Confirm approval?</b> This marks the deliverable as Approved.</p>
      <label>Feedback (optional)<textarea value={fb} onChange={(e) => setFb(e.target.value)} rows={3} /></label>
      <div className="row"><button className="btn success" disabled={busy} onClick={() => submit('Approved')}>{busy ? 'Saving…' : 'Yes, approve'}</button><button className="btn" onClick={() => setMode(null)}>Back</button></div></div>}
    {mode === 'Changes Requested' && <div><label>Feedback (required)<textarea value={fb} onChange={(e) => setFb(e.target.value)} rows={4} aria-invalid={!!err} /></label>
      <div className="row"><button className="btn danger" disabled={busy} onClick={() => submit('Changes Requested')}>{busy ? 'Saving…' : 'Send feedback'}</button><button className="btn" onClick={() => setMode(null)}>Back</button></div></div>}
    {err && <p className="field-err" role="alert">{err}</p>}</Modal>;
}
