<script setup lang="ts">
import { MapPin, Star } from 'lucide-vue-next'
import { useLocalePath } from '#imports'
import type { ServiceItem } from '~/data/mock'

defineProps<{
  service: ServiceItem
}>()

const localePath = useLocalePath()
</script>

<template>
  <NuxtLink :to="localePath(`/services/${service.id}`)" class="group block">
    <BaseCard class="overflow-hidden p-0">
      <div class="aspect-[16/10] overflow-hidden">
        <img
          :src="service.cover"
          :alt="service.name"
          class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div class="space-y-3 p-5">
        <div class="flex items-start justify-between gap-3">
          <h3 class="text-lg font-semibold">{{ service.name }}</h3>
          <div class="flex items-center gap-1 text-sm font-semibold text-amber-500">
            <Star class="h-4 w-4 fill-current" />
            {{ service.rating }}
          </div>
        </div>
        <div class="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
          <MapPin class="h-4 w-4" />
          {{ service.location }}
        </div>
        <div class="flex items-center justify-between">
          <p class="text-sm text-slate-500 dark:text-slate-300">{{ service.reviews }} {{ $t('detailsPage.reviews') }}</p>
          <p class="text-base font-semibold">{{ service.price }}</p>
        </div>
      </div>
    </BaseCard>
  </NuxtLink>
</template>
