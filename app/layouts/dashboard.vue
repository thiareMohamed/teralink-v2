<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()

const nav = computed(() => [
  { label: t('dashboard.overview'), to: '/dashboard' },
  { label: t('dashboard.reservations'), to: '/dashboard/reservations' },
  { label: t('dashboard.services'), to: '/dashboard/services' },
  { label: t('dashboard.calendar'), to: '/dashboard/calendar' }
])

const sidebarOpen = ref(true)
const topbarSearch = ref('')
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
    <div class="mx-auto flex max-w-[1600px]">
      <aside
        class="sticky top-0 h-screen shrink-0 border-r border-slate-200/70 bg-white/80 p-4 backdrop-blur-xl transition-all duration-300 dark:border-slate-800 dark:bg-slate-900/70"
        :class="sidebarOpen ? 'w-72' : 'w-24'"
      >
        <div class="flex items-center justify-between">
          <NuxtLink to="/" class="rounded-2xl bg-brand-gradient px-3 py-2 text-sm font-bold text-white">
            TL
          </NuxtLink>
          <button
            class="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
            @click="sidebarOpen = !sidebarOpen"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <nav class="mt-8 space-y-2">
          <NuxtLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            class="flex items-center rounded-2xl px-3 py-2 text-sm font-medium transition"
            :class="
              route.path === item.to
                ? 'bg-brand-gradient text-white shadow-lg shadow-indigo-500/30'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            "
          >
            <span v-if="sidebarOpen">{{ item.label }}</span>
            <span v-else>{{ item.label.slice(0, 1) }}</span>
          </NuxtLink>
        </nav>
      </aside>

      <div class="flex min-h-screen flex-1 flex-col">
        <header
          class="sticky top-0 z-20 border-b border-slate-200/60 bg-white/75 px-4 py-3 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70 md:px-8"
        >
          <div class="flex flex-wrap items-center justify-between gap-3">
            <TlInput v-model="topbarSearch" :placeholder="t('dashboard.searchPlaceholder')" class="max-w-lg" />
            <div class="flex items-center gap-2">
              <TlLanguageSwitcher />
              <TlThemeToggle />
              <TlAvatar name="Admin Team" src="https://i.pravatar.cc/80?img=15" />
            </div>
          </div>
        </header>

        <main class="flex-1 px-4 py-6 md:px-8">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>
