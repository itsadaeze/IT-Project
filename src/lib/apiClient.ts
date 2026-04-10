import {
  EvaluationResult,
  ImprovementResult,
  InterviewQuestion,
  SessionEntry,
  SessionSummary,
} from "@/types/interview";

type ApiErrorPayload = {
  error?: string;
  issues?: Array<{
    path?: (string | number)[];
    message?: string;
  }>;
};

async function requestJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const rawText = await response.text();

  if (!response.ok) {
    let message = `Request failed (${response.status})`;

    try {
      const payload = JSON.parse(rawText) as ApiErrorPayload;

      if (payload?.issues?.length) {
        const firstIssue = payload.issues[0];
        const field = firstIssue?.path?.[0];
        const issueMessage = firstIssue?.message;

        if (field && issueMessage) {
          message = `${String(field)}: ${issueMessage}`;
        } else if (issueMessage) {
          message = issueMessage;
        }
      } else if (payload?.error) {
        message = payload.error;
      }
    } catch {
      if (rawText) {
        message = rawText;
      }
    }

    throw new Error(message);
  }

  return JSON.parse(rawText) as T;
}

export const interviewApi = {
  generateQuestion: (role: string, index: number, askedQuestions: string[]) =>
    requestJson<Pick<InterviewQuestion, "question" | "type">>(
      "/api/interview/question",
      {
        role: role.trim(),
        index,
        askedQuestions,
      },
    ),

  evaluateAnswer: (role: string, question: string, answer: string) => {
    const safeRole = role?.trim();
    const safeQuestion = question?.trim();
    const safeAnswer = answer?.trim();

    if (!safeRole || safeRole.length < 2) {
      throw new Error("Role is required.");
    }

    if (!safeQuestion || safeQuestion.length < 5) {
      throw new Error("Question is missing or too short.");
    }

    if (!safeAnswer || safeAnswer.length < 2) {
      throw new Error("Please enter a longer answer before submitting.");
    }

    return requestJson<EvaluationResult>("/api/interview/evaluate", {
      role: safeRole,
      question: safeQuestion,
      answer: safeAnswer,
    });
  },

  improveAnswer: (question: string, answer: string) =>
    requestJson<ImprovementResult>("/api/interview/improve", {
      question: question.trim(),
      answer: answer.trim(),
    }),

  generateSummary: (role: string, entries: SessionEntry[]) =>
    requestJson<SessionSummary>("/api/interview/summary", {
      role: role.trim(),
      entries,
    }),
};