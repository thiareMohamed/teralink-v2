<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    hover?: boolean
    className?: string
  }>(),
  {
    hover: true,
    className: ''
  }
)
</script>

<template>
  <article
    class="rounded-3xl border border-white/60 bg-white/80 p-6 shadow-soft backdrop-blur-md transition-all duration-300 dark:border-slate-700/70 dark:bg-slate-900/70"
    :class="[props.hover ? 'hover:-translate-y-1 hover:shadow-glow' : '', props.className]"
  >
    <slot />
  </article>
</template>
