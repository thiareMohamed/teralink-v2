<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })

const hours = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00']
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
</script>

<template>
  <div>
    <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
      {{ $t('dashboard.calendarView.title') }}
    </h1>
    <p class="mt-2 text-slate-600 dark:text-slate-400 max-w-2xl">
      {{ $t('dashboard.calendarView.subtitle') }}
    </p>

    <UiCard :hover="false" class="mt-8 overflow-x-auto !p-4 sm:!p-6">
      <div class="min-w-[640px]">
        <div class="grid grid-cols-6 gap-px bg-slate-200/80 dark:bg-slate-700/80 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700">
          <div class="bg-slate-50 dark:bg-slate-900/80 p-3 text-xs font-semibold text-slate-500 uppercase" />
          <div
            v-for="d in days"
            :key="d"
            class="bg-slate-50 dark:bg-slate-900/80 p-3 text-xs font-semibold text-center text-slate-600 dark:text-slate-300"
          >
            {{ d }}
          </div>
          <template v-for="h in hours" :key="h">
            <div class="bg-white dark:bg-slate-950/50 p-3 text-xs text-slate-500 tabular-nums font-medium">
              {{ h }}
            </div>
            <div
              v-for="d in days"
              :key="`${h}-${d}`"
              class="bg-white dark:bg-slate-950/30 p-2 min-h-[52px] hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 transition-colors cursor-pointer border-l border-slate-100 dark:border-slate-800/80"
            >
              <span
                v-if="h === '14:00' && d === 'Wed'"
                class="inline-block rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-[10px] font-semibold px-2 py-1"
              >{{ $t('dashboard.calendarBlock') }}</span>
            </div>
          </template>
        </div>
      </div>
    </UiCard>
  </div>
</template>
