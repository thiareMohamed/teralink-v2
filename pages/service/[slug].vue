<script setup lang="ts">
const route = useRoute()
const localePath = useLocalePath()
const { t } = useI18n()
const { getBySlug } = useListings()

const listing = computed(() => getBySlug(route.params.slug as string))

const activeImage = ref('')
watch(
  listing,
  (l) => {
    if (l) activeImage.value = l.cover
  },
  { immediate: true },
)

const selectedDate = ref<string | null>(null)
const selectedTime = ref<string | null>(null)

const calendarDays = computed(() => {
  const days: { key: string; label: string; sub: string; available: boolean }[] = []
  const start = new Date()
  for (let i = 0; i < 12; i++) {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    const key = d.toISOString().slice(0, 10)
    days.push({
      key,
      label: d.toLocaleDateString(undefined, { weekday: 'short' }),
      sub: d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }),
      available: i !== 2 && i !== 6,
    })
  }
  return days
})

const timeSlots = ['09:00', '11:30', '14:00', '16:30', '18:00', '20:30']

useHead({
  title: () => (listing.value ? `${listing.value.name} — Teralink` : 'Teralink'),
})

function selectDay(key: string, available: boolean) {
  if (!available) return
  selectedDate.value = key
  selectedTime.value = null
}
</script>

