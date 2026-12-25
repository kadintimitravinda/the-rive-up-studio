import { Sparkles } from 'lucide-react';

interface MarqueeBandProps {
  items: string[];
  className?: string;
}

export function MarqueeBand({ items, className = '' }: MarqueeBandProps) {
  const trackItems = [...items, ...items];

  return (
    <div className={`marquee-band ${className}`} aria-label="Studio disciplines">
      <div className="marquee-track">
        {trackItems.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span className="marquee-text">{item}</span>
            <Sparkles
              size={14}
              strokeWidth={2.2}
              className="marquee-star"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
