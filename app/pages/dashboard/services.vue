<script setup lang="ts">
import { serviceItems } from '~/data/content'
import { useI18n } from '~/composables/useI18n'

definePageMeta({
  layout: 'dashboard'
})

const { t } = useI18n()
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">{{ t('dashboard.services') }}</p>
        <h1 class="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">
          {{ t('dashboard.serviceManagement') }}
        </h1>
      </div>
      <TlButton variant="primary">
        {{ t('dashboard.createService') }}
      </TlButton>
    </header>

    <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      <TlServiceCard
        v-for="service in serviceItems"
        :key="service.id"
        :service="service"
      />
    </div>
  </section>
</template>
