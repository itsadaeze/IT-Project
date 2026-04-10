import { EvaluationResult, ImprovementResult, SessionSummary } from "@/types/interview";

export const questionGenerationPrompt = (role: string, askedQuestions: string[]) => `
You are a professional interviewer for ${role} positions.
Generate exactly one realistic interview question for students and early professionals.

Requirements:
- Ask one interview question only.
- The question must be clear, concise, and interview-appropriate.
- Keep the question under 250 characters.
- Do not include explanations, bullet points, or extra text.
- The question type should be one of: technical, behavioral, situational, problem-solving.
- Avoid repeating previously asked questions.
- Keep complexity at junior to early-career level.

Previously asked questions:
${askedQuestions.length ? askedQuestions.map((q, i) => `${i + 1}. ${q}`).join("\n") : "None"}

Return strict JSON only:
{
  "question": "string",
  "type": "technical | behavioral | situational | problem-solving"
}
`;

export const evaluationPrompt = (role: string, question: string, answer: string) => `
You are an interview evaluator. Evaluate the candidate answer for a ${role} interview.

Question:
${question}

Candidate answer:
${answer}

Scoring rules:
- Score each category from 0 to 100.
- Be fair, constructive, specific, and encouraging.
- Assess substance and interview quality, not only grammar.
- If the answer is weak, still provide practical improvements.

Return strict JSON only with this shape:
${JSON.stringify(
  {
    overallScore: 0,
    clarityScore: 0,
    structureScore: 0,
    relevanceScore: 0,
    confidenceScore: 0,
    strengths: ["..."],
    weaknesses: ["..."],
    suggestions: ["..."],
    summary: "short encouraging summary",
  } satisfies EvaluationResult,
  null,
  2,
)}
`;

export const improveAnswerPrompt = (question: string, answer: string) => `
You are an expert interview coach.
Improve the candidate answer while preserving the original intent.
Make it clearer, more structured, professional, and interview-ready.

Question:
${question}

Original answer:
${answer}

Return strict JSON only with this shape:
${JSON.stringify(
  {
    improvedAnswer: "string",
    changesMade: ["..."],
    learningTips: ["..."],
  } satisfies ImprovementResult,
  null,
  2,
)}
`;

export const summaryPrompt = (role: string, entriesJson: string) => `
You are an interview coach generating a final session summary.
Role practiced: ${role}
Session entries:
${entriesJson}

Return strict JSON only with this shape:
${JSON.stringify(
  {
    role,
    completedQuestions: 0,
    averageOverallScore: 0,
    averageClarityScore: 0,
    averageStructureScore: 0,
    averageRelevanceScore: 0,
    averageConfidenceScore: 0,
    keyStrengths: ["..."],
    keyAreasForImprovement: ["..."],
    motivationalNote: "string",
  } satisfies SessionSummary,
  null,
  2,
)}
`;
