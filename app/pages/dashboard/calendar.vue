<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })

const { t } = useI18n()

const events = computed(() => [
  { time: '09:00', title: t('dashboard.eventTeamSync'), type: 'internal' },
  { time: '11:30', title: t('dashboard.eventAtlasBooking'), type: 'booking' },
  { time: '14:00', title: t('dashboard.eventSalonOnboarding'), type: 'sales' },
  { time: '17:30', title: t('dashboard.eventHotelBlock'), type: 'booking' }
])

const eventClasses: Record<string, string> = {
  internal: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  booking: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  sales: 'bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300'
}
</script>

<template>
  <div class="space-y-6">
    <div class="card-soft p-6">
      <h1 class="text-2xl font-bold">
        {{ t('dashboard.calendarTitle') }}
      </h1>
      <p class="subtle-text mt-2">
        {{ t('dashboard.sub') }}
      </p>
    </div>

    <div class="grid gap-6 lg:grid-cols-3">
      <BaseCard class="lg:col-span-2 p-4 sm:p-6">
        <div class="grid grid-cols-7 gap-2 text-center text-sm">
          <div
            v-for="day in ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']"
            :key="day"
            class="py-2 font-medium text-slate-500 dark:text-slate-300"
          >
            {{ day }}
          </div>
          <div
            v-for="date in 35"
            :key="date"
            class="rounded-2xl border border-slate-200/70 p-3 transition hover:border-brand-300 hover:bg-brand-50 dark:border-slate-800 dark:hover:bg-brand-900/20"
            :class="{ 'bg-brand-100/70 dark:bg-brand-900/35 border-brand-400 dark:border-brand-700': date === 14 }"
          >
            {{ (date % 30) + 1 }}
          </div>
        </div>
      </BaseCard>

      <BaseCard class="space-y-3 p-6">
        <h2 class="text-lg font-semibold">{{ t('dashboard.today') }}</h2>
        <div
          v-for="event in events"
          :key="event.time"
          class="rounded-2xl p-3"
          :class="eventClasses[event.type]"
        >
          <p class="text-xs font-semibold">
            {{ event.time }}
          </p>
          <p class="font-medium">
            {{ event.title }}
          </p>
        </div>
      </BaseCard>
    </div>
  </div>
</template>
