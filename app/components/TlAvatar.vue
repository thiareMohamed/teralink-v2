<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src?: string
    name: string
    size?: 'sm' | 'md' | 'lg'
  }>(),
  {
    src: '',
    size: 'md'
  }
)

const sizeClasses = computed(() => {
  if (props.size === 'sm') {
    return 'h-8 w-8 text-xs'
  }
  if (props.size === 'lg') {
    return 'h-14 w-14 text-lg'
  }
  return 'h-10 w-10 text-sm'
})

const initials = computed(() =>
  props.name
    .split(' ')
    .map((chunk) => chunk[0]?.toUpperCase())
    .join('')
    .slice(0, 2)
)
</script>

<template>
  <div
    class="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/60 bg-white/80 font-semibold text-slate-700 shadow-lg shadow-slate-900/5 ring-1 ring-slate-100 backdrop-blur dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-100 dark:ring-slate-700"
    :class="sizeClasses"
  >
    <img v-if="src" :src="src" :alt="name" class="h-full w-full object-cover" loading="lazy" />
    <span v-else>{{ initials }}</span>
  </div>
</template>
