import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 시대, 내 생각 지키는 법 | AIX Co.,Ltd.",
  description:
    "초·중·고 학생을 위한 비판적 사고 연구소. AI에게 분석을 맡기고 내 생각의 편향을 점검해보세요. 멀티 LLM(Gemini/Claude/OpenAI) 지원.",
  keywords: [
    "비판적 사고",
    "AI 교육",
    "미디어 리터러시",
    "인지 편향",
    "AIX",
    "AIX Hub Korea",
  ],
  authors: [{ name: "AIX Co.,Ltd." }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="antialiased min-h-screen pb-20">{children}</body>
    </html>
  );
}
