#  JobLink API

JobLink is an API for connecting job seekers with recruiters, managing job postings, applications, authentication, profile management, reviews, and admin operations.
This repository implements the backend services using Node.js (Express) and Sequelize.

## Features

- Authentication with JWT and role-based access

- Recruiter and job seeker profiles

- Recruiters can create, update, and delete job postings

- Job seekers can search, apply for, and save jobs

- Application tracking with status transitions (applied, reviewed, accepted, rejected)

- Resume and company logo uploads

- Email notifications for password reset and application updates

- Reviews and ratings for recruiters

- Admin dashboard: users, jobs, and applications management

- OTP verification for password reset and account recovery

## Getting Started
### Requirements

Node.js 18+

PostgreSQL (or compatible database)

## Environment

Create .env based on .env.example with database connection and SMTP settings.

## Install & Run
- npm install  
- npm run dev


Server runs at http://localhost:3000
 by default.

## Authentication

Bearer JWT via
Authorization: Bearer <token> header

Most admin, recruiter, and job seeker endpoints require authentication.

## Key Endpoints
### Auth

- Register: POST /auth/register

- Login: POST /auth/login

- Forgot password (send OTP): POST /auth/forgot-password

- Verify OTP: POST /auth/verify-otp

- Reset password: POST /auth/reset-password

### Recruiters

- Create job: POST /recruiter/jobs

- Get my jobs: GET /recruiter/jobs

- Get applicants for a job: GET /recruiter/jobs/{jobId}/applicants

- Update job: PATCH /recruiter/jobs/{jobId}

- Delete job: DELETE /recruiter/jobs/{jobId}

### Job Seekers

- View all jobs: GET /jobs?search=&location=&type=&page=&limit=

- View job detail: GET /jobs/{jobId}

- Apply for job: POST /jobs/{jobId}/apply

- View my applications: GET /applications/mine

- Withdraw application: PATCH /applications/{appId}/withdraw

### File Uploads

- Uploaded files (resumes, company logos) are stored under
storage/uploads/{userId}

- Public URLs for files are served at
/api/uploads/{userId}/{filename}

- Password reset OTP and application update emails use SMTP if configured.
License

Proprietary — do not distribute without permission.