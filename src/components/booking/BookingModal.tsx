import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StepService } from './StepService';
import { StepBarber } from './StepBarber';
import { StepDateTime } from './StepDateTime';
import { StepConfirm } from './StepConfirm';
import { Button } from '../ui/Button';
import { useStore } from '../../lib/store';
import { generateId, formatDate, formatPrice } from '../../lib/utils';
import { useMediaQuery } from '../../lib/useMediaQuery';
import type { BookingState } from '../../lib/types';

const STEPS = ['Servicio', 'Barbero', 'Fecha & Hora', 'Confirmar'];

const initialState: BookingState = {
  step: 0,
  service: null,
  barber: null,
  date: null,
  time: null,
  clientName: '',
  clientPhone: '',
};

interface Props {
  open: boolean;
  onClose: () => void;
}

export function BookingModal({ open, onClose }: Props) {
  const [booking, setBooking] = useState<BookingState>(initialState);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const { appointments, addAppointment } = useStore();
  const isDesktop = useMediaQuery('(min-width: 640px)');

  const bookedSlots = appointments
    .filter(a => a.status !== 'cancelled')
    .map(a => `${a.date}_${a.barberId}_${a.time}`);

  const canNext = () => {
    if (booking.step === 0) return !!booking.service;
    if (booking.step === 1) return !!booking.barber;
    if (booking.step === 2) return !!booking.date && !!booking.time;
    if (booking.step === 3) return booking.clientName.trim().length >= 2 && booking.clientPhone.trim().length >= 6;
    return false;
  };

  const next = () => setBooking(b => ({ ...b, step: b.step + 1 }));
  const back = () => setBooking(b => ({ ...b, step: b.step - 1 }));

  const confirm = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    addAppointment({
      id: generateId(),
      serviceId: booking.service!.id,
      barberId: booking.barber!.id,
      date: booking.date!,
      time: booking.time!,
      clientName: booking.clientName,
      clientPhone: booking.clientPhone,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    });
    setLoading(false);
    setSuccess(true);
  };

  const close = () => {
    onClose();
    setTimeout(() => {
      setBooking(initialState);
      setSuccess(false);
    }, 300);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            onClick={close}
          />

          {/* Modal */}
          <motion.div
            initial={isDesktop ? { opacity: 0, scale: 0.95, y: 20 } : { opacity: 0, y: '100%' }}
            animate={isDesktop ? { opacity: 1, scale: 1, y: 0 } : { opacity: 1, y: 0 }}
            exit={isDesktop ? { opacity: 0, scale: 0.95, y: 20 } : { opacity: 0, y: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none"
          >
            <div
              className="w-full sm:max-w-md glass rounded-t-2xl sm:rounded-2xl shadow-2xl pointer-events-auto flex flex-col max-h-[92dvh] sm:max-h-[90dvh]"
              onClick={e => e.stopPropagation()}
            >
              {/* Mobile grabber */}
              <div className="sm:hidden flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 rounded-full bg-white/20" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
                <div className="font-[var(--font-heading)] text-lg font-semibold">
                  {success ? 'Turno reservado' : 'Reservar turno'}
                </div>
                <button
                  onClick={close}
                  className="p-2 rounded-lg hover:bg-white/5 text-[var(--color-muted)] transition-colors cursor-pointer"
                  aria-label="Cerrar"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M3 3l10 10M13 3L3 13" />
                  </svg>
                </button>
              </div>

              {/* Steps indicator */}
              {!success && (
                <div className="px-6 py-3 border-b border-[var(--color-border)]">
                  <div className="flex gap-1.5">
                    {STEPS.map((_, i) => (
                      <div
                        key={i}
                        className="flex-1 h-0.5 rounded-full transition-colors duration-300"
                        style={{
                          backgroundColor: i <= booking.step
                            ? 'var(--color-gold)'
                            : 'var(--color-border)',
                        }}
                      />
                    ))}
                  </div>
                  <div className="text-xs text-[var(--color-muted)] mt-1.5">
                    Paso {booking.step + 1} de {STEPS.length} — {STEPS[booking.step]}
                  </div>
                </div>
              )}

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-6 py-5">
                <AnimatePresence mode="wait">
                  {success ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-6"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
                        className="w-16 h-16 rounded-full bg-[var(--color-gold)]/15 border border-[var(--color-gold)]/30 flex items-center justify-center mx-auto mb-5"
                      >
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="var(--color-gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 14l7 7 11-11" />
                        </svg>
                      </motion.div>
                      <h3 className="text-2xl font-[var(--font-heading)] font-semibold mb-2">
                        ¡Todo listo, {booking.clientName.split(' ')[0]}!
                      </h3>
                      <p className="text-sm text-[var(--color-muted)] mb-5">
                        Tu turno fue confirmado para el{' '}
                        <span className="text-[var(--color-text)]">{booking.date ? formatDate(booking.date) : ''}</span> a las{' '}
                        <span className="text-[var(--color-text)]">{booking.time}</span> con{' '}
                        <span className="text-[var(--color-text)]">{booking.barber?.name}</span>.
                      </p>
                      <div className="text-2xl font-[var(--font-heading)] font-semibold text-gradient mb-6">
                        {formatPrice(booking.service?.price ?? 0)}
                      </div>
                      <Button size="lg" onClick={close} className="w-full">
                        Perfecto, gracias
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={booking.step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.22 }}
                    >
                      {booking.step === 0 && (
                        <StepService
                          selected={booking.service}
                          onSelect={s => setBooking(b => ({ ...b, service: s }))}
                        />
                      )}
                      {booking.step === 1 && (
                        <StepBarber
                          selected={booking.barber}
                          onSelect={b => setBooking(s => ({ ...s, barber: b }))}
                        />
                      )}
                      {booking.step === 2 && booking.barber && (
                        <StepDateTime
                          barber={booking.barber}
                          selectedDate={booking.date}
                          selectedTime={booking.time}
                          onSelect={(date, time) => setBooking(b => ({ ...b, date, time }))}
                          bookedSlots={bookedSlots}
                        />
                      )}
                      {booking.step === 3 && (
                        <StepConfirm
                          booking={booking}
                          onChange={(field, value) => setBooking(b => ({ ...b, [field]: value }))}
                        />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              {!success && (
                <div className="px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[var(--color-border)] flex gap-3">
                  {booking.step > 0 && (
                    <Button variant="outline" onClick={back} className="flex-1">
                      Atrás
                    </Button>
                  )}
                  {booking.step < STEPS.length - 1 ? (
                    <Button onClick={next} disabled={!canNext()} className="flex-1">
                      Continuar
                    </Button>
                  ) : (
                    <Button onClick={confirm} disabled={!canNext()} loading={loading} className="flex-1">
                      Confirmar turno
                    </Button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
