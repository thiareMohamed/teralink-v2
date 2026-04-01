<script setup lang="ts">
defineProps<{
  open: boolean;
  title: string;
  closeLabel?: string;
}>();

const emit = defineEmits<{
  (event: "close"): void;
}>();
</script>

<template>
  <Transition
    enter-active-class="transition duration-200"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-150"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm" @click.self="emit('close')">
      <div class="w-full max-w-lg rounded-[32px] border border-border/60 bg-surface p-6 shadow-soft">
        <div class="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3 class="text-xl font-semibold tracking-tight">{{ title }}</h3>
            <p class="mt-1 text-sm text-slate-500 dark:text-slate-300">
              <slot name="description" />
            </p>
          </div>
          <button class="rounded-full border border-border/60 px-3 py-1.5 text-sm font-semibold" @click="emit('close')">{{ closeLabel }}</button>
        </div>
        <slot />
      </div>
    </div>
  </Transition>
</template>
