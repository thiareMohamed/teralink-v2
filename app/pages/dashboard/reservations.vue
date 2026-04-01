<script setup lang="ts">
import { reservations } from '~/data/content'

definePageMeta({ layout: 'dashboard' })

const { t } = useI18n()
const search = ref('')

const data = computed(() =>
  reservations.filter((item) => {
    const term = search.value.toLowerCase()
    return (
      item.customer.toLowerCase().includes(term) ||
      item.service.toLowerCase().includes(term) ||
      item.id.toLowerCase().includes(term)
    )
  })
)
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p class="mb-1 text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
          {{ t('dashboard.reservations') }}
        </p>
        <h1 class="text-3xl font-semibold text-slate-900 dark:text-white">
          {{ t('dashboard.reservationList') }}
        </h1>
      </div>
      <div class="w-full md:max-w-sm">
        <TlInput v-model="search" :placeholder="t('dashboard.searchPlaceholder')" />
      </div>
    </header>

    <TlCard>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[700px] text-left">
          <thead>
            <tr class="border-b border-slate-200 text-xs uppercase tracking-[0.2em] text-slate-500 dark:border-white/10 dark:text-slate-400">
              <th class="pb-3 pr-4 font-medium">ID</th>
              <th class="pb-3 pr-4 font-medium">Customer</th>
              <th class="pb-3 pr-4 font-medium">Service</th>
              <th class="pb-3 pr-4 font-medium">Date</th>
              <th class="pb-3 pr-4 font-medium">Time</th>
              <th class="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in data"
              :key="item.id"
              class="border-b border-slate-100 transition-colors hover:bg-slate-50/80 dark:border-white/10 dark:hover:bg-white/5"
            >
              <td class="py-4 pr-4 text-sm font-medium text-slate-900 dark:text-white">{{ item.id }}</td>
              <td class="py-4 pr-4 text-sm text-slate-600 dark:text-slate-300">{{ item.customer }}</td>
              <td class="py-4 pr-4 text-sm text-slate-600 dark:text-slate-300">{{ item.service }}</td>
              <td class="py-4 pr-4 text-sm text-slate-600 dark:text-slate-300">{{ item.date }}</td>
              <td class="py-4 pr-4 text-sm text-slate-600 dark:text-slate-300">{{ item.time }}</td>
              <td class="py-4">
                <TlBadge :variant="item.status">{{ t(`common.${item.status}`) }}</TlBadge>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </TlCard>
  </section>
</template>
