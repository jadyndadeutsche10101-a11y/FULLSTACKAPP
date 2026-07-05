# Technology Choices

## Overview

StudySprint Pro uses the MERN stack because it provides a cohesive JavaScript-based development model across frontend, backend, and database access. This makes the project suitable for an academic portfolio because the same language and ecosystem can be used to demonstrate routing, API design, authentication, persistence, and user interface development.

## Frontend Choices

### React

React was selected for building reusable UI components and route-level pages. It supports a component-driven structure, which is useful for a dashboard application with repeated interface patterns such as cards, badges, buttons, forms, modals, and lists.

### Vite

Vite was selected because it provides a fast local development server and a straightforward production build process. This improves developer productivity and keeps the project easy to run during assessment.

### Tailwind CSS

Tailwind CSS was selected to create a responsive and consistent design system without writing large custom CSS files. It supports mobile-first layouts and makes it practical to create a premium SaaS-style interface with clear spacing, typography, shadows, and focus states.

### React Router

React Router manages browser navigation and protected frontend routes. It separates public pages such as landing, login, and register from authenticated pages such as dashboard, projects, and tasks.

### Axios

Axios was selected for REST API communication. A central Axios instance attaches the JWT bearer token automatically and handles `401` responses by notifying the authentication context.

### Recharts

Recharts provides dashboard charting for task status statistics. It integrates well with React and is appropriate for visualizing project progress in an academic productivity application.

### Lucide React

Lucide React provides consistent, lightweight icons used throughout navigation, buttons, cards, and status indicators.

### Framer Motion

Framer Motion is used only for subtle transitions, such as route changes and mobile navigation. It improves perceived polish without becoming the focus of the application.

## Backend Choices

### Node.js and Express.js

Node.js and Express.js provide a lightweight REST API layer. Express is well suited for organizing middleware, routes, controllers, and error handling in a clear academic project structure.

### MongoDB and Mongoose

MongoDB was selected because the data model fits document-based persistence: users own projects, projects contain tasks and notes, and dashboard statistics can be aggregated from task documents. Mongoose adds schemas, validation, model relationships, and query helpers.

### JWT Authentication

JWT authentication allows the backend to issue a signed token after register or login. The frontend stores the token in `localStorage` and sends it with protected API requests. Backend middleware verifies the token and scopes data to the authenticated user.

### bcryptjs

bcryptjs hashes passwords before they are stored in MongoDB. This avoids storing plain text passwords and demonstrates a standard security practice for authentication systems.

### express-validator

express-validator validates request bodies and route parameters before controller logic runs. This creates clearer error responses and prevents invalid data from reaching database operations.

### cors and morgan

`cors` allows the Vite frontend to communicate with the Express API during development. `morgan` logs HTTP requests in development, which helps with debugging and demonstration.

## Testing Choices

The backend uses Node's built-in test runner with Supertest for API smoke tests. The frontend uses Vitest and React Testing Library for component rendering checks. The test suite is intentionally concise but demonstrates that both sides of the project can be verified through repeatable commands.

## Architecture Rationale

The project is organized into separate `client` and `server` applications to keep frontend and backend responsibilities clear. API service files in the frontend isolate HTTP calls from UI components. Backend controllers isolate route behavior from route definitions. This modularity supports readability, maintainability, and academic review.

