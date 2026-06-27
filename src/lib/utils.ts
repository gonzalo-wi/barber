import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { BARBERS, SERVICES } from './data';
import type { Appointment } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(price);
}

export function generateId() {
  return Math.random().toString(36).slice(2, 9).toUpperCase();
}

export function getServiceById(id: string) {
  return SERVICES.find((s) => s.id === id);
}

export function getBarberById(id: string) {
  return BARBERS.find((b) => b.id === id);
}

export function formatDate(dateStr: string) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export function getTodayStats(appointments: Appointment[]) {
  const today = new Date().toISOString().split('T')[0];
  const todayApts = appointments.filter((a) => a.date === today);
  return {
    total: appointments.length,
    today: todayApts.length,
    pending: appointments.filter((a) => a.status === 'pending').length,
    confirmed: appointments.filter((a) => a.status === 'confirmed').length,
  };
}
