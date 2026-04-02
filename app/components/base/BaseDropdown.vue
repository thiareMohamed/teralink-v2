<script setup lang="ts">
type Option = {
  label: string
  value: string
}

const props = withDefaults(
  defineProps<{
    modelValue: string
    options: Option[]
    label?: string
  }>(),
  {
    label: ''
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const selectedLabel = computed(
  () => props.options.find((option) => option.value === props.modelValue)?.label ?? props.options[0]?.label
)

const isOpen = ref(false)

function select(value: string) {
  emit('update:modelValue', value)
  isOpen.value = false
}
</script>

<template>
  <div class="relative">
    <label v-if="label" class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
      {{ label }}
    </label>

    <button
      class="flex w-full items-center justify-between rounded-2xl border border-slate-200/70 bg-white/90 px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:border-brand-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
      type="button"
      @click="isOpen = !isOpen"
    >
      <span>{{ selectedLabel }}</span>
      <svg class="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <Transition name="fade">
      <div
        v-if="isOpen"
        class="glass absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200/70 shadow-soft dark:border-slate-700"
      >
        <button
          v-for="option in options"
          :key="option.value"
          class="block w-full px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-slate-100/90 dark:text-slate-200 dark:hover:bg-slate-800"
          type="button"
          @click="select(option.value)"
        >
          {{ option.label }}
        </button>
      </div>
    </Transition>
  </div>
</template>
