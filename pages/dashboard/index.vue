<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })
const { t } = useI18n()

const stats = computed(() => [
  { key: 'revenue', value: '€48,290', delta: '+12.4%', tone: 'positive' },
  { key: 'bookings', value: '1,284', delta: '+4.1%', tone: 'positive' },
  { key: 'occupancy', value: '78%', delta: '+2.0%', tone: 'positive' },
  { key: 'avgValue', value: '€62', delta: '−0.8%', tone: 'neutral' },
])
</script>

<template>
  <div>
    <div class="mb-8">
      <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
        {{ $t('dashboard.overview') }}
      </h1>
      <p class="mt-1 text-slate-600 dark:text-slate-400 text-sm">
        {{ $t('features.subtitle') }}
      </p>
    </div>

    <div class="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
      <UiCard
        v-for="s in stats"
        :key="s.key"
        hover
        class="relative overflow-hidden"
      >
        <div
          class="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-indigo-500/10 to-cyan-500/5"
        />
        <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {{ $t(`dashboard.stats.${s.key}`) }}
        </p>
        <p class="mt-3 text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
          {{ s.value }}
        </p>
        <p
          class="mt-2 text-xs font-medium"
          :class="
            s.tone === 'positive'
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-slate-500'
          "
        >
          {{ s.delta }} <span class="text-slate-400 font-normal">{{ $t('dashboard.vsLastMonth') }}</span>
        </p>
      </UiCard>
    </div>

    <div class="mt-10 grid lg:grid-cols-3 gap-6">
      <UiCard :hover="false" class="lg:col-span-2">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold text-slate-900 dark:text-white">
            {{ $t('dashboard.reservations') }}
          </h2>
          <UiBadge status="confirmed" />
        </div>
        <div class="space-y-3">
          <div v-for="i in 4" :key="i" class="flex items-center gap-3">
            <UiSkeleton custom-class="h-12 flex-1 rounded-2xl" />
          </div>
        </div>
        <p class="mt-4 text-xs text-slate-500">{{ $t('common.loading') }}</p>
      </UiCard>
      <UiCard hover>
        <h2 class="text-lg font-semibold text-slate-900 dark:text-white">Pulse</h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {{ $t('howItWorks.subtitle') }}
        </p>
        <UiButton class="mt-6 w-full" variant="secondary">{{ $t('nav.search') }}</UiButton>
      </UiCard>
    </div>
  </div>
</template>
