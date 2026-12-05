const app = require('./app'), { port } = require('./config'); require('./database/init');
app.listen(port, () => console.log(`API running on http://localhost:${port}`));
