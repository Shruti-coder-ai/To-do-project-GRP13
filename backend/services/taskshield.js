/**
 * TaskShield - AI Task Conflict Detector Service
 *
 * Combines deterministic date/priority conflict checks with an equivalent
  * structured prompt across Google Gemini and Groq APIs so both providers
 * can be evaluated fairly on the exact same user task data.
 */

export const SUPPORTED_PROVIDERS = /** @type {const} */ (['gemini', 'grok']);

export const DEFAULT_MODELS = {
  gemini: 'gemini-3.8-flash',
  grok: 'openai/gpt-oss-20b',
};

export const PROVIDER_LABELS = {
  gemini: 'Google Gemini',
  grok: 'Groq (GPT-OSS 20B)',
};

const AI_REQUEST_TIMEOUT_MS = 30_000;

export class TaskShieldError extends Error {
  /**
   * @param {number} statusCode
   * @param {string} code
   * @param {string} message
   * @param {{ provider?: string, responseTimeMs?: number }} [meta]
   */
  constructor(statusCode, code, message, meta = {}) {
    super(message);
    this.name = 'TaskShieldError';
    this.statusCode = statusCode;
    this.code = code;
    this.provider = meta.provider;
    this.responseTimeMs = meta.responseTimeMs;
  }
}

/**
 * Formats a Date as a local YYYY-MM-DD calendar string (matching PostgreSQL DATE values).
 * @param {Date} [date]
 * @returns {string}
 */
export function formatLocalDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Parses a YYYY-MM-DD string into a UTC midnight timestamp (ms) to avoid DST drift.
 * @param {string} ymd
 * @returns {number}
 */
function toUtcMidnightMs(ymd) {
  const [year, month, day] = ymd.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
}

/**
 * Returns whole calendar days from `fromYmd` to `toYmd` (positive if `toYmd` is later).
 * @param {string} fromYmd
 * @param {string} toYmd
 * @returns {number}
 */
function diffDays(fromYmd, toYmd) {
  const msPerDay = 86_400_000;
  return Math.round((toUtcMidnightMs(toYmd) - toUtcMidnightMs(fromYmd)) / msPerDay);
}

/**
 * Adds `days` calendar days to a YYYY-MM-DD string.
 * @param {string} ymd
 * @param {number} days
 * @returns {string}
 */
