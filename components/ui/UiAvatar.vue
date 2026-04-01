<script setup lang="ts">
withDefaults(
  defineProps<{
    src?: string
    alt?: string
    name?: string
    size?: 'sm' | 'md' | 'lg'
  }>(),
  { size: 'md' },
)

const sizes = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-base',
}

function initials(n?: string) {
  if (!n) return '?'
  return n
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}
</script>

<template>
  <div
    :class="[
      'relative rounded-2xl overflow-hidden shrink-0 bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center font-semibold text-white ring-2 ring-white/30 dark:ring-slate-800/50',
      sizes[size],
    ]"
  >
    <img
      v-if="src"
      :src="src"
      :alt="alt || name || ''"
      class="absolute inset-0 w-full h-full object-cover"
    />
    <span v-else>{{ initials(name) }}</span>
  </div>
</template>
