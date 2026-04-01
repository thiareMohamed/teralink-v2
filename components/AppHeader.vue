<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()
const localePath = useLocalePath()
const colorMode = useColorMode()

const otherLocale = computed(() => {
  const list = locales.value as { code: string }[]
  return list.find((l) => l.code !== locale.value)?.code ?? 'en'
})

function toggleTheme() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <header
    class="sticky top-0 z-50 glass border-b border-slate-200/50 dark:border-slate-700/50"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between gap-4">
        <NuxtLink
          :to="localePath('/')"
          class="flex items-center gap-2 font-semibold text-slate-900 dark:text-white tracking-tight group"
        >
          <span
            class="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white text-sm shadow-soft group-hover:shadow-glow transition-shadow duration-250"
          >
            T
          </span>
          <span class="text-lg">Teralink</span>
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
          <NuxtLink
            :to="localePath('/search')"
            class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {{ $t('nav.search') }}
          </NuxtLink>
          <NuxtLink
            :to="localePath({ path: '/', hash: '#pricing' })"
            class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {{ $t('pricing.title') }}
          </NuxtLink>
          <NuxtLink
            :to="localePath('/dashboard')"
            class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {{ $t('nav.dashboard') }}
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            class="hidden sm:inline-flex rounded-xl px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors focus-ring"
            @click="setLocale(otherLocale as 'en' | 'fr')"
          >
            {{ otherLocale === 'fr' ? 'FR' : 'EN' }}
          </button>
          <button
            type="button"
            class="rounded-xl p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors focus-ring"
            :aria-label="colorMode.value === 'dark' ? 'Light mode' : 'Dark mode'"
            @click="toggleTheme"
          >
            <svg v-if="colorMode.value === 'dark'" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" />
            </svg>
            <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          </button>
          <UiButton variant="ghost" size="sm" class="hidden sm:inline-flex !px-3">
            {{ $t('nav.signIn') }}
          </UiButton>
          <UiButton :to="localePath('/search')" size="sm" class="!rounded-xl">
            {{ $t('nav.getStarted') }}
          </UiButton>
        </div>
      </div>
    </div>
  </header>
</template>
