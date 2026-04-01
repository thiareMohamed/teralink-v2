<script setup lang="ts">
const open = ref(false)
const root = ref<HTMLElement | null>(null)

function toggle() {
  open.value = !open.value
}

function close() {
  open.value = false
}

useOnClickOutside(root, () => {
  open.value = false
})
</script>

<template>
  <div ref="root" class="relative inline-block text-left">
    <div @click.stop="toggle">
      <slot name="trigger" :open="open" :toggle="toggle" />
    </div>
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 scale-95 -translate-y-1"
      enter-to-class="opacity-100 scale-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-show="open"
        class="absolute z-50 mt-2 min-w-[12rem] rounded-2xl border border-slate-200/80 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-soft-lg py-1.5 right-0 origin-top-right"
        role="menu"
      >
        <slot :close="close" />
      </div>
    </Transition>
  </div>
</template>
