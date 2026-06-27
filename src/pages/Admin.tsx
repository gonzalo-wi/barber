import { useState } from 'react';
import { AdminLayout, type AdminView } from '../components/admin/AdminLayout';
import { Dashboard } from '../components/admin/views/Dashboard';
import { Turnos } from '../components/admin/views/Turnos';
import { Clientes } from '../components/admin/views/Clientes';
import { Mensajes } from '../components/admin/views/Mensajes';
import { Finanzas } from '../components/admin/views/Finanzas';
import { Barberos } from '../components/admin/views/Barberos';
import { Sueldos } from '../components/admin/views/Sueldos';
import { CONVERSATIONS } from '../lib/crmData';

export function Admin() {
  const [view, setView] = useState<AdminView>('dashboard');
  const unread = CONVERSATIONS.reduce((s, c) => s + c.unread, 0);

  return (
    <AdminLayout view={view} setView={setView} unread={unread}>
      {view === 'dashboard' && <Dashboard />}
      {view === 'turnos' && <Turnos />}
      {view === 'clientes' && <Clientes />}
      {view === 'mensajes' && <Mensajes />}
      {view === 'finanzas' && <Finanzas />}
      {view === 'barberos' && <Barberos />}
      {view === 'sueldos' && <Sueldos />}
    </AdminLayout>
  );
}
