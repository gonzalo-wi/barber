import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, CalendarDays, Users, MessageSquare,
  Wallet, Scissors, Banknote, Menu, X, Bell, Search, ArrowLeft,
} from 'lucide-react';

export type AdminView = 'dashboard' | 'turnos' | 'clientes' | 'mensajes' | 'finanzas' | 'barberos' | 'sueldos';

const NAV: { id: AdminView; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'turnos', label: 'Turnos', icon: CalendarDays },
  { id: 'clientes', label: 'Clientes', icon: Users },
  { id: 'mensajes', label: 'Mensajes', icon: MessageSquare },
  { id: 'finanzas', label: 'Finanzas', icon: Wallet },
  { id: 'barberos', label: 'Barberos', icon: Scissors },
  { id: 'sueldos', label: 'Sueldos', icon: Banknote },
];

interface Props {
  view: AdminView;
  setView: (v: AdminView) => void;
  unread: number;
  children: React.ReactNode;
}

export function AdminLayout({ view, setView, unread, children }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const current = NAV.find((n) => n.id === view)!;

  const NavList = ({ onPick }: { onPick?: () => void }) => (
    <nav className="flex flex-col gap-1">
      {NAV.map((item) => {
        const active = item.id === view;
        return (
          <button
            key={item.id}
            onClick={() => { setView(item.id); onPick?.(); }}
            className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
              active ? 'text-[var(--color-gold)]' : 'text-[var(--color-muted)] hover:text-[var(--color-text)] hover:bg-white/4'
            }`}
          >
            {active && (
              <motion.div
                layoutId="nav-active"
                className="absolute inset-0 rounded-xl glass-gold -z-10"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <item.icon size={18} />
            {item.label}
            {item.id === 'mensajes' && unread > 0 && (
              <span className="ml-auto text-[10px] font-semibold bg-[var(--color-gold)] text-[#0A0A0F] rounded-full min-w-5 h-5 px-1.5 flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-dvh bg-[var(--color-bg)] flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-[var(--color-border)] p-4 fixed inset-y-0">
        <div className="font-[var(--font-heading)] text-xl font-semibold px-3 py-3 mb-4">
          <span className="text-gradient">Studio</span> Torres
        </div>
        <NavList />
        <Link
          to="/"
          className="mt-auto flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[var(--color-muted)] hover:text-[var(--color-gold)] transition-colors"
        >
          <ArrowLeft size={18} /> Volver al sitio
        </Link>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 40 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-[var(--color-surface)] border-r border-[var(--color-border)] p-4 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between mb-6 px-2">
                <div className="font-[var(--font-heading)] text-xl font-semibold">
                  <span className="text-gradient">Studio</span> Torres
                </div>
                <button onClick={() => setMobileOpen(false)} className="p-2 text-[var(--color-muted)] cursor-pointer">
                  <X size={20} />
                </button>
              </div>
              <NavList onPick={() => setMobileOpen(false)} />
              <Link to="/" className="mt-auto flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[var(--color-muted)] hover:text-[var(--color-gold)]">
                <ArrowLeft size={18} /> Volver al sitio
              </Link>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 lg:ml-64 min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 glass border-b border-[var(--color-border)] px-4 md:px-8 h-16 flex items-center gap-4">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 -ml-2 text-[var(--color-muted)] cursor-pointer">
            <Menu size={22} />
          </button>
          <div>
            <h1 className="font-[var(--font-heading)] text-xl md:text-2xl font-semibold leading-none">{current.label}</h1>
          </div>
          <div className="ml-auto flex items-center gap-2 md:gap-3">
            <div className="hidden md:flex items-center gap-2 glass rounded-xl px-3 py-2 w-56">
              <Search size={16} className="text-[var(--color-muted)]" />
              <input
                placeholder="Buscar..."
                className="bg-transparent text-sm outline-none w-full placeholder-[var(--color-muted)]"
              />
            </div>
            <button className="relative p-2.5 glass rounded-xl text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors cursor-pointer">
              <Bell size={18} />
              {unread > 0 && <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--color-gold)]" />}
            </button>
            <div className="w-9 h-9 rounded-full bg-[var(--color-gold)] text-[#0A0A0F] flex items-center justify-center text-sm font-semibold font-[var(--font-heading)]">
              DT
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
