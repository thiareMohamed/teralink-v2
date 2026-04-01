<script setup lang="ts">
import { BarChart3, SearchCheck, Zap } from "lucide-vue-next";

const { t } = useI18n();
const items = [
  { icon: SearchCheck, title: "features.cards.discovery.title", copy: "features.cards.discovery.copy" },
  { icon: Zap, title: "features.cards.automation.title", copy: "features.cards.automation.copy" },
  { icon: BarChart3, title: "features.cards.insight.title", copy: "features.cards.insight.copy" }
];
</script>

<template>
  <section id="features" class="app-shell py-14 sm:py-18">
    <div class="mb-10 max-w-3xl">
      <span class="section-label">{{ t("features.label") }}</span>
      <h2 class="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{{ t("features.title") }}</h2>
      <p class="subheadline mt-4">{{ t("features.copy") }}</p>
    </div>
    <div class="grid gap-5 lg:grid-cols-3">
      <BaseCard v-for="item in items" :key="item.title" :hoverable="true">
        <div class="flex h-14 w-14 items-center justify-center rounded-3xl bg-primary-500/10 text-primary-600 dark:bg-primary-500/20 dark:text-primary-300">
          <component :is="item.icon" class="h-6 w-6" />
        </div>
        <h3 class="mt-6 text-xl font-semibold tracking-tight">{{ t(item.title) }}</h3>
        <p class="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-300">{{ t(item.copy) }}</p>
      </BaseCard>
    </div>
  </section>
</template>
