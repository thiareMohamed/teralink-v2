<template>
  <section class="py-24 bg-surface-50 dark:bg-surface-950">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white mb-4">
          {{ t('how.title') }}
          <span class="gradient-text"> {{ t('how.title2') }}</span>
        </h2>
      </div>

      <div class="grid md:grid-cols-3 gap-8 relative">
        <!-- Connector Line -->
        <div class="hidden md:block absolute top-12 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-primary-200 to-violet-200 dark:from-primary-900 dark:to-violet-900" />

        <div v-for="(step, i) in steps" :key="i" class="relative text-center">
          <!-- Step Number -->
          <div class="relative inline-flex mb-6">
            <div class="w-24 h-24 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow mx-auto">
              <span v-html="step.icon" class="w-10 h-10 text-white" />
            </div>
            <span class="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white dark:bg-surface-800 border-2 border-primary-200 dark:border-primary-800 flex items-center justify-center text-xs font-bold text-primary-600 dark:text-primary-400 shadow-soft">
              {{ i + 1 }}
            </span>
          </div>

          <h3 class="text-xl font-semibold text-surface-900 dark:text-white mb-3">{{ step.title }}</h3>
          <p class="text-surface-500 dark:text-surface-400 leading-relaxed max-w-xs mx-auto">{{ step.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

const steps = computed(() => [
  {
    title: t('how.step1.title'),
    desc: t('how.step1.desc'),
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>',
  },
  {
    title: t('how.step2.title'),
    desc: t('how.step2.desc'),
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>',
  },
  {
    title: t('how.step3.title'),
    desc: t('how.step3.desc'),
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>',
  },
])
</script>
