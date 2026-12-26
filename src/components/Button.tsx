import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'soft' | 'choice' | 'safe';
  icon?: ReactNode;
  iconAfter?: ReactNode;
};

export function Button({
  variant = 'primary',
  icon,
  iconAfter,
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={`button button--${variant} ${className}`} {...props}>
      {icon && <span className="button__icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
      {iconAfter && <span className="button__icon" aria-hidden="true">{iconAfter}</span>}
    </button>
  );
}
