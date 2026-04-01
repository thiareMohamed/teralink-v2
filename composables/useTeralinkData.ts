import {
  calendarEvents,
  dashboardMetrics,
  pricingPlans,
  reservations,
  serviceCategories,
  serviceFilters,
  services,
  stats,
  testimonials,
  workflowSteps
} from "~/data/teralink";

export const useTeralinkData = () => ({
  stats,
  serviceFilters,
  serviceCategories,
  services,
  workflowSteps,
  pricingPlans,
  testimonials,
  dashboardMetrics,
  reservations,
  calendarEvents
});
