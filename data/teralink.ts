export type ServiceStatus = "confirmed" | "pending" | "cancelled";

export interface ServiceItem {
  id: string;
  slug: string;
  category: string;
  name: string;
  location: string;
  price: string;
  rating: number;
  image: string;
  cover: string;
  descriptionKey: string;
  accent: string;
  featureKeys: string[];
  availability: string[];
}

export const stats = [
  { value: "18k+", labelKey: "stats.reservations" },
  { value: "97%", labelKey: "stats.satisfaction" },
  { value: "34", labelKey: "stats.countries" }
];

export const serviceFilters = [
  { value: "Football", labelKey: "filters.football" },
  { value: "Hotel", labelKey: "filters.hotel" },
  { value: "Salon", labelKey: "filters.salon" },
  { value: "Wellness", labelKey: "filters.wellness" },
  { value: "Studio", labelKey: "filters.studio" }
];

export const serviceCategories = [
  { icon: "Trophy", titleKey: "useCases.football.title", copyKey: "useCases.football.copy" },
  { icon: "Hotel", titleKey: "useCases.hotel.title", copyKey: "useCases.hotel.copy" },
  { icon: "Scissors", titleKey: "useCases.salon.title", copyKey: "useCases.salon.copy" }
];

export const services: ServiceItem[] = [
  {
    id: "1",
    slug: "skyline-arena",
    category: "Football",
    name: "Skyline Arena",
    location: "Casablanca, Morocco",
    price: "$48 / hour",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=1200&q=80",
    cover: "https://images.unsplash.com/photo-1508098682722-e99c643e7485?auto=format&fit=crop&w=1600&q=80",
    descriptionKey: "services.skylineArena.description",
    accent: "from-cyan-500/20 via-primary-500/20 to-purple-500/20",
    featureKeys: [
      "services.skylineArena.feature1",
      "services.skylineArena.feature2",
      "services.skylineArena.feature3"
    ],
    availability: ["09:00", "11:00", "16:00", "18:30", "20:00"]
  },
  {
    id: "2",
    slug: "azure-boutique-stay",
    category: "Hotel",
    name: "Azure Boutique Stay",
    location: "Paris, France",
    price: "$210 / night",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    cover: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
    descriptionKey: "services.azureBoutiqueStay.description",
    accent: "from-primary-500/20 via-purple-500/20 to-cyan-500/20",
    featureKeys: [
      "services.azureBoutiqueStay.feature1",
      "services.azureBoutiqueStay.feature2",
      "services.azureBoutiqueStay.feature3"
    ],
    availability: ["common.today", "common.tomorrow", "common.weekend", "common.nextWeek"]
  },
  {
    id: "3",
    slug: "atelier-lumiere",
    category: "Salon",
    name: "Atelier Lumiere",
    location: "Lyon, France",
    price: "$65 / session",
    rating: 4.95,
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80",
    cover: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80",
    descriptionKey: "services.atelierLumiere.description",
    accent: "from-rose-500/20 via-purple-500/20 to-primary-500/20",
    featureKeys: [
      "services.atelierLumiere.feature1",
      "services.atelierLumiere.feature2",
      "services.atelierLumiere.feature3"
    ],
    availability: ["10:30", "12:00", "14:30", "17:00", "19:15"]
  }
];

export const workflowSteps = [
  { step: "01", titleKey: "workflow.discovery.title", copyKey: "workflow.discovery.copy" },
  { step: "02", titleKey: "workflow.booking.title", copyKey: "workflow.booking.copy" },
  { step: "03", titleKey: "workflow.ops.title", copyKey: "workflow.ops.copy" }
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "$29",
    descriptionKey: "pricing.starter.description",
    featuresKey: ["pricing.starter.f1", "pricing.starter.f2", "pricing.starter.f3"],
    featured: false
  },
  {
    name: "Growth",
    price: "$99",
    descriptionKey: "pricing.growth.description",
    featuresKey: ["pricing.growth.f1", "pricing.growth.f2", "pricing.growth.f3"],
    featured: true
  },
  {
    name: "Scale",
    price: "$249",
    descriptionKey: "pricing.scale.description",
    featuresKey: ["pricing.scale.f1", "pricing.scale.f2", "pricing.scale.f3"],
    featured: false
  }
];

export const testimonials = [
  {
    name: "Nadia El Idrissi",
    roleKey: "testimonials.roles.nadia",
    quoteKey: "testimonials.nadia",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Leo Martin",
    roleKey: "testimonials.roles.leo",
    quoteKey: "testimonials.leo",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Sanae Bensalem",
    roleKey: "testimonials.roles.sanae",
    quoteKey: "testimonials.sanae",
    avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=400&q=80"
  }
];

export const dashboardMetrics = [
  { labelKey: "dashboard.metrics.occupancy", value: "84%", trend: "+12%", tone: "success" },
  { labelKey: "dashboard.metrics.revenue", value: "$42.8k", trend: "+18%", tone: "primary" },
  { labelKey: "dashboard.metrics.conversion", value: "6.4%", trend: "+1.1%", tone: "cyan" },
  { labelKey: "dashboard.metrics.pending", value: "28", trendKey: "dashboard.review", tone: "warning" }
];

export const reservations = [
  { id: "R-1201", guest: "Amine Hassan", service: "Skyline Arena", date: "Apr 03", time: "18:30", status: "confirmed" as const },
  { id: "R-1202", guest: "Claire Dupont", service: "Azure Boutique Stay", date: "Apr 04", time: "15:00", status: "pending" as const },
  { id: "R-1203", guest: "Meriem Farah", service: "Atelier Lumiere", date: "Apr 04", time: "12:00", status: "confirmed" as const },
  { id: "R-1204", guest: "Youssef Naji", service: "Skyline Arena", date: "Apr 05", time: "20:00", status: "cancelled" as const }
];

export const calendarEvents = [
  { dayKey: "days.mon", count: 8 },
  { dayKey: "days.tue", count: 11 },
  { dayKey: "days.wed", count: 14 },
  { dayKey: "days.thu", count: 9 },
  { dayKey: "days.fri", count: 18 },
  { dayKey: "days.sat", count: 22 },
  { dayKey: "days.sun", count: 16 }
];
