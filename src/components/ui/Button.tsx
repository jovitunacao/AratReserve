import type {ReactNode} from 'react';
import {Link} from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

interface ActionButtonProps extends BaseProps {
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
  'aria-label'?: string;
}

interface LinkButtonProps extends BaseProps {
  to: string;
  onClick?: () => void;
}

interface ExternalLinkButtonProps extends BaseProps {
  href: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#3B42DF] text-white hover:bg-[#2E34C4] active:bg-[#252AA6] border border-transparent',
  secondary:
    'bg-white text-[#09192D] border border-[#D4CFC6] hover:bg-[#FAF8F4] hover:border-[#B8B1A6]',
  ghost: 'bg-transparent text-slate-700 hover:text-[#09192D] hover:bg-slate-100/80 border border-transparent',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 min-h-[44px] sm:min-h-[42px] text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B42DF] disabled:opacity-50 disabled:pointer-events-none';

export function Button({
  variant = 'primary',
  className = '',
  children,
  type = 'button',
  onClick,
  disabled,
  'aria-label': ariaLabel,
}: ActionButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  variant = 'primary',
  className = '',
  to,
  onClick,
  children,
}: LinkButtonProps) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function ExternalLinkButton({
  variant = 'primary',
  className = '',
  href,
  children,
}: ExternalLinkButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
