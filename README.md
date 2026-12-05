# InternMatch AI 🎯

> **AI-powered internship discovery and matching platform for students**

![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.111-009688?style=flat&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat&logo=mongodb&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-1.5_Pro-4285F4?style=flat&logo=google&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

---

## ✨ Features

- 🤖 **AI Resume Analysis** — Gemini 1.5 Pro parses your resume and extracts skills, experience, and education
- 🎯 **Smart Matching** — Semantic skill-similarity scoring ranks internships by fit percentage
- 🔍 **Live Scraping** — Apify-powered Google Jobs scraper fetches fresh listings on demand
- 💬 **AI Career Assistant** — Multi-turn chat powered by Gemini for personalized career advice
- 📈 **Learning Roadmap** — Auto-generated skill roadmaps aligned to target roles
- 📌 **Save & Track** — Bookmark internships and track application status
- 🔐 **JWT Auth** — Secure email/password authentication with role-based access
- 🛡️ **Admin Dashboard** — Trigger scrapers, monitor system health, manage listings

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│                   Browser                       │
│          React 18 + TypeScript + Vite           │
│    TanStack Query · React Router v6 · Zustand   │
└──────────────────┬──────────────────────────────┘
                   │ REST / JSON
┌──────────────────▼──────────────────────────────┐
│              FastAPI Backend                    │
│   Python 3.11 · Uvicorn · Pydantic v2           │
│                                                 │
│  ┌────────────┐  ┌────────────┐  ┌───────────┐  │
│  │  Auth API  │  │ Jobs API   │  │  AI API   │  │
│  │  /auth/*   │  │/internship │  │/resume    │  │
│  └────────────┘  │/recommend  │  │/assistant │  │
│                  └────────────┘  └───────────┘  │
│                                                 │
│  ┌────────────────────────────────────────────┐ │
│  │            Service Layer                   │ │
│  │  GeminiService · ApifyScraper · Recommend  │ │
│  └────────────────────────────────────────────┘ │
└──────┬──────────────────────┬───────────────────┘
       │                      │
┌──────▼──────┐     ┌─────────▼────────┐
│  MongoDB    │     │  Google Gemini   │
│   Atlas     │     │   1.5 Pro API    │
│  (Motor)    │     └──────────────────┘
└──────┬──────┘
       │
┌──────▼──────┐
│   Apify     │
│  Scraper    │
│ Google Jobs │
└─────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- Python 3.11+
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Google Gemini API key
- Apify account (optional, for live scraping)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/internmatch-ai.git
cd internmatch-ai
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
pip install -r requirements-dev.txt  # for dev/testing

# Configure environment
cp .env.example .env
# Edit .env with your credentials (see Environment Variables below)

# Start the development server
uvicorn app.main:app --reload --port 8000
```

API will be available at `http://localhost:8000`  
Interactive docs: `http://localhost:8000/docs`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Set VITE_API_URL=http://localhost:8000

# Start development server
npm run dev
```

Frontend will be available at `http://localhost:5173`

---

## 🔑 Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Required |
|---|---|---|
| `GEMINI_API_KEY` | Google Gemini API key | ✅ |
| `GEMINI_MODEL` | Model name (e.g. `gemini-1.5-pro`) | ✅ |
| `MONGODB_URI` | MongoDB Atlas connection string | ✅ |
| `MONGODB_DB_NAME` | Database name | ✅ |
| `JWT_SECRET` | Secret key for JWT signing | ✅ |
| `JWT_ALGORITHM` | Algorithm (default: `HS256`) | ✅ |
| `JWT_ACCESS_TOKEN_EXPIRE_MINUTES` | Token TTL in minutes | ✅ |
| `APIFY_API_TOKEN` | Apify token for job scraping | ⚠️ Optional |
| `FRONTEND_URL` | Frontend origin for CORS | ✅ |
| `DEBUG` | Enable debug mode | ⚠️ |

### Frontend (`frontend/.env.local`)

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend base URL (e.g. `http://localhost:8000`) |

---

## 📖 API Documentation

Once the backend is running, visit:

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### Key Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/register` | Register a new user |
| `POST` | `/auth/login` | Login and get JWT token |
| `GET` | `/auth/me` | Get current user profile |
| `GET` | `/internships` | List internships (paginated) |
| `GET` | `/internships/search` | Search with filters |
| `POST` | `/resume/upload` | Upload and parse resume |
| `GET` | `/recommendations` | Get AI-matched internships |
| `POST` | `/assistant/chat` | Chat with AI career assistant |
| `GET` | `/roadmap` | Get personalized learning roadmap |
| `POST` | `/admin/scrape` | Trigger Apify scraper (admin only) |

---

## 🧪 Running Tests

```bash
cd backend

# Run all tests
make test

# Run with coverage report
pytest tests/ -v --cov=app --cov-report=html

# Run specific test file
pytest tests/test_auth.py -v

# Lint
make lint
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'feat: add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

Please make sure all tests pass and code is linted before submitting a PR.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">Built with ❤️ using FastAPI, React, and Google Gemini</p>
