import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Appointment } from './types';

interface AppStore {
  appointments: Appointment[];
  addAppointment: (apt: Appointment) => void;
  updateStatus: (id: string, status: Appointment['status']) => void;
  cancelAppointment: (id: string) => void;
}

export const useStore = create<AppStore>()(
  persist(
    (set) => ({
      appointments: [],
      addAppointment: (apt) =>
        set((s) => ({ appointments: [apt, ...s.appointments] })),
      updateStatus: (id, status) =>
        set((s) => ({
          appointments: s.appointments.map((a) =>
            a.id === id ? { ...a, status } : a
          ),
        })),
      cancelAppointment: (id) =>
        set((s) => ({
          appointments: s.appointments.map((a) =>
            a.id === id ? { ...a, status: 'cancelled' } : a
          ),
        })),
    }),
    { name: 'studio-torres-appointments' }
  )
);
