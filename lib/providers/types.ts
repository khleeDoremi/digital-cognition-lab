export type ProviderId = "gemini" | "claude" | "openai";

export interface ProviderInfo {
  id: ProviderId;
  name: string;
  modelId: string;
  apiKeyHint: string;
  apiKeyUrl: string;
  description: string;
}

export const PROVIDERS: Record<ProviderId, ProviderInfo> = {
  gemini: {
    id: "gemini",
    name: "Google Gemini",
    modelId: "gemini-2.5-flash-lite",
    apiKeyHint: "AIza...",
    apiKeyUrl: "https://aistudio.google.com/apikey",
    description: "Google AI Studio에서 무료 키 발급 가능 (free tier 한도 관대)",
  },
  claude: {
    id: "claude",
    name: "Anthropic Claude",
    modelId: "claude-sonnet-4-5",
    apiKeyHint: "sk-ant-...",
    apiKeyUrl: "https://console.anthropic.com/settings/keys",
    description: "Anthropic Console에서 키 발급 (유료)",
  },
  openai: {
    id: "openai",
    name: "OpenAI GPT",
    modelId: "gpt-4o",
    apiKeyHint: "sk-...",
    apiKeyUrl: "https://platform.openai.com/api-keys",
    description: "OpenAI Platform에서 키 발급 (유료)",
  },
};

export interface ChatRequest {
  provider: ProviderId;
  apiKey: string;
  prompt: string;
  systemPrompt: string;
}

export interface ChatResponse {
  text?: string;
  error?: string;
}
