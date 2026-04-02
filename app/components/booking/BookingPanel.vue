<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    serviceName?: string
    servicePrice?: string
    location?: string
  }>(),
  {
    serviceName: 'Teralink Premium Service',
    servicePrice: '$49 / session',
    location: 'Casablanca, MA'
  }
)

const selectedDate = ref('')
const selectedTime = ref('')

const slots = ['09:00', '10:30', '12:00', '14:00', '16:30', '18:00']
</script>

<template>
  <BaseCard class="sticky top-24 space-y-5 p-5">
    <div>
      <p class="text-sm text-slate-500 dark:text-slate-400">{{ $t('detailsPage.bookingPanel') }}</p>
      <h3 class="mt-1 text-xl font-bold">{{ props.serviceName }}</h3>
      <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">
        {{ props.location }} · {{ props.servicePrice }}
      </p>
    </div>

    <BaseInput v-model="selectedDate" type="date" :label="$t('detailsPage.selectDate')" />

    <div>
      <p class="mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">
        {{ $t('detailsPage.selectTime') }}
      </p>
      <div class="grid grid-cols-3 gap-2">
        <button
          v-for="slot in slots"
          :key="slot"
          type="button"
          class="rounded-xl border px-2 py-2 text-sm transition"
          :class="
            selectedTime === slot
              ? 'border-transparent bg-brand-gradient text-white shadow-premium'
              : 'border-slate-200 bg-white hover:border-brand-300 dark:border-slate-700 dark:bg-slate-900'
          "
          @click="selectedTime = slot"
        >
          {{ slot }}
        </button>
      </div>
    </div>

    <BaseButton class="w-full">
      {{ $t('common.reserveNow') }}
    </BaseButton>
  </BaseCard>
</template>
