exports.notFound = (req, res) => res.status(404).json({ success: false, message: 'Route not found.' });
exports.handler = (err, req, res, next) => { console.error(err.message);
  if (err.type === 'entity.parse.failed') return res.status(400).json({ success: false, message: 'Invalid JSON body.' });
  res.status(500).json({ success: false, message: 'Internal server error.' }); };
