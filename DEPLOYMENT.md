# InternMatch AI — Deployment Guide

> This guide walks through deploying InternMatch AI to production using **Render** (backend), **Vercel** (frontend), **MongoDB Atlas** (database), and **Apify** (scraping).

---

## 1. 🗄️ MongoDB Atlas Setup

Your MongoDB Atlas cluster is already provisioned. Verify the following before deploying:

1. Log in to [MongoDB Atlas](https://cloud.mongodb.com)
2. Navigate to **Network Access** → Add IP `0.0.0.0/0` (allow all) for Render's dynamic IPs, or whitelist Render's static IPs if available
3. Under **Database Access**, confirm the user `devendrasagar0988_db_user` has **Read and Write** permissions
4. Copy your connection string from **Connect → Drivers**:
   ```
   mongodb+srv://<username>:<password>@cluster0.iphudy1.mongodb.net/<dbname>?retryWrites=true&w=majority
   ```
5. Create the database `internmatch_ai` (created automatically on first insert)

---

## 2. ⚙️ Backend on Render

### Create a New Web Service

1. Go to [render.com](https://render.com) → **New → Web Service**
2. Connect your GitHub repository
3. Set the **Root Directory** to `backend`

### Build & Start Commands

| Setting | Value |
|---|---|
| **Runtime** | Python 3 |
| **Build Command** | `pip install -r requirements.txt` |
| **Start Command** | `uvicorn app.main:app --host 0.0.0.0 --port $PORT` |

### Environment Variables to Set

Navigate to **Environment** tab on your Render service and add:

| Key | Value |
|---|---|
| `GEMINI_API_KEY` | Your Google Gemini API key |
| `GEMINI_MODEL` | `gemini-1.5-pro` |
| `MONGODB_URI` | Your full MongoDB Atlas connection string |
| `MONGODB_DB_NAME` | `internmatch_ai` |
| `JWT_SECRET` | A long random secret (use `openssl rand -hex 32`) |
| `JWT_ALGORITHM` | `HS256` |
| `JWT_ACCESS_TOKEN_EXPIRE_MINUTES` | `1440` |
| `APIFY_API_TOKEN` | Your Apify API token |
| `FRONTEND_URL` | `https://your-app.vercel.app` |
| `DEBUG` | `False` |

### Post-Deploy

- Your API will be live at: `https://your-service.onrender.com`
- Swagger docs: `https://your-service.onrender.com/docs`
- **Note**: Free tier Render services spin down after inactivity. Upgrade to a paid plan for always-on availability.

---

## 3. 🌐 Frontend on Vercel

### Create a New Project

1. Go to [vercel.com](https://vercel.com) → **New Project**
2. Import your GitHub repository
3. Set the **Root Directory** to `frontend`

### Build Settings

| Setting | Value |
|---|---|
| **Framework Preset** | Vite |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install` |

### Environment Variables

| Key | Value |
|---|---|
| `VITE_API_URL` | `https://your-service.onrender.com` |

### Post-Deploy

- Your app will be live at: `https://your-app.vercel.app`
- Vercel automatically deploys on every push to `main`

---

## 4. 🕷️ Apify Setup

Apify is used to scrape Google Jobs listings on demand.

### Account Setup

1. Sign up at [apify.com](https://apify.com)
2. Navigate to **Account → Integrations → API tokens**
3. Create a new token and copy it → set as `APIFY_API_TOKEN` in Render

### Actor Used

The project uses the **Google Jobs Scraper** actor:
- Actor ID: `surprising-move/google-jobs-scraper`
- Input: `{ "queries": ["software engineering intern India"], "maxItems": 50 }`

### Usage Limits

- Apify free tier includes ~$5 of compute/month
- Each scraping run costs ~$0.01–$0.05 depending on result count
- Trigger scraping from the Admin Dashboard or via `POST /admin/scrape`

---

## 5. ✅ Environment Variable Checklist

Before going live, verify every variable is set correctly:

### Backend (Render)
- [ ] `GEMINI_API_KEY` — valid and has Gemini 1.5 Pro access
- [ ] `GEMINI_MODEL` — set to `gemini-1.5-pro`
- [ ] `MONGODB_URI` — full Atlas connection string with credentials
- [ ] `MONGODB_DB_NAME` — `internmatch_ai`
- [ ] `JWT_SECRET` — long random string (≥32 chars), **not** the dev default
- [ ] `JWT_ALGORITHM` — `HS256`
- [ ] `JWT_ACCESS_TOKEN_EXPIRE_MINUTES` — `1440` (24 hours)
- [ ] `APIFY_API_TOKEN` — valid Apify token
- [ ] `FRONTEND_URL` — exact Vercel URL (no trailing slash)
- [ ] `DEBUG` — `False` in production

### Frontend (Vercel)
- [ ] `VITE_API_URL` — exact Render backend URL (no trailing slash)

---

## 6. 🔄 CI/CD Notes

- Push to `main` → Vercel auto-deploys frontend
- Push to `main` → Render auto-deploys backend (configure in Render dashboard)
- Run `pytest tests/ -v` in CI before merging PRs

---

## 7. 🚨 Common Issues

| Issue | Fix |
|---|---|
| CORS errors in browser | Ensure `FRONTEND_URL` in backend matches your Vercel URL exactly |
| MongoDB connection timeout | Whitelist `0.0.0.0/0` in Atlas Network Access |
| Gemini 429 errors | Check API quota; implement exponential backoff (already in `tenacity`) |
| Render cold start (free tier) | Upgrade to paid plan or use a cron job to ping the service |
| Apify actor not found | Verify actor ID and that your token has correct permissions |
