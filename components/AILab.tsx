"use client";

import { useState } from "react";
import ProviderSelector from "./ProviderSelector";
import type { ProviderId } from "@/lib/providers/types";
import {
  LANGUAGES,
  buildSystemPrompt,
  type OutputLang,
  type PromptKey,
} from "@/lib/prompts";

type UIState = "idle" | "loading" | "result" | "error";

const INPUT_MAX = 4000;

export default function AILab() {
  const [provider, setProvider] = useState<ProviderId>("gemini");
  const [apiKey, setApiKey] = useState("");
  const [outputLang, setOutputLang] = useState<OutputLang>("auto");
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [state, setState] = useState<UIState>("idle");

  const [reflection, setReflection] = useState("");
  const [reflectionState, setReflectionState] = useState<UIState>("idle");

  const callApi = async (mode: PromptKey) => {
    if (!input.trim()) return;
    if (input.length > INPUT_MAX) {
      setState("error");
      setErrorMsg(`입력이 너무 길어요 (현재 ${input.length.toLocaleString()}자 / 최대 ${INPUT_MAX.toLocaleString()}자). 줄여서 다시 시도해주세요.`);
      return;
    }
    if (!apiKey.trim()) {
      setState("error");
      setErrorMsg("먼저 API 키를 입력해주세요.");
      return;
    }

    setState("loading");
    setResult("");
    setErrorMsg("");
    setReflectionState("idle");
    setReflection("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider,
          apiKey,
          prompt: input,
          systemPrompt: buildSystemPrompt(mode, outputLang),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `요청 실패 (${res.status})`);
      }
      setResult(data.text || "");
      setState("result");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "알 수 없는 오류가 발생했습니다.";
      setErrorMsg(msg);
      setState("error");
    }
  };

  const generateReflection = async () => {
    if (!apiKey || !result) return;

    setReflectionState("loading");
    setReflection("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider,
          apiKey,
          prompt: `[방금 사용자가 분석한 입력]\n${input}\n\n[분석 결과]\n${result}`,
          systemPrompt: buildSystemPrompt("postPracticeReflection", outputLang),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `요청 실패 (${res.status})`);
      }
      setReflection(data.text || "");
      setReflectionState("result");
    } catch (e) {
      setReflection(e instanceof Error ? e.message : "알 수 없는 오류");
      setReflectionState("error");
    }
  };

  return (
    <section className="glass-card rounded-2xl p-8 shadow-2xl col-span-1 md:col-span-2 border-2 border-cyan-500/30">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center gap-2">
            비판적 사고 연구소 ✨
          </h2>
          <p className="text-cyan-300 mt-2">
            위에서 본 문제들(정보 홍수 · 빠른 생각 · 편식 정보)을 직접
            점검해보는 공간이에요. 평소 들었던 말, 뉴스 제목, 친구의 주장,
            나의 생각을 적고 AI에게 분석을 부탁해 보세요.
          </p>
        </div>
      </div>

      <ProviderSelector
        provider={provider}
        apiKey={apiKey}
        onProviderChange={setProvider}
        onApiKeyChange={setApiKey}
      />

      <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-4 mb-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs text-slate-400 font-semibold whitespace-nowrap">
            🌍 분석 결과 언어
          </label>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(LANGUAGES) as OutputLang[]).map((l) => (
              <button
                key={l}
                onClick={() => setOutputLang(l)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  outputLang === l
                    ? "bg-cyan-600 text-white"
                    : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
                }`}
              >
                {LANGUAGES[l].flag} {LANGUAGES[l].short}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed">
          💡 <strong>어학 공부 팁</strong>: 한국어로 입력하고 영어로 분석을
          받거나, 영어 뉴스 헤드라인을 입력하고 한국어로 분석을 받아보세요.
          비판적 사고 + 외국어 표현 학습을 동시에 할 수 있어요.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <label className="text-sm text-slate-400 font-semibold">
              분석하고 싶은 내용을 적어주세요:
            </label>
            <span
              className={`text-xs font-mono ${
                input.length > INPUT_MAX
                  ? "text-orange-400 font-bold"
                  : input.length > INPUT_MAX * 0.9
                  ? "text-yellow-400"
                  : "text-slate-500"
              }`}
              aria-live="polite"
            >
              {input.length.toLocaleString()} / {INPUT_MAX.toLocaleString()}자
            </span>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={INPUT_MAX}
            className={`w-full h-32 bg-slate-900/50 border rounded-xl p-4 text-slate-200 focus:outline-none transition-colors ${
              input.length >= INPUT_MAX
                ? "border-orange-500 focus:border-orange-400"
                : "border-slate-700 focus:border-cyan-400"
            }`}
            placeholder="예: '다들 그렇게 한다니까 이게 맞는 거 아닐까?' / 자주 보는 뉴스 제목 / SNS에서 본 주장 / 내 생각..."
          />
          <p className="text-xs text-slate-500 -mt-2">
            💡 한 번에 최대 {INPUT_MAX.toLocaleString()}자까지 분석할 수 있어요
            (한글 약 2,000자 또는 짧은 글 여러 개 분량).
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <button
                onClick={() => callApi("biasAnalysis")}
                disabled={state === "loading"}
                className="bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all"
              >
                편향성 분석
              </button>
              <p className="text-xs text-slate-400 leading-snug px-1">
                입력 내용에 숨어 있는{" "}
                <strong className="text-cyan-300">편향과 논리 오류</strong>를
                AI가 짚어줘요.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => callApi("innerDialogue")}
                disabled={state === "loading"}
                className="bg-purple-600 hover:bg-purple-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all"
              >
                내면의 대화
              </button>
              <p className="text-xs text-slate-400 leading-snug px-1">
                답 대신{" "}
                <strong className="text-purple-300">스스로 깊이 생각하게 하는 질문</strong>
                을 던져줘요.
              </p>
            </div>
          </div>
          <div className="bg-slate-900/60 border border-cyan-500/20 rounded-lg p-3 text-center">
            <p className="text-xs text-cyan-300 leading-relaxed">
              💡 같은 입력으로{" "}
              <strong>두 버튼을 모두 눌러보고</strong> 오른쪽의 분석 결과를{" "}
              <strong>비교해 보세요</strong>. 편향성 분석은 &lsquo;어떻게 틀렸는지&rsquo;를,
              내면의 대화는 &lsquo;무엇을 더 물어야 하는지&rsquo;를 알려줘요.
            </p>
          </div>
        </div>

        <div className="bg-slate-900/80 rounded-xl p-6 border border-slate-700 min-h-[200px] flex flex-col justify-center relative overflow-hidden">
          {state === "idle" && (
            <div className="text-center text-slate-500 italic">
              결과가 여기에 표시됩니다.
            </div>
          )}
          {state === "loading" && (
            <div className="flex flex-col items-center gap-4">
              <div className="loading-spinner" />
              <p className="text-cyan-400 animate-pulse">분석 중...</p>
            </div>
          )}
          {state === "result" && (
            <div className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap max-h-[300px] overflow-y-auto pr-2">
              {result}
            </div>
          )}
          {state === "error" && (
            <div className="text-orange-400 text-sm">
              <p className="font-semibold mb-2">⚠️ 오류 발생</p>
              <p className="text-slate-300">{errorMsg}</p>
            </div>
          )}
        </div>
      </div>

      {state === "result" && (
        <div className="mt-10 pt-8 border-t border-slate-700">
          <h3 className="text-2xl font-bold text-pink-400 mb-3 flex items-center gap-2">
            ✨ 이 분석에 대한 AI 시대 적응 의견
          </h3>
          <p className="text-slate-300 mb-6 leading-relaxed">
            방금 입력한 내용과 분석 결과를 바탕으로,{" "}
            <strong>AI 시대를 똑똑하게 살아가는 법</strong>에 대한 나만의
            맞춤 조언을 받아볼 수 있어요.
          </p>
          <div className="bg-slate-900/80 rounded-xl p-6 border border-slate-700 min-h-[200px] flex flex-col">
            {reflectionState === "idle" && (
              <div className="flex flex-col items-center justify-center gap-4 text-center py-6">
                <p className="text-slate-400 text-sm">
                  버튼을 누르면 방금 한 분석을 바탕으로 개인 맞춤 통찰을
                  만들어 드려요.
                </p>
                <button
                  onClick={generateReflection}
                  className="bg-pink-600 hover:bg-pink-500 text-white font-bold py-3 px-8 rounded-xl transition-all"
                >
                  ✨ AI 시대 적응 의견 받기
                </button>
              </div>
            )}
            {reflectionState === "loading" && (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-6">
                <div className="loading-spinner" />
                <p className="text-pink-400 animate-pulse">통찰 생성 중...</p>
              </div>
            )}
            {reflectionState === "result" && (
              <div className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap max-h-[400px] overflow-y-auto pr-2">
                {reflection}
              </div>
            )}
            {reflectionState === "error" && (
              <div className="text-orange-400 text-sm">
                <p className="font-semibold mb-2">⚠️ 의견 생성 실패</p>
                <p className="text-slate-300">{reflection}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
