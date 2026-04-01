<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    serviceName: string
    price: string
    selectedDate: string
    selectedTime: string
    selectedGuests: string
  }>(),
  {
    selectedGuests: '1'
  }
)

const emit = defineEmits<{
  (e: 'update:selectedGuests', value: string): void
  (e: 'reserve'): void
}>()

const { t } = useI18n()
</script>

<template>
  <aside class="tl-glass sticky top-24 rounded-3xl p-5 shadow-soft">
    <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
      {{ t('service.bookingPanel') }}
    </h3>
    <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">{{ props.serviceName }}</p>
    <div class="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-200">
      <div class="flex justify-between">
        <span>Date</span>
        <span class="font-medium text-slate-900 dark:text-white">{{ props.selectedDate || '-' }}</span>
      </div>
      <div class="flex justify-between">
        <span>Time</span>
        <span class="font-medium text-slate-900 dark:text-white">{{ props.selectedTime || '-' }}</span>
      </div>
      <TlDropdown
        :model-value="props.selectedGuests"
        :options="[
          { label: '1', value: '1' },
          { label: '2', value: '2' },
          { label: '3', value: '3' },
          { label: '4', value: '4' }
        ]"
        @update:model-value="emit('update:selectedGuests', $event)"
      />
      <div class="h-px bg-slate-200 dark:bg-slate-800" />
      <div class="flex justify-between text-base">
        <span>Total</span>
        <span class="font-semibold text-slate-900 dark:text-white">{{ props.price }}</span>
      </div>
    </div>
    <p class="mt-3 text-xs text-slate-500 dark:text-slate-400">{{ t('service.policy') }}</p>
    <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">{{ t('service.secure') }}</p>
    <TlButton class="mt-5 w-full" @click="emit('reserve')">
      {{ t('common.reserveNow') }}
    </TlButton>
  </aside>
</template>
