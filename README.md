# AI Career Prep

**Turn a job description and a candidate profile into a focused interview preparation plan.**

AI Career Prep is a full-stack web application that analyzes a role against a candidate's resume or self-description. It generates a structured report with role-fit insights, interview practice questions, skill gaps, and a tailored preparation roadmap. Reports are saved to the user's account so preparation can be revisited later.

> AI-generated content is intended as a preparation aid, not as a hiring decision or a guarantee of interview performance. Candidates should review recommendations and verify technical details.

## Product highlights

- **Role-specific preparation:** combines a job description with resume or self-described experience to tailor the report.
- **Actionable interview practice:** presents technical and behavioral questions alongside interviewer intent and suggested answer guidance.
- **Clear next steps:** highlights potential skill gaps and creates a day-by-day preparation plan.
- **Persistent personal reports:** saves interview plans and scopes report retrieval to the authenticated user.
- **Accessible input options:** accepts a PDF resume (up to 10 MB) or a short self-description.

## How it works

1. Register or log in to access the application.
2. Provide the target job description and either upload a PDF resume or enter a self-description.
3. The backend extracts PDF text when needed and sends the profile and job details to Groq.
4. The model returns a structured report. The backend validates its shape and saves the result in MongoDB.
5. Review the report, explore its sections, and return to it later from recent plans.

### Report contents

| Section | What it provides |
| --- | --- |
| Match score | An estimated profile-to-role fit score |
| Technical questions | Role-relevant practice questions, interviewer intent, and suggested answer guidance |
| Behavioral questions | Behavioral practice questions, interviewer intent, and suggested answer guidance |
| Skill gaps | Potential gaps identified from the supplied profile and job requirements, with severity |
| Preparation roadmap | Daily focus areas and tasks for structured preparation |

## Engineering highlights

- React single-page application with protected routes and feature-based organization.
- Express REST API with authentication and user-scoped report access.
- MongoDB persistence through Mongoose models.
- PDF text extraction using in-memory uploads with a 10 MB limit.
- Structured LLM output constrained by a JSON Schema generated from Zod, then validated before persistence.
- Groq integration using the `openai/gpt-oss-120b` model.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, React Router, Axios, Sass |
| Backend | Node.js, Express, Multer, `pdf-parse`, Zod, Groq SDK |
| Data | MongoDB, Mongoose |
| AI | Groq API, `openai/gpt-oss-120b` |

## Project structure

```text
backend/
  server.js
  src/
    config/              Database connection
    controllers/         Authentication and report workflows
    middlewares/         Authentication and PDF upload handling
    models/              User, blacklist, and report schemas
    routes/              Authentication and interview API
    services/            AI report generation

frontend/
  src/
    features/auth/       Registration, login, and auth state
    features/interview/  Report creation, history, and report views
    approutes.jsx        Client-side routes
```

## Run locally

### Requirements

- Node.js 22.12 or newer and npm.
- A MongoDB database.
- A Groq API key with access to `openai/gpt-oss-120b`.

### 1. Configure and start the backend

Create `backend/.env`:

```dotenv
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
JWT_SECRET=replace-with-a-long-random-secret
GROQ_API_KEY=replace-with-your-groq-api-key
FRONTEND_URL=http://localhost:5173
```

Keep credentials private. Do not commit `.env` files or expose the Groq API key in frontend code.

```sh
cd backend
npm ci
npm start
```

The API listens on `http://localhost:3000` locally and exposes `GET /health`.

### 2. Configure and start the frontend

In a second terminal:

```sh
cd frontend
npm ci
npm run dev
```

Open the Vite URL, normally `http://localhost:5173`. The frontend currently calls the API at `http://localhost:3000`, and the backend CORS configuration currently allows `http://localhost:5173`.

## API reference

Routes are served from `http://localhost:3000`. Authentication is cookie-based; report routes require a signed-in user.

| Method | Route | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register an account |
| `POST` | `/api/auth/login` | Public | Sign in |
| `GET` | `/api/auth/logout` | Authenticated | Sign out |
| `GET` | `/api/auth/get-me` | Authenticated | Return the current user's account details |
| `POST` | `/api/interview/` | Authenticated | Generate and save a report |
| `GET` | `/api/interview/` | Authenticated | List the current user's reports |
| `GET` | `/api/interview/report/:interviewId` | Authenticated | Fetch one of the current user's reports |

For report generation, send multipart form data containing a non-empty `jobDescription` and either a PDF in the `resume` field or a non-empty `selfDescription` field. PDF uploads are limited to 10 MB.

## Useful commands

Run each command from its project directory.

| Directory | Command | Purpose |
| --- | --- | --- |
| `frontend/` | `npm run dev` | Start the Vite development server |
| `frontend/` | `npm run build` | Build the frontend for production |
| `frontend/` | `npm run lint` | Run ESLint |
| `frontend/` | `npm run preview` | Preview the production build |
| `backend/` | `node server.js` | Start the API server |

## Deployment status

The app can be deployed to Render as two services: a Node.js Web Service for the API and a Static Site for the React frontend. Create a MongoDB database that is reachable from Render before deploying.

### Deploy the backend Web Service

Create a Web Service connected to this repository with:

| Setting | Value |
| --- | --- |
| Root Directory | `backend` |
| Build Command | `npm ci` |
| Start Command | `npm start` |
| Health Check Path | `/health` |

Add these environment variables to the backend service:

| Variable | Value |
| --- | --- |
| `MONGO_URI` | Production MongoDB connection string |
| `JWT_SECRET` | A strong, unique secret used to sign authentication tokens |
| `GROQ_API_KEY` | Groq API key |
| `FRONTEND_URL` | Exact HTTPS origin of the frontend Static Site; set after creating it |
| `NODE_ENV` | `production` |

Render provides the `PORT` value. The backend reads it, binds to `0.0.0.0`, and waits for MongoDB to connect before accepting requests. If using MongoDB Atlas, configure its network access list to allow connections from your Render service.

### Deploy the frontend Static Site

Create a Static Site from the same repository with:

| Setting | Value |
| --- | --- |
| Root Directory | `frontend` |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |

Set this environment variable for the Static Site build:

| Variable | Value |
| --- | --- |
| `VITE_API_URL` | Backend Web Service URL, such as `https://your-api.onrender.com` |

In the Static Site's **Redirects/Rewrites** settings, add a rewrite so direct navigation to React Router pages works:

| Source | Destination | Action |
| --- | --- | --- |
| `/*` | `/index.html` | Rewrite |

### Connect and verify

1. Copy the Static Site's HTTPS URL into the backend's `FRONTEND_URL` setting (origin only, without a trailing slash), then redeploy the backend.
2. Deploy or redeploy the Static Site after setting `VITE_API_URL`; Vite embeds this value at build time.
3. Visit `https://your-api.onrender.com/health` and confirm it returns `{"status":"ok"}`.
4. Register, sign in, generate a report, open a saved report, and test logout.
5. Open a report URL directly in a new tab to verify the rewrite.

The backend enables credentialed CORS for `FRONTEND_URL`. In production, the authentication cookie is HTTP-only, secure, and configured for cross-site HTTPS requests. Keep the frontend and backend URLs on HTTPS.