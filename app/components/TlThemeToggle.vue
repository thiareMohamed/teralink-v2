<script setup lang="ts">
const { isDark, toggleTheme } = useTheme()
const { t } = useI18n()
</script>

<template>
  <button
    class="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-soft transition hover:-translate-y-0.5 hover:bg-white dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
    type="button"
    @click="toggleTheme"
  >
    <span
      aria-hidden="true"
      class="h-2 w-2 rounded-full"
      :class="isDark ? 'bg-indigo-300' : 'bg-amber-400'"
    />
    {{ isDark ? t('common.dark') : t('common.light') }}
  </button>
</template>
