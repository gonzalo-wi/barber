import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, type LucideIcon } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { CountUp } from './CountUp';

interface Props {
  label: string;
  value: number;
  format?: (n: number) => string;
  icon: LucideIcon;
  trend?: { value: string; up: boolean };
  delay?: number;
  accent?: string;
  spark?: number[];
}

export function StatCard({ label, value, format, icon: Icon, trend, delay = 0, accent = '#C9A84C', spark }: Props) {
  const sparkData = spark?.map((v, i) => ({ i, v })) ?? [];
  const gid = `spark-${label.replace(/\s/g, '')}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] p-5 group"
      style={{
        background: `linear-gradient(160deg, color-mix(in srgb, ${accent} 7%, var(--color-surface)) 0%, var(--color-surface) 55%)`,
      }}
    >
      {/* corner glow */}
      <div
        className="absolute -right-8 -top-8 w-28 h-28 rounded-full opacity-[0.18] blur-2xl transition-opacity duration-300 group-hover:opacity-30"
        style={{ background: accent }}
      />

      <div className="relative flex items-start justify-between mb-3.5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center ring-1"
          style={{
            background: `color-mix(in srgb, ${accent} 16%, transparent)`,
            color: accent,
            // @ts-expect-error css var for ring color
            '--tw-ring-color': `color-mix(in srgb, ${accent} 30%, transparent)`,
          }}
        >
          <Icon size={18} />
        </div>
        {trend && (
          <span className={`inline-flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-lg ${trend.up ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10'}`}>
            {trend.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {trend.value}
          </span>
        )}
      </div>

      <div className="relative text-2xl md:text-[1.75rem] leading-none font-[var(--font-heading)] font-semibold tracking-tight">
        <CountUp value={value} format={format} />
      </div>
      <div className="relative text-xs text-[var(--color-muted)] mt-1.5">{label}</div>

      {/* sparkline */}
      {sparkData.length > 1 && (
        <div className="relative -mx-5 -mb-5 mt-3 h-12 opacity-90">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparkData} margin={{ top: 4, bottom: 0, left: 0, right: 0 }}>
              <defs>
                <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={accent} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={accent} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="v" stroke={accent} strokeWidth={1.75} fill={`url(#${gid})`} isAnimationActive />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </motion.div>
  );
}
