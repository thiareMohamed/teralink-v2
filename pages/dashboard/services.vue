<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })
const localePath = useLocalePath()
const { listings } = useListings()
</script>

<template>
  <div>
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div>
        <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {{ $t('dashboard.servicesMgmt.title') }}
        </h1>
        <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {{ $t('dashboard.servicesMgmt.active') }}: {{ listings.length }}
        </p>
      </div>
      <UiButton variant="secondary">{{ $t('dashboard.servicesMgmt.add') }}</UiButton>
    </div>
    <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
      <UiCard v-for="l in listings" :key="l.id" hover class="!p-0 overflow-hidden group">
        <div class="aspect-[16/10] overflow-hidden">
          <img
            :src="l.image"
            :alt="l.name"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div class="p-5">
          <h2 class="font-semibold text-slate-900 dark:text-white">{{ l.name }}</h2>
          <p class="text-sm text-slate-500 mt-1">{{ l.location }}</p>
          <div class="mt-4 flex justify-between items-center">
            <span class="text-sm font-bold text-slate-900 dark:text-white">{{ l.currency }}{{ l.price }}</span>
            <UiButton :to="localePath(`/service/${l.slug}`)" size="sm" variant="ghost">{{ $t('dashboard.viewListing') }}</UiButton>
          </div>
        </div>
      </UiCard>
    </div>
  </div>
</template>
