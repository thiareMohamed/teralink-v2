<script setup lang="ts">
import { Hotel, Scissors, Trophy } from "lucide-vue-next";

const { t } = useI18n();
const { serviceCategories } = useTeralinkData();
const icons = { Trophy, Hotel, Scissors };
</script>

<template>
  <section class="app-shell py-14 sm:py-18">
    <div class="mb-10 max-w-2xl">
      <span class="section-label">{{ t("useCases.label") }}</span>
      <h2 class="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{{ t("useCases.title") }}</h2>
    </div>
    <div class="grid gap-5 lg:grid-cols-3">
      <BaseCard v-for="item in serviceCategories" :key="item.titleKey" :hoverable="true">
        <div class="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-300">
          <component :is="icons[item.icon as keyof typeof icons]" class="h-6 w-6" />
        </div>
        <h3 class="mt-6 text-xl font-semibold tracking-tight">{{ t(item.titleKey) }}</h3>
        <p class="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-300">{{ t(item.copyKey) }}</p>
      </BaseCard>
    </div>
  </section>
</template>
