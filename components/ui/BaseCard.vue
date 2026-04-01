<script setup lang="ts">
defineOptions({
  inheritAttrs: false
});

defineProps<{
  padded?: boolean;
  hoverable?: boolean;
}>();
</script>

<template>
  <div
    v-bind="$attrs"
    class="rounded-[28px] border border-border/60 bg-surface/80 shadow-panel backdrop-blur-xl"
    :class="[
      padded !== false ? 'p-6 sm:p-7' : '',
      hoverable ? 'interactive-card' : ''
    ]"
  >
    <slot />
  </div>
</template>
