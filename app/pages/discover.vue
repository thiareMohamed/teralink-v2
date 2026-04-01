<script setup lang="ts">
import { serviceItems } from '~/data/content'

const { t } = useI18n()
const search = ref('')
const selectedType = ref('all')
const selectedLocation = ref('all')

const types = computed(() => {
  const values = new Set(serviceItems.map(item => item.type))
  return [{ label: t('common.allTypes'), value: 'all' }, ...[...values].map(value => ({ label: value, value }))]
})

const locations = computed(() => {
  const values = new Set(serviceItems.map(item => item.location))
  return [{ label: t('common.allLocations'), value: 'all' }, ...[...values].map(value => ({ label: value, value }))]
})

const filteredServices = computed(() => {
  return serviceItems.filter((service) => {
    const query = search.value.trim().toLowerCase()
    const matchesSearch = !query || [service.name, service.type, service.location].join(' ').toLowerCase().includes(query)
    const matchesType = selectedType.value === 'all' || service.type === selectedType.value
    const matchesLocation = selectedLocation.value === 'all' || service.location === selectedLocation.value
    return matchesSearch && matchesType && matchesLocation
  })
})
</script>

<template>
  <div class="space-y-8">
    <section class="rounded-3xl border border-slate-200/70 bg-white/70 p-6 shadow-soft backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
      <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        {{ t('discover.title') }}
      </h1>
      <p class="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
        {{ t('discover.subtitle') }}
      </p>

      <div class="mt-6 grid gap-4 md:grid-cols-3">
        <TlInput
          v-model="search"
          :placeholder="t('discover.searchPlaceholder')"
        />
        <TlDropdown
          v-model="selectedType"
          :trigger-label="t('common.serviceType')"
          :options="types"
        />
        <TlDropdown
          v-model="selectedLocation"
          :trigger-label="t('common.location')"
          :options="locations"
        />
      </div>
    </section>

    <section>
      <div
        v-if="!filteredServices.length"
        class="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400"
      >
        {{ t('discover.empty') }}
      </div>

      <div v-else class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <TlServiceCard
          v-for="service in filteredServices"
          :key="service.id"
          :service="service"
        />
      </div>
    </section>
  </div>
</template>
