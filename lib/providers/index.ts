import { generateText } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createAnthropic } from "@ai-sdk/anthropic";
import { createOpenAI } from "@ai-sdk/openai";
import { PROVIDERS, type ChatRequest, type ProviderId } from "./types";

export async function callProvider(req: ChatRequest): Promise<string> {
  const { provider, apiKey, prompt, systemPrompt } = req;
  const info = PROVIDERS[provider];
  if (!info) throw new Error(`지원하지 않는 provider: ${provider}`);

  const model = buildModel(provider, apiKey, info.modelId);

  const { text } = await generateText({
    model,
    system: systemPrompt,
    prompt,
    maxTokens: 1024,
    maxRetries: 1,
  });

  return text;
}

function buildModel(provider: ProviderId, apiKey: string, modelId: string) {
  switch (provider) {
    case "gemini": {
      const google = createGoogleGenerativeAI({ apiKey });
      return google(modelId);
    }
    case "claude": {
      const anthropic = createAnthropic({ apiKey });
      return anthropic(modelId);
    }
    case "openai": {
      const openai = createOpenAI({ apiKey });
      return openai(modelId);
    }
  }
}

export { PROVIDERS } from "./types";
export type { ProviderId, ProviderInfo, ChatRequest, ChatResponse } from "./types";
