<script setup lang="ts">
const { t } = useI18n()

const plans = computed(() => [
  {
    name: t('pricing.starter'),
    price: '$39',
    description: t('pricing.starterDesc'),
    features: [t('pricing.f1'), t('pricing.f2'), t('pricing.f3')],
    highlighted: false
  },
  {
    name: t('pricing.growth'),
    price: '$89',
    description: t('pricing.growthDesc'),
    features: [t('pricing.f4'), t('pricing.f5'), t('pricing.f6')],
    highlighted: true
  },
  {
    name: t('pricing.scale'),
    price: '$189',
    description: t('pricing.scaleDesc'),
    features: [t('pricing.f7'), t('pricing.f8'), t('pricing.f9')],
    highlighted: false
  }
])
</script>

<template>
  <section id="pricing" class="container-shell py-20">
    <div class="mb-10 text-center">
      <p class="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">{{ t('sections.pricing') }}</p>
      <h2 class="mt-3 text-3xl font-bold sm:text-4xl">{{ t('landing.pricingTitle') }}</h2>
    </div>

    <div class="grid gap-6 lg:grid-cols-3">
      <BaseCard
        v-for="plan in plans"
        :key="plan.name"
        class="h-full"
        :class="plan.highlighted ? 'border-brand-300 dark:border-brand-500/40' : ''"
      >
        <div class="space-y-6 p-6">
          <div>
            <h3 class="text-xl font-semibold">{{ plan.name }}</h3>
            <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">{{ plan.description }}</p>
          </div>
          <div class="flex items-end gap-2">
            <span class="text-4xl font-bold">{{ plan.price }}</span>
            <span class="pb-1 text-sm text-slate-500 dark:text-slate-400">{{ t('pricing.perMonth') }}</span>
          </div>
          <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li v-for="feature in plan.features" :key="feature">• {{ feature }}</li>
          </ul>
          <BaseButton :variant="plan.highlighted ? 'primary' : 'secondary'" class="w-full">
            {{ t('pricing.cta') }}
          </BaseButton>
        </div>
      </BaseCard>
    </div>
  </section>
</template>
