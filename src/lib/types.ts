export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  icon: string;
}

export interface Barber {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  avatar: string;
  color: string;
  availableDays: number[];
}

export interface Appointment {
  id: string;
  serviceId: string;
  barberId: string;
  date: string;
  time: string;
  clientName: string;
  clientPhone: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface BookingState {
  step: number;
  service: Service | null;
  barber: Barber | null;
  date: string | null;
  time: string | null;
  clientName: string;
  clientPhone: string;
}
