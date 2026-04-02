<script setup lang="ts">
type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const props = withDefaults(
  defineProps<{
    as?: 'button' | 'nuxt-link'
    to?: string
    variant?: Variant
    size?: Size
    block?: boolean
    disabled?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    as: 'button',
    to: '/',
    variant: 'primary',
    size: 'md',
    block: false,
    disabled: false,
    type: 'button'
  }
)

const classes = computed(() => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/70 disabled:cursor-not-allowed disabled:opacity-60'

  const variantMap: Record<Variant, string> = {
    primary:
      'bg-brand-gradient text-white shadow-premium hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0',
    secondary:
      'border border-brand-200 bg-white text-brand-700 shadow-soft hover:-translate-y-0.5 hover:border-brand-300 dark:border-brand-400/30 dark:bg-slate-900 dark:text-brand-200',
    ghost:
      'bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80'
  }

  const sizeMap: Record<Size, string> = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-5 text-sm',
    lg: 'h-12 px-6 text-base'
  }

  return [base, variantMap[props.variant], sizeMap[props.size], props.block ? 'w-full' : ''].join(' ')
})
</script>

<template>
  <NuxtLink v-if="as === 'nuxt-link'" :to="to" :class="classes">
    <slot />
  </NuxtLink>
  <button v-else :type="type" :disabled="disabled" :class="classes">
    <slot />
  </button>
</template>
