const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const db = new Database('database.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS proposals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    clientName TEXT,
    content TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Server is running' });
});

app.get('/api/proposals', (req, res) => {
  const stmt = db.prepare('SELECT * FROM proposals');
  const proposals = stmt.all();
  res.json(proposals);
});

app.post('/api/proposals', (req, res) => {
  const { clientName, content } = req.body;
  const stmt = db.prepare('INSERT INTO proposals (clientName, content) VALUES (?, ?)');
  const info = stmt.run(clientName, content);
  res.status(201).json({ id: info.lastInsertRowid, clientName, content });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
