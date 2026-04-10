import { NextResponse } from "next/server";
import { z } from "zod";
import { aiSchemas, getStructuredAiResponse } from "@/lib/aiService";
import { hasOpenAiKey } from "@/lib/openai";
import { isRateLimited } from "@/lib/rateLimit";
import { clampInput, hasPromptInjectionRisk } from "@/lib/security";
import { fallbackImprovement } from "@/utils/mockData";
import { improveAnswerPrompt } from "@/utils/prompts";

const bodySchema = z.object({
  question: z.string().min(5).max(1000),
  answer: z.string().min(1).max(2500),
});

export async function POST(request: Request) {
  let safeQuestion = "";
  let safeAnswer = "";

  try {
    if (isRateLimited(request)) {
      return NextResponse.json({ error: "Too many requests. Please wait and try again." }, { status: 429 });
    }

    const body = bodySchema.parse(await request.json());
    safeQuestion = clampInput(body.question, 1000);
    safeAnswer = clampInput(body.answer, 2500);
    if (hasPromptInjectionRisk(safeQuestion) || hasPromptInjectionRisk(safeAnswer)) {
      return NextResponse.json(
        { error: "Input contains unsafe prompt-like instructions. Please rephrase your answer." },
        { status: 400 },
      );
    }

    if (!hasOpenAiKey()) {
      return NextResponse.json(fallbackImprovement(safeQuestion, safeAnswer), { status: 200 });
    }

    const result = await getStructuredAiResponse(
      improveAnswerPrompt(safeQuestion, safeAnswer),
      aiSchemas.improvementSchema,
    );
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Please enter an answer before requesting improvement." }, { status: 400 });
    }
    return NextResponse.json(
      fallbackImprovement(
        safeQuestion || "Tell me about a project where you solved a difficult problem.",
        safeAnswer || "I worked on a project and improved it.",
      ),
      { status: 200 },
    );
  }
}
