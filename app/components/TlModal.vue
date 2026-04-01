<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    open: boolean
    title?: string
  }>(),
  {
    title: ''
  }
)

const emit = defineEmits<{
  close: []
}>()

const close = () => emit('close')
</script>

<template>
  <Transition
    enter-active-class="duration-200 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="duration-150 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="props.open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-sm"
      @click.self="close"
    >
      <Transition
        enter-active-class="duration-200 ease-out"
        enter-from-class="translate-y-2 scale-95 opacity-0"
        enter-to-class="translate-y-0 scale-100 opacity-100"
        leave-active-class="duration-150 ease-in"
        leave-from-class="translate-y-0 scale-100 opacity-100"
        leave-to-class="translate-y-1 scale-95 opacity-0"
      >
        <div
          class="w-full max-w-lg rounded-2xl border border-white/20 bg-white/90 p-6 shadow-xl shadow-slate-900/20 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95"
        >
          <div class="mb-4 flex items-center justify-between">
            <h3 class="text-xl font-semibold text-slate-900 dark:text-white">
              {{ props.title }}
            </h3>
            <button
              type="button"
              class="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              @click="close"
            >
              <span class="sr-only">Close modal</span>
              ✕
            </button>
          </div>
          <slot />
        </div>
      </Transition>
    </div>
  </Transition>
</template>
