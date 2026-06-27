# Studio Torres — Guía de integración del backend

Documento de referencia para conectar el frontend a tu API. El front hoy usa datos mock; cada
módulo consume **funciones puras** de unos pocos archivos. Si reemplazás esas funciones por
llamadas `fetch`/`axios` a estos endpoints, el resto de la UI funciona sin cambios.

## Dónde tocar (puntos de integración)

| Archivo | Qué provee hoy | Reemplazar por |
|---------|----------------|----------------|
| `src/lib/data.ts` | `SERVICES`, `BARBERS` (catálogo estático) | `GET /services`, `GET /barbers` |
| `src/lib/store.ts` | Turnos en `localStorage` (Zustand) | Llamadas a `/appointments` |
| `src/lib/crmData.ts` | Clientes, transacciones, mensajes, nómina (mock) | Endpoints de cada módulo (abajo) |
| `src/lib/finance.ts` | Agregaciones calculadas en el cliente | Idealmente, endpoints `/stats/*` que devuelvan ya agregado |

**Convenciones generales**
- Base URL sugerida: `/api/v1`
- Auth: `Authorization: Bearer <token>` en todas las rutas del admin. Las rutas públicas
  (catálogo + crear turno) pueden ir sin auth o con API key.
- Formato de fechas: `YYYY-MM-DD`. Horas: `HH:mm` (24h). Montos: enteros en ARS (sin decimales).
- Respuestas de error: `{ "error": { "code": string, "message": string } }` con HTTP status acorde.
- Paginación (listas largas): `?page=1&limit=20` → `{ data: [...], total, page, limit }`.

---

## 1. Catálogo (público)

Usado por la landing y el flujo de reserva.

### `GET /services`
```json
[
  { "id": "corte", "name": "Corte Clásico", "description": "…",
    "price": 2500, "duration": 45, "icon": "scissors" }
]
```
> `icon` es una **clave** (`scissors | razor | crown | palette | treatment`), no una URL.
> Mapea a un componente en `src/components/ui/icons.tsx`. Si agregás servicios, sumá la clave ahí.

### `GET /barbers`
```json
[
  { "id": "diego", "name": "Diego Torres", "specialty": "Cortes clásicos & fades",
    "rating": 4.9, "reviews": 312, "avatar": "DT", "color": "#C9A84C",
    "availableDays": [1,2,3,4,5,6] }
]
```
> `availableDays`: 0=Domingo … 6=Sábado. `avatar` son iniciales (o podés devolver URL de imagen
> y ajustar el componente). `color` se usa en toda la UI para identificar al barbero.

---

## 2. Turnos (`/appointments`)

Modelo (`src/lib/types.ts → Appointment`):
```ts
{
  id: string;
  serviceId: string;
  barberId: string;
  date: string;        // "2026-06-26"
  time: string;        // "16:30"
  clientName: string;
  clientPhone: string;
  status: "confirmed" | "pending" | "cancelled";
  createdAt: string;   // ISO
}
```

### `GET /appointments?date=&barberId=&status=`
Lista de turnos. Filtros opcionales. Usado por **Turnos** y **Dashboard** (agenda de hoy).

### `GET /appointments/availability?barberId=&date=`
**Clave para el flujo de reserva.** Devuelve los horarios libres de un barbero en una fecha.
```json
{ "date": "2026-06-27", "barberId": "diego",
  "slots": [ { "time": "09:00", "available": true }, { "time": "09:30", "available": false } ] }
```
> Hoy el front calcula los ocupados cruzando turnos existentes (`bookedSlots` en
> `BookingModal.tsx`). Conviene mover esa lógica al backend para evitar reservas dobles.

### `POST /appointments`
Crea un turno (desde la web pública). Body: `serviceId, barberId, date, time, clientName, clientPhone`.
El backend setea `id`, `status` (`pending` o `confirmed`), `createdAt`.
> ⚠️ Validar disponibilidad **en el backend** dentro de una transacción para evitar choques.

### `PATCH /appointments/:id` · `DELETE /appointments/:id`
Cambiar estado (`confirmed`/`cancelled`) o eliminar. Usado por los botones Confirmar/Cancelar.

---

## 3. Clientes (`/clients`)

