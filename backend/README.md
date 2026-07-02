# Task Tracker - Backend

Express + MongoDB REST API for the Task Tracker application.

## Setup

\`\`\`bash
npm install
cp .env.example .env
# fill in MONGO_URI and CLIENT_URL in .env
npm run dev
\`\`\`

## API Endpoints

| Method | Endpoint          | Description         |
|--------|-------------------|----------------------|
| GET    | /api/tasks        | Get all tasks (supports ?search, ?status, ?priority, ?sortBy) |
| GET    | /api/tasks/:id    | Get a single task    |
| POST   | /api/tasks        | Create a new task    |
| PUT    | /api/tasks/:id    | Update a task        |
| DELETE | /api/tasks/:id    | Delete a task        |

## Deployment (Render)

1. Push this folder to a GitHub repo.
2. Create a new Web Service on Render, point it at the repo.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables from `.env.example` in the Render dashboard.