<template>
  <div v-if="!listing" class="mx-auto max-w-7xl px-4 py-24 text-center">
    <p class="text-slate-600 dark:text-slate-400">{{ $t('search.empty') }}</p>
    <UiButton :to="localePath('/search')" class="mt-6">{{ $t('hero.secondary') }}</UiButton>
  </div>
  <div v-else>
    <section class="relative h-[min(52vh,520px)] w-full overflow-hidden">
      <img
        :src="listing.cover"
        :alt="listing.name"
        class="absolute inset-0 w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-900/20" />
      <div class="absolute bottom-0 left-0 right-0">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-10 lg:pb-14">
          <span
            class="inline-flex rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white/90 capitalize mb-4"
          >{{ listing.type }}</span>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight max-w-3xl">
            {{ listing.name }}
          </h1>
          <p class="mt-3 text-white/85 flex items-center gap-2 text-sm sm:text-base">
            <svg class="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            {{ listing.location }}
          </p>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 pb-16">
      <div class="grid lg:grid-cols-3 gap-8 lg:gap-10">
        <div class="lg:col-span-2 space-y-10">
          <UiCard :hover="false">
            <h2 class="text-lg font-semibold text-slate-900 dark:text-white">{{ $t('service.gallery') }}</h2>
            <div class="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
              <button
                type="button"
                class="col-span-4 rounded-2xl overflow-hidden aspect-[21/9] ring-2 ring-indigo-500/30"
                @click="activeImage = listing.cover"
              >
                <img :src="listing.cover" :alt="listing.name" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </button>
              <button
                v-for="(g, i) in listing.gallery"
                :key="i"
                type="button"
                class="rounded-xl overflow-hidden aspect-[4/3] ring-1 ring-slate-200/80 dark:ring-slate-700 hover:ring-indigo-400/50 transition-all"
                @click="activeImage = g"
              >
                <img :src="g" alt="" class="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </button>
            </div>
            <div class="mt-4 rounded-2xl overflow-hidden aspect-[16/9] bg-slate-100 dark:bg-slate-800">
              <img :src="activeImage" :alt="listing.name" class="w-full h-full object-cover" />
            </div>
          </UiCard>

          <UiCard :hover="false">
            <h2 class="text-lg font-semibold text-slate-900 dark:text-white">{{ $t('service.about') }}</h2>
            <p class="mt-4 text-slate-600 dark:text-slate-400 leading-relaxed">
              {{ listing.description }}
            </p>
            <h3 class="mt-8 text-sm font-semibold uppercase tracking-wider text-slate-500">
              {{ $t('service.amenities') }}
            </h3>
            <ul class="mt-3 flex flex-wrap gap-2">
              <li
                v-for="a in listing.amenities"
                :key="a"
                class="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-sm text-slate-700 dark:text-slate-300"
              >
                {{ a }}
              </li>
            </ul>
          </UiCard>

          <UiCard :hover="false">
            <h2 class="text-lg font-semibold text-slate-900 dark:text-white">{{ $t('service.availability') }}</h2>
            <p class="mt-1 text-sm text-slate-500">{{ $t('service.selectDate') }}</p>
            <div class="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              <button
                v-for="d in calendarDays"
                :key="d.key"
                type="button"
                :disabled="!d.available"
                :class="[
                  'rounded-2xl px-2 py-3 text-center text-xs font-medium transition-all duration-200 border',
                  !d.available && 'opacity-40 cursor-not-allowed border-transparent',
                  d.available && selectedDate !== d.key && 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-500 bg-white dark:bg-slate-900/50',
                  selectedDate === d.key && 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-200 shadow-glow',
                ]"
                @click="selectDay(d.key, d.available)"
              >
                <span class="block text-[10px] uppercase text-slate-500">{{ d.label }}</span>
                <span class="block mt-1 text-sm font-semibold text-slate-900 dark:text-white">{{ d.sub }}</span>
              </button>
            </div>
            <p class="mt-6 text-sm font-medium text-slate-700 dark:text-slate-300">{{ $t('service.selectTime') }}</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <button
                v-for="slot in timeSlots"
                :key="slot"
                type="button"
                :disabled="!selectedDate"
                :class="[
                  'rounded-xl px-4 py-2 text-sm font-medium transition-all border',
                  !selectedDate && 'opacity-40 cursor-not-allowed',
                  selectedDate && selectedTime !== slot && 'border-slate-200 dark:border-slate-700 hover:border-indigo-400',
                  selectedTime === slot && 'border-indigo-600 bg-indigo-600 text-white shadow-soft',
                ]"
                @click="selectedTime = slot"
              >
                {{ slot }}
              </button>
            </div>
          </UiCard>
        </div>

        <div class="lg:col-span-1">
          <div class="lg:sticky lg:top-24 space-y-4">
            <UiCard :hover="false" class="shadow-soft-lg">
              <div class="flex items-end justify-between gap-4">
                <div>
                  <p class="text-sm text-slate-500">{{ $t('service.from') }}</p>
                  <p class="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                    {{ listing.currency }}{{ listing.price }}
                  </p>
                  <p class="text-xs text-slate-500 mt-1">
                    {{ listing.unit === 'night' ? $t('service.night') : $t('service.perSession') }}
                  </p>
                </div>
                <div class="text-right text-sm text-slate-600 dark:text-slate-300">
                  <span class="text-amber-500">★</span>
                  {{ listing.rating }}
                  <span class="text-slate-400">({{ listing.reviews }})</span>
                </div>
              </div>
              <UiButton
                v-if="selectedDate && selectedTime"
                :to="localePath({ path: `/booking/${listing.slug}`, query: { date: selectedDate, time: selectedTime } })"
                class="mt-6 w-full"
              >
                {{ $t('service.reserve') }}
              </UiButton>
              <UiButton
                v-else
                class="mt-6 w-full"
                disabled
              >
                {{ $t('service.reserve') }}
              </UiButton>
              <p v-if="!selectedDate || !selectedTime" class="mt-3 text-xs text-center text-slate-500">
                {{ $t('service.selectDate') }} · {{ $t('service.selectTime') }}
              </p>
            </UiCard>
            <UiCard :hover="false" class="!p-5">
              <h3 class="text-sm font-semibold text-slate-900 dark:text-white">{{ $t('service.location') }}</h3>
              <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">{{ listing.location }}</p>
              <div class="mt-4 rounded-2xl overflow-hidden aspect-video bg-slate-200 dark:bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
                  alt=""
                  class="w-full h-full object-cover opacity-90"
                />
              </div>
            </UiCard>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
