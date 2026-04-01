<template>
  <div class="pt-16 min-h-screen bg-surface-50 dark:bg-surface-900">
    <!-- Not Found -->
    <div v-if="!service" class="max-w-2xl mx-auto px-4 py-24 text-center">
      <p class="text-6xl mb-4">😕</p>
      <h1 class="text-2xl font-bold text-surface-900 dark:text-white mb-2">Service not found</h1>
      <UiButton variant="primary" to="/explore" class="mt-6">Back to Explore</UiButton>
    </div>

    <template v-else>
      <!-- Hero Image -->
      <div class="relative h-80 md:h-96 overflow-hidden">
        <div :class="['absolute inset-0', service.bgColor]" />
        <div class="absolute inset-0 flex items-center justify-center">
          <span class="text-9xl opacity-70">{{ service.emoji }}</span>
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-surface-900/60 to-transparent" />

        <!-- Back Button -->
        <button
          class="absolute top-6 left-6 glass btn btn-sm rounded-xl text-white border border-white/20"
          @click="$router.back()"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          {{ t('common.back') }}
        </button>

        <!-- Gallery thumbnails -->
        <div class="absolute bottom-4 right-6 flex gap-2">
          <div v-for="i in 4" :key="i" :class="['w-14 h-10 rounded-lg cursor-pointer border-2 transition-all', i === activeGallery ? 'border-white' : 'border-white/30 hover:border-white/60', service.bgColor]" @click="activeGallery = i">
            <div class="w-full h-full rounded-lg flex items-center justify-center text-lg opacity-80">{{ service.emoji }}</div>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid lg:grid-cols-3 gap-8">
          <!-- Left: Details -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Title & Info -->
            <div class="card p-6">
              <div class="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div class="flex items-center gap-2 mb-2">
                    <UiBadge :status="service.status">{{ service.type }}</UiBadge>
                    <UiBadge status="info">{{ service.location }}</UiBadge>
                  </div>
                  <h1 class="text-2xl md:text-3xl font-bold text-surface-900 dark:text-white mb-1">{{ service.name }}</h1>
                  <UiRating :value="service.rating" :count="service.reviewCount" show-value />
                </div>
                <div class="text-right">
                  <p class="text-3xl font-bold text-surface-900 dark:text-white">${{ service.price }}</p>
                  <p class="text-sm text-surface-500">{{ service.priceUnit }}</p>
                </div>
              </div>

              <!-- Features -->
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="feature in service.features"
                  :key="feature"
                  class="flex items-center gap-1.5 bg-surface-100 dark:bg-surface-700 text-surface-700 dark:text-surface-300 px-3 py-1.5 rounded-xl text-xs font-medium"
                >
                  <svg class="w-3.5 h-3.5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                  {{ feature }}
                </span>
              </div>
            </div>

            <!-- Description -->
            <div class="card p-6">
              <h2 class="text-lg font-semibold text-surface-900 dark:text-white mb-3">{{ t('service.about') }}</h2>
              <p class="text-surface-600 dark:text-surface-400 leading-relaxed">{{ service.description }}</p>
              <p class="text-surface-600 dark:text-surface-400 leading-relaxed mt-3">
                Our facility maintains the highest standards with modern equipment and professional staff. Whether you're a professional or just getting started, our services cater to all levels and requirements.
              </p>
            </div>

            <!-- Location -->
            <div class="card p-6">
              <h2 class="text-lg font-semibold text-surface-900 dark:text-white mb-4">{{ t('service.location') }}</h2>
              <!-- Map placeholder -->
              <div class="h-48 bg-surface-100 dark:bg-surface-700 rounded-2xl flex items-center justify-center relative overflow-hidden">
                <div class="absolute inset-0 bg-grid opacity-50" />
                <div class="relative text-center">
                  <svg class="w-8 h-8 text-primary-500 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p class="text-sm font-medium text-surface-700 dark:text-surface-300">{{ service.location }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Booking Panel (Sticky) -->
          <div class="lg:col-span-1">
            <div class="sticky top-24">
              <UiCard variant="default" padding="lg" class="shadow-card-hover">
                <h3 class="text-lg font-semibold text-surface-900 dark:text-white mb-6">{{ t('service.book') }}</h3>

                <!-- Calendar -->
                <div class="mb-5">
                  <p class="label">{{ t('booking.select_date') }}</p>
                  <BookingCalendar v-model="selectedDate" />
                </div>

                <!-- Time Slots -->
                <div v-if="selectedDate" class="mb-5 animate-slide-up">
                  <p class="label">{{ t('booking.select_slot') }}</p>
                  <TimeSlotPicker v-model="selectedTime" :slots="timeSlots" />
                </div>

                <!-- Summary -->
                <div v-if="selectedDate && selectedTime" class="mb-5 p-4 bg-primary-50 dark:bg-primary-950 rounded-xl animate-slide-up">
                  <div class="flex justify-between text-sm mb-2">
                    <span class="text-surface-500 dark:text-surface-400">{{ t('booking.date') }}</span>
                    <span class="font-medium text-surface-900 dark:text-white">{{ selectedDate }}</span>
                  </div>
                  <div class="flex justify-between text-sm mb-2">
                    <span class="text-surface-500 dark:text-surface-400">{{ t('booking.time') }}</span>
                    <span class="font-medium text-surface-900 dark:text-white">{{ selectedTime }}</span>
                  </div>
                  <div class="divider my-2 border-primary-200 dark:border-primary-800" />
                  <div class="flex justify-between">
                    <span class="font-semibold text-surface-900 dark:text-white">{{ t('booking.total') }}</span>
                    <span class="font-bold text-primary-600 dark:text-primary-400">${{ service.price }}</span>
                  </div>
                </div>

                <!-- CTA -->
                <UiButton
                  variant="primary"
                  size="lg"
                  full
                  :disabled="!selectedDate || !selectedTime"
                  class="!rounded-xl"
                  @click="confirmBooking"
                >
                  {{ t('service.confirm') }}
                </UiButton>

                <p class="text-xs text-surface-400 text-center mt-3">No payment required to reserve</p>
              </UiCard>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Success Modal -->
    <UiModal v-model="showSuccess" :title="t('booking.success_title')" size="sm">
      <div class="text-center py-4">
        <div class="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p class="text-surface-600 dark:text-surface-400">{{ t('booking.success_desc') }}</p>
        <div class="mt-4 p-3 bg-surface-50 dark:bg-surface-700 rounded-xl text-sm">
          <p class="font-medium text-surface-900 dark:text-white">{{ service?.name }}</p>
          <p class="text-surface-500">{{ selectedDate }} at {{ selectedTime }}</p>
        </div>
      </div>
      <template #footer>
        <div class="flex gap-3">
          <UiButton variant="secondary" full @click="showSuccess = false">{{ t('common.close') }}</UiButton>
          <UiButton variant="primary" full to="/dashboard/reservations">View Booking</UiButton>
        </div>
      </template>
    </UiModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const { t } = useI18n()
const route = useRoute()
const { getById } = useServices()

const service = computed(() => getById(route.params.id as string))
const selectedDate = ref('')
const selectedTime = ref('')
const showSuccess = ref(false)
const activeGallery = ref(1)

const timeSlots = [
  { time: '9:00 AM', available: true },
  { time: '10:00 AM', available: true },
  { time: '11:00 AM', available: false },
  { time: '12:00 PM', available: true },
  { time: '1:00 PM', available: true },
  { time: '2:00 PM', available: true },
  { time: '3:00 PM', available: false },
  { time: '4:00 PM', available: true },
  { time: '5:00 PM', available: true },
]

function confirmBooking() {
  showSuccess.value = true
}
</script>
