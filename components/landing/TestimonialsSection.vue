<script setup lang="ts">
const { t } = useI18n();
const { testimonials } = useTeralinkData();
</script>

<template>
  <section class="app-shell py-14 sm:py-18">
    <div class="mb-10 max-w-2xl">
      <span class="section-label">{{ t("testimonials.label") }}</span>
      <h2 class="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">{{ t("testimonials.title") }}</h2>
    </div>
    <div class="grid gap-5 xl:grid-cols-3">
      <BaseCard v-for="item in testimonials" :key="item.name" :hoverable="true">
        <p class="text-base leading-8 text-slate-600 dark:text-slate-200">“{{ t(item.quoteKey) }}”</p>
        <div class="mt-6 flex items-center gap-4">
          <BaseAvatar :src="item.avatar" :alt="item.name" />
          <div>
            <p class="font-semibold tracking-tight">{{ item.name }}</p>
            <p class="text-sm text-slate-500 dark:text-slate-300">{{ t(item.roleKey) }}</p>
          </div>
        </div>
      </BaseCard>
    </div>
  </section>
</template>
