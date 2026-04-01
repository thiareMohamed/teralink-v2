<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    block?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    variant: 'primary',
    size: 'md',
    block: false,
    type: 'button'
  }
)

const classes = computed(() => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60 disabled:cursor-not-allowed disabled:opacity-50'

  const variants = {
    primary:
      'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/30',
    secondary:
      'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-md hover:-translate-y-0.5 hover:shadow-lg',
    ghost:
      'bg-white/70 text-slate-700 dark:bg-white/5 dark:text-slate-200 ring-1 ring-slate-200/70 dark:ring-slate-700/70 hover:bg-white dark:hover:bg-white/10'
  }

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base'
  }

  return [base, variants[props.variant], sizes[props.size], props.block ? 'w-full' : '']
})
</script>

<template>
  <button :type="type" :class="classes">
    <slot />
  </button>
</template>