function addDays(ymd, days) {
  const d = new Date(toUtcMidnightMs(ymd) + days * 86_400_000);
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Computes summary statistics and deterministic date/workload conflict findings
 * from the authenticated user's tasks.
 *
 * Note: The database schema stores `due_date` (DATE) without due times, so checks
 * strictly analyze date-based deadlines and workload concentration (never time overlaps).
 *
 * @param {Array<object>} tasks
 * @param {string} [referenceDate]
 */
export function analyzeTasksDeterministic(tasks, referenceDate = formatLocalDate()) {
  const pendingTasks = tasks.filter((t) => t.status === 'Pending');
  const completedTasks = tasks.filter((t) => t.status === 'Completed');

  const overdueTasks = pendingTasks.filter((t) => Boolean(t.dueDate) && t.dueDate < referenceDate);
  const dueTodayTasks = pendingTasks.filter((t) => t.dueDate === referenceDate);
  const undatedTasks = pendingTasks.filter((t) => !t.dueDate);
  const highPriorityPending = pendingTasks.filter((t) => t.priority === 'High');

  const taskSummary = {
    totalTasks: tasks.length,
    pendingTasks: pendingTasks.length,
    completedTasks: completedTasks.length,
    overdueTasks: overdueTasks.length,
    highPriorityPending: highPriorityPending.length,
  };

  const findings = [];

  // 1. Overdue pending tasks
  if (overdueTasks.length > 0) {
    const maxDaysOverdue = Math.max(...overdueTasks.map((t) => diffDays(t.dueDate, referenceDate)));
    const hasHighOverdue = overdueTasks.some((t) => t.priority === 'High');
    const severity =
      hasHighOverdue || overdueTasks.length >= 2 || maxDaysOverdue >= 3 ? 'High' : 'Medium';

    findings.push({
      type: 'OVERDUE_TASKS',
      severity,
      date: referenceDate,
      taskIds: overdueTasks.map((t) => t.id),
      taskTitles: overdueTasks.map((t) => t.title),
      summary: `${overdueTasks.length} pending task(s) are already overdue relative to ${referenceDate} (up to ${maxDaysOverdue} day(s) late).`,
    });
  }

  // 2. Group pending tasks by dueDate (same-day clusters & high-priority concentration)
  /** @type {Map<string, Array<object>>} */
  const byDueDate = new Map();
  for (const task of pendingTasks) {
    if (!task.dueDate) continue;
    if (!byDueDate.has(task.dueDate)) {
      byDueDate.set(task.dueDate, []);
    }
    byDueDate.get(task.dueDate).push(task);
  }

  const sortedDates = [...byDueDate.keys()].sort();
  for (const date of sortedDates) {
    const group = byDueDate.get(date);
    if (group.length < 2) continue;

    const highCount = group.filter((t) => t.priority === 'High').length;
    const daysAway = diffDays(referenceDate, date);

    if (highCount >= 2) {
      findings.push({
        type: 'HIGH_PRIORITY_SAME_DAY',
        severity: 'High',
        date,
        taskIds: group.map((t) => t.id),
        taskTitles: group.map((t) => t.title),
        summary: `${group.length} pending tasks—including ${highCount} High-priority tasks—share the same due date (${date}).`,
      });
    } else {
      const severity = group.length >= 3 || (daysAway >= 0 && daysAway <= 1) ? 'Medium' : 'Low';
      findings.push({
        type: 'SAME_DAY_CLUSTER',
        severity,
        date,
        taskIds: group.map((t) => t.id),
        taskTitles: group.map((t) => t.title),
        summary: `${group.length} pending tasks are due on the same date (${date}).`,
      });
    }
  }

  // 3. Heavy workload concentrated across upcoming 3-day rolling windows (next 14 days)
  const horizonEnd = addDays(referenceDate, 14);
  const upcomingTasks = pendingTasks.filter(
    (t) => Boolean(t.dueDate) && t.dueDate >= referenceDate && t.dueDate <= horizonEnd
  );

  let bestWindow = null;
  for (let offset = 0; offset <= 11; offset++) {
    const winStart = addDays(referenceDate, offset);
    const winEnd = addDays(winStart, 2);
    const inWindow = upcomingTasks.filter((t) => t.dueDate >= winStart && t.dueDate <= winEnd);
    const highInWindow = inWindow.filter((t) => t.priority === 'High').length;
    const distinctDays = new Set(inWindow.map((t) => t.dueDate)).size;

    const qualifies =
      (inWindow.length >= 4 && distinctDays >= 2) ||
      (inWindow.length >= 3 && highInWindow >= 2 && distinctDays >= 2);

    if (!qualifies) continue;

    if (
      !bestWindow ||
      inWindow.length > bestWindow.tasks.length ||
      (inWindow.length === bestWindow.tasks.length && highInWindow > bestWindow.highCount)
    ) {
      bestWindow = { winStart, winEnd, tasks: inWindow, highCount: highInWindow };
    }
  }

  if (bestWindow) {
    const severity =
      bestWindow.tasks.length >= 6 || bestWindow.highCount >= 3 ? 'High' : 'Medium';
    findings.push({
      type: 'HEAVY_UPCOMING_WORKLOAD',
      severity,
      date: `${bestWindow.winStart} to ${bestWindow.winEnd}`,
      taskIds: bestWindow.tasks.map((t) => t.id),
      taskTitles: bestWindow.tasks.map((t) => t.title),
      summary: `${bestWindow.tasks.length} pending tasks (${bestWindow.highCount} High priority) are concentrated in the 3-day window ${bestWindow.winStart} to ${bestWindow.winEnd}.`,
    });
  }

  // 4. Broader 7-day workload spike (when tasks are heavily packed in the coming week)
  const weekEnd = addDays(referenceDate, 6);
  const next7DaysTasks = upcomingTasks.filter((t) => t.dueDate <= weekEnd);
  if (
    next7DaysTasks.length >= 5 &&
    (!bestWindow || next7DaysTasks.length > bestWindow.tasks.length)
  ) {
    const highInWeek = next7DaysTasks.filter((t) => t.priority === 'High').length;
    findings.push({
      type: 'WEEKLY_WORKLOAD_CONCENTRATION',
      severity: next7DaysTasks.length >= 8 || highInWeek >= 4 ? 'High' : 'Medium',
      date: `${referenceDate} to ${weekEnd}`,
      taskIds: next7DaysTasks.map((t) => t.id),
      taskTitles: next7DaysTasks.map((t) => t.title),
      summary: `${next7DaysTasks.length} pending tasks (${highInWeek} High priority) fall within the next 7 days (${referenceDate} to ${weekEnd}).`,
    });
  }

  // 5. Immediate deadline pressure (overdue backlog + High-priority task due today)
  if (overdueTasks.length > 0 && dueTodayTasks.some((t) => t.priority === 'High')) {
    const combined = [...overdueTasks, ...dueTodayTasks];
    const uniqueIds = [...new Set(combined.map((t) => t.id))];
    const uniqueTitles = uniqueIds.map((id) => combined.find((t) => t.id === id).title);
    findings.push({
      type: 'IMMEDIATE_DEADLINE_PRESSURE',
      severity: 'High',
      date: referenceDate,
      taskIds: uniqueIds,
      taskTitles: uniqueTitles,
      summary: `High-priority work is due today (${referenceDate}) while ${overdueTasks.length} overdue pending task(s) remain unresolved.`,
    });
  }

  // 6. Multiple unscheduled pending tasks without due dates
  if (undatedTasks.length >= 3) {
    findings.push({
      type: 'UNSCHEDULED_TASKS',
      severity: 'Low',
      taskIds: undatedTasks.map((t) => t.id),
      taskTitles: undatedTasks.map((t) => t.title),
      summary: `${undatedTasks.length} pending tasks have no due date assigned, making workload planning harder.`,
    });
  }

  return {
    referenceDate,
    taskSummary,
    deterministicFindings: findings,
  };
}

/**
 * Builds the identical system and user prompt sent to both Gemini and Grok
 * so provider comparison is fair and consistent.
 *
 * @param {{
 *   referenceDate: string,
 *   tasks: Array<object>,
 *   taskSummary: object,
 *   deterministicFindings: Array<object>
 * }} input
 */
export function buildTaskShieldPrompt({ referenceDate, tasks, taskSummary, deterministicFindings }) {
  const systemPrompt = [
    'You are TaskShield, an AI Task Conflict Detector and workload advisor inside a To-Do application.',
    'Analyze ONLY the provided user tasks and deterministic findings.',
    'Strict rules:',
    '1. The system stores due dates (YYYY-MM-DD) only, NOT due times. Never claim to detect exact hour/minute time-of-day overlaps.',
    '2. Never automatically edit, delete, reschedule, or reprioritize tasks, and never claim any task was modified. Provide advisory recommendations only.',
    '3. Do not invent tasks, dates, or IDs that are not present in the input.',
    '4. Address every deterministic finding and also check for unrealistic deadlines or workload imbalance visible from task descriptions, priorities, and due dates.',
    '5. If there are zero pending tasks or no actual conflicts, return an empty "conflicts" array and a concise positive "overallSummary".',
    '6. Respond with ONLY valid JSON matching this exact schema (no markdown, no code fences, no extra text):',
    '{',
    '  "overallSummary": "1-3 sentence overview of the user\'s schedule risk and workload balance.",',
    '  "conflicts": [',
    '    {',
    '      "title": "Short descriptive conflict headline",',
    '      "description": "Specific description naming affected tasks and dates.",',
    '      "severity": "Low" | "Medium" | "High",',
    '      "reason": "Why this creates deadline or workload risk.",',
    '      "recommendation": "Concrete, practical suggestion the user can take manually.",',
    '      "affectedTaskIds": ["string"],',
    '      "affectedTaskTitles": ["string"]',
    '    }',
    '  ]',
    '}',
  ].join('\n');

  const compactTasks = tasks.map((t) => ({
    id: String(t.id),
    title: t.title,
    description: t.description || '',
    priority: t.priority,
    dueDate: t.dueDate || null,
    status: t.status,
    createdAt: t.createdAt,
  }));

  const userPrompt = JSON.stringify(
    {
      referenceDate,
      taskSummary,
      deterministicFindings,
      tasks: compactTasks,
    },
    null,
    2
  );

  return { systemPrompt, userPrompt };
}

/**
 * Strips optional markdown code fences and parses + validates the AI JSON payload.
 * @param {string} rawText
 * @param {string} provider
 * @param {number} responseTimeMs
 */
function parseAndValidateAiResponse(rawText, provider, responseTimeMs) {
  if (!rawText || typeof rawText !== 'string') {
    throw new TaskShieldError(
      502,
      'INVALID_AI_RESPONSE',
      `${PROVIDER_LABELS[provider]} returned an empty response.`,
      { provider, responseTimeMs }
    );
  }

  let cleaned = rawText.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  }

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new TaskShieldError(
      502,
      'INVALID_AI_RESPONSE',
      `${PROVIDER_LABELS[provider]} returned malformed JSON that could not be parsed.`,
      { provider, responseTimeMs }
    );
  }

  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.conflicts)) {
    throw new TaskShieldError(
      502,
      'INVALID_AI_RESPONSE',
      `${PROVIDER_LABELS[provider]} returned an unexpected response structure.`,
      { provider, responseTimeMs }
    );
  }

  const validSeverities = new Set(['Low', 'Medium', 'High']);
  const normalizeSeverity = (value) => {
    if (typeof value !== 'string') return 'Medium';
    const cap = value.trim().charAt(0).toUpperCase() + value.trim().slice(1).toLowerCase();
    return validSeverities.has(cap) ? cap : 'Medium';
  };

  const conflicts = parsed.conflicts
    .filter((c) => c && typeof c === 'object')
    .map((c) => ({
      title: typeof c.title === 'string' && c.title.trim() ? c.title.trim() : 'Task Schedule Conflict',
      description:
        typeof c.description === 'string' && c.description.trim()
          ? c.description.trim()
          : 'Potential workload or deadline conflict detected.',
      severity: normalizeSeverity(c.severity),
      reason:
        typeof c.reason === 'string' && c.reason.trim()
          ? c.reason.trim()
          : 'Multiple commitments may compete for completion within the available timeframe.',
      recommendation:
        typeof c.recommendation === 'string' && c.recommendation.trim()
          ? c.recommendation.trim()
          : 'Review task priorities and consider spreading due dates manually.',
      affectedTaskIds: Array.isArray(c.affectedTaskIds)
        ? c.affectedTaskIds.map((id) => String(id))
        : [],
      affectedTaskTitles: Array.isArray(c.affectedTaskTitles)
        ? c.affectedTaskTitles.filter((t) => typeof t === 'string' && t.trim())
        : [],
    }));

  const overallSummary =
    typeof parsed.overallSummary === 'string' && parsed.overallSummary.trim()
      ? parsed.overallSummary.trim()
      : conflicts.length > 0
        ? `Detected ${conflicts.length} potential workload or deadline conflict(s).`
        : 'No workload or deadline conflicts were detected in your tasks.';

  return {
    overallSummary,
    conflicts,
  };
}

