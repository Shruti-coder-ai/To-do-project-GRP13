import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeTasksDeterministic,
  buildTaskShieldPrompt,
  analyzeUserTasksWithAI,
  TaskShieldError,
} from '../services/taskshield.js';

const sampleTasks = [
  {
    id: '1',
    title: 'Submit tax documents',
    description: 'Finalize quarterly tax filings',
    priority: 'High',
    dueDate: '2026-11-25',
    status: 'Pending',
    createdAt: '2026-11-20T10:00:00Z',
  },
  {
    id: '2',
    title: 'Prepare sprint demo',
    description: 'Slides and live walkthrough',
    priority: 'High',
    dueDate: '2026-11-30',
    status: 'Pending',
    createdAt: '2026-11-21T10:00:00Z',
  },
  {
    id: '3',
    title: 'Security audit fixes',
    description: 'Patch auth validation edge cases',
    priority: 'High',
    dueDate: '2026-11-30',
    status: 'Pending',
    createdAt: '2026-11-22T10:00:00Z',
  },
  {
    id: '4',
    title: 'Update API docs',
    description: 'Document new endpoints',
    priority: 'Medium',
    dueDate: '2026-12-01',
    status: 'Pending',
    createdAt: '2026-11-22T11:00:00Z',
  },
  {
    id: '5',
    title: 'Review PR #42',
    description: 'Check unit tests',
    priority: 'Low',
    dueDate: '2026-12-01',
    status: 'Pending',
    createdAt: '2026-11-23T09:00:00Z',
  },
  {
    id: '6',
    title: 'Completed task should be ignored for conflicts',
    description: 'Already done',
    priority: 'High',
    dueDate: '2026-11-30',
    status: 'Completed',
    createdAt: '2026-11-18T09:00:00Z',
  },
];

test('analyzeTasksDeterministic detects overdue, same-day high priority, same-day cluster, and 3-day workload', () => {
  const result = analyzeTasksDeterministic(sampleTasks, '2026-11-28');

  assert.equal(result.taskSummary.totalTasks, 6);
  assert.equal(result.taskSummary.pendingTasks, 5);
  assert.equal(result.taskSummary.completedTasks, 1);
  assert.equal(result.taskSummary.overdueTasks, 1);
  assert.equal(result.taskSummary.highPriorityPending, 3);

  const types = result.deterministicFindings.map((f) => f.type);
  assert.ok(types.includes('OVERDUE_TASKS'));
  assert.ok(types.includes('HIGH_PRIORITY_SAME_DAY'));
  assert.ok(types.includes('SAME_DAY_CLUSTER'));
  assert.ok(types.includes('HEAVY_UPCOMING_WORKLOAD'));

  // Ensure completed task #6 is NOT included in any conflict finding
  for (const finding of result.deterministicFindings) {
    assert.equal(finding.taskIds.includes('6'), false);
  }
});

test('buildTaskShieldPrompt produces identical prompt instructions and payload', () => {
  const det = analyzeTasksDeterministic(sampleTasks, '2026-11-28');
  const p1 = buildTaskShieldPrompt({
    referenceDate: det.referenceDate,
    tasks: sampleTasks,
    taskSummary: det.taskSummary,
    deterministicFindings: det.deterministicFindings,
  });
  const p2 = buildTaskShieldPrompt({
    referenceDate: det.referenceDate,
    tasks: sampleTasks,
    taskSummary: det.taskSummary,
    deterministicFindings: det.deterministicFindings,
  });

  assert.equal(p1.systemPrompt, p2.systemPrompt);
  assert.equal(p1.userPrompt, p2.userPrompt);
  assert.match(p1.systemPrompt, /NEVER claim to detect exact hour\/minute time-of-day overlaps/i);
});

