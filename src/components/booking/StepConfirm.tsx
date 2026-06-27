import { formatDate, formatPrice } from '../../lib/utils';
import type { BookingState } from '../../lib/types';

interface Props {
  booking: BookingState;
  onChange: (field: 'clientName' | 'clientPhone', value: string) => void;
}

export function StepConfirm({ booking, onChange }: Props) {
  const { service, barber, date, time, clientName, clientPhone } = booking;

  return (
    <div>
      <h3 className="text-2xl font-[var(--font-heading)] font-semibold mb-1">Confirmar turno</h3>
      <p className="text-sm text-[var(--color-muted)] mb-6">Revisá tu reserva y completá tus datos.</p>

      {/* Summary */}
      <div className="glass-gold rounded-xl p-4 mb-5 space-y-3">
        {[
          { label: 'Servicio', value: `${service?.name} — ${formatPrice(service?.price ?? 0)}` },
          { label: 'Barbero', value: barber?.name },
          { label: 'Fecha', value: date ? formatDate(date) : '' },
          { label: 'Horario', value: time },
          { label: 'Duración', value: `${service?.duration} minutos` },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between text-sm">
            <span className="text-[var(--color-muted)]">{label}</span>
            <span className="font-medium capitalize">{value}</span>
          </div>
        ))}
        <div className="border-t border-[var(--color-gold)]/20 pt-3 flex justify-between">
          <span className="text-sm text-[var(--color-muted)]">Total</span>
          <span className="font-semibold text-[var(--color-gold)]">{formatPrice(service?.price ?? 0)}</span>
        </div>
      </div>

      {/* Client info */}
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-[var(--color-muted)] mb-1.5" htmlFor="name">
            Tu nombre <span className="text-[var(--color-gold)]">*</span>
          </label>
          <input
            id="name"
            type="text"
            value={clientName}
            onChange={e => onChange('clientName', e.target.value)}
            placeholder="Ej: Juan García"
            autoComplete="name"
            className="w-full bg-white/4 border border-[var(--color-border)] rounded-xl px-4 py-3 text-sm text-[var(--color-text)] placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[var(--color-muted)] mb-1.5" htmlFor="phone">
            Teléfono <span className="text-[var(--color-gold)]">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            value={clientPhone}
            onChange={e => onChange('clientPhone', e.target.value)}
            placeholder="+54 11 1234-5678"
            autoComplete="tel"
            className="w-full bg-white/4 border border-[var(--color-border)] rounded-xl px-4 py-3 text-sm text-[var(--color-text)] placeholder-[var(--color-muted)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
          />
        </div>
      </div>
    </div>
  );
}
