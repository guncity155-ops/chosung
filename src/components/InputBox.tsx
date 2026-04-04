interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function InputBox({ value, onChange }: Props) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">입력</label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="여기에 문장을 입력하세요..."
        className="w-full h-36 p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 text-base"
      />
    </div>
  );
}
