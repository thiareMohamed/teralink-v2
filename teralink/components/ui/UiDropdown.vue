<template>
  <div class="relative" ref="containerRef">
    <div @click="toggle">
      <slot name="trigger" :open="isOpen" />
    </div>
    <Transition name="dropdown">
      <div
        v-if="isOpen"
        :class="[
          'absolute z-50 mt-2 bg-white dark:bg-surface-800 rounded-xl shadow-card-hover border border-surface-100 dark:border-surface-700 py-1 min-w-[160px]',
          alignClasses[align],
        ]"
      >
        <slot :close="close" />
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
interface Props {
  align?: 'left' | 'right' | 'center'
}

withDefaults(defineProps<Props>(), {
  align: 'left',
})

const isOpen = ref(false)
const containerRef = ref<HTMLElement>()

const alignClasses = {
  left: 'left-0',
  right: 'right-0',
  center: 'left-1/2 -translate-x-1/2',
}

function toggle() {
  isOpen.value = !isOpen.value
}

function close() {
  isOpen.value = false
}

onClickOutside(containerRef, () => {
  isOpen.value = false
})
</script>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.15s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.97);
}
</style>
