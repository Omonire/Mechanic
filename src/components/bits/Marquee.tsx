import type { CSSProperties, ReactNode } from 'react';

type Props = {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
};

export default function Marquee({ children, duration = 30, reverse = false, className = '' }: Props) {
  return (
    <div
      className={`marquee ${reverse ? 'marquee--reverse' : ''} ${className}`}
      style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
    >
      <div className="marquee__track">{children}</div>
      <div className="marquee__track" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
