interface Props {
  keepSpace: boolean;
  onChange: (v: boolean) => void;
}

export default function OptionBar({ keepSpace, onChange }: Props) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none w-fit">
      <input
        type="checkbox"
        checked={keepSpace}
        onChange={e => onChange(e.target.checked)}
        className="w-4 h-4 accent-violet-500"
      />
      띄어쓰기 유지
    </label>
  );
}
