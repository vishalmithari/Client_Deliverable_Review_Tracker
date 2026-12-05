import { Modal, Badge, fmt } from './ui.jsx'; import { ExternalLink } from 'lucide-react';
export default function DetailsModal({ s, onClose }) {
  return <Modal title={s.project_title} onClose={onClose}><dl className="details"><dt>Status</dt><dd><Badge status={s.status} /></dd><dt>Repository</dt>
    <dd><a className="link" href={s.github_url} target="_blank" rel="noopener noreferrer">{s.github_url} <ExternalLink size={13} /></a></dd>
    <dt>Summary</dt><dd>{s.summary}</dd><dt>Submitted</dt><dd>{fmt(s.created_at)}</dd><dt>Last updated</dt><dd>{fmt(s.updated_at)}</dd>
    <dt>Reviewer feedback</dt><dd>{s.reviewer_feedback || 'No feedback yet.'}</dd></dl></Modal>;
}
