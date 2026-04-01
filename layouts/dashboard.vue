<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const mobileLinks = computed(() => [
  { to: localePath('/dashboard'), label: t('dashboard.overview'), exact: true },
  { to: localePath('/dashboard/reservations'), label: t('dashboard.reservations') },
  { to: localePath('/dashboard/services'), label: t('dashboard.services') },
  { to: localePath('/dashboard/calendar'), label: t('dashboard.calendar') },
])
const route = useRoute()
function dashActive(path: string, exact?: boolean) {
  const base = path.replace(/\/$/, '')
  if (exact) return route.path === base || route.path === `${base}/`
  return route.path === base || route.path.startsWith(`${base}/`)
}
</script>

<template>
  <div class="min-h-screen bg-surface-light dark:bg-surface-dark flex">
    <DashboardSidebar />
    <div class="flex-1 flex flex-col min-w-0">
      <DashboardTopbar />
      <nav
        class="lg:hidden flex gap-1 overflow-x-auto px-4 py-2 border-b border-slate-200/70 dark:border-slate-800 bg-white/60 dark:bg-slate-950/40 backdrop-blur-sm scrollbar-hide"
      >
        <NuxtLink
          v-for="l in mobileLinks"
          :key="l.to"
          :to="l.to"
          :class="[
            'shrink-0 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors',
            dashActive(l.to, l.exact)
              ? 'bg-indigo-600 text-white'
              : 'text-slate-600 dark:text-slate-400 bg-slate-100/80 dark:bg-slate-800/80',
          ]"
        >
          {{ l.label }}
        </NuxtLink>
      </nav>
      <main class="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
        <slot />
      </main>
    </div>
  </div>
</template>
