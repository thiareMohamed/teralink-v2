<template>
  <section class="py-24 bg-white dark:bg-surface-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white mb-4">
          {{ t('usecases.title') }}
          <span class="gradient-text block">{{ t('usecases.title2') }}</span>
        </h2>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <div
          v-for="useCase in useCases"
          :key="useCase.key"
          class="group relative overflow-hidden rounded-3xl cursor-pointer"
        >
          <!-- Image Container -->
          <div class="relative h-64 overflow-hidden">
            <div :class="['absolute inset-0 transition-transform duration-700 group-hover:scale-110', useCase.bg]" />
            <!-- Gradient overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-surface-900/80 via-surface-900/20 to-transparent" />
            <!-- Emoji Icon -->
            <div class="absolute top-4 left-4 w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl">
              {{ useCase.emoji }}
            </div>
          </div>

          <!-- Content -->
          <div class="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <h3 class="text-xl font-bold text-white mb-2">{{ useCase.title }}</h3>
            <p class="text-sm text-white/70 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {{ useCase.desc }}
            </p>
            <div class="mt-3 flex items-center gap-1 text-primary-300 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span>Explore services</span>
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

const useCases = computed(() => [
  {
    key: 'football',
    title: t('usecases.football.title'),
    desc: t('usecases.football.desc'),
    emoji: '⚽',
    bg: 'bg-gradient-to-br from-green-700 to-emerald-900',
  },
  {
    key: 'hotel',
    title: t('usecases.hotel.title'),
    desc: t('usecases.hotel.desc'),
    emoji: '🏨',
    bg: 'bg-gradient-to-br from-primary-700 to-violet-900',
  },
  {
    key: 'salon',
    title: t('usecases.salon.title'),
    desc: t('usecases.salon.desc'),
    emoji: '💇‍♂️',
    bg: 'bg-gradient-to-br from-rose-600 to-pink-900',
  },
])
</script>
