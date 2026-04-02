<script setup lang="ts">
const steps = [
  {
    key: 'landing.howStep1Title',
    text: 'landing.howStep1Text'
  },
  {
    key: 'landing.howStep2Title',
    text: 'landing.howStep2Text'
  },
  {
    key: 'landing.howStep3Title',
    text: 'landing.howStep3Text'
  }
]
</script>

<template>
  <section id="how-it-works" class="container-shell py-16 sm:py-24">
    <div class="mb-10">
      <p class="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-300">
        02 · {{ $t('sections.howItWorks') }}
      </p>
      <h2 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
        {{ $t('landing.howTitle') }}
      </h2>
    </div>
    <div class="grid gap-5 md:grid-cols-3">
      <BaseCard
        v-for="(step, idx) in steps"
        :key="step.key"
        class="relative overflow-hidden p-7"
      >
        <span
          class="mb-4 inline-flex size-10 items-center justify-center rounded-2xl border border-brand-200 bg-brand-50 text-sm font-semibold text-brand-700 dark:border-brand-400/25 dark:bg-brand-500/20 dark:text-brand-100"
        >
          {{ idx + 1 }}
        </span>
        <h3 class="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
          {{ $t(step.key) }}
        </h3>
        <p class="text-sm text-slate-600 dark:text-slate-300">
          {{ $t(step.text) }}
        </p>
      </BaseCard>
    </div>
  </section>
</template>
