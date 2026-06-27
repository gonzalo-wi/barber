import { useState } from 'react';
import { motion } from 'framer-motion';
import { Hero } from '../components/sections/Hero';
import { Services } from '../components/sections/Services';
import { Team } from '../components/sections/Team';
import { Footer } from '../components/sections/Footer';
import { Marquee } from '../components/ui/Marquee';
import { MagneticButton } from '../components/ui/MagneticButton';
import { RevealText } from '../components/ui/RevealText';
import { BookingModal } from '../components/booking/BookingModal';

export function Landing() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <Hero onBook={() => setBookingOpen(true)} />
      <Marquee />
      <Services onBook={() => setBookingOpen(true)} />
      <Team onBook={() => setBookingOpen(true)} />

      {/* CTA Section */}
      <section id="reservar" className="py-24 md:py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--color-gold)]/8 rounded-full blur-[150px]" />
        </div>
        <div className="max-w-2xl mx-auto text-center relative">
          <RevealText
            text="¿Listo para el cambio?"
            className="text-4xl md:text-6xl font-[var(--font-heading)] font-semibold mb-5 flex flex-wrap justify-center"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[var(--color-muted)] mb-8"
          >
            Reservá tu turno en menos de 2 minutos. Sin esperas, sin llamados.
          </motion.p>
          <MagneticButton onClick={() => setBookingOpen(true)}>
            Reservar turno ahora
          </MagneticButton>
        </div>
      </section>

      <Footer />

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
