import { motion } from 'framer-motion';
import { BARBERS } from '../../lib/data';
import { cn } from '../../lib/utils';
import type { Barber } from '../../lib/types';

interface Props {
  selected: Barber | null;
  onSelect: (b: Barber) => void;
}

export function StepBarber({ selected, onSelect }: Props) {
  return (
    <div>
      <h3 className="text-2xl font-[var(--font-heading)] font-semibold mb-1">Elegí tu barbero</h3>
      <p className="text-sm text-[var(--color-muted)] mb-6">¿Tenés un favorito? Elegilo.</p>
      <div className="grid grid-cols-1 gap-3">
        {BARBERS.map((barber, i) => {
          const isSelected = selected?.id === barber.id;
          return (
            <motion.button
              key={barber.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => onSelect(barber)}
              className={cn(
                'flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer',
                isSelected
                  ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/8'
                  : 'border-[var(--color-border)] hover:border-[var(--color-gold)]/40 bg-white/2'
              )}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold font-[var(--font-heading)] text-[#0A0A0F] shrink-0"
                style={{ backgroundColor: barber.color }}
              >
                {barber.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className={cn('font-medium text-sm', isSelected && 'text-[var(--color-gold)]')}>
                  {barber.name}
                </div>
                <div className="text-xs text-[var(--color-muted)] mt-0.5">{barber.specialty}</div>
                <div className="flex items-center gap-1 mt-1">
                  <svg width="11" height="11" viewBox="0 0 14 14" fill={barber.color}>
                    <path d="M7 1l1.5 4H13L9.5 8l1.5 4L7 10l-4 2 1.5-4L1 5h4.5L7 1z" />
                  </svg>
                  <span className="text-xs text-[var(--color-muted)]">{barber.rating} · {barber.reviews} reseñas</span>
                </div>
              </div>
              <div className={cn(
                'w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors',
                isSelected ? 'border-[var(--color-gold)] bg-[var(--color-gold)]' : 'border-[var(--color-border)]'
              )}>
                {isSelected && (
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                    <path d="M1.5 4l2 2 3-3" stroke="#0A0A0F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
