const express = require("express");
const cors = require("cors");
const { categories, colors, products, settings } = require("./data");

const app = express();
const PORT = 3005;

app.use(cors());
app.use(express.json());

app.get("/api/settings", (req, res) => {
  res.json(settings);
});

app.get("/api/categories", (req, res) => {
  res.json(categories);
});

app.get("/api/colors", (req, res) => {
  res.json(colors);
});

app.get("/api/products", (req, res) => {
  const { categoryId, status, colorId, search, page = 1, limit = 10 } = req.query;
  let filtered = [...products];

  if (categoryId) {
    const catId = parseInt(categoryId);
    filtered = filtered.filter((p) => p.categoryId === catId);
  }
  if (status) {
    filtered = filtered.filter((p) => p.status === status);
  }
  if (colorId) {
    filtered = filtered.filter((p) => p.colorId === colorId);
  }
  if (search && search.trim()) {
    const term = search.trim().toLowerCase();
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(term));
  }

  const total = filtered.length;
  const pageNum = Math.max(1, parseInt(page) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit) || 10));
  const start = (pageNum - 1) * limitNum;
  const data = filtered.slice(start, start + limitNum);

  res.json({ data, total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
