<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })

const { t } = useI18n()
const activeRange = ref('week')

const slots = [
  { day: 'Mon', reserved: 8, capacity: 10 },
  { day: 'Tue', reserved: 6, capacity: 10 },
  { day: 'Wed', reserved: 9, capacity: 10 },
  { day: 'Thu', reserved: 5, capacity: 10 },
  { day: 'Fri', reserved: 10, capacity: 10 },
  { day: 'Sat', reserved: 7, capacity: 10 },
  { day: 'Sun', reserved: 4, capacity: 10 }
]
</script>

<template>
  <section class="space-y-8">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-sm font-medium text-slate-500 dark:text-slate-400">{{ t('dashboard.schedule') }}</p>
        <h1 class="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">April 2026</h1>
      </div>

      <TlTabs
        v-model="activeRange"
        :tabs="[
          { key: 'today', label: t('dashboard.today') },
          { key: 'week', label: t('dashboard.week') },
          { key: 'month', label: t('dashboard.month') }
        ]"
      />
    </div>

    <TlCard>
      <div class="space-y-6">
        <div
          v-for="slot in slots"
          :key="slot.day"
          class="space-y-2"
        >
          <div class="flex items-center justify-between text-sm">
            <span class="font-medium text-slate-800 dark:text-slate-100">{{ slot.day }}</span>
            <span class="text-slate-500 dark:text-slate-400">{{ slot.reserved }}/{{ slot.capacity }}</span>
          </div>
          <div class="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              class="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 transition-all"
              :style="{ width: `${(slot.reserved / slot.capacity) * 100}%` }"
            />
          </div>
        </div>
      </div>
    </TlCard>
  </section>
</template>
