import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Crown, Star, UserPlus } from 'lucide-react';
import { CLIENTS, type Client } from '../../../lib/crmData';
import { getBarberById, formatPrice, formatDate } from '../../../lib/utils';
import { CountUp } from '../CountUp';

const TAG_CONFIG: Record<Client['tag'], { label: string; cls: string; icon: typeof Crown }> = {
  vip: { label: 'VIP', cls: 'text-[var(--color-gold)] bg-[var(--color-gold)]/10 border-[var(--color-gold)]/25', icon: Crown },
  recurrente: { label: 'Recurrente', cls: 'text-blue-400 bg-blue-400/10 border-blue-400/20', icon: Star },
  nuevo: { label: 'Nuevo', cls: 'text-green-400 bg-green-400/10 border-green-400/20', icon: UserPlus },
};

export function Clientes() {
  const [search, setSearch] = useState('');
  const [tag, setTag] = useState<'all' | Client['tag']>('all');

  const filtered = CLIENTS.filter((c) => {
    const ms = !search || c.name.toLowerCase().includes(search.toLowerCase());
    const mt = tag === 'all' || c.tag === tag;
    return ms && mt;
  }).sort((a, b) => b.totalSpent - a.totalSpent);

  return (
    <div className="space-y-5">
      {/* summary */}
      <div className="grid grid-cols-3 gap-4">
        {(['vip', 'recurrente', 'nuevo'] as const).map((t, i) => {
          const cfg = TAG_CONFIG[t];
          const count = CLIENTS.filter((c) => c.tag === t).length;
          return (
            <motion.button
              key={t}
              onClick={() => setTag(tag === t ? 'all' : t)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -3 }}
              className={`glass rounded-2xl p-4 flex items-center gap-3 text-left cursor-pointer transition-colors ${tag === t ? 'ring-1 ring-[var(--color-gold)]/40' : ''}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${cfg.cls}`}>
                <cfg.icon size={18} />
              </div>
              <div>
                <div className="text-xl font-[var(--font-heading)] font-semibold">
                  <CountUp value={count} />
                </div>
                <div className="text-xs text-[var(--color-muted)]">{cfg.label}</div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex gap-2 flex-wrap">
          {(['all', 'vip', 'recurrente', 'nuevo'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer border ${
                tag === t ? 'bg-[var(--color-gold)] text-[#0A0A0F] border-[var(--color-gold)]'
                : 'border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-text)]'
              }`}
            >
              {t === 'all' ? 'Todos' : TAG_CONFIG[t].label}
            </button>
          ))}
        </div>
        <input
          type="search" placeholder="Buscar cliente..." value={search} onChange={(e) => setSearch(e.target.value)}
          className="sm:ml-auto bg-white/4 border border-[var(--color-border)] rounded-xl px-4 py-2 text-sm outline-none focus:border-[var(--color-gold)] transition-colors w-full sm:w-56"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((c, i) => {
          const barber = getBarberById(c.preferredBarberId);
          const cfg = TAG_CONFIG[c.tag];
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
              whileHover={{ y: -3 }}
              className="glass rounded-2xl p-5 hover:border-[var(--color-gold)]/25 transition-colors"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="w-11 h-11 rounded-full bg-[var(--color-surface-3)] border border-[var(--color-border)] flex items-center justify-center text-sm font-semibold font-[var(--font-heading)]">
                  {c.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{c.name}</div>
                  <div className="text-xs text-[var(--color-muted)]">Atiende con {barber?.name.split(' ')[0]}</div>
                </div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border flex items-center gap-1 ${cfg.cls}`}>
                  <cfg.icon size={10} /> {cfg.label}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                <div className="bg-white/2 rounded-lg py-2">
                  <div className="text-sm font-semibold tabular-nums"><CountUp value={c.visits} /></div>
                  <div className="text-[10px] text-[var(--color-muted)]">visitas</div>
                </div>
                <div className="bg-white/2 rounded-lg py-2">
                  <div className="text-sm font-semibold text-[var(--color-gold)] tabular-nums"><CountUp value={c.totalSpent} format={formatPrice} /></div>
                  <div className="text-[10px] text-[var(--color-muted)]">gastado</div>
                </div>
                <div className="bg-white/2 rounded-lg py-2">
                  <div className="text-sm font-semibold capitalize">{formatDate(c.lastVisit).split(' ').slice(0, 2).join(' ')}</div>
                  <div className="text-[10px] text-[var(--color-muted)]">última</div>
                </div>
              </div>

              <div className="flex gap-2">
                <a href={`tel:${c.phone}`} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium border border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors">
                  <Phone size={13} /> Llamar
                </a>
                <a href={`mailto:${c.email}`} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium border border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors">
                  <Mail size={13} /> Email
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
