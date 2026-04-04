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
      <div className="flex items-center justify-between mb-1">
        <label className="block text-sm font-medium text-gray-700">결과</label>
        <button
          onClick={handleCopy}
          disabled={!value}
          className="text-xs text-blue-500 hover:text-blue-700 disabled:text-gray-300 transition-colors"
        >
          {copied ? '복사됨!' : '복사'}
        </button>
      </div>
      <textarea
        value={value}
        readOnly
        className="w-full h-36 p-3 border border-gray-200 rounded-lg resize-none bg-gray-50 text-base text-gray-800 cursor-default"
      />
    </div>
  );
}
