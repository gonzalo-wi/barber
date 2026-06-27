import { motion } from 'framer-motion';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { Star, Scissors, TrendingUp, Calendar } from 'lucide-react';
import { BARBERS, DAYS_ES } from '../../../lib/data';
import { PAYROLL } from '../../../lib/crmData';
import { formatPrice } from '../../../lib/utils';
import { barberRevenueSpark } from '../../../lib/finance';
import { CountUp } from '../CountUp';

export function Barberos() {
  const maxRevenue = Math.max(...PAYROLL.map((p) => p.servicesRevenue));

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {BARBERS.map((barber, i) => {
          const pay = PAYROLL.find((p) => p.barberId === barber.id)!;
          const pct = Math.round((pay.servicesRevenue / maxRevenue) * 100);
          const spark = barberRevenueSpark(barber.id, 14).map((v, idx) => ({ idx, v }));
          const gid = `barber-spark-${barber.id}`;
          return (
            <motion.div
              key={barber.id}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="glass rounded-2xl p-6 relative overflow-hidden hover:border-[var(--color-gold)]/25 transition-colors"
            >
              <div
                className="absolute -right-10 -top-10 w-32 h-32 rounded-full opacity-[0.12] blur-2xl"
                style={{ background: barber.color }}
              />
              <div className="relative flex items-start gap-4 mb-5">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-semibold font-[var(--font-heading)] text-[#0A0A0F]"
                  style={{ background: barber.color, boxShadow: `0 8px 24px ${barber.color}40` }}
                >
                  {barber.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-[var(--font-heading)] text-lg font-semibold">{barber.name}</div>
                  <div className="text-xs text-[var(--color-muted)]">{barber.specialty}</div>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={12} fill={barber.color} stroke="none" />
                    <span className="text-xs font-medium">{barber.rating}</span>
                    <span className="text-xs text-[var(--color-muted)]">({barber.reviews})</span>
                  </div>
                </div>
                {/* per-barber sparkline */}
                <div className="w-24 h-10 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={spark} margin={{ top: 2, bottom: 2, left: 0, right: 0 }}>
                      <defs>
                        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={barber.color} stopOpacity={0.4} />
                          <stop offset="100%" stopColor={barber.color} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="v" stroke={barber.color} strokeWidth={1.75} fill={`url(#${gid})`} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="relative grid grid-cols-3 gap-3 mb-5">
                <div className="bg-white/2 rounded-xl p-3">
                  <Scissors size={15} className="text-[var(--color-gold)] mb-1.5" />
                  <div className="text-lg font-semibold tabular-nums"><CountUp value={pay.servicesCount} /></div>
                  <div className="text-[10px] text-[var(--color-muted)]">servicios</div>
                </div>
                <div className="bg-white/2 rounded-xl p-3">
                  <TrendingUp size={15} className="text-green-400 mb-1.5" />
                  <div className="text-lg font-semibold tabular-nums"><CountUp value={pay.servicesRevenue} format={formatPrice} /></div>
                  <div className="text-[10px] text-[var(--color-muted)]">facturado</div>
                </div>
                <div className="bg-white/2 rounded-xl p-3">
                  <Calendar size={15} className="text-blue-400 mb-1.5" />
                  <div className="text-lg font-semibold tabular-nums"><CountUp value={barber.availableDays.length} /></div>
                  <div className="text-[10px] text-[var(--color-muted)]">días/sem</div>
                </div>
              </div>

              {/* Performance bar */}
              <div className="mb-5">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[var(--color-muted)]">Rendimiento mensual</span>
                  <span className="font-medium">{pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                    className="h-full rounded-full" style={{ background: barber.color }}
                  />
                </div>
              </div>

              {/* Availability */}
              <div>
                <div className="text-xs text-[var(--color-muted)] mb-2">Disponibilidad</div>
                <div className="flex gap-1.5">
                  {DAYS_ES.map((day, di) => {
                    const available = barber.availableDays.includes(di);
                    return (
                      <div
                        key={di}
                        className={`flex-1 text-center py-1.5 rounded-lg text-[10px] font-medium ${
                          available ? 'bg-[var(--color-gold)]/15 text-[var(--color-gold)]' : 'bg-white/2 text-[var(--color-muted)]/40'
                        }`}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
