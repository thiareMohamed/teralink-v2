<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })
const { t } = useI18n()

const rows = [
  { guest: 'Claire Martin', service: 'Sky Suite', date: 'Apr 12, 2026', status: 'confirmed' as const, amount: '€320' },
  { guest: 'Jonas Weber', service: 'Aurora Pitch', date: 'Apr 11, 2026', status: 'pending' as const, amount: '€89' },
  { guest: 'Elena Rossi', service: 'Creative Cut', date: 'Apr 10, 2026', status: 'confirmed' as const, amount: '€65' },
  { guest: 'Noah Kim', service: '5v5 Arena', date: 'Apr 9, 2026', status: 'cancelled' as const, amount: '—' },
]
</script>

<template>
  <div>
    <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
      {{ $t('dashboard.reservations') }}
    </h1>
    <UiCard :hover="false" class="mt-8 overflow-hidden !p-0">
      <div class="overflow-x-auto">
        <table class="min-w-full text-sm">
          <thead>
            <tr class="border-b border-slate-200 dark:border-slate-800 text-left text-xs uppercase tracking-wider text-slate-500">
              <th class="px-6 py-4 font-semibold">{{ $t('dashboard.table.guest') }}</th>
              <th class="px-6 py-4 font-semibold">{{ $t('dashboard.table.service') }}</th>
              <th class="px-6 py-4 font-semibold">{{ $t('dashboard.table.date') }}</th>
              <th class="px-6 py-4 font-semibold">{{ $t('dashboard.table.status') }}</th>
              <th class="px-6 py-4 font-semibold text-right">{{ $t('dashboard.table.amount') }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-800/80">
            <tr
              v-for="(r, i) in rows"
              :key="i"
              class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
            >
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <UiAvatar :name="r.guest" size="sm" />
                  <span class="font-medium text-slate-900 dark:text-white">{{ r.guest }}</span>
                </div>
              </td>
              <td class="px-6 py-4 text-slate-600 dark:text-slate-300">{{ r.service }}</td>
              <td class="px-6 py-4 text-slate-600 dark:text-slate-400 tabular-nums">{{ r.date }}</td>
              <td class="px-6 py-4">
                <UiBadge :status="r.status" />
              </td>
              <td class="px-6 py-4 text-right font-semibold text-slate-900 dark:text-white tabular-nums">
                {{ r.amount }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </UiCard>
  </div>
</template>
