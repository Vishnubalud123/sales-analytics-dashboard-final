const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'data', 'sales.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run("DROP TABLE IF EXISTS monthly_revenue");
  db.run("DROP TABLE IF EXISTS category_sales");
  db.run("DROP TABLE IF EXISTS top_products");
  db.run("DROP TABLE IF EXISTS regional_sales");

  db.run("CREATE TABLE monthly_revenue (month TEXT, revenue INTEGER)");
  db.run("CREATE TABLE category_sales (category TEXT, sales INTEGER)");
  db.run("CREATE TABLE top_products (product TEXT, units_sold INTEGER)");
  db.run("CREATE TABLE regional_sales (region TEXT, sales INTEGER)");

  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const monthlyStmt = db.prepare('INSERT INTO monthly_revenue VALUES (?, ?)');
  months.forEach((m,i)=> monthlyStmt.run(m, 50000 + i*5000 + (i*1234)));
  monthlyStmt.finalize();

  const categories = [['Electronics',120000],['Fashion',90000],['Home & Kitchen',70000],['Sports',60000],['Books',40000]];
  const catStmt = db.prepare('INSERT INTO category_sales VALUES (?, ?)');
  categories.forEach(c=> catStmt.run(c[0],c[1]));
  catStmt.finalize();

  const products = [['Smartphone',5000],['Laptop',3000],['Sneakers',2500],['Headphones',2000],['Backpack',1500]];
  const prodStmt = db.prepare('INSERT INTO top_products VALUES (?, ?)');
  products.forEach(p=> prodStmt.run(p[0],p[1]));
  prodStmt.finalize();

  const regions = [['North America',150000],['Europe',130000],['Asia',110000],['South America',80000],['Africa',50000]];
  const regStmt = db.prepare('INSERT INTO regional_sales VALUES (?, ?)');
  regions.forEach(r=> regStmt.run(r[0],r[1]));
  regStmt.finalize();
});

db.close();
console.log('Database seeded (script).');
