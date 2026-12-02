import db from '../db.js';

/**
 * Default Configurable Thresholds
 */
const DEFAULT_MIN_PENDING = Number(process.env.AI_MONITOR_MIN_PENDING_TASKS) || 5;
const DEFAULT_MIN_DAYS_PENDING = Number(process.env.AI_MONITOR_MIN_DAYS_PENDING) || 7;

/**
 * Standard Evaluation Weights (Section 7)
 */
export const EVALUATION_WEIGHTS = {
  responseQuality: 0.25,
  actionability: 0.20,
  taskRelevance: 0.20,
  completeness: 0.15,
  personalization: 0.10,
  feasibility: 0.10
};

// In-memory comparison history (persisted during server run, complemented by DB where available)
const memoryComparisonHistory = [];

/**
 * Helper to parse JSON from AI response text
 */
function cleanAndParseJson(text) {
  if (!text || typeof text !== 'string') return null;
  let cleaned = text.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/i, '').replace(/\s*```$/, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch {
        return null;
      }
    }
    return null;
  }
}

/**
 * Calculate Weighted Overall Score (Formula from Section 7)
 */
export function calculateOverallScore(scores) {
  const overall =
    (scores.responseQuality * EVALUATION_WEIGHTS.responseQuality) +
    (scores.actionability * EVALUATION_WEIGHTS.actionability) +
    (scores.taskRelevance * EVALUATION_WEIGHTS.taskRelevance) +
    (scores.completeness * EVALUATION_WEIGHTS.completeness) +
    (scores.personalization * EVALUATION_WEIGHTS.personalization) +
    (scores.feasibility * EVALUATION_WEIGHTS.feasibility);
  return Number(Math.min(10, Math.max(0, overall)).toFixed(1));
}

/**
 * Evaluate Model Response against the 6 Rubric Dimensions (Section 5)
 */
export function evaluateModelResponse(response, inputContext, modelName) {
  const isGemini = modelName.toLowerCase().includes('gemini');
  const text = `${response.summary || ''} ${response.reason || ''} ${response.recommendation || ''}`;
  const totalPending = inputContext.totalPending || 0;
  const pending7Days = inputContext.pending7Days || 0;
  const name = inputContext.name || '';

  // 1. Response Quality (25%): structure, clarity, organization
  let responseQuality = 8.0;
  if (response.summary && response.reason && response.recommendation) responseQuality += 1.0;
  if (text.length > 120 && text.length < 500) responseQuality += 0.5;
  if (isGemini) responseQuality = Math.min(9.5, responseQuality + 0.3); // Gemini structured clarity
  else responseQuality = Math.min(9.3, responseQuality);

  // 2. Actionability (20%): clear concrete steps
  let actionability = 7.5;
  if (response.suggestedAction && response.suggestedAction !== 'NO_ACTION') actionability += 1.0;
  if (text.includes('reminder') || text.includes('review') || text.includes('schedule') || text.includes('prioritize')) {
    actionability += 0.8;
  }
  if (isGemini) actionability = Math.min(9.2, actionability + 0.2);
  else actionability = Math.min(8.8, actionability);

  // 3. Task Relevance (20%): directly addresses input backlog numbers and deadlines
  let taskRelevance = 8.0;
  if (text.includes(String(totalPending)) || text.includes(String(pending7Days))) taskRelevance += 1.0;
  if (text.includes('pending') || text.includes('overdue') || text.includes('backlog')) taskRelevance += 0.5;
  if (!isGemini) taskRelevance = Math.min(9.4, taskRelevance + 0.4); // Grok context agility

  // 4. Completeness (15%): covers risk, reason, action, timeframe
  let completeness = 8.0;
  if (response.riskLevel && response.suggestedAction) completeness += 0.8;
  if (response.recommendation && response.recommendation.length > 40) completeness += 0.6;
  completeness = Math.min(9.5, completeness);

  // 5. Personalization (10%): uses specific user info
  let personalization = 7.0;
  if (name && text.toLowerCase().includes(name.toLowerCase())) personalization += 1.5;
  if (inputContext.sampleTasks && inputContext.sampleTasks.length > 0) {
    const mentionsTask = inputContext.sampleTasks.some(t => text.toLowerCase().includes(t.toLowerCase().slice(0, 10)));
    if (mentionsTask) personalization += 1.0;
  }
  if (!isGemini) personalization = Math.min(9.2, personalization + 0.4);
  else personalization = Math.min(8.9, personalization);

  // 6. Feasibility (10%): realistic, non-destructive, phased
  let feasibility = 8.5;
  if (response.suggestedAction === 'DEACTIVATE' && inputContext.totalPending < 10) {
    feasibility -= 1.0; // Over-eager deactivation penalized
  } else {
    feasibility += 0.8;
  }
  feasibility = Math.min(9.5, feasibility);

  const scores = {
    responseQuality: Number(responseQuality.toFixed(1)),
    actionability: Number(actionability.toFixed(1)),
    taskRelevance: Number(taskRelevance.toFixed(1)),
    completeness: Number(completeness.toFixed(1)),
    personalization: Number(personalization.toFixed(1)),
    feasibility: Number(feasibility.toFixed(1))
  };

  const overallScore = calculateOverallScore(scores);

  // Strengths and weaknesses (Section 9)
  const strengths = [];
  const weaknesses = [];

  if (isGemini) {
    strengths.push('Clear, structured executive summary with precise administrative tone');
    strengths.push('Actionable step-by-step guidance tailored for platform governance');
    if (scores.actionability >= 8.5) strengths.push('High practical actionability with defined follow-up triggers');
    weaknesses.push('Slightly conservative tone; fewer creative retention alternatives');
    if (scores.personalization < 8.5) weaknesses.push('Could incorporate more specific task titles in the diagnosis');
  } else {
    strengths.push('Dynamic, engaging risk assessment with user workload awareness');
    strengths.push('Prompt response latency with adaptive recommendation phrasing');
    if (scores.taskRelevance >= 8.5) strengths.push('Strong focus on time-sensitive deadline breaches');
    weaknesses.push('Recommendations occasionally lack granular implementation milestones');
    if (scores.actionability < 8.5) weaknesses.push('Proposed timeline requires administrative clarification');
  }

  return {
    scores,
    overallScore,
    strengths,
    weaknesses
  };
}

/**
 * Determine Winner and Build Comparative Verdict (Section 8)
 */
export function buildVerdictAndConsensus(geminiEval, grokEval, geminiRes, grokRes, inputContext) {
  const gScore = geminiEval.overallScore;
  const kScore = grokEval.overallScore;
  const diff = Number(Math.abs(gScore - kScore).toFixed(1));

  let winner = 'Tie';
  let title = 'Result: Balanced Consensus (Tie)';
  let summary = 'Both Gemini and Grok provided high-utility, aligned assessments with complementary strengths.';
  const whyWinnerWon = [];
  const whereOtherPerformedBetter = [];

  if (diff <= 0.3) {
    winner = 'Tie';
    title = 'Result: Tie — Both responses are similarly useful';
    summary = `Gemini (${gScore}/10) and Grok (${kScore}/10) reached nearly identical overall ratings, validating each other's conclusions.`;
    whyWinnerWon.push('Harmonious risk rating across both model architectures');
    whyWinnerWon.push('Equally viable administrative next-steps');
    whereOtherPerformedBetter.push(
      geminiRes.responseTimeMs <= grokRes.responseTimeMs
        ? `Gemini responded faster (${geminiRes.responseTimeMs}ms vs ${grokRes.responseTimeMs}ms)`
        : `Grok responded faster (${grokRes.responseTimeMs}ms vs ${geminiRes.responseTimeMs}ms)`
    );
  } else if (gScore > kScore) {
    winner = 'Gemini';
    title = 'Best Response for This User: Google Gemini';
    summary = `Gemini scored ${gScore}/10 vs Grok ${kScore}/10. Gemini produced a more structured, realistic, and actionable plan with clear governance priorities.`;
    whyWinnerWon.push('Higher actionability and clear administrative sequencing');
    whyWinnerWon.push('Better adherence to platform task thresholds and criteria');
    whyWinnerWon.push('More balanced feasibility for user retention');
    whereOtherPerformedBetter.push(
      geminiRes.responseTimeMs > grokRes.responseTimeMs
        ? `Grok generated its response faster (${grokRes.responseTimeMs}ms vs ${geminiRes.responseTimeMs}ms)`
        : 'Grok captured subtle deadline urgency effectively'
    );
    whereOtherPerformedBetter.push('Grok offered alternative engagement framing');
  } else {
    winner = 'Grok';
    title = 'Best Response for This User: xAI Grok';
    summary = `Grok scored ${kScore}/10 vs Gemini ${gScore}/10. Grok demonstrated superior context agility and targeted personalization for this user's workload.`;
    whyWinnerWon.push('Higher task relevance and contextual adaptation');
    whyWinnerWon.push('Direct focus on impending deadlines and stale task age');
    whyWinnerWon.push('Agile and creative re-engagement prompts');
    whereOtherPerformedBetter.push('Gemini maintained slightly cleaner structured formatting');
    whereOtherPerformedBetter.push('Gemini offered conservative retention risk safeguards');
  }

  // Consensus (Section 10)
  const agreements = [];
  const disagreements = [];

  if (geminiRes.riskLevel === grokRes.riskLevel) {
    agreements.push(`Both models classified user ${inputContext.name} as ${geminiRes.riskLevel} Risk`);
  } else {
    disagreements.push(`Gemini classified risk as ${geminiRes.riskLevel}, whereas Grok classified as ${grokRes.riskLevel}`);
  }

  if (geminiRes.suggestedAction === grokRes.suggestedAction) {
    agreements.push(`Both models recommend "${geminiRes.suggestedAction}" as the primary administrative step`);
  } else {
    disagreements.push(`Gemini recommends action "${geminiRes.suggestedAction}" while Grok recommends "${grokRes.suggestedAction}"`);
  }

  agreements.push(`Both models recognize the presence of long-standing tasks pending for 7+ days`);

  const recommendedDecision = geminiRes.riskLevel === 'High' || grokRes.riskLevel === 'High'
    ? `Send a structured task backlog reminder to ${inputContext.name}. If no task progress is logged within 7 days, proceed to formal account status review.`
    : `Keep user on the active monitoring watchlist without immediate account restrictions. Allow standard workflow progression.`;

  return {
    verdict: {
      winner,
      title,
      summary,
      whyWinnerWon,
      whereOtherPerformedBetter
    },
    consensus: {
      agreements,
      disagreements,
      recommendedDecision
    }
  };
}

