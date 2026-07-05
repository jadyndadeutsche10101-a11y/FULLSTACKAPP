# Test Cases

## Testing Strategy

StudySprint Pro includes basic automated tests to confirm that the application structure is working and that critical routes behave as expected. The current test suite focuses on smoke coverage and authentication protection. Additional tests can be added as future work for full CRUD validation and browser workflows.

## Backend Tests

Run backend tests:

```bash
npm test --prefix server
```

### Test Case 1: Health Check

Objective: Confirm that the Express API is reachable.

Endpoint:

```txt
GET /api/health
```

Expected result:

- HTTP status `200`
- Response includes `success: true`
- Response identifies the service as `StudySprint Pro API`

Covered by:

```txt
server/tests/health.test.js
```

### Test Case 2: Protected Routes Require JWT

Objective: Confirm that private API routes reject unauthenticated requests.

Routes checked:

```txt
GET /api/auth/me
GET /api/projects
GET /api/tasks
GET /api/tasks/stats/summary
```

Expected result:

- HTTP status `401`
- Response includes `success: false`
- Response message states that an authentication token is required

Covered by:

```txt
server/tests/protectedRoutes.test.js
```

## Frontend Tests

Run frontend tests:

```bash
npm test --prefix client -- --run
```

### Test Case 3: Landing Page Renders

Objective: Confirm that the React application renders the public landing page.

Expected result:

- The text `StudySprint Pro` appears in the rendered document

Covered by:

```txt
client/src/App.test.jsx
```

## Build Verification

Run the frontend production build:

```bash
npm run build --prefix client
```

Expected result:

- Vite completes the production build successfully
- Any chunk-size warning is informational and does not prevent compilation

## Recommended Future Test Cases

- Register a new user successfully
- Reject duplicate registration email
- Login with valid credentials
- Reject invalid credentials
- Create, update, and delete a project
- Create, update, and delete a task
- Verify users cannot access another user's projects or tasks
- Verify dashboard statistics update after task changes
- Verify note creation and deletion
- Add browser-based end-to-end tests for login and CRUD workflows

