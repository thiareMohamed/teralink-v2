<template>
  <div :class="classes" v-bind="$attrs">
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  variant?: 'default' | 'hover' | 'glass' | 'flat'
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  padding: 'md',
})

const variantClasses = {
  default: 'card',
  hover: 'card-hover shine',
  glass: 'card-glass',
  flat: 'bg-surface-100 dark:bg-surface-800 rounded-2xl',
}

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6 md:p-8',
}

const classes = computed(() => [
  variantClasses[props.variant],
  paddingClasses[props.padding],
])
</script>
