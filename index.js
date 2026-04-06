const express = require("express");
const shortid = require("shortid");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory store for URLs
const store = new Map();

// Analytics
const analytics = {
  totalUrls: 0,
  totalClicks: 0
};

// Shorten URL
app.post("/api/shorten", (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  // Validate URL
  try {
    new URL(url);
  } catch {
    return res.status(400).json({ error: "Invalid URL format" });
  }

  const code = shortid.generate();
  const shortUrl = `http://localhost:5000/${code}`;

  store.set(code, {
    url,
    clicks: 0,
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
  });

  analytics.totalUrls++;
  res.json({ shortUrl, code });
});

// Redirect to original URL
app.get("/:code", (req, res) => {
  const data = store.get(req.params.code);

  if (!data) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  if (new Date() > data.expiresAt) {
    store.delete(req.params.code);
    return res.status(410).json({ error: "Link expired" });
  }

  data.clicks++;
  analytics.totalClicks++;
  res.redirect(data.url);
});

// Get URL details
app.get("/api/details/:code", (req, res) => {
  const data = store.get(req.params.code);

  if (!data) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  res.json({
    code: req.params.code,
    originalUrl: data.url,
    clicks: data.clicks,
    createdAt: data.createdAt,
    shortUrl: `http://localhost:5000/${req.params.code}`
  });
});

// Get all URLs (admin)
app.get("/api/admin/urls", (req, res) => {
  const allUrls = [];
  store.forEach((value, key) => {
    allUrls.push({
      code: key,
      ...value
    });
  });
  res.json(allUrls);
});

// Analytics endpoint
app.get("/api/admin/analytics", (req, res) => {
  res.json({
    ...analytics,
    activeUrls: store.size
  });
});

// Delete URL
app.delete("/api/admin/delete/:code", (req, res) => {
  if (store.has(req.params.code)) {
    store.delete(req.params.code);
    res.json({ message: "URL deleted successfully" });
  } else {
    res.status(404).json({ error: "URL not found" });
  }
});

app.listen(5000, () => {
  console.log("✅ URL Shortener running on http://localhost:5000");
});
