// Integration test: run with a throwaway DB. Usage: npm test
process.env.DB_PATH = './data/test.db'; require('fs').rmSync(require('path').join(__dirname,'data/test.db'),{force:true});
const app = require('./app'); const assert = require('assert');
const s = app.listen(0, async () => { const b = `http://localhost:${s.address().port}/api/submissions`;
 const j = (u, m, body) => fetch(u, { method: m, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) }).then(async r => [r.status, await r.json()]);
 const ok = { project_title: 'Test Project', github_url: 'https://github.com/u/repo', summary: 'A sufficiently long summary text here.' };
 let [c, d] = await j(b, 'POST', ok); assert.equal(c, 201); assert.equal(d.data.status, 'Pending'); const id = d.data.id;
 assert.equal((await j(b, 'POST', { ...ok, project_title: '' }))[0], 400);
 assert.equal((await j(b, 'POST', { ...ok, github_url: 'http://x.com/a' }))[0], 400);
 assert.equal((await j(b, 'GET'))[0], 200); assert.equal((await j(b + '?status=Pending', 'GET'))[1].data.length, 1);
 assert.equal((await j(`${b}/${id}/review`, 'PATCH', { status: 'Changes Requested' }))[0], 400);
 assert.equal((await j(`${b}/${id}/review`, 'PATCH', { status: 'Bogus' }))[0], 400);
 assert.equal((await j(`${b}/999/review`, 'PATCH', { status: 'Approved' }))[0], 404);
 [c, d] = await j(`${b}/${id}/review`, 'PATCH', { status: 'Changes Requested', feedback: 'Improve validation please.' }); assert.equal(d.data.status, 'Changes Requested');
 [c, d] = await j(`${b}/${id}/review`, 'PATCH', { status: 'Approved', feedback: 'Good.' }); assert.equal(d.data.status, 'Approved');
 console.log('All 11 API checks passed'); s.close(); ['','-shm','-wal'].forEach(x=>require('fs').rmSync(require('path').join(__dirname,'data/test.db'+x),{force:true})); process.exit(0); });
