import { NextResponse } from "next/server";
import { z } from "zod";
import { aiSchemas, getStructuredAiResponse } from "@/lib/aiService";
import { hasOpenAiKey } from "@/lib/openai";
import { isRateLimited } from "@/lib/rateLimit";
import { clampInput, hasPromptInjectionRisk } from "@/lib/security";
import { fallbackImprovement } from "@/utils/mockData";
import { improveAnswerPrompt } from "@/utils/prompts";

const bodySchema = z.object({
  question: z.string().min(5).max(400),
  answer: z.string().min(2).max(2500),
});

export async function POST(request: Request) {
  try {
    if (isRateLimited(request)) {
      return NextResponse.json({ error: "Too many requests. Please wait and try again." }, { status: 429 });
    }

    const body = bodySchema.parse(await request.json());
    const safeQuestion = clampInput(body.question, 400);
    const safeAnswer = clampInput(body.answer, 2500);
    if (hasPromptInjectionRisk(safeQuestion) || hasPromptInjectionRisk(safeAnswer)) {
      return NextResponse.json(
        { error: "Input contains unsafe prompt-like instructions. Please rephrase your answer." },
        { status: 400 },
      );
    }

    if (!hasOpenAiKey()) {
      return NextResponse.json(fallbackImprovement, { status: 200 });
    }

    const result = await getStructuredAiResponse(
      improveAnswerPrompt(safeQuestion, safeAnswer),
      aiSchemas.improvementSchema,
    );
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Please enter a longer answer before requesting improvement." }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to improve answer." }, { status: 500 });
  }
}
