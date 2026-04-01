<script setup lang="ts">
import { featureIcons, serviceItems } from '~/data/content'

const { landing, t } = useI18n()

const showModal = ref(false)

const heroPreview = computed(() => serviceItems[0])
</script>

<template>
  <div class="space-y-20 pb-16 pt-10 md:space-y-28 md:pt-16">
    <section class="grid gap-8 lg:grid-cols-2 lg:items-center">
      <div class="space-y-8">
        <span class="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
          {{ t('landing.trustedBy') }}
        </span>
        <div class="space-y-4">
          <h1 class="text-balance text-4xl font-black tracking-tight text-slate-900 dark:text-slate-100 md:text-6xl">
            {{ landing.hero.title }}
          </h1>
          <p class="max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {{ landing.hero.subtitle }}
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <TlButton variant="primary" @click="showModal = true">
            {{ landing.hero.ctaPrimary }}
          </TlButton>
          <NuxtLink to="/discover">
            <TlButton variant="secondary">{{ landing.hero.ctaSecondary }}</TlButton>
          </NuxtLink>
        </div>
      </div>

      <TlCard class-name="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-500 to-cyan-500 text-white">
        <div class="absolute -right-20 -top-16 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
        <div class="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-indigo-950/20 blur-3xl" />
        <div class="relative space-y-5">
          <p class="text-sm text-indigo-100">Live booking analytics</p>
          <h2 class="text-3xl font-extrabold tracking-tight md:text-4xl">
            +27% conversion
          </h2>
          <div class="grid gap-3 sm:grid-cols-2">
            <div class="rounded-2xl bg-white/15 p-4 backdrop-blur">
              <p class="text-xs text-indigo-100">Bookings</p>
              <p class="mt-2 text-2xl font-bold">1,284</p>
            </div>
            <div class="rounded-2xl bg-white/15 p-4 backdrop-blur">
              <p class="text-xs text-indigo-100">Revenue</p>
              <p class="mt-2 text-2xl font-bold">$42,780</p>
            </div>
          </div>
          <TlImageCard
            :src="heroPreview.cover"
            :alt="heroPreview.name"
            class-name="mt-3 border border-white/20 bg-white/10"
          >
            <div class="space-y-1">
              <h3 class="text-base font-semibold">
                {{ heroPreview.name }}
              </h3>
              <p class="text-sm text-indigo-100">
                {{ heroPreview.location }}
              </p>
            </div>
          </TlImageCard>
        </div>
      </TlCard>
    </section>

    <section class="space-y-6">
      <h2 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        {{ t('landing.featureTitle') }}
      </h2>
      <div class="grid gap-4 md:grid-cols-2">
        <TlCard
          v-for="feature in landing.features"
          :key="feature.title"
          hover
          class-name="border border-slate-200/70 dark:border-slate-700/60"
        >
          <div class="flex items-start gap-4">
            <span class="inline-flex rounded-xl bg-indigo-100 p-2 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" class="h-5 w-5 stroke-2">
                <path :d="featureIcons[feature.icon]" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <div class="space-y-1">
              <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {{ feature.title }}
              </h3>
              <p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {{ feature.description }}
              </p>
            </div>
          </div>
        </TlCard>
      </div>
    </section>

    <section class="space-y-6">
      <h2 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        {{ t('landing.howTitle') }}
      </h2>
      <div class="grid gap-4 md:grid-cols-3">
        <TlCard
          v-for="(step, index) in landing.howItWorks.steps"
          :key="step.title"
          hover
          class-name="border border-slate-200/70 dark:border-slate-700/60"
        >
          <span class="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-500">
            Step {{ index + 1 }}
          </span>
          <h3 class="mt-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
            {{ step.title }}
          </h3>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {{ step.description }}
          </p>
        </TlCard>
      </div>
    </section>

    <section class="space-y-6">
      <h2 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        {{ t('landing.useCasesTitle') }}
      </h2>
      <div class="grid gap-4 md:grid-cols-3">
        <TlCard
          v-for="useCase in landing.useCases"
          :key="useCase.title"
          hover
          class-name="border border-slate-200/70 dark:border-slate-700/60"
        >
          <span class="text-3xl">{{ useCase.emoji }}</span>
          <h3 class="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
            {{ useCase.title }}
          </h3>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {{ useCase.description }}
          </p>
        </TlCard>
      </div>
    </section>

    <section id="pricing" class="space-y-6">
      <h2 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        {{ t('landing.pricingTitle') }}
      </h2>
      <div class="grid gap-4 md:grid-cols-3">
        <TlCard
          v-for="plan in landing.pricing"
          :key="plan.name"
          hover
          :class-name="plan.highlighted ? 'border border-indigo-300 dark:border-indigo-500/50 bg-gradient-to-b from-indigo-50 to-white dark:from-slate-800 dark:to-slate-900' : 'border border-slate-200/70 dark:border-slate-700/60'"
        >
          <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100">
            {{ plan.name }}
          </h3>
          <p class="mt-1 text-3xl font-black tracking-tight text-indigo-600 dark:text-indigo-300">
            {{ plan.price }}
          </p>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {{ plan.description }}
          </p>
          <ul class="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
            <li
              v-for="feature in plan.features"
              :key="feature"
              class="flex items-center gap-2"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              {{ feature }}
            </li>
          </ul>
          <TlButton variant="primary" class="mt-5 w-full">
            {{ landing.hero.ctaPrimary }}
          </TlButton>
        </TlCard>
      </div>
    </section>

    <section class="space-y-6">
      <h2 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        {{ t('landing.testimonialsTitle') }}
      </h2>
      <div class="grid gap-4 md:grid-cols-3">
        <TlCard
          v-for="item in landing.testimonials"
          :key="item.name"
          hover
          class-name="border border-slate-200/70 dark:border-slate-700/60"
        >
          <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            “{{ item.quote }}”
          </p>
          <div class="mt-5 flex items-center gap-3">
            <TlAvatar :name="item.name" />
            <div>
              <p class="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {{ item.name }}
              </p>
              <p class="text-xs text-slate-500 dark:text-slate-400">
                {{ item.role }}
              </p>
            </div>
          </div>
        </TlCard>
      </div>
    </section>

    <TlModal
      :open="showModal"
      :title="landing.hero.ctaPrimary"
      @close="showModal = false"
    >
      <div class="space-y-4">
        <p class="text-sm text-slate-600 dark:text-slate-300">
          Welcome to Teralink. This modal demonstrates smooth interactions and reusable dialog components.
        </p>
        <div class="flex justify-end">
          <TlButton variant="primary" @click="showModal = false">
            {{ t('common.close') }}
          </TlButton>
        </div>
      </div>
    </TlModal>
  </div>
</template>
