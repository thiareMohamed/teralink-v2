<script setup lang="ts">
type TabItem = {
  key: string
  label: string
}

const props = defineProps<{
  modelValue: string
  items: TabItem[]
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

function setTab(key: string) {
  emit('update:modelValue', key)
}
</script>

<template>
  <div class="inline-flex rounded-2xl border border-slate-200 bg-white/90 p-1 dark:border-slate-800 dark:bg-slate-900/80">
    <button
      v-for="item in props.items"
      :key="item.key"
      type="button"
      class="rounded-xl px-4 py-2 text-sm font-semibold transition"
      :class="
        props.modelValue === item.key
          ? 'bg-brand-gradient text-white shadow-premium'
          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
      "
      @click="setTab(item.key)"
    >
      {{ item.label }}
    </button>
  </div>
</template>
