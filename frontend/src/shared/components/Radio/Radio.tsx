import { useId } from 'react';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Radio({ label, onChange, ...props }: RadioProps) {
  const id = useId();
  return (
    <div className="flex-1 text-[14px]">
      <input
        type="radio"
        id={id}
        {...props}
        className="hidden peer"
        onChange={onChange}
      />
      <label
        htmlFor={id}
        className="cursor-pointer flex-1 border p-2 border-gray-300 rounded-[3px] peer-checked:bg-gray-300 block"
      >
        {label}
      </label>
    </div>
  );
}
