<template>
  <section class="py-24 bg-white dark:bg-surface-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white mb-4">
          {{ t('testimonials.title') }}
          <span class="gradient-text"> {{ t('testimonials.title2') }}</span>
        </h2>
        <p class="text-lg text-surface-500 dark:text-surface-400">{{ t('testimonials.subtitle') }}</p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(testimonial, i) in testimonials"
          :key="i"
          class="card-hover p-6"
          :class="i === 1 ? 'md:mt-6' : ''"
        >
          <!-- Quote -->
          <div class="mb-4">
            <svg class="w-8 h-8 text-primary-200 dark:text-primary-900" fill="currentColor" viewBox="0 0 32 32">
              <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H6c0-2.2 1.8-4 4-4V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-8c0-2.2 1.8-4 4-4V8z" />
            </svg>
          </div>

          <p class="text-surface-600 dark:text-surface-400 text-sm leading-relaxed mb-5 italic">
            "{{ testimonial.text }}"
          </p>

          <UiRating :value="testimonial.rating" :show-value="false" class="mb-4" />

          <div class="flex items-center gap-3">
            <UiAvatar :name="testimonial.name" size="md" />
            <div>
              <p class="font-semibold text-sm text-surface-900 dark:text-white">{{ testimonial.name }}</p>
              <p class="text-xs text-surface-400">{{ testimonial.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

const testimonials = [
  {
    text: "Teralink transformed how we manage our football pitches. Bookings went up 40% in the first month. The interface is stunning and our customers love it.",
    name: "Ahmed Hassan",
    role: "Football Complex Manager",
    rating: 5,
  },
  {
    text: "We manage 3 hotels with Teralink. The calendar view and real-time availability have eliminated double-bookings completely. Absolutely worth it.",
    name: "Marie Dupont",
    role: "Hotel Group Owner",
    rating: 5,
  },
  {
    text: "My salon has never been more organized. Clients can book online anytime and I get automatic reminders. The analytics help me understand peak hours.",
    name: "Carlos Rodriguez",
    role: "Salon Owner",
    rating: 5,
  },
  {
    text: "The dashboard is incredibly clean. I can see all reservations at a glance and my team stays organized. Best investment for our spa.",
    name: "Fatima Al-Rashid",
    role: "Spa Director",
    rating: 5,
  },
  {
    text: "The dark mode and mobile experience are top-notch. Our customers appreciate the seamless booking flow. Very professional.",
    name: "Jean-Pierre Martin",
    role: "Sports Center Director",
    rating: 5,
  },
  {
    text: "Setup was incredibly fast. Within an hour we had our entire service catalog online and were accepting bookings. Incredible product.",
    name: "Lina Chen",
    role: "Boutique Hotel Owner",
    rating: 5,
  },
]
</script>
