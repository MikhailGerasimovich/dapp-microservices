import type { InputHTMLAttributes } from 'react';
import { CloudUploadIcon } from '../../assets/icons';
import { twMerge } from 'tailwind-merge';

interface FileInputProps extends InputHTMLAttributes<HTMLInputElement> {
  fileName?: string;
}

export function FileInput({ fileName, className, ...props }: FileInputProps) {
  const inputClassName = twMerge(
    'w-40 h-40 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-black/60 p-4 cursor-pointer hover:bg-black/5 transition-colors text-center select-none',
    className,
  );
  return (
    <label className={inputClassName}>
      <CloudUploadIcon width="80" height="80" />
      <span className="text-lg font-medium">
        {fileName ? fileName : 'Upload Image'}
      </span>
      <input type="file" className="hidden" {...props} />
    </label>
  );
}
