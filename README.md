# SANOP GROUP — React + Express

This workspace contains a converted React frontend and an Express backend with secure JWT-based authentication and refresh-token rotation. The backend can optionally use Redis to store hashed refresh tokens for secure session management.

Quick start (local):

1. Install dependencies

```bash
npm install
```

2. Start Redis (optional) and backend via Docker Compose

```bash
docker-compose up -d redis
# then start backend and frontend locally
npm run server
npm run dev
```

3. Open the frontend dev server (Vite):

```
http://localhost:5173
```

Admin credentials (default):

- username: `admin` or `admin@sanopgroup.com`
- password: `Admin@1234`

Security notes:

- In production, set `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` to strong random values.
- Run the app behind HTTPS so cookies set with `secure: true` are enforced.
- For production multi-instance deployments, provide `REDIS_URL` and remove the file-based token store fallback.

Environment variables are in `.env` (do not commit secrets).
