export type Locale = 'en' | 'fr'

export type BadgeVariant = 'confirmed' | 'pending' | 'cancelled'

export interface Feature {
  title: string
  description: string
  icon: string
}

export interface UseCase {
  title: string
  description: string
  emoji: string
}

export interface Testimonial {
  quote: string
  name: string
  role: string
}

export interface PricingPlan {
  name: string
  price: string
  description: string
  features: string[]
  highlighted?: boolean
}

export interface ServiceItem {
  id: string
  name: string
  type: string
  price: string
  rating: number
  reviews: number
  location: string
  image: string
  cover: string
  gallery: string[]
  description: string
}

export interface DashboardStat {
  label: string
  value: string
  trend: string
}

export interface ReservationItem {
  id: string
  customer: string
  service: string
  date: string
  time: string
  status: BadgeVariant
}
