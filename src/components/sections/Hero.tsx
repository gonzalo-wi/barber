import { Suspense, lazy, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MagneticButton } from '../ui/MagneticButton';
import { useMediaQuery } from '../../lib/useMediaQuery';
import { SCENE_VARIANTS, DEFAULT_VARIANT, type SceneVariant } from '../three/Scene3D';

const Scene3D = lazy(() => import('../three/Scene3D').then(m => ({ default: m.Scene3D })));

/**
 * Poné en true para mostrar el selector de tipos 3D en el hero y probarlos en vivo.
 * Cuando elijas el que te gusta, fijalo en Scene3D.tsx (DEFAULT_VARIANT) y poné esto en false.
 */
const SHOW_3D_PICKER = true;

function FadeUp({ delay, children, className }: { delay: number; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Hero({ onBook }: { onBook: () => void }) {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 600], [0, 120]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 0.92]);

  // Three.js is heavy on phones — only mount the 3D scene on larger screens.
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const [variant, setVariant] = useState<SceneVariant>(DEFAULT_VARIANT);

  return (
    <section className="relative min-h-dvh flex items-center justify-center overflow-hidden px-6">
      {/* 3D Scene (desktop only) */}
      {isDesktop && (
        <div className="absolute inset-0 z-0">
          <Suspense fallback={null}>
            <Scene3D variant={variant} />
          </Suspense>
        </div>
      )}

      {/* Selector de tipo 3D en vivo */}
      {isDesktop && SHOW_3D_PICKER && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20 flex flex-wrap justify-center gap-2 pointer-events-auto px-4">
          {SCENE_VARIANTS.map((v) => (
            <button
              key={v.value}
              onClick={() => setVariant(v.value)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                variant === v.value
                  ? 'bg-[var(--color-gold)] text-[#0A0A0F] border-[var(--color-gold)]'
                  : 'glass border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-text)]'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      )}

      {/* Background gradient orbs (richer on mobile to compensate for no 3D) */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        {!isDesktop && (
          <motion.div
            className="absolute top-[18%] left-1/2 -translate-x-1/2 w-72 h-72 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.35), transparent 70%)', filter: 'blur(60px)' }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          />
        )}
        <div className="absolute top-1/4 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-[var(--color-gold)]/8 rounded-full blur-[120px] md:blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 md:w-80 h-64 md:h-80 bg-purple-500/8 rounded-full blur-[100px] md:blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-bg)_85%)]" />
      </div>

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.025] z-[1] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(var(--color-text) 1px, transparent 1px), linear-gradient(90deg, var(--color-text) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      <motion.div
        style={{ y: yText, opacity, scale }}
        className="relative z-10 max-w-4xl mx-auto text-center pointer-events-none"
      >
        <FadeUp delay={0.1}>
          <span className="inline-block text-[10px] sm:text-xs font-medium tracking-[0.25em] uppercase text-[var(--color-gold)] mb-6 sm:mb-8 px-4 py-1.5 glass-gold rounded-full pointer-events-auto">
            Buenos Aires · Desde 2015
          </span>
        </FadeUp>

        <FadeUp delay={0.2}>
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-[var(--font-heading)] font-semibold mb-6 leading-[0.95] tracking-tight">
            El arte del{' '}
            <span className="text-gradient italic">estilo</span>
            <br />
            es nuestra firma.
          </h1>
        </FadeUp>

        <FadeUp delay={0.35}>
          <p className="text-base sm:text-lg md:text-xl text-[var(--color-muted)] max-w-lg mx-auto mb-9 sm:mb-10 leading-relaxed px-2">
            Cortes de precisión, perfilados de barba y tratamientos premium.
            Tu imagen, elevada a otro nivel.
          </p>
        </FadeUp>

        <FadeUp delay={0.5} className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pointer-events-auto px-2">
          <MagneticButton onClick={onBook} className="w-full sm:w-auto">
            Reservar turno
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </MagneticButton>
          <MagneticButton
            variant="outline"
            onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto"
          >
            Ver servicios
          </MagneticButton>
        </FadeUp>

        <FadeUp delay={0.65} className="mt-16 flex items-center justify-center gap-8 md:gap-12">
          {[
            { value: '2.000+', label: 'Clientes satisfechos' },
            { value: '4.9', label: 'Calificación promedio' },
            { value: '10+', label: 'Años de experiencia' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-4xl font-[var(--font-heading)] font-semibold text-gradient">
                {stat.value}
              </div>
              <div className="text-xs text-[var(--color-muted)] mt-1">{stat.label}</div>
            </div>
          ))}
        </FadeUp>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-muted)" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  );
}