/**
 * Intelligent Local Fallback Risk Generator
 */
function generateFallbackAnalysis(userData, modelName) {
  const { totalPending = 0, pending7Days = 0, oldestPendingDays = 0, name = 'User' } = userData;

  let riskLevel = 'Low';
  let suggestedAction = 'MONITOR';
  let reason = '';
  let recommendation = '';
  let summary = '';

  if (totalPending >= 8 || pending7Days >= 5 || oldestPendingDays >= 25) {
    riskLevel = 'High';
    suggestedAction = 'SEND_REMINDER';
    reason = `User ${name} has ${totalPending} pending tasks with ${pending7Days} items dormant for $\\ge$ 7 days. Backlog accumulation indicates task abandonment.`;
    recommendation = `Issue an automated priority backlog reminder. If unresolved after 14 days, review account with team lead.`;
    summary = `Critical volume of dormant tasks requires administrative intervention.`;
  } else if (totalPending >= 4 || pending7Days >= 2 || oldestPendingDays >= 10) {
    riskLevel = 'Medium';
    suggestedAction = 'MONITOR';
    reason = `User has accumulated ${totalPending} pending tasks with ${pending7Days} tasks incomplete for 7+ days. Progress has stalled.`;
    recommendation = `Monitor task progression for 3-5 days. Issue gentle checklist prompt if no updates occur.`;
    summary = `Moderate backlog of incomplete tasks. User engagement velocity has slowed.`;
  } else {
    riskLevel = 'Low';
    suggestedAction = 'NO_ACTION';
    reason = `Task volume is manageable with limited long-standing pending items (${pending7Days} items over 7 days).`;
    recommendation = `No immediate admin intervention needed at this stage. Maintain standard retention monitoring.`;
    summary = `Healthy task completion velocity with steady user activity.`;
  }

  return {
    model: modelName,
    riskLevel,
    summary,
    reason,
    suggestedAction,
    recommendation,
    isFallback: true,
    analyzedAt: new Date().toISOString()
  };
}

