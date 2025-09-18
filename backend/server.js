const express = require('express');
const cors = require('cors');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, 'data', 'sales.db');
const db = new sqlite3.Database(dbPath);

// Monthly revenue
app.get('/api/sales/monthly', (req, res) => {
  db.all('SELECT month, revenue FROM monthly_revenue ORDER BY rowid', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Category sales
app.get('/api/sales/categories', (req, res) => {
  db.all('SELECT category, sales FROM category_sales ORDER BY sales DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Top products
app.get('/api/sales/products', (req, res) => {
  db.all('SELECT product, units_sold FROM top_products ORDER BY units_sold DESC LIMIT 10', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Regional sales
app.get('/api/sales/regions', (req, res) => {
  db.all('SELECT region, sales FROM regional_sales ORDER BY sales DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get('/', (req, res) => res.json({ ok: true, msg: 'Sales Analytics Backend' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));
