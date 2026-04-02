<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src?: string
    alt?: string
    initials?: string
    size?: 'sm' | 'md' | 'lg'
  }>(),
  {
    src: '',
    alt: 'Avatar',
    initials: 'TL',
    size: 'md'
  }
)

const sizeClass = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'size-8 text-xs'
    case 'lg':
      return 'size-12 text-sm'
    default:
      return 'size-10 text-sm'
  }
})
</script>

<template>
  <div
    class="inline-flex items-center justify-center overflow-hidden rounded-full border border-white/70 bg-slate-200 font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
    :class="sizeClass"
  >
    <img v-if="src" :src="src" :alt="alt" class="h-full w-full object-cover" />
    <span v-else>{{ initials }}</span>
  </div>
</template>