/**
 * Extracts a safe, readable error message from an upstream API error payload.
 * @param {Response} response
 */
async function readUpstreamErrorMessage(response) {
  try {
    const text = await response.text();
    if (!text) return `HTTP ${response.status}`;
    try {
      const json = JSON.parse(text);
      return json?.error?.message || json?.message || json?.error || `HTTP ${response.status}`;
    } catch {
      return text.slice(0, 200);
    }
  } catch {
    return `HTTP ${response.status}`;
  }
}

/**
 * Maps fetch / HTTP failures to clean TaskShieldError responses without fabricating results.
 */
function handleUpstreamHttpFailure(provider, status, upstreamDetail, responseTimeMs) {
  const label = PROVIDER_LABELS[provider];
  if (status === 401 || status === 403) {
    return new TaskShieldError(
      502,
      'PROVIDER_AUTH_FAILED',
      `Authentication with ${label} failed (${upstreamDetail}). Check your API key in backend/.env.`,
      { provider, responseTimeMs }
    );
  }
  if (status === 429) {
    return new TaskShieldError(
      429,
      'PROVIDER_RATE_LIMITED',
      `${label} rate limit or quota exceeded (${upstreamDetail}). Please wait and try again.`,
      { provider, responseTimeMs }
    );
  }
  return new TaskShieldError(
    502,
    'PROVIDER_API_ERROR',
    `${label} API error (${status}): ${upstreamDetail}`,
    { provider, responseTimeMs }
  );
}

