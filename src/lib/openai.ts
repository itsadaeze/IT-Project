import OpenAI from "openai";

let openaiClient: OpenAI | null = null;

export type AiProvider = "openai" | "mistral";

export const getAiProvider = (): AiProvider =>
  (process.env.AI_PROVIDER as AiProvider | undefined) ?? "openai";

const hasConfiguredSecret = (value: string | undefined) => {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  if (!normalized) return false;
  if (normalized.includes("your_")) return false;
  if (normalized.includes("example")) return false;
  if (normalized.includes("placeholder")) return false;
  return true;
};

export const hasOpenAiKey = () => {
  const provider = getAiProvider();
  if (provider === "mistral") {
    return hasConfiguredSecret(process.env.MISTRAL_API_KEY);
  }
  return hasConfiguredSecret(process.env.OPENAI_API_KEY);
};

export const getOpenAiClient = () => {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("Missing OPENAI_API_KEY");
  }

  if (!openaiClient) {
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  return openaiClient;
};

export const getOpenAiModelName = () => process.env.OPENAI_MODEL ?? "gpt-4.1-mini";

export const getMistralModelName = () => process.env.MISTRAL_MODEL ?? "ministral-8b-latest";

export const getMistralApiKey = () => {
  if (!process.env.MISTRAL_API_KEY) {
    throw new Error("Missing MISTRAL_API_KEY");
  }
  return process.env.MISTRAL_API_KEY;
};
