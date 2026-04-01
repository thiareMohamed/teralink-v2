<template>
  <section class="relative min-h-screen flex items-center overflow-hidden pt-16">
    <!-- Background -->
    <div class="absolute inset-0 bg-gradient-hero" />
    <div class="absolute inset-0 bg-dots opacity-40" />

    <!-- Animated Blobs -->
    <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse-slow" />
    <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 2s" />
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-3xl" />

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <!-- Left Content -->
        <div class="text-center lg:text-left">
          <!-- Badge -->
          <div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
            <span class="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
            <span class="text-xs font-medium text-white/90">{{ t('hero.badge') }}</span>
          </div>

          <!-- Headline -->
          <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight animate-slide-up" style="animation-delay: 0.1s">
            {{ t('hero.title') }}
          </h1>
          <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-slide-up bg-gradient-to-r from-primary-300 via-violet-300 to-accent-300 bg-clip-text text-transparent" style="animation-delay: 0.2s">
            {{ t('hero.title2') }}
          </h1>

          <!-- Subheadline -->
          <p class="text-lg sm:text-xl text-surface-300 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed animate-slide-up" style="animation-delay: 0.3s">
            {{ t('hero.subtitle') }}
          </p>

          <!-- CTAs -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up" style="animation-delay: 0.4s">
            <UiButton variant="primary" size="xl" to="/auth/register" class="!rounded-2xl !shadow-glow">
              {{ t('hero.cta') }}
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </UiButton>
            <UiButton variant="outline" size="xl" to="/explore" class="!rounded-2xl !border-white/30 !text-white !hover:bg-white/10">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {{ t('hero.cta_secondary') }}
            </UiButton>
          </div>

          <!-- Stats -->
          <div class="flex flex-wrap gap-6 justify-center lg:justify-start mt-12 animate-slide-up" style="animation-delay: 0.5s">
            <div v-for="stat in stats" :key="stat.label" class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <span v-html="stat.icon" class="w-4 h-4 text-primary-300" />
              </div>
              <div>
                <p class="text-sm font-semibold text-white">{{ stat.value }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Dashboard Mockup -->
        <div class="hidden lg:block animate-fade-in" style="animation-delay: 0.5s">
          <div class="relative">
            <!-- Main Card -->
            <div class="card-glass p-6 rounded-3xl animate-float">
              <!-- Mini Dashboard Preview -->
              <div class="flex items-center justify-between mb-4">
                <div>
                  <p class="text-xs text-surface-400 dark:text-surface-500">Dashboard</p>
                  <p class="font-semibold text-surface-900 dark:text-surface-50 text-sm">Overview</p>
                </div>
                <div class="flex gap-1">
                  <div class="w-2 h-2 rounded-full bg-red-400" />
                  <div class="w-2 h-2 rounded-full bg-amber-400" />
                  <div class="w-2 h-2 rounded-full bg-green-400" />
                </div>
              </div>

              <!-- Stats Row -->
              <div class="grid grid-cols-3 gap-3 mb-4">
                <div v-for="metric in dashMetrics" :key="metric.label" class="bg-white/60 dark:bg-surface-800/60 rounded-xl p-3 text-center">
                  <p class="text-lg font-bold text-surface-900 dark:text-white">{{ metric.value }}</p>
                  <p class="text-xs text-surface-500">{{ metric.label }}</p>
                </div>
              </div>

              <!-- Chart Bar Mockup -->
              <div class="flex items-end gap-2 h-20 mb-4">
                <div v-for="(h, i) in barHeights" :key="i"
                  :class="['flex-1 rounded-t-lg transition-all', i === 4 ? 'bg-primary-500' : 'bg-primary-200 dark:bg-primary-900/50']"
                  :style="`height: ${h}%`" />
              </div>

              <!-- Recent Bookings -->
              <div class="space-y-2">
                <div v-for="booking in mockBookings" :key="booking.id" class="flex items-center gap-3 p-2.5 rounded-lg bg-white/40 dark:bg-surface-800/40">
                  <div class="w-8 h-8 rounded-lg" :class="booking.color" />
                  <div class="flex-1 min-w-0">
                    <p class="text-xs font-medium text-surface-900 dark:text-white truncate">{{ booking.name }}</p>
                    <p class="text-xs text-surface-400">{{ booking.time }}</p>
                  </div>
                  <UiBadge :status="booking.status as any" class="text-xs">{{ booking.statusLabel }}</UiBadge>
                </div>
              </div>
            </div>

            <!-- Floating Cards -->
            <div class="absolute -top-6 -right-6 card-glass px-4 py-3 rounded-2xl shadow-card-hover animate-float" style="animation-delay: 1s">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <svg class="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p class="text-xs font-semibold text-surface-900 dark:text-white">Booking Confirmed</p>
                  <p class="text-xs text-surface-400">Just now</p>
                </div>
              </div>
            </div>

            <div class="absolute -bottom-6 -left-6 card-glass px-4 py-3 rounded-2xl shadow-card-hover animate-float" style="animation-delay: 2s">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-base">⚽</div>
                <div>
                  <p class="text-xs font-semibold text-surface-900 dark:text-white">Pitch A - 5pm</p>
                  <p class="text-xs text-primary-500 font-medium">$45/hr</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Wave Bottom -->
    <div class="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full" preserveAspectRatio="none">
        <path d="M0 80L1440 80L1440 20C1200 60 900 80 720 60C540 40 240 0 0 40L0 80Z" class="fill-surface-50 dark:fill-surface-900" />
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()

const stats = [
  {
    label: t('hero.stats.businesses'),
    value: t('hero.stats.businesses'),
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>',
  },
  {
    label: t('hero.stats.bookings'),
    value: t('hero.stats.bookings'),
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>',
  },
  {
    label: t('hero.stats.countries'),
    value: t('hero.stats.countries'),
    icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" /></svg>',
  },
]

const dashMetrics = [
  { label: 'Bookings', value: '2.4K' },
  { label: 'Revenue', value: '$18K' },
  { label: 'Rating', value: '4.9' },
]

const barHeights = [45, 60, 35, 70, 90, 55, 75]

const mockBookings = [
  { id: 1, name: 'Pitch A — Team X', time: 'Today 5:00 PM', status: 'confirmed', statusLabel: 'Confirmed', color: 'bg-green-200 dark:bg-green-900' },
  { id: 2, name: 'Suite 302 — M. Dupont', time: 'Tomorrow 2:00 PM', status: 'pending', statusLabel: 'Pending', color: 'bg-amber-200 dark:bg-amber-900' },
]
</script>
