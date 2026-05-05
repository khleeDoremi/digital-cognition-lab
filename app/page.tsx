import AILab from "@/components/AILab";
import BiasFlow from "@/components/BiasFlow";
import {
  AIImpactChart,
  CognitiveModeChart,
  InfoVolumeChart,
} from "@/components/Charts";

export default function Home() {
  return (
    <>
      <header className="pt-20 pb-12 px-6 text-center max-w-4xl mx-auto">
        <div className="text-6xl mb-6">🧠⚡🤖</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          AI 시대, <br />
          <span className="text-gradient">내 생각 지키는 법</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
          매일 쏟아지는 영상, 게시물, AI가 만든 글... 이 많은 정보 속에서
          우리 뇌는 깊이 생각하기보다 빠르게 반응하는 데 익숙해졌어요.
          알고리즘은 내가 좋아할 만한 것만 보여주고, AI는 정보를 더 빠르게
          만들어내요. 그렇다면 진짜 &lsquo;내 생각&rsquo;은 어떻게 지킬 수
          있을까요?
        </p>
        <div className="mt-8 bg-slate-800/50 border border-cyan-500/30 rounded-xl p-6 text-left">
          <p className="text-cyan-300 font-semibold mb-3 text-center">
            이 페이지에서 배우는 3단계
          </p>
          <ol className="text-slate-300 text-base leading-relaxed space-y-2">
            <li>
              <span className="text-cyan-400 font-bold">①</span> 우리 생각이
              어떻게 흐트러지는지 <strong>그림으로 살펴보기</strong>{" "}
              (1~4번 항목)
            </li>
            <li>
              <span className="text-cyan-400 font-bold">②</span>{" "}
              <strong>비판적 사고 연구소</strong>에서 AI에게 분석을 부탁하며
              내 생각 점검하기
            </li>
            <li>
              <span className="text-cyan-400 font-bold">③</span> 연습 후{" "}
              <strong>&lsquo;AI 시대를 똑똑하게 사는 법&rsquo;</strong>에
              대한 나만의 조언 받기
            </li>
          </ol>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="glass-card rounded-2xl p-8 shadow-2xl col-span-1 md:col-span-2">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400 border-b border-slate-700 pb-2">
            1. 매일 쏟아지는 정보의 홍수
          </h2>
          <p className="text-slate-300 mb-6 leading-relaxed">
            지금 우리는 30년 전 사람들보다 하루에 5배 많은 정보를 만나요.
            너무 많은 정보 앞에서 우리 뇌는 차분히 생각하기를 멈추고
            &lsquo;빠른 길&rsquo;부터 찾아요.
          </p>
          <InfoVolumeChart />
        </section>

        <section className="glass-card rounded-2xl p-8 shadow-2xl col-span-1">
          <h2 className="text-2xl font-bold mb-4 text-purple-400 border-b border-slate-700 pb-2">
            2. 빠른 생각에 갇힌 우리 뇌
          </h2>
          <p className="text-slate-300 mb-6 leading-relaxed">
            짧은 영상과 짧은 글에 익숙해진 우리는 긴 글을 차분히 읽기
            어려워요. 깊이 생각하는 &lsquo;느린 마음&rsquo; 대신 감정으로
            반응하는 &lsquo;빠른 마음&rsquo;에 갇혀버려요.
          </p>
          <CognitiveModeChart />
        </section>

        <section className="glass-card rounded-2xl p-8 shadow-2xl col-span-1">
          <h2 className="text-2xl font-bold mb-4 text-orange-400 border-b border-slate-700 pb-2">
            3. 알고리즘이 만드는 &lsquo;편식 정보&rsquo;
          </h2>
          <p className="text-slate-300 mb-6 leading-relaxed">
            유튜브·인스타·틱톡의 알고리즘은 내가 좋아할 만한 것만 골라서
            보여줘요. 그래서 &lsquo;많은 사람이 좋아요 누른 게 정답&rsquo;
            이라고 잘못 믿게 되기 쉬워요.
          </p>
          <BiasFlow />
        </section>

        <section className="glass-card rounded-2xl p-8 shadow-2xl col-span-1 md:col-span-2">
          <h2 className="text-2xl font-bold mb-4 text-pink-400 border-b border-slate-700 pb-2">
            4. AI 시대, 정보가 더 빠르게 늘어나요
          </h2>
          <p className="text-slate-300 mb-6 leading-relaxed">
            AI는 글·이미지·영상을 사람보다 훨씬 빠르게 만들어요. 우리가 스스로
            생각하지 않고 AI가 주는 답에만 의존하면, 진짜 판단하는 힘은 점점
            약해져요.
          </p>
          <AIImpactChart />
        </section>

        <AILab />

        <section className="glass-card rounded-2xl p-8 shadow-2xl col-span-1 md:col-span-2 border-2 border-cyan-500/30">
          <h2 className="text-2xl font-bold mb-3 text-white text-center">
            더 깊이 배우고 싶다면? 📩
          </h2>
          <p className="text-slate-300 text-center mb-6 leading-relaxed">
            학교·학급·동아리 단위 <strong>비판적 사고 교육</strong>이나
            <strong> AI 시대 미디어 리터러시 워크숍</strong>이 필요하신가요?
            <br />
            아래 이메일로 편하게 문의해 주세요. 학생·교사·학부모 모두 환영합니다.
          </p>
          <div className="flex flex-col items-center gap-3">
            <a
              href="mailto:aixhubkorea@gmail.com?subject=비판적 사고 교육 문의&body=안녕하세요, AIX Hub Korea 팀 귀하%0D%0A%0D%0A문의 내용:%0D%0A"
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-xl transition-all inline-flex items-center gap-2"
            >
              ✉️ aixhubkorea@gmail.com 으로 상담 요청
            </a>
            <p className="text-xs text-slate-400">
              버튼 클릭이 안 되면 메일 앱에서 위 주소로 직접 보내주세요.
            </p>
          </div>
        </section>
      </main>

      <footer className="mt-16 text-center text-slate-500 pb-8 px-6">
        <p className="mb-4">© 2026 AIX Co.,Ltd. All rights reserved.</p>
        <p className="text-xs max-w-2xl mx-auto">
          Digital Cognition Lab — 비판적 사고와 인지 편향 분석을 위한 멀티
          LLM 기반 학습 도구.
        </p>
      </footer>
    </>
  );
}
