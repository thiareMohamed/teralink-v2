<script setup lang="ts">
const { t, landing } = useI18n()
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
    <header class="sticky top-0 z-30 border-b border-white/40 bg-white/75 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/70">
      <div class="tl-container flex h-16 items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-2 text-sm font-semibold">
          <span
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-sm font-black text-white shadow-brand"
          >
            T
          </span>
          <span class="text-base tracking-tight">Teralink</span>
        </NuxtLink>

        <nav class="hidden items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
          <NuxtLink to="/discover" class="hover:text-brand-600 dark:hover:text-brand-300">{{ landing.nav.discover }}</NuxtLink>
          <NuxtLink to="/dashboard" class="hover:text-brand-600 dark:hover:text-brand-300">{{ landing.nav.dashboard }}</NuxtLink>
          <a href="#pricing" class="hover:text-brand-600 dark:hover:text-brand-300">{{ landing.nav.pricing }}</a>
        </nav>

        <div class="flex items-center gap-3">
          <TlLanguageSwitcher />
          <TlThemeToggle />
          <TlButton variant="ghost" class="hidden md:inline-flex">{{ landing.nav.signIn }}</TlButton>
          <TlButton size="sm">{{ landing.nav.getStarted }}</TlButton>
        </div>
      </div>
    </header>

    <main>
      <slot />
    </main>

    <footer class="mt-20 border-t border-slate-200/80 bg-white/80 py-12 dark:border-slate-800 dark:bg-slate-950">
      <div class="tl-container grid gap-8 md:grid-cols-4">
        <div>
          <p class="text-lg font-bold tracking-tight">Teralink</p>
          <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">Premium reservation platform for modern operators.</p>
        </div>
        <div>
          <p class="text-sm font-semibold">{{ landing.footer.product }}</p>
          <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li>{{ t('dashboard.overview') }}</li>
            <li>{{ t('dashboard.services') }}</li>
            <li>{{ t('dashboard.calendar') }}</li>
          </ul>
        </div>
        <div>
          <p class="text-sm font-semibold">{{ landing.footer.company }}</p>
          <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li>About</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <p class="text-sm font-semibold">{{ landing.footer.legal }}</p>
          <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li>Terms</li>
            <li>Privacy</li>
            <li>Security</li>
          </ul>
        </div>
      </div>
      <div class="tl-container mt-8 text-xs text-slate-500 dark:text-slate-500">© {{ new Date().getFullYear() }} Teralink. {{ landing.footer.rights }}</div>
    </footer>
  </div>
</template>
