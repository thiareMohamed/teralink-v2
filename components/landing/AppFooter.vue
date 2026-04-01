<script setup lang="ts">
const { t } = useI18n();
const localePath = useAppLocalePath();
</script>

<template>
  <footer class="border-t border-border/60 py-10">
    <div class="app-shell grid gap-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
      <div>
        <p class="text-xl font-semibold tracking-tight">Teralink</p>
        <p class="mt-3 max-w-sm text-sm leading-7 text-slate-500 dark:text-slate-300">{{ t("footer.tagline") }}</p>
      </div>
      <div>
        <p class="font-semibold">{{ t("footer.product") }}</p>
        <div class="mt-4 space-y-3 text-sm text-slate-500 dark:text-slate-300">
          <NuxtLink :to="localePath('/services')">{{ t("nav.marketplace") }}</NuxtLink>
          <NuxtLink :to="localePath('/dashboard')">{{ t("nav.dashboard") }}</NuxtLink>
        </div>
      </div>
      <div>
        <p class="font-semibold">{{ t("footer.company") }}</p>
        <div class="mt-4 space-y-3 text-sm text-slate-500 dark:text-slate-300">
          <a href="#features">{{ t("nav.features") }}</a>
          <a href="#pricing">{{ t("nav.pricing") }}</a>
        </div>
      </div>
      <div>
        <p class="font-semibold">{{ t("footer.resources") }}</p>
        <div class="mt-4 space-y-3 text-sm text-slate-500 dark:text-slate-300">
          <a href="#">{{ t("footer.guides") }}</a>
          <a href="#">{{ t("footer.support") }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>
