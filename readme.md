# 🚀 Portfolio API

A Node.js + Express backend serving a spectacular portfolio landing page.

## Project Structure

```
portfolio-api/
├── server.js           # Express app entry point
├── package.json
├── .gitignore
├── data/
│   └── projects.js     # Your projects data
├── routes/
│   ├── projects.js     # GET /api/projects
│   └── contact.js      # POST /api/contact
└── public/
    └── index.html      # Frontend landing page
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (auto-restarts on changes)
npm run dev

# Start production server
npm start
```

Server runs at: **http://localhost:3000**

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/projects` | All projects |
| GET | `/api/projects/featured` | Featured projects only |
| GET | `/api/projects/:id` | Single project |
| POST | `/api/contact` | Contact form submission |

### POST /api/contact — Request Body

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "message": "Let's work together!"
}
```

## Customization

1. **Edit your info** — Update `public/index.html` with your name, bio, links
2. **Add projects** — Edit `data/projects.js`
3. **Email integration** — Add Nodemailer or SendGrid in `routes/contact.js`
4. **Deploy** — Works on Railway, Render, or any Node.js host

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express 4
- **Frontend**: Vanilla HTML/CSS/JS (zero dependencies)
- **Dev tool**: Nodemon
