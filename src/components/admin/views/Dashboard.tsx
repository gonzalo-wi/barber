import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import { CalendarCheck, DollarSign, Users, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import { StatCard } from '../StatCard';
import { Segmented } from '../Segmented';
import { ChartTooltip } from '../ChartTooltip';
import { CountUp } from '../CountUp';
import { useStore } from '../../../lib/store';
import { CLIENTS } from '../../../lib/crmData';
import { dailyRevenue, revenueByBarber, totals, serviceMix, revenueSpark } from '../../../lib/finance';
import { formatPrice, getServiceById, getBarberById, getTodayStats } from '../../../lib/utils';

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Buenos días';
  if (h < 19) return 'Buenas tardes';
  return 'Buenas noches';
};

export function Dashboard() {
  const { appointments } = useStore();
  const [range, setRange] = useState<'7' | '14' | '30'>('14');

  const stats = getTodayStats(appointments);
  const fin = totals();
  const revenue = dailyRevenue(Number(range));
  const byBarber = revenueByBarber().sort((a, b) => b.value - a.value);
  const mix = serviceMix();
  const totalServices = mix.reduce((s, m) => s + m.value, 0);

  const todayISO = new Date().toISOString().split('T')[0];
  const todaySchedule = appointments
    .filter((a) => a.date === todayISO && a.status !== 'cancelled')
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="space-y-6">
      {/* Greeting header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-[var(--font-heading)] text-2xl md:text-3xl font-semibold">
            {greeting()}, <span className="text-gradient">Diego</span>
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-1 capitalize">
            {new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
        <Segmented
          value={range}
          onChange={setRange}
          options={[{ value: '7', label: '7 días' }, { value: '14', label: '14 días' }, { value: '30', label: '30 días' }]}
        />
      </div>

      {/* Stats with sparklines */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Ingresos del mes" value={fin.income} format={formatPrice} icon={DollarSign} trend={{ value: '12%', up: true }} spark={revenueSpark(14)} delay={0} />
        <StatCard label="Ganancia neta" value={fin.profit} format={formatPrice} icon={TrendingUp} accent="#10B981" trend={{ value: '8%', up: true }} spark={revenueSpark(14).map((v) => v * 0.4)} delay={0.06} />
        <StatCard label="Turnos hoy" value={stats.today || todaySchedule.length} icon={CalendarCheck} accent="#3B82F6" spark={[2, 4, 3, 6, 5, 7, todaySchedule.length || 4]} delay={0.12} />
        <StatCard label="Clientes activos" value={CLIENTS.length} icon={Users} accent="#8B5CF6" trend={{ value: '5%', up: true }} spark={[8, 11, 10, 14, 13, 17, CLIENTS.length]} delay={0.18} />
      </div>

      {/* Revenue + service mix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}
          className="lg:col-span-2 glass rounded-2xl p-5 md:p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-[var(--font-heading)] text-lg font-semibold">Evolución de ingresos</h3>
              <p className="text-xs text-[var(--color-muted)]">Últimos {range} días</p>
            </div>
            <div className="text-right">
              <div className="text-xl font-[var(--font-heading)] font-semibold text-[var(--color-gold)]">
                <CountUp value={revenue.reduce((s, r) => s + r.value, 0)} format={formatPrice} />
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--color-muted)]">Total período</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenue} margin={{ left: -18, right: 6, top: 8 }}>
              <defs>
                <linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C9A84C" stopOpacity={0.45} />
                  <stop offset="60%" stopColor="#C9A84C" stopOpacity={0.08} />
                  <stop offset="100%" stopColor="#C9A84C" stopOpacity={0} />
                </linearGradient>
                <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="#C9A84C" floodOpacity="0.35" />
                </filter>
              </defs>
              <CartesianGrid strokeDasharray="4 6" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="date" stroke="#8B8A96" fontSize={11} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={28} dy={6} />
              <YAxis stroke="#8B8A96" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} width={42} />
              <Tooltip content={<ChartTooltip formatter={formatPrice} labelFormatter={(l) => `Día ${l}`} />} cursor={{ stroke: 'rgba(201,168,76,0.35)', strokeWidth: 1, strokeDasharray: '4 4' }} />
              <Area type="monotone" dataKey="value" name="Ingresos" stroke="#C9A84C" strokeWidth={2.5} fill="url(#goldArea)" filter="url(#goldGlow)" dot={false} activeDot={{ r: 5, fill: '#C9A84C', stroke: '#09090F', strokeWidth: 2 }} animationDuration={900} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Service mix donut */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-5 md:p-6"
        >
          <h3 className="font-[var(--font-heading)] text-lg font-semibold mb-1">Servicios más pedidos</h3>
          <p className="text-xs text-[var(--color-muted)] mb-2">Distribución del mes</p>
          <div className="relative">
            <ResponsiveContainer width="100%" height={170}>
              <PieChart>
                <Pie data={mix} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={52} outerRadius={78} paddingAngle={3} stroke="none" animationDuration={900}>
                  {mix.map((m, i) => <Cell key={i} fill={m.color} />)}
                </Pie>
                <Tooltip content={<ChartTooltip formatter={(v) => `${v} servicios`} />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-2xl font-[var(--font-heading)] font-semibold">
                <CountUp value={totalServices} />
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--color-muted)]">servicios</div>
            </div>
          </div>
          <div className="space-y-1.5 mt-4">
            {mix.map((m) => (
              <div key={m.name} className="flex items-center gap-2 text-xs">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: m.color }} />
                <span className="text-[var(--color-muted)] flex-1 truncate">{m.name}</span>
                <span className="font-medium tabular-nums">{Math.round((m.value / totalServices) * 100)}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Barber ranking + today schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34 }}
          className="glass rounded-2xl p-5 md:p-6"
        >
          <h3 className="font-[var(--font-heading)] text-lg font-semibold mb-1">Ranking de barberos</h3>
          <p className="text-xs text-[var(--color-muted)] mb-5">Facturación del mes</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={byBarber} layout="vertical" margin={{ left: 6, right: 12 }} barCategoryGap={14}>
              <CartesianGrid strokeDasharray="4 6" stroke="rgba(255,255,255,0.05)" horizontal={false} />
              <XAxis type="number" stroke="#8B8A96" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} />
              <YAxis type="category" dataKey="name" stroke="#8B8A96" fontSize={12} tickLine={false} axisLine={false} width={56} />
              <Tooltip content={<ChartTooltip formatter={formatPrice} />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="value" name="Facturado" radius={[0, 8, 8, 0]} animationDuration={900}>
                {byBarber.map((b, i) => <Cell key={i} fill={b.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass rounded-2xl p-5 md:p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-[var(--font-heading)] text-lg font-semibold">Agenda de hoy</h3>
            {todaySchedule.length > 0 && (
              <span className="text-xs text-[var(--color-muted)]">{todaySchedule.length} turnos</span>
            )}
          </div>
          {todaySchedule.length === 0 ? (
            <div className="text-center py-12 text-sm text-[var(--color-muted)]">
              <Clock size={32} className="mx-auto mb-3 opacity-40" strokeWidth={1.5} />
              No hay turnos para hoy. Los nuevos turnos aparecerán acá automáticamente.
            </div>
          ) : (
            <div className="space-y-2">
              {todaySchedule.map((apt, i) => {
                const barber = getBarberById(apt.barberId);
                const service = getServiceById(apt.serviceId);
                return (
                  <motion.div
                    key={apt.id}
                    initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 + i * 0.04 }}
                    className="flex items-center gap-4 p-3 rounded-xl bg-white/2 border border-[var(--color-border)] hover:border-[var(--color-gold)]/30 transition-colors group"
                  >
                    <div className="text-sm font-semibold text-[var(--color-gold)] w-12 tabular-nums">{apt.time}</div>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-[#0A0A0F]" style={{ background: barber?.color }}>
                      {barber?.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{apt.clientName}</div>
                      <div className="text-xs text-[var(--color-muted)] truncate">{service?.name} · {barber?.name}</div>
                    </div>
                    <div className="text-sm font-medium text-[var(--color-gold)] hidden sm:block tabular-nums">{formatPrice(service?.price ?? 0)}</div>
                    <ArrowRight size={15} className="text-[var(--color-muted)] opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block" />
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