/**
 * Calls Google Gemini REST API (`generateContent`).
 * Uses native fetch and `x-goog-api-key` header.
 *
 * @param {{ systemPrompt: string, userPrompt: string }} prompts
 */

async function callGemini({ systemPrompt, userPrompt }) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    throw new TaskShieldError(
      503,
      'API_KEY_MISSING',
      'Google Gemini API key (GEMINI_API_KEY) is not configured in backend/.env.',
      { provider: 'gemini' }
    );
  }

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODELS.gemini;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  const start = performance.now();
  let response;

  // Allow up to 3 attempts for temporary capacity or rate-limit errors.
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }],
          },
          contents: [
            {
              role: 'user',
              parts: [{ text: userPrompt }],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
            thinkingConfig: {
              thinkingLevel: 'LOW',
            },
          },
        }),
        signal: AbortSignal.timeout(AI_REQUEST_TIMEOUT_MS),
      });
    } catch (err) {
      const responseTimeMs = Math.round(performance.now() - start);

      if (err?.name === 'TimeoutError' || err?.name === 'AbortError') {
        throw new TaskShieldError(
          504,
          'PROVIDER_TIMEOUT',
          'Google Gemini request timed out. Please try again.',
          { provider: 'gemini', responseTimeMs }
        );
      }

      throw new TaskShieldError(
        502,
        'PROVIDER_NETWORK_ERROR',
        `Unable to reach Google Gemini API: ${err?.message || 'Network error'}`,
        { provider: 'gemini', responseTimeMs }
      );
    }

    if (response.ok) {
      break;
    }

    const detail = await readUpstreamErrorMessage(response);

    // Retry only temporary rate-limit and server-capacity errors.
    if (
      (response.status === 429 || response.status === 503) &&
      attempt < 2
    ) {
      const delayMs = 1000 * (2 ** attempt) + Math.random() * 500;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      continue;
    }

    const responseTimeMs = Math.round(performance.now() - start);
    throw handleUpstreamHttpFailure(
      'gemini',
      response.status,
      detail,
      responseTimeMs
    );
  }

  let data;

  try {
    data = await response.json();
  } catch {
    const responseTimeMs = Math.round(performance.now() - start);

    throw new TaskShieldError(
      502,
      'INVALID_AI_RESPONSE',
      'Google Gemini returned a non-JSON HTTP body.',
      { provider: 'gemini', responseTimeMs }
    );
  }

  const responseTimeMs = Math.round(performance.now() - start);
  const parts = data?.candidates?.[0]?.content?.parts;
  const rawText = Array.isArray(parts)
    ? parts
        .map((p) => (typeof p?.text === 'string' ? p.text : ''))
        .join('')
        .trim()
    : '';

  const parsed = parseAndValidateAiResponse(rawText, 'gemini', responseTimeMs);

  return {
    provider: 'gemini',
    providerLabel: PROVIDER_LABELS.gemini,
    model,
    responseTimeMs,
    ...parsed,
  };
}


