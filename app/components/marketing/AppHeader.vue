<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
    <div class="container-shell flex h-16 items-center justify-between">
      <NuxtLink :to="localePath('/')" class="group inline-flex items-center gap-2">
        <span
          class="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient text-sm font-bold text-white shadow-premium"
        >
          T
        </span>
        <div>
          <p class="text-sm font-semibold tracking-wide text-slate-900 dark:text-slate-100">
            {{ t('common.brand') }}
          </p>
          <p class="text-xs text-slate-500 dark:text-slate-400">{{ t('landing.headerTagline') }}</p>
        </div>
      </NuxtLink>

      <nav class="hidden items-center gap-8 md:flex">
        <NuxtLink class="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white" :to="localePath('/#features')">
          {{ t('nav.features') }}
        </NuxtLink>
        <NuxtLink class="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white" :to="localePath('/#how-it-works')">
          {{ t('nav.howItWorks') }}
        </NuxtLink>
        <NuxtLink class="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white" :to="localePath('/#pricing')">
          {{ t('nav.pricing') }}
        </NuxtLink>
        <NuxtLink class="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white" :to="localePath('/dashboard')">
          {{ t('nav.dashboard') }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2">
        <LanguageSwitch />
        <ModeToggle />
        <NuxtLink :to="localePath('/search')">
          <BaseButton size="sm">
            {{ t('nav.cta') }}
          </BaseButton>
        </NuxtLink>
      </div>
    </div>
  </header>
</template>
