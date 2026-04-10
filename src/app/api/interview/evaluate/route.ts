import { NextResponse } from "next/server";
import { z } from "zod";
import { aiSchemas, getStructuredAiResponse } from "@/lib/aiService";
import { hasOpenAiKey } from "@/lib/openai";
import { isRateLimited } from "@/lib/rateLimit";
import { clampInput, hasPromptInjectionRisk } from "@/lib/security";
import { fallbackEvaluation } from "@/utils/mockData";
import { evaluationPrompt } from "@/utils/prompts";

const bodySchema = z.object({
  role: z.string().trim().min(2, "Role is required.").max(80, "Role is too long."),
  question: z
    .string()
    .trim()
    .min(5, "Question is missing or too short.")
    .max(1000, "Question is too long."),
  answer: z
    .string()
    .trim()
    .min(2, "Please enter a longer answer before submitting.")
    .max(2500, "Answer is too long."),
});

export async function POST(request: Request) {
  let safeRole = "";
  let safeQuestion = "";
  let safeAnswer = "";

  try {
    if (isRateLimited(request)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait and try again." },
        { status: 429 },
      );
    }

    const rawBody = await request.json();
    const body = bodySchema.parse(rawBody);

    safeRole = clampInput(body.role, 80).trim();
    safeQuestion = clampInput(body.question, 1000).trim();
    safeAnswer = clampInput(body.answer, 2500).trim();

    if (!safeRole || !safeQuestion || !safeAnswer) {
      return NextResponse.json(
        { error: "Role, question, and answer are required." },
        { status: 400 },
      );
    }

    if (
      hasPromptInjectionRisk(safeRole) ||
      hasPromptInjectionRisk(safeQuestion) ||
      hasPromptInjectionRisk(safeAnswer)
    ) {
      return NextResponse.json(
        {
          error:
            "Input contains unsafe prompt-like instructions. Please rephrase your answer.",
        },
        { status: 400 },
      );
    }

    if (!hasOpenAiKey()) {
      return NextResponse.json(fallbackEvaluation(safeQuestion, safeAnswer, safeRole), { status: 200 });
    }

    const result = await getStructuredAiResponse(
      evaluationPrompt(safeRole, safeQuestion, safeAnswer),
      aiSchemas.evaluationSchema,
    );

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("Evaluate route error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: error.issues[0]?.message || "Invalid input.",
          issues: error.issues.map((issue) => ({
            path: issue.path,
            message: issue.message,
          })),
        },
        { status: 400 },
      );
    }

    // If provider output is malformed, return a safe fallback instead of hard failing.
    return NextResponse.json(
      fallbackEvaluation(
        safeQuestion || "Describe a project where you solved a meaningful problem.",
        safeAnswer || "I worked on a project and learned from it.",
        safeRole || "General Graduate Role",
      ),
      { status: 200 },
    );
  }
}