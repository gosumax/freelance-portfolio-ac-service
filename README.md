# freelance-portfolio-ac-service

Landing page сервиса кондиционеров с React/Vite frontend и Express/SQLite backend.

## Local run

### Backend
```bash
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

### Frontend
```bash
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

## Deploy frontend to Vercel

- Project root: `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Env on Vercel: `VITE_API_URL=https://YOUR-RENDER-BACKEND.onrender.com/api`
- Include `frontend/vercel.json` for SPA rewrites

## Deploy backend to Render

- Service root: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Env on Render: `PORT`, `ADMIN_LOGIN`, `ADMIN_PASSWORD`, `CORS_ALLOWED_ORIGIN`

## Required environment variables

### backend
- `PORT`
- `ADMIN_LOGIN`
- `ADMIN_PASSWORD`
- `CORS_ALLOWED_ORIGIN`

### frontend
- `VITE_API_URL`

## Demo data / seed

```bash
cd backend
npm run seed:demo
```

или коротко:

```bash
npm run demo:reset
```

## Important note about SQLite on free Render

SQLite на бесплатном Render не постоянный. После рестарта, redeploy или spin down demo-данные могут исчезнуть, поэтому после деплоя нужно заново выполнить `npm run seed:demo` в Render Shell.
