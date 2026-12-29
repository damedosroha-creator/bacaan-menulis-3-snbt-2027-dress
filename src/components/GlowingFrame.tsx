import { ReactNode } from 'react';

interface GlowingFrameProps {
  children: ReactNode;
  variant?: 'stimulus' | 'question';
  className?: string;
  innerClassName?: string;
  testId?: string;
}

export function GlowingFrame({
  children,
  variant = 'stimulus',
  className = '',
  innerClassName = '',
  testId,
}: GlowingFrameProps) {
  return (
    <div
      data-testid={testId}
      className={`wave-outline wave-outline-glow ${
        variant === 'question' ? 'wave-outline-question' : ''
      } ${className}`}
    >
      <div className={`wave-outline-inner ${innerClassName}`}>{children}</div>
    </div>
  );
}
