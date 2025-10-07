interface CountdownPartProps {
  value: number;
  label: string;
}
export function CountdownPart({ value, label }: CountdownPartProps) {
  return (
    <div className="flex flex-col items-center w-16 h-16 border border-black justify-center">
      <div className="text-xl font-semibold text-primary-500">{value}</div>
      <div className="text-xs text-black">{label}</div>
    </div>
  );
}
