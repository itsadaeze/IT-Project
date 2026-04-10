import {
  EvaluationResult,
  ImprovementResult,
  InterviewQuestionType,
  SessionEntry,
  SessionSummary,
} from "@/types/interview";

const QUESTION_TYPES: InterviewQuestionType[] = [
  "technical",
  "behavioral",
  "situational",
  "problem-solving",
];

export const fallbackQuestion = (role: string, index: number) => ({
  question: `For a ${role} role, describe a project where you solved a meaningful problem and explain your approach.`,
  type: QUESTION_TYPES[index % QUESTION_TYPES.length],
});

const STOP_WORDS = new Set([
  "the",
  "a",
  "an",
  "and",
  "or",
  "to",
  "for",
  "of",
  "in",
  "on",
  "at",
  "with",
  "is",
  "are",
  "was",
  "were",
  "be",
  "as",
  "i",
  "my",
  "we",
  "our",
  "you",
  "your",
  "it",
  "this",
  "that",
]);

function extractKeywords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
}

function clampScore(score: number): number {
  return Math.max(25, Math.min(95, Math.round(score)));
}

export const fallbackEvaluation = (question: string, answer: string, role: string): EvaluationResult => {
  const safeAnswer = answer.trim();
  const words = safeAnswer ? safeAnswer.split(/\s+/).length : 0;
  const sentences = safeAnswer ? safeAnswer.split(/[.!?]+/).filter(Boolean).length : 0;
  const hasNumbers = /\d/.test(safeAnswer);
  const hasStructureSignals = /(first|then|finally|result|because|therefore|impact|outcome)/i.test(
    safeAnswer,
  );

  const questionKeywords = new Set(extractKeywords(question));
  const answerKeywords = extractKeywords(safeAnswer);
  const overlapCount = answerKeywords.filter((word) => questionKeywords.has(word)).length;
  const relevanceRatio = questionKeywords.size
    ? Math.min(1, overlapCount / Math.max(2, questionKeywords.size * 0.35))
    : 0.4;

  const clarityScore = clampScore(40 + Math.min(words, 120) * 0.35 + (sentences >= 2 ? 8 : 0));
  const structureScore = clampScore(38 + (hasStructureSignals ? 18 : 0) + Math.min(sentences, 4) * 7);
  const relevanceScore = clampScore(35 + relevanceRatio * 45 + (words > 18 ? 5 : 0));
  const confidenceScore = clampScore(
    42 + Math.min(words, 100) * 0.22 + (hasNumbers ? 8 : 0) + (/(led|owned|delivered|improved|built)/i.test(safeAnswer) ? 7 : 0),
  );
  const overallScore = clampScore(
    clarityScore * 0.25 +
      structureScore * 0.25 +
      relevanceScore * 0.3 +
      confidenceScore * 0.2,
  );

  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const suggestions: string[] = [];

  if (words >= 25) strengths.push("You provided enough detail to evaluate your thinking.");
  else weaknesses.push("Your answer is too brief and misses important context.");

  if (hasStructureSignals || sentences >= 3) strengths.push("Your response shows a clear flow of ideas.");
  else weaknesses.push("The answer needs a clearer structure (situation -> action -> result).");

  if (relevanceScore >= 65) strengths.push("You stayed reasonably aligned with the question.");
  else weaknesses.push("Parts of the response are not tightly linked to the question.");

  if (hasNumbers) strengths.push("You included measurable impact, which increases credibility.");
  else suggestions.push("Add at least one measurable result (time saved, percentage improved, users impacted).");

  suggestions.push("Use STAR format: Situation, Task, Action, and Result.");
  suggestions.push("Keep key points concise and emphasize your specific contribution.");

  const summary =
    overallScore >= 75
      ? `Strong answer for a ${role} interview. Tighten phrasing and keep outcomes measurable.`
      : overallScore >= 55
        ? `Solid start. With clearer structure and stronger impact details, this can become interview-ready.`
        : `This answer needs improvement. Add context, concrete actions, and a clear result to make it stronger.`;

  return {
    overallScore,
    clarityScore,
    structureScore,
    relevanceScore,
    confidenceScore,
    strengths: strengths.length ? strengths : ["You made an effort to respond to the prompt."],
    weaknesses: weaknesses.length
      ? weaknesses
      : ["The answer can still be improved with clearer structure and stronger evidence."],
    suggestions: suggestions.slice(0, 3),
    summary,
  };
};

export const fallbackImprovement = (question: string, answer: string): ImprovementResult => {
  const safeAnswer = answer.trim();
  const shortResponse = safeAnswer.length < 60;

  const improvedAnswer = shortResponse
    ? `In a recent project, I faced a challenge directly related to this question: "${question}". I first clarified the goal and identified the main problem with my team. Then I implemented a focused solution, validated it through testing, and tracked the impact. As a result, we improved delivery quality and reduced rework. This experience strengthened my problem-solving, communication, and ownership in a professional setting.`
    : `To answer this clearly, I would frame it in a structured way. ${safeAnswer} I focused on understanding the problem first, then delivered a practical solution with clear collaboration and follow-through. The key result was measurable impact, and I learned how to communicate decisions and outcomes more effectively in a professional context.`;

  return {
    improvedAnswer,
    changesMade: [
      "Reframed the response into a clearer interview structure.",
      "Strengthened professional tone and removed vague wording.",
      "Added stronger action-and-result emphasis for credibility.",
    ],
    learningTips: [
      "Use STAR format to keep answers easy to follow.",
      "State your direct contribution using active verbs (I led, I built, I improved).",
      "Always include one concrete result to show impact.",
    ],
  };
};

export const fallbackSummary = (role: string, entries: SessionEntry[]): SessionSummary => {
  const count = entries.length || 1;
  const totals = entries.reduce(
    (acc, item) => {
      acc.overall += item.evaluation.overallScore;
      acc.clarity += item.evaluation.clarityScore;
      acc.structure += item.evaluation.structureScore;
      acc.relevance += item.evaluation.relevanceScore;
      acc.confidence += item.evaluation.confidenceScore;
      return acc;
    },
    { overall: 0, clarity: 0, structure: 0, relevance: 0, confidence: 0 },
  );

  return {
    role,
    completedQuestions: entries.length,
    averageOverallScore: Math.round(totals.overall / count),
    averageClarityScore: Math.round(totals.clarity / count),
    averageStructureScore: Math.round(totals.structure / count),
    averageRelevanceScore: Math.round(totals.relevance / count),
    averageConfidenceScore: Math.round(totals.confidence / count),
    keyStrengths: ["Willingness to provide concrete examples", "Positive growth mindset"],
    keyAreasForImprovement: ["Stronger structure", "More quantified outcomes"],
    motivationalNote:
      "You are building strong interview momentum. Keep practicing with concise, impact-focused answers.",
  };
};
