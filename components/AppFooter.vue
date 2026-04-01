<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
  <footer class="border-t border-slate-200/60 dark:border-slate-800 bg-white/50 dark:bg-slate-950/40">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
      <div class="grid gap-10 md:grid-cols-4">
        <div class="md:col-span-2">
          <div class="flex items-center gap-2 font-semibold text-slate-900 dark:text-white text-lg">
            <span class="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white text-sm">
              T
            </span>
            Teralink
          </div>
          <p class="mt-4 text-slate-600 dark:text-slate-400 max-w-md text-sm leading-relaxed">
            {{ $t('footer.tagline') }}
          </p>
        </div>
        <div>
          <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
            {{ $t('footer.product') }}
          </h3>
          <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li><NuxtLink :to="localePath('/search')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{{ $t('nav.search') }}</NuxtLink></li>
            <li><NuxtLink :to="localePath('/service/aurora-pitch')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{{ $t('footer.demoListing') }}</NuxtLink></li>
          </ul>
        </div>
        <div>
          <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
            {{ $t('footer.company') }}
          </h3>
          <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li><a href="#" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{{ $t('footer.careers') }}</a></li>
            <li><a href="#" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{{ $t('footer.contact') }}</a></li>
            <li><a href="#" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{{ $t('footer.privacy') }}</a></li>
            <li><a href="#" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{{ $t('footer.terms') }}</a></li>
          </ul>
        </div>
      </div>
      <div class="mt-12 pt-8 border-t border-slate-200/60 dark:border-slate-800 flex flex-col sm:flex-row justify-between gap-4 text-sm text-slate-500 dark:text-slate-500">
        <p>© {{ new Date().getFullYear() }} Teralink. {{ $t('footer.rights') }}</p>
        <p class="text-slate-400">{{ $t('footer.legal') }}</p>
      </div>
    </div>
  </footer>
</template>
