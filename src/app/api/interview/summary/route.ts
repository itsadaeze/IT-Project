import { NextResponse } from "next/server";
import { z } from "zod";
import { aiSchemas, getStructuredAiResponse } from "@/lib/aiService";
import { hasOpenAiKey } from "@/lib/openai";
import { isRateLimited } from "@/lib/rateLimit";
import { clampInput, hasPromptInjectionRisk } from "@/lib/security";
import { SessionEntry } from "@/types/interview";
import { fallbackSummary } from "@/utils/mockData";
import { summaryPrompt } from "@/utils/prompts";

const bodySchema = z.object({
  role: z.string().min(2).max(80),
  entries: z.array(z.custom<SessionEntry>()).max(20).default([]),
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
      return NextResponse.json(fallbackSummary(safeRole, body.entries), { status: 200 });
    }

    const result = await getStructuredAiResponse(
      summaryPrompt(safeRole, JSON.stringify(body.entries)),
      aiSchemas.summarySchema,
    );
    return NextResponse.json(result, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Failed to generate session summary." }, { status: 500 });
  }
}
