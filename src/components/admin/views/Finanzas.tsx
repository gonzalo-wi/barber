import { motion } from 'framer-motion';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { StatCard } from '../StatCard';
import { ChartTooltip } from '../ChartTooltip';
import { TRANSACTIONS } from '../../../lib/crmData';
import { totals, expensesByCategory, dailyRevenue, revenueSpark } from '../../../lib/finance';
import { formatPrice, getBarberById } from '../../../lib/utils';

const PIE_COLORS = ['#C9A84C', '#10B981', '#3B82F6', '#8B5CF6', '#EF4444', '#E2C06E'];

export function Finanzas() {
  const fin = totals();
  const expenses = expensesByCategory();
  const totalExpenses = expenses.reduce((s, e) => s + e.value, 0);
  const revenue = dailyRevenue(30);
  const recent = [...TRANSACTIONS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 12);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Ingresos del mes" value={fin.income} format={formatPrice} icon={TrendingUp} accent="#10B981" trend={{ value: '12%', up: true }} spark={revenueSpark(14)} />
        <StatCard label="Egresos del mes" value={fin.expense} format={formatPrice} icon={TrendingDown} accent="#EF4444" trend={{ value: '4%', up: false }} spark={revenueSpark(14).map((v) => v * 0.6).reverse()} delay={0.06} />
        <StatCard label="Ganancia neta" value={fin.profit} format={formatPrice} icon={Wallet} accent="#C9A84C" trend={{ value: '8%', up: true }} spark={revenueSpark(14).map((v) => v * 0.4)} delay={0.12} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue trend */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="lg:col-span-2 glass rounded-2xl p-5"
        >
          <h3 className="font-[var(--font-heading)] text-lg font-semibold mb-1">Flujo de ingresos</h3>
          <p className="text-xs text-[var(--color-muted)] mb-5">Últimos 30 días</p>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenue} margin={{ left: -16, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="finFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity={0.45} />
                  <stop offset="60%" stopColor="#10B981" stopOpacity={0.08} />
                  <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <filter id="greenGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="#10B981" floodOpacity="0.3" />
                </filter>
              </defs>
              <CartesianGrid strokeDasharray="4 6" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="date" stroke="#8B8A96" fontSize={10} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={28} dy={6} />
              <YAxis stroke="#8B8A96" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} width={42} />
              <Tooltip content={<ChartTooltip formatter={formatPrice} labelFormatter={(l) => `Día ${l}`} />} cursor={{ stroke: 'rgba(16,185,129,0.35)', strokeWidth: 1, strokeDasharray: '4 4' }} />
              <Area type="monotone" dataKey="value" name="Ingresos" stroke="#10B981" strokeWidth={2.5} fill="url(#finFill)" filter="url(#greenGlow)" dot={false} activeDot={{ r: 5, fill: '#10B981', stroke: '#09090F', strokeWidth: 2 }} animationDuration={900} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Expenses pie */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-5"
        >
          <h3 className="font-[var(--font-heading)] text-lg font-semibold mb-1">Egresos</h3>
          <p className="text-xs text-[var(--color-muted)] mb-2">Por categoría</p>
          <div className="relative">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={expenses} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={52} outerRadius={78} paddingAngle={3} stroke="none" animationDuration={900}>
                  {expenses.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip content={<ChartTooltip formatter={formatPrice} />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-base font-[var(--font-heading)] font-semibold">{formatPrice(totalExpenses)}</div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--color-muted)]">total</div>
            </div>
          </div>
          <div className="space-y-1.5 mt-4">
            {expenses.map((e, i) => (
              <div key={e.name} className="flex items-center gap-2 text-xs">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                <span className="text-[var(--color-muted)] flex-1">{e.name}</span>
                <span className="font-medium">{formatPrice(e.value)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent transactions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
        className="glass rounded-2xl p-5"
      >
        <h3 className="font-[var(--font-heading)] text-lg font-semibold mb-4">Movimientos recientes</h3>
        <div className="space-y-2">
          {recent.map((t) => {
            const barber = t.barberId ? getBarberById(t.barberId) : null;
            const income = t.type === 'ingreso';
            return (
              <div key={t.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/2 border border-[var(--color-border)]">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${income ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'}`}>
                  {income ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{t.concept}</div>
                  <div className="text-xs text-[var(--color-muted)]">
                    {t.date.slice(8)}/{t.date.slice(5, 7)} {barber && `· ${barber.name}`}
                  </div>
                </div>
                <div className={`text-sm font-semibold ${income ? 'text-green-400' : 'text-red-400'}`}>
                  {income ? '+' : '−'}{formatPrice(t.amount)}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
