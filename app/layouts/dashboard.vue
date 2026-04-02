<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950">
    <div class="grid min-h-screen lg:grid-cols-[270px_1fr]">
      <aside
        class="glass sticky top-0 z-20 flex h-screen flex-col border-r border-slate-200/70 px-4 py-6 dark:border-slate-800"
      >
        <div class="flex items-center justify-between">
          <NuxtLink to="/" class="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            {{ t('common.brand') }}
          </NuxtLink>
          <button
            class="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 lg:hidden"
            @click="collapsed = !collapsed"
          >
            <Menu class="h-4 w-4" />
          </button>
        </div>

        <nav class="mt-8 space-y-2" :class="collapsed ? 'hidden lg:block' : 'block'">
          <NuxtLink
            v-for="item in links"
            :key="item.to"
            :to="item.to"
            class="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition"
            :class="
              route.path === item.to
                ? 'bg-brand-gradient text-white shadow-premium'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-slate-100'
            "
          >
            <component :is="item.icon" class="h-4 w-4" />
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="mt-auto rounded-2xl border border-brand-100 bg-brand-50 p-4 text-sm dark:border-brand-500/30 dark:bg-brand-500/10">
          <p class="font-semibold text-brand-700 dark:text-brand-300">Teralink Pro</p>
          <p class="mt-1 text-brand-800/80 dark:text-brand-200/80">{{ t('dashboard.proHint') }}</p>
          <BaseButton variant="ghost" size="sm" class="mt-3 w-full !border-brand-200 !text-brand-700 dark:!border-brand-500/30 dark:!text-brand-200">
            {{ t('dashboard.upgrade') }}
          </BaseButton>
        </div>
      </aside>

      <div class="min-w-0">
        <header
          class="sticky top-0 z-10 border-b border-slate-200/70 bg-white/85 px-4 py-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80 sm:px-6"
        >
          <div class="flex flex-wrap items-center gap-3">
            <BaseInput
              class="max-w-xl flex-1"
              :model-value="''"
              :placeholder="t('dashboard.search')"
            >
              <template #icon>
                <Search class="h-4 w-4 text-slate-400" />
              </template>
            </BaseInput>
            <LanguageSwitch />
            <ModeToggle />
            <BaseAvatar initials="SM" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80" />
          </div>
        </header>

        <main class="container-shell py-8">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CalendarDays, LayoutDashboard, Menu, Search, Settings2 } from 'lucide-vue-next'

const route = useRoute()
const { t } = useI18n()
const collapsed = ref(false)

const links = computed(() => [
  { label: t('dashboard.overview'), to: '/dashboard', icon: LayoutDashboard },
  { label: t('dashboard.reservations'), to: '/dashboard/reservations', icon: Settings2 },
  { label: t('dashboard.services'), to: '/dashboard/services', icon: Settings2 },
  { label: t('dashboard.calendar'), to: '/dashboard/calendar', icon: CalendarDays }
])
</script>
