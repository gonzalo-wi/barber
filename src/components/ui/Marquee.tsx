import { motion } from 'framer-motion';

const ITEMS = [
  'Cortes de precisión',
  'Perfilado de barba',
  'Coloración premium',
  'Tratamientos capilares',
  'Estilo a tu medida',
  'Experiencia de lujo',
];

export function Marquee() {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div className="relative py-8 border-y border-[var(--color-border)] overflow-hidden bg-[var(--color-surface)]/30">
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, ease: 'linear', duration: 28 }}
      >
        {loop.map((item, i) => (
          <div key={i} className="flex items-center gap-12 shrink-0">
            <span className="text-3xl md:text-4xl font-[var(--font-heading)] italic text-[var(--color-muted)]/40">
              {item}
            </span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
              <path d="M12 2l2.4 7.2H22l-6 4.4 2.3 7.2L12 16.4 5.7 20.8 8 13.6 2 9.2h7.6L12 2z" fill="#C9A84C" opacity="0.5" />
            </svg>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
