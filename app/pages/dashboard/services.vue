<script setup lang="ts">
definePageMeta({ layout: 'dashboard' })

import { services } from '~/data/mock'
import ServiceCard from '~/components/search/ServiceCard.vue'
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold">{{ $t('dashboard.manageServicesTitle') }}</h1>
      <p class="subtle-text mt-2">
        {{ $t('landing.featuresCard2Text') }}
      </p>
    </div>
    <div class="grid gap-5 sm:grid-cols-2">
      <ServiceCard v-for="service in services" :key="service.id" :service="service" />
    </div>
  </div>
</template>
