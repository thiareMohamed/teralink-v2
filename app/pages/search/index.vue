<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { serviceTypes, services } from '~/data/mock'

const { t } = useI18n()

const selectedType = ref('all')
const selectedLocation = ref('all')
const query = ref('')
const loading = ref(false)

const typeOptions = computed(() => [
  { value: 'all', label: t('searchPage.allServices') },
  ...serviceTypes
    .filter((item) => item.value !== 'all')
    .map((item) => ({ value: item.value, label: t(`useCases.${item.value}`) }))
])

const locations = computed(() => {
  const unique = [...new Set(services.map((item) => item.location))]
  return [{ value: 'all', label: t('searchPage.allLocations') }, ...unique.map((loc) => ({ value: loc, label: loc }))]
})

const filtered = computed(() =>
  services.filter((item) => {
    const byType = selectedType.value === 'all' || item.category === selectedType.value
    const byLocation = selectedLocation.value === 'all' || item.location === selectedLocation.value
    const term = query.value.trim().toLowerCase()
    const byQuery =
      term.length === 0 ||
      item.name.toLowerCase().includes(term) ||
      item.location.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term)

    return byType && byLocation && byQuery
  })
)

let loadingTimeout: ReturnType<typeof setTimeout> | null = null
watch([query, selectedType, selectedLocation], () => {
  loading.value = true
  if (loadingTimeout) clearTimeout(loadingTimeout)
  loadingTimeout = setTimeout(() => {
    loading.value = false
  }, 350)
})

onBeforeUnmount(() => {
  if (loadingTimeout) clearTimeout(loadingTimeout)
})

onMounted(() => {
  loading.value = true
  loadingTimeout = setTimeout(() => {
    loading.value = false
  }, 250)
})
</script>

<template>
  <div class="container-shell py-10 sm:py-12">
    <section class="mb-10 space-y-3">
      <p class="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600 dark:text-brand-300">
        {{ $t('searchPage.filters') }}
      </p>
      <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl">{{ $t('searchPage.title') }}</h1>
      <p class="max-w-3xl subtle-text">{{ $t('searchPage.subtitle') }}</p>
    </section>

    <SearchBar
      v-model:query="query"
      v-model:selected-type="selectedType"
      v-model:selected-location="selectedLocation"
      :service-types="typeOptions"
      :locations="locations"
    />

    <section class="mt-8">
      <div class="mb-4 flex items-center justify-between">
        <p class="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {{ $t('searchPage.results') }} · {{ filtered.length }}
        </p>
      </div>

      <div v-if="loading" class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <BaseSkeleton v-for="i in 6" :key="i" :height="'340px'" class="rounded-3xl" />
      </div>

      <div v-else class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <ServiceCard v-for="item in filtered" :key="item.id" :service="item" />
      </div>
    </section>
  </div>
</template>
