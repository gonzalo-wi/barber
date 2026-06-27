import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarX2, Check, X, Phone } from 'lucide-react';
import { useStore } from '../../../lib/store';
import { getServiceById, getBarberById, formatDate, formatPrice } from '../../../lib/utils';
import { Button } from '../../ui/Button';
import type { Appointment } from '../../../lib/types';

const STATUS_LABELS: Record<Appointment['status'], string> = {
  confirmed: 'Confirmado', pending: 'Pendiente', cancelled: 'Cancelado',
};
const STATUS_COLORS: Record<Appointment['status'], string> = {
  confirmed: 'text-green-400 bg-green-400/10 border-green-400/20',
  pending: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  cancelled: 'text-red-400 bg-red-400/10 border-red-400/20',
};

export function Turnos() {
  const { appointments, updateStatus, cancelAppointment } = useStore();
  const [filter, setFilter] = useState<'all' | Appointment['status']>('all');
  const [search, setSearch] = useState('');

  const filtered = appointments.filter((a) => {
    const mf = filter === 'all' || a.status === filter;
    const ms = !search || a.clientName.toLowerCase().includes(search.toLowerCase());
    return mf && ms;
  }).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex gap-2 flex-wrap">
          {(['all', 'confirmed', 'pending', 'cancelled'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer border ${
                filter === f ? 'bg-[var(--color-gold)] text-[#0A0A0F] border-[var(--color-gold)]'
                : 'border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-text)]'
              }`}
            >
              {f === 'all' ? 'Todos' : STATUS_LABELS[f]}
            </button>
          ))}
        </div>
        <input
          type="search" placeholder="Buscar por nombre..." value={search} onChange={(e) => setSearch(e.target.value)}
          className="sm:ml-auto bg-white/4 border border-[var(--color-border)] rounded-xl px-4 py-2 text-sm outline-none focus:border-[var(--color-gold)] transition-colors w-full sm:w-56"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="glass rounded-2xl p-16 text-center">
          <CalendarX2 className="mx-auto mb-4 text-[var(--color-muted)]" size={40} strokeWidth={1.5} />
          <div className="text-[var(--color-muted)] text-sm">No hay turnos que mostrar. Los turnos reservados desde la web aparecen acá.</div>
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {filtered.map((apt, i) => {
              const service = getServiceById(apt.serviceId);
              const barber = getBarberById(apt.barberId);
              return (
                <motion.div
                  key={apt.id}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.03 }}
                  className="glass rounded-xl p-4 md:p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold text-[#0A0A0F] shrink-0" style={{ background: barber?.color }}>
                      {barber?.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="font-medium text-sm">{apt.clientName}</span>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${STATUS_COLORS[apt.status]}`}>
                          {STATUS_LABELS[apt.status]}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--color-muted)]">
                        <span className="capitalize">{formatDate(apt.date)} · {apt.time}</span>
                        <span>{service?.name}</span>
                        <span>{barber?.name}</span>
                        <span className="text-[var(--color-gold)] font-medium">{formatPrice(service?.price ?? 0)}</span>
                      </div>
                      <a href={`tel:${apt.clientPhone}`} className="inline-flex items-center gap-1 text-xs text-[var(--color-muted)]/70 mt-1 hover:text-[var(--color-gold)] transition-colors">
                        <Phone size={11} /> {apt.clientPhone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                      {apt.status === 'pending' && (
                        <Button variant="outline" size="sm" onClick={() => updateStatus(apt.id, 'confirmed')} className="flex-1 sm:flex-none">
                          <Check size={14} /> Confirmar
                        </Button>
                      )}
                      {apt.status !== 'cancelled' && (
                        <Button variant="danger" size="sm" onClick={() => cancelAppointment(apt.id)} className="flex-1 sm:flex-none">
                          <X size={14} /> Cancelar
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
