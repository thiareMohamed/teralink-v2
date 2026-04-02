<script setup lang="ts">
import { ArrowRight, PlayCircle } from 'lucide-vue-next'

const { t } = useI18n()
</script>

<template>
  <section class="container-shell grid gap-12 py-16 lg:grid-cols-[1.1fr,0.9fr] lg:py-24">
    <div class="space-y-8">
      <div class="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-4 py-1 text-xs font-semibold text-brand-700 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-200">
        {{ t('landing.heroBadge') }}
      </div>
      <div class="space-y-4">
        <h1 class="headline max-w-xl">
          {{ t('landing.heroTitle') }}
        </h1>
        <p class="max-w-xl text-lg subtle-text">
          {{ t('landing.heroSubtitle') }}
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <BaseButton>
          {{ t('common.getStarted') }}
          <ArrowRight class="h-4 w-4" />
        </BaseButton>
        <BaseButton variant="ghost">
          <PlayCircle class="h-4 w-4" />
          {{ t('common.watchDemo') }}
        </BaseButton>
      </div>
      <div class="grid max-w-xl gap-3 sm:grid-cols-3">
        <BaseCard
          v-for="item in [t('landing.heroStat1'), t('landing.heroStat2'), t('landing.heroStat3')]"
          :key="item"
          :padded="false"
          class="p-4 text-sm font-semibold"
        >
          {{ item }}
        </BaseCard>
      </div>
    </div>

    <BaseCard :padded="false" class="glass relative overflow-hidden p-5">
      <div class="absolute inset-0 bg-mesh-light" />
      <div class="relative space-y-4">
        <img
          src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80"
          alt="Teralink platform preview"
          class="h-56 w-full rounded-2xl object-cover shadow-soft sm:h-72"
        />
        <div class="grid gap-3 sm:grid-cols-2">
          <BaseCard :padded="false" class="p-4">
            <p class="text-xs subtle-text">{{ t('dashboard.revenue') }}</p>
            <p class="mt-1 text-xl font-bold">$48,320</p>
          </BaseCard>
          <BaseCard :padded="false" class="p-4">
            <p class="text-xs subtle-text">{{ t('dashboard.activeBookings') }}</p>
            <p class="mt-1 text-xl font-bold">312</p>
          </BaseCard>
        </div>
      </div>
    </BaseCard>
  </section>
</template>
