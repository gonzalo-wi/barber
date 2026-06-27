import { TRANSACTIONS, PAYROLL, type Transaction } from './crmData';
import { BARBERS, SERVICES } from './data';

export function totals(txs: Transaction[] = TRANSACTIONS) {
  const income = txs.filter((t) => t.type === 'ingreso').reduce((s, t) => s + t.amount, 0);
  const expense = txs.filter((t) => t.type === 'egreso').reduce((s, t) => s + t.amount, 0);
  const payrollTotal = PAYROLL.reduce(
    (s, p) => s + p.baseSalary + p.servicesRevenue * p.commissionRate + p.tips,
    0
  );
  return { income, expense: expense + payrollTotal, profit: income - expense - payrollTotal, payrollTotal };
}

/** Daily income for the last N days, oldest → newest. */
export function dailyRevenue(days = 14) {
  const map = new Map<string, number>();
  for (let d = days - 1; d >= 0; d--) {
    const date = new Date(2026, 5, 26 - d);
    map.set(date.toISOString().split('T')[0], 0);
  }
  TRANSACTIONS.filter((t) => t.type === 'ingreso').forEach((t) => {
    if (map.has(t.date)) map.set(t.date, (map.get(t.date) ?? 0) + t.amount);
  });
  return Array.from(map.entries()).map(([date, value]) => ({
    date: date.slice(8) + '/' + date.slice(5, 7),
    value,
  }));
}

export function revenueByBarber() {
  return BARBERS.map((b) => ({
    name: b.name.split(' ')[0],
    value: TRANSACTIONS.filter((t) => t.barberId === b.id && t.type === 'ingreso').reduce((s, t) => s + t.amount, 0),
    color: b.color,
  }));
}

/** Service popularity mix (by number of services sold). */
export function serviceMix() {
  const counts = SERVICES.map((s) => ({
    name: s.name,
    value: TRANSACTIONS.filter((t) => t.concept === s.name && t.type === 'ingreso').length,
    color: '',
  }));
  const palette = ['#C9A84C', '#10B981', '#3B82F6', '#8B5CF6', '#E2C06E'];
  return counts.map((c, i) => ({ ...c, color: palette[i % palette.length] }));
}

/** Just the numeric values of daily revenue — handy for sparklines. */
export function revenueSpark(days = 14) {
  return dailyRevenue(days).map((d) => d.value);
}

/** Daily revenue values for a single barber — for per-barber sparklines. */
export function barberRevenueSpark(barberId: string, days = 14) {
  const map = new Map<string, number>();
  for (let d = days - 1; d >= 0; d--) {
    const date = new Date(2026, 5, 26 - d);
    map.set(date.toISOString().split('T')[0], 0);
  }
  TRANSACTIONS.filter((t) => t.barberId === barberId && t.type === 'ingreso').forEach((t) => {
    if (map.has(t.date)) map.set(t.date, (map.get(t.date) ?? 0) + t.amount);
  });
  return Array.from(map.values());
}

export function expensesByCategory() {
  const map = new Map<string, number>();
  TRANSACTIONS.filter((t) => t.type === 'egreso').forEach((t) => {
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
  });
  map.set('sueldos', PAYROLL.reduce((s, p) => s + p.baseSalary + p.servicesRevenue * p.commissionRate + p.tips, 0));
  const labels: Record<string, string> = {
    alquiler: 'Alquiler', insumos: 'Insumos', marketing: 'Marketing', sueldos: 'Sueldos', producto: 'Productos', servicio: 'Servicios',
  };
  return Array.from(map.entries()).map(([cat, value]) => ({ name: labels[cat] ?? cat, value }));
}
