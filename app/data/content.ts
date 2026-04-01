import type { DashboardStat, Feature, PricingPlan, ReservationItem, ServiceItem, Testimonial, UseCase } from '~/types/teralink'

export const serviceItems: ServiceItem[] = [
  {
    id: 'sunset-arena',
    name: 'Sunset Arena',
    type: 'Football',
    price: '$48 / hour',
    rating: 4.8,
    reviews: 324,
    location: 'Paris, France',
    image:
      'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?auto=format&fit=crop&w=1200&q=80',
    cover:
      'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=1800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1570498839593-e565b39455fc?auto=format&fit=crop&w=900&q=80'
    ],
    description:
      'A premium football venue with FIFA-certified turf, smart lighting, and seamless digital check-in.'
  },
  {
    id: 'azure-suites',
    name: 'Azure Suites',
    type: 'Hotel',
    price: '$220 / night',
    rating: 4.9,
    reviews: 189,
    location: 'Lyon, France',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    cover:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1566669437685-2ef466ea438b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1559599238-308793637427?auto=format&fit=crop&w=900&q=80'
    ],
    description:
      'A boutique hotel with dynamic rates, digital concierge, and frictionless booking optimized for modern travelers.'
  },
  {
    id: 'lumiere-studio',
    name: 'Lumiere Studio',
    type: 'Salon',
    price: '$65 / session',
    rating: 4.7,
    reviews: 241,
    location: 'Marseille, France',
    image:
      'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80',
    cover:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=900&q=80'
    ],
    description:
      'High-end grooming and beauty experiences powered by real-time availability and personalized client profiles.'
  },
  {
    id: 'coastal-padel',
    name: 'Coastal Padel Club',
    type: 'Sports',
    price: '$38 / hour',
    rating: 4.6,
    reviews: 132,
    location: 'Nice, France',
    image:
      'https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=1200&q=80',
    cover:
      'https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?auto=format&fit=crop&w=1800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=900&q=80'
    ],
    description:
      'Seaside courts with advanced slot management, team bookings, and in-app event discovery.'
  }
]

export const dashboardStats: DashboardStat[] = [
  { label: 'Revenue', value: '$42,780', trend: '+18.2%' },
  { label: 'Reservations', value: '1,284', trend: '+9.4%' },
  { label: 'Conversion', value: '6.3%', trend: '+1.1%' },
  { label: 'No-shows', value: '2.4%', trend: '-0.6%' }
]

export const reservations: ReservationItem[] = [
  { id: 'TR-1001', customer: 'Sophie Martin', service: 'Sunset Arena', date: 'Apr 02', time: '18:30', status: 'confirmed' },
  { id: 'TR-1002', customer: 'Liam Dubois', service: 'Azure Suites', date: 'Apr 03', time: '14:00', status: 'pending' },
  { id: 'TR-1003', customer: 'Emma Laurent', service: 'Lumiere Studio', date: 'Apr 04', time: '11:30', status: 'confirmed' },
  { id: 'TR-1004', customer: 'Noah Bernard', service: 'Coastal Padel Club', date: 'Apr 04', time: '16:00', status: 'cancelled' }
]

export const featureIcons: Record<string, string> = {
  automation:
    'M3 12l6 6L21 6M3 6h12M3 18h12',
  analytics:
    'M4 19h16M7 16V8m5 8V5m5 11v-6',
  trust:
    'M12 3l7 4v5c0 5-3 8-7 9-4-1-7-4-7-9V7l7-4Z',
  speed:
    'M13 2L3 14h7l-1 8 10-12h-7l1-8Z'
}

