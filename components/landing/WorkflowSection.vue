<script setup lang="ts">
const { t } = useI18n();
const { workflowSteps } = useTeralinkData();
</script>

<template>
  <section class="app-shell py-14 sm:py-18">
    <div class="mb-10 max-w-2xl">
      <span class="section-label">{{ t("workflow.label") }}</span>
      <h2 class="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{{ t("workflow.title") }}</h2>
    </div>
    <div class="grid gap-5 lg:grid-cols-3">
      <BaseCard v-for="step in workflowSteps" :key="step.step" :hoverable="true">
        <p class="text-sm font-semibold tracking-[0.2em] text-primary-600 dark:text-primary-300">{{ step.step }}</p>
        <h3 class="mt-5 text-xl font-semibold tracking-tight">{{ t(step.titleKey) }}</h3>
        <p class="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-300">{{ t(step.copyKey) }}</p>
      </BaseCard>
    </div>
  </section>
</template>
