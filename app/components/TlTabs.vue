<script setup lang="ts">
interface Tab {
  key: string
  label: string
}

interface Props {
  modelValue: string
  tabs: Tab[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const setTab = (key: string) => emit('update:modelValue', key)
</script>

<template>
  <div
    class="inline-flex rounded-2xl border border-slate-200/80 bg-white/80 p-1 shadow-sm dark:border-slate-700/70 dark:bg-slate-900/60"
  >
    <button
      v-for="tab in props.tabs"
      :key="tab.key"
      type="button"
      class="rounded-xl px-4 py-2 text-sm font-semibold transition-all"
      :class="
        tab.key === props.modelValue
          ? 'bg-gradient-to-r from-indigo-500 to-cyan-400 text-white shadow-md'
          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
      "
      @click="setTab(tab.key)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>
