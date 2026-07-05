import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../app.js';

test('protected routes reject requests without a JWT', async () => {
  const routes = ['/api/auth/me', '/api/projects', '/api/tasks', '/api/tasks/stats/summary'];

  for (const route of routes) {
    const response = await request(app).get(route);

    assert.equal(response.status, 401);
    assert.equal(response.body.success, false);
    assert.equal(response.body.message, 'Authentication token required');
  }
});

