import { useState } from 'react'; import { Send } from 'lucide-react';
import { createSubmission } from '../../services/api.js'; import { useApp } from '../../context/AppContext.jsx';
const RE = /^https:\/\/(www\.)?github\.com\/[\w.-]+\/[\w.-]+?(\.git)?\/?$/i;
const check = (v) => ({ project_title: v.project_title.trim().length < 3 || v.project_title.trim().length > 100 ? 'Title must be 3-100 characters.' : '',
  github_url: RE.test(v.github_url.trim()) ? '' : 'Use a URL like https://github.com/owner/repo.',
  summary: v.summary.trim().length < 20 || v.summary.trim().length > 500 ? 'Summary must be 20-500 characters.' : '' });
export default function SubmissionForm({ onCreated }) {
  const { toast } = useApp(); const empty = { project_title: '', github_url: '', summary: '' };
  const [v, setV] = useState(empty), [errs, setErrs] = useState({}), [busy, setBusy] = useState(false);
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (errs[k]) setErrs({ ...errs, [k]: '' }); };
  const submit = async (e) => { e.preventDefault(); if (busy) return; const er = check(v); setErrs(er); if (Object.values(er).some(Boolean)) return;
    setBusy(true); try { await createSubmission(v); toast('Submission created and marked Pending.'); setV(empty); onCreated(); } catch (x) { toast(x.message, 'error'); } finally { setBusy(false); } };
  const F = ({ k, label, children }) => <label>{label}{children}{errs[k] && <span className="field-err" role="alert">{errs[k]}</span>}</label>;
  return <form className="card form" onSubmit={submit} noValidate><h3>New submission</h3>
    <F k="project_title" label="Project title"><input value={v.project_title} onChange={set('project_title')} aria-invalid={!!errs.project_title} /></F>
    <F k="github_url" label="GitHub repository URL"><input value={v.github_url} onChange={set('github_url')} placeholder="https://github.com/owner/repo" aria-invalid={!!errs.github_url} /></F>
    <F k="summary" label="Project summary"><textarea rows={4} value={v.summary} onChange={set('summary')} aria-invalid={!!errs.summary} /></F>
    <button className="btn primary" disabled={busy}><Send size={15} /> {busy ? 'Submitting…' : 'Submit deliverable'}</button></form>;
}
