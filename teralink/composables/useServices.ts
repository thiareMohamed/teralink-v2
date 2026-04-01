export interface Service {
  id: string
  name: string
  type: 'football' | 'hotel' | 'salon'
  price: number
  priceUnit: string
  location: string
  rating: number
  reviewCount: number
  status: 'confirmed' | 'pending' | 'cancelled'
  emoji: string
  bgColor: string
  description: string
  features: string[]
}

const services: Service[] = [
  {
    id: '1',
    name: 'Stadium Arena Pitch A',
    type: 'football',
    price: 45,
    priceUnit: '/hr',
    location: 'Paris, France',
    rating: 4.9,
    reviewCount: 128,
    status: 'confirmed',
    emoji: '⚽',
    bgColor: 'bg-gradient-to-br from-green-500 to-emerald-700',
    description: 'Professional-grade football pitch with floodlights, natural grass and modern changing facilities.',
    features: ['Natural Grass', 'Floodlights', 'Changing Rooms', 'Parking'],
  },
  {
    id: '2',
    name: 'Le Grand Hôtel',
    type: 'hotel',
    price: 189,
    priceUnit: '/night',
    location: 'Lyon, France',
    rating: 4.8,
    reviewCount: 342,
    status: 'confirmed',
    emoji: '🏨',
    bgColor: 'bg-gradient-to-br from-primary-600 to-violet-800',
    description: 'Luxury 5-star hotel in the heart of Lyon with spa, rooftop pool and fine dining restaurant.',
    features: ['Spa & Pool', 'Free WiFi', 'Room Service', 'Concierge'],
  },
  {
    id: '3',
    name: 'Studio Élite Salon',
    type: 'salon',
    price: 65,
    priceUnit: '/session',
    location: 'Marseille, France',
    rating: 4.7,
    reviewCount: 89,
    status: 'confirmed',
    emoji: '💇‍♂️',
    bgColor: 'bg-gradient-to-br from-rose-500 to-pink-700',
    description: 'Premium hair salon offering cutting, coloring, and styling by award-winning stylists.',
    features: ['Color Specialist', 'Hair Treatment', 'Beard Grooming', 'Private Cabin'],
  },
  {
    id: '4',
    name: 'City Sports Complex',
    type: 'football',
    price: 35,
    priceUnit: '/hr',
    location: 'Bordeaux, France',
    rating: 4.5,
    reviewCount: 67,
    status: 'confirmed',
    emoji: '⚽',
    bgColor: 'bg-gradient-to-br from-green-600 to-teal-800',
    description: 'Modern indoor and outdoor pitches for 5-a-side and 7-a-side football.',
    features: ['Indoor & Outdoor', 'Equipment Rental', 'Cafe & Bar', 'Referee Available'],
  },
  {
    id: '5',
    name: 'Boutique Hotel Riviera',
    type: 'hotel',
    price: 129,
    priceUnit: '/night',
    location: 'Nice, France',
    rating: 4.6,
    reviewCount: 201,
    status: 'pending',
    emoji: '🏨',
    bgColor: 'bg-gradient-to-br from-cyan-500 to-blue-700',
    description: 'Charming boutique hotel steps from the beach with sea-view rooms and Mediterranean cuisine.',
    features: ['Sea View', 'Beach Access', 'Breakfast Included', 'Free Bike Rental'],
  },
  {
    id: '6',
    name: 'Zen Spa & Wellness',
    type: 'salon',
    price: 95,
    priceUnit: '/session',
    location: 'Toulouse, France',
    rating: 4.9,
    reviewCount: 156,
    status: 'confirmed',
    emoji: '💆',
    bgColor: 'bg-gradient-to-br from-violet-500 to-purple-800',
    description: 'Holistic spa offering massages, facials, and wellness treatments in a serene environment.',
    features: ['Thai Massage', 'Facial Treatments', 'Aromatherapy', 'Hammam'],
  },
]

export function useServices() {
  function getAll(type?: string, location?: string) {
    return services.filter(s => {
      if (type && type !== 'all' && s.type !== type) return false
      if (location && !s.location.toLowerCase().includes(location.toLowerCase())) return false
      return true
    })
  }

  function getById(id: string) {
    return services.find(s => s.id === id)
  }

  return { getAll, getById, services }
}
