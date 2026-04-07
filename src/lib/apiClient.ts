import {
  EvaluationResult,
  ImprovementResult,
  InterviewQuestion,
  SessionEntry,
  SessionSummary,
} from "@/types/interview";

async function requestJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Request failed");
  }

  return (await response.json()) as T;
}

export const interviewApi = {
  generateQuestion: (role: string, index: number, askedQuestions: string[]) =>
    requestJson<Pick<InterviewQuestion, "question" | "type">>("/api/interview/question", {
      role,
      index,
      askedQuestions,
    }),
  evaluateAnswer: (role: string, question: string, answer: string) =>
    requestJson<EvaluationResult>("/api/interview/evaluate", { role, question, answer }),
  improveAnswer: (question: string, answer: string) =>
    requestJson<ImprovementResult>("/api/interview/improve", { question, answer }),
  generateSummary: (role: string, entries: SessionEntry[]) =>
    requestJson<SessionSummary>("/api/interview/summary", { role, entries }),
};
