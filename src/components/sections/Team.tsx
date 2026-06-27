import { motion } from 'framer-motion';
import { BARBERS } from '../../lib/data';
import { TiltCard } from '../ui/TiltCard';

export function Team({ onBook }: { onBook: () => void }) {
  return (
    <section id="equipo" className="py-20 md:py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--color-gold)]">
            Los profesionales
          </span>
          <h2 className="text-4xl md:text-5xl font-[var(--font-heading)] mt-3">
            Nuestro equipo
          </h2>
          <p className="text-[var(--color-muted)] mt-4 max-w-md mx-auto">
            Barberos apasionados con años de experiencia y formación internacional.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BARBERS.map((barber, i) => (
            <motion.div
              key={barber.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="h-full">
                <div className="glass rounded-2xl p-8 text-center h-full">
                  {/* Avatar */}
                  <div
                    className="w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center text-2xl font-semibold font-[var(--font-heading)] text-[#0A0A0F] shadow-lg"
                    style={{ backgroundColor: barber.color, boxShadow: `0 8px 32px ${barber.color}40` }}
                  >
                    {barber.avatar}
                  </div>

                  <h3 className="text-xl font-[var(--font-heading)] font-semibold mb-1">
                    {barber.name}
                  </h3>
                  <p className="text-sm text-[var(--color-muted)] mb-5">{barber.specialty}</p>

                  {/* Rating */}
                  <div className="flex items-center justify-center gap-1.5 mb-6">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill={barber.color}>
                      <path d="M7 1l1.5 4H13L9.5 8l1.5 4L7 10l-4 2 1.5-4L1 5h4.5L7 1z" />
                    </svg>
                    <span className="text-sm font-medium">{barber.rating}</span>
                    <span className="text-xs text-[var(--color-muted)]">({barber.reviews} reseñas)</span>
                  </div>

                  <button
                    onClick={onBook}
                    className="w-full py-2.5 rounded-xl text-sm font-medium border border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-all duration-200 cursor-pointer"
                  >
                    Elegir este barbero
                  </button>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
