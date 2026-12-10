import type {ReactNode} from 'react';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  surface?: 'warm' | 'white' | 'muted' | 'dark';
  bordered?: boolean;
}

const surfaceStyles = {
  warm: 'bg-[#FAF8F4] text-[#09192D]',
  white: 'bg-white text-[#09192D]',
  muted: 'bg-[#FAF8F4] text-[#09192D]',
  dark: 'bg-[#09192D] text-white',
};

export function Section({
  id,
  children,
  className = '',
  surface = 'white',
  bordered = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${surfaceStyles[surface]} ${
        bordered ? 'border-t border-[#E5E2DC]' : ''
      } ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
