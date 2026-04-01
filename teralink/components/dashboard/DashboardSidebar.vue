<template>
  <!-- Mobile overlay -->
  <Transition name="fade">
    <div
      v-if="!collapsed && isMobile"
      class="fixed inset-0 bg-surface-900/50 z-30 lg:hidden"
      @click="$emit('toggle')"
    />
  </Transition>

  <!-- Sidebar -->
  <aside
    :class="[
      'fixed top-0 left-0 bottom-0 z-40 flex flex-col bg-white dark:bg-surface-900 border-r border-surface-200 dark:border-surface-800 transition-all duration-300',
      collapsed ? '-translate-x-full lg:translate-x-0 lg:w-20' : 'translate-x-0 w-64',
    ]"
  >
    <!-- Logo Area -->
    <div class="flex items-center h-16 px-4 border-b border-surface-100 dark:border-surface-800 shrink-0">
      <NuxtLink to="/" class="flex items-center gap-2.5 min-w-0">
        <div class="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0">
          <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <span v-if="!collapsed" class="font-bold text-lg tracking-tight text-surface-900 dark:text-white truncate">
          Tera<span class="gradient-text">link</span>
        </span>
      </NuxtLink>
    </div>

    <!-- Nav Items -->
    <nav class="flex-1 overflow-y-auto py-4 px-3 scrollbar-thin">
      <div v-for="group in navGroups" :key="group.label" class="mb-6">
        <p v-if="!collapsed" class="text-xs font-semibold text-surface-400 dark:text-surface-600 uppercase tracking-wider px-3 mb-2">
          {{ group.label }}
        </p>
        <div class="space-y-1">
          <NuxtLink
            v-for="item in group.items"
            :key="item.to"
            :to="item.to"
            :class="[
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group',
              collapsed ? 'justify-center' : '',
            ]"
            active-class="bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-400 shadow-soft"
            :exact-active-class="'bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-400'"
            inactive-class="text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 hover:text-surface-900 dark:hover:text-surface-100"
          >
            <span v-html="item.icon" class="w-5 h-5 shrink-0" />
            <span v-if="!collapsed" class="truncate">{{ item.label }}</span>
            <span v-if="!collapsed && item.badge" class="ml-auto badge bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300">
              {{ item.badge }}
            </span>
          </NuxtLink>
        </div>
      </div>
    </nav>

    <!-- Bottom: User Profile -->
    <div class="border-t border-surface-100 dark:border-surface-800 p-3 shrink-0">
      <div :class="['flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 cursor-pointer transition-colors', collapsed ? 'justify-center' : '']">
        <UiAvatar name="Demo User" size="sm" />
        <div v-if="!collapsed" class="flex-1 min-w-0">
          <p class="text-sm font-medium text-surface-900 dark:text-white truncate">Demo User</p>
          <p class="text-xs text-surface-400 truncate">demo@teralink.io</p>
        </div>
        <svg v-if="!collapsed" class="w-4 h-4 text-surface-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
        </svg>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
const props = defineProps<{ collapsed: boolean }>()
defineEmits(['toggle'])

const { t } = useI18n()
const { width } = useWindowSize()
const isMobile = computed(() => width.value < 1024)

const navGroups = computed(() => [
  {
    label: 'Main',
    items: [
      {
        label: t('dashboard.overview'),
        to: '/dashboard',
        icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" /></svg>',
      },
      {
        label: t('dashboard.reservations'),
        to: '/dashboard/reservations',
        icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>',
        badge: '12',
      },
      {
        label: t('dashboard.services'),
        to: '/dashboard/services',
        icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>',
      },
      {
        label: t('dashboard.calendar'),
        to: '/dashboard/calendar',
        icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>',
      },
    ],
  },
  {
    label: 'Account',
    items: [
      {
        label: t('nav.settings'),
        to: '/dashboard/settings',
        icon: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>',
      },
    ],
  },
])
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
