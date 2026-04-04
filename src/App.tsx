import { useState } from 'react';
import InputBox from './components/InputBox';
import OutputBox from './components/OutputBox';
import OptionBar from './components/OptionBar';
import { toChosung } from './utils/chosung';

export default function App() {
  const [input, setInput] = useState('');
  const [keepSpace, setKeepSpace] = useState(true);

  const output = toChosung(input, keepSpace);

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-gray-900 text-center">초성 변환기</h1>
        <InputBox value={input} onChange={setInput} />
        <OptionBar keepSpace={keepSpace} onChange={setKeepSpace} />
        <OutputBox value={output} />
      </div>
    </div>
  );
}
