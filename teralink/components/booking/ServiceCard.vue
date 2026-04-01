<template>
  <NuxtLink :to="`/service/${service.id}`" class="group block">
    <div class="card-hover overflow-hidden h-full flex flex-col">
      <!-- Image -->
      <div class="relative overflow-hidden h-52 bg-surface-100 dark:bg-surface-700 shrink-0">
        <div
          :class="['absolute inset-0 transition-transform duration-500 group-hover:scale-105', service.bgColor || 'bg-gradient-to-br from-primary-400 to-violet-600']"
        />
        <!-- Emoji overlay -->
        <div class="absolute inset-0 flex items-center justify-center">
          <span class="text-6xl opacity-80 group-hover:scale-110 transition-transform duration-300">{{ service.emoji }}</span>
        </div>
        <!-- Top Badges -->
        <div class="absolute top-3 left-3 flex gap-2">
          <UiBadge :status="service.status as any" :dot="true">{{ statusLabel(service.status) }}</UiBadge>
        </div>
        <!-- Price -->
        <div class="absolute top-3 right-3 bg-white/90 dark:bg-surface-900/90 backdrop-blur-sm rounded-xl px-2.5 py-1">
          <span class="font-bold text-sm text-surface-900 dark:text-white">${{ service.price }}</span>
          <span class="text-xs text-surface-500">{{ service.priceUnit }}</span>
        </div>
      </div>

      <!-- Content -->
      <div class="p-5 flex flex-col flex-1">
        <div class="flex items-start justify-between gap-2 mb-1">
          <h3 class="font-semibold text-surface-900 dark:text-white line-clamp-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {{ service.name }}
          </h3>
        </div>

        <div class="flex items-center gap-1.5 text-surface-400 text-xs mb-3">
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span class="truncate">{{ service.location }}</span>
        </div>

        <UiRating :value="service.rating" :count="service.reviewCount" class="mb-4" />

        <div class="mt-auto">
          <UiButton variant="primary" size="sm" full class="group-hover:shadow-glow transition-shadow duration-300">
            {{ t('search.book_now') }}
          </UiButton>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Service } from '~/composables/useServices'

defineProps<{ service: Service }>()

const { t } = useI18n()

function statusLabel(status: string) {
  const map: Record<string, string> = {
    confirmed: 'Available',
    pending: 'Limited',
    cancelled: 'Unavailable',
  }
  return map[status] ?? status
}
</script>
