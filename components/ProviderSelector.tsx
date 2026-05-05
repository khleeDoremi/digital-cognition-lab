"use client";

import { useEffect, useState } from "react";
import { PROVIDERS, type ProviderId } from "@/lib/providers/types";

interface Props {
  provider: ProviderId;
  apiKey: string;
  onProviderChange: (p: ProviderId) => void;
  onApiKeyChange: (key: string) => void;
}

const STORAGE_PREFIX = "dcl-apikey-";

export default function ProviderSelector({
  provider,
  apiKey,
  onProviderChange,
  onApiKeyChange,
}: Props) {
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + provider);
    if (saved && saved !== apiKey) {
      onApiKeyChange(saved);
    }
  }, [provider]);

  const handleKeyChange = (val: string) => {
    onApiKeyChange(val);
    if (val) {
      localStorage.setItem(STORAGE_PREFIX + provider, val);
    } else {
      localStorage.removeItem(STORAGE_PREFIX + provider);
    }
  };

  const info = PROVIDERS[provider];

  return (
    <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-4 mb-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-3">
        {(Object.keys(PROVIDERS) as ProviderId[]).map((p) => (
          <button
            key={p}
            onClick={() => onProviderChange(p)}
            className={`py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
              provider === p
                ? "bg-cyan-600 text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
            }`}
          >
            {PROVIDERS[p].name}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-xs text-slate-400 flex justify-between items-center">
          <span>API 키 ({info.name})</span>
          <a
            href={info.apiKeyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 underline"
          >
            키 발급받기 →
          </a>
        </label>
        <div className="relative">
          <input
            type={showKey ? "text" : "password"}
            value={apiKey}
            onChange={(e) => handleKeyChange(e.target.value)}
            placeholder={info.apiKeyHint}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 pr-20 text-slate-200 text-sm focus:outline-none focus:border-cyan-400"
          />
          <button
            type="button"
            onClick={() => setShowKey(!showKey)}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-xs bg-slate-700 hover:bg-slate-600 rounded text-slate-300"
          >
            {showKey ? "숨김" : "표시"}
          </button>
        </div>
        <p className="text-xs text-slate-500">
          🔒 키는 브라우저에만 저장되며 서버는 매 요청 시 프록시 역할만 수행합니다.
        </p>
      </div>
    </div>
  );
}
