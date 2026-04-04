interface Props {
  value: string;
}

export default function OutputBox({ value }: Props) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">결과</label>
      <textarea
        value={value}
        readOnly
        className="w-full h-36 p-3 border border-gray-200 rounded-lg resize-none bg-gray-50 text-base text-gray-800 cursor-default"
      />
    </div>
  );
}
