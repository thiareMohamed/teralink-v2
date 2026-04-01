<template>
  <div :class="['rounded-full overflow-hidden shrink-0 flex items-center justify-center font-semibold', sizeClasses[size], bgClass]">
    <img v-if="src" :src="src" :alt="alt" class="w-full h-full object-cover" />
    <span v-else :class="textSizeClasses[size]">{{ initials }}</span>
  </div>
</template>

<script setup lang="ts">
interface Props {
  src?: string
  name?: string
  alt?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  alt: 'Avatar',
})

const sizeClasses = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16',
}

const textSizeClasses = {
  xs: 'text-xs',
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
  xl: 'text-lg',
}

const colors = [
  'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300',
  'bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-300',
  'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300',
  'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
  'bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300',
]

const initials = computed(() => {
  if (!props.name) return '?'
  return props.name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase()
})

const bgClass = computed(() => {
  if (props.src) return 'bg-surface-200'
  const index = (props.name?.charCodeAt(0) ?? 0) % colors.length
  return colors[index]
})
</script>
