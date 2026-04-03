# 🩺 AI-Powered Leukemia Detection System

A production-grade MERN stack web application that integrates with a Hugging Face Spaces inference API using YOLO for white blood cell detection and ResNet-50 for leukemia classification.

---

## 🧬 Project Overview

Upload a blood smear image (via file or URL), and the system will:
1. Detect and count white blood cells using YOLO
2. Classify each cell as normal or leukemic using ResNet-50
3. Calculate a leukemia ratio and risk level
4. Store the report in MongoDB tied to your user account
5. Display results with interactive charts and cell gallery

---

## 🛠️ Tech Stack

| Layer      | Technology                                       |
|------------|--------------------------------------------------|
| Frontend   | React 18, Tailwind CSS, Chart.js, React Router v6 |
| Backend    | Node.js, Express 4                               |
| Database   | MongoDB (Mongoose)                               |
| Auth       | JWT (jsonwebtoken + bcryptjs)                    |
| File Upload| Multer + Cloudinary                              |
| AI API     | Hugging Face Spaces (YOLO + ResNet-50)           |
| HTTP       | Axios                                            |

---

## ✅ Prerequisites

- **Node.js 18+** — [Download](https://nodejs.org)
- **MongoDB Atlas** (cloud) or local MongoDB — [Atlas](https://www.mongodb.com/atlas)
- **Cloudinary account** — [Sign up](https://cloudinary.com)
- **Hugging Face Space URL** — Your deployed YOLO+ResNet-50 space

---

## ⚙️ Environment Setup

1. Copy the example env file to the root:
   ```bash
   cp .env.example .env
   ```

2. Fill in each variable in `.env`:

| Variable | Description | Where to get it |
|----------|-------------|-----------------|
| `MONGO_URI` | MongoDB connection string | MongoDB Atlas → Connect → Drivers |
| `JWT_SECRET` | Any long random string | Generate: `openssl rand -hex 32` |
| `PORT` | Server port (default: 5000) | Leave as 5000 |
| `HF_API_URL` | Hugging Face Space endpoint | Your Space URL + `/predict` |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | Cloudinary Console |
| `CLOUDINARY_API_KEY` | Cloudinary API key | Cloudinary Console |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | Cloudinary Console |
| `REACT_APP_API_BASE_URL` | Backend URL for React | `http://localhost:5000` |

---

## 🚀 Installation & Running

```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install

# Run server (from /server directory)
npm run dev

# Run client (from /client directory, new terminal)
npm start
```

- **Backend** runs at: `http://localhost:5000`
- **Frontend** runs at: `http://localhost:3000`

---

## 📡 API Reference

| Method | Endpoint | Auth | Body | Response |
|--------|----------|------|------|----------|
| POST | `/api/auth/register` | ❌ | `{ name, email, password }` | `{ token, user }` |
| POST | `/api/auth/login` | ❌ | `{ email, password }` | `{ token, user }` |
| POST | `/api/analyze` | ✅ | `{ image_url }` or `FormData(image)` | Full report object |
| GET | `/api/reports` | ✅ | `?page=1&limit=10` | `{ reports, totalCount, page, totalPages }` |
| GET | `/api/reports/:id` | ✅ | — | Full report object |
| DELETE | `/api/reports/:id` | ✅ | — | `{ message: 'Report deleted' }` |

---

## 📁 Folder Structure

```
leukemia-detection-app/
├── .env                    ← All secrets
├── .env.example            ← Template
├── .gitignore
├── README.md
├── client/                 ← React frontend
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── public/index.html
│   └── src/
│       ├── App.js          ← Router + protected routes
│       ├── index.css       ← Tailwind imports
│       ├── context/AuthContext.js
│       ├── services/       ← api.js, authService, analyzeService, reportService
│       ├── components/     ← Navbar, charts, uploader, badges, etc.
│       └── pages/          ← Landing, Login, Register, Analyze, Results, History
└── server/                 ← Node.js + Express backend
    ├── package.json
    ├── server.js
    ├── config/             ← db.js, cloudinary.js
    ├── middleware/         ← auth, error, upload
    ├── models/             ← User.js, Report.js
    ├── controllers/        ← auth, analyze, report
    └── routes/             ← authRoutes, analyzeRoutes, reportRoutes
```

---

## 🤖 HF API Contract

**Request** (POST to `HF_API_URL`):
```json
{
  "image_url": "https://res.cloudinary.com/your-cloud/image/upload/..."
}
```

**Response** (expected shape):
```json
{
  "detected": true,
  "total_cells": 12,
  "leukemic_cells": 4,
  "leukemia_ratio": 0.333,
  "cells": [
    {
      "cell_id": 1,
      "label": "leukemic",
      "confidence": 0.94,
      "crop_url": "https://..."
    }
  ]
}
```

The `riskLevel` is computed server-side from `leukemia_ratio`:
- `< 0.1` → **LOW**
- `0.1 – 0.3` → **MODERATE**
- `0.3 – 0.5` → **HIGH**
- `>= 0.5` → **VERY HIGH**

---

## 🔧 Troubleshooting

| Issue | Fix |
|-------|-----|
| MongoDB connection fails | Check `MONGO_URI` in `.env`. Whitelist your IP in Atlas. |
| CORS error | Ensure `cors` middleware allows `http://localhost:3000` in `server.js` |
| HF API timeout | Default timeout is 30s. Increase if your space is slow to cold-start. |
| Cloudinary upload fails | Verify `CLOUDINARY_CLOUD_NAME`, `API_KEY`, and `API_SECRET` are correct. |
| JWT invalid | Ensure `JWT_SECRET` is consistent and not empty. |
| `react-scripts not found` | Run `npm install` inside the `/client` directory. |
