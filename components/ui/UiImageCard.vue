<script setup lang="ts">
defineProps<{
  src: string
  alt: string
  aspect?: string
}>()
</script>

<template>
  <div
    :class="[
      'relative rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800 shadow-soft group',
      aspect || 'aspect-[4/3]',
    ]"
  >
    <img
      :src="src"
      :alt="alt"
      class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
    />
    <div
      class="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
    />
    <slot />
  </div>
</template>
