import { useState } from 'react';
import InputBox from './components/InputBox';
import OutputBox from './components/OutputBox';
import OptionBar from './components/OptionBar';
import { toChosung } from './utils/chosung';

const FAQ = [
  {
    q: '초성 변환기란 무엇인가요?',
    a: '한글 문장에서 각 글자의 첫 자음(초성)만 추출해 표시해주는 도구입니다. 예) "안녕하세요" → "ㅇㄴㅎㅅㅇ"',
  },
  {
    q: '어떤 문자는 왜 그대로 나오나요?',
    a: '영문, 숫자, 특수문자는 초성이 없으므로 원래 글자가 그대로 출력됩니다.',
  },
  {
    q: '띄어쓰기 유지 옵션은 무엇인가요?',
    a: '체크하면 원문의 띄어쓰기가 결과에도 그대로 유지됩니다. 해제하면 공백 없이 초성만 연속으로 출력됩니다.',
  },
  {
    q: '모바일에서도 사용할 수 있나요?',
    a: '네, 모바일 브라우저에서도 한글 입력 중 실시간으로 초성이 변환됩니다.',
  },
  {
    q: '입력한 내용이 저장되나요?',
    a: '아니요. 입력한 텍스트는 서버로 전송되지 않으며 브라우저 내에서만 처리됩니다.',
  },
];

export default function App() {
  const [input, setInput] = useState('');
  const [keepSpace, setKeepSpace] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const output = toChosung(input, keepSpace);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center">
          <span className="font-bold text-lg tracking-tight">초성 변환기</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* 히어로 타이틀 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">초성 변환기</h1>
          <p className="text-gray-500 text-sm">문장을 입력하면 실시간으로 초성으로 변환됩니다</p>
        </div>

        {/* 메인 컨텐츠 + 사이드 광고 */}
        <div className="flex gap-6 items-start">
          {/* 변환기 카드 */}
          <div className="flex-1 bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col gap-4">
            <InputBox value={input} onChange={setInput} />
            <OptionBar keepSpace={keepSpace} onChange={setKeepSpace} />
            <OutputBox value={output} />
          </div>

          {/* 우측 광고 슬롯 (데스크탑만) */}
          <aside className="hidden lg:block w-[160px] shrink-0">
            <div className="bg-gray-100 border border-dashed border-gray-300 rounded-xl h-[320px] flex items-center justify-center text-xs text-gray-400">
              광고
            </div>
          </aside>
        </div>

        {/* 하단 광고 슬롯 */}
        <div className="mt-6 bg-gray-100 border border-dashed border-gray-300 rounded-xl h-[90px] flex items-center justify-center text-xs text-gray-400">
          광고
        </div>

        {/* 사용법 */}
        <section className="mt-12" aria-labelledby="how-to-use">
          <h2 id="how-to-use" className="text-xl font-bold mb-4">사용법</h2>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <ol className="flex flex-col gap-4 text-sm text-gray-700 list-decimal list-inside">
              <li>
                <span className="font-medium">텍스트 입력</span> — 위 입력창에 변환하고 싶은 문장을 입력하거나 붙여넣으세요.
              </li>
              <li>
                <span className="font-medium">실시간 변환</span> — 입력과 동시에 결과창에 초성이 자동으로 표시됩니다. 버튼을 누를 필요가 없습니다.
              </li>
              <li>
                <span className="font-medium">띄어쓰기 옵션</span> — '띄어쓰기 유지' 체크박스로 결과의 공백 포함 여부를 조절하세요.
              </li>
              <li>
                <span className="font-medium">결과 복사</span> — 결과창을 클릭 후 전체 선택(Ctrl+A / Cmd+A)해서 복사하세요.
              </li>
            </ol>

            <div className="mt-6 p-4 bg-gray-50 rounded-xl text-sm">
              <p className="font-medium text-gray-700 mb-2">활용 예시</p>
              <ul className="text-gray-500 flex flex-col gap-1 list-disc list-inside">
                <li>카카오톡 오픈채팅 초성 퀴즈 출제</li>
                <li>정답을 힌트로만 공개할 때</li>
                <li>게임 내 닉네임·대사 초성 확인</li>
                <li>단어 맞추기 게임 제작</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-12" aria-labelledby="faq">
          <h2 id="faq" className="text-xl font-bold mb-4">자주 묻는 질문</h2>
          <div className="flex flex-col gap-2">
            {FAQ.map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <button
                  className="w-full text-left px-5 py-4 font-medium text-sm flex justify-between items-center gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span>{item.q}</span>
                  <span className="text-gray-400 shrink-0 text-lg leading-none">
                    {openFaq === i ? '−' : '+'}
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-gray-600 border-t border-gray-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 푸터 */}
      <footer className="mt-16 border-t border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 py-6 text-xs text-gray-400 text-center">
          © 2025 초성 변환기 · 입력된 데이터는 서버에 저장되지 않습니다
        </div>
      </footer>
    </div>
  );
}