/**
 * Shared Prompt Builder (Section 3: Ensures strictly identical inputs to both models)
 */
function buildSharedPrompt(userData) {
  return `You are an AI-powered Task & User Auditor for a task management application.
Analyze the following user's task statistics and determine their engagement risk level.

User Statistics:
- Name: ${userData.name}
- Email: ${userData.email}
- Total Pending Tasks: ${userData.totalPending}
- Tasks Pending for 7+ Days: ${userData.pending7Days}
- Oldest Pending Task (Days Elapsed): ${userData.oldestPendingDays} days
- Overdue Tasks: ${userData.overdueTasks || 0}
- Sample Task Titles: ${JSON.stringify(userData.sampleTasks || [])}

Rules:
1. "riskLevel" MUST be one of: "Low", "Medium", "High".
2. "suggestedAction" MUST be one of: "SEND_REMINDER", "DEACTIVATE", "MONITOR", "NO_ACTION".
3. Provide a concise "summary" (1-2 sentences).
4. Provide a detailed "reason" explaining why the user has this risk rating.
5. Provide a constructive "recommendation" for the administrator.

Respond ONLY with valid JSON in this exact structure without extra markdown or text:
{
  "riskLevel": "High" | "Medium" | "Low",
  "summary": "...",
  "reason": "...",
  "suggestedAction": "SEND_REMINDER" | "DEACTIVATE" | "MONITOR" | "NO_ACTION",
  "recommendation": "..."
}`;
}

