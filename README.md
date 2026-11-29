# Full-Stack Personal Portfolio

A responsive personal portfolio built with React, Vite, Express, and MongoDB. Includes a projects API and a contact form that saves messages to the database.

## Features

- Responsive dark portfolio design with About, Skills, Projects, and Contact sections
- React frontend with mobile navigation
- Express REST API for project listing and details
- MongoDB/Mongoose models for projects and contact messages
- Contact form validation on client and server
- Seed script for example project data
- Frontend fallback project cards while the API is unavailable

## Project structure

```text
portfolio-fullstack/
├── client/                 # React + Vite frontend
│   ├── src/main.jsx
│   ├── src/style.css
│   └── .env.example
├── server/                 # Express backend
│   ├── models/             # MongoDB schemas
│   ├── routes/             # REST endpoints
│   ├── server.js
│   ├── seed.js
│   └── .env.example
└── README.md
```

## Run locally

### 1. Requirements

Install Node.js 18+ and create a free MongoDB Atlas database (or use local MongoDB).

### 2. Configure backend

```bash
cd server
cp .env.example .env
```

Set `MONGODB_URI` in `server/.env` to your database connection string. In MongoDB Atlas, add your current IP under Network Access and create a database user. Keep credentials private.

Install and start:

```bash
npm install
npm run seed       # optional: adds sample projects
npm run dev
```

The API runs at `http://localhost:5000`.

### 3. Configure frontend

In a new terminal:

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API and database status |
| GET | `/api/projects` | List projects (featured first) |
| GET | `/api/projects/:id` | Get one project by MongoDB ID |
| POST | `/api/contact` | Validate and save a contact message |

Example contact request:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "message": "I'd like to discuss a project with you."
}
```

## Personalize before submitting

1. Replace the sample name/intro in `client/src/main.jsx` with your own details.
2. Replace `your.email@example.com` with your email in the hero social link and contact section.
3. Update GitHub and LinkedIn URLs.
4. Replace sample project descriptions, technology tags, and project links. The sample records are inserted by `server/seed.js`.
5. Add a resume PDF link if you have one.

## Deploy

### MongoDB Atlas

Create a cluster and database user. Add the deployed backend IP/network access rule (for Render, the provider may use changing outbound IPs; use the appropriate Atlas access configuration for your deployment). Copy the connection URI.

### Backend — Render

1. Push this project to GitHub.
2. Create a new **Web Service** on Render and select the repository.
3. Set **Root Directory** to `server`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables: `MONGODB_URI` and `CLIENT_URL` (your deployed frontend origin, e.g. `https://your-portfolio.vercel.app`). `PORT` is supplied by Render.

### Frontend — Vercel

1. Import the same repository into Vercel.
2. Set **Root Directory** to `client`.
3. Framework preset: Vite.
4. Add environment variable `VITE_API_URL` with your Render API URL plus `/api`, e.g. `https://your-api.onrender.com/api`.
5. Deploy.

After deployment, test the API health endpoint and send a test message through the contact form. Do not commit `.env` files or database credentials.

## Notes

- Project data is read from MongoDB. If the database is empty or the API is offline, the frontend displays local sample cards.
- Contact messages are stored in MongoDB; this starter does not email notifications. Add an email provider if you want inbox notifications.
- Before production, consider rate limiting, spam protection (such as CAPTCHA), and an admin-authenticated route for editing projects.
