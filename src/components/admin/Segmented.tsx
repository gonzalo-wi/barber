import { useId } from 'react';
import { motion } from 'framer-motion';

interface Props<T extends string> {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}

export function Segmented<T extends string>({ options, value, onChange }: Props<T>) {
  const id = useId();
  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/4 border border-[var(--color-border)]">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className="relative px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer transition-colors"
          >
            {active && (
              <motion.div
                layoutId={`seg-${id}`}
                className="absolute inset-0 rounded-lg bg-[var(--color-gold)]"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className={`relative ${active ? 'text-[#0A0A0F]' : 'text-[var(--color-muted)] hover:text-[var(--color-text)]'}`}>
              {o.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
