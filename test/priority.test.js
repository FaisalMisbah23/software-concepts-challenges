// test/priority.test.js
// Challenge 1: your two tests for priority creation and validation.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import pg from 'pg';
import { startServer } from '../src/server.js';

let server;
let base;
const db = new pg.Client({ connectionString: process.env.DATABASE_URL });

before(async () => {
  ({ server, base } = await startServer(0));   // port 0: any free port
  await db.connect();
});

after(async () => {
  await db.query("DELETE FROM tasks WHERE title LIKE 'priority-test:%'");
  await db.end();
  server.close();
});

const post = (body) => fetch(`${base}/tasks`, {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
});

test('a task with no priority is created with priority normal', async () => {
  const response = await post({ title: 'priority-test: default' });
  assert.equal(response.status, 201);
  const task = await response.json();
  assert.equal(task.priority, 'normal');
});

test('a priority that is not low, normal or high is refused with a 400', async () => {
  const response = await post({ title: 'priority-test: urgent', priority: 'urgent' });
  assert.equal(response.status, 400);
  const body = await response.json();
  assert.ok(Array.isArray(body.errors));
  assert.ok(body.errors.includes('priority must be low, normal or high'));
});
