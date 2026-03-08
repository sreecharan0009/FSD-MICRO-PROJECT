# Job Portal - MERN Stack Application

A full-stack Job Portal built with **MongoDB, Express, React, Node.js (MERN)** and **Redux Toolkit** for state management.

## Features

- **Authentication**: Registration & Login with JWT, role-based access (Job Seeker, Recruiter, Admin)
- **Job Management**: Create, edit, delete, search, and filter job postings
- **Application System**: Apply for jobs with resume upload, track application status
- **Dashboards**: User dashboard, Recruiter dashboard, Admin dashboard

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| State Management | Redux Toolkit |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Authentication | JWT |
| Styling | TailwindCSS |
| API Communication | Axios |
| File Upload | Multer |

## Project Structure

```
FSD-MICRO-PROJECT/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route handlers
│   ├── middlewares/      # Auth, error handling, file upload
│   ├── models/          # Mongoose schemas (User, Job, Application)
│   ├── routes/          # API route definitions
│   ├── uploads/         # Uploaded resumes
│   ├── server.js        # Express server entry point
│   └── .env             # Environment variables
├── frontend/
│   ├── src/
│   │   ├── api/         # Axios instance
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── store/       # Redux store & slices
│   │   ├── App.jsx      # Main app with routing
│   │   └── main.jsx     # Entry point
│   └── index.html
└── README.md
```

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |
| GET | `/api/jobs` | Get all jobs (with search/filter) | No |
| GET | `/api/jobs/:id` | Get job by ID | No |
| POST | `/api/jobs` | Create job | Recruiter |
| PUT | `/api/jobs/:id` | Update job | Recruiter |
| DELETE | `/api/jobs/:id` | Delete job | Recruiter |
| GET | `/api/jobs/recruiter/mine` | Get recruiter's jobs | Recruiter |
| POST | `/api/applications` | Apply for job (with resume) | Job Seeker |
| GET | `/api/applications/user` | Get user's applications | Yes |
| GET | `/api/applications/job/:id` | Get applicants for a job | Recruiter |
| PUT | `/api/applications/:id/status` | Update application status | Recruiter |

## Prerequisites

- **Node.js** (v18 or later)
- **MongoDB** (running locally or a MongoDB Atlas URI)

## Setup & Run

### 1. Backend

```bash
cd backend
npm install
```

Create/edit `.env` file:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/job-portal
JWT_SECRET=your_secure_secret_key
```

Start the backend:
```bash
npm run dev
```

The API will run on `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:3000` and proxy API requests to the backend.

## Database Schemas

### User
- `name` (String, required)
- `email` (String, unique, required)
- `password` (String, hashed, required)
- `role` (jobseeker | recruiter | admin)

### Job
- `title` (String, required)
- `company` (String, required)
- `location` (String, required)
- `description` (String, required)
- `salary` (Number, required)
- `postedBy` (User reference)

### Application
- `user` (User reference)
- `job` (Job reference)
- `resume` (file URL)
- `status` (applied | shortlisted | rejected)
