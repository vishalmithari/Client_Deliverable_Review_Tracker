const r = require('express').Router(); const c = require('../controllers/submissions');
r.post('/', c.create); r.get('/', c.list); r.patch('/:id/review', c.review); module.exports = r;
