<script setup lang="ts">
const route = useRoute()
const localePath = useLocalePath()
const collapsed = ref(false)

const { t } = useI18n()

const links = computed(() => [
  { to: localePath('/dashboard'), label: t('dashboard.overview'), icon: 'home', exact: true },
  { to: localePath('/dashboard/reservations'), label: t('dashboard.reservations'), icon: 'table' },
  { to: localePath('/dashboard/services'), label: t('dashboard.services'), icon: 'grid' },
  { to: localePath('/dashboard/calendar'), label: t('dashboard.calendar'), icon: 'cal' },
])

function isActive(path: string, exact?: boolean) {
  const base = path.replace(/\/$/, '')
  if (exact) {
    return route.path === base || route.path === `${base}/`
  }
  return route.path === base || route.path.startsWith(`${base}/`)
}
</script>

<template>
  <aside
    :class="[
      'hidden lg:flex flex-col border-r border-slate-200/70 dark:border-slate-800 bg-white/80 dark:bg-slate-950/50 backdrop-blur-xl transition-all duration-300',
      collapsed ? 'w-[4.5rem]' : 'w-60',
    ]"
  >
    <div class="h-16 flex items-center px-4 border-b border-slate-200/60 dark:border-slate-800">
      <NuxtLink :to="localePath('/')" class="flex items-center gap-2 min-w-0">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white text-sm">
          T
        </span>
        <span
          v-if="!collapsed"
          class="font-semibold text-slate-900 dark:text-white truncate"
        >
          Teralink
        </span>
      </NuxtLink>
      <button
        type="button"
        class="ml-auto rounded-xl p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 focus-ring"
        @click="collapsed = !collapsed"
      >
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            v-if="collapsed"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M13 5l7 7-7 7M5 5l7 7-7 7"
          />
          <path
            v-else
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
          />
        </svg>
      </button>
    </div>
    <nav class="flex-1 p-3 space-y-1">
      <NuxtLink
        v-for="l in links"
        :key="l.to"
        :to="l.to"
        :class="[
          'flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
          isActive(l.to, l.exact)
            ? 'bg-gradient-to-r from-indigo-600/10 to-blue-600/10 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500/20'
            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/60',
        ]"
      >
        <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          <svg v-if="l.icon === 'home'" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <svg v-else-if="l.icon === 'table'" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <svg v-else-if="l.icon === 'grid'" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
          <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </span>
        <span v-if="!collapsed" class="truncate">{{ l.label }}</span>
      </NuxtLink>
    </nav>
    <div class="p-3 border-t border-slate-200/60 dark:border-slate-800">
      <NuxtLink
        :to="localePath('/')"
        class="flex items-center gap-2 rounded-2xl px-3 py-2 text-sm text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
      >
        <span v-if="!collapsed">← {{ $t('nav.home') }}</span>
        <span v-else>←</span>
      </NuxtLink>
    </div>
  </aside>
</template>
