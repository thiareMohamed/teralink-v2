<script setup lang="ts">
definePageMeta({
  layout: 'dashboard'
})

const { t } = useI18n()

const stats = computed(() => [
  { title: t('dashboard.revenue'), value: '$46,200', trend: '+8.4%' },
  { title: t('dashboard.activeBookings'), value: '192', trend: '+12.1%' },
  { title: t('dashboard.occupancy'), value: '78%', trend: '+3.2%' },
  { title: t('dashboard.customerSatisfaction'), value: '4.8/5', trend: '+0.3' }
])
</script>

<template>
  <section class="space-y-8">
    <header class="flex flex-col gap-2">
      <h1 class="text-3xl font-bold text-slate-900 dark:text-white">{{ t('dashboard.welcome') }}</h1>
      <p class="text-slate-600 dark:text-slate-300">{{ t('dashboard.sub') }}</p>
    </header>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <DashboardStatsCard v-for="item in stats" :key="item.title" v-bind="item" />
    </div>
  </section>
</template>
