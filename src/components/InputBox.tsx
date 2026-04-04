interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function InputBox({ value, onChange }: Props) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">입력</label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="여기에 문장을 입력하세요..."
        className="w-full h-36 p-3 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent text-base transition"
      />
    </div>
  );
}
