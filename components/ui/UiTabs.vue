<script setup lang="ts">
const props = defineProps<{
  tabs: { id: string; label: string }[]
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [id: string]
}>()

function select(id: string) {
  emit('update:modelValue', id)
}
</script>

<template>
  <div>
    <div
      class="flex gap-1 p-1 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/50 dark:border-slate-700/50 w-fit flex-wrap"
      role="tablist"
    >
      <button
        v-for="t in tabs"
        :key="t.id"
        type="button"
        role="tab"
        :aria-selected="modelValue === t.id"
        :class="[
          'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-250 focus-ring',
          modelValue === t.id
            ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-soft'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white',
        ]"
        @click="select(t.id)"
      >
        {{ t.label }}
      </button>
    </div>
    <div class="mt-6" role="tabpanel">
      <slot :active="modelValue" />
    </div>
  </div>
</template>
