<template>
  <footer class="border-t border-slate-200/80 bg-white/80 py-12 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/80">
    <div class="container-shell grid gap-8 md:grid-cols-4">
      <div class="space-y-3">
        <p class="text-lg font-semibold">{{ $t('common.brand') }}</p>
        <p class="subtle-text text-sm">{{ $t('landing.footerTagline') }}</p>
      </div>
      <div class="space-y-3 text-sm">
        <p class="font-semibold">{{ $t('landing.footerProduct') }}</p>
        <p class="subtle-text">{{ $t('footer.booking') }}</p>
        <p class="subtle-text">{{ $t('footer.payments') }}</p>
        <p class="subtle-text">{{ $t('footer.api') }}</p>
      </div>
      <div class="space-y-3 text-sm">
        <p class="font-semibold">{{ $t('landing.footerCompany') }}</p>
        <p class="subtle-text">{{ $t('footer.about') }}</p>
        <p class="subtle-text">{{ $t('footer.careers') }}</p>
        <p class="subtle-text">{{ $t('footer.contact') }}</p>
      </div>
      <div class="space-y-3 text-sm">
        <p class="font-semibold">{{ $t('landing.footerLegal') }}</p>
        <p class="subtle-text">{{ $t('footer.terms') }}</p>
        <p class="subtle-text">{{ $t('footer.privacy') }}</p>
        <p class="subtle-text">{{ $t('footer.security') }}</p>
      </div>
    </div>
    <p class="mt-10 text-center text-xs text-slate-500 dark:text-slate-400">
      {{ new Date().getFullYear() }} {{ $t('common.brand') }} · {{ $t('landing.footerCopyright') }}
    </p>
  </footer>
</template>
