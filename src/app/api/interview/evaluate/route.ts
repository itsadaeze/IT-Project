import { NextResponse } from "next/server";
import { z } from "zod";
import { aiSchemas, getStructuredAiResponse } from "@/lib/aiService";
import { hasOpenAiKey } from "@/lib/openai";
import { isRateLimited } from "@/lib/rateLimit";
import { clampInput, hasPromptInjectionRisk } from "@/lib/security";
import { fallbackEvaluation } from "@/utils/mockData";
import { evaluationPrompt } from "@/utils/prompts";

const bodySchema = z.object({
  role: z.string().min(2).max(80),
  question: z.string().min(5).max(400),
  answer: z.string().min(2).max(2500),
});

export async function POST(request: Request) {
  try {
    if (isRateLimited(request)) {
      return NextResponse.json({ error: "Too many requests. Please wait and try again." }, { status: 429 });
    }

    const body = bodySchema.parse(await request.json());
    const safeRole = clampInput(body.role, 80);
    const safeQuestion = clampInput(body.question, 400);
    const safeAnswer = clampInput(body.answer, 2500);
    if (
      hasPromptInjectionRisk(safeRole) ||
      hasPromptInjectionRisk(safeQuestion) ||
      hasPromptInjectionRisk(safeAnswer)
    ) {
      return NextResponse.json(
        { error: "Input contains unsafe prompt-like instructions. Please rephrase your answer." },
        { status: 400 },
      );
    }

    if (!hasOpenAiKey()) {
      return NextResponse.json(fallbackEvaluation, { status: 200 });
    }

    const result = await getStructuredAiResponse(
      evaluationPrompt(safeRole, safeQuestion, safeAnswer),
      aiSchemas.evaluationSchema,
    );
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Please enter a longer answer before submitting." }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to evaluate answer." }, { status: 500 });
  }
}
