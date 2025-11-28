const express = require('express');
const cors = require('cors');
const { parseProducts } = require('./scraper');
const { generateProposalPDF } = require('./pdf-generator');
const db = require('./db');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Scraper Endpoint
app.post('/api/parse-products', async (req, res) => {
  const { urls } = req.body;
  if (!urls || !Array.isArray(urls)) {
    return res.status(400).json({ error: 'Invalid input. Expected { urls: [...] }' });
  }

  const products = await parseProducts(urls);
  res.json(products);
});

// PDF Generation Endpoint
app.post('/api/generate-pdf', (req, res) => {
  const data = req.body;

  // Basic validation
  if (!data.client_company || !data.products) {
    return res.status(400).send('Missing required fields');
  }

  // Save to DB (Optional for MVP but good for history)
  try {
    const stmt = db.prepare(`
      INSERT INTO proposals (client_company, client_contact, client_email, sales_name, sales_email, intro_message)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const info = stmt.run(
      data.client_company,
      data.client_contact,
      data.client_email,
      data.sales_name,
      data.sales_email,
      data.intro_message
    );
    const proposalId = info.lastInsertRowid;

    const itemStmt = db.prepare(`
      INSERT INTO proposal_items (proposal_id, name, description, price, quantity, image_url)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    for (const p of data.products) {
      itemStmt.run(proposalId, p.name, p.description, p.price, p.quantity, p.image_url);
    }
  } catch (err) {
    console.error("DB Error:", err);
    // Continue generating PDF even if DB fails
  }

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=proposal.pdf');

  generateProposalPDF(data, res);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
