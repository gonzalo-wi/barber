import { motion } from 'framer-motion';
import { SERVICES } from '../../lib/data';
import { formatPrice, cn } from '../../lib/utils';
import { ServiceIcon } from '../ui/icons';
import type { Service } from '../../lib/types';

interface Props {
  selected: Service | null;
  onSelect: (s: Service) => void;
}

export function StepService({ selected, onSelect }: Props) {
  return (
    <div>
      <h3 className="text-2xl font-[var(--font-heading)] font-semibold mb-1">Elegí tu servicio</h3>
      <p className="text-sm text-[var(--color-muted)] mb-6">Seleccioná el servicio que querés reservar.</p>
      <div className="space-y-3">
        {SERVICES.map((service, i) => {
          const isSelected = selected?.id === service.id;
          return (
            <motion.button
              key={service.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => onSelect(service)}
              className={cn(
                'w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer',
                isSelected
                  ? 'border-[var(--color-gold)] bg-[var(--color-gold)]/8'
                  : 'border-[var(--color-border)] hover:border-[var(--color-gold)]/40 bg-white/2'
              )}
            >
              <span className={cn(
                'w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors',
                isSelected ? 'bg-[var(--color-gold)]/15 text-[var(--color-gold)]' : 'bg-white/5 text-[var(--color-muted)]'
              )}>
                <ServiceIcon name={service.icon} size={18} />
              </span>
              <div className="flex-1 min-w-0">
                <div className={cn('font-medium text-sm', isSelected && 'text-[var(--color-gold)]')}>
                  {service.name}
                </div>
                <div className="text-xs text-[var(--color-muted)] mt-0.5 truncate">{service.description}</div>
              </div>
              <div className="text-right shrink-0">
                <div className={cn('text-sm font-semibold', isSelected ? 'text-[var(--color-gold)]' : 'text-[var(--color-text)]')}>
                  {formatPrice(service.price)}
                </div>
                <div className="text-xs text-[var(--color-muted)]">{service.duration} min</div>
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
