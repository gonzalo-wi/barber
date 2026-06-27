import { BARBERS, SERVICES } from './data';

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  visits: number;
  totalSpent: number;
  lastVisit: string;
  preferredBarberId: string;
  tag: 'vip' | 'recurrente' | 'nuevo';
  avatar: string;
}

export interface Transaction {
  id: string;
  date: string;
  concept: string;
  category: 'servicio' | 'producto' | 'alquiler' | 'insumos' | 'sueldos' | 'marketing';
  type: 'ingreso' | 'egreso';
  amount: number;
  barberId?: string;
}

export interface Message {
  id: string;
  text: string;
  fromClient: boolean;
  time: string;
}

export interface Conversation {
  id: string;
  clientId: string;
  unread: number;
  lastTime: string;
  messages: Message[];
}

export interface PayrollEntry {
  barberId: string;
  baseSalary: number;
  commissionRate: number;
  servicesCount: number;
  servicesRevenue: number;
  tips: number;
}

const initials = (name: string) =>
  name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

// ---- Clients ----
const CLIENT_NAMES = [
  'Juan García', 'Matías Fernández', 'Lucas Romero', 'Nicolás Gómez', 'Tomás Díaz',
  'Federico Sosa', 'Agustín Pérez', 'Santiago López', 'Iván Castro', 'Bruno Méndez',
  'Joaquín Ruiz', 'Emiliano Vega', 'Gonzalo Torres', 'Facundo Silva', 'Mateo Acosta',
  'Benjamín Rojas', 'Thiago Núñez', 'Ramiro Ibáñez', 'Valentín Cabrera', 'Lautaro Ortiz',
];

export const CLIENTS: Client[] = CLIENT_NAMES.map((name, i) => {
  const visits = 1 + ((i * 7) % 24);
  const tag: Client['tag'] = visits > 18 ? 'vip' : visits > 4 ? 'recurrente' : 'nuevo';
  const day = String(((i * 3) % 26) + 1).padStart(2, '0');
  return {
    id: `c${i + 1}`,
    name,
    phone: `+54 11 ${String(4000 + i * 37).slice(0, 4)}-${String(1000 + i * 53).slice(0, 4)}`,
    email: `${name.toLowerCase().replace(/[^a-z]/g, '.')}@mail.com`,
    visits,
    totalSpent: visits * (2200 + (i % 5) * 600),
    lastVisit: `2026-06-${day}`,
    preferredBarberId: BARBERS[i % BARBERS.length].id,
    tag,
    avatar: initials(name),
  };
});

// ---- Transactions (last 30 days) ----
function buildTransactions(): Transaction[] {
  const txs: Transaction[] = [];
  let id = 1;
  for (let d = 0; d < 30; d++) {
    const date = new Date(2026, 5, 26 - d);
    const iso = date.toISOString().split('T')[0];
    // income: 3-9 services per day
    const count = 3 + ((d * 5) % 7);
    for (let s = 0; s < count; s++) {
      const svc = SERVICES[(d + s) % SERVICES.length];
      const barber = BARBERS[(d + s) % BARBERS.length];
      txs.push({
        id: `t${id++}`,
        date: iso,
        concept: svc.name,
        category: 'servicio',
        type: 'ingreso',
        amount: svc.price,
        barberId: barber.id,
      });
    }
    // occasional product sales
    if (d % 3 === 0) {
      txs.push({ id: `t${id++}`, date: iso, concept: 'Venta de productos', category: 'producto', type: 'ingreso', amount: 3500 + (d % 4) * 800 });
    }
  }
  // monthly expenses
  txs.push({ id: `t${id++}`, date: '2026-06-01', concept: 'Alquiler del local', category: 'alquiler', type: 'egreso', amount: 180000 });
  txs.push({ id: `t${id++}`, date: '2026-06-05', concept: 'Insumos y productos', category: 'insumos', type: 'egreso', amount: 64000 });
  txs.push({ id: `t${id++}`, date: '2026-06-10', concept: 'Campaña Instagram Ads', category: 'marketing', type: 'egreso', amount: 25000 });
  txs.push({ id: `t${id++}`, date: '2026-06-15', concept: 'Insumos y productos', category: 'insumos', type: 'egreso', amount: 38000 });
  return txs;
}
export const TRANSACTIONS = buildTransactions();

// ---- Conversations ----
export const CONVERSATIONS: Conversation[] = [
  {
    id: 'conv1', clientId: 'c1', unread: 2, lastTime: '10:42',
    messages: [
      { id: 'm1', text: 'Hola! Quería saber si tenés lugar mañana a la tarde', fromClient: true, time: '10:30' },
      { id: 'm2', text: 'Hola Juan! Sí, tengo a las 16:30 con Diego', fromClient: false, time: '10:35' },
      { id: 'm3', text: 'Perfecto, lo confirmo', fromClient: true, time: '10:41' },
      { id: 'm4', text: 'Y de paso me hago la barba también', fromClient: true, time: '10:42' },
    ],
  },
  {
    id: 'conv2', clientId: 'c3', unread: 0, lastTime: 'Ayer',
    messages: [
      { id: 'm5', text: 'Buenas, gracias por el corte de hoy! Quedó genial', fromClient: true, time: 'Ayer' },
      { id: 'm6', text: 'Gracias Lucas! Te esperamos la próxima 💈', fromClient: false, time: 'Ayer' },
    ],
  },
  {
    id: 'conv3', clientId: 'c5', unread: 1, lastTime: 'Ayer',
    messages: [
      { id: 'm7', text: '¿Atienden el sábado a la mañana?', fromClient: true, time: 'Ayer' },
    ],
  },
  {
    id: 'conv4', clientId: 'c2', unread: 0, lastTime: 'Lun',
    messages: [
      { id: 'm8', text: 'Necesito cancelar el turno del jueves', fromClient: true, time: 'Lun' },
      { id: 'm9', text: 'Sin problema Matías, lo cancelé. Cuando quieras reprogramás', fromClient: false, time: 'Lun' },
      { id: 'm10', text: 'Gracias!', fromClient: true, time: 'Lun' },
    ],
  },
];

// ---- Payroll ----
export function buildPayroll(): PayrollEntry[] {
  return BARBERS.map((b, i) => {
    const barberTxs = TRANSACTIONS.filter((t) => t.barberId === b.id && t.type === 'ingreso');
    const servicesRevenue = barberTxs.reduce((sum, t) => sum + t.amount, 0);
    return {
      barberId: b.id,
      baseSalary: 250000,
      commissionRate: [0.4, 0.35, 0.3][i] ?? 0.3,
      servicesCount: barberTxs.length,
      servicesRevenue,
      tips: 12000 + i * 4500,
    };
  });
}
export const PAYROLL = buildPayroll();
