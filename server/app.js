const express = require('express'), cors = require('cors'), cfg = require('./config'), e = require('./middleware/errors');
const app = express(); app.use(cors({ origin: cfg.origin })); app.use(express.json({ limit: '50kb' }));
app.use('/api/submissions', require('./routes/submissions')); app.use(e.notFound); app.use(e.handler); module.exports = app;
