import type { Locale } from '~/types/teralink'

export const messages: Record<Locale, Record<string, any>> = {
  en: {
    common: {
      reserveNow: 'Reserve now',
      confirmed: 'Confirmed',
      pending: 'Pending',
      cancelled: 'Cancelled',
      search: 'Search',
      serviceType: 'Service type',
      location: 'Location',
      allTypes: 'All types',
      allLocations: 'All locations',
      close: 'Close',
      dark: 'Dark',
      light: 'Light',
      language: 'Language',
      loading: 'Loading'
    },
    landing: {
      trustedBy: 'Trusted by 4,000+ modern teams',
      featureTitle: 'Everything you need to run premium reservations',
      useCasesTitle: 'Built for every reservation workflow',
      pricingTitle: 'Simple pricing for every growth stage',
      testimonialsTitle: 'Loved by operators and teams',
      howTitle: 'How it works'
    },
    discover: {
      title: 'Discover premium services',
      subtitle:
        'Search and filter beautifully designed service cards with live availability signals.',
      searchPlaceholder: 'Search football, hotel, salon...',
      empty: 'No services match your filters.'
    },
    service: {
      about: 'About this service',
      gallery: 'Gallery preview',
      calendar: 'Availability calendar',
      selectDate: 'Select your preferred date',
      selectTime: 'Select a time slot',
      bookingPanel: 'Booking summary',
      guests: 'Guests',
      policy: 'Free cancellation up to 24h before.',
      secure: 'Secure payment and instant confirmation'
    },
    dashboard: {
      overview: 'Overview',
      reservations: 'Reservations',
      services: 'Services',
      calendar: 'Calendar',
      performance: 'Performance snapshot',
      reservationList: 'Reservation list',
      serviceManagement: 'Services management',
      schedule: 'Calendar view',
      createService: 'Create service',
      export: 'Export',
      searchPlaceholder: 'Search reservations...',
      occupancy: 'Occupancy',
      today: 'Today',
      week: 'Week',
      month: 'Month'
    }
  },
  fr: {
    common: {
      reserveNow: 'Reserver maintenant',
      confirmed: 'Confirmee',
      pending: 'En attente',
      cancelled: 'Annulee',
      search: 'Rechercher',
      serviceType: 'Type de service',
      location: 'Emplacement',
      allTypes: 'Tous les types',
      allLocations: 'Tous les emplacements',
      close: 'Fermer',
      dark: 'Sombre',
      light: 'Clair',
      language: 'Langue',
      loading: 'Chargement'
    },
    landing: {
      trustedBy: 'Adopte par plus de 4 000 equipes modernes',
      featureTitle: 'Tout ce qu il faut pour des reservations premium',
      useCasesTitle: 'Concu pour chaque workflow de reservation',
      pricingTitle: 'Des tarifs simples pour chaque phase de croissance',
      testimonialsTitle: 'Apprecie par les equipes operationnelles',
      howTitle: 'Comment ca marche'
    },
    discover: {
      title: 'Explorer les services premium',
      subtitle:
        'Recherchez et filtrez des fiches service elegantes avec signaux de disponibilite en direct.',
      searchPlaceholder: 'Rechercher foot, hotel, salon...',
      empty: 'Aucun service ne correspond a vos filtres.'
    },
    service: {
      about: 'A propos du service',
      gallery: 'Apercu de la galerie',
      calendar: 'Calendrier de disponibilite',
      selectDate: 'Selectionnez votre date',
      selectTime: 'Selectionnez un horaire',
      bookingPanel: 'Recapitulatif de reservation',
      guests: 'Participants',
      policy: 'Annulation gratuite jusqu a 24h avant.',
      secure: 'Paiement securise et confirmation instantanee'
    },
    dashboard: {
      overview: 'Vue d ensemble',
      reservations: 'Reservations',
      services: 'Services',
      calendar: 'Calendrier',
      performance: 'Apercu des performances',
      reservationList: 'Liste des reservations',
      serviceManagement: 'Gestion des services',
      schedule: 'Vue calendrier',
      createService: 'Creer un service',
      export: 'Exporter',
      searchPlaceholder: 'Rechercher des reservations...',
      occupancy: 'Taux d occupation',
      today: 'Aujourd hui',
      week: 'Semaine',
      month: 'Mois'
    }
  }
}
