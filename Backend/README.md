# TATPURUSH Backend

Standalone Express API for quote requests, bulk inquiries, and custom product records. MongoDB Atlas stores submissions across server restarts; SMTP sends alerts to the export desk when configured.

## Local setup

1. Install Node.js 20.19 or newer.
2. From this folder, run `npm ci`.
3. Copy `.env.example` to `.env` and set `MONGODB_URI`.
4. Allow the local machine's IP in MongoDB Atlas Network Access and create a database user with access to `tatpurush_exports`.
5. Run `npm run dev`.

The API listens on port `3001` by default. Configure `Frontend/.env.local` with:

```text
VITE_API_BASE_URL=http://localhost:3001
```

Set `CORS_ORIGINS` to the exact frontend origin(s). Local defaults should include the origin used by the frontend development server.

## API

- `GET /api/health` — database readiness and email configuration status.
- `POST /api/quotes` — persist a quotation request and notify the export desk.
- `POST /api/inquiries` — persist a bulk inquiry and notify the export desk.
- `GET /api/products` — list custom product records.
- `GET /api/products/:id` — retrieve a custom product.
- `POST /api/products` — validate and persist a custom product. Requires `X-Admin-Api-Key`.

Quote and inquiry responses include `notificationSent`. Submissions are retained even if SMTP is missing or delivery fails; in that case the frontend shows a notice so the request is not presented as emailed successfully.

## SMTP

To enable notifications, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM`. `SMTP_TO_EMAIL` defaults to `exports@tatpurushexports.com`. Keep credentials in the hosting provider's secret environment settings, never in source control.

## Render deployment

- Root directory: `Backend`
- Build command: `npm ci --include=dev && npm run build`
- Start command: `npm start`
- Health check path: `/api/health`
- Required environment: `NODE_ENV=production`, `MONGODB_URI`, and `CORS_ORIGINS` containing the exact public frontend origin.
- Set a unique `ADMIN_API_KEY` (at least 32 characters) as a private secret. Catalogue administrators enter this key when adding products; it is sent only in the protected API request and is not stored by the frontend.
- Add the frontend's exact public origin to `CORS_ORIGINS`, without a trailing slash or path.
- Set SMTP values in Render's environment settings to receive quote and inquiry notifications.
- In the frontend service's build environment, set `VITE_API_BASE_URL` to the deployed backend URL (for example, `https://tatpurush-api.onrender.com`).
- Generate a suitable administrator key with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` and save it as a backend secret; enter it into the catalogue manager only when adding products.

Use the MongoDB Atlas connection metrics to monitor current and total connections. The Node driver defaults are retained; pool and timeout overrides should only be introduced after workload and Atlas metrics justify them.
