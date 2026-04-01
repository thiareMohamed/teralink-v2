export interface Booking {
  id: string
  serviceId: string
  serviceName: string
  serviceType: string
  customerName: string
  date: string
  time: string
  duration: string
  price: number
  status: 'confirmed' | 'pending' | 'cancelled'
  createdAt: string
}

const mockBookings: Booking[] = [
  {
    id: 'BK001',
    serviceId: '1',
    serviceName: 'Stadium Arena Pitch A',
    serviceType: 'football',
    customerName: 'Ahmed Hassan',
    date: '2025-04-05',
    time: '5:00 PM',
    duration: '1 hour',
    price: 45,
    status: 'confirmed',
    createdAt: '2025-04-01',
  },
  {
    id: 'BK002',
    serviceId: '2',
    serviceName: 'Le Grand Hôtel',
    serviceType: 'hotel',
    customerName: 'Marie Dupont',
    date: '2025-04-10',
    time: '3:00 PM',
    duration: '2 nights',
    price: 378,
    status: 'confirmed',
    createdAt: '2025-04-02',
  },
  {
    id: 'BK003',
    serviceId: '3',
    serviceName: 'Studio Élite Salon',
    serviceType: 'salon',
    customerName: 'Carlos R.',
    date: '2025-04-07',
    time: '11:00 AM',
    duration: '1 session',
    price: 65,
    status: 'pending',
    createdAt: '2025-04-02',
  },
  {
    id: 'BK004',
    serviceId: '4',
    serviceName: 'City Sports Complex',
    serviceType: 'football',
    customerName: 'Lina Chen',
    date: '2025-04-08',
    time: '7:00 PM',
    duration: '2 hours',
    price: 70,
    status: 'confirmed',
    createdAt: '2025-04-03',
  },
  {
    id: 'BK005',
    serviceId: '5',
    serviceName: 'Boutique Hotel Riviera',
    serviceType: 'hotel',
    customerName: 'Jean-Pierre M.',
    date: '2025-04-12',
    time: '2:00 PM',
    duration: '3 nights',
    price: 387,
    status: 'cancelled',
    createdAt: '2025-04-03',
  },
  {
    id: 'BK006',
    serviceId: '6',
    serviceName: 'Zen Spa & Wellness',
    serviceType: 'salon',
    customerName: 'Fatima Al-R.',
    date: '2025-04-09',
    time: '2:00 PM',
    duration: '1 session',
    price: 95,
    status: 'pending',
    createdAt: '2025-04-04',
  },
]

export function useBookings() {
  const bookings = ref<Booking[]>([...mockBookings])

  const stats = computed(() => ({
    total: bookings.value.length,
    confirmed: bookings.value.filter(b => b.status === 'confirmed').length,
    pending: bookings.value.filter(b => b.status === 'pending').length,
    cancelled: bookings.value.filter(b => b.status === 'cancelled').length,
    revenue: bookings.value.filter(b => b.status !== 'cancelled').reduce((sum, b) => sum + b.price, 0),
  }))

  function addBooking(booking: Omit<Booking, 'id' | 'createdAt'>) {
    bookings.value.unshift({
      ...booking,
      id: `BK${String(bookings.value.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString().split('T')[0],
    })
  }

  return { bookings, stats, addBooking }
}
