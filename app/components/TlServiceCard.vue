<script setup lang="ts">
import type { ServiceItem } from '~/types/teralink'

defineProps<{
  service: ServiceItem
}>()
</script>

<template>
  <NuxtLink :to="`/services/${service.id}`" class="group block">
    <TlImageCard
      :src="service.image"
      :alt="service.name"
      :title="service.name"
      :subtitle="service.type"
      :location="service.location"
      :price="service.price"
    >
      <div class="mt-4 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
        <div class="flex items-center gap-1">
          <span class="text-amber-500">★</span>
          <span class="font-medium text-slate-700 dark:text-slate-200">{{ service.rating }}</span>
          <span>({{ service.reviews }})</span>
        </div>
        <span class="text-xs font-medium text-indigo-600 dark:text-indigo-300 group-hover:underline">View details</span>
      </div>
    </TlImageCard>
  </NuxtLink>
</template>
