import { NextResponse } from "next/server";
import { z } from "zod";
import { aiSchemas, getStructuredAiResponse } from "@/lib/aiService";
import { hasOpenAiKey } from "@/lib/openai";
import { isRateLimited } from "@/lib/rateLimit";
import { clampInput, hasPromptInjectionRisk } from "@/lib/security";
import { fallbackQuestion } from "@/utils/mockData";
import { questionGenerationPrompt } from "@/utils/prompts";

const bodySchema = z.object({
  role: z.string().min(2).max(80),
  index: z.number().min(1),
  askedQuestions: z.array(z.string().max(1000)).max(20).default([]),
});

export async function POST(request: Request) {
  try {
    if (isRateLimited(request)) {
      return NextResponse.json({ error: "Too many requests. Please wait and try again." }, { status: 429 });
    }

    const body = bodySchema.parse(await request.json());
    const safeRole = clampInput(body.role, 80);
    if (hasPromptInjectionRisk(safeRole)) {
      return NextResponse.json({ error: "Role input looks unsafe. Please rephrase it." }, { status: 400 });
    }

    if (!hasOpenAiKey()) {
      return NextResponse.json(fallbackQuestion(safeRole, body.index), { status: 200 });
    }

    const result = await getStructuredAiResponse(
      questionGenerationPrompt(safeRole, body.askedQuestions),
      aiSchemas.questionSchema,
    );
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid request. Please check role and retry." }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to generate question." }, { status: 500 });
  }
}
