# Deploy: Vercel + Render

## Что деплоить

- Vercel: папка `frontend`
- Render: папка `backend`

## Root Directory

- Frontend Root Directory: `frontend`
- Backend Root Directory: `backend`

## Render backend settings

- Build Command: `npm install`
- Start Command: `npm start`

## Vercel env

- `VITE_API_URL=https://YOUR-RENDER-BACKEND.onrender.com/api`

## Render env

- `PORT=10000`
- `ADMIN_LOGIN=admin`
- `ADMIN_PASSWORD=change-me`
- `CORS_ALLOWED_ORIGIN=https://YOUR-VERCEL-FRONTEND.vercel.app`

Можно указать несколько origins через запятую, если нужен preview domain.

## Порядок деплоя

1. Сначала задеплоить backend на Render
2. Получить backend URL
3. Указать этот URL в `VITE_API_URL` на Vercel
4. Задеплоить frontend на Vercel
5. Обновить `CORS_ALLOWED_ORIGIN` на Render финальным frontend domain

## Какой URL подставить в VITE_API_URL

- `https://YOUR-RENDER-BACKEND.onrender.com/api`

## Как восстановить demo data после деплоя

- Открыть Render Shell в backend service
- Выполнить `npm run seed:demo`

или:

- Выполнить `npm run demo:reset`

## Важно

SQLite на free Render эфемерный. После redeploy/restart/spin down база может сброситься, поэтому demo-данные нужно при необходимости быстро восстанавливать через seed.
