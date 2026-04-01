<script setup lang="ts">
defineProps<{
  src: string;
  alt: string;
}>();
</script>

<template>
  <img :src="src" :alt="alt" class="h-12 w-12 rounded-2xl object-cover ring-2 ring-white/70 dark:ring-slate-900/70" />
</template>
