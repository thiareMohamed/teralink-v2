<script setup lang="ts">
import { BarChart3, BellRing, CalendarClock, Sparkles } from 'lucide-vue-next'

const { t } = useI18n()

const features = computed(() => [
  {
    title: t('landing.featuresCard1Title'),
    text: t('landing.featuresCard1Text'),
    icon: CalendarClock
  },
  {
    title: t('landing.featuresCard2Title'),
    text: t('landing.featuresCard2Text'),
    icon: Sparkles
  },
  {
    title: t('landing.featuresCard3Title'),
    text: t('landing.featuresCard3Text'),
    icon: BellRing
  },
  {
    title: t('landing.featuresCard4Title'),
    text: t('landing.featuresCard4Text'),
    icon: BarChart3
  }
])
</script>

<template>
  <section id="features" class="container-shell py-16 lg:py-24">
    <div class="mb-10 flex items-end justify-between">
      <div>
        <p class="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
          {{ t('sections.features') }}
        </p>
        <h2 class="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {{ t('landing.featuresTitle') }}
        </h2>
      </div>
      <BaseButton variant="ghost">{{ t('common.viewAll') }}</BaseButton>
    </div>

    <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <BaseCard
        v-for="feature in features"
        :key="feature.title"
        class="group p-6"
      >
        <div class="mb-5 inline-flex rounded-2xl bg-brand-gradient p-3 text-white shadow-premium">
          <component :is="feature.icon" class="h-5 w-5" />
        </div>
        <h3 class="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
          {{ feature.title }}
        </h3>
        <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {{ feature.text }}
        </p>
      </BaseCard>
    </div>
  </section>
</template>
