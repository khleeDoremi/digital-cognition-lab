export default function BiasFlow() {
  return (
    <div className="mt-8 flex flex-col items-center justify-center space-y-4">
      <div className="bg-slate-800 border border-slate-600 p-3 rounded-lg text-center w-full max-w-sm">
        📱 개인화 정보 노출
      </div>
      <div className="text-orange-400 text-xl font-bold">⬇️</div>
      <div className="bg-slate-800 border border-orange-500/50 p-3 rounded-lg text-center w-full max-w-sm">
        🔥 감정 및 분노 자극
      </div>
      <div className="text-orange-400 text-xl font-bold">⬇️</div>
      <div className="bg-slate-800 border border-cyan-500/50 p-3 rounded-lg text-center w-full max-w-sm">
        🔁 확증 편향 강화
      </div>
    </div>
  );
}
