import type { Service, Barber } from './types';

export const SERVICES: Service[] = [
  {
    id: 'corte',
    name: 'Corte Clásico',
    description: 'Corte personalizado con tijera y máquina. Incluye lavado y peinado.',
    price: 2500,
    duration: 45,
    icon: 'scissors',
  },
  {
    id: 'barba',
    name: 'Perfilado de Barba',
    description: 'Diseño y perfilado con navaja recta. Toalla caliente incluida.',
    price: 1500,
    duration: 30,
    icon: 'razor',
  },
  {
    id: 'combo',
    name: 'Combo Premium',
    description: 'Corte + barba completa. El pack más elegido del estudio.',
    price: 3500,
    duration: 75,
    icon: 'crown',
  },
  {
    id: 'coloracion',
    name: 'Coloración',
    description: 'Tinte completo o mechas. Productos profesionales de primera línea.',
    price: 5000,
    duration: 120,
    icon: 'palette',
  },
  {
    id: 'tratamiento',
    name: 'Tratamiento Capilar',
    description: 'Hidratación profunda y nutrición. Tu cabello lo va a agradecer.',
    price: 3000,
    duration: 60,
    icon: 'treatment',
  },
];

export const BARBERS: Barber[] = [
  {
    id: 'diego',
    name: 'Diego Torres',
    specialty: 'Cortes clásicos & fades',
    rating: 4.9,
    reviews: 312,
    avatar: 'DT',
    color: '#C9A84C',
    availableDays: [1, 2, 3, 4, 5, 6],
  },
  {
    id: 'martin',
    name: 'Martín Ruiz',
    specialty: 'Barba & diseño facial',
    rating: 4.8,
    reviews: 218,
    avatar: 'MR',
    color: '#10B981',
    availableDays: [1, 2, 4, 5, 6],
  },
  {
    id: 'lucas',
    name: 'Lucas Peña',
    specialty: 'Coloración & tendencias',
    rating: 4.7,
    reviews: 165,
    avatar: 'LP',
    color: '#8B5CF6',
    availableDays: [2, 3, 5, 6],
  },
];

export const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
];

export const DAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
export const MONTHS_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];
