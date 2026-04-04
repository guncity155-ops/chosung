interface Props {
  keepSpace: boolean;
  onChange: (v: boolean) => void;
}

export default function OptionBar({ keepSpace, onChange }: Props) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={keepSpace}
        onChange={e => onChange(e.target.checked)}
        className="w-4 h-4 accent-blue-500"
      />
      띄어쓰기 유지
    </label>
  );
}