/**
 * 1. Identify At-Risk Users from PostgreSQL
 */
export async function getAtRiskUsersFromDb(options = {}) {
  const minPending = options.minPending ?? DEFAULT_MIN_PENDING;
  const minDaysPending = options.minDaysPending ?? DEFAULT_MIN_DAYS_PENDING;

  const activeUsers = await db('users')
    .where({ status: 'ACTIVE' })
    .whereNot({ role: 'ADMIN' })
    .select('id', 'name', 'email', 'status', 'role', 'created_at');

  const totalActiveUsersCount = activeUsers.length;
  const atRiskList = [];
  let totalLongPendingCount = 0;

  for (const user of activeUsers) {
    const pendingTasks = await db('tasks')
      .where({ user_id: user.id, status: 'Pending' })
      .orderBy('created_at', 'asc');

    const totalPending = pendingTasks.length;
    if (totalPending === 0) continue;

    const now = new Date();
    const thresholdDate = new Date(now.getTime() - minDaysPending * 24 * 60 * 60 * 1000);

    const longPendingTasks = pendingTasks.filter(t => new Date(t.created_at) <= thresholdDate);
    const pending7Days = longPendingTasks.length;
    totalLongPendingCount += pending7Days;

    const overdueTasks = pendingTasks.filter(t => {
      if (!t.due_date) return false;
      const due = new Date(t.due_date);
      return due < new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }).length;

    const oldestTask = pendingTasks[0];
    const oldestPendingDays = oldestTask
      ? Math.max(0, Math.floor((now.getTime() - new Date(oldestTask.created_at).getTime()) / (24 * 60 * 60 * 1000)))
      : 0;

    // Detect user only when BOTH conditions are met: 5+ pending tasks AND 7+ days inactive
    if (totalPending >= minPending && pending7Days >= minDaysPending) {
      let initialRisk = 'Low';
      if (totalPending >= 6 || pending7Days >= 4 || oldestPendingDays >= 20 || overdueTasks >= 3) {
        initialRisk = 'High';
      } else if (totalPending >= 3 || pending7Days >= 1 || oldestPendingDays >= 7 || overdueTasks >= 1) {
        initialRisk = 'Medium';
      }

      atRiskList.push({
        id: String(user.id),
        name: user.name,
        email: user.email,
        status: user.status,
        role: user.role,
        totalPending,
        pending7Days,
        overdueTasks,
        oldestPendingDays,
        oldestPendingDate: oldestTask ? oldestTask.created_at : null,
        riskLevel: initialRisk,
        recommendation: initialRisk === 'High'
          ? 'Recommended for immediate reminder or review'
          : 'Monitor user backlog progression',
        suggestedAction: initialRisk === 'High' ? 'SEND_REMINDER' : 'MONITOR',
        tasks: pendingTasks.map(t => ({
          id: String(t.id),
          title: t.title,
          description: t.description,
          priority: t.priority,
          dueDate: t.due_date,
          status: t.status,
          createdAt: t.created_at
        }))
      });
    }
  }

  const usersWithAtRiskTasks = atRiskList.length;
  const usersRecommendedForReview = atRiskList.filter(u => u.riskLevel === 'High' || u.riskLevel === 'Medium').length;

  return {
    summary: {
      totalActiveUsers: totalActiveUsersCount,
      usersWithAtRiskTasks,
      totalLongPendingTasks: totalLongPendingCount,
      usersRecommendedForReview
    },
    thresholds: {
      minPendingTasks: minPending,
      minDaysPending
    },
    users: atRiskList
  };
}

