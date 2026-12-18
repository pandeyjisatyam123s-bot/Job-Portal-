# JobPortal (MERN)

MongoDB + Express + React (Vite) + Node.js

## Features
- JWT authentication with two roles: job seeker and recruiter
- Recruiters: post, edit, close/reopen, delete jobs; view applicants; update application status
- Seekers: search and filter jobs, apply with a resume link, track application status

## Requirements
- Node.js 20+
- MongoDB running locally, or a free MongoDB Atlas cluster

## Run it

### 1. Backend
```bash
cd server
npm install
cp .env.example .env      # Windows: copy .env.example .env
# edit .env: set JWT_SECRET (and MONGO_URI if using Atlas)
npm run dev
```

### 2. Frontend (second terminal)
```bash
cd client
npm install
npm run dev
```
Open http://localhost:5173

## Try it
1. Sign up as a **Recruiter** and post a job
2. Log out, sign up as a **Job seeker**, apply to that job
3. Log in as the recruiter, open Dashboard > Applicants, change the status
4. Log in as the seeker, open My Applications to see the new status

## API
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | Public |
| GET | /api/auth/me | Logged in |
| GET | /api/jobs, /api/jobs/:id | Public |
| GET | /api/jobs/mine | Recruiter |
| POST, PUT, DELETE | /api/jobs, /api/jobs/:id | Recruiter (owner for PUT/DELETE) |
| POST | /api/applications/:jobId | Seeker |
| GET | /api/applications/mine | Seeker |
| GET | /api/applications/job/:jobId | Recruiter (owner) |
| PATCH | /api/applications/:id | Recruiter (owner) |

## Before going live
- The token is stored in localStorage; consider httpOnly cookies
- Add rate limiting on auth routes, email verification and password reset
- In production, serve the client and proxy /api to the server
