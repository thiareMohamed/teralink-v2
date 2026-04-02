<template>
  <section id="testimonials" class="container-shell py-20">
    <div class="mb-10 flex items-end justify-between gap-4">
      <div>
        <p class="text-sm font-semibold uppercase tracking-[0.18em] text-brand-500">
          {{ t('sections.testimonials') }}
        </p>
        <h2 class="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
          {{ t('landing.testimonialsTitle') }}
        </h2>
      </div>
      <BaseButton variant="ghost" size="sm">{{ t('common.viewAll') }}</BaseButton>
    </div>

    <div class="grid gap-6 md:grid-cols-2">
      <BaseCard>
        <p class="subtle-text">
          {{ t('landing.testimonial1Text') }}
        </p>
        <div class="mt-5 flex items-center gap-3">
          <BaseAvatar initials="HB" src="https://i.pravatar.cc/100?img=31" />
          <div>
            <p class="font-semibold">{{ t('landing.testimonial1Author') }}</p>
            <p class="text-sm text-slate-500 dark:text-slate-400">{{ t('landing.testimonial1Role') }}</p>
          </div>
        </div>
      </BaseCard>
      <BaseCard>
        <p class="subtle-text">
          {{ t('landing.testimonial2Text') }}
        </p>
        <div class="mt-5 flex items-center gap-3">
          <BaseAvatar initials="LR" src="https://i.pravatar.cc/100?img=48" />
          <div>
            <p class="font-semibold">{{ t('landing.testimonial2Author') }}</p>
            <p class="text-sm text-slate-500 dark:text-slate-400">{{ t('landing.testimonial2Role') }}</p>
          </div>
        </div>
      </BaseCard>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
</script>
