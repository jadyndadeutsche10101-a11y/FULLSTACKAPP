# StudySprint Pro

StudySprint Pro is a full-stack MERN student productivity application created as an academic portfolio project for IU course `DLBCSPJWD01`. The application helps students organize coursework into projects, tasks, notes, deadlines, and progress statistics through a polished browser-based dashboard.

## Project Purpose

The purpose of StudySprint Pro is to demonstrate practical full-stack web development using a modern MERN architecture. The project combines authentication, protected REST APIs, MongoDB persistence, responsive React interfaces, reusable UI components, dashboard analytics, and basic automated tests.

The product concept is intentionally academic: students often manage several deadlines at once, and this application provides a focused workspace for planning project work, prioritizing tasks, and tracking completion.

## Target Users

- University students managing coursework and portfolio projects
- Learners preparing structured submissions with multiple tasks
- Students who need a visual overview of deadlines and progress
- Academic reviewers evaluating a MERN portfolio implementation

## Main Features

- Landing page with project explanation and technology summary
- Register and login with JWT authentication
- Protected dashboard routes
- Project create, read, update, and delete workflows
- Task create, read, update, delete, status update, filters, and search
- Project-specific task view
- Project notes section
- Dashboard statistics and task status chart
- Upcoming deadline tracking
- Responsive premium SaaS-style UI
- Toast notifications, loading states, empty states, and error states
- Seed data for demonstration
- Basic backend and frontend tests

## Technology Choices

### Frontend

- React with Vite for a fast development workflow
- Tailwind CSS for responsive utility-first styling
- React Router for browser routing and protected pages
- Axios for REST API communication
- Recharts for dashboard visualizations
- Lucide React for consistent icons
- Framer Motion for subtle route and navigation transitions
- React Hot Toast for user feedback

### Backend

- Node.js and Express.js for REST API development
- MongoDB with Mongoose for schema-based persistence
- JWT for stateless authentication
- bcryptjs for password hashing
- express-validator for request validation
- cors for frontend-backend communication
- morgan for development request logging

More detail is available in [docs/TECHNOLOGY_CHOICES.md](docs/TECHNOLOGY_CHOICES.md).

## Folder Structure

```txt
studysprint-pro/
  client/
    src/
      api/              Axios client and API service modules
      components/       Reusable layout, auth, and UI components
      context/          AuthContext for session state
      hooks/            Reusable React hooks
      pages/            Route-level frontend pages
      test/             Frontend test setup
    .env.example
    package.json

  server/
    config/             MongoDB connection
    controllers/        Route handler logic
    middleware/         Auth and error middleware
    models/             Mongoose schemas
    routes/             Express route definitions
    seed/               Database seed script
    tests/              Backend API tests
    utils/              Token and seed helpers
    .env.example
    package.json

  docs/
    TECHNOLOGY_CHOICES.md
    TEST_CASES.md
    SCREENCAST_SCRIPT.md

  README.md
  package.json
  .gitignore
```

## Environment Variables

Create the backend environment file:

```bash
cp server/.env.example server/.env
```

Backend variables:

```txt
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/studysprint_pro
JWT_SECRET=replace_with_a_strong_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Create the frontend environment file:

```bash
cp client/.env.example client/.env
```

Frontend variables:

```txt
VITE_API_BASE_URL=http://localhost:5000/api
```

## Installation

Install root tooling and both application dependencies:

```bash
npm install
npm run install:all
```

## Seed the Database

Make sure MongoDB is running locally and `server/.env` contains a valid `MONGO_URI`, then run:

```bash
npm run seed
```

The seed script creates a demo student, sample projects, tasks, and notes.

Demo login credentials:

```txt
Email: demo@studysprint.com
Password: password123
```

## Run the Backend

From the project root:

```bash
npm run dev --prefix server
```

Backend URL:

```txt
http://localhost:5000
```

Health check:

```txt
http://localhost:5000/api/health
```

## Run the Frontend

From the project root:

```bash
npm run dev --prefix client
```

Frontend URL:

```txt
http://localhost:5173
```

## Run Frontend and Backend Together

```bash
npm run dev
```

This uses `concurrently` to start both the Express API and the Vite frontend.

## Run Tests

Run all tests from the root:

```bash
npm run test
```

Run backend tests only:

```bash
npm test --prefix server
```

Run frontend tests only:

```bash
npm test --prefix client -- --run
```

Build the frontend:

```bash
npm run build
```

## API Overview

Authentication:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

Projects:

- `GET /api/projects`
- `POST /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`

Tasks:

- `GET /api/tasks`
- `POST /api/tasks`
- `GET /api/tasks/:id`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `GET /api/tasks/stats/summary`

Notes:

- `GET /api/projects/:projectId/notes`
- `POST /api/projects/:projectId/notes`
- `DELETE /api/notes/:id`

## Known Limitations

- The application currently uses local MongoDB configuration by default.
- Notes support create, read, and delete, but not editing.
- The current tests are intentionally basic and focus on smoke coverage.
- The frontend bundle may show a Vite chunk-size warning because charting and animation libraries are included.
- The app does not yet include image upload, file attachments, or calendar integration.

## Future Improvements

- Add note editing and rich text support
- Add pagination for large project and task lists
- Add advanced dashboard charts and time-based analytics
- Add end-to-end browser tests
- Add role-based admin views
- Add deployment configuration for production hosting
- Add calendar export or reminder notifications
- Add accessibility audit and keyboard workflow tests

## Academic Submission Notes

StudySprint Pro is designed to demonstrate:

- Full-stack MERN architecture
- Clean REST API design
- Protected frontend routing
- JWT authentication flow
- MongoDB data modeling with relationships
- Modular React component design
- Responsive SaaS-style UI implementation
- Documentation and basic verification suitable for academic review

