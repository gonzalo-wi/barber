import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname === '/admin';

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => setOpen(false), [location]);

  // The admin CRM has its own sidebar + topbar — hide the public navbar there.
  if (isAdmin) return null;

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass border-b border-[var(--color-border)]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="font-[var(--font-heading)] text-xl font-semibold tracking-wide">
            <span className="text-gradient">Studio</span>
            <span className="text-[var(--color-text)]"> Torres</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {!isAdmin && (
              <>
                <a href="#servicios" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-gold)] transition-colors">
                  Servicios
                </a>
                <a href="#equipo" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-gold)] transition-colors">
                  Equipo
                </a>
                <Link to="/admin" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-gold)] transition-colors">
                  Admin
                </Link>
                <a
                  href="#reservar"
                  className="text-sm bg-[var(--color-gold)] text-[#0A0A0F] font-medium px-5 py-2 rounded-xl hover:bg-[var(--color-gold-light)] transition-colors cursor-pointer"
                >
                  Reservar turno
                </a>
              </>
            )}
            {isAdmin && (
              <Link to="/" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-gold)] transition-colors">
                ← Volver al sitio
              </Link>
            )}
          </nav>

          <button
            className="md:hidden p-2 text-[var(--color-muted)] hover:text-[var(--color-text)]"
            onClick={() => setOpen(!open)}
            aria-label="Menú"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <>
                  <line x1="3" y1="3" x2="19" y2="19" />
                  <line x1="19" y1="3" x2="3" y2="19" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="19" y2="6" />
                  <line x1="3" y1="11" x2="19" y2="11" />
                  <line x1="3" y1="16" x2="19" y2="16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 glass border-b border-[var(--color-border)] px-6 py-6 flex flex-col gap-5 md:hidden"
          >
            <a href="#servicios" className="text-[var(--color-muted)] hover:text-[var(--color-gold)] transition-colors">Servicios</a>
            <a href="#equipo" className="text-[var(--color-muted)] hover:text-[var(--color-gold)] transition-colors">Equipo</a>
            <Link to="/admin" className="text-[var(--color-muted)] hover:text-[var(--color-gold)] transition-colors">Admin</Link>
            <a
              href="#reservar"
              className="bg-[var(--color-gold)] text-[#0A0A0F] font-medium px-5 py-3 rounded-xl text-center hover:bg-[var(--color-gold-light)] transition-colors"
            >
              Reservar turno
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
