# Study Anatomy

Study Anatomy is a MERN-stack web application for exploring anatomical systems, browsing educational content and managing study notes.

## Technology stack

- **React + Vite:** frontend interface
- **Node.js + Express:** backend and REST API
- **MongoDB Atlas:** persistent database
- **Mongoose:** database models, schemas and references

## Prerequisites

- Node.js and npm installed (the project was developed with Node.js 24)
- A MongoDB Atlas database and a connection string with read/write access
- Access to the project repository

## Getting started

Run the following commands from the project root unless stated otherwise. On Windows, use PowerShell or the terminal in VS Code.

### 1. Install dependencies

The frontend and backend have separate dependencies.

```bash
cd server
npm install
cd ../client
npm install
cd ..
```

### 2. Configure the database

Create a file named `.env` inside the `server` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
```

Replace the placeholder with your own MongoDB Atlas connection string. In Atlas, create a database user and allow your IP address under Network Access. Do not commit `.env` or share database credentials. If the current server configuration requires any additional environment variables, add those to `server/.env` as well.

### 3. Seed the database

From the project root:

```bash
cd server
node seeds/seeds.js
```

The seed script inserts or updates the initial anatomical parts and body systems, including their relationships. Run it before using the Explore and Library features for the first time, and again if the seed data changes. It uses upserts to update existing records rather than creating duplicates. It does not need to run every time the app starts.

### 4. Start the backend

In the same `server` terminal:

```bash
node server.js
```

Leave this terminal running. The backend runs at http://localhost:5000. You can check the connection at http://localhost:5000/api/health.

### 5. Start the frontend

Open a second terminal in the project root:

```bash
cd client
npm run dev
```

Open the local URL printed by Vite, normally http://localhost:5173. The Vite development proxy forwards `/api` requests to the backend on port 5000.

## Main features

- **Home:** landing page and navigation to learning content.
- **Explore:** interactive body-system views with selectable anatomical markers.
- **Library:** educational anatomical information.
- **Notes:** create, view, edit and delete study notes stored in MongoDB.
- **About:** information about the project and team.

## Project structure

```text
client/                 React frontend
  src/                  Components, pages and styles
server/                 Express backend
  models/               Mongoose schemas and models
  routes/               API endpoints
  seeds/                Initial anatomical data and seed script
  server.js             Backend entry point
  .env                  Local configuration (not committed)
```

## API overview

| Endpoint | Purpose |
| --- | --- |
| `GET /api/health` | Check server and database connectivity |
| `/api/anatomy` | Anatomical information routes |
| `GET /api/body-systems` | Retrieve body systems and associated anatomical parts |
| `GET /api/notes` | Retrieve study notes |
| `POST /api/notes` | Create a study note |
| `PATCH /api/notes/:id` | Update a study note |
| `DELETE /api/notes/:id` | Delete a study note |

## How the application works

React sends HTTP requests to the Express API. The backend uses Mongoose to read and write documents in MongoDB Atlas and returns JSON responses to the frontend. Body systems reference anatomical parts by ObjectId; Mongoose's `populate()` retrieves the associated part information. React uses state and dynamic rendering to display the returned data.

## Troubleshooting

- **Cannot find module:** run `npm install` in the folder containing the relevant `package.json`.
- **Seed script not found:** run `node seeds/seeds.js` from inside `server`, not from the project root.
- **Database connection fails:** check `server/.env`, the connection string, database user permissions and Atlas Network Access.
- **Explore or Library is empty:** run the seed script against the same database used by the backend.
- **API requests fail:** check that the backend is running on port 5000 and that the Vite proxy is configured.
- **Port already in use:** stop the previous server or Vite process, then restart it.

## Stopping the application

Press `Ctrl+C` in each terminal to stop the frontend and backend servers.
