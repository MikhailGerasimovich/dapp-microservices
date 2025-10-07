import type { InputHTMLAttributes, ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  label?: string;
  prefix?:
    | ReactNode
    | {
        className?: string;
        children: ReactNode;
      };
}

export function Input({ className, label, prefix, ...props }: InputProps) {
  const prefixElement =
    prefix && typeof prefix === 'object' && 'children' in prefix
      ? prefix.children
      : prefix;

  const prefixClassName =
    prefix && typeof prefix === 'object' && 'className' in prefix
      ? prefix.className
      : '';

  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-[14px]">{label}</label>}
      <div className="flex items-center gap-2">
        {prefix && (
          <span className={twMerge('text-[14px]', prefixClassName)}>
            {prefixElement}
          </span>
        )}
        <input
          className={twMerge(
            'border border-gray-300 rounded-md p-2 text-[14px] w-full',
            prefix && 'pl-0',
            className,
          )}
          {...props}
        />
      </div>
    </div>
  );
}
