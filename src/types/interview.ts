export type RoleOption = {
  id: string;
  label: string;
  description: string;
};

export type InterviewQuestionType =
  | "technical"
  | "behavioral"
  | "situational"
  | "problem-solving";

export type InterviewQuestion = {
  id: string;
  role: string;
  question: string;
  type: InterviewQuestionType;
  index: number;
};

export type EvaluationResult = {
  overallScore: number;
  clarityScore: number;
  structureScore: number;
  relevanceScore: number;
  confidenceScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  summary: string;
};

export type ImprovementResult = {
  improvedAnswer: string;
  changesMade: string[];
  learningTips: string[];
};

export type SessionEntry = {
  question: InterviewQuestion;
  answer: string;
  evaluation: EvaluationResult;
  improvement?: ImprovementResult;
};

export type SessionSummary = {
  role: string;
  completedQuestions: number;
  averageOverallScore: number;
  averageClarityScore: number;
  averageStructureScore: number;
  averageRelevanceScore: number;
  averageConfidenceScore: number;
  keyStrengths: string[];
  keyAreasForImprovement: string[];
  motivationalNote: string;
};
