# Task 4: User REST API (Node.js & Express)

**Program:** SaiKet Systems Full Stack Development Internship

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js (`^4.19.2`)
- **Middleware:** `cors`, `express.json({ limit: "10kb" })`, custom 404 & centralized error handler
- **Environment Config:** `dotenv`
- **Dev Tooling:** `nodemon`

## Endpoints
- `GET /api/health` — Service health check
- `GET /api/users` — List all users (supports `?email=`)
- `GET /api/users/:id` — Fetch a single user by positive integer ID
- `POST /api/users` — Create a user (`name`, `email`, `age`) with duplicate-email check (`409`)
- `PUT /api/users/:id` — Update user fields with validation
- `DELETE /api/users/:id` — Delete a user

## Local Run & Test
```bash
npm install
cp .env.example .env
npm run dev
