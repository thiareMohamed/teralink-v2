<script setup lang="ts">
import { Check } from "lucide-vue-next";

const { t } = useI18n();
const localePath = useAppLocalePath();
const { pricingPlans } = useTeralinkData();
</script>

<template>
  <section id="pricing" class="app-shell py-14 sm:py-18">
    <div class="mb-10 max-w-2xl">
      <span class="section-label">{{ t("pricing.label") }}</span>
      <h2 class="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{{ t("pricing.title") }}</h2>
    </div>
    <div class="grid gap-5 xl:grid-cols-3">
      <BaseCard
        v-for="plan in pricingPlans"
        :key="plan.name"
        :hoverable="true"
        :class="plan.featured ? 'relative overflow-hidden border-primary-400/30 bg-gradient-to-b from-primary-500/10 via-surface/90 to-surface/90 shadow-glow' : ''"
      >
        <div v-if="plan.featured" class="absolute inset-x-0 top-0 h-1 bg-button-gradient" />
        <p class="text-sm font-semibold text-slate-500 dark:text-slate-300">{{ plan.name }}</p>
        <div class="mt-4 flex items-end gap-1">
          <span class="text-4xl font-semibold tracking-tight">{{ plan.price }}</span>
          <span class="pb-1 text-sm text-slate-500 dark:text-slate-300">{{ t("common.perMonth") }}</span>
        </div>
        <p class="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-300">{{ t(plan.descriptionKey) }}</p>
        <div class="mt-6 space-y-3">
          <div v-for="feature in plan.featuresKey" :key="feature" class="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
            <div class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500/10 text-primary-600 dark:bg-primary-500/20 dark:text-primary-300">
              <Check class="h-4 w-4" />
            </div>
            {{ t(feature) }}
          </div>
        </div>
        <BaseButton :to="localePath('/dashboard')" :variant="plan.featured ? 'primary' : 'secondary'" class="mt-8" block>
          {{ t("common.getStarted") }}
        </BaseButton>
      </BaseCard>
    </div>
  </section>
</template>
