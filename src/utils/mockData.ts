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

export const fallbackEvaluation: EvaluationResult = {
  overallScore: 72,
  clarityScore: 74,
  structureScore: 70,
  relevanceScore: 73,
  confidenceScore: 71,
  strengths: [
    "You answered with practical context.",
    "You showed ownership of your work.",
  ],
  weaknesses: [
    "The answer could follow a clearer structure.",
    "Impact metrics were not specific enough.",
  ],
  suggestions: [
    "Use a STAR-style format for flow.",
    "Add one measurable result to strengthen credibility.",
  ],
  summary:
    "Good baseline response. With tighter structure and clearer impact, this can become interview-ready.",
};

export const fallbackImprovement: ImprovementResult = {
  improvedAnswer:
    "In my recent project, I identified a recurring issue that slowed user workflows. I first clarified the root cause by reviewing user feedback and system logs, then proposed a focused solution with my team. I implemented the key changes in phases, tested each update, and tracked the outcome. As a result, task completion time improved and user complaints dropped. This experience strengthened my problem-solving and communication skills in a real delivery environment.",
  changesMade: [
    "Reorganized the response into a clear beginning, action, and result flow.",
    "Improved professional tone and removed vague wording.",
    "Added outcome-focused language to highlight impact.",
  ],
  learningTips: [
    "Start with context, then actions, then measurable results.",
    "Use specific verbs to show ownership.",
    "End with what you learned or improved.",
  ],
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