export const landingContent = {
  en: {
    nav: {
      discover: 'Discover',
      dashboard: 'Dashboard',
      pricing: 'Pricing',
      signIn: 'Sign in',
      getStarted: 'Get Started'
    },
    hero: {
      title: 'The premium reservation OS for modern businesses',
      subtitle:
        'Teralink helps sports venues, hotels, and salons convert more bookings with stunning customer journeys and powerful operations.',
      ctaPrimary: 'Get Started',
      ctaSecondary: 'Explore Services'
    },
    features: [
      {
        title: 'Intelligent Automation',
        description: 'Reduce manual work with reminders, confirmations, and cancellation flows.',
        icon: 'automation'
      },
      {
        title: 'Actionable Analytics',
        description: 'Track occupancy, conversion, and revenue with a crystal-clear dashboard.',
        icon: 'analytics'
      },
      {
        title: 'Enterprise Trust',
        description: 'Secure flows, role-based access, and reliable booking integrity.',
        icon: 'trust'
      },
      {
        title: 'Lightning Experience',
        description: 'Optimized UI interactions that feel immediate on every device.',
        icon: 'speed'
      }
    ] satisfies Feature[],
    howItWorks: {
      title: 'How it works',
      steps: [
        { title: 'Publish services', description: 'Create listings with rich media, schedules, and pricing.' },
        { title: 'Capture demand', description: 'Customers discover and reserve in seconds.' },
        { title: 'Scale operations', description: 'Manage availability and performance from one dashboard.' }
      ]
    },
    useCases: [
      {
        title: 'Football booking',
        description: 'Manage pitch slots, recurring teams, and peak-time pricing.',
        emoji: '⚽'
      },
      {
        title: 'Hotel',
        description: 'Streamline room reservations with high-converting property pages.',
        emoji: '🏨'
      },
      {
        title: 'Salon',
        description: 'Handle appointment windows and stylist availability elegantly.',
        emoji: '💇‍♂️'
      }
    ] satisfies UseCase[],
    pricing: [
      {
        name: 'Starter',
        price: '$29',
        description: 'For growing local businesses.',
        features: ['Up to 2 locations', 'Smart booking page', 'Email notifications']
      },
      {
        name: 'Scale',
        price: '$99',
        description: 'For serious SaaS operators.',
        features: ['Unlimited listings', 'Advanced analytics', 'Team roles and permissions'],
        highlighted: true
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        description: 'For large multi-brand operations.',
        features: ['SSO + audit logs', 'Custom SLA', 'Dedicated success manager']
      }
    ] satisfies PricingPlan[],
    testimonials: [
      {
        quote:
          'Teralink made our booking journey feel premium overnight. Conversion jumped 27% in two weeks.',
        name: 'Amina R.',
        role: 'COO, Urban Arena'
      },
      {
        quote:
          'The UX is effortlessly clean and the team dashboard gives us total control.',
        name: 'Louis K.',
        role: 'Founder, Azure Suites'
      },
      {
        quote:
          'Our clients love the speed. Zero confusion, zero friction.',
        name: 'Nadia B.',
        role: 'Manager, Lumiere Studio'
      }
    ] satisfies Testimonial[],
    footer: {
      product: 'Product',
      company: 'Company',
      legal: 'Legal',
      rights: 'All rights reserved.'
    }
  },
  fr: {
    nav: {
      discover: 'Explorer',
      dashboard: 'Tableau de bord',
      pricing: 'Tarifs',
      signIn: 'Connexion',
      getStarted: 'Commencer'
    },
    hero: {
      title: 'La plateforme de reservation premium pour les entreprises modernes',
      subtitle:
        'Teralink aide les terrains sportifs, hotels et salons a convertir davantage de reservations avec une experience client elegante.',
      ctaPrimary: 'Commencer',
      ctaSecondary: 'Explorer les services'
    },
    features: [
      {
        title: 'Automatisation intelligente',
        description: 'Reduisez les taches manuelles avec rappels et confirmations.',
        icon: 'automation'
      },
      {
        title: 'Analyses actionnables',
        description: 'Suivez occupation, conversion et revenus via un dashboard clair.',
        icon: 'analytics'
      },
      {
        title: 'Confiance entreprise',
        description: 'Flux securises, roles avances et fiabilite des reservations.',
        icon: 'trust'
      },
      {
        title: 'Experience ultra-rapide',
        description: 'Interactions optimisees et fluides sur mobile, tablette et desktop.',
        icon: 'speed'
      }
    ] satisfies Feature[],
    howItWorks: {
      title: 'Comment ca marche',
      steps: [
        { title: 'Publiez vos services', description: 'Creez des fiches riches avec medias, disponibilites et prix.' },
        { title: 'Captez la demande', description: 'Les clients trouvent et reservent en quelques secondes.' },
        { title: 'Pilotez la croissance', description: 'Gerez disponibilites et performance depuis un seul espace.' }
      ]
    },
    useCases: [
      {
        title: 'Reservation de foot',
        description: 'Gerez les creneaux de terrain, equipes recurrentes et tarification dynamique.',
        emoji: '⚽'
      },
      {
        title: 'Hotel',
        description: 'Optimisez la reservation de chambres avec des pages a forte conversion.',
        emoji: '🏨'
      },
      {
        title: 'Salon',
        description: 'Organisez les rendez-vous et la disponibilite des stylistes simplement.',
        emoji: '💇‍♂️'
      }
    ] satisfies UseCase[],
    pricing: [
      {
        name: 'Starter',
        price: '29$',
        description: 'Pour les entreprises locales en croissance.',
        features: ['Jusqua 2 emplacements', 'Page de reservation intelligente', 'Notifications email']
      },
      {
        name: 'Scale',
        price: '99$',
        description: 'Pour les equipes ambitieuses.',
        features: ['Annonces illimitees', 'Analyses avancees', 'Roles et permissions'],
        highlighted: true
      },
      {
        name: 'Enterprise',
        price: 'Sur mesure',
        description: 'Pour les groupes multi-marques.',
        features: ['SSO + journaux daudit', 'SLA personnalise', 'Customer success dedie']
      }
    ] satisfies PricingPlan[],
    testimonials: [
      {
        quote:
          'Teralink a rendu notre experience de reservation premium du jour au lendemain. Notre conversion a grimpe de 27%.',
        name: 'Amina R.',
        role: 'COO, Urban Arena'
      },
      {
        quote:
          'Linterface est elegante et notre equipe pilote tout depuis le dashboard.',
        name: 'Louis K.',
        role: 'Fondateur, Azure Suites'
      },
      {
        quote:
          'Nos clients adorent la rapidite. Aucune friction.',
        name: 'Nadia B.',
        role: 'Manager, Lumiere Studio'
      }
    ] satisfies Testimonial[],
    footer: {
      product: 'Produit',
      company: 'Entreprise',
      legal: 'Legal',
      rights: 'Tous droits reserves.'
    }
  }
}
