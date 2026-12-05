const db = require('../database/init');
const STATUSES = ['Pending','Approved','Changes Requested'];
const bad = (res, m, c = 400) => res.status(c).json({ success: false, message: m });
const URL_RE = /^https:\/\/(www\.)?github\.com\/[\w.-]+\/[\w.-]+?(\.git)?\/?$/i;
exports.create = (req, res) => {
  const t = String(req.body.project_title ?? '').trim(), u = String(req.body.github_url ?? '').trim(), s = String(req.body.summary ?? '').trim();
  if (t.length < 3 || t.length > 100 || !/[a-z0-9]/i.test(t)) return bad(res, 'Project title must be 3-100 characters.');
  if (!URL_RE.test(u)) return bad(res, 'Enter a valid GitHub repository URL (https://github.com/owner/repo).');
  if (s.length < 20 || s.length > 500) return bad(res, 'Summary must be 20-500 characters.');
  const r = db.prepare('INSERT INTO submissions (project_title,github_url,summary) VALUES (?,?,?)').run(t, u, s);
  res.status(201).json({ success: true, data: db.prepare('SELECT * FROM submissions WHERE id=?').get(r.lastInsertRowid) });
};
exports.list = (req, res) => {
  const { status, search } = req.query; const w = [], p = [];
  if (status) { if (!STATUSES.includes(status)) return bad(res, 'Invalid status filter.'); w.push('status=?'); p.push(status); }
  if (search) { w.push('project_title LIKE ?'); p.push(`%${String(search).trim()}%`); }
  const sql = `SELECT * FROM submissions ${w.length ? 'WHERE ' + w.join(' AND ') : ''} ORDER BY created_at DESC, id DESC`;
  res.json({ success: true, data: db.prepare(sql).all(...p) });
};
exports.review = (req, res) => {
  const id = Number(req.params.id); if (!Number.isInteger(id) || id < 1) return bad(res, 'Invalid submission ID.');
  const { status } = req.body; const fb = String(req.body.feedback ?? '').trim();
  if (!['Approved','Changes Requested'].includes(status)) return bad(res, 'Status must be Approved or Changes Requested.');
  if (status === 'Changes Requested' && fb.length < 5) return bad(res, 'Feedback is required when requesting changes.');
  if (fb.length > 1000) return bad(res, 'Feedback is too long.');
  const r = db.transaction(() => { const x = db.prepare('UPDATE submissions SET status=?,reviewer_feedback=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').run(status, fb || null, id);
    return x.changes ? db.prepare('SELECT * FROM submissions WHERE id=?').get(id) : null; })();
  if (!r) return bad(res, 'Submission not found.', 404);
  res.json({ success: true, data: r });
};
