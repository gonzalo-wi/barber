import { motion } from 'framer-motion';
import { Banknote, Percent, Gift, Wallet } from 'lucide-react';
import { PAYROLL } from '../../../lib/crmData';
import { getBarberById, formatPrice } from '../../../lib/utils';
import { Button } from '../../ui/Button';

const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

export function Sueldos() {
  const rows = PAYROLL.map((p) => {
    const commission = p.servicesRevenue * p.commissionRate;
    const total = p.baseSalary + commission + p.tips;
    return { ...p, commission, total, barber: getBarberById(p.barberId)! };
  });
  const grandTotal = rows.reduce((s, r) => s + r.total, 0);
  const totalCommission = rows.reduce((s, r) => s + r.commission, 0);
  const totalBase = rows.reduce((s, r) => s + r.baseSalary, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass rounded-2xl p-5">
          <Wallet size={18} className="text-[var(--color-gold)] mb-3" />
          <div className="text-2xl font-[var(--font-heading)] font-semibold">{formatPrice(grandTotal)}</div>
          <div className="text-xs text-[var(--color-muted)] mt-1">Total a liquidar</div>
        </div>
        <div className="glass rounded-2xl p-5">
          <Banknote size={18} className="text-blue-400 mb-3" />
          <div className="text-2xl font-[var(--font-heading)] font-semibold">{formatPrice(totalBase)}</div>
          <div className="text-xs text-[var(--color-muted)] mt-1">Sueldos base</div>
        </div>
        <div className="glass rounded-2xl p-5">
          <Percent size={18} className="text-green-400 mb-3" />
          <div className="text-2xl font-[var(--font-heading)] font-semibold">{formatPrice(totalCommission)}</div>
          <div className="text-xs text-[var(--color-muted)] mt-1">Comisiones</div>
        </div>
        <div className="glass rounded-2xl p-5">
          <Gift size={18} className="text-purple-400 mb-3" />
          <div className="text-2xl font-[var(--font-heading)] font-semibold">{formatPrice(rows.reduce((s, r) => s + r.tips, 0))}</div>
          <div className="text-xs text-[var(--color-muted)] mt-1">Propinas</div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass rounded-2xl p-5"
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-[var(--font-heading)] text-lg font-semibold">
            Liquidación · {MONTHS[5]} 2026
          </h3>
          <Button size="sm" variant="outline">Exportar</Button>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-[var(--color-muted)] border-b border-[var(--color-border)]">
                <th className="pb-3 font-medium">Barbero</th>
                <th className="pb-3 font-medium text-right">Base</th>
                <th className="pb-3 font-medium text-right">Comisión</th>
                <th className="pb-3 font-medium text-right">Propinas</th>
                <th className="pb-3 font-medium text-right">Total</th>
                <th className="pb-3 font-medium text-right">Acción</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.barberId} className="border-b border-[var(--color-border)]/50">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-[#0A0A0F]" style={{ background: r.barber.color }}>
                        {r.barber.avatar}
                      </div>
                      <div>
                        <div className="font-medium">{r.barber.name}</div>
                        <div className="text-xs text-[var(--color-muted)]">{Math.round(r.commissionRate * 100)}% comisión · {r.servicesCount} servicios</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-right tabular-nums">{formatPrice(r.baseSalary)}</td>
                  <td className="py-4 text-right tabular-nums text-green-400">{formatPrice(r.commission)}</td>
                  <td className="py-4 text-right tabular-nums text-purple-400">{formatPrice(r.tips)}</td>
                  <td className="py-4 text-right tabular-nums font-semibold text-[var(--color-gold)]">{formatPrice(r.total)}</td>
                  <td className="py-4 text-right">
                    <Button size="sm">Pagar</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-3">
          {rows.map((r) => (
            <div key={r.barberId} className="bg-white/2 border border-[var(--color-border)] rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-[#0A0A0F]" style={{ background: r.barber.color }}>
                  {r.barber.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{r.barber.name}</div>
                  <div className="text-xs text-[var(--color-muted)]">{Math.round(r.commissionRate * 100)}% · {r.servicesCount} serv.</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-[var(--color-gold)]">{formatPrice(r.total)}</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs mb-3">
                <div><div className="text-[var(--color-muted)]">Base</div><div className="font-medium">{formatPrice(r.baseSalary)}</div></div>
                <div><div className="text-[var(--color-muted)]">Comisión</div><div className="font-medium text-green-400">{formatPrice(r.commission)}</div></div>
                <div><div className="text-[var(--color-muted)]">Propinas</div><div className="font-medium text-purple-400">{formatPrice(r.tips)}</div></div>
              </div>
              <Button size="sm" className="w-full">Pagar liquidación</Button>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