Modelo (`crmData.ts → Client`):
```ts
{ id, name, phone, email, visits, totalSpent, lastVisit,
  preferredBarberId, tag: "vip"|"recurrente"|"nuevo", avatar }
```
- `GET /clients?search=&tag=` — lista (la usa el módulo Clientes).
- `GET /clients/:id` — ficha + historial de turnos.
- `POST /clients` · `PATCH /clients/:id` — alta/edición.
> `visits`, `totalSpent`, `lastVisit` y `tag` son **derivados** del historial de turnos.
> Calculalos en el backend (p. ej. `tag = vip si visits>18`, `recurrente si >4`, si no `nuevo`).

---

## 4. Mensajes (`/conversations`)

Modelos (`crmData.ts → Conversation`, `Message`):
```ts
Conversation { id, clientId, unread, lastTime, messages: Message[] }
Message      { id, text, fromClient: boolean, time }
```
- `GET /conversations` — bandeja (lista con `unread` y último mensaje).
- `GET /conversations/:id/messages` — hilo completo.
- `POST /conversations/:id/messages` — enviar (body `{ text }`, `fromClient:false`).
- `PATCH /conversations/:id/read` — marcar como leído (resetea `unread`).
> Para tiempo real, sumá **WebSocket** (`ws://…/conversations`) que emita mensajes nuevos.
> Si integrás **WhatsApp Business API**, este módulo es el lugar natural para enchufarlo
> (webhook entrante → crea `Message fromClient:true`; envío saliente → `POST .../messages`).

---

## 5. Finanzas (`/transactions`, `/stats`)

Modelo (`crmData.ts → Transaction`):
```ts
{ id, date, concept,
  category: "servicio"|"producto"|"alquiler"|"insumos"|"sueldos"|"marketing",
  type: "ingreso"|"egreso", amount, barberId? }
```
- `GET /transactions?from=&to=&type=&category=` — movimientos (lista reciente).
- `POST /transactions` — registrar ingreso/egreso manual.

**Agregaciones** (hoy en `finance.ts`, mejor servirlas ya calculadas):
- `GET /stats/summary?month=` → `{ income, expense, profit, payrollTotal }`
- `GET /stats/revenue?days=30` → `[{ date, value }]` (serie diaria, gráfico de área)
- `GET /stats/revenue-by-barber?month=` → `[{ barberId, name, value }]`
- `GET /stats/expenses-by-category?month=` → `[{ category, value }]`
> El Dashboard y Finanzas consumen estas series. Si las devolvés ya agregadas, borrás
> `finance.ts` casi entero y ganás performance.

---

## 6. Barberos (gestión) — extiende `/barbers`

Reusa `GET /barbers` + métricas de rendimiento:
- `GET /barbers/:id/stats?month=` → `{ servicesCount, servicesRevenue, rating, reviews }`
- `PATCH /barbers/:id` — editar especialidad, `availableDays`, `color`, etc.

---

## 7. Sueldos / Nómina (`/payroll`)

Modelo (`crmData.ts → PayrollEntry`):
```ts
{ barberId, baseSalary, commissionRate, servicesCount, servicesRevenue, tips }
```
Total a pagar = `baseSalary + servicesRevenue * commissionRate + tips`.

- `GET /payroll?month=2026-06` → liquidación de todos los barberos del período.
- `PATCH /barbers/:id/payroll` — configurar `baseSalary` y `commissionRate`.
- `POST /payroll/:barberId/settle` — marcar liquidación como **pagada** (botón "Pagar").
- `GET /payroll/export?month=&format=csv|pdf` — exportación (botón "Exportar").
> `servicesCount`, `servicesRevenue` y `tips` se derivan de turnos/transacciones del mes.

---

## Orden sugerido de implementación

1. **Catálogo** (`/services`, `/barbers`) — desbloquea landing + reserva.
2. **Turnos** (`/appointments` + `availability`) — el core del negocio.
3. **Clientes** — derivar de turnos.
4. **Finanzas + Sueldos** — derivar de turnos/transacciones.
5. **Mensajes** (+ WhatsApp / WebSocket) — al final, es el más independiente.

## Checklist de seguridad
- [ ] Auth en todo `/admin`; rate-limit en `POST /appointments` (público).
- [ ] Validar disponibilidad del turno **en transacción** (evitar doble reserva).
- [ ] Sanitizar `clientName`/`text` (anti-XSS) antes de persistir.
- [ ] No exponer `totalSpent`/`payroll` en rutas públicas.
