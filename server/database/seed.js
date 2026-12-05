// Idempotent seed: keyed by project title. Safe to run repeatedly; also repairs old demo URLs and removes exact duplicates.
const db = require('./init');
const demo = [
 ['Payments Gateway Integration','https://github.com/stripe-samples/accept-a-payment','Checkout service with webhooks and retry logic for the client storefront, based on the public Stripe sample.','Pending',null],
 ['Inventory Sync Service','https://github.com/WiseLibs/better-sqlite3','Nightly worker syncing warehouse stock into the client ERP with conflict resolution and a local SQLite cache.','Approved','Clean architecture and solid test coverage. Approved.'],
 ['Customer Portal UI','https://github.com/vitejs/vite','React portal where customers view invoices, tickets and account details, built on a Vite toolchain.','Changes Requested','Please improve error handling and add input validation on the ticket form.'],
 ['Analytics Dashboard','https://github.com/expressjs/express','Interactive KPI dashboard API with CSV export for the operations team, served through Express.','Pending',null]];
const find = db.prepare('SELECT id FROM submissions WHERE project_title=? ORDER BY id LIMIT 1');
const upd = db.prepare('UPDATE submissions SET github_url=? WHERE id=? AND github_url<>?');
const ins = db.prepare('INSERT INTO submissions (project_title,github_url,summary,status,reviewer_feedback,updated_at) VALUES (?,?,?,?,?,?)');
db.transaction(() => {
  for (const [t, u, s, st, fb] of demo) { const r = find.get(t);
    if (r) upd.run(u, r.id, u); else ins.run(t, u, s, st, fb, st === 'Pending' ? null : new Date().toISOString().replace('T', ' ').slice(0, 19)); }
  db.prepare("DELETE FROM submissions WHERE github_url LIKE 'https://github.com/acme-dev/%' AND id NOT IN (SELECT MIN(id) FROM submissions GROUP BY project_title)").run();
  db.prepare('DELETE FROM submissions WHERE id NOT IN (SELECT MIN(id) FROM submissions GROUP BY project_title, github_url)').run();
})();
console.log('Seed complete. Total rows:', db.prepare('SELECT COUNT(*) c FROM submissions').get().c);
