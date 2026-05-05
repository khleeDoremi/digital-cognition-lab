import { NextRequest, NextResponse } from "next/server";
import { callProvider, PROVIDERS, type ChatRequest } from "@/lib/providers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<ChatRequest>;
    const { provider, apiKey, prompt, systemPrompt } = body;

    if (!provider || !apiKey || !prompt || !systemPrompt) {
      return NextResponse.json(
        { error: "필수 항목 누락: provider, apiKey, prompt, systemPrompt" },
        { status: 400 }
      );
    }

    if (!(provider in PROVIDERS)) {
      return NextResponse.json(
        { error: `지원하지 않는 provider: ${provider}` },
        { status: 400 }
      );
    }

    if (prompt.length > 4000) {
      return NextResponse.json(
        { error: "입력이 너무 깁니다 (최대 4000자)" },
        { status: 413 }
      );
    }

    const text = await callProvider({
      provider,
      apiKey,
      prompt,
      systemPrompt,
    });

    return NextResponse.json({ text });
  } catch (err: unknown) {
    const raw = err instanceof Error ? err.message : "알 수 없는 오류";
    const status = inferStatus(raw);
    const message = humanize(raw, status);
    return NextResponse.json({ error: message }, { status });
  }
}

function inferStatus(message: string): number {
  const lower = message.toLowerCase();
  if (lower.includes("api key") || lower.includes("unauthorized") || lower.includes("401")) {
    return 401;
  }
  if (lower.includes("rate limit") || lower.includes("quota") || lower.includes("429") || lower.includes("exceeded")) {
    return 429;
  }
  return 500;
}

function humanize(raw: string, status: number): string {
  if (status === 401) {
    return "API 키가 유효하지 않거나 권한이 없습니다. 키를 다시 확인해주세요.";
  }
  if (status === 429) {
    const retryMatch = raw.match(/retry in ([\d.]+)s/i);
    const retryHint = retryMatch ? ` (약 ${Math.ceil(parseFloat(retryMatch[1]))}초 후 재시도)` : "";
    return `사용량 한도(quota) 초과입니다${retryHint}. Free tier는 분당 요청 수가 제한됩니다. 잠시 후 다시 시도하거나, 다른 Provider로 전환하세요.`;
  }
  return raw;
}
