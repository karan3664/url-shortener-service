# 🔗 URL Shortener Service

A production-ready URL shortening service with click tracking, analytics, and link management.

## ✨ Features

✅ **URL Shortening** - Generate short, unique codes for long URLs
✅ **Click Tracking** - Track and monitor clicks on shortened links
✅ **Link Expiration** - Auto-expiring links (30 days default)
✅ **URL Validation** - Validate URLs before shortening
✅ **Analytics** - View statistics and metrics
✅ **RESTful API** - Clean, scalable API design
✅ **CORS Support** - Cross-origin requests enabled

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js  
- **ID Generation**: ShortID
- **Middleware**: CORS

## 📂 Project Structure

```
url-shortener-service/
├── index.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Installation

```bash
npm install
npm start
```

Server runs on `http://localhost:5000`

## 📡 API Endpoints

### 1. Shorten URL
**POST** `/api/shorten`

```bash
curl -X POST http://localhost:5000/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"url":"https://github.com/karan3664"}'
```

**Response:**
```json
{
  "shortUrl": "http://localhost:5000/abc123",
  "code": "abc123"
}
```

### 2. Redirect (Click Tracking)
**GET** `/:code`

```bash
curl http://localhost:5000/abc123
```

Redirects to original URL and increments click count.

### 3. Get URL Details
**GET** `/api/details/:code`

```bash
curl http://localhost:5000/api/details/abc123
```

**Response:**
```json
{
  "code": "abc123",
  "originalUrl": "https://github.com/karan3664",
  "clicks": 5,
  "createdAt": "2026-04-06T12:00:00.000Z",
  "shortUrl": "http://localhost:5000/abc123"
}
```

### 4. Get All URLs (Admin)
**GET** `/api/admin/urls`

```bash
curl http://localhost:5000/api/admin/urls
```

### 5. Get Analytics (Admin)
**GET** `/api/admin/analytics`

```bash
curl http://localhost:5000/api/admin/analytics
```

**Response:**
```json
{
  "totalUrls": 42,
  "totalClicks": 1250,
  "activeUrls": 40
}
```

### 6. Delete URL (Admin)
**DELETE** `/api/admin/delete/:code`

```bash
curl -X DELETE http://localhost:5000/api/admin/delete/abc123
```

## 🎯 Use Cases

- **Marketing**: Track campaign link performance
- **Social Media**: Share long URLs with short codes
- **Analytics**: Monitor traffic patterns
- **API Clients**: Generate shortened endpoints

## ⚡ Performance Features

- In-memory storage for ultra-fast responses
- Link expiration (30 days)
- Click counting
- Real-time analytics

## 🔧 Configuration

Modify in `index.js`:
- **Port**: Change from 5000
- **Expiration**: Adjust link lifetime
- **Storage**: Upgrade to database

## 📊 Sample Usage

```javascript
// Generate short URL
const response = await fetch('http://localhost:5000/api/shorten', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ url: 'https://example.com/very/long/path' })
});
const { shortUrl } = await response.json();
console.log(shortUrl); // http://localhost:5000/abc123

// Track clicks
window.location.href = shortUrl;

// Get stats
const stats = await fetch('http://localhost:5000/api/details/abc123');
const data = await stats.json();
console.log(`Clicks: ${data.clicks}`);
```

## 🚀 Production Deployment

For production, consider:
- Use MongoDB/PostgreSQL instead of in-memory storage
- Implement rate limiting
- Add authentication/authorization
- Use custom domain
- Add caching layer (Redis)
- Implement URL validation service

## 👨‍💻 Author

Karan Brahmaxatriya

## 📄 License

MIT
