# Tanura Bakers & Cafe

Full-stack e-commerce foundation for Tanura Bakers & Cafe. This repository currently contains the project scaffolding only: a React storefront and an Express REST API, ready for feature development.

## Tech stack

**Frontend:** React, TypeScript, Vite, Tailwind CSS v4, React Router, Zustand, TanStack Query, Axios, React Hook Form, Zod, Lucide React, Sonner.

**Backend:** Node.js, Express, TypeScript, MongoDB, Mongoose, Zod, bcryptjs, JWT, cookie-parser, CORS, Helmet, express-rate-limit, Cloudinary, Multer, dotenv.

Razorpay and Nodemailer are intentionally not included yet; they will be added in a later phase.

## Prerequisites

- Node.js 20+ and npm
- MongoDB (local instance or MongoDB Atlas connection string)
- Cloudinary account (only needed when image uploads are implemented)

## Installation

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

## Environment variables

Copy the example files and adjust values as needed:

```bash
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
```

On Windows PowerShell:

```powershell
Copy-Item frontend\.env.example frontend\.env
Copy-Item backend\.env.example backend\.env
```

Frontend:

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_API_URL` | `http://localhost:5000/api` | Base URL of the backend API |

Backend:

| Variable | Default | Description |
| --- | --- | --- |
| `NODE_ENV` | `development` | Runtime environment |
| `PORT` | `5000` | API port |
| `MONGODB_URI` | local MongoDB URI | MongoDB connection string |
| `CLIENT_URL` | `http://localhost:5173` | Allowed frontend origin (comma-separated list supported) |
| `JWT_SECRET` | development placeholder | Secret used to sign JWTs; must be 32+ characters in production |
| `JWT_EXPIRES_IN` | `7d` | JWT lifetime |
| `CLOUDINARY_CLOUD_NAME` | empty | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | empty | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | empty | Cloudinary API secret |

In production all backend variables are required and validated on startup. In development the API can start without MongoDB or Cloudinary credentials; it logs a warning and skips those integrations.

## Running locally

Run the two apps in separate terminals:

```bash
# Terminal 1 - API (http://localhost:5000/api)
cd backend
npm run dev

# Terminal 2 - storefront (http://localhost:5173)
cd frontend
npm run dev
```

The home page calls `GET /api/health` and displays the API status, which also verifies the CORS configuration.

## Scripts

Frontend (`cd frontend`):

- `npm run dev` — start Vite dev server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build
- `npm run lint` — run Oxlint

Backend (`cd backend`):

- `npm run dev` — start the API with `tsx watch`
- `npm run build` — compile TypeScript to `dist/`
- `npm start` — run the compiled API
- `npm run typecheck` — type-check without emitting files

## Project structure

```text
tanura_website/
├── frontend/
│   └── src/
│       ├── components/   shared UI components
│       ├── hooks/        reusable React hooks
│       ├── layouts/      page layouts
│       ├── pages/        route pages
│       ├── routes/       route definitions
│       ├── services/     API clients
│       ├── store/        Zustand stores
│       ├── types/        shared TypeScript types
│       └── utils/        helpers
└── backend/
    └── src/
        ├── config/       env, database and Cloudinary configuration
        ├── controllers/  HTTP request handlers
        ├── middleware/   error and other Express middleware
        ├── models/       Mongoose schemas
        ├── routes/       Express routers
        ├── services/     business logic
        ├── types/        shared TypeScript types
        └── utils/        helpers
```

## API health check

`GET http://localhost:5000/api/health`

```json
{
  "success": true,
  "message": "Tanura Bakers & Cafe API is running",
  "data": {
    "status": "ok",
    "uptime": 12.34,
    "timestamp": "2026-01-01T00:00:00.000Z",
    "environment": "development"
  }
}
```
