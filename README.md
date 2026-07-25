# JobTrack — Job & Internship Application Tracker

A modern SaaS-style dashboard for tracking job and internship applications, built with React, Vite, and Recharts. Data persists locally in the browser via LocalStorage — no backend required.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Tech stack

- React 18 + Vite
- React Router DOM (client-side routing)
- Lucide React (icons)
- Recharts (charts)
- Browser LocalStorage (persistence, key: `jobtrack_jobs`)

## Project structure

```
src/
├── components/   Sidebar, Navbar, StatCard, JobCard, JobTable, JobModal, EmptyState
├── pages/        Dashboard, Applications, Analytics
├── data/         jobs.js — sample data + LocalStorage helpers
├── App.jsx       Routing + shared state (jobs, modal)
├── App.css       All component and layout styling
└── index.css     CSS variables + global resets
```
