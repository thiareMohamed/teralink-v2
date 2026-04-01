<template>
  <section id="features" class="py-24 bg-white dark:bg-surface-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-950 border border-primary-100 dark:border-primary-900 rounded-full px-4 py-1.5 mb-4">
          <svg class="w-3.5 h-3.5 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd" />
          </svg>
          <span class="text-xs font-semibold text-primary-600 dark:text-primary-400">Features</span>
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white mb-4">
          {{ t('features.title') }}
          <span class="gradient-text block">{{ t('features.title2') }}</span>
        </h2>
        <p class="text-lg text-surface-500 dark:text-surface-400 max-w-xl mx-auto">
          {{ t('features.subtitle') }}
        </p>
      </div>

      <!-- Feature Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(feature, i) in features"
          :key="feature.key"
          class="group relative card-hover p-7 cursor-default overflow-hidden"
          :class="i === 0 ? 'md:col-span-2 lg:col-span-1' : ''"
        >
          <!-- BG Gradient on hover -->
          <div class="absolute inset-0 bg-gradient-to-br from-primary-50 to-violet-50 dark:from-primary-950/30 dark:to-violet-950/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

          <div class="relative">
            <!-- Icon -->
            <div :class="['w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110', feature.iconBg]">
              <span v-html="feature.icon" :class="['w-6 h-6', feature.iconColor]" />
            </div>

            <h3 class="font-semibold text-lg text-surface-900 dark:text-white mb-2">{{ feature.title }}</h3>
            <p class="text-surface-500 dark:text-surface-400 text-sm leading-relaxed">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

const features = computed(() => [
  {
    key: 'instant',
    title: t('features.instant.title'),
    desc: t('features.instant.desc'),
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>',
    iconBg: 'bg-primary-100 dark:bg-primary-900/50',
    iconColor: 'text-primary-600 dark:text-primary-400',
  },
  {
    key: 'calendar',
    title: t('features.calendar.title'),
    desc: t('features.calendar.desc'),
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>',
    iconBg: 'bg-violet-100 dark:bg-violet-900/50',
    iconColor: 'text-violet-600 dark:text-violet-400',
  },
  {
    key: 'payments',
    title: t('features.payments.title'),
    desc: t('features.payments.desc'),
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>',
    iconBg: 'bg-green-100 dark:bg-green-900/50',
    iconColor: 'text-green-600 dark:text-green-400',
  },
  {
    key: 'analytics',
    title: t('features.analytics.title'),
    desc: t('features.analytics.desc'),
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>',
    iconBg: 'bg-accent-100 dark:bg-accent-900/50',
    iconColor: 'text-accent-600 dark:text-accent-400',
  },
  {
    key: 'notifications',
    title: t('features.notifications.title'),
    desc: t('features.notifications.desc'),
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>',
    iconBg: 'bg-amber-100 dark:bg-amber-900/50',
    iconColor: 'text-amber-600 dark:text-amber-400',
  },
  {
    key: 'multiplatform',
    title: t('features.multiplatform.title'),
    desc: t('features.multiplatform.desc'),
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>',
    iconBg: 'bg-rose-100 dark:bg-rose-900/50',
    iconColor: 'text-rose-600 dark:text-rose-400',
  },
])
</script>
