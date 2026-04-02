export type Status = 'confirmed' | 'pending' | 'cancelled'

export type ServiceItem = {
  id: number
  category: 'football' | 'hotel' | 'salon'
  name: string
  location: string
  price: string
  rating: number
  reviews: number
  cover: string
  gallery: string[]
  description: string
}

export const serviceTypes = [
  { value: 'all', label: 'All services' },
  { value: 'football', label: 'Football' },
  { value: 'hotel', label: 'Hotel' },
  { value: 'salon', label: 'Salon' }
]

export const services: ServiceItem[] = [
  {
    id: 1,
    category: 'football',
    name: 'Atlas Arena Football',
    location: 'Casablanca, MA',
    price: '$42 / hour',
    rating: 4.9,
    reviews: 182,
    cover:
      'https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=1200&q=80'
    ],
    description:
      'Premium 5v5 and 7v7 football pitches with pro turf, locker rooms, and smart floodlights for night sessions.'
  },
  {
    id: 2,
    category: 'hotel',
    name: 'Azure Dunes Hotel & Spa',
    location: 'Agadir, MA',
    price: '$130 / night',
    rating: 4.8,
    reviews: 91,
    cover:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1568495248636-6432b97bd949?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80'
    ],
    description:
      'Boutique seaside hotel with panoramic rooms, curated dining, and integrated reservation automation for teams.'
  },
  {
    id: 3,
    category: 'salon',
    name: 'Luma Signature Salon',
    location: 'Rabat, MA',
    price: '$29 / session',
    rating: 4.7,
    reviews: 233,
    cover:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1200&q=80'
    ],
    description:
      'Luxury salon experience with elite stylists, online queue management, and high-retention customer workflows.'
  },
  {
    id: 4,
    category: 'football',
    name: 'Velocity Indoor Club',
    location: 'Marrakech, MA',
    price: '$36 / hour',
    rating: 4.6,
    reviews: 127,
    cover:
      'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1486286701208-1d58e9338013?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1543357480-c60d400e2ef9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80'
    ],
    description:
      'Indoor football complex with AC, HD streaming, and instant replay for amateur and corporate leagues.'
  }
]

export const reservationRows = [
  {
    id: '#TL-1934',
    customer: 'Nora El Idrissi',
    service: 'Atlas Arena Football',
    date: 'Apr 06, 2026',
    time: '19:00',
    status: 'confirmed' as Status
  },
  {
    id: '#TL-1935',
    customer: 'Adam Rahali',
    service: 'Azure Dunes Hotel',
    date: 'Apr 08, 2026',
    time: '15:30',
    status: 'pending' as Status
  },
  {
    id: '#TL-1936',
    customer: 'Meryem A.',
    service: 'Luma Signature Salon',
    date: 'Apr 09, 2026',
    time: '13:00',
    status: 'cancelled' as Status
  }
]
