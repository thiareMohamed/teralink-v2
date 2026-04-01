export type Listing = {
  id: string
  slug: string
  name: string
  type: 'football' | 'hotel' | 'salon'
  location: string
  price: number
  currency: string
  unit: 'session' | 'night'
  rating: number
  reviews: number
  image: string
  cover: string
  gallery: string[]
  description: string
  amenities: string[]
}

export function useListings() {
  const listings: Listing[] = [
    {
      id: '1',
      slug: 'aurora-pitch',
      name: 'Aurora Floodlit Pitch',
      type: 'football',
      location: 'Lyon, France',
      price: 89,
      currency: '€',
      unit: 'session',
      rating: 4.9,
      reviews: 214,
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
      cover: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=80',
        'https://images.unsplash.com/photo-1529900748599-6e5ded86b1a6?w=800&q=80',
        'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&q=80',
      ],
      description:
        'Premium 11-a-side pitch with pro-grade turf, floodlights until midnight, and a climate-controlled lounge. Perfect for leagues, corporate events, and private matches.',
      amenities: ['Floodlights', 'Changing rooms', 'Parking', 'Equipment rental'],
    },
    {
      id: '2',
      slug: 'lumiere-suite',
      name: 'Hôtel Lumière — Sky Suite',
      type: 'hotel',
      location: 'Paris, France',
      price: 320,
      currency: '€',
      unit: 'night',
      rating: 4.95,
      reviews: 128,
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e54d34?w=800&q=80',
      cover: 'https://images.unsplash.com/photo-1611892440504-42a792e54d34?w=1600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
      ],
      description:
        'Corner suite with floor-to-ceiling glass, rainfall shower, and a curated minibar. Breakfast included. Late checkout on request subject to availability.',
      amenities: ['City view', 'Rain shower', 'Room service', 'Gym access'],
    },
    {
      id: '3',
      slug: 'atelier-nine',
      name: 'Atelier Nine — Creative Cut',
      type: 'salon',
      location: 'Brussels, Belgium',
      price: 65,
      currency: '€',
      unit: 'session',
      rating: 4.88,
      reviews: 402,
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80',
      cover: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
        'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80',
      ],
      description:
        'Editorial styling in a calm, light-filled studio. Senior stylists only. Includes consultation, wash, cut, and finish with premium products.',
      amenities: ['Senior stylist', 'Beverage menu', 'Quiet booths', 'Same-day booking'],
    },
    {
      id: '4',
      slug: 'coastal-retreat',
      name: 'Coastal Retreat Villas',
      type: 'hotel',
      location: 'Biarritz, France',
      price: 410,
      currency: '€',
      unit: 'night',
      rating: 4.92,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
      cover: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=800&q=80',
      ],
      description:
        'Private pool, ocean breeze, and concierge that remembers how you take your coffee. Designed for slow mornings and long sunsets.',
      amenities: ['Private pool', 'Concierge', 'Spa', 'Airport transfer'],
    },
    {
      id: '5',
      slug: 'urban-pitch-mini',
      name: 'Urban Pitch — 5v5 Arena',
      type: 'football',
      location: 'Marseille, France',
      price: 48,
      currency: '€',
      unit: 'session',
      rating: 4.82,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1575367474472-f0877658e934?w=800&q=80',
      cover: 'https://images.unsplash.com/photo-1575367474472-f0877658e934?w=1600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800&q=80',
      ],
      description:
        'Fast-paced 5v5 cage with rebound boards and music-ready sound. Ideal for after-work leagues and birthday blocks.',
      amenities: ['Sound system', 'LED scoreboard', 'Water station'],
    },
    {
      id: '6',
      slug: 'studio-linea',
      name: 'Studio Linea — Color Lab',
      type: 'salon',
      location: 'Geneva, Switzerland',
      price: 120,
      currency: 'CHF',
      unit: 'session',
      rating: 4.97,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80',
      cover: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1600&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80',
      ],
      description:
        'Color-forward salon with bond-building treatments and a photography corner for your reveal moment.',
      amenities: ['Bond repair', 'Toning bar', 'Content corner'],
    },
  ]

  function getBySlug(slug: string) {
    return listings.find((l) => l.slug === slug)
  }

  return { listings, getBySlug }
}
