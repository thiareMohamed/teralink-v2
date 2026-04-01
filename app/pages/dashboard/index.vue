<script setup lang="ts">
import { dashboardStats, reservations, serviceItems } from '~/data/content'
import { useI18n } from '~/composables/useI18n'

definePageMeta({
  layout: 'dashboard'
})

const { t } = useI18n()
const loading = ref(false)
const searchTerm = ref('')
const filteredReservations = computed(() => {
  const term = searchTerm.value.trim().toLowerCase()
  if (!term) {
    return reservations
  }

  return reservations.filter((row) =>
    [row.id, row.customer, row.service, row.date, row.time].join(' ').toLowerCase().includes(term)
  )
})
</script>

<template>
  <div class="space-y-8">
    <section>
      <div class="mb-6 flex items-center justify-between">
        <h1 class="text-3xl font-bold text-slate-900 dark:text-white">{{ t('dashboard.overview') }}</h1>
        <div class="flex items-center gap-2">
          <TlButton variant="ghost">{{ t('dashboard.export') }}</TlButton>
          <TlButton>{{ t('dashboard.createService') }}</TlButton>
        </div>
      </div>
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <TlCard
          v-for="stat in dashboardStats"
          :key="stat.label"
          class-name="border border-white/50 bg-white/90 dark:border-white/10 dark:bg-slate-900/70"
        >
          <div class="space-y-2">
            <p class="text-sm text-slate-500 dark:text-slate-400">{{ stat.label }}</p>
            <div class="flex items-end justify-between">
              <p class="text-3xl font-bold text-slate-900 dark:text-white">{{ stat.value }}</p>
              <span class="text-sm font-semibold text-emerald-500">{{ stat.trend }}</span>
            </div>
          </div>
        </TlCard>
      </div>
    </section>

    <section class="grid gap-6 xl:grid-cols-[2fr,1fr]">
      <TlCard class-name="border border-white/50 bg-white/90 dark:border-white/10 dark:bg-slate-900/70">
        <div class="mb-5 flex items-center justify-between">
          <h2 class="text-xl font-semibold text-slate-900 dark:text-white">{{ t('dashboard.reservationList') }}</h2>
          <TlInput v-model="searchTerm" :placeholder="t('dashboard.searchPlaceholder')" class="w-full max-w-xs" />
        </div>
        <div class="overflow-x-auto">
          <table class="w-full min-w-[560px] text-left">
            <thead>
              <tr class="text-xs uppercase tracking-wide text-slate-400">
                <th class="pb-3">ID</th>
                <th class="pb-3">Customer</th>
                <th class="pb-3">Service</th>
                <th class="pb-3">Date</th>
                <th class="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="row in filteredReservations"
                :key="row.id"
                class="border-t border-slate-100 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300"
              >
                <td class="py-4 pr-2 font-medium">{{ row.id }}</td>
                <td class="py-4 pr-2">{{ row.customer }}</td>
                <td class="py-4 pr-2">{{ row.service }}</td>
                <td class="py-4 pr-2">{{ row.date }} · {{ row.time }}</td>
                <td class="py-4 pr-2">
                  <TlBadge :variant="row.status">{{ t(`common.${row.status}`) }}</TlBadge>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </TlCard>

      <TlCard class-name="border border-white/50 bg-white/90 dark:border-white/10 dark:bg-slate-900/70">
        <h2 class="mb-5 text-xl font-semibold text-slate-900 dark:text-white">{{ t('dashboard.performance') }}</h2>
        <div class="space-y-5">
          <div>
            <div class="mb-2 flex items-center justify-between text-sm">
              <span class="text-slate-500 dark:text-slate-400">{{ t('dashboard.occupancy') }}</span>
              <span class="font-semibold text-slate-900 dark:text-white">82%</span>
            </div>
            <div class="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div class="h-full w-[82%] rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
            </div>
          </div>
          <div class="space-y-3">
            <div
              v-for="service in serviceItems.slice(0, 3)"
              :key="service.id"
              class="flex items-center justify-between rounded-2xl border border-slate-200/70 p-3 dark:border-slate-700/70"
            >
              <div class="flex items-center gap-3">
                <img :src="service.image" :alt="service.name" class="h-10 w-10 rounded-xl object-cover" />
                <div>
                  <p class="text-sm font-semibold text-slate-800 dark:text-slate-100">{{ service.name }}</p>
                  <p class="text-xs text-slate-500 dark:text-slate-400">{{ service.location }}</p>
                </div>
              </div>
              <p class="text-sm font-semibold text-slate-700 dark:text-slate-200">{{ service.price }}</p>
            </div>
          </div>
          <div v-if="loading" class="space-y-2">
            <TlSkeleton class="h-5 w-full" />
            <TlSkeleton class="h-5 w-5/6" />
            <TlSkeleton class="h-5 w-4/6" />
          </div>
        </div>
      </TlCard>
    </section>
  </div>
</template>
