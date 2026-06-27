import { useState } from 'react';
import { motion } from 'framer-motion';
import { DAYS_ES, MONTHS_ES, TIME_SLOTS } from '../../lib/data';
import { cn } from '../../lib/utils';
import type { Barber } from '../../lib/types';

interface Props {
  barber: Barber;
  selectedDate: string | null;
  selectedTime: string | null;
  onSelect: (date: string, time: string) => void;
  bookedSlots: string[];
}

export function StepDateTime({ barber, selectedDate, selectedTime, onSelect, bookedSlots }: Props) {
  const today = new Date();
  const [viewDate, setViewDate] = useState({ year: today.getFullYear(), month: today.getMonth() });

  const daysInMonth = new Date(viewDate.year, viewDate.month + 1, 0).getDate();
  const firstDay = new Date(viewDate.year, viewDate.month, 1).getDay();

  const isAvailable = (day: number) => {
    const date = new Date(viewDate.year, viewDate.month, day);
    const dow = date.getDay();
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return date >= todayMidnight && barber.availableDays.includes(dow);
  };

  const toISODate = (day: number) => {
    const m = String(viewDate.month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${viewDate.year}-${m}-${d}`;
  };

  const isBooked = (time: string) => {
    if (!selectedDate) return false;
    return bookedSlots.includes(`${selectedDate}_${barber.id}_${time}`);
  };

  return (
    <div>
      <h3 className="text-2xl font-[var(--font-heading)] font-semibold mb-1">Fecha y horario</h3>
      <p className="text-sm text-[var(--color-muted)] mb-6">Elegí cuándo querés venir.</p>

      {/* Calendar */}
      <div className="glass rounded-xl p-4 mb-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setViewDate(v => {
              const d = new Date(v.year, v.month - 1);
              return { year: d.getFullYear(), month: d.getMonth() };
            })}
            className="p-1.5 rounded-lg hover:bg-white/5 text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 4L6 8l4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <span className="text-sm font-medium">
            {MONTHS_ES[viewDate.month]} {viewDate.year}
          </span>
          <button
            onClick={() => setViewDate(v => {
              const d = new Date(v.year, v.month + 1);
              return { year: d.getFullYear(), month: d.getMonth() };
            })}
            className="p-1.5 rounded-lg hover:bg-white/5 text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS_ES.map(d => (
            <div key={d} className="text-center text-[10px] font-medium text-[var(--color-muted)] py-1">{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
            const iso = toISODate(day);
            const available = isAvailable(day);
            const isSelected = selectedDate === iso;
            return (
              <button
                key={day}
                disabled={!available}
                onClick={() => available && onSelect(iso, selectedTime || '')}
                className={cn(
                  'aspect-square rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer',
                  isSelected
                    ? 'bg-[var(--color-gold)] text-[#0A0A0F] font-semibold'
                    : available
                    ? 'hover:bg-[var(--color-gold)]/15 hover:text-[var(--color-gold)] text-[var(--color-text)]'
                    : 'text-[var(--color-border)] cursor-not-allowed'
                )}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time slots */}
      {selectedDate && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-xs font-medium text-[var(--color-muted)] mb-3 uppercase tracking-wider">
            Horarios disponibles
          </div>
          <div className="grid grid-cols-4 gap-2">
            {TIME_SLOTS.map(time => {
              const booked = isBooked(time);
              const isSelected = selectedTime === time && selectedDate !== null;
              return (
                <button
                  key={time}
                  disabled={booked}
                  onClick={() => !booked && onSelect(selectedDate, time)}
                  className={cn(
                    'py-2.5 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer border',
                    isSelected
                      ? 'bg-[var(--color-gold)] text-[#0A0A0F] border-[var(--color-gold)] font-semibold'
                      : booked
                      ? 'text-[var(--color-border)] border-[var(--color-border)]/30 cursor-not-allowed line-through'
                      : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-gold)]/50 hover:text-[var(--color-gold)]'
                  )}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
