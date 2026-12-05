import { useState } from 'react';
import { Stats, countBy } from '../components/common/ui.jsx'; import SubmissionTable from '../components/common/SubmissionTable.jsx';
import DetailsModal from '../components/common/DetailsModal.jsx'; import ReviewModal from '../components/common/ReviewModal.jsx'; import SubmissionForm from '../components/common/SubmissionForm.jsx';
import { useSubmissions } from '../hooks.js';
function Page({ welcome, labels, form, canReview }) {
  const { data, loading, error, reload } = useSubmissions(); const [view, setView] = useState(null), [rev, setRev] = useState(null); const c = countBy(data);
  return <>{welcome && <p className="muted lead">{welcome}</p>}
    <Stats items={[[labels[0], c.total, 'blue'], [labels[1], c.pending, 'amber'], [labels[2], c.approved, 'green'], ['Changes Requested', c.changes, 'red']]} />
    {form && <SubmissionForm onCreated={reload} />}
    <SubmissionTable data={data} loading={loading} error={error} onRetry={reload} onView={setView} onReview={canReview ? setRev : null} />
    {view && <DetailsModal s={view} onClose={() => setView(null)} />}{rev && <ReviewModal s={rev} onClose={() => setRev(null)} onDone={reload} />}</>;
}
export const DeveloperDashboard = () => <Page welcome="Submit deliverables and track reviewer feedback in one place." labels={['Total Submissions', 'Pending', 'Approved']} form />;
export const ReviewerDashboard = () => <Page welcome="Review incoming deliverables and keep the pipeline moving." labels={['Total Deliverables', 'Awaiting Review', 'Approved Deliverables']} canReview />;
export const AllSubmissions = () => <Page labels={['Total', 'Pending', 'Approved']} />;
