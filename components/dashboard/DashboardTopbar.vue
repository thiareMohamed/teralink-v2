<script setup lang="ts">
const q = ref('')
const { locale, locales, setLocale } = useI18n()
const otherLocale = computed(() => {
  const list = locales.value as { code: string }[]
  return list.find((l) => l.code !== locale.value)?.code ?? 'en'
})
</script>

<template>
  <header
    class="h-16 shrink-0 flex items-center gap-4 px-4 sm:px-6 border-b border-slate-200/70 dark:border-slate-800 bg-white/70 dark:bg-slate-950/40 backdrop-blur-xl"
  >
    <div class="flex-1 max-w-xl">
      <div class="relative">
        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </span>
        <input
          v-model="q"
          type="search"
          :placeholder="$t('dashboard.searchPlaceholder')"
          class="w-full rounded-2xl border border-slate-200/90 dark:border-slate-700 bg-white/90 dark:bg-slate-900/50 pl-10 pr-4 py-2 text-sm focus-ring focus:border-indigo-400 focus:shadow-glow transition-all"
        />
      </div>
    </div>
    <button
      type="button"
      class="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-ring"
      @click="setLocale(otherLocale as 'en' | 'fr')"
    >
      {{ otherLocale === 'fr' ? 'FR' : 'EN' }}
    </button>
    <UiDropdown>
      <template #trigger>
        <button
          type="button"
          class="flex items-center gap-2 rounded-2xl pl-1 pr-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-ring"
        >
          <UiAvatar name="Alex Morgan" size="sm" />
          <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </template>
      <template #default="{ close }">
        <button
          type="button"
          class="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80"
          @click="close"
        >
          {{ $t('nav.signIn') }}
        </button>
        <button
          type="button"
          class="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/80"
          @click="close"
        >
          {{ $t('footer.contact') }}
        </button>
      </template>
    </UiDropdown>
  </header>
</template>
