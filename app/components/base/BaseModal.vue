<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean
  title?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

function closeModal() {
  emit('update:modelValue', false)
}

watch(
  () => props.modelValue,
  (value) => {
    if (import.meta.client) {
      document.body.style.overflow = value ? 'hidden' : ''
    }
  }
)

onUnmounted(() => {
  if (import.meta.client) {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="modelValue" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" @click="closeModal" />
      <Transition
        enter-active-class="transition duration-250 ease-out"
        enter-from-class="translate-y-2 scale-[0.98] opacity-0"
        enter-to-class="translate-y-0 scale-100 opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="translate-y-0 scale-100 opacity-100"
        leave-to-class="translate-y-2 scale-[0.98] opacity-0"
      >
        <div
          class="glass relative z-10 w-full max-w-xl rounded-3xl border p-6 shadow-premium"
          role="dialog"
          aria-modal="true"
        >
          <div class="mb-4 flex items-start justify-between gap-3">
            <h3 v-if="title" class="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {{ title }}
            </h3>
            <button
              type="button"
              class="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
              @click="closeModal"
            >
              <span class="sr-only">{{ $t('common.close') }}</span>
              ✕
            </button>
          </div>
          <slot />
        </div>
      </Transition>
    </div>
  </Transition>
</template>
