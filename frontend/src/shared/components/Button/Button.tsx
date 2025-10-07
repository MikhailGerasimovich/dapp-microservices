import classNames from 'classnames';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'transparent';
};

export function Button({
  children,
  className,
  variant = 'primary',
  disabled,
  ...props
}: ButtonProps) {
  const buttonClassName = classNames(
    'rounded-[3px] p-2 cursor-pointer',
    {
      'bg-black text-white': variant === 'primary',
      'bg-gray-200 text-gray-500': variant === 'secondary',
      'bg-transparent': variant === 'transparent'
    },
    {
      'opacity-50 cursor-not-allowed': disabled,
    },
    className,
  );
  return <button className={buttonClassName} disabled={disabled} {...props}>{children}</button>;
}
