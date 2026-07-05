# Screencast Script

## Purpose

This script is intended for a short academic portfolio screencast demonstrating StudySprint Pro. The goal is to explain the project purpose, show the main features, and highlight the technical implementation clearly.

## Suggested Length

5 to 7 minutes.

## Script

### 1. Introduction

"Hello, my name is [Your Name], and this is StudySprint Pro, my MERN stack portfolio project for IU course DLBCSPJWD01. StudySprint Pro is a student productivity web application designed to help students manage academic projects, tasks, notes, deadlines, and progress from one dashboard."

### 2. Project Purpose

"The main purpose of this project is to demonstrate full-stack web development using React, Node.js, Express, MongoDB, and Mongoose. The application includes JWT authentication, protected routes, REST API communication, database relationships, responsive UI design, and basic automated tests."

### 3. Landing Page

"The landing page explains the product concept and presents StudySprint Pro as an academic productivity application. It includes the project purpose, main benefits, technology stack, and calls to action for registration and login."

Suggested actions:

- Open the landing page
- Point out the hero section
- Point out the features and technology sections

### 4. Authentication

"Users can register and log in. Passwords are hashed on the backend with bcryptjs, and the backend returns a JWT after successful authentication. The frontend stores the token and attaches it to protected API requests using an Axios interceptor."

Suggested actions:

- Log in with the demo credentials
- Mention that protected pages redirect unauthenticated users to login

Demo credentials:

```txt
Email: demo@studysprint.com
Password: password123
```

### 5. Dashboard

"After login, the dashboard displays live data from the backend. It shows total projects, total tasks, completed tasks, pending tasks, high priority tasks, upcoming deadlines, completion percentage, recent projects, recent tasks, and a task status chart."

Suggested actions:

- Open the dashboard
- Point out the statistics cards
- Point out the Recharts visualization
- Point out upcoming deadlines

### 6. Projects

"The projects page allows users to create, edit, delete, search, filter, and sort projects. Each project card shows status, deadline, task count, completed task count, and progress."

Suggested actions:

- Open projects
- Create a sample project
- Edit the project
- Show the delete confirmation modal

### 7. Project Details

"The project details page shows information for one project, related tasks, project progress, and notes. Tasks can be created inside a project, their status can be updated, and notes can be added or deleted."

Suggested actions:

- Open a project details page
- Add a task
- Update task status
- Add a note

### 8. Tasks

"The tasks page provides a full task management view. On desktop it uses a table, and on mobile it uses readable cards. Users can create, edit, delete, filter by status or priority, search by title, sort by deadline, and quickly update task status. Overdue tasks are highlighted clearly."

Suggested actions:

- Open tasks
- Show filters
- Show overdue styling if data is available
- Demonstrate quick status update

### 9. Technical Structure

"The project is organized into a client and server folder. The client contains pages, reusable UI components, API service modules, hooks, and authentication context. The server contains routes, controllers, middleware, Mongoose models, utility functions, seed data, and tests."

Suggested actions:

- Briefly show the folder structure in VS Code

### 10. Testing and Run Commands

"The project includes basic backend and frontend tests. The backend tests verify the health endpoint and JWT protection, while the frontend test verifies that the React app renders. The application can be installed, seeded, run, tested, and built using npm scripts documented in the README."

Suggested commands to mention:

```bash
npm run install:all
npm run seed
npm run dev
npm run test
npm run build
```

### 11. Conclusion

"In summary, StudySprint Pro demonstrates a complete MERN application with authentication, protected REST APIs, MongoDB persistence, responsive React UI, dashboard analytics, CRUD workflows, seed data, and documentation suitable for an academic portfolio submission."

