<script setup lang="ts">
import { reservationRows } from '~/data/mock'

definePageMeta({ layout: 'dashboard' })

const { t } = useI18n()
</script>

<template>
  <div class="space-y-6">
    <div class="card-soft p-6">
      <h1 class="text-2xl font-bold">
        {{ t('dashboard.reservations') }}
      </h1>
      <p class="subtle-text mt-2">
        {{ t('dashboard.sub') }}
      </p>
    </div>

    <BaseCard class="overflow-hidden p-0">
      <div class="overflow-x-auto">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-slate-50/90 dark:bg-slate-900/70">
            <tr>
              <th class="px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">
                {{ t('dashboard.tableId') }}
              </th>
              <th class="px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">
                {{ t('dashboard.tableCustomer') }}
              </th>
              <th class="px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">
                {{ t('dashboard.tableService') }}
              </th>
              <th class="px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">
                {{ t('dashboard.tableDate') }}
              </th>
              <th class="px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">
                {{ t('dashboard.tableTime') }}
              </th>
              <th class="px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">
                {{ t('dashboard.tableStatus') }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in reservationRows"
              :key="row.id"
              class="border-t border-slate-200/70 dark:border-slate-800"
            >
              <td class="px-5 py-3 font-medium text-slate-700 dark:text-slate-200">{{ row.id }}</td>
              <td class="px-5 py-3">{{ row.customer }}</td>
              <td class="px-5 py-3">{{ row.service }}</td>
              <td class="px-5 py-3">{{ row.date }}</td>
              <td class="px-5 py-3">{{ row.time }}</td>
              <td class="px-5 py-3">
                <BaseBadge :tone="row.status">
                  {{ t(`common.status.${row.status}`) }}
                </BaseBadge>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </BaseCard>
  </div>
</template>
