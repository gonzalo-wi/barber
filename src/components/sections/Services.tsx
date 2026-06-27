import { motion } from 'framer-motion';
import { SERVICES } from '../../lib/data';
import { formatPrice } from '../../lib/utils';
import { MagneticButton } from '../ui/MagneticButton';
import { TiltCard } from '../ui/TiltCard';
import { RevealText } from '../ui/RevealText';
import { ServiceIcon } from '../ui/icons';

export function Services({ onBook }: { onBook: () => void }) {
  return (
    <section id="servicios" className="py-20 md:py-28 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-medium tracking-[0.25em] uppercase text-[var(--color-gold)]"
          >
            Lo que hacemos
          </motion.span>
          <RevealText
            text="Nuestros servicios"
            className="text-4xl md:text-6xl font-[var(--font-heading)] mt-3 flex flex-wrap justify-center"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[var(--color-muted)] mt-4 max-w-md mx-auto"
          >
            Cada servicio es una experiencia. Usamos los mejores productos y técnicas del mercado.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="h-full">
                <div className="glass rounded-2xl p-6 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl glass-gold flex items-center justify-center mb-5 text-[var(--color-gold)]">
                    <ServiceIcon name={service.icon} size={22} />
                  </div>
                  <h3 className="text-xl font-[var(--font-heading)] font-semibold mb-2 group-hover:text-[var(--color-gold)] transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-5 flex-1">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xl font-semibold text-gradient">{formatPrice(service.price)}</div>
                      <div className="text-xs text-[var(--color-muted)] mt-0.5">{service.duration} min</div>
                    </div>
                    <button
                      onClick={onBook}
                      className="text-xs font-medium text-[var(--color-gold)] hover:text-[var(--color-gold-light)] transition-colors cursor-pointer"
                    >
                      Reservar →
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <MagneticButton onClick={onBook}>Reservar mi turno ahora</MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
