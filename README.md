# JobConnect — Frontend

<div align="center">

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?style=flat-square&logo=tailwindcss)
![Axios](https://img.shields.io/badge/Axios-1.7-5A29E4?style=flat-square&logo=axios)
![Netlify](https://img.shields.io/badge/Deployed-Netlify-00C7B7?style=flat-square&logo=netlify)

**React frontend for the JobConnect Job Portal**

[Live App](https://jobconnectfe.netlify.app) · [Backend Repo](https://github.com/NaveenParamasivam/jobconnect-backend) · [API Docs / Swagger](https://jobconnect-backend-production-436f.up.railway.app/swagger-ui.html)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Pages & Features](#pages--features)
- [Screenshots](#screenshots)
- [Project Structure](#project-structure)
- [Local Setup](#local-setup)
- [Environment Variables](#environment-variables)
- [Build & Deploy](#build--deploy)

---

## Overview

JobConnect Frontend is a modern React 18 + Vite single-page application for the JobConnect job portal. It supports two user roles — **Job Seekers** and **Employers** — with JWT-based authentication, role-protected routes, and a responsive, animated UI built with Tailwind CSS.

**Key UX features:**
- 3-step registration wizard with live password strength meter
- Show / hide password toggle on all auth forms
- Skeleton loading cards during data fetch
- Live debounced job search (350ms)
- Spring-physics card hover animations
- Ripple effect on every button click
- Form shake animation on login failure
- Toast notifications via Sonner

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18.3 |
| Build Tool | Vite 5.4 |
| Styling | Tailwind CSS 3.4 |
| Routing | React Router v6 |
| HTTP Client | Axios 1.7 (with JWT interceptor) |
| Toast | Sonner 1.5 |
| Icons | Lucide React 0.447 |
| Utilities | clsx 2.1 |
| Fonts | Clash Display + DM Sans (via Fontshare / Google Fonts) |
| Deployment | Netlify |

---

## Pages & Features

### Public Pages

| Page | Route | Description |
|---|---|---|
| Landing / Browse Jobs | `/jobs` | Job grid with live search, keyword + location + category + type filters, skeleton loading |
| Job Detail | `/jobs/:jobId` | Full job info with apply form for logged-in seekers |
| Login | `/login` | Email + password with show/hide toggle, shake on error |
| Register | `/register` | 3-step wizard: role → details → password with strength meter |

### Job Seeker Pages

| Page | Route | Description |
|---|---|---|
| My Applications | `/seeker/applications` | All submitted applications with status badges |

### Employer Pages

| Page | Route | Description |
|---|---|---|
| Dashboard | `/employer/dashboard` | Stats cards, job table with kebab menu actions |
| Post / Edit Job | `/employer/jobs/new` `/employer/jobs/:id/edit` | Job form with validation |
| View Applications | `/employer/jobs/:id/applications` | Applicant list with inline status updater |

---

## Screenshots

### Home Page


![Home Page](screenshots/homepage.gif)

---
### Register Page — 3-Step Wizard


![Register Page](screenshots/register.gif)



---

### Login Page — Show/Hide Password


![Login Page](screenshots/login.gif)



---

### Browse Jobs Page


![Browse Jobs](screenshots/browse-jobs.gif)



---

### Job Detail + Apply


![Job Detail](screenshots/job-detail.gif)



---

### Employer Dashboard


![Employer Dashboard](screenshots/employer-dashboard.gif)



---


### Manage Applications (Employer)


![Manage Applications](screenshots/applications.gif)



---

### My Applications (Seeker)


![My Applications](screenshots/my-applications.gif)



---

## Project Structure

```
jobconnect-frontend/
├── public/
│   └── index.html
├── src/
│   ├── api/
│   │   ├── client.js          # Axios instance with JWT interceptor + 401 redirect
│   │   ├── auth.js            # register, login
│   │   └── jobs.js            # all job + application API calls
│   ├── context/
│   │   └── AuthContext.jsx    # JWT storage, login/logout, role helpers
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.jsx     # Ripple effect on click
│   │   │   ├── Input.jsx      # Focus animations, email checkmark, error slide-in
│   │   │   ├── PasswordInput.jsx  # Show/hide toggle + strength meter
│   │   │   ├── Badge.jsx      # Status color badges
│   │   │   ├── Skeleton.jsx   # Shimmer loading cards
│   │   │   ├── Spinner.jsx
│   │   │   └── EmptyState.jsx
│   │   ├── layout/
│   │   │   ├── Navbar.jsx     # Sticky glass navbar, scroll shadow, dropdown
│   │   │   └── ProtectedRoute.jsx
│   │   └── jobs/
│   │       └── JobCard.jsx    # Spring-physics hover, shimmer line, urgent badge
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── LoginPage.jsx
│   │   │   └── RegisterPage.jsx
│   │   ├── seeker/
│   │   │   ├── JobListPage.jsx
│   │   │   ├── JobDetailPage.jsx
│   │   │   └── MyApplicationsPage.jsx
│   │   └── employer/
│   │       ├── EmployerDashboard.jsx
│   │       ├── JobFormPage.jsx
│   │       └── ApplicationsPage.jsx
│   ├── App.jsx                # Routes + Toaster
│   ├── main.jsx
│   └── index.css              # Tailwind + custom micro-interaction keyframes
├── .env.example
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## Local Setup

### Prerequisites

- Node.js 18 LTS or 20 LTS
- npm 9+

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/NaveenParamasivam/jobconnect-frontend.git
cd jobconnect-frontend

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env
# Edit .env → set VITE_API_BASE_URL

# 4. Start the development server
npm run dev
```

App opens at `http://localhost:3000`

> **Note:** The backend must be running at `http://localhost:8080` for local development. See [Backend Repo →](https://github.com/NaveenParamasivam/jobconnect-backend)

---

## Environment Variables

```env
# .env (copy from .env.example)
VITE_API_BASE_URL=http://localhost:8080/api
```

For production (Netlify), set:
```
VITE_API_BASE_URL=https://jobconnect-backend-production-436f.up.railway.app/api
```

---

## Build & Deploy

### Build for production

```bash
npm run build
# Output in /dist folder
```

### Deployed on Netlify

**Live URL:** [https://jobconnectfe.netlify.app](https://jobconnectfe.netlify.app)

#### Deploy your own instance on Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site → Import from Git**
3. Connect your GitHub repository
4. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Add environment variable: `VITE_API_BASE_URL` → your Railway backend URL
6. Deploy — Netlify auto-deploys on every push to `main`

#### Important: Netlify `_redirects` for React Router

Create `public/_redirects` with:
```
/*  /index.html  200
```
This ensures React Router handles all routes correctly (prevents 404 on page refresh).

---

## Demo Credentials

| Role | Email | Password |
|---|---|---|
| Employer | `naveen1@gmail.com` | `naveen@123` |
| Job Seeker | `naveen@gmail.com` | `naveen@123` |


---

## Related

- ⚙️ **Backend Repository:** [jobconnect-backend](https://github.com/NaveenParamasivam/jobconnect-backend)
- 🚀 **Backend Live API:** [jobconnect-backend-production-436f.up.railway.app](https://jobconnect-backend-production-436f.up.railway.app)
- 📖 **Swagger / API Docs:** [swagger-ui.html](https://jobconnect-backend-production-436f.up.railway.app/swagger-ui.html)

---

<div align="center">
  <sub>Built with React 18 + Vite + Tailwind CSS · Deployed on Netlify</sub>
</div>