/**
 * Calls Groq Chat Completions API.
 * Uses native fetch and OpenAI-compatible JSON mode.
 *
 * @param {{ systemPrompt: string, userPrompt: string }} prompts
 */
async function callGrok({ systemPrompt, userPrompt }) {
  const apiKey = process.env.GROQ_API_KEY?.trim();

  if (!apiKey) {
    throw new TaskShieldError(
      503,
      'API_KEY_MISSING',
      'Groq API key (GROQ_API_KEY) is not configured in backend/.env.',
      { provider: 'grok' }
    );
  }

  const model = process.env.GROQ_MODEL?.trim() || DEFAULT_MODELS.grok;
  const endpoint = 'https://api.groq.com/openai/v1/chat/completions';

  const start = performance.now();
  let response;

  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
      signal: AbortSignal.timeout(AI_REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    const responseTimeMs = Math.round(performance.now() - start);

    if (err?.name === 'TimeoutError' || err?.name === 'AbortError') {
      throw new TaskShieldError(
        504,
        'PROVIDER_TIMEOUT',
        'Groq request timed out. Please try again.',
        { provider: 'grok', responseTimeMs }
      );
    }

    throw new TaskShieldError(
      502,
      'PROVIDER_NETWORK_ERROR',
      `Unable to reach Groq API: ${err?.message || 'Network error'}`,
      { provider: 'grok', responseTimeMs }
    );
  }

  if (!response.ok) {
    const detail = await readUpstreamErrorMessage(response);
    const responseTimeMs = Math.round(performance.now() - start);
    throw handleUpstreamHttpFailure('grok', response.status, detail, responseTimeMs);
  }

  let data;

  try {
    data = await response.json();
  } catch {
    const responseTimeMs = Math.round(performance.now() - start);

    throw new TaskShieldError(
      502,
      'INVALID_AI_RESPONSE',
      'Groq returned a non-JSON HTTP body.',
      { provider: 'grok', responseTimeMs }
    );
  }

  const responseTimeMs = Math.round(performance.now() - start);
  const rawText = data?.choices?.[0]?.message?.content;

  const parsed = parseAndValidateAiResponse(rawText, 'grok', responseTimeMs);

  return {
    provider: 'grok',
    providerLabel: 'Groq (GPT-OSS 20B)',
    model,
    responseTimeMs,
    ...parsed,
  };
}
/**
 * Runs deterministic conflict checks + AI analysis for the selected provider.
 *
 * @param {{ tasks: Array<object>, provider: 'gemini' | 'grok', referenceDate?: string }} params
 */
export async function analyzeUserTasksWithAI({ tasks, provider, referenceDate }) {
  if (!SUPPORTED_PROVIDERS.includes(provider)) {
    throw new TaskShieldError(
      400,
      'INVALID_PROVIDER',
      `Unsupported AI provider "${provider}". Choose "gemini" or "grok".`
    );
  }

  const deterministic = analyzeTasksDeterministic(tasks, referenceDate);

  const prompts = buildTaskShieldPrompt({
    referenceDate: deterministic.referenceDate,
    tasks,
    taskSummary: deterministic.taskSummary,
    deterministicFindings: deterministic.deterministicFindings,
  });

  const aiResult =
    provider === 'gemini'
      ? await callGemini(prompts)
      : await callGrok(prompts);

  return {
    provider: aiResult.provider,
    providerLabel: aiResult.providerLabel,
    model: aiResult.model,
    analyzedAt: new Date().toISOString(),
    responseTimeMs: aiResult.responseTimeMs,
    taskSummary: deterministic.taskSummary,
    deterministicFindings: deterministic.deterministicFindings,
    overallSummary: aiResult.overallSummary,
    conflicts: aiResult.conflicts,
  };
}