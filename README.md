# Client Deliverable Review Tracker (LaunchEd Global)
Full-stack app where developers submit GitHub deliverables and reviewers approve them or request changes. React + Vite (JSX) · Express · SQLite (better-sqlite3).

## Problem & objectives
Deliverable links get lost across chat channels. This app centralises submissions, status (Pending / Approved / Changes Requested) and reviewer feedback in one shared database.

## Features
Developer dashboard (live stats, validated submission form, searchable/filterable/sortable table) · Reviewer dashboard (approve with confirmation, request changes with mandatory feedback) · All Submissions page · dark/light theme (saved in localStorage) · demo role switcher · toasts, skeletons, empty/error states, responsive layout.
**The role switcher is for demonstration only and is not a security boundary.**

## Architecture
React → Axios → Express REST API → validation → SQLite. The browser never touches the database.

## Structure
`client/` (Vite app: `src/components/common`, `src/pages`, `src/services/api.js`, `src/context`) · `server/` (`app.js`, `server.js`, `routes/`, `controllers/`, `middleware/`, `database/init.js`, `database/seed.js`, `test.js`)

## Database
```sql
CREATE TABLE submissions (id INTEGER PRIMARY KEY AUTOINCREMENT, project_title TEXT NOT NULL, github_url TEXT NOT NULL, summary TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'Pending', reviewer_feedback TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP, updated_at DATETIME);
```
Created automatically on server start; stored at `server/data/tracker.db`.

## REST API
| Method | Path | Notes |
|---|---|---|
| POST | `/api/submissions` | body `project_title, github_url, summary` → 201 |
| GET | `/api/submissions?status=&search=` | newest first → 200 |
| PATCH | `/api/submissions/:id/review` | body `status` (Approved / Changes Requested), `feedback` (required for Changes Requested) → 200, 400, 404 |

Errors: `{ "success": false, "message": "..." }`

## Setup (Windows, Command Prompt in VS Code)
Requires Node.js 18+ (20/22 recommended).
```
copy .env.example .env
npm run setup
npm run dev
```
Open http://localhost:5173. `npm run setup` installs everything and seeds demo data. The seed is idempotent (keyed by project title), so it never duplicates records; running `npm run seed` on an older database also replaces the broken sample GitHub URLs and removes leftover duplicates. Individual: `npm run server` (API :5000), `npm run client` (UI :5173), `npm run seed`.

## Demo
1. Developer Dashboard → submit a project. 2. Switch role to Reviewer → open Reviewer Dashboard → Review → approve or request changes. 3. Return to Developer Dashboard to see the status and feedback.

## Testing
`npm test` runs 11 API checks against a throwaway database (valid/invalid POST, GET + filter, PATCH approve / changes / missing feedback / bad status / unknown ID).

## Notes
- Demo GitHub links point to real public repositories (Stripe sample, better-sqlite3, Vite, Express) purely as sample data. Private repositories can be submitted, but GitHub will show them as "Page not found" to anyone without access.
- Approving without feedback clears the previous reviewer feedback; the review dialog shows the previous feedback before you decide.
- The role selector (Developer / Reviewer) is a demo switch only, not authentication.

## Troubleshooting
- `better-sqlite3` install fails: use Node LTS, delete `node_modules`, rerun `npm run setup`.
- "Cannot reach the server": make sure `npm run dev` is running and port 5000 is free (change `PORT` in `.env` and the proxy in `client/vite.config.js`).
- Reset data: stop the app, delete `server/data/`, run `npm run seed`.