test('analyzeUserTasksWithAI fails gracefully with 503 when GEMINI_API_KEY is missing', async () => {
  const prev = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  try {
    await assert.rejects(
      () =>
        analyzeUserTasksWithAI({
          tasks: sampleTasks,
          provider: 'gemini',
          referenceDate: '2026-11-28',
        }),
      (err) => err instanceof TaskShieldError && err.statusCode === 503 && err.code === 'API_KEY_MISSING'
    );
  } finally {
    if (prev !== undefined) process.env.GEMINI_API_KEY = prev;
  }
});

test('analyzeUserTasksWithAI fails gracefully with 503 when GROK_API_KEY is missing', async () => {
  const prevGrok = process.env.GROK_API_KEY;
  const prevXai = process.env.XAI_API_KEY;
  delete process.env.GROK_API_KEY;
  delete process.env.XAI_API_KEY;
  try {
    await assert.rejects(
      () =>
        analyzeUserTasksWithAI({
          tasks: sampleTasks,
          provider: 'grok',
          referenceDate: '2026-11-28',
        }),
      (err) => err instanceof TaskShieldError && err.statusCode === 503 && err.code === 'API_KEY_MISSING'
    );
  } finally {
    if (prevGrok !== undefined) process.env.GROK_API_KEY = prevGrok;
    if (prevXai !== undefined) process.env.XAI_API_KEY = prevXai;
  }
});

test('analyzeUserTasksWithAI measures responseTimeMs and parses both Gemini and Grok responses with mocked fetch', async () => {
  const originalFetch = globalThis.fetch;
  process.env.GEMINI_API_KEY = 'test-gemini-key';
  process.env.GROK_API_KEY = 'test-grok-key';

  const aiJson = JSON.stringify({
    overallSummary: 'You have 1 overdue task and heavy clustering on 2026-11-30.',
    conflicts: [
      {
        title: 'Two High-Priority Tasks on 2026-11-30',
        description: 'Prepare sprint demo and Security audit fixes are both due 2026-11-30.',
        severity: 'High',
        reason: 'Both require deep focus on the same day.',
        recommendation: 'Start Security audit fixes today and move demo prep earlier.',
        affectedTaskIds: ['2', '3'],
        affectedTaskTitles: ['Prepare sprint demo', 'Security audit fixes'],
      },
    ],
  });

  const capturedBodies = [];
  globalThis.fetch = async (url, init) => {
    capturedBodies.push({ url, body: JSON.parse(init.body) });
    if (String(url).includes('generativelanguage.googleapis.com')) {
      return new Response(
        JSON.stringify({ candidates: [{ content: { parts: [{ text: aiJson }] } }] }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }
    return new Response(
      JSON.stringify({ choices: [{ message: { content: aiJson } }] }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  };

  try {
    const geminiRes = await analyzeUserTasksWithAI({
      tasks: sampleTasks,
      provider: 'gemini',
      referenceDate: '2026-11-28',
    });
    const grokRes = await analyzeUserTasksWithAI({
      tasks: sampleTasks,
      provider: 'grok',
      referenceDate: '2026-11-28',
    });

    assert.equal(geminiRes.provider, 'gemini');
    assert.equal(grokRes.provider, 'grok');
    assert.equal(typeof geminiRes.responseTimeMs, 'number');
    assert.equal(typeof grokRes.responseTimeMs, 'number');
    assert.equal(geminiRes.conflicts.length, 1);
    assert.equal(grokRes.conflicts.length, 1);

    // Verify identical prompt & task payload sent to both providers
    const geminiSystem = capturedBodies[0].body.systemInstruction.parts[0].text;
    const geminiUser = capturedBodies[0].body.contents[0].parts[0].text;
    const grokSystem = capturedBodies[1].body.messages[0].content;
    const grokUser = capturedBodies[1].body.messages[1].content;
    assert.equal(geminiSystem, grokSystem);
    assert.equal(geminiUser, grokUser);
  } finally {
    globalThis.fetch = originalFetch;
    delete process.env.GEMINI_API_KEY;
    delete process.env.GROK_API_KEY;
  }
});
