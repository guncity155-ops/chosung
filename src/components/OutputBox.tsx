import { useState } from 'react';

interface Props {
  value: string;
}

export default function OutputBox({ value }: Props) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    if (!value) return;
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="block text-sm font-semibold text-gray-700">결과</label>
        <button
          onClick={handleCopy}
          disabled={!value}
          className={`
            px-3 py-1 rounded-lg text-xs font-semibold transition-all
            ${copied
              ? 'bg-green-100 text-green-600'
              : value
                ? 'bg-violet-100 text-violet-600 hover:bg-violet-200'
                : 'bg-gray-100 text-gray-300 cursor-not-allowed'
            }
          `}
        >
          {copied ? '✓ 복사됨' : '복사'}
        </button>
      </div>
      <textarea
        value={value}
        readOnly
        className="w-full h-36 p-3 border border-violet-100 rounded-xl resize-none bg-violet-50/50 text-base text-gray-800 cursor-default focus:outline-none"
      />
    </div>
  );
}