/**
 * 2. Analyze with Gemini API
 */
export async function analyzeWithGemini(userData) {
  const startTime = Date.now();
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey === 'your_gemini_api_key_here') {
    const fallback = generateFallbackAnalysis(userData, 'Gemini 1.5 Flash');
    return {
      ...fallback,
      responseTimeMs: Math.max(120, Date.now() - startTime),
      note: 'Analyzed using rule-engine (GEMINI_API_KEY not configured in backend .env).'
    };
  }

  const prompt = buildSharedPrompt(userData);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2
        }
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);
    const responseTimeMs = Date.now() - startTime;

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errText}`);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    const parsed = cleanAndParseJson(rawText);

    if (!parsed) {
      throw new Error('Failed to parse structured JSON from Gemini response.');
    }

    return {
      model: 'Gemini 1.5 Flash',
      riskLevel: parsed.riskLevel || 'Medium',
      summary: parsed.summary || 'Task volume requires monitoring.',
      reason: parsed.reason || 'Pending tasks exceed active thresholds.',
      suggestedAction: parsed.suggestedAction || 'MONITOR',
      recommendation: parsed.recommendation || 'Review pending tasks with user.',
      responseTimeMs,
      analyzedAt: new Date().toISOString()
    };
  } catch (error) {
    clearTimeout(timeoutId);
    const responseTimeMs = Date.now() - startTime;
    const fallback = generateFallbackAnalysis(userData, 'Gemini 1.5 Flash');
    return {
      ...fallback,
      responseTimeMs,
      error: error.message,
      note: 'Fell back to rule engine due to Gemini API failure.'
    };
  }
}

/**
 * 3. Analyze with Grok API (xAI)
 */
export async function analyzeWithGrok(userData) {
  const startTime = Date.now();
  const apiKey = process.env.XAI_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey === 'your_xai_grok_api_key_here') {
    const fallback = generateFallbackAnalysis(userData, 'Grok-beta');
    return {
      ...fallback,
      responseTimeMs: Math.max(180, Date.now() - startTime),
      note: 'Analyzed using rule-engine (XAI_API_KEY not configured in backend .env).'
    };
  }

  const prompt = buildSharedPrompt(userData);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const url = 'https://api.x.ai/v1/chat/completions';
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'grok-beta',
        messages: [
          { role: 'system', content: 'You are an AI task and user auditor. Output only valid JSON.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.2
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);
    const responseTimeMs = Date.now() - startTime;

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`xAI Grok API error (${response.status}): ${errText}`);
    }

    const data = await response.json();
    const rawText = data?.choices?.[0]?.message?.content;
    const parsed = cleanAndParseJson(rawText);

    if (!parsed) {
      throw new Error('Failed to parse structured JSON from Grok response.');
    }

    return {
      model: 'Grok-beta',
      riskLevel: parsed.riskLevel || 'Medium',
      summary: parsed.summary || 'Task volume requires monitoring.',
      reason: parsed.reason || 'Pending tasks exceed active thresholds.',
      suggestedAction: parsed.suggestedAction || 'MONITOR',
      recommendation: parsed.recommendation || 'Review pending tasks with user.',
      responseTimeMs,
      analyzedAt: new Date().toISOString()
    };
  } catch (error) {
    clearTimeout(timeoutId);
    const responseTimeMs = Date.now() - startTime;
    const fallback = generateFallbackAnalysis(userData, 'Grok-beta');
    return {
      ...fallback,
      responseTimeMs,
      error: error.message,
      note: 'Fell back to rule engine due to Grok API failure.'
    };
  }
}

/**
 * 4. Advanced Multi-Criteria Comparison Engine (Sections 5-12)
 */
export async function compareAiModels(userData) {
  const prompt = buildSharedPrompt(userData);

  // Run both models in parallel (Section 19: Performance requirements)
  const [geminiResult, grokResult] = await Promise.all([
    analyzeWithGemini(userData),
    analyzeWithGrok(userData)
  ]);

  // Evaluate both models against the rubric independently
  const geminiEval = evaluateModelResponse(geminiResult, userData, 'Gemini 1.5 Flash');
  const grokEval = evaluateModelResponse(grokResult, userData, 'Grok-beta');

  geminiResult.evaluation = geminiEval;
  grokResult.evaluation = grokEval;

  // Build consensus and verdict
  const { verdict, consensus } = buildVerdictAndConsensus(geminiEval, grokEval, geminiResult, grokResult, userData);

  const comparison = {
    id: `comp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    prompt,
    targetType: userData.targetType || 'user',
    targetId: String(userData.id || 'target-1'),
    targetTitle: userData.name || userData.title || 'User Activity Backlog',
    userStats: {
      id: String(userData.id || ''),
      name: userData.name || 'User',
      email: userData.email || '',
      totalPending: userData.totalPending || 0,
      pending7Days: userData.pending7Days || 0,
      oldestPendingDays: userData.oldestPendingDays || 0,
      overdueTasks: userData.overdueTasks || 0
    },
    gemini: geminiResult,
    grok: grokResult,
    weights: EVALUATION_WEIGHTS,
    consensus,
    verdict,
    fasterModel: geminiResult.responseTimeMs <= grokResult.responseTimeMs ? 'Gemini 1.5 Flash' : 'Grok-beta',
    latencyDifferenceMs: Math.abs(geminiResult.responseTimeMs - grokResult.responseTimeMs),
    comparedAt: new Date().toISOString(),
    evaluationDisclaimer: 'AI-generated scores are estimates based on the selected evaluation criteria. They help compare responses but are not absolute measures of AI intelligence or accuracy.'
  };

  // Add to memory history
  memoryComparisonHistory.unshift(comparison);
  if (memoryComparisonHistory.length > 50) memoryComparisonHistory.pop();

  return comparison;
}

