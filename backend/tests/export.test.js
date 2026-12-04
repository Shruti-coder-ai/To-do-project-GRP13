
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import db from '../db.js';
import { loadReportData } from '../routes/export.js';

let userOneId;
let userTwoId;

function shiftDate(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

const today = shiftDate(0);
const yesterday = shiftDate(-1);
const tomorrow = shiftDate(1);

before(async () => {
  const [userOne] = await db('users')
    .insert({
      name: 'Export Test User One',
      email: `export-test-one-${Date.now()}@example.com`,
      password_hash: 'test-hash',
      role: 'USER',
      status: 'ACTIVE',
    })
    .returning('id');

  userOneId = userOne.id;

  const [userTwo] = await db('users')
    .insert({
      name: 'Export Test User Two',
      email: `export-test-two-${Date.now()}@example.com`,
      password_hash: 'test-hash',
      role: 'USER',
      status: 'ACTIVE',
    })
    .returning('id');

  userTwoId = userTwo.id;

  await db('tasks').insert([
    {
      user_id: userOneId,
      title: 'Overdue pending task',
      priority: 'High',
      due_date: yesterday,
      status: 'Pending',
    },
    {
      user_id: userOneId,
      title: 'Task due today',
      priority: 'Medium',
      due_date: today,
      status: 'Pending',
    },
    {
      user_id: userOneId,
      title: 'Completed task',
      priority: 'Low',
      due_date: tomorrow,
      status: 'Completed',
    },
    {
      user_id: userOneId,
      title: 'A'.repeat(180),
      priority: 'Low',
      due_date: tomorrow,
      status: 'Pending',
    },
    {
      user_id: userTwoId,
      title: 'Another user task',
      priority: 'High',
      due_date: today,
      status: 'Pending',
    },
  ]);
});

after(async () => {
  if (userOneId && userTwoId) {
    await db('tasks').whereIn('user_id', [userOneId, userTwoId]).del();
    await db('users').whereIn('id', [userOneId, userTwoId]).del();
  }

  await db.destroy();
});

test('export query filters tasks by user, status and due date', async () => {
  const all = await loadReportData(userOneId, {
    status: 'all',
    from: '',
    to: '',
  });

  assert.equal(all.summary.total, 4);
  assert.equal(all.summary.pending, 3);
  assert.equal(all.summary.completed, 1);
  assert.equal(all.summary.overdue, 1);

  const pending = await loadReportData(userOneId, {
    status: 'pending',
    from: '',
    to: '',
  });

  assert.equal(pending.summary.total, 3);
  assert.equal(pending.summary.completed, 0);

  const completed = await loadReportData(userOneId, {
    status: 'completed',
    from: '',
    to: '',
  });

  assert.equal(completed.summary.total, 1);
  assert.equal(completed.summary.completed, 1);

  const overdue = await loadReportData(userOneId, {
    status: 'overdue',
    from: '',
    to: '',
  });

  assert.equal(overdue.summary.total, 1);
  assert.equal(overdue.summary.overdue, 1);

  const dateRange = await loadReportData(userOneId, {
    status: 'all',
    from: today,
    to: tomorrow,
  });

  assert.equal(dateRange.summary.total, 3);

  const otherUser = await loadReportData(userTwoId, {
    status: 'all',
    from: '',
    to: '',
  });

  assert.equal(otherUser.summary.total, 1);
  assert.equal(otherUser.tasks[0].title, 'Another user task');
});
