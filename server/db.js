const Database = require('better-sqlite3');
const db = new Database('proposals.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS proposals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_company TEXT,
    client_contact TEXT,
    client_email TEXT,
    sales_name TEXT,
    sales_email TEXT,
    intro_message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS proposal_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    proposal_id INTEGER,
    name TEXT,
    description TEXT,
    price REAL,
    quantity INTEGER,
    image_url TEXT,
    FOREIGN KEY(proposal_id) REFERENCES proposals(id)
  );
`);

module.exports = db;
