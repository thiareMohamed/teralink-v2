<script setup lang="ts">
const localePath = useLocalePath()
const { t } = useI18n()

const featureKeys = ['realtime', 'payments', 'insights', 'brand'] as const
const stepKeys = ['1', '2', '3'] as const
const quoteKeys = ['1', '2', '3'] as const

useHead({
  title: () => `Teralink — ${t('hero.title')}`,
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden">
      <div
        class="absolute inset-0 bg-gradient-to-br from-indigo-50/90 via-surface-light to-cyan-50/40 dark:from-indigo-950/40 dark:via-surface-dark dark:to-slate-900"
      />
      <div
        class="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-gradient-to-br from-indigo-400/25 to-violet-500/20 blur-3xl dark:from-indigo-600/20 dark:to-violet-600/15"
      />
      <div
        class="absolute top-40 -left-24 w-72 h-72 rounded-full bg-gradient-to-tr from-cyan-400/20 to-blue-500/15 blur-3xl"
      />
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p
              class="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 dark:border-indigo-500/30 bg-white/60 dark:bg-slate-900/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-6"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {{ $t('hero.badge') }}
            </p>
            <h1
              class="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]"
            >
              <span class="text-gradient">{{ $t('hero.title') }}</span>
            </h1>
            <p class="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
              {{ $t('hero.subtitle') }}
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <UiButton :to="localePath('/search')" size="lg">
                {{ $t('hero.cta') }}
              </UiButton>
              <UiButton :to="localePath('/search')" variant="secondary" size="lg">
                {{ $t('hero.secondary') }}
              </UiButton>
            </div>
            <dl class="mt-12 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <dt class="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-500">
                  {{ $t('hero.stats.bookings') }}
                </dt>
                <dd class="mt-1 text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
                  2.4M+
                </dd>
              </div>
              <div>
                <dt class="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-500">
                  {{ $t('hero.stats.rating') }}
                </dt>
                <dd class="mt-1 text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
                  4.9
                </dd>
              </div>
              <div>
                <dt class="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-500">
                  {{ $t('hero.stats.countries') }}
                </dt>
                <dd class="mt-1 text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
                  32
                </dd>
              </div>
            </dl>
          </div>
          <div class="relative">
            <div
              class="relative rounded-[2rem] glass p-3 shadow-soft-lg ring-1 ring-white/40 dark:ring-slate-700/50"
            >
              <div class="aspect-[4/3] rounded-3xl overflow-hidden relative bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80"
                  alt=""
                  class="absolute inset-0 w-full h-full object-cover opacity-95"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
                />
                <div class="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <p class="text-white/80 text-sm font-medium">Aurora Collection</p>
                  <p class="text-white text-xl font-semibold mt-1">Biarritz · Skyline Suite</p>
                  <div class="mt-4 flex gap-2">
                    <span
                      class="rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-xs text-white"
                    >{{ $t('badges.confirmed') }}</span>
                    <span
                      class="rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-xs text-white"
                    >4.95 ★</span>
                  </div>
                </div>
              </div>
              <div
                class="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 w-40 sm:w-48 rounded-2xl glass shadow-soft-lg p-4 hidden sm:block"
              >
                <p class="text-xs text-slate-500 dark:text-slate-400">{{ $t('service.availability') }}</p>
                <p class="text-lg font-semibold text-slate-900 dark:text-white mt-1">Sat 14:00</p>
                <UiButton
                  :to="localePath('/search')"
                  size="sm"
                  class="mt-3 w-full !text-xs"
                >
                  {{ $t('service.reserve') }}
                </UiButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="py-20 lg:py-28 border-t border-slate-200/60 dark:border-slate-800/80">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            {{ $t('features.title') }}
          </h2>
          <p class="mt-4 text-slate-600 dark:text-slate-400 text-lg">
            {{ $t('features.subtitle') }}
          </p>
        </div>
        <div class="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <UiCard
            v-for="key in featureKeys"
            :key="key"
            hover
            class="group"
          >
            <div
              class="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500/15 to-cyan-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-5 group-hover:scale-105 transition-transform duration-250"
            >
              <svg v-if="key === 'realtime'" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <svg v-else-if="key === 'payments'" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <svg v-else-if="key === 'insights'" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <svg v-else class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
              {{ $t(`features.items.${key}.title`) }}
            </h3>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {{ $t(`features.items.${key}.desc`) }}
            </p>
          </UiCard>
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section class="py-20 lg:py-28 bg-white/50 dark:bg-slate-950/30 border-y border-slate-200/60 dark:border-slate-800/80">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto">
          <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {{ $t('howItWorks.title') }}
          </h2>
          <p class="mt-4 text-slate-600 dark:text-slate-400 text-lg">
            {{ $t('howItWorks.subtitle') }}
          </p>
        </div>
        <div class="mt-16 grid md:grid-cols-3 gap-8 lg:gap-12">
          <div
            v-for="(sk, i) in stepKeys"
            :key="sk"
            class="relative text-center md:text-left"
          >
            <div
              class="mx-auto md:mx-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white text-xl font-bold shadow-soft-lg mb-6"
            >
              {{ i + 1 }}
            </div>
            <h3 class="text-xl font-semibold text-slate-900 dark:text-white">
              {{ $t(`howItWorks.steps.${sk}.title`) }}
            </h3>
            <p class="mt-3 text-slate-600 dark:text-slate-400 leading-relaxed">
              {{ $t(`howItWorks.steps.${sk}.desc`) }}
            </p>
            <div
              v-if="i < 2"
              class="hidden md:block absolute top-7 left-[calc(100%-1rem)] w-[calc(100%-4rem)] h-px bg-gradient-to-r from-indigo-300/50 to-transparent dark:from-indigo-600/40"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Use cases -->
    <section class="py-20 lg:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div class="max-w-2xl">
            <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {{ $t('useCases.title') }}
            </h2>
            <p class="mt-4 text-lg text-slate-600 dark:text-slate-400">
              {{ $t('useCases.subtitle') }}
            </p>
          </div>
          <UiButton :to="localePath('/search')" variant="secondary">
            {{ $t('hero.secondary') }}
          </UiButton>
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          <UiCard hover padding class="overflow-hidden !p-0 group">
            <UiImageCard
              src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=80"
              alt=""
              aspect="aspect-[16/10]"
            >
              <div class="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p class="text-2xl">⚽</p>
                <h3 class="text-lg font-semibold mt-2">{{ $t('useCases.football.title') }}</h3>
                <p class="text-sm text-white/85 mt-1">{{ $t('useCases.football.desc') }}</p>
              </div>
            </UiImageCard>
          </UiCard>
          <UiCard hover padding class="overflow-hidden !p-0 group">
            <UiImageCard
              src="https://images.unsplash.com/photo-1611892440504-42a792e54d34?w=900&q=80"
              alt=""
              aspect="aspect-[16/10]"
            >
              <div class="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p class="text-2xl">🏨</p>
                <h3 class="text-lg font-semibold mt-2">{{ $t('useCases.hotel.title') }}</h3>
                <p class="text-sm text-white/85 mt-1">{{ $t('useCases.hotel.desc') }}</p>
              </div>
            </UiImageCard>
          </UiCard>
          <UiCard hover padding class="overflow-hidden !p-0 group">
            <UiImageCard
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&q=80"
              alt=""
              aspect="aspect-[16/10]"
            >
              <div class="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p class="text-2xl">💇</p>
                <h3 class="text-lg font-semibold mt-2">{{ $t('useCases.salon.title') }}</h3>
                <p class="text-sm text-white/85 mt-1">{{ $t('useCases.salon.desc') }}</p>
              </div>
            </UiImageCard>
          </UiCard>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section id="pricing" class="py-20 lg:py-28 scroll-mt-24 bg-gradient-to-b from-slate-50/80 to-surface-light dark:from-slate-900/40 dark:to-surface-dark border-t border-slate-200/60 dark:border-slate-800">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto">
          <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {{ $t('pricing.title') }}
          </h2>
          <p class="mt-4 text-lg text-slate-600 dark:text-slate-400">
            {{ $t('pricing.subtitle') }}
          </p>
        </div>
        <div class="mt-14 grid lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          <UiCard hover class="flex flex-col">
            <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
              {{ $t('pricing.starter.name') }}
            </h3>
            <p class="mt-4 flex items-baseline gap-1">
              <span class="text-4xl font-bold text-slate-900 dark:text-white">{{ $t('pricing.starter.price') }}</span>
              <span class="text-slate-500">{{ $t('pricing.starter.period') }}</span>
            </p>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 flex-1">
              {{ $t('pricing.starter.desc') }}
            </p>
            <ul class="mt-6 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>✓ {{ $t('pricing.features.listings', { n: 3 }) }}</li>
              <li class="opacity-50">— {{ $t('pricing.features.analytics') }}</li>
            </ul>
            <UiButton variant="secondary" class="mt-8 w-full">{{ $t('pricing.starter.cta') }}</UiButton>
          </UiCard>
          <div class="relative rounded-3xl p-[1px] bg-gradient-to-br from-indigo-500 via-blue-500 to-violet-500 shadow-soft-lg">
            <UiCard :hover="false" class="h-full !shadow-none border-0 bg-white dark:bg-slate-900 flex flex-col">
              <span
                class="inline-flex self-start rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-xs font-semibold px-3 py-1 mb-4"
              >{{ $t('pricing.pro.popular') }}</span>
              <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
                {{ $t('pricing.pro.name') }}
              </h3>
              <p class="mt-4 flex items-baseline gap-1">
                <span class="text-4xl font-bold text-slate-900 dark:text-white">{{ $t('pricing.pro.price') }}</span>
                <span class="text-slate-500">{{ $t('pricing.pro.period') }}</span>
              </p>
              <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 flex-1">
                {{ $t('pricing.pro.desc') }}
              </p>
              <ul class="mt-6 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>✓ {{ $t('pricing.features.listings', { n: 25 }) }}</li>
                <li>✓ {{ $t('pricing.features.analytics') }}</li>
                <li>✓ {{ $t('pricing.features.api') }}</li>
              </ul>
              <UiButton class="mt-8 w-full">{{ $t('pricing.pro.cta') }}</UiButton>
            </UiCard>
          </div>
          <UiCard hover class="flex flex-col">
            <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
              {{ $t('pricing.enterprise.name') }}
            </h3>
            <p class="mt-4 flex items-baseline gap-1">
              <span class="text-4xl font-bold text-slate-900 dark:text-white">{{ $t('pricing.enterprise.price') }}</span>
              <span class="text-slate-500">{{ $t('pricing.enterprise.period') }}</span>
            </p>
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 flex-1">
              {{ $t('pricing.enterprise.desc') }}
            </p>
            <ul class="mt-6 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>✓ {{ $t('pricing.features.listings', { n: '∞' }) }}</li>
              <li>✓ {{ $t('pricing.features.support') }}</li>
            </ul>
            <UiButton variant="secondary" class="mt-8 w-full">{{ $t('pricing.enterprise.cta') }}</UiButton>
          </UiCard>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="py-20 lg:py-28 border-t border-slate-200/60 dark:border-slate-800">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {{ $t('testimonials.title') }}
          </h2>
          <p class="mt-4 text-lg text-slate-600 dark:text-slate-400">
            {{ $t('testimonials.subtitle') }}
          </p>
        </div>
        <div class="mt-14 grid md:grid-cols-3 gap-6">
          <UiCard
            v-for="qk in quoteKeys"
            :key="qk"
            hover
            class="relative overflow-hidden"
          >
            <div
              class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-bl-full -mr-8 -mt-8"
            />
            <p class="text-slate-700 dark:text-slate-300 leading-relaxed relative">
              “{{ $t(`testimonials.quotes.${qk}.body`) }}”
            </p>
            <div class="mt-6 flex items-center gap-3">
              <UiAvatar :name="$t(`testimonials.quotes.${qk}.author`)" size="md" />
              <div>
                <p class="font-semibold text-slate-900 dark:text-white text-sm">
                  {{ $t(`testimonials.quotes.${qk}.author`) }}
                </p>
                <p class="text-xs text-slate-500">{{ $t(`testimonials.quotes.${qk}.role`) }}</p>
              </div>
            </div>
          </UiCard>
        </div>
      </div>
    </section>

    <!-- Component showcase (modal + dropdown demo) -->
    <section class="py-12 border-t border-slate-200/60 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-4">
        <UiBadge status="confirmed" />
        <UiBadge status="pending" />
        <UiBadge status="cancelled" />
        <LandingDemoControls />
      </div>
    </section>
  </div>
</template>
