<template>
  <div>
    <div class="grid grid-cols-3 gap-2">
      <button
        v-for="slot in slots"
        :key="slot.time"
        :disabled="!slot.available"
        :class="[
          'py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-150 border',
          modelValue === slot.time
            ? 'bg-primary-500 text-white border-primary-500 shadow-glow'
            : slot.available
              ? 'bg-white dark:bg-surface-800 text-surface-700 dark:text-surface-300 border-surface-200 dark:border-surface-700 hover:border-primary-300 dark:hover:border-primary-700 hover:text-primary-600 dark:hover:text-primary-400'
              : 'bg-surface-50 dark:bg-surface-900 text-surface-300 dark:text-surface-600 border-surface-100 dark:border-surface-800 cursor-not-allowed line-through',
        ]"
        @click="slot.available && $emit('update:modelValue', slot.time)"
      >
        {{ slot.time }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface TimeSlot {
  time: string
  available: boolean
}

defineProps<{
  modelValue?: string
  slots?: TimeSlot[]
}>()

defineEmits(['update:modelValue'])
</script>
