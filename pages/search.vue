<script setup lang="ts">
const localePath = useLocalePath()
const { t } = useI18n()
const { listings } = useListings()

const query = ref('')
const typeFilter = ref<'all' | 'football' | 'hotel' | 'salon'>('all')
const locationFilter = ref('')

const filtered = computed(() => {
  return listings.filter((l) => {
    const q = query.value.trim().toLowerCase()
    const matchesQ =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.location.toLowerCase().includes(q)
    const matchesType = typeFilter.value === 'all' || l.type === typeFilter.value
    const loc = locationFilter.value.trim().toLowerCase()
    const matchesLoc = !loc || l.location.toLowerCase().includes(loc)
    return matchesQ && matchesType && matchesLoc
  })
})

useHead({ title: () => `${t('search.title')} — Teralink` })
</script>

<template>
  <div class="min-h-[60vh]">
    <section class="relative border-b border-slate-200/60 dark:border-slate-800 overflow-hidden">
      <div
        class="absolute inset-0 bg-gradient-to-br from-indigo-50/80 via-surface-light to-cyan-50/30 dark:from-indigo-950/30 dark:via-surface-dark dark:to-slate-900"
      />
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <h1 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
          {{ $t('search.title') }}
        </h1>
        <p class="mt-3 text-slate-600 dark:text-slate-400 max-w-2xl">
          {{ $t('hero.subtitle') }}
        </p>
        <div class="mt-8 flex flex-col lg:flex-row gap-4 lg:items-end">
          <div class="flex-1">
            <UiInput
              id="search-q"
              v-model="query"
              :placeholder="$t('search.placeholder')"
              class="[&_input]:!py-3.5 [&_input]:!text-base"
            />
          </div>
          <div class="flex flex-col sm:flex-row gap-3 lg:w-auto w-full">
            <div class="sm:w-44">
              <label class="block text-xs font-medium text-slate-500 mb-1">{{ $t('search.serviceType') }}</label>
              <select
                v-model="typeFilter"
                class="w-full rounded-2xl border border-slate-200/90 dark:border-slate-700 bg-white/90 dark:bg-slate-900/50 px-4 py-2.5 text-sm focus-ring focus:border-indigo-400 focus:shadow-glow"
              >
                <option value="all">{{ $t('search.allTypes') }}</option>
                <option value="football">⚽ Football</option>
                <option value="hotel">🏨 Hotel</option>
                <option value="salon">💇 Salon</option>
              </select>
            </div>
            <div class="sm:w-48 flex-1">
              <label class="block text-xs font-medium text-slate-500 mb-1">{{ $t('search.location') }}</label>
              <UiInput id="search-loc" v-model="locationFilter" :placeholder="$t('search.locationPlaceholder')" />
            </div>
          </div>
        </div>
        <p class="mt-6 text-sm font-medium text-slate-500 dark:text-slate-400">
          {{ $t('search.results', { count: filtered.length }) }}
        </p>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div
        v-if="filtered.length === 0"
        class="rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center text-slate-500"
      >
        {{ $t('search.empty') }}
      </div>
      <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        <NuxtLink
          v-for="item in filtered"
          :key="item.id"
          :to="localePath(`/service/${item.slug}`)"
          class="group block rounded-3xl focus-ring"
        >
          <UiCard :hover="false" padding class="!p-0 overflow-hidden transition-all duration-300 group-hover:shadow-soft-lg group-hover:-translate-y-1 border-slate-200/70 dark:border-slate-700/70">
            <UiImageCard :src="item.image" :alt="item.name" aspect="aspect-[16/11]">
              <div class="absolute top-3 left-3">
                <span
                  class="inline-flex rounded-full bg-white/90 dark:bg-slate-900/80 backdrop-blur px-2.5 py-1 text-xs font-semibold text-slate-800 dark:text-slate-100 capitalize"
                >
                  {{ item.type }}
                </span>
              </div>
            </UiImageCard>
            <div class="p-5">
              <div class="flex items-start justify-between gap-3">
                <h2 class="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {{ item.name }}
                </h2>
                <div class="text-right shrink-0">
                  <p class="text-xs text-slate-500">{{ $t('service.from') }}</p>
                  <p class="text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                    {{ item.currency }}{{ item.price }}
                  </p>
                  <p class="text-[11px] text-slate-500">
                    {{ item.unit === 'night' ? $t('service.night') : $t('service.perSession') }}
                  </p>
                </div>
              </div>
              <p class="mt-2 text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {{ item.location }}
              </p>
              <div class="mt-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <span class="text-amber-500">★</span>
                <span class="font-medium tabular-nums">{{ item.rating }}</span>
                <span class="text-slate-400">({{ item.reviews }} {{ $t('service.reviews') }})</span>
              </div>
            </div>
          </UiCard>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
