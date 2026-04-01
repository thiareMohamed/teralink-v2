<template>
  <section id="pricing" class="py-24 bg-surface-50 dark:bg-surface-950">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white mb-4">
          {{ t('pricing.title') }}
          <span class="gradient-text"> {{ t('pricing.title2') }}</span>
        </h2>
        <p class="text-lg text-surface-500 dark:text-surface-400 mb-8">{{ t('pricing.subtitle') }}</p>

        <!-- Billing Toggle -->
        <div class="inline-flex items-center gap-3 bg-white dark:bg-surface-800 rounded-xl p-1 shadow-soft border border-surface-200 dark:border-surface-700">
          <button
            :class="['px-4 py-2 text-sm font-medium rounded-lg transition-all', !yearly ? 'bg-primary-500 text-white shadow-soft' : 'text-surface-500 hover:text-surface-700 dark:hover:text-surface-300']"
            @click="yearly = false"
          >
            {{ t('pricing.monthly') }}
          </button>
          <button
            :class="['px-4 py-2 text-sm font-medium rounded-lg transition-all', yearly ? 'bg-primary-500 text-white shadow-soft' : 'text-surface-500 hover:text-surface-700 dark:hover:text-surface-300']"
            @click="yearly = true"
          >
            {{ t('pricing.yearly') }}
            <span class="ml-1.5 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 text-xs px-1.5 py-0.5 rounded-full">{{ t('pricing.save') }}</span>
          </button>
        </div>
      </div>

      <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div
          v-for="plan in plans"
          :key="plan.key"
          :class="[
            'relative rounded-3xl p-8 transition-all duration-300',
            plan.featured
              ? 'bg-gradient-to-b from-primary-600 to-primary-700 text-white shadow-glow scale-105'
              : 'card hover:shadow-card-hover',
          ]"
        >
          <!-- Popular Badge -->
          <div v-if="plan.featured" class="absolute -top-4 left-1/2 -translate-x-1/2">
            <span class="bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-soft">
              ✨ {{ t('pricing.pro.badge') }}
            </span>
          </div>

          <div :class="['mb-2 text-sm font-semibold', plan.featured ? 'text-primary-200' : 'text-primary-600 dark:text-primary-400']">
            {{ plan.name }}
          </div>

          <div class="flex items-end gap-1 mb-2">
            <span :class="['text-5xl font-bold', plan.featured ? 'text-white' : 'text-surface-900 dark:text-white']">
              ${{ yearly ? Math.floor(Number(plan.price) * 0.8) : plan.price }}
            </span>
            <span :class="['mb-2 text-sm', plan.featured ? 'text-primary-200' : 'text-surface-500']">{{ plan.period }}</span>
          </div>

          <p :class="['text-sm mb-6', plan.featured ? 'text-primary-100' : 'text-surface-500 dark:text-surface-400']">
            {{ plan.desc }}
          </p>

          <UiButton
            :variant="plan.featured ? 'secondary' : 'primary'"
            size="md"
            :class="[plan.featured ? '!bg-white !text-primary-600 hover:!bg-primary-50' : '']"
            full
          >
            {{ plan.cta }}
          </UiButton>

          <div :class="['w-full h-px my-6', plan.featured ? 'bg-primary-500' : 'bg-surface-100 dark:bg-surface-700']" />

          <ul class="space-y-3">
            <li v-for="feature in plan.features" :key="feature" class="flex items-start gap-3">
              <svg :class="['w-5 h-5 shrink-0 mt-0.5', plan.featured ? 'text-primary-200' : 'text-green-500']" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              <span :class="['text-sm', plan.featured ? 'text-primary-100' : 'text-surface-600 dark:text-surface-400']">{{ feature }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
const yearly = ref(false)

const plans = computed(() => [
  {
    key: 'starter',
    name: t('pricing.starter.name'),
    price: t('pricing.starter.price'),
    period: t('pricing.starter.period'),
    desc: t('pricing.starter.desc'),
    cta: t('pricing.starter.cta'),
    features: t('pricing.starter.features') as unknown as string[],
    featured: false,
  },
  {
    key: 'pro',
    name: t('pricing.pro.name'),
    price: t('pricing.pro.price'),
    period: t('pricing.pro.period'),
    desc: t('pricing.pro.desc'),
    cta: t('pricing.pro.cta'),
    features: t('pricing.pro.features') as unknown as string[],
    featured: true,
  },
  {
    key: 'enterprise',
    name: t('pricing.enterprise.name'),
    price: t('pricing.enterprise.price'),
    period: t('pricing.enterprise.period'),
    desc: t('pricing.enterprise.desc'),
    cta: t('pricing.enterprise.cta'),
    features: t('pricing.enterprise.features') as unknown as string[],
    featured: false,
  },
])
</script>
