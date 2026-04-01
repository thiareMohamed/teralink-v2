<script setup lang="ts">
interface Option {
  value: string
  label: string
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
  (e: 'update:modelValue', value: string): void
}>()

const isOpen = ref(false)

const selected = computed(() => props.options.find((item) => item.value === props.modelValue))

const select = (value: string) => {
  emit('update:modelValue', value)
  isOpen.value = false
}
</script>

<template>
  <div class="space-y-1.5">
    <label
      v-if="props.label"
      class="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400"
    >
      {{ props.label }}
    </label>

    <div class="relative">
    <button
      type="button"
      class="flex h-11 w-full items-center justify-between rounded-xl border border-white/40 bg-white/70 px-4 text-sm font-medium text-slate-700 transition hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
      @click="isOpen = !isOpen"
    >
      <span>{{ selected?.label || options[0]?.label }}</span>
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="m6 9 6 6 6-6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <Transition name="dropdown">
      <ul
        v-if="isOpen"
        class="absolute z-30 mt-2 w-full overflow-hidden rounded-xl border border-white/50 bg-white/95 shadow-xl dark:border-slate-700 dark:bg-slate-900/95"
      >
        <li v-for="option in options" :key="option.value">
          <button
            type="button"
            class="w-full px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-indigo-50 dark:text-slate-100 dark:hover:bg-slate-800"
            @click="select(option.value)"
          >
            {{ option.label }}
          </button>
        </li>
      </ul>
    </Transition>
    </div>
  </div>
</template>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  transform: translateY(-6px);
  opacity: 0;
}
</style>
