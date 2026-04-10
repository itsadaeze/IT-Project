import { z } from "zod";
import {
  getAiProvider,
  getMistralApiKey,
  getMistralModelName,
  getOpenAiClient,
  getOpenAiModelName,
} from "@/lib/openai";

const questionSchema = z.object({
  question: z.string().min(10),
  type: z.enum(["technical", "behavioral", "situational", "problem-solving"]),
});

const evaluationSchema = z.object({
  overallScore: z.number().min(0).max(100),
  clarityScore: z.number().min(0).max(100),
  structureScore: z.number().min(0).max(100),
  relevanceScore: z.number().min(0).max(100),
  confidenceScore: z.number().min(0).max(100),
  strengths: z.array(z.string()).min(1),
  weaknesses: z.array(z.string()).min(1),
  suggestions: z.array(z.string()).min(1),
  summary: z.string().min(10),
});

const improvementSchema = z.object({
  improvedAnswer: z.string().min(20),
  changesMade: z.array(z.string()).min(1),
  learningTips: z.array(z.string()).min(1),
});

const summarySchema = z.object({
  role: z.string().min(2),
  completedQuestions: z.number().min(0),
  averageOverallScore: z.number().min(0).max(100),
  averageClarityScore: z.number().min(0).max(100),
  averageStructureScore: z.number().min(0).max(100),
  averageRelevanceScore: z.number().min(0).max(100),
  averageConfidenceScore: z.number().min(0).max(100),
  keyStrengths: z.array(z.string()).min(1),
  keyAreasForImprovement: z.array(z.string()).min(1),
  motivationalNote: z.string().min(10),
});

export async function getStructuredAiResponse<T>(
  prompt: string,
  schema: z.ZodSchema<T>,
): Promise<T> {
  const maxAttempts = 2;
  const timeoutMs = 25000;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const responseText = await Promise.race([
        requestAiText(prompt),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("AI request timed out.")), timeoutMs),
        ),
      ]);

      const text = responseText?.trim();
      if (!text) {
        throw new Error("AI returned an empty response.");
      }

      const parsed = JSON.parse(text) as unknown;
      const normalized = normalizeKnownStringArrays(parsed);
      return schema.parse(normalized);
    } catch (error) {
      lastError = error;
      if (attempt === maxAttempts) {
        break;
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error("AI request failed.");
}

function normalizeKnownStringArrays(payload: unknown): unknown {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return payload;
  }

  const result: Record<string, unknown> = { ...(payload as Record<string, unknown>) };
  const keys = [
    "strengths",
    "weaknesses",
    "suggestions",
    "changesMade",
    "learningTips",
    "keyStrengths",
    "keyAreasForImprovement",
  ];

  for (const key of keys) {
    const value = result[key];
    if (!Array.isArray(value)) continue;
    result[key] = value.map((item) => toReadableString(item)).filter(Boolean);
  }

  return result;
}

function toReadableString(value: unknown): string {
  if (typeof value === "string") {
    return value.trim();
  }
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    const direct =
      obj.text ??
      obj.message ??
      obj.value ??
      obj.suggestion ??
      obj.summary ??
      obj.reason;
    if (typeof direct === "string") {
      return direct.trim();
    }
    return JSON.stringify(obj);
  }
  return String(value ?? "").trim();
}

async function requestAiText(prompt: string): Promise<string> {
  if (getAiProvider() === "mistral") {
    return requestMistralText(prompt);
  }
  return requestOpenAiText(prompt);
}

async function requestOpenAiText(prompt: string): Promise<string> {
  const client = getOpenAiClient();
  const response = await client.responses.create({
    model: getOpenAiModelName(),
    input: prompt,
    temperature: 0.2,
  });
  return response.output_text ?? "";
}

type MistralChatResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
};

async function requestMistralText(prompt: string): Promise<string> {
  const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getMistralApiKey()}`,
    },
    body: JSON.stringify({
      model: getMistralModelName(),
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`Mistral request failed with status ${response.status}.`);
  }

  const data = (await response.json()) as MistralChatResponse;
  return data.choices?.[0]?.message?.content ?? "";
}

export const aiSchemas = {
  questionSchema,
  evaluationSchema,
  improvementSchema,
  summarySchema,
};
