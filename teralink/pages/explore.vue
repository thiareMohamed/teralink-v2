<template>
  <div class="pt-16 min-h-screen bg-surface-50 dark:bg-surface-900">
    <!-- Header -->
    <div class="bg-gradient-hero py-16 relative overflow-hidden">
      <div class="absolute inset-0 bg-dots opacity-20" />
      <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h1 class="text-4xl lg:text-5xl font-bold text-white mb-3">
          {{ t('search.title') }}
          <span class="bg-gradient-to-r from-primary-300 to-accent-300 bg-clip-text text-transparent block">
            {{ t('search.title2') }}
          </span>
        </h1>
        <p class="text-surface-300 mb-8">Football pitches, hotels, salons and more — all in one place.</p>

        <!-- Search Bar -->
        <div class="bg-white dark:bg-surface-800 rounded-2xl shadow-card-hover p-2 flex flex-col sm:flex-row gap-2">
          <!-- Text Search -->
          <div class="flex-1 relative">
            <div class="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              v-model="searchQuery"
              type="text"
              :placeholder="t('search.placeholder')"
              class="w-full pl-10 pr-4 py-3 text-sm bg-transparent focus:outline-none text-surface-900 dark:text-surface-100 placeholder-surface-400"
            />
          </div>

          <!-- Divider -->
          <div class="hidden sm:block w-px bg-surface-200 dark:bg-surface-700 my-2" />

          <!-- Location -->
          <div class="relative sm:w-40">
            <div class="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <input
              v-model="locationFilter"
              type="text"
              :placeholder="t('search.location')"
              class="w-full pl-9 pr-4 py-3 text-sm bg-transparent focus:outline-none text-surface-900 dark:text-surface-100 placeholder-surface-400"
            />
          </div>

          <UiButton variant="primary" size="md" class="!rounded-xl shrink-0" @click="doSearch">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            {{ t('search.search_btn') }}
          </UiButton>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Filter Tabs -->
      <div class="flex items-center gap-3 mb-8 flex-wrap">
        <button
          v-for="type in serviceTypes"
          :key="type.value"
          :class="[
            'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 border',
            activeType === type.value
              ? 'bg-primary-500 text-white border-primary-500 shadow-soft'
              : 'bg-white dark:bg-surface-800 text-surface-600 dark:text-surface-400 border-surface-200 dark:border-surface-700 hover:border-primary-300 dark:hover:border-primary-700',
          ]"
          @click="activeType = type.value"
        >
          <span>{{ type.emoji }}</span>
          {{ type.label }}
        </button>

        <!-- Sort -->
        <div class="ml-auto flex items-center gap-2">
          <span class="text-sm text-surface-500 dark:text-surface-400">{{ t('common.sort') }}:</span>
          <select v-model="sortBy" class="input-sm !py-2 !w-auto bg-white dark:bg-surface-800 border-surface-200 dark:border-surface-700">
            <option value="rating">Rating</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <!-- Results Count -->
      <p class="text-sm text-surface-500 dark:text-surface-400 mb-6">
        {{ filteredServices.length }} {{ filteredServices.length === 1 ? 'result' : 'results' }} found
      </p>

      <!-- Loading Skeletons -->
      <div v-if="loading" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="n in 6" :key="n" class="card overflow-hidden">
          <UiSkeleton height="h-52" rounded="lg" class="!rounded-t-2xl !rounded-b-none" />
          <div class="p-5 space-y-3">
            <UiSkeleton height="h-5" width="w-3/4" />
            <UiSkeleton height="h-4" width="w-1/2" />
            <UiSkeleton height="h-4" width="w-1/3" />
            <UiSkeleton height="h-9" />
          </div>
        </div>
      </div>

      <!-- Grid -->
      <div v-else-if="filteredServices.length > 0" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <ServiceCard
          v-for="service in filteredServices"
          :key="service.id"
          :service="service"
          class="animate-fade-in"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-24">
        <div class="w-20 h-20 rounded-2xl bg-surface-100 dark:bg-surface-800 flex items-center justify-center mx-auto mb-4 text-3xl">
          🔍
        </div>
        <h3 class="text-xl font-semibold text-surface-900 dark:text-white mb-2">{{ t('search.no_results') }}</h3>
        <p class="text-surface-500 dark:text-surface-400 mb-6">Try adjusting your search or filters</p>
        <UiButton variant="primary" @click="resetFilters">Clear Filters</UiButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const { t } = useI18n()
const { getAll } = useServices()

const searchQuery = ref('')
const locationFilter = ref('')
const activeType = ref('all')
const sortBy = ref('rating')
const loading = ref(true)

const serviceTypes = computed(() => [
  { value: 'all', label: t('search.all_types'), emoji: '🌟' },
  { value: 'football', label: t('search.football'), emoji: '⚽' },
  { value: 'hotel', label: t('search.hotel'), emoji: '🏨' },
  { value: 'salon', label: t('search.salon'), emoji: '💇‍♂️' },
])

const filteredServices = computed(() => {
  let services = getAll(
    activeType.value === 'all' ? undefined : activeType.value,
    locationFilter.value || undefined,
  )

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    services = services.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.location.toLowerCase().includes(q),
    )
  }

  if (sortBy.value === 'rating') {
    services = [...services].sort((a, b) => b.rating - a.rating)
  } else if (sortBy.value === 'price_asc') {
    services = [...services].sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'price_desc') {
    services = [...services].sort((a, b) => b.price - a.price)
  }

  return services
})

function doSearch() {
  // Search is reactive via computed
}

function resetFilters() {
  searchQuery.value = ''
  locationFilter.value = ''
  activeType.value = 'all'
}

onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 800)
})
</script>
