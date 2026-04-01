<template>
  <div :class="['skeleton', heightClass, roundedClass, widthClass]" />
</template>

<script setup lang="ts">
interface Props {
  height?: string
  width?: string
  rounded?: 'sm' | 'md' | 'lg' | 'full'
}

const props = withDefaults(defineProps<Props>(), {
  height: 'h-4',
  width: 'w-full',
  rounded: 'md',
})

const heightClass = computed(() => props.height)
const widthClass = computed(() => props.width)
const roundedClasses = {
  sm: 'rounded',
  md: 'rounded-lg',
  lg: 'rounded-2xl',
  full: 'rounded-full',
}
const roundedClass = computed(() => roundedClasses[props.rounded])
</script>
