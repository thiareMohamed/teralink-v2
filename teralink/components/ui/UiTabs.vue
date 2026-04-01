<template>
  <div>
    <div :class="['flex', variant === 'pills' ? 'gap-1 bg-surface-100 dark:bg-surface-800 p-1 rounded-xl' : 'gap-6 border-b border-surface-200 dark:border-surface-700']">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        :class="[
          'transition-all duration-200 font-medium text-sm focus:outline-none',
          variant === 'pills'
            ? ['px-4 py-2 rounded-lg', activeTab === tab.value
                ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-surface-50 shadow-soft'
                : 'text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-200']
            : ['py-3 relative', activeTab === tab.value
                ? 'text-primary-600 dark:text-primary-400'
                : 'text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-200'],
        ]"
        @click="activeTab = tab.value"
      >
        <span v-if="tab.icon" class="mr-2" v-html="tab.icon" />
        {{ tab.label }}
        <span
          v-if="variant === 'underline' && activeTab === tab.value"
          class="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 rounded-full"
        />
      </button>
    </div>
    <div class="mt-4">
      <slot :active="activeTab" />
    </div>
  </div>
</template>

<script setup lang="ts">
interface Tab {
  label: string
  value: string
  icon?: string
}

interface Props {
  tabs: Tab[]
  defaultTab?: string
  variant?: 'underline' | 'pills'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'underline',
})

const activeTab = ref(props.defaultTab ?? props.tabs[0]?.value)
</script>
