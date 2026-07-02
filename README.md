# Task Tracker

A full-stack task management web application built with the MERN stack (MongoDB, Express, React, Node.js) and Tailwind CSS.

## Tech Stack

**Frontend:** React (Vite), Tailwind CSS, React Router, React Hook Form, React Toastify, Axios, Lucide Icons, date-fns

**Backend:** Node.js, Express.js, MongoDB, Mongoose

## Features

- Create, read, update, and delete tasks
- Search tasks by title
- Filter by status and priority
- Sort by due date
- Dark mode
- Responsive layout (mobile, tablet, desktop)
- Toast notifications for every action
- Loading and empty states
- Client-side and server-side validation
- Centralized backend error handling

## Task Model

| Field       | Type   | Notes                                  |
|-------------|--------|-----------------------------------------|
| title       | String | required, max 100 chars                 |
| description | String | optional, max 1000 chars                |
| priority    | String | Low / Medium / High (default: Medium)   |
| status      | String | Pending / In Progress / Completed       |
| dueDate     | Date   | optional                                |
| createdAt   | Date   | auto-generated                          |
| updatedAt   | Date   | auto-generated                          |

## Folder Structure

```
task-tracker/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/    # Reusable UI (TaskCard, TaskModal, FilterBar, etc.)
    │   ├── pages/          # Dashboard
    │   ├── services/       # Axios instance + task API calls
    │   ├── context/        # TaskContext, ThemeContext
    │   ├── hooks/
    │   ├── utils/          # constants, date formatting
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── tailwind.config.js
    ├── vite.config.js
    ├── package.json
    └── .env.example
```

## API Documentation

Base URL: `/api/tasks`

| Method | Endpoint | Description | Body |
|--------|----------|--------------|------|
| GET | `/api/tasks` | List tasks. Query params: `search`, `status`, `priority`, `sortBy` (`dueDateAsc` \| `dueDateDesc`) | — |
| GET | `/api/tasks/:id` | Get a single task | — |
| POST | `/api/tasks` | Create a task | `{ title, description, priority, status, dueDate }` |
| PUT | `/api/tasks/:id` | Update a task | any subset of task fields |
| DELETE | `/api/tasks/:id` | Delete a task | — |

**Response shape:**
```json
{
  "success": true,
  "data": { "...task fields" }
}
```

**Error shape:**
```json
{
  "success": false,
  "message": "Task not found with id: 64f..."
}
```

## Installation

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env: set MONGO_URI to your MongoDB Atlas connection string
npm run dev
```
Server runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env if your backend runs on a different URL
npm run dev
```
App runs on `http://localhost:5173`.

## Deployment

### Backend → Render

1. Push the `backend/` folder to a GitHub repository.
2. On Render: **New → Web Service**, connect the repo.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables (`MONGO_URI`, `CLIENT_URL`, `NODE_ENV=production`) in the Render dashboard.
6. Note the deployed URL (e.g. `https://task-tracker-api.onrender.com`).

### Frontend → Vercel

1. Push the `frontend/` folder to a GitHub repository (or the same repo, different root directory).
2. On Vercel: **Add New → Project**, import the repo, set root directory to `frontend`.
3. Framework preset: Vite.
4. Add environment variable `VITE_API_BASE_URL` = your Render backend URL + `/api` (e.g. `https://task-tracker-api.onrender.com/api`).
5. Deploy.

### Database → MongoDB Atlas

1. Create a free cluster on MongoDB Atlas.
2. Create a database user and whitelist all IPs (`0.0.0.0/0`) for Render access.
3. Copy the connection string into `MONGO_URI` in your backend `.env` / Render environment variables.

## Environment Variables

**backend/.env**
```
PORT=5000
MONGO_URI=your-mongodb-atlas-connection-string
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

**frontend/.env**
```
VITE_API_BASE_URL=http://localhost:5000/api
```