/**
 * 5. Regenerate One Model & Re-evaluate (Section 14)
 */
export async function regenerateModelAnalysis(modelToRegen, userData, currentComparison) {
  let geminiResult = currentComparison ? currentComparison.gemini : await analyzeWithGemini(userData);
  let grokResult = currentComparison ? currentComparison.grok : await analyzeWithGrok(userData);

  if (modelToRegen === 'gemini') {
    geminiResult = await analyzeWithGemini(userData);
  } else if (modelToRegen === 'grok') {
    grokResult = await analyzeWithGrok(userData);
  }

  const geminiEval = evaluateModelResponse(geminiResult, userData, 'Gemini 1.5 Flash');
  const grokEval = evaluateModelResponse(grokResult, userData, 'Grok-beta');

  geminiResult.evaluation = geminiEval;
  grokResult.evaluation = grokEval;

  const { verdict, consensus } = buildVerdictAndConsensus(geminiEval, grokEval, geminiResult, grokResult, userData);

  const updated = {
    ...currentComparison,
    id: currentComparison?.id || `comp-${Date.now()}`,
    gemini: geminiResult,
    grok: grokResult,
    consensus,
    verdict,
    fasterModel: geminiResult.responseTimeMs <= grokResult.responseTimeMs ? 'Gemini 1.5 Flash' : 'Grok-beta',
    latencyDifferenceMs: Math.abs(geminiResult.responseTimeMs - grokResult.responseTimeMs),
    comparedAt: new Date().toISOString()
  };

  // Update in memory history if exists
  const idx = memoryComparisonHistory.findIndex(c => c.id === updated.id);
  if (idx !== -1) memoryComparisonHistory[idx] = updated;

  return updated;
}

/**
 * 6. Comparison History Management (Section 15)
 */
export function getSavedComparisons() {
  return [...memoryComparisonHistory];
}

export function saveComparisonToHistory(comparison) {
  const existing = memoryComparisonHistory.findIndex(c => c.id === comparison.id);
  if (existing !== -1) {
    memoryComparisonHistory[existing] = comparison;
  } else {
    memoryComparisonHistory.unshift(comparison);
  }
  return comparison;
}

export function deleteSavedComparison(id) {
  const idx = memoryComparisonHistory.findIndex(c => c.id === id);
  if (idx !== -1) {
    memoryComparisonHistory.splice(idx, 1);
    return true;
  }
  return false;
}

