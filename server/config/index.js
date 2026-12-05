require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
module.exports = { port: process.env.PORT || 5000, origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  dbPath: require('path').resolve(__dirname, '..', process.env.DB_PATH || './data/tracker.db') };
