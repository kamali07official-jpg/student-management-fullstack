# Campus Roots - Full Stack Student Management System

React.js + Node.js + Express.js + MySQL. Register, view, edit, delete, search, filter and sort students, with a live dashboard.

## Project structure
```
backend/   Express API + MySQL (config, controllers, routes, database/schema.sql)
frontend/  React app built with Vite (pages, components, styles)
```

## Run locally
1. Start MySQL.
2. Backend:
   ```
   cd backend
   cp .env.example .env      # put your MySQL password in .env
   npm install
   npm start                 # http://localhost:5000  (database + table are created automatically)
   ```
3. Frontend (new terminal):
   ```
   cd frontend
   npm install
   npm run dev               # http://localhost:5173
   ```
Optional: run `backend/database/schema.sql` in MySQL to add 4 sample students.

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Server and database check |
| GET | /api/stats | Dashboard numbers |
| POST | /api/students | Register |
| GET | /api/students?q=&department=&year=&sort= | List, search, filter, sort |
| GET | /api/students/:id | One student |
| PUT | /api/students/:id | Update |
| DELETE | /api/students/:id | Delete |

## Deploy (live demo link)
The Express server also serves the built React app, so one deployment gives one live link.

1. Create a cloud MySQL database (Railway, Aiven, TiDB Cloud or similar) and note host, port, user, password and database name.
2. Push this project to GitHub.
3. Create a Web Service on Render (or Railway) from the repo:
   - Build command: `npm run build`
   - Start command: `npm start`
   - Environment variables: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `DB_SSL=true` if your provider needs SSL.
4. Open the URL Render gives you. That is your Live Website link.
