<script setup lang="ts">
defineOptions({
  inheritAttrs: false
});

const props = withDefaults(
  defineProps<{
    variant?: "primary" | "secondary" | "ghost";
    size?: "sm" | "md" | "lg";
    to?: string;
    href?: string;
    block?: boolean;
  }>(),
  {
    variant: "primary",
    size: "md",
    to: undefined,
    href: undefined,
    block: false
  }
);

const classes = computed(() => {
  const base = "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400/60";
  const size = {
    sm: "px-4 py-2.5 text-sm",
    md: "px-5 py-3 text-sm",
    lg: "px-6 py-3.5 text-base"
  }[props.size];
  const variant = {
    primary: "bg-button-gradient text-white shadow-glow hover:scale-[1.02]",
    secondary: "border border-border/60 bg-surface text-foreground shadow-panel hover:border-primary-400/40 hover:bg-surface-strong",
    ghost: "text-slate-600 hover:bg-surface-strong dark:text-slate-300"
  }[props.variant];
  return [base, size, variant, props.block ? "w-full" : ""].join(" ");
});
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes" v-bind="$attrs">
    <slot />
  </NuxtLink>
  <a v-else-if="href" :href="href" :class="classes" v-bind="$attrs">
    <slot />
  </a>
  <button v-else :class="classes" type="button" v-bind="$attrs">
    <slot />
  </button>
</template>
