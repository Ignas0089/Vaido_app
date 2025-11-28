const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const cheerio = require('cheerio');
const axios = require('axios');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
// Using /tmp/database.db as a workaround for read-only filesystem environments if needed,
// but defaulting to local file if writable.
let db;
try {
  db = new Database('database.db');
} catch (e) {
  console.log('Falling back to /tmp/database.db');
  db = new Database('/tmp/database.db');
}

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
  const stmt = db.prepare('SELECT * FROM proposals ORDER BY createdAt DESC');
  const proposals = stmt.all();
  res.json(proposals);
});

app.post('/api/proposals', (req, res) => {
  const { clientName, content } = req.body;
  const stmt = db.prepare('INSERT INTO proposals (clientName, content) VALUES (?, ?)');
  const info = stmt.run(clientName, content);
  res.status(201).json({ id: info.lastInsertRowid, clientName, content });
});

app.post('/api/analyze', async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    // Ensure URL has protocol
    const targetUrl = url.startsWith('http') ? url : `https://${url}`;

    const response = await axios.get(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; ProposalGenerator/1.0;)'
      },
      timeout: 10000
    });

    const html = response.data;
    const $ = cheerio.load(html);

    const title = $('title').text().trim();
    const description = $('meta[name="description"]').attr('content') ||
                        $('meta[property="og:description"]').attr('content') || '';

    // Extract main headings to understand what they do
    const h1 = $('h1').first().text().trim();
    const h2s = $('h2').map((i, el) => $(el).text().trim()).get().slice(0, 3);

    // Generate a simple proposal draft based on findings
    let draft = `Gerb. Kliente,\n\n`;
    draft += `Peržiūrėjome jūsų svetainę (${title}) ir norėtume pateikti pasiūlymą.\n\n`;

    if (description) {
      draft += `Pastebėjome, kad jūsų pagrindinė veikla: ${description}\n\n`;
    } else if (h1) {
      draft += `Matome, kad fokusuojatės į: "${h1}"\n\n`;
    }

    draft += `Remdamiesi jūsų turiniu, siūlome šiuos patobulinimus:\n`;
    draft += `1. Optimizuoti vartotojo patirtį (UX) didinant konversijas.\n`;
    draft += `2. Atnaujinti dizainą, kad jis geriau atspindėtų jūsų prekės ženklą.\n`;
    draft += `3. Įdiegti papildomus automatizavimo sprendimus.\n\n`;

    if (h2s.length > 0) {
      draft += `Taip pat galime padėti paryškinti šias jūsų paslaugas: ${h2s.join(', ')}.\n\n`;
    }

    draft += `Lauksime jūsų atsakymo dėl detalesnio aptarimo.\n\n`;
    draft += `Pagarbiai,\nVaido Pasiūlymai`;

    res.json({ draft });

  } catch (error) {
    console.error('Scraping error:', error.message);
    res.status(500).json({ error: 'Failed to analyze website. Please check the URL and try again.' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
