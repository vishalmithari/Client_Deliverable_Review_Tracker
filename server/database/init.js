const Database = require('better-sqlite3'); const fs = require('fs'); const path = require('path');
const { dbPath } = require('../config');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
const db = new Database(dbPath); db.pragma('journal_mode = WAL');
db.exec(`CREATE TABLE IF NOT EXISTS submissions (
 id INTEGER PRIMARY KEY AUTOINCREMENT, project_title TEXT NOT NULL, github_url TEXT NOT NULL, summary TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'Pending', reviewer_feedback TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP, updated_at DATETIME)`);
module.exports = db;